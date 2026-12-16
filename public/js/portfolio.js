const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function openLinkedPublication() {
  const publication = document.getElementById(window.location.hash.slice(1));
  if (publication?.classList.contains("publication")) {
    publication.querySelector("details").open = true;
  }
}

if (document.getElementById("publications")) {
  openLinkedPublication();
  window.addEventListener("hashchange", openLinkedPublication);
}

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      if (!entry.target.matches(":focus-within, :target")) {
        entry.target.classList.add("is-entering");
      }

      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      reveal.observe(element);
    }
  }
}
