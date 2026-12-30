// Every link is rendered by Jekyll. Filtering only hides cards on this page.
(() => {
  const byId = id => document.getElementById(id);
  const filters = byId("video-filters");
  if (!filters) return;

  const { q, animal, topic } = filters.elements;
  const formats = [...filters.querySelectorAll("[data-format]")];
  const reset = filters.querySelector(".film-reset");
  const more = byId("more-videos");
  const count = byId("video-count");
  const empty = byId("video-empty");
  const batch = 12;

  function normalise(text) {
    return text.toLowerCase().normalize("NFD")
      .replace(/\p{M}/gu, "").replace(/['’]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .replace(/\b(molt|mold|behavior|defense|color|hemolymph)/g, word => ({
        molt: "moult", mold: "mould", behavior: "behaviour", defense: "defence", color: "colour", hemolymph: "haemolymph"
      })[word])
      .replace(/\b(spider|tarantula|bug|beetle|turtle|insect|roach|web|burrow|trapdoor|leg|eye|fang|claw|hair|video)s\b/g, "$1")
      .trim();
  }

  const cards = [...byId("video-list").querySelectorAll(".film")].map(card => {
    const { animals, topics, search, kind } = card.dataset;
    const text = normalise([search, animals, topics, card.querySelector(".film-copy").textContent].join(" "));
    return { card, kind, animals: animals.split(" "), topics: topics.split(" "), text };
  });
  if (!cards.length) return;

  let format = "";
  let limit = batch;
  let matches = [];

  function remember() {
    const url = new URL(window.location.href);
    const state = { animal: animal.value, topic: topic.value, format,
                    show: limit > batch ? String(limit) : "" };
    for (const [key, value] of Object.entries(state)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.hash.startsWith("#clip-")) url.hash = "#browse";
    // Like Collection, keep free text out of shared URLs and analytics.
    const historyState = { ...window.history.state, videoSearch: q.value };
    try { window.history.replaceState(historyState, "", url); } catch { /* Results still work. */ }
  }

  function render() {
    const terms = normalise(q.value).split(" ").filter(Boolean);
    matches = [];
    for (const item of cards) {
      const match = (!animal.value || item.animals.includes(animal.value)) &&
        (!topic.value || item.topics.includes(topic.value)) &&
        (!format || format === item.kind) && terms.every(word => item.text.includes(word));
      if (match) matches.push(item.card);
      item.card.hidden = !match || matches.length > limit;
    }
    for (const button of formats) button.setAttribute("aria-pressed", String(button.dataset.format === format));
    reset.hidden = !(q.value || animal.value || topic.value || format);
    const total = matches.length;
    const noun = format === "short" ? "Short" : "video";
    count.textContent = (total > limit ? limit + " of " : "") + total + " " + noun + (total === 1 ? "" : "s");
    more.hidden = total <= limit;
    empty.hidden = total !== 0;
  }

  function restore() {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    q.value = (window.history.state?.videoSearch || "").slice(0, q.maxLength);
    for (const select of [animal, topic]) {
      const value = params.get(select.name);
      select.value = [...select.options].some(option => option.value === value) ? value : "";
    }
    format = formats.find(button => button.dataset.format === params.get("format"))?.dataset.format || "";
    const show = Number(params.get("show"));
    limit = Number.isInteger(show) && show > batch ? Math.min(show, cards.length) : batch;
    // Direct links to older cards work even when they fall beyond the first batch.
    const target = cards.findIndex(({ card }) => "#" + card.id === url.hash);
    if (target >= 0) limit = Math.max(limit, target + 1);
    render();
  }

  function filter() {
    limit = batch;
    render();
    remember();
  }

  q.addEventListener("input", filter);
  for (const select of [animal, topic]) select.addEventListener("change", filter);
  for (const button of formats) {
    button.addEventListener("click", () => {
      format = button.dataset.format;
      filter();
    });
  }
  filters.addEventListener("submit", event => {
    event.preventDefault();
    filter();
    q.blur();
    count.scrollIntoView({ block: "nearest" });
  });
  filters.addEventListener("reset", event => {
    event.preventDefault();
    q.value = animal.value = topic.value = format = "";
    filter();
    q.focus();
  });
  more.addEventListener("click", () => {
    const firstNew = matches[limit];
    limit = Math.min(limit + batch, matches.length);
    render();
    remember();
    firstNew?.querySelector("a").focus();
  });
  window.addEventListener("popstate", restore);
  restore();
  filters.hidden = false;
})();
