// Both sections and every story link are present even without JavaScript.
(() => {
  const finder = document.getElementById("find-an-animal");
  const search = document.getElementById("animal-search");
  const group = document.getElementById("animal-group");
  const status = document.querySelector("[data-filter-status]");
  const clear = document.querySelector(".reset-filters");
  const empty = document.querySelector(".empty-results");
  const jump = document.querySelector(".archive-jump");
  const back = document.querySelector(".back-to-search");
  const feeders = document.querySelector(".feeder-support");
  const current = document.getElementById("current-profiles");
  const former = document.getElementById("former-profiles");

  // Match e.g. "red knee", "red-knee", "M. balfouri" and both spellings of moult.
  function normalise(value) {
    return value.toLowerCase().normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/['’]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .replace(/\b(pre)?moult/g, "$1molt")
      .replace(/\bcolour/g, "color")
      .replace(/\bbehaviour/g, "behavior")
      .replace(/\bdefence/g, "defense")
      .replace(/\b(spider|tarantula|beetle|bug|turtle|insect|invertebrate)s\b/g, "$1")
      .trim();
  }

  const groups = {
    tarantula: "tarantula spider invertebrate",
    "other-spider": "spider invertebrate",
    "other-invertebrate": "insect invertebrate",
    turtle: "turtle"
  };
  const profiles = [...document.querySelectorAll(".resident-card")].map((card) => {
    const category = card.dataset.category;
    const collection = card.closest("[data-collection]").dataset.collection;
    const text = normalise([card.textContent, card.dataset.keywords, groups[category]].join(" "));
    return { card, category, collection, text };
  });

  function filter() {
    const query = normalise(search.value);
    const terms = query ? query.split(" ") : [];
    const selected = group.value;
    const count = { current: 0, former: 0 };

    for (const { card, category, collection, text } of profiles) {
      const inGroup = selected === "all" || selected === category || selected === collection;
      const matches = inGroup && terms.every((term) => text.includes(term));
      card.hidden = !matches;
      if (matches) count[collection]++;
    }

    const total = count.current + count.former;
    current.hidden = !count.current;
    former.hidden = !count.former;
    jump.hidden = former.hidden;
    empty.hidden = total !== 0;
    clear.hidden = !search.value && selected === "all";
    // Feeder colonies are recorded separately and never counted as profiles.
    feeders.hidden = selected !== "all" || !!query;
    const label = total === 1 ? "1 profile" : total + " profiles";
    status.textContent = !total ? "No matching profiles"
      : current.hidden ? label + " · previously kept"
      : former.hidden ? label + " · in my care"
      : label + " · " + count.current + " current · " + count.former + " previously kept";
  }

  // Keep the search on this history entry when a reader opens a profile and
  // comes back. Search terms stay out of the page address and referral URLs.
  function update() {
    filter();
    const collection = { query: search.value, group: group.value };
    history.replaceState({ ...history.state, collection }, "");
  }

  function reset() {
    search.value = "";
    group.value = "all";
    update();
    search.focus({ preventScroll: true });
  }

  const saved = history.state?.collection;
  if (saved) {
    search.value = saved.query;
    group.value = saved.group;
  }
  search.addEventListener("input", update);
  group.addEventListener("change", update);
  clear.addEventListener("click", reset);
  search.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing) return;
    const first = profiles.find(({ card }) => !card.hidden);
    if (first) first.card.querySelector(".resident-card-link").focus();
  });
  finder.hidden = false;
  back.hidden = false;
  filter();
})();
