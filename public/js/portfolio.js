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
