// All matching stays in this tab. Only fetch the published catalogue on first use.
(() => {
  "use strict";

  const norwegian = { dyr: "Dyrene", weekly: "Ukas dyr", film: "Filmer", sheets: "Fargelegging", kryp: "Utforsk" };
  const english = { animals: "Collection", videos: "Videos", learn: "Learn", research: "Research", more: "More", norsk: "Kryp & Krabater" };
  const synonyms = [
    "burrow burrows burrowing dig digs digging dug excavate excavating excavation",
    "trapdoor trapdoors", "feed feeding feeds eating eat eats", "hunt hunting hunts",
    "venom venomous", "spin spinning spins", "web webs webbing", "sleep sleeping sleeps",
    "moult moults moulting molt molts molting exuvia exuviae", "colour color colours colors",
    "behaviour behavior behaviours behaviors", "defence defense", "haemolymph hemolymph",
    "behavioural behavioral", "defences defenses", "moulted molted", "premoult premolt",
    "coloured colored", "colouring coloring", "colourful colorful", "fibre fiber", "fibres fibers",
    "centre center", "specialised specialized", "labelled labeled", "recognise recognize",
    "oesophagus esophagus", "mould mold", "breathe breathing respiration", "eyesight sight vision", "climb climbing",
    "grooming groom clean cleaning", "move moving movement", "rehousing rehouse",
    "spider spiders", "tarantula tarantulas", "beetle beetles", "insect insects", "turtle turtles",
    "bug bugs", "roach roaches", "leg legs", "claw claws", "hair hairs", "eye eyes", "fang fangs",
    "spinnerets spinneret", "pedipalps pedipalp", "short shorts", "video videos", "foot feet",
    "edderkopp edderkopper edderkoppen edderkoppene", "rosenbille rosenbiller rosenbillen rosenbillene solbiller",
    "fugleedderkopp fugleedderkopper fugleedderkoppen tarantell taranteller", "fargelegg fargelegging fargeleggingsark"
  ];
  const aliases = new Map();
  for (const row of synonyms) {
    const words = row.split(" ");
    for (const word of words) aliases.set(word, words[0]);
  }
  const fold = text => String(text || "").toLowerCase().normalize("NFD")
    .replace(/\p{M}/gu, "").replace(/ø/g, "o").replace(/æ/g, "ae")
    .replace(/[’']s\b/g, "").replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  function tokens(text) {
    const value = fold(text);
    if (!value) return "";
    const canonical = value.split(" ").map(word => aliases.get(word) || word).join(" ");
    return " " + value + (value === canonical ? "" : " " + canonical) + " ";
  }

  function buildIndex(data, films, kids) {
    const index = [];
    const seen = new Set();
    function add(section, entry, extra = "") {
      const { title, detail, terms, body, url, image, names } = entry;
      const no = Boolean(norwegian[section]);
      if ((kids && !no) || !title || seen.has(url)) return;
      const external = section === "film" && /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(url);
      if (!external && !/^\/(?!\/)[a-z0-9][a-z0-9/_.#-]*$/i.test(url)) return;
      seen.add(url);
      const group = no && !kids ? "norsk" : section;
      const label = (kids ? norwegian : english)[group];
      if (!label) return;
      const fields = [title, names, detail, [terms, entry.focus, extra, label, norwegian[section]].join(" "), body].map(tokens);
      const focus = tokens(entry.focus);
      index.push({ section, group, title, detail, url, no, external, kind: entry.kind,
        image: /^\/?assets\/[\w./-]+\.(?:jpe?g|webp|png|svg)$/i.test(image) ? "/" + image.replace(/^\//, "") : "",
        fields, focus, name: fold(title) });
    }
    for (const item of data.directory) add(item.section, item);
    if (!kids) {
      for (const item of data.videos) {
        const format = item.kind === "short" ? "Shorts" : item.kind === "video" ? "longer videos" : "";
        add("videos", item, "YouTube " + format);
      }
      for (const item of data.research) add("research", item, "study science");
    }
    for (const item of data.weekly) {
      add("weekly", item);
      if (item.sheet && item.label) add("sheets", {
        title: item.label, detail: "Fargeleggingsark", image: item.image, url: item.sheet, terms: item.title
      });
    }
    if (films?.channelId === "UC5Nn9nq93NXyq0SBKq7Ny0Q") {
      for (const film of films.items || []) {
        if (!/^[\w-]{11}$/.test(film.id) || !(Date.parse(film.published) <= Date.now())) continue;
        add("film", { title: film.title, detail: film.summary || "Kryp & Krabater på YouTube",
          url: "https://www.youtube.com/watch?v=" + film.id, terms: (film.norwegianProfiles || []).join(" ") }, "YouTube");
      }
    }
    return index;
  }

  // Prefer the animal's name or the article title to a passing reference in the text.
  function search(index, input) {
    const query = fold(input);
    if (!query) return [];
    const words = query.split(" ");
    const meaningful = words.filter(word => !/^(a|an|are|can|do|does|for|how|in|is|its|of|the|to|what|why|er|en|et|ei|og|hva|hvorfor|hvordan)$/.test(word));
    const terms = [...new Set(meaningful.length ? meaningful : words)].map(word => aliases.get(word) || word);
    const results = [];
    for (const entry of index) {
      let score = entry.name === query ? 100 : entry.name.startsWith(query) ? 30 : 0;
      for (const term of terms) {
        const needle = " " + term;
        const field = entry.fields.findIndex(text => text.includes(needle));
        if (field === -1) { score = 0; break; }
        score += [18, 15, 10, 6, 1][field] + (entry.fields[field].includes(needle + " ") ? 2 : 0);
        if (["animals", "dyr"].includes(entry.section) && field <= 2) score += 8;
        // A specific activity keyword should beat a passing match in a film title.
        if (entry.focus.includes(needle + " ")) score += entry.section === "kryp" ? 16 : 3;
      }
      if (score) results.push({ entry, score });
    }
    return results.sort((a, b) => Number(a.entry.group === "norsk") - Number(b.entry.group === "norsk") ||
      b.score - a.score).map(result => result.entry);
  }

  const header = document.querySelector(".site-header .header-inner, .kk-header-inner");
  if (!header || !window.HTMLDialogElement) return;
  const kids = header.classList.contains("kk-header-inner");
  const groups = kids ? norwegian : english;
  const tr = (en, no) => kids ? no : en;
  const make = (tag, style, text) => {
    const el = document.createElement(tag);
    el.className = style;
    if (text) el.textContent = text;
    return el;
  };
  function button(style, label, action) {
    const element = make("button", style, label);
    element.type = "button";
    element.addEventListener("click", action);
    return element;
  }
  const label = tr("Search Introvertebrates", "Søk i Kryp & Krabater");
  const trigger = button("finder-toggle", "", open);
  trigger.setAttribute("aria-label", label);
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.append(make("span", "finder-glass"), make("span", "finder-label", tr("Search", "Søk")));
  header.append(trigger);

  const panel = make("dialog", "finder");
  panel.setAttribute("aria-labelledby", "finder-title");
  const top = make("div", "finder-top");
  const title = make("h2", "", tr("What are you curious about?", "Hva er du nysgjerrig på?"));
  title.id = "finder-title";
  const close = button("finder-close", "×", () => panel.close());
  close.setAttribute("aria-label", tr("Close search", "Lukk søket"));
  const row = make("div", "finder-field");
  const input = make("input", "finder-input");
  input.type = "search";
  input.maxLength = 100;
  input.autocomplete = "off";
  input.spellcheck = false;
  input.enterKeyHint = "search";
  input.setAttribute("aria-label", label);
  input.setAttribute("aria-controls", "finder-results");
  input.placeholder = tr("Siuzi, burrowing, M. balfouri…", "Ruby, huggorm, fargelegging…");
  const clear = button("finder-clear", tr("Clear", "Tøm"), () => choose(""));
  row.append(make("span", "finder-glass"), input, clear);
  const hints = make("div", "finder-hints");
  const count = make("p", "finder-count");
  count.setAttribute("role", "status");
  count.setAttribute("aria-atomic", "true");
  const results = make("div", "finder-results");
  results.id = "finder-results";
  top.append(title, close, row, hints, count);
  panel.append(top, results);
  document.body.append(panel);

  const popular = kids ? ["Edderkopper", "Siuzi", "Oter", "Fargelegging"] :
    ["Burrowing", "Siuzi", "Moulting", "Spider anatomy"];
  const vocabulary = kids ? ["Huggorm", "Edderkopper", "Ukas dyr", "Fargelegging", "Fugleedderkopp", "Rovtege"] :
    ["Burrowing", "Trapdoors", "Tarantulas", "Moulting", "Spider anatomy", "Feeding", "Hunting",
     "Spinnerets", "Book lungs", "Silk", "Grooming", "Jumping spiders", "Wolf spiders", "Sleep", "Venom", "Rehousing"];
  let index, loading, failed = false;
  function choose(value) {
    input.value = value;
    input.focus();
    render();
  }
  function showHints(query, matches) {
    hints.replaceChildren();
    const key = fold(query);
    const values = !key || !matches.length ? popular : [...matches.flatMap(item => {
      if (!["animals", "dyr"].includes(item.section)) return [];
      return [item.title, ...(item.detail || "").split(" · ").slice(0, 2)];
    }), ...vocabulary].filter(value => fold(value).startsWith(key) && fold(value) !== key);
    for (const word of [...new Set(values)].slice(0, 4)) {
      hints.append(button("finder-chip", word, () => choose(word)));
    }
    hints.hidden = !hints.childElementCount;
  }
  function card(item) {
    const link = make("a", "finder-result");
    link.href = item.url;
    if (item.no) link.lang = "nb";
    if (item.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    const media = make("span", "finder-thumb");
    const image = make("img", "");
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.width = 78;
    image.height = 62;
    image.src = item.image || "/Only%20spider.png";
    image.addEventListener("error", () => image.remove(), { once: true });
    media.append(image);
    const copy = make("span", "finder-copy");
    const type = item.no && !kids ? norwegian[item.section] :
      item.kind === "short" ? "Short" : item.kind === "video" ? "Longer video" : "";
    if (type || item.external) copy.append(make("small", "", item.external ? "YouTube ↗" : type));
    copy.append(make("strong", "", item.title));
    if (item.detail) copy.append(make("span", "", item.detail));
    const arrow = make("span", "finder-arrow", item.external ? "↗" : "→");
    arrow.setAttribute("aria-hidden", "true");
    link.append(media, copy, arrow);
    link.addEventListener("click", () => panel.close());
    return link;
  }
  function showMatches(matches) {
    // Keep several sections visible together. Expand any group without changing the query.
    const sections = new Map();
    for (const item of matches) {
      if (!sections.has(item.group)) sections.set(item.group, []);
      sections.get(item.group).push(item);
    }
    for (const [key, items] of sections) {
      const block = make("section", "finder-group");
      const head = make("div", "finder-group-head");
      head.append(make("h3", "", matches === starters ? tr("Explore", "Utforsk") : groups[key] + " · " + items.length));
      block.append(head);
      const preview = sections.size === 1 ? 10 : 3;
      for (const item of items.slice(0, preview)) block.append(card(item));
      if (items.length > preview) {
        const all = tr("Show all ", "Vis alle ") + items.length;
        const expand = button("finder-expand", all, () => {
          const opened = expand.getAttribute("aria-expanded") === "true";
          if (opened) {
            while (block.childElementCount > preview + 1) block.lastElementChild.remove();
          } else {
            for (const item of items.slice(preview)) block.append(card(item));
          }
          expand.textContent = opened ? all : tr("Show fewer", "Vis færre");
          expand.setAttribute("aria-expanded", String(!opened));
        });
        expand.setAttribute("aria-expanded", "false");
        head.append(expand);
      }
      results.append(block);
    }
  }

  function render() {
    const query = input.value.trim();
    clear.hidden = !input.value;
    results.replaceChildren();
    results.scrollTop = 0;
    if (failed) {
      count.textContent = tr("I couldn’t load the search. You can still browse below.", "Søket kunne ikke lastes inn. Du kan fortsatt utforske sidene under.");
      hints.replaceChildren(button("finder-chip", tr("Try again", "Prøv igjen"), load));
      hints.hidden = false;
      showMatches(starters);
      return;
    }
    const matches = query && index ? search(index, query) : [];
    showHints(query, matches);
    if (!query) {
      count.textContent = "";
      showMatches(starters);
    } else if (!index) {
      count.textContent = tr("Looking for matches…", "Leter etter treff…");
    } else if (matches.length) {
      count.textContent = matches.length + tr(matches.length === 1 ? " result" : " results", " treff");
      showMatches(matches);
    } else {
      count.textContent = tr("No matches. Try a shorter name or one of these topics.", "Ingen treff. Prøv et kortere navn eller et av forslagene.");
    }
  }
  const starters = (kids ? [
    ["Møt dyrene", "/kryp-artsprofiler.html", "/assets/kryp/huggorm-norway.jpg"],
    ["Ukas dyr", "/kryp-ukearkiv.html", "/assets/kryp/otter-water.jpg"],
    ["Filmer", "/kryp-filmer.html", "/assets/collection/ruby-frontal-portrait-2026.jpg"]
  ] : [
    ["Meet the animals", "/collection.html", "/assets/collection/sabrina-brachypelma-hamorii.jpg"],
    ["Spider guides", "/learn.html", "/assets/collection/alma-acanthoscurria-geniculata.jpg"],
    ["Videos & Shorts", "/videos.html", "/assets/learn/behaviour/siuzi-carrying-soil.webp"],
    ["Research", "/research.html", "/assets/research/geolycosa-wolf-spider-excavation.webp"]
  ]).map(([title, url, image]) => ({ title, url, image, group: kids ? "kryp" : "more", no: kids }));

  async function json(url) {
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) throw new Error("Search data unavailable");
    return response.json();
  }
  function load() {
    if (loading || index) return;
    if (failed) { failed = false; render(); input.focus(); }
    loading = json("/assets/site-search.json").then(data => {
      index = buildIndex(data, null, kids);
      if (panel.open && input.value) render();
      // An unavailable Norwegian video feed must not block the rest of the library.
      return json("/assets/data/kryp-youtube.json").then(films => {
        index = buildIndex(data, films, kids);
        if (panel.open && input.value && document.activeElement === input) render();
      }).catch(() => {});
    }).catch(() => {
      failed = true;
      if (panel.open) render();
    }).finally(() => { loading = null; });
  }
  // On phones the keyboard may resize only the visual viewport.
  function fit() {
    const view = window.visualViewport;
    if (!view || view.scale !== 1) return;
    panel.style.setProperty("--finder-view", view.height + "px");
    panel.style.setProperty("--finder-offset", view.offsetTop + "px");
    panel.classList.toggle("finder-compact", view.height < 490);
  }
  panel.addEventListener("close", () => window.visualViewport?.removeEventListener("resize", fit));
  function open() {
    if (panel.open) return;
    input.value = "";
    render();
    panel.showModal();
    fit();
    window.visualViewport?.addEventListener("resize", fit);
    input.focus({ preventScroll: true });
    load();
  }
  input.addEventListener("input", render);
  input.addEventListener("keydown", event => {
    if (event.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "Enter") {
      event.preventDefault();
      const first = results.querySelector("a");
      if (event.key === "ArrowDown") first?.focus();
      else if (input.value.trim() && index && !failed) first?.click();
    }
  });
  panel.addEventListener("keydown", event => {
    if (!event.target.matches(".finder-result") || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const links = [...results.querySelectorAll("a")];
    const next = links.indexOf(event.target) + (event.key === "ArrowDown" ? 1 : -1);
    if (next < 0) input.focus();
    else links[next]?.focus();
  });
  panel.addEventListener("click", event => {
    if (event.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || event.defaultPrevented ||
        event.target.closest("input, textarea, select, [contenteditable], dialog") || document.querySelector("dialog[open]")) return;
    event.preventDefault();
    open();
  });
  function deepLink() {
    if (location.hash !== "#search") return;
    history.replaceState(history.state, "", location.pathname + location.search);
    open();
  }
  window.addEventListener("hashchange", deepLink);
  deepLink();
})();
