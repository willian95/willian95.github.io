const {
  Cam, clamp, disposer, facing, fade, fit, mk, pointer, poly, proj, prism, put,
  r2, reducedMotion, register, rings, rrect, seg, solid, spring, stepS,
} = window.HL ?? {};

function hairline(figure) {
  if (window.hairline) {
    window.hairline(figure);
    return;
  }

  const stage = document.querySelector("[data-server-rack]");
  const svg = stage?.querySelector("svg");
  if (svg) {
    figure.mount({ stage, svg }, figure.range[1]);
    stage.dataset.ready = "";
  }
}

const slots = [15, 34, 53, 72, 91];

function mount({ stage, svg }, value) {
  const bag = disposer();
  const welcome = stage.closest(".welcome");
  const camera = Cam(45, 0.5, 1.76);
  fit(camera, [[-6, -5, 117], [88, -5, 117], [-6, 60, 117], [88, 60, 117],
    [-6, 85, 15], [82, 85, 15], [-6, -5, 0], [88, 60, 0]], 204, 160);
  const project = proj(camera);
  const front = facing(camera);
  const guideLines = [];
  for (let line = -36; line <= 126; line += 18) {
    guideLines.push(
      seg(project(line, -36, -7), project(line, 126, -7)),
      seg(project(-36, line, -7), project(126, line, -7)),
    );
  }
  const floor = mk("g", { mask: fade(svg, 278, 320, 1) }, svg);
  const grid = mk("path", { class: "rack-grid nf lo", d: guideLines.join("") }, floor);
  const rack = mk("g", { class: "rack-chassis" }, svg);
  const depth = spring(0, { k: 125, c: 22, eps: 0.05 });

  function addFixedSolid(x0, y0, x1, y1, z0, z1) {
    const [outer, inner] = rings(x0, y0, x1, y1, 3, 1);
    put(solid(rack), prism(project, front, outer, inner, z0, z1));
  }

  addFixedSolid(-6, -5, 88, 60, 0, 8);
  addFixedSolid(-5, -5, 87, 0, 8, 110);

  const [outer, inner] = rings(0, 0, 82, 55, 2.4, 0.9);
  const handle = rrect(32, 4.5, 50, 7.5, 1.4, 4);
  const drawers = slots.map((z, index) => {
    const rest = [0, 3, 10, 4, 0][index];
    const item = solid(rack);
    const face = mk("path", { class: "nf lo" }, item.g);
    const vents = mk("path", { class: "nf lo" }, item.g);
    const led = mk("path", { class: "nf" }, item.g);
    const travel = spring(rest);
    const center = project(41, 55, z + 6);

    function draw() {
      const slide = travel.x;
      const shifted = (x, y, height) => project(x, y + slide, height);
      const facePoint = (x, height) => shifted(x, 55, z + height);
      put(item, prism(shifted, front, outer, inner, z, z + 12));
      face.setAttribute("d", poly(handle.map(({ u, v }) => facePoint(u, v))));
      vents.setAttribute("d", [14, 17, 20, 23, 58, 61, 64, 67].map((x) =>
        seg(facePoint(x, 3.5), facePoint(x, 8.5))
      ).join(""));
      led.setAttribute("d", seg(facePoint(72, 6), facePoint(76, 6)));
    }

    draw();
    return { rest, travel, center, draw, led, item };
  });

  addFixedSolid(82, -4, 88, 60, 8, 110);
  addFixedSolid(-6, -5, 88, 60, 110, 117);

  let selected = -1;
  let rackOffset = 0;
  const loop = register(stage, (dt) => {
    const still = reducedMotion();
    const progress = welcome && !still ? clamp(window.scrollY / (window.innerHeight * 0.6), 0, 1) : 0;
    depth.t = progress * 100;
    const previousDepth = depth.x;
    let moving = stepS(depth, dt);
    if (depth.x !== previousDepth) {
      rackOffset = r2(-depth.x * 0.21);
      rack.setAttribute("transform", `translate(0 ${rackOffset})`);
      grid.setAttribute("transform", `translate(0 ${r2(depth.x * 0.17)})`);
    }

    for (const [index, drawer] of drawers.entries()) {
      const delay = (drawers.length - 1 - index) * 0.12;
      const stagger = clamp((progress - delay) / 0.52, 0, 1);
      const hoverTravel = selected < 0 ? 0 : value - Math.abs(index - selected) * 10;
      drawer.travel.t = clamp(drawer.rest + Math.max(stagger * 16, hoverTravel), drawer.rest, 30);
      const previous = drawer.travel.x;
      if (stepS(drawer.travel, dt)) moving = true;
      if (drawer.travel.x !== previous) drawer.draw();
    }
    return moving;
  });
  bag.add(loop.unregister);
  if (welcome) {
    bag.on(window, "scroll", loop.wake, { passive: true });
    bag.on(window, "resize", loop.wake);
  }

  function select(index) {
    if (index === selected) return;
    selected = index;
    const highlighted = index < 0 ? 2 : index;
    for (const [i, drawer] of drawers.entries()) {
      const active = i === highlighted;
      drawer.item.sil.classList.toggle("hi", active);
      drawer.led.classList.toggle("hi", active);
    }
    loop.wake();
  }

  const [cx, cy] = drawers[0].center;
  const rowHeight = cy - drawers[1].center[1];

  const hit = ([x, y]) => {
    // Measure along the stationary front face so a drawer stays selected as it moves.
    const dx = x - cx;
    const level = (cy + dx * 0.5 - (y - rackOffset)) / rowHeight;
    if (Math.abs(dx) > 62 || level < -0.5 || level > slots.length - 0.5) return -1;
    return Math.round(level);
  };

  bag.add(pointer(stage, { move: (point) => select(hit(point)), leave: () => select(-1) }));
  bag.add(() => svg.replaceChildren());
  drawers[2].item.sil.classList.add("hi");
  drawers[2].led.classList.add("hi");

  return {
    set(next) {
      value = next;
      loop.wake();
    },
    destroy: bag.dispose,
  };
}

const welcome = document.querySelector(".welcome");
const header = document.querySelector(".site-header");
if (welcome && header && "ResizeObserver" in window) {
  const headerSize = new ResizeObserver(([entry]) => {
    welcome.style.setProperty("--site-header-height", `${entry.contentRect.height}px`);
  });
  headerSize.observe(header);
}

if (window.HL) hairline({
  name: "server-rack",
  means: "A server rack. The drawer under the pointer slides out, and its neighbours follow partway.",
  rules: [1, 3, 4, 5, 7, 8, 9],
  range: [12, 22, 30],
  tour: [[185, 234], [185, 176], [185, 118], null],
  mount,
});
