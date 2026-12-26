// The links still open the full photographs when dialog support or JS is unavailable.
(() => {
  const links = [...document.querySelectorAll("a.profile-photo")];
  const viewer = document.createElement("dialog");
  if (!links.length || typeof viewer.showModal !== "function") return;

  // A portrait can also be the final image in a before-and-after sequence.
  const photos = links.filter((link, index) =>
    !links.slice(index + 1).some((later) => later.href === link.href)
  );
  viewer.className = "profile-viewer";
  viewer.setAttribute("aria-label", "Enlarged photographs");
  viewer.innerHTML = `
    <div class="profile-viewer-bar">
      <span data-count></span>
      <button type="button" data-close autofocus>Close <span aria-hidden="true">×</span></button>
    </div>
    <figure>
      <img alt="">
      <figcaption aria-live="polite" aria-atomic="true"></figcaption>
    </figure>
    <div class="profile-viewer-bar">
      <button type="button" data-prev aria-label="Previous photograph">← Prev</button>
      <a target="_blank" rel="noopener">Full size ↗</a>
      <button type="button" data-next aria-label="Next photograph">Next →</button>
    </div>`;
  document.body.append(viewer);
  const image = viewer.querySelector("img");
  const counter = viewer.querySelector("[data-count]");
  const caption = viewer.querySelector("figcaption");
  const fullSize = viewer.querySelector("a");
  const previous = viewer.querySelector("[data-prev]");
  const next = viewer.querySelector("[data-next]");
  if (photos.length === 1) previous.hidden = next.hidden = true;

  let current = 0;
  let opener;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    const label = link.closest("figure").querySelector("figcaption");
    const text = label?.firstChild?.textContent.trim().replace(/\s*·$/, "");
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    fullSize.href = link.href;
    caption.textContent = text || image.alt;
    counter.textContent = `Photo ${current + 1} of ${photos.length}`;
  }

  for (const link of [...links, ...document.querySelectorAll("a.profile-photo-link")]) {
    const index = photos.findIndex((photo) => photo.href === link.href);
    if (index === -1) continue;
    link.setAttribute("aria-haspopup", "dialog");
    const thumbnail = link.querySelector("img");
    if (thumbnail) link.setAttribute("aria-label", `Enlarge photograph. ${thumbnail.alt}`);
    link.addEventListener("click", (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(index);
      viewer.showModal();
    });
  }
  previous.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => opener?.focus({ preventScroll: true }));
})();
