/*
 * Canonical content source for the generated resident profile pages.
 * After editing profile copy, media, or links, run:
 *   node tools/build-static-profile-pages.mjs
 * The legacy browser renderer remains here as a compatibility fallback.
 */
(() => {
  const profiles = {
    "sabrina-brachypelma-hamorii": {
      seoTitle: "Brachypelma hamorii – Mexican Red-Knee | Introvertebrates",
      seoDescription: "Learn about Brachypelma hamorii, the Mexican red-knee tarantula: habitat, identification, defensive hairs and conservation, with original photographs of Sabrina.",
      resident: "Sabrina",
      species: "Brachypelma hamorii",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Mexico",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "The World Spider Catalog treats Brachypelma hamorii as an accepted Mexican species in the family Theraphosidae. Its taxonomic history matters because animals now identified as B. hamorii were frequently presented under the name B. smithi in older literature and in the hobby.",
        "This profile therefore uses the full accepted name rather than relying on the broad “Mexican red-knee” label. The catalog also flags international trade restrictions, making provenance and accurate identification part of the species story."
      ],
      sources: [
        { label: "World Spider Catalog — Brachypelma hamorii", url: "https://wsc.nmbe.ch/spec-data/43881" },
        { label: "Biodiversity Data Journal — conservation profile, habitat, and ecology", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6858399/" }
      ],
      image: "sabrina-brachypelma-hamorii.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Sabrina, a Brachypelma hamorii tarantula with vivid orange knee markings",
      intro: "This is Sabrina, my Brachypelma hamorii. You might know the species as the Mexican red knee.",
      gallery: [
        { file: "sabrina-knee-detail-2026.jpg", alt: "Close portrait of Sabrina showing her eyes and vivid orange knee markings", caption: "Face and knee markings · 2026", width: 1600, height: 1067 },
        { file: "sabrina-habitat.jpg", alt: "Sabrina positioned among wood and dry enclosure planting", caption: "Sabrina in her habitat · 2026", width: 1600, height: 900 },
        { file: "sabrina-retreat.jpg", alt: "Sabrina at the entrance to her retreat", caption: "At the retreat · 2024", width: 1600, height: 900 }
      ],
      video: { id: "IXY2w7nUmoA", kind: "short", title: "Meet Sabrina: My Mexican red-knee tarantula", note: "A short introduction to Sabrina and the markings that make Brachypelma hamorii so recognisable." }
    },
    "ceratogyrus-darlingi": {
      seoTitle: "Ceratogyrus darlingi – Horned Tarantula | Introvertebrates",
      seoDescription: "Explore Ceratogyrus darlingi, a southern African horned tarantula: taxonomy, silk-lined retreats and behaviour, with photographs and observations of Gunnar.",
      resident: "Gunnar",
      species: "Ceratogyrus darlingi",
      group: "Tarantula",
      sex: "Confirmed male",
      family: "Theraphosidae",
      range: "Southern Africa",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Ceratogyrus darlingi is an accepted theraphosid species with a catalogued distribution across southern Africa. It was described by R. I. Pocock in 1897 and is the type species of the genus Ceratogyrus.",
        "The species has accumulated several historical names and interpretations, later reviewed in work on African Harpactirinae. This page follows the current catalogued combination and keeps broader behavioural claims separate from the documented collection record."
      ],
      sources: [
        { label: "World Spider Catalog — Ceratogyrus darlingi", url: "https://wsc.nmbe.ch/spec-data/43902" },
        { label: "Koedoe — revision and natural history of Ceratogyrus", url: "https://koedoe.co.za/index.php/koedoe/article/view/422" }
      ],
      image: "ceratogyrus-darlingi.jpg",
      imageWidth: 1600,
      imageHeight: 900,
      alt: "Gunnar, a Ceratogyrus darlingi tarantula, fully visible on pale sandy substrate",
      intro: "This is Gunnar, my Ceratogyrus darlingi. He’s a male of the species often called the rear-horned baboon spider.",
      gallery: [
        { file: "darlingi-retreat.jpg", alt: "Ceratogyrus darlingi partly visible within a webbed wooden retreat", caption: "Inside the retreat · 2025", width: 1600, height: 900 },
        { file: "gunnar-retreat-portrait.jpg", alt: "Gunnar, my Ceratogyrus darlingi, at his retreat", caption: "At the retreat entrance", width: 1600, height: 1335 },
        { file: "darlingi-terrestrial.jpg", alt: "Ceratogyrus darlingi on pale sandy substrate", caption: "Terrestrial enclosure · 2025", width: 1600, height: 900 }
      ],
      video: { id: "WvyBlNpTxQI", title: "Introducing Gunnar, my Ceratogyrus darlingi", note: "A closer introduction to Gunnar and his place in the Introvertebrates collection." }
    },
    "chilobrachys-fimbriatus": {
      seoTitle: "Chilobrachys fimbriatus – Indian Tarantula | Introvertebrates",
      seoDescription: "Discover Chilobrachys fimbriatus from India: its silk-lined burrows, retreat behaviour and taxonomy, with original spider photographs and natural-history sources.",
      resident: "Current resident",
      species: "Chilobrachys fimbriatus",
      group: "Tarantula",
      sex: "Unknown",
      family: "Theraphosidae",
      range: "India",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Chilobrachys fimbriatus is an accepted Indian tarantula described by Pocock in 1899. The World Spider Catalog places it in Theraphosidae and records a later taxonomic history involving the name Ischnocolus decoratus.",
        "I’ve included my rehousing video and a separate clip of a feeding strike."
      ],
      sources: [
        { label: "World Spider Catalog — Chilobrachys fimbriatus", url: "https://wsc.nmbe.ch/spec-data/43922" },
        { label: "Frontiers in Arachnid Science — distribution and natural history of Chilobrachys", url: "https://www.frontiersin.org/journals/arachnid-science/articles/10.3389/frchs.2025.1598438/full" }
      ],
      image: "chilobrachys-fimbriatus.jpg",
      imageWidth: 1600,
      imageHeight: 1067,
      alt: "Front view of my Chilobrachys fimbriatus",
      intro: "This is my Chilobrachys fimbriatus, a species of tarantula from India. I’ve included both the rehousing and a feeding clip below.",
      gallery: [
        { file: "fimbriatus-webbing.jpg", alt: "Webbing in my Chilobrachys fimbriatus enclosure", caption: "Dense web structure · 2025", width: 1600, height: 1425 },
        { file: "fimbriatus-retreat.jpg", alt: "The retreat in my Chilobrachys fimbriatus enclosure", caption: "Among leaf litter · 2025", width: 1600, height: 900 }
      ],
      video: { id: "iPIhIsNKUaY", title: "Rehousing my Chilobrachys fimbriatus", note: "A full rehousing video showing the animal, its retreat, and the enclosure work behind the profile." }
    },
    "chilobrachys-kaeng-krachan": {
      seoTitle: "Chilobrachys sp. Kaeng Krachan | Introvertebrates",
      seoDescription: "Explore the web-building Chilobrachys sp. “Kaeng Krachan” and its extensive silk retreats. Learn why this hobby label is not a formally described species.",
      resident: "Current resident",
      species: "Chilobrachys sp. “Kaeng Krachan”",
      group: "Tarantula",
      sex: "Unknown",
      family: "Theraphosidae",
      range: "Hobby locality label; exact range unresolved",
      taxonomicStatus: "Informal designation",
      naturalHistory: [
        "Chilobrachys sp. “Kaeng Krachan” is an informal hobby designation, not a formally published binomial with an author and description. The name is retained because it is the label attached to this individual, but it should not be treated as a settled species identification.",
        "The World Spider Catalog recognises the genus Chilobrachys while not listing “Kaeng Krachan” as an accepted species. Until a formal revision connects this hobby form to described material, the profile deliberately avoids precise range, conservation, and species-level biological claims."
      ],
      sources: [
        { label: "World Spider Catalog — genus Chilobrachys", url: "https://www.wsc.nmbe.ch/genus-catalog/3515/Chilobrachys" },
        { label: "Frontiers in Arachnid Science — distribution and natural history of Chilobrachys", url: "https://www.frontiersin.org/journals/arachnid-science/articles/10.3389/frchs.2025.1598438/full" }
      ],
      image: "chilobrachys-kaeng-krachan-portrait-2026.jpg",
      imageWidth: 1024,
      imageHeight: 758,
      alt: "Close portrait of Chilobrachys sp. Kaeng Krachan showing its eyes, warm brown carapace and legs against silk webbing",
      intro: "I keep this tarantula under the name Chilobrachys sp. “Kaeng Krachan”. Kaeng Krachan is a place name. I don’t have a confirmed species identification for this spider.",
      gallery: [
        { file: "kaeng-webbing.jpg", alt: "Chilobrachys sp. Kaeng Krachan standing on a broad sheet of webbing", caption: "On the web sheet · 2026", width: 1600, height: 900 },
        { file: "kaeng-full-body.jpg", alt: "Full-body view of Chilobrachys sp. Kaeng Krachan inside the enclosure", caption: "Full-body view · 2025", width: 1600, height: 900 },
        { file: "kaeng-paludarium.jpg", alt: "Planted paludarium built for Chilobrachys sp. Kaeng Krachan", caption: "The paludarium · 2025", width: 1600, height: 900 }
      ],
      video: { id: "-axko1BGf0s", title: "Building a jungle paludarium for Chilobrachys sp. Kaeng Krachan", note: "The complete enclosure build behind this resident’s dark, humid presentation." }
    },
    "elvira-chilobrachys-natanicharum": {
      seoTitle: "Chilobrachys natanicharum – Electric Blue | Introvertebrates",
      seoDescription: "Learn about Chilobrachys natanicharum, the electric-blue tarantula described from Thailand in 2023. See its taxonomy, silk retreats and photographs of Elvira.",
      resident: "Elvira",
      species: "Chilobrachys natanicharum",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Thailand",
      taxonomicStatus: "Described in 2023",
      naturalHistory: [
        "Chilobrachys natanicharum was formally described from Thailand in 2023. Before that publication, the electric-blue form was already known in the pet trade, but it lacked a published scientific description tying the name to diagnostic material.",
        "The original ZooKeys paper provides the taxonomic baseline for the species and documents the blue structural colour that made it conspicuous. Elvira’s portrait adds an individual collection record without replacing that formal description."
      ],
      sources: [{ label: "ZooKeys — original description of Chilobrachys natanicharum", url: "https://zookeys.pensoft.net/article/106278/" }],
      image: "elvira-chilobrachys-natanicharum.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Close portrait of Elvira, a Chilobrachys natanicharum tarantula",
      intro: "This is Elvira, my Chilobrachys natanicharum. The electric blue tarantula only got its scientific name in 2023.",
      gallery: [
        { file: "elvira-blue-detail.jpg", alt: "Close portrait of Elvira showing violet-blue structural colour on her raised legs", caption: "Electric-blue detail · close view", width: 1600, height: 898 },
        { file: "elvira-retreat.jpg", alt: "Full-body view of Elvira against moss and dark substrate", caption: "Full-body view · 2024", width: 1600, height: 900 },
        { file: "elvira-blue-legs.jpg", alt: "Elvira, a Chilobrachys natanicharum, showing blue leg markings beside silk and cork", caption: "Blue leg markings and the retreat", width: 1600, height: 1255 }
      ],
      video: { id: "V_QQOjU2T28", title: "Chilobrachys natanicharum: The most beautiful tarantula", note: "A species-focused look at the electric-blue tarantula represented in the collection by Elvira." }
    },
    "ruby-chromatopelma-cyaneopubescens": {
      seoTitle: "Chromatopelma cyaneopubescens – Greenbottle Blue | Introvertebrates",
      seoDescription: "Explore Chromatopelma cyaneopubescens, the Venezuelan greenbottle blue tarantula: colourful markings, surface webbing, habitat and photographs of Ruby.",
      resident: "Ruby",
      species: "Chromatopelma cyaneopubescens",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Venezuela",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Chromatopelma cyaneopubescens is the accepted type species of Chromatopelma and the only currently recognised species in the genus. The World Spider Catalog records its distribution in Venezuela.",
        "Ruby is my Chromatopelma cyaneopubescens. The species is native to Venezuela."
      ],
      sources: [
        { label: "World Spider Catalog — Chromatopelma cyaneopubescens", url: "https://www.wsc.nmbe.ch/spec-data/43941" },
        { label: "Anartia — distribution and habitat associations of Chromatopelma cyaneopubescens", url: "https://www.produccioncientifica.luz.edu.ve/index.php/anartia/article/download/41442/47822/" }
      ],
      image: "ruby-frontal-portrait-2026.jpg",
      imageWidth: 1600,
      imageHeight: 900,
      alt: "Frontal portrait of Ruby, a Chromatopelma cyaneopubescens tarantula, between rocks on sandy substrate",
      intro: "Ruby is my Chromatopelma cyaneopubescens. I usually stick to Ruby. It’s considerably quicker to say.",
      gallery: [
        { file: "ruby-profile-2026.jpg", alt: "Full-body portrait of Ruby showing blue legs, a green carapace, and an orange abdomen", caption: "Full-body portrait · 2026", width: 1600, height: 1068 },
        { file: "ruby-feeding.jpg", alt: "Ruby, my Chromatopelma cyaneopubescens, with blue legs and an orange abdomen", caption: "Feeding response · 2026", width: 1600, height: 900 },
        { file: "ruby-colour.jpg", alt: "Close dorsal view of Ruby showing blue legs and a warm orange abdomen", caption: "Colour and texture · 2025", width: 1600, height: 900 }
      ],
      video: { id: "SYVBvfz9fh8", kind: "short", title: "Ruby’s best strikes since day one", note: "A fast collection of Ruby’s feeding responses, presented as an Introvertebrates Short." }
    },
    "grammostola-pulchripes": {
      seoTitle: "Grammostola pulchripes – Chaco Golden-Knee | Introvertebrates",
      seoDescription: "Read about Grammostola pulchripes, the Chaco golden-knee tarantula: South American range, habitat and distinctive leg markings, illustrated with Runa's photos.",
      resident: "Runa",
      species: "Grammostola pulchripes",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Brazil, Paraguay and Argentina",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Grammostola pulchripes is an accepted theraphosid recorded from Brazil, Paraguay, and Argentina. It was originally described in Eurypelma in 1891 and moved into Grammostola soon afterwards.",
        "This species is also known as the Chaco golden knee."
      ],
      sources: [
        { label: "World Spider Catalog — Grammostola pulchripes", url: "https://wsc.nmbe.ch/spec-data/44063/Grammostola_pulchripes" },
        { label: "Journal of Natural History — Grammostola distribution and habitats in Argentina", url: "https://ri.conicet.gov.ar/bitstream/handle/11336/7551/CONICET_Digital_Nro.7610_G.pdf?sequence=8" }
      ],
      image: "runa-dorsal-portrait-2026.jpg",
      imageWidth: 1600,
      imageHeight: 1445,
      alt: "Dorsal portrait of Runa, a Grammostola pulchripes, showing the carapace, golden leg bands and dense setae",
      intro: "This is Runa, my Grammostola pulchripes. You may know the species as the Chaco golden knee.",
      gallery: [
        { file: "pulchripes-close.jpg", alt: "Close view of Grammostola pulchripes showing the pale bands on its legs", caption: "Golden-knee detail · 2024", width: 1600, height: 900 },
        { file: "pulchripes-terrestrial.jpg", alt: "Grammostola pulchripes on reddish substrate", caption: "Terrestrial view · 2024", width: 1600, height: 900 },
        { file: "pulchripes-habitat.jpg", alt: "Grammostola pulchripes beside cork bark and dry enclosure planting", caption: "In the enclosure · 2024", width: 1600, height: 900 }
      ],
      video: { id: "Uveo9KLDKro", title: "Meet the Chaco golden-knee tarantula up close", note: "A species-focused introduction to Grammostola pulchripes and its distinctive golden bands." }
    },
    "linothele-fallax": {
      seoTitle: "Linothele fallax – Curtain-Web Spider | Introvertebrates",
      seoDescription: "Discover Linothele fallax, a South American curtain-web spider—not a tarantula. Explore its silk retreat, taxonomy, hunting behaviour, photographs and video.",
      resident: "Current resident",
      species: "Linothele fallax",
      group: "Curtain-web spider",
      sex: "Unknown",
      family: "Dipluridae",
      range: "Bolivia and Brazil",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Linothele fallax is a South American mygalomorph recorded from Bolivia and Brazil. It belongs to Dipluridae rather than Theraphosidae, so it is a close mygalomorph relative of tarantulas but is not itself a tarantula.",
        "The species was originally described as Diplura fallax in 1926 and later placed in Linothele. Its orange carapace and patterned abdomen make the current resident visually distinctive, while the family placement supplies the more important biological context."
      ],
      sources: [
        { label: "World Spider Catalog — genus Linothele", url: "https://www.wsc.nmbe.ch/genus-catalog/991/Linothele" },
        { label: "Dupérré, Tapia & Bond (2023), Arthropoda — Ecuadorian Linothele revision", url: "https://www.mdpi.com/2813-3323/1/3/10" },
        { label: "Biomacromolecules (2021) — surface properties of Linothele fallax web silk", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8672351/" }
      ],
      image: "linothele-fallax-portrait-2026.jpg",
      imageWidth: 1600,
      imageHeight: 1221,
      alt: "Linothele fallax showing an orange carapace, banded abdomen and long legs over a silk-lined retreat",
      intro: "My Linothele fallax has its own alarm system. The spider can pick up vibrations travelling through the silk.",
      gallery: [
        { file: "fallax-webbing.jpg", alt: "Linothele fallax standing on dense white curtain webbing", caption: "Curtain webbing · 2025", width: 1600, height: 1221 },
        { file: "fallax-dorsal-detail.jpg", alt: "Dorsal photograph of Linothele fallax showing the orange carapace and striped abdomen", caption: "Dorsal markings", width: 1600, height: 1535 },
        { file: "fallax-habitat.jpg", alt: "Linothele fallax partly visible among leaf litter and moss", caption: "Habitat view · 2025", width: 1600, height: 900 }
      ],
      video: { id: "6yuCc4-XAwU", kind: "short", title: "Spider snapshot: Linothele fallax", note: "A compact species snapshot of the tiger curtain-web spider." }
    },
    "sonja-mauremys-reevesii": {
      seoTitle: "Mauremys reevesii – Reeves's Turtle | Introvertebrates",
      seoDescription: "Learn about Mauremys reevesii, Reeves's turtle: East Asian freshwater habitats, basking behaviour and shell features, with original photographs of Sonja.",
      resident: "Sonja",
      species: "Mauremys reevesii",
      group: "Reeves’s turtle",
      sex: "Confirmed female",
      family: "Geoemydidae",
      range: "East Asia",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Mauremys reevesii is a geoemydid freshwater turtle native to East Asia. Authoritative range summaries place native populations across temperate and subtropical China and the Korean Peninsula, with the status of populations elsewhere complicated by introductions and historical movement.",
        "Sonja’s profile is intentionally separate from the invertebrate taxonomy used elsewhere on the site. Her section will develop around aquatic behaviour, habitat use, and verified keeper observations rather than forcing a turtle into a spider-oriented template."
      ],
      sources: [
        { label: "The Reptile Database — Mauremys reevesii", url: "https://reptile-database.reptarium.cz/Mauremys/reevesii" },
        { label: "U.S. Geological Survey — species profile", url: "https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=1228" }
      ],
      image: "sonja-basking-portrait-2026.jpg",
      imageWidth: 1600,
      imageHeight: 900,
      alt: "Sonja, my Mauremys reevesii, on a basking ledge",
      intro: "How did a turtle end up on a website called Introvertebrates? Well, this is Sonja, my Reeves’s turtle. She’s the only one in this collection with a backbone.",
      gallery: [
        { file: "sonja-close.jpg", alt: "Sonja lifting her head and forelegs toward the camera", caption: "Sonja up close · 2025", width: 1600, height: 900 },
        { file: "sonja-shore.jpg", alt: "Sonja at the planted shoreline of her enclosure", caption: "Shoreline habitat · 2025", width: 1600, height: 898 }
      ],
      video: { id: "lEVuJhaAlNY", title: "Sonja’s new home", note: "A complete look at the home created for Sonja, the collection’s Reeves’s turtle." }
    },
    "bella-monocentropus-balfouri": {
      seoTitle: "Monocentropus balfouri – Bella | Introvertebrates",
      seoDescription: "Explore Monocentropus balfouri, a blue-legged tarantula native to Socotra. Learn about the species' habitat and silk retreats through Bella's photographs.",
      resident: "Bella",
      species: "Monocentropus balfouri",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Socotra, Yemen",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Monocentropus balfouri is an accepted theraphosid known from Socotra, Yemen, and is the type species of Monocentropus. A recent integrative revision retained the species in the genus while reorganising related taxa.",
        "Bella and Belinda have separate pages because they are separate animals, even though their species-level natural history is shared. Bella’s page foregrounds the more open blue-and-cream portrait and her own future Codex record."
      ],
      sources: [
        { label: "World Spider Catalog — Monocentropus balfouri", url: "https://wsc.nmbe.ch/spec-data/44317" },
        { label: "ZooKeys — integrative revision of Monocentropus and Socotran habitat", url: "https://www.utupub.fi/server/api/core/bitstreams/4830c6e0-07a8-40bd-8c91-e7e034e76598/content" }
      ],
      image: "bella-monocentropus-balfouri.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Bella, a blue and cream Monocentropus balfouri tarantula",
      intro: "I have two Monocentropus balfouri. This is Bella. The other one is called Belinda.",
      gallery: [
        { file: "bella-close.jpg", alt: "Close view of Bella showing her pale carapace and blue legs", caption: "Bella up close · 2024", width: 1600, height: 900 },
        { file: "bella-retreat.jpg", alt: "Bella facing outward from a rounded webbed retreat", caption: "At the retreat · 2024", width: 1600, height: 900 },
        { file: "bella-webbing.jpg", alt: "Bella on white webbing", caption: "Webbed enclosure · 2024", width: 1600, height: 900 }
      ],
      video: { id: "fjac-dh_wAQ", kind: "short", title: "Discover Bella: Monocentropus balfouri", note: "A short individual introduction to Bella and her distinctive blue-and-cream colouring." }
    },
    "belinda-monocentropus-balfouri": {
      seoTitle: "Monocentropus balfouri – Belinda | Introvertebrates",
      seoDescription: "Discover the Socotra tarantula Monocentropus balfouri through taxonomy, habitat and burrow behaviour, plus Belinda's blue-and-cream portraits and webbing.",
      resident: "Belinda",
      species: "Monocentropus balfouri",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Socotra, Yemen",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Monocentropus balfouri is an accepted theraphosid known from Socotra, Yemen, and is the type species of Monocentropus. A recent integrative revision retained the species in the genus while reorganising related taxa.",
        "I keep separate records for Belinda and Bella, my two Monocentropus balfouri."
      ],
      sources: [
        { label: "World Spider Catalog — Monocentropus balfouri", url: "https://wsc.nmbe.ch/spec-data/44317" },
        { label: "ZooKeys — integrative revision of Monocentropus and Socotran habitat", url: "https://www.utupub.fi/server/api/core/bitstreams/4830c6e0-07a8-40bd-8c91-e7e034e76598/content" }
      ],
      image: "belinda-monocentropus-balfouri.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Close portrait of Belinda, a Monocentropus balfouri tarantula, showing blue legs and cream markings among webbed cork",
      intro: "This is Belinda, one of my two Monocentropus balfouri. I filmed the build of her vivarium.",
      video: { id: "ghR2QufL78U", title: "The science behind a vivarium: Belinda’s new setup", note: "A longer build and husbandry video centred on Belinda’s enclosure." }
    },
    "omothymus-violaceopes": {
      seoTitle: "Omothymus violaceopes – Arboreal Tarantula | Introvertebrates",
      seoDescription: "Learn about Omothymus violaceopes from Malaysia and Singapore: tree retreats and male colour changes, with photographs of Orion.",
      resident: "Orion",
      collectionStatus: "former",
      species: "Omothymus violaceopes",
      group: "Tarantula",
      sex: "Confirmed male",
      family: "Theraphosidae",
      range: "Peninsular Malaysia and Singapore",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Omothymus violaceopes is an accepted theraphosid recorded from Peninsular Malaysia and Singapore. It was originally described under a different generic placement and has appeared in older literature and the hobby as Lampropelma violaceopes.",
        "The current profile follows Omothymus, the combination accepted by the World Spider Catalog. That naming history is worth preserving because older videos, labels, and care discussions may still use the former genus.",
        "The species changes colour with maturity. Mature males are typically more slender and browner than females."
      ],
      sources: [
        { label: "World Spider Catalog — genus Omothymus", url: "https://www.wsc.nmbe.ch/genus/5543" },
        { label: "Nature in Singapore — Singapore blue tarantula habitat record", url: "https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/10/2023/01/NIS-2023-0008.pdf" },
      ],
      image: "omothymus-violaceopes.jpg",
      imageWidth: 1600,
      imageHeight: 900,
      alt: "Orion, an Omothymus violaceopes tarantula, standing vertically on bark",
      intro: "Orion was my male Omothymus violaceopes. He’s since passed away. I’ve kept his page here along with my photos and video of him.",
      gallery: [
        { file: "violaceopes-arboreal.jpg", alt: "Full-body view of Orion positioned vertically on bark", caption: "Long-legged arboreal posture · 2024", width: 1600, height: 900 },
        { file: "violaceopes-colour.jpg", alt: "Sharp close view of Orion showing his eye cluster and violet colour on the legs", caption: "Eye cluster and violet colour · 2025", width: 1600, height: 900 },
        { file: "violaceopes-full-body.jpg", alt: "Extreme macro view of violet and golden setae on Orion", caption: "Violet and golden setae · 2025", width: 1600, height: 900 }
      ],
      video: { id: "UPEjF670oIA", title: "Meet Omothymus violaceopes: The stunning blue tarantula", note: "A species-focused introduction to the Singapore blue tarantula." }
    },
    "clara-psalmopoeus-irminia": {
      seoTitle: "Psalmopoeus irminia – Venezuelan Suntiger | Introvertebrates",
      seoDescription: "Discover Psalmopoeus irminia, an arboreal tarantula from northern South America: taxonomy, habitat and orange markings, illustrated with photographs of Clara.",
      resident: "Clara",
      species: "Psalmopoeus irminia",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Venezuela, Guyana and Brazil",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Psalmopoeus irminia is an accepted theraphosid described in 1994 and recorded from Venezuela, Guyana, and Brazil. The World Spider Catalog retains the species in Psalmopoeus and lists the original description alongside later taxonomic treatments.",
        "Clara is the Psalmopoeus irminia in my collection."
      ],
      sources: [{ label: "World Spider Catalog — Psalmopoeus irminia", url: "https://wsc.nmbe.ch/spec-data/44467" }],
      image: "clara-psalmopoeus-irminia.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Clara, my Psalmopoeus irminia, among green leaves",
      intro: "This is Clara, my Psalmopoeus irminia. She’s an arboreal tarantula from northern South America.",
      gallery: [
        { file: "clara-climbing.jpg", alt: "Clara on a vertical piece of bark", caption: "On bark · 2025", width: 1600, height: 900 },
        { file: "clara-webbing.jpg", alt: "Clara at the entrance to her retreat", caption: "At the webbed retreat · 2025", width: 1600, height: 900 },
        { file: "clara-retreat.jpg", alt: "Clara’s arboreal retreat", caption: "Inside the retreat · 2024", width: 1600, height: 900 },
        { file: "clara-eye-cluster.jpg", alt: "Close crop of Clara’s compact eye cluster, with reflections on the dark eyes", caption: "Clara’s eye cluster · close crop", width: 509, height: 343 }
      ],
      video: { id: "F8HVJVy4PdE", title: "Meet Clara: The Venezuelan sun tiger", note: "A full introduction to Clara and Psalmopoeus irminia on the Introvertebrates channel." }
    },
    "psyttala-horrida": {
      seoTitle: "Psyttala horrida – African Assassin Bug | Introvertebrates",
      seoDescription: "Explore Psyttala horrida, a predatory African assassin bug: taxonomy, piercing-sucking mouthparts and nymph development, with photographs of the colony.",
      resident: "Current colony",
      species: "Psyttala horrida",
      group: "Assassin bug",
      sex: "Mixed colony",
      family: "Reduviidae",
      range: "Africa",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Psyttala horrida is an African assassin bug in the family Reduviidae. A modern morphological study describes its eggs and nymphs and notes that all six recognised species of Psyttala are African generalist predators of insects and other arthropods.",
        "The same study addresses a common spelling problem: Psyttala is the original and correct genus spelling, while “Psytalla” is widely repeated in error. This profile uses Psyttala consistently and treats the group as a colony rather than inventing individual records."
      ],
      sources: [{ label: "Morphological study of Psyttala horrida eggs and nymphs", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9696875/" }],
      image: "psyttala-horrida.jpg",
      imageWidth: 1600,
      imageHeight: 900,
      alt: "An adult Psyttala horrida from my colony",
      intro: "I’ve kept a colony of Psyttala horrida for several years. These assassin bugs are among the insects I keep alongside my spiders.",
      gallery: [
        { file: "psyttala-nymph.jpg", alt: "Orange and black Psyttala horrida nymph showing its wingless body", caption: "Nymph colour and wingless body · 2025", width: 1600, height: 900 },
        { file: "psyttala-on-bark-2026.jpg", alt: "Side view of Psyttala horrida with orange legs gripping vertical bark", caption: "Climbing bark", width: 1080, height: 1080 },
        { file: "psyttala-foliage.jpg", alt: "Adult Psyttala horrida on green foliage", caption: "Adult among foliage", width: 1600, height: 900 },
        { file: "psyttala-ground.jpg", alt: "Adult Psyttala horrida on the enclosure floor", caption: "Adult on the enclosure floor · 2025", width: 1600, height: 900 }
      ],
      video: { id: "sr930b5ycrg", title: "Creating a beautiful assassin bug habitat", note: "The enclosure build and environmental thinking behind the assassin bugs in the collection." }
    },
    "pachnoda-marginata": {
      seoTitle: "Pachnoda marginata – Sun Beetle | Introvertebrates",
      seoDescription: "Learn about Pachnoda marginata, the sun beetle: adult feeding, larval development and habitat, with original photographs from the Introvertebrates colony.",
      resident: "Current colony",
      species: "Pachnoda marginata",
      group: "Sun beetle",
      sex: "Mixed colony",
      family: "Scarabaeidae",
      range: "Africa",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Pachnoda marginata is a scarab beetle in the family Scarabaeidae, commonly called a sun beetle or marginated Congo chafer. GBIF’s backbone taxonomy retains the species under Pachnoda and records the original Drury authorship.",
        "The collection is represented as a colony because the images and future observations concern several beetles and their shared enclosure. Subspecies-level labels are intentionally omitted until the colony’s identification can be documented more precisely."
      ],
      sources: [{ label: "GBIF Backbone Taxonomy — Pachnoda marginata", url: "https://www.gbif.org/species/1081779" }],
      image: "pachnoda-marginata.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Two adult Pachnoda marginata sun beetles on a branch",
      intro: "These are my sun beetles, Pachnoda marginata. I keep a colony, so I get to follow the whole life cycle.",
      gallery: [
        { file: "pachnoda-group.jpg", alt: "A group of Pachnoda marginata beetles on dark wood", caption: "Colony group · 2024", width: 1600, height: 900 },
        { file: "pachnoda-close.jpg", alt: "Close frontal view of a Pachnoda marginata beetle on wood", caption: "Head and pronotum detail · 2024", width: 1600, height: 900 },
        { file: "pachnoda-pair.jpg", alt: "Pair of Pachnoda marginata beetles meeting on a branch", caption: "Pair on a branch · 2024", width: 1600, height: 900 }
      ],
      video: { id: "o7Ja1Ro3jDo", title: "The beautiful lives of sun beetles", note: "A longer look at the sun beetles’ life cycle, behaviour, and enclosure." }
    },
    "siuzi-theraphosa-apophysis": {
      resident: "Siuzi",
      species: "Theraphosa apophysis",
      seoTitle: "Siuzi, my Theraphosa apophysis tarantula | Introvertebrates",
      seoDescription: "Watch Siuzi carry soil out of her burrow. I’ve put together my photos, feeding observations and video of this female Theraphosa apophysis.",
      group: "Tarantula",
      sex: "Confirmed female",
      family: "Theraphosidae",
      range: "Colombia, Venezuela and Brazil",
      taxonomicStatus: "Accepted species",
      naturalHistory: [
        "Theraphosa apophysis is an accepted theraphosid recorded from Colombia, Venezuela, and Brazil. It was described in 1991 as Pseudotheraphosa apophysis and later transferred to Theraphosa.",
        "That taxonomic history explains why older sources may use a different genus. Siuzi’s profile adds a documented individual case study and close portrait while keeping those keeper observations separate from species-wide conclusions."
      ],
      sources: [
        { label: "World Spider Catalog — Theraphosa apophysis", url: "https://wsc.nmbe.ch/spec-data/44582" },
        { label: "Ecology and Evolution — natural orientation and climbing observations in tarantulas", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13106993/" }
      ],
      image: "siuzi-theraphosa-apophysis.jpg",
      imageWidth: 1600,
      imageHeight: 898,
      alt: "Siuzi, my Theraphosa apophysis, in her enclosure",
      intro: "This is Siuzi, my Theraphosa apophysis. I’ve filmed her walking and carrying soil out of her burrow.",
      gallery: [
        { src: "../assets/learn/behaviour/siuzi-carrying-soil.webp", alt: "Siuzi holding a clump of soil between her mouthparts at the entrance to her burrow", caption: "Carrying soil out of her burrow · Video still", width: 404, height: 303 },
        { file: "siuzi-face.jpg", alt: "Extreme close view of Siuzi’s face and mouthparts", caption: "Face detail · 2025", width: 1600, height: 900 },
        { file: "siuzi-habitat.jpg", alt: "Siuzi with a large roach", caption: "Feeding response · 2025", width: 1600, height: 898 },
        { file: "siuzi-retreat.jpg", alt: "Siuzi facing outward from beneath a cork retreat", caption: "At the retreat · 2024", width: 1600, height: 900 }
      ],
      video: { id: "f3f4iNm1e7k", title: "When mold grows on a tarantula: A case study with Siuzi", note: "A detailed, individual case study documenting Siuzi and the response to an unusual health concern." }
    }
  };

  const fieldGuides = {
    "sabrina-brachypelma-hamorii": {
      lifestyle: "A ground-dwelling tarantula associated with terrestrial retreats in seasonally dry parts of western Mexico. Shelter and substrate are central to how the animal uses its space.",
      standout: "The orange bands across the leg joints are the most immediate visual cue. The abdomen also carries defensive urticating hairs, so observation is safer than handling.",
      inCare: "I’ve given Sabrina deep substrate, a retreat and access to water. I keep the surface dry and record her <a href=\"#codex-record\">feeds and moults in the Codex</a>."
    },
    "ceratogyrus-darlingi": {
      lifestyle: "A terrestrial southern African tarantula that uses a silk-lined retreat and can reshape the ground around it.",
      standout: "Ceratogyrus is known for the horn-like structure on the carapace. It is an unusual feature among tarantulas and a useful starting point for comparing African theraphosids.",
      inCare: "I’ve given Gunnar enough substrate to dig in and a retreat he can disappear into. I can watch the entrance without having to lift anything."
    },
    "chilobrachys-fimbriatus": {
      lifestyle: "An Indian, retreat-oriented tarantula that spends much of its time in a burrow or behind dense silk. Its webbing can join substrate, leaves, and enclosure furniture into one structure.",
      standout: "Silk laid around the entrance can carry vibrations back to the spider.",
      inCare: "I’ve given my <i>Chilobrachys fimbriatus</i> plenty of substrate to dig in and places to attach the silk. I try to leave the webbing intact."
    },
    "chilobrachys-kaeng-krachan": {
      lifestyle: "I use the name Chilobrachys sp. “Kaeng Krachan” for this tarantula. The species identification is still uncertain.",
      standout: "A locality name helps keep track of which spider people are referring to. It doesn’t settle which species it belongs to.",
      inCare: "I set up a paludarium for this spider and filmed a feeding strike in slow motion."
    },
    "elvira-chilobrachys-natanicharum": {
      lifestyle: "A burrowing tarantula described from Thailand in 2023.",
      standout: "Electric-blue colour is central to the original description. The authors discuss structural colour in tarantulas, while formal identification rests on the species diagnosis rather than colour alone.",
      inCare: "Elvira has a deep retreat and plenty of places to attach her silk. I’ve written more about <a href=\"../spider-behaviour.html#burrowing\">how spiders modify their retreats</a> in the behaviour guide."
    },
    "ruby-chromatopelma-cyaneopubescens": {
      lifestyle: "A terrestrial Venezuelan tarantula notable for laying extensive silk across the surface around its shelter. The species comes from a comparatively dry, exposed landscape.",
      standout: "The greenbottle blue is known for its blue legs, greenish carapace and orange abdomen.",
      inCare: "I keep Ruby’s enclosure well ventilated, with a dry upper layer, a retreat and water."
    },
    "grammostola-pulchripes": {
      lifestyle: "A South American tarantula recorded in comparatively humid Argentine habitats, including wet Chaco, eastern Espinal and northern Yungas. The resident’s ground-level shelter and substrate use are documented separately in this collection.",
      standout: "Pale golden bands on the legs give the Chaco golden-knee its familiar common name. The markings remain readable from both overhead and lower viewing angles.",
      inCare: "Runa has a hide, deep substrate and access to water. I keep track of her <a href=\"#codex-record\">feeds and moults in the Codex</a>."
    },
    "linothele-fallax": {
      lifestyle: "A South American curtain-web spider in Dipluridae, not a tarantula. It builds dense sheet and funnel-like silk that links a retreat to the surrounding hunting surface.",
      standout: "The orange carapace, patterned abdomen, and long spinnerets make the animal visually distinct. Its web architecture is an equally important part of the profile.",
      inCare: "I’ve given my <i>Linothele fallax</i> a dark retreat and plenty of places to attach silk. I can watch it feed without disturbing the retreat."
    },
    "sonja-mauremys-reevesii": {
      lifestyle: "Reeves's turtle is a freshwater turtle from East Asia. It moves between water and a dry basking area, so swimming, thermoregulation, and access to ultraviolet light all shape daily life.",
      standout: "The three raised keels on the shell are especially noticeable in younger animals.",
      inCare: "I keep track of Sonja’s growth and what she eats. She has somewhere to climb all the way out of the water to bask, with heat and UVB lighting."
    },
    "bella-monocentropus-balfouri": {
      lifestyle: "A terrestrial, burrow- and web-associated tarantula from the island of Socotra. Silk can connect the retreat, substrate, and nearby structures into a broad working area.",
      standout: "Blue legs, a pale carapace, and a darker abdomen give the species a distinctive high-contrast appearance.",
      inCare: "I’ve given Bella deep substrate and plenty of places to attach her silk."
    },
    "belinda-monocentropus-balfouri": {
      lifestyle: "A terrestrial, burrow- and web-associated tarantula from the island of Socotra. Silk can connect the retreat, substrate, and nearby structures into a broad working area.",
      standout: "The blue-and-cream colour pattern is shared at species level, but posture, web placement, feeding, and moult history remain individual. That is why Belinda has her own page.",
      inCare: "I filmed the <a href=\"#watch-ghR2QufL78U\">vivarium build for Belinda</a>."
    },
    "omothymus-violaceopes": {
      lifestyle: "An arboreal Southeast Asian tarantula associated with elevated retreats in trees. A vertical profile, cover, and access routes matter more than open floor area alone.",
      standout: "Colour changes dramatically with sex and maturity. Females and juveniles are violet-blue; mature males become brown and more slender, so a mature male can look like a very different spider.",
      inCare: "Orion had a piece of upright cork and a place to hide above the ground. I could watch him from outside without disturbing his retreat."
    },
    "clara-psalmopoeus-irminia": {
      lifestyle: "An arboreal tarantula from northern South America.",
      standout: "The Venezuelan suntiger gets its common name from its orange markings.",
      inCare: "Clara has plenty of room to climb. The leaves give her somewhere to hide as well."
    },
    "psyttala-horrida": {
      lifestyle: "A predatory assassin bug from tropical Africa. Like other reduviids, it uses a piercing-sucking rostrum to subdue prey and take in liquefied tissues.",
      standout: "The rough, sculpted body and long legs make the insects look almost plant-like at rest. Their predatory mouthparts also mean they should not be handled casually.",
      inCare: "I keep both adults and nymphs. I record feeds for the colony as a whole. I’d have quite a job keeping track of who ate what."
    },
    "pachnoda-marginata": {
      lifestyle: "A flower chafer whose adult and larval lives use very different resources. Adults visit fruit and flowers, while the grubs develop within rich, decomposing organic material.",
      standout: "The patterned wing covers are the obvious feature, but the complete life cycle—from buried grub to active adult—makes a colony especially useful for observation.",
      inCare: "I keep track of the colony as a whole, from the larvae down in the substrate to the adult beetles."
    },
    "siuzi-theraphosa-apophysis": {
      lifestyle: "A very large terrestrial tarantula from northern South America that uses ground shelter and excavated retreats. Its scale makes secure footing and deep substrate especially important.",
      standout: "The <a href=\"../spider-anatomy.html#front-end\">eyes, fangs and pedipalps</a> are all on the front body section, the prosoma.",
      inCare: "I’ve given Siuzi deep substrate to dig in and a retreat. I’ve also documented <a href=\"#watch-f3f4iNm1e7k\">what happened when I found mould on Siuzi</a> on the channel."
    }
  };

  const naturalHistorySections = {
    "sabrina-brachypelma-hamorii": {
      taxonomy: "The World Spider Catalog treats Brachypelma hamorii as an accepted Mexican species in the family Theraphosidae. Its taxonomic history matters because animals now identified as B. hamorii were frequently presented under the name B. smithi in older literature and in the hobby.",
      shelter: "Published Mexican red-knee records describe burrows and natural cavities beneath logs, rocks and roots in subtropical dry forest. The conservation profile reports no visible silk at burrow entrances and describes nocturnal activity near the retreat. Older accounts do not always separate B. hamorii cleanly from B. smithi, so that identification limit matters.",
      feeding: "This is primarily a sit-and-wait predator. Vibrations and close-range sensory cues bring the spider out to seize passing arthropods, which are subdued with the chelicerae and venom before external digestion. Sabrina's feeding records show one animal in captivity and are kept separate from statements about the wild diet.",
      defence: "Brachypelma carries urticating abdominal hairs that can be released defensively. They can irritate skin and eyes; a calm-looking animal is still best observed without handling.",
      inference: "The natural-history record supports a low terrestrial enclosure with diggable substrate, a stable retreat, water, and secure footing. Sabrina's actual use of that space remains the final check: a setup should respond to the individual rather than to a care-sheet stereotype."
    },
    "ceratogyrus-darlingi": {
      taxonomy: "Ceratogyrus darlingi is an accepted theraphosid species from southern Africa and the type species of Ceratogyrus. The genus was revised with field notes on its natural history, while the current catalogued name preserves a long history of older combinations and interpretations.",
      shelter: "Gallon’s field notes place C. darlingi in lightly wooded grassland and open clearings, with ground burrows associated with rocks, boulders and logs. One retreat beneath a boulder was silk-lined. The backward-inclined horn is distinctive, but these observations do not establish its function.",
      feeding: "General spider biology provides the feeding context: prey movement produces mechanical cues, and capture involves the chelicerae, venom and external digestion. Detailed field diet data for C. darlingi are limited; Gunnar’s prey choices and responses belong to his individual record.",
      defence: "African theraphosids do not have the New World urticating-hair defence. Escape into the retreat, speed, and a defensive posture are more relevant responses, all of which make observation from outside a secure enclosure the appropriate way to study the animal.",
      inference: "A deep, compactable substrate and an anchored starter retreat let the resident construct rather than merely occupy a hide."
    },
    "chilobrachys-fimbriatus": {
      taxonomy: "Chilobrachys fimbriatus is an accepted Indian theraphosid described by Pocock in 1899. The World Spider Catalog records the accepted name and its taxonomic history. The broader ecological comparison here comes from a recent review of the genus, rather than a field study of this individual.",
      shelter: "A recent genus-level review describes Chilobrachys using branched, silk-lined ground burrows, with some young spiders also using tree-trunk retreats. Those findings provide context for this resident’s dense webbing; they do not establish that every C. fimbriatus builds the same structure.",
      feeding: "The genus-level account describes ambush feeding on invertebrates from the retreat. This resident’s doorway and surrounding silk offer a place to observe that behaviour without exposing the animal. Its particular feeding responses remain collection observations.",
      defence: "Chilobrachys lacks urticating hairs and relies more heavily on concealment, speed, and defensive use of the front legs and chelicerae. Dense silk also gives early warning of disturbance, which is another reason to leave an established retreat intact.",
      inference: "Deep substrate, a dark starter cavity, web anchor points, and careful moisture management reflect the retreat-based natural history. Good ventilation and minimal disturbance matter as much as any single humidity number."
    },
    "chilobrachys-kaeng-krachan": {
      taxonomy: "Chilobrachys sp. ‘Kaeng Krachan’ is an informal hobby designation, not a formally described species. The label suggests an association with western Thailand, but no published diagnosis currently links this animal securely to a named species, so exact range and conservation claims would be misleading.",
      shelter: "Other members of the genus Chilobrachys use silk-lined burrows or tree cavities. Until I have a species identification, I’m keeping the comparison at genus level.",
      feeding: "Silk can carry vibrations made by prey. I filmed this individual catching a dubia roach.",
      defence: "Like other Asian Chilobrachys, the animal has no urticating-hair defence. Concealment, speed, and defensive posturing make hands-off observation essential, while the silk provides an early-warning system around the retreat.",
      inference: "The honest care approach is to provide depth, cover, anchor points, ventilation, and a moisture gradient, then document what the animal builds. The unresolved name is a reason for more caution, not for filling the gap with confident hobby lore."
    },
    "elvira-chilobrachys-natanicharum": {
      taxonomy: "Chilobrachys natanicharum was formally described from Thailand in 2023 after being known in the trade as an electric-blue form. The original ZooKeys paper provides the diagnosis, locality data, and taxonomic baseline that the hobby name previously lacked.",
      shelter: "The type series came from mangrove habitat in Thailand. The authors also discuss the use of ground burrows and tree cavities by members of this genus.",
      feeding: "The feeding comparison is an inference from Chilobrachys biology: a retreat-based ambush predator taking invertebrates near its shelter. Published species-specific diet records remain sparse. Elvira’s strikes and feeding outcomes are documented separately in the Codex.",
      defence: "The original description discusses structural explanations for tarantula blue colour, drawing on earlier research; it does not directly measure Elvira’s microscopic structures. This Asian lineage lacks the urticating hairs found in many American tarantulas. Cover and a secure retreat remain central to observing her with little disturbance.",
      inference: "A secure retreat spanning substrate and vertical structure, with abundant silk anchors and good airflow, lets the animal choose how terrestrial or elevated its shelter becomes. The enclosure should make that choice possible without forcing visibility."
    },
    "ruby-chromatopelma-cyaneopubescens": {
      taxonomy: "Chromatopelma cyaneopubescens is a Venezuelan endemic and the only accepted species in its genus. Recent work using verified observations has expanded the known distribution beyond the best-known Paraguaná records while emphasizing how much of the published biology still comes from captivity.",
      shelter: "Verified occurrence records associate the species with dry scrub and several other Venezuelan habitats, extending the picture beyond Paraguaná. Published accounts describe silk retreats around low vegetation and ground-level shelter. Ruby’s extensive surface web is a direct collection observation. Learn how <a href=\"../spider-anatomy.html#silk\">spinnerets and silk glands</a> produce and place silk.",
      feeding: "Ruby hunts from that silk-rich working area. Passing arthropods can be detected before contact, followed by a rapid strike and retreat with the prey. I’ve collected some of Ruby’s feeding clips on this page.",
      defence: "Bright blue-green legs and the warm orange abdomen are visual signals to us, not evidence that the spider is inviting contact. The animal can retreat rapidly and carries urticating abdominal hairs, so enclosure access should keep hands and faces away from both spider and loose substrate.",
      inference: "Strong ventilation, a dry upper surface, access to water, a starter refuge, and many web anchors fit the published habitat associations without trying to recreate a desert as a uniformly dry box. Ruby's web placement shows whether the structure is working."
    },
    "grammostola-pulchripes": {
      taxonomy: "Grammostola pulchripes is an accepted South American theraphosid recorded from Brazil, Paraguay, and Argentina. Regional taxonomic work places Argentine records in comparatively humid landscapes including wet Chaco, eastern Espinal, and northern Yungas, a useful correction to overly simple ‘dry grassland’ summaries.",
      shelter: "Regional taxonomic work documents habitat and distribution rather than a detailed study of retreat construction. In this collection the resident has deep substrate and a stable hide; digging, retreat closure and use of cover are observations to record, rather than behaviours to assume from a range map.",
      feeding: "Spiders generally capture prey using mechanical and other sensory cues, then digest it externally. That is the broad biological context here. This resident’s feeding intervals, refusals and changes around moulting need her own records; the regional taxonomic paper does not establish a species-wide feeding schedule.",
      defence: "Retreat and stillness are important defences, backed by urticating abdominal hairs when the animal is persistently disturbed. The familiar golden bands make the spider easy to recognise but say nothing about whether handling is safe or useful.",
      inference: "A low enclosure with generous substrate, a stable hide, water, and a moisture gradient is more faithful to the ecological range than a rigid humidity target. The resident's digging, closure of the retreat, and feeding history provide better feedback."
    },
    "linothele-fallax": {
      taxonomy: "Linothele fallax is a South American mygalomorph in Dipluridae rather than Theraphosidae. The 2021 genus revision records Bolivia and Brazil and traces the name from Diplura fallax. Comparative work on other Linothele species documents a wide variety of forest microhabitats at genus level.",
      shelter: "The 2021 revision records L. fallax in existing crevices near ground level and in ground burrows, noting that the spiders appear to occupy rather than excavate these spaces. The web ends in a short entrance funnel. A separate material study examines the dense silk produced by captive L. fallax, adding laboratory evidence about the web itself.",
      feeding: "The silk-lined refuge and entrance funnel provide the setting for prey capture. Interpreting movements on the web draws on general spider sensory and feeding biology; the species’ exact wild diet is not established here. Laboratory research on L. fallax silk adds a separate view of the web as a biological material.",
      defence: "This is a fast mygalomorph without the urticating-hair defence of many New World tarantulas. Retreat, speed, and venom used for prey make a secure enclosure and hands-off observation especially important.",
      inference: "A dark crevice, deep substrate, and multiple attachment points allow the web to develop in three dimensions. Feeding and maintenance can then take place at the web edge instead of dismantling the animal's sensory architecture."
    },
    "bella-monocentropus-balfouri": {
      taxonomy: "Monocentropus balfouri is an accepted theraphosid endemic to Socotra, Yemen. A recent integrative revision retained the species in Monocentropus and documented its island habitat and burrows while reorganising related Arabian and African taxa.",
      shelter: "The integrative revision places M. balfouri in rocky montane grassland with scattered shrubs and small trees. Photographs show a ground burrow with extensive silk inside and around its entrance. Silk extends the sheltered area around the burrow and connects it to nearby surfaces.",
      feeding: "As general spider biology, movement supplies cues for prey capture, followed by venom use and external digestion. The webbed burrow provides the setting for observing this resident’s feeding. Wild social feeding remains outside the evidence cited here.",
      defence: "There are no urticating hairs. Concealment, speed, and defensive posturing are more relevant, while the contrasting blue-and-cream colour is most obvious only when the animal leaves cover.",
      inference: "I keep Bella on her own. Reports of groups living together in captivity don’t tell me how two particular spiders would get on."
    },
    "belinda-monocentropus-balfouri": {
      taxonomy: "Monocentropus balfouri is an accepted theraphosid endemic to Socotra, Yemen. A recent integrative revision retained the species in Monocentropus and documented its island habitat and burrows while reorganising related Arabian and African taxa.",
      shelter: "The integrative revision places M. balfouri in rocky montane grassland with scattered shrubs and small trees. Photographs show a ground burrow with extensive silk inside and around its entrance. Silk extends the sheltered area around the burrow and connects it to nearby surfaces.",
      feeding: "As general spider biology, movement supplies cues for prey capture, followed by venom use and external digestion. The webbed burrow provides the setting for observing this resident’s feeding. Wild social feeding remains outside the evidence cited here. Explore the distinction between <a href=\"../spider-behaviour.html#social\">social cooperation and communal tolerance</a>.",
      defence: "There are no urticating hairs. Concealment, speed, and defensive posturing are more relevant, while the contrasting blue-and-cream colour is most obvious only when the animal leaves cover.",
      inference: "I included cork in Belinda’s vivarium to give her cover and somewhere to attach silk."
    },
    "omothymus-violaceopes": {
      taxonomy: "Omothymus violaceopes is the accepted name for the Singapore blue tarantula, recorded from Singapore and Malaysia. Older hobby and scientific sources may place it in Lampropelma, so using the current combination avoids quietly mixing names.",
      shelter: "A recent Singapore record describes a large arboreal theraphosid inhabiting holes in tree trunks in mangroves and secondary forest. Well-developed adhesive foot pads support movement on vertical surfaces, while the cavity provides a dark, humid refuge.",
      feeding: "A tree-hole refuge provides a plausible position for ambush feeding, but that is an inference from the retreat record and general spider biology. Direct species-level diet data are limited. Orion’s body size alone cannot establish a diet or justify claims about routinely taking vertebrates.",
      defence: "Adult females and juveniles can be violet-blue, while mature males become more brown and roam in search of females. The species lacks urticating hairs; rapid climbing, retreat into a cavity, and defensive posturing make escape prevention more important than display access.",
      inference: "A tall, escape-secure enclosure with vertical cork, a concealed tube-like retreat, water, and careful ventilation reflects the arboreal record. Orion’s enclosure prioritised routes and secure access over a decorative open canopy."
    },
    "clara-psalmopoeus-irminia": {
      taxonomy: "Psalmopoeus irminia is an accepted theraphosid recorded by the World Spider Catalog from Venezuela, Guyana and Brazil. Research on the genus describes Psalmopoeus as an arboreal lineage, providing the broader context for Clara’s use of vertical cover.",
      shelter: "Arboreal <i>Psalmopoeus</i> use sheltered spaces above ground. In the enclosure, I’ve provided Clara with cover and room to climb.",
      feeding: "General spider biology explains how movement on a surface or silk can supply prey cues. Applying that to Clara’s concealed vertical routes is a keeper interpretation, not a species-specific field diet study. Her feeding responses and outcomes remain part of her individual record.",
      defence: "Psalmopoeus does not have urticating hairs. Speed, concealment, and a defensive posture when cornered make opening the enclosure the highest-risk moment, not the animal sitting quietly inside its retreat.",
      inference: "Vertical structure should connect all the way to the substrate, with a narrow retreat, foliage, water, and good airflow. That gives Clara several concealed routes and reduces the need to cross exposed glass during routine activity."
    },
    "siuzi-theraphosa-apophysis": {
      taxonomy: "Theraphosa apophysis is an accepted giant theraphosid recorded from Colombia, Venezuela, and Brazil. It was described in 1991 under Pseudotheraphosa and later transferred to Theraphosa, which explains the older combination still found in some sources.",
      shelter: "Adult females are associated with fossorial retreats in lowland leaf litter. Recent field work documented an adult female at a ground burrow and later climbing roughly twelve metres into a tree, an important reminder that ‘terrestrial’ describes the usual centre of life rather than a physical inability to climb.",
      feeding: "Mygalomorph spiders commonly hunt from retreats or forage nearby, using movement cues to locate prey. The recent T. apophysis climbing record proposed foraging as one possible explanation, but did not observe a feeding event. Siuzi’s prey choices and appetite belong to her individual record.",
      defence: "Theraphosa has urticating abdominal setae, documented in comparative research on New World tarantulas. These hairs are a reason to avoid handling and keep loose enclosure material away from the face. Siuzi’s size does not predict a fixed defensive response.",
      inference: "Deep supportive substrate, a broad stable retreat, water, high ventilation, and low fall risk suit an animal of Siuzi's mass. Her feeding and health records help me follow changes in her condition over time."
    }
  };

  const conservationProfiles = {
    "sabrina-brachypelma-hamorii": {
      assessmentLabel: "Vulnerable · 2018",
      assessment: "The Commission for Environmental Cooperation’s 2019 identification guide reports that IUCN assessed Brachypelma hamorii as Vulnerable in 2018. The assessment year remains part of the claim; check the live Red List for updates.",
      tradeLabel: "CITES Appendix II",
      trade: "The listing applies to the genus Brachypelma. International trade is controlled, and the exact scientific name and lawful origin matter.",
      context: "Published conservation profiles describe a restricted western Mexican range with pressure from habitat change, fragmentation, and collection.",
      keeper: "Retain breeder or seller details, receipts, the name used at acquisition, and any permit history. Older B. smithi labels deserve particular scrutiny.",
      source: { label: "CEC tarantula identification guide", url: "https://www.cec.org/files/documents/publications/11805-identification-cites-listed-tarantulas-aphonopelma-brachypelma-and-sericopelma-en.pdf" }
    },
    "ceratogyrus-darlingi": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1. Published taxonomy and natural history do not yet provide a global population trend.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026. National wildlife and export rules can still apply.",
      context: "The catalogued range spans parts of southern Africa, but range size alone cannot substitute for abundance, habitat condition, or trend data.",
      keeper: "Use documented captive-bred provenance and retain the original seller and acquisition record; do not turn a missing assessment into a low-risk claim."
    },
    "chilobrachys-fimbriatus": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1, and reliable population-trend information remains limited.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026. Indian wildlife and export law remains separate from CITES.",
      context: "A species can be common in captivity while its wild abundance and collection history remain poorly documented. Those are different evidence sets.",
      keeper: "Prefer traceable captive-bred stock and retain origin records. Avoid claims about wild abundance unless they are supported by field evidence."
    },
    "chilobrachys-kaeng-krachan": {
      assessmentLabel: "Identity unresolved",
      assessment: "This hobby locality label is not a formally described species, so a species-level IUCN assessment cannot be matched to it responsibly.",
      tradeLabel: "No species-level match",
      trade: "No CITES listing was found for the genus Chilobrachys, but the unresolved identity makes precise legal and geographic claims especially fragile.",
      context: "The first conservation problem is identification: without a defensible name and locality, range, population, and threat claims cannot be tested.",
      keeper: "Preserve the original label and seller history exactly. Do not invent a locality, upgrade the name, or market descendants as a verified species."
    },
    "elvira-chilobrachys-natanicharum": {
      assessmentLabel: "Not Evaluated",
      assessment: "The species was described only in 2023 and no species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026. It was already present in the pet trade before formal description.",
      context: "The type material links the species to Thai mangrove habitat, but its wider distribution, abundance, and population trend are still poorly resolved.",
      keeper: "A captive-bred claim should be supported by a traceable breeder chain. Keep the scientific name, acquisition date, seller, and any locality information together.",
      source: { label: "Original 2023 species description", url: "https://zookeys.pensoft.net/article/106278/" }
    },
    "ruby-chromatopelma-cyaneopubescens": {
      assessmentSystem: "Venezuelan Red Book",
      assessmentLabel: "Endangered · Venezuela, 2015",
      assessment: "Venezuela’s 2015 Red Book assessed Chromatopelma cyaneopubescens as Endangered nationally. This is a Venezuelan assessment, not a global IUCN category, and its date should remain visible.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026. A missing CITES listing is not a population assessment.",
      context: "This Venezuelan endemic is associated with dry scrub habitat. Recent occurrence work improves the known range, but population trend and collection pressure remain insufficiently quantified.",
      keeper: "Choose documented captive-bred animals and preserve provenance. Do not present popularity in captivity as evidence of security in the wild.",
      source: { label: "Venezuelan Red Book species account", url: "https://www.especiesamenazadas.org/taxon/arthropoda/arachnida/araneae/theraphosidae/chromatopelma/tarantula-azul-de-paraguana" }
    },
    "grammostola-pulchripes": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The current Appendix II listing names Grammostola rosea, not the entire genus or G. pulchripes. Similar names must not be used to transfer a listing from one species to another.",
      context: "The species is recorded across Brazil, Paraguay, and Argentina, but a broad mapped range does not reveal local habitat loss, collection levels, or population trend.",
      keeper: "Keep the exact species name and provenance. Similar common names within Grammostola should not be used to transfer legal status from one species to another.",
      source: { label: "CITES CoP20 proposal outcomes", url: "https://www.canada.ca/en/environment-climate-change/services/convention-international-trade-endangered-species/conference-of-parties/20-species-proposal-outcomes.html" }
    },
    "linothele-fallax": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Species-specific field information is sparse. Taxonomy, web biology, and scattered locality records cannot yet provide a reliable global population trend.",
      keeper: "Preserve the accepted name and seller history, and keep observations of this captive individual separate from claims about wild populations."
    },
    "sonja-mauremys-reevesii": {
      assessmentLabel: "Endangered · 2011",
      assessment: "The IUCN/SSC turtle specialist account reports an Endangered global assessment from 2011. That date remains part of the claim; consult the live Red List for any subsequent assessment.",
      tradeLabel: "CITES Appendix III",
      trade: "China included the species in Appendix III, requesting international cooperation in controlling trade.",
      context: "Published accounts identify wetland change, collection and consumption, pollution, and movement of farmed or released turtles as conservation concerns.",
      keeper: "Never release a captive turtle. Retain origin records and plan for lifelong care; releases can move disease and complicate already mixed wild and introduced populations.",
      source: { label: "IUCN/SSC turtle species account", url: "https://iucn-tftsg.org/cbftt/species-accounts/mauremys-reevesii-050/" }
    },
    "bella-monocentropus-balfouri": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Monocentropus balfouri is endemic to Socotra. The revision documents its island habitat and distribution, while population trend and collection pressure remain unquantified here. Traceable locality and provenance records help connect captive animals to a clearer conservation picture.",
      keeper: "I keep records of where my animals came from. Seeing a species for sale tells you very little about how it’s doing in the wild."
    },
    "belinda-monocentropus-balfouri": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Monocentropus balfouri is endemic to Socotra. The revision documents its island habitat and distribution, while population trend and collection pressure remain unquantified here. Traceable locality and provenance records help connect captive animals to a clearer conservation picture.",
      keeper: "I keep records of where my animals came from. Seeing a species for sale tells you very little about how it’s doing in the wild."
    },
    "omothymus-violaceopes": {
      assessmentLabel: "Global status unassessed",
      assessment: "No global species-level assessment was located in IUCN Red List version 2026-1. Singapore’s 2024 national Red Data Book classifies the species as Endangered locally.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Singapore sources identify loss of mature forest trees and suitable cavities, land conversion, and poaching for the pet trade as threats to the national population.",
      keeper: "Insist on traceable captive-bred provenance. A high price or captive rarity is not evidence that wild collection was harmless.",
      source: { label: "Singapore Red Data Book species account", url: "https://file.go.gov.sg/reddatabook3-part11.pdf" }
    },
    "clara-psalmopoeus-irminia": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Forest dependence and visibility in the pet trade make habitat and provenance relevant, but species-specific abundance, trend, and harvest data remain limited.",
      keeper: "Prefer documented captive-bred animals and preserve the chain of custody. Do not convert an uncertain country label into precise locality data.",
      source: { label: "Psalmopoeus taxonomy and conservation study", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10838173/" }
    },
    "psyttala-horrida": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Modern work describes morphology and development, but the broad label “Africa” and limited population data are not enough for a meaningful global trend assessment.",
      keeper: "Retain the correct spelling Psyttala, seller history, and colony origin. Keep captive observations separate from assumptions about abundance in the wild."
    },
    "pachnoda-marginata": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "A broad species label, subspecies uncertainty, and sparse locality information limit what this colony can say about any particular wild population.",
      keeper: "Preserve seller and origin records, avoid attaching unsupported subspecies or locality names, and never release captive beetles or their substrate."
    },
    "siuzi-theraphosa-apophysis": {
      assessmentLabel: "Not Evaluated",
      assessment: "No species-level assessment was located in IUCN Red List version 2026-1.",
      tradeLabel: "Not CITES-listed",
      trade: "The species was not found in the CITES Appendices checked in September 2026.",
      context: "Its large body, long life and limited dispersal make reliable harvest and population data especially important, but a global trend has not been established.",
      keeper: "Use traceable captive-bred provenance and preserve acquisition records. Size and captive longevity do not make an undocumented origin less important."
    }
  };

  const collectionStories = {
    "sabrina-brachypelma-hamorii": {
      "heading": "Sabrina and the other red knees.",
      "paragraphs": [
        "One of the other tarantulas I used to keep was a <a href=\"./brachypelma-auratum.html\"><i>Brachypelma auratum</i></a>. Both species have red in their common names. One is the Mexican flame knee and the other is the Mexican red knee.",
        "Sabrina is the red knee. I’ve included <a href=\"#watch-IXY2w7nUmoA\">her introduction to the channel</a> and <a href=\"#observation-video\">a short clip of her walking</a>."
      ]
    },
    "ceratogyrus-darlingi": {
      "heading": "A tarantula with a horn.",
      "paragraphs": [
        "I introduced Gunnar in <a href=\"#watch-WvyBlNpTxQI\">a video about <i>Ceratogyrus darlingi</i></a>.",
        "The horn that gives this species its common name is part of the carapace. It points backwards."
      ]
    },
    "chilobrachys-fimbriatus": {
      "heading": "Two very different videos.",
      "paragraphs": [
        "I filmed the whole process of <a href=\"#watch-iPIhIsNKUaY\">rehousing my <i>Chilobrachys fimbriatus</i></a>. I also filmed a feeding strike. One of those videos is considerably shorter than the other.",
        "I’ve included <a href=\"#watch-ZLVfP3GRFzE\">the strike at normal speed and in slow motion</a> in the same Short."
      ]
    },
    "chilobrachys-kaeng-krachan": {
      "heading": "From the build to feeding time.",
      "paragraphs": [
        "I filmed <a href=\"#watch--axko1BGf0s\">the build of the jungle paludarium</a> for my <i>Chilobrachys</i> sp. “Kaeng Krachan”.",
        "I also filmed <a href=\"#watch-HsXclIsdbiE\">this spider catching a dubia roach</a>. Catching it is one thing. How do you eat an insect when you can only take in liquid food?"
      ]
    },
    "elvira-chilobrachys-natanicharum": {
      "heading": "Why blue?",
      "paragraphs": [
        "I’ve made a <a href=\"#watch-V_QQOjU2T28\">video about Elvira’s species</a>. I’ve also written about two blue tarantulas I keep, Elvira and <a href=\"./ruby-chromatopelma-cyaneopubescens.html\">Ruby</a>.",
        "What I find interesting is that there’s more than one way for a tarantula to <a href=\"../spider-facts.html#blue-tarantulas\">produce that blue</a>."
      ]
    },
    "ruby-chromatopelma-cyaneopubescens": {
      "heading": "After the catch.",
      "paragraphs": [
        "I’ve put together <a href=\"#watch-SYVBvfz9fh8\">a collection of Ruby’s feeding strikes</a>. I also left the camera running after she’d caught her prey.",
        "I’ve included <a href=\"#observation-video\">that clip here</a>. There’s a <a href=\"../spider-anatomy.html#ruby-in-motion\">half-speed option in the anatomy guide</a> as well."
      ]
    },
    "grammostola-pulchripes": {
      "heading": "Meet the Chaco golden knee.",
      "paragraphs": [
        "I made <a href=\"#watch-Uveo9KLDKro\">a video about Runa’s species</a>. I also keep a <a href=\"./sabrina-brachypelma-hamorii.html\">Mexican red knee</a> and a <a href=\"./acanthoscurria-geniculata.html\">Brazilian white knee</a>. There’s quite a selection of knees in this hobby.",
        "In my anatomy guide I use a <a href=\"../spider-anatomy.html#fangs\">close-up of the fangs of a <i>Grammostola pulchripes</i></a>. The fang is just one part of each of the two mouthparts called chelicerae."
      ]
    },
    "linothele-fallax": {
      "heading": "A web that doubles as an alarm.",
      "paragraphs": [
        "I’ve filmed my <i>Linothele fallax</i> catching a roach. I called the Short <a href=\"#watch-93NbTdoMkYI\">“This Spider’s Web Is an Alarm System”</a>.",
        "A roach can set the silk vibrating before it gets anywhere near the spider. I’ve included the feeding strike in slow motion as well."
      ]
    },
    "sonja-mauremys-reevesii": {
      "heading": "Sonja gets company.",
      "paragraphs": [
        "I filmed <a href=\"#watch-lEVuJhaAlNY\">Sonja’s new home</a> and, a little later, <a href=\"#watch-2UgmTqdbPwI\">her introduction to her new tankmates</a>. Yes, there are fish on Introvertebrates as well.",
        "Sonja’s shell is part of her skeleton. A spider, on the other hand, <a href=\"../spider-anatomy.html#molting\">sheds its outer skeleton</a> as it grows."
      ]
    },
    "bella-monocentropus-balfouri": {
      "heading": "Bella and Belinda.",
      "paragraphs": [
        "I’ve given <a href=\"#watch-fjac-dh_wAQ\">Bella</a> and <a href=\"./belinda-monocentropus-balfouri.html#collection-record\">Belinda</a> their own pages because I keep separate records for each of them.",
        "Both are <i>Monocentropus balfouri</i>. I keep them separately, even though this species often comes up in discussions about <a href=\"../spider-behaviour.html#social\">communal setups</a>."
      ]
    },
    "belinda-monocentropus-balfouri": {
      "heading": "Building Belinda’s vivarium.",
      "paragraphs": [
        "I filmed <a href=\"#watch-ghR2QufL78U\">the build of Belinda’s vivarium</a>. In the video I go through the choices I made when putting it together.",
        "If the species name sounds familiar, <a href=\"./bella-monocentropus-balfouri.html#collection-record\">Bella</a> is my other <i>Monocentropus balfouri</i>."
      ]
    },
    "omothymus-violaceopes": {
      "heading": "Remembering Orion.",
      "paragraphs": [
        "I’ve kept <a href=\"#watch-UPEjF670oIA\">my video about <i>Omothymus violaceopes</i></a> here along with the photos I took of Orion in 2024 and 2025.",
        "Orion was one of the arboreal tarantulas I used to keep. So was <a href=\"./phormingochilus-hatihati.html#collection-record\">my male <i>Phormingochilus hatihati</i></a>, who I photographed before and after his final moult."
      ]
    },
    "clara-psalmopoeus-irminia": {
      "heading": "Clara in the anatomy guide.",
      "paragraphs": [
        "I used one of my photos of Clara in the section on <a href=\"../spider-anatomy.html#eyes\">spider eyes</a>. A tarantula and a jumping spider both have eight eyes, but their arrangement is quite different.",
        "I’ve also made <a href=\"#watch-F8HVJVy4PdE\">a video about Clara</a> and the species she belongs to."
      ]
    },
    "psyttala-horrida": {
      "heading": "Even assassins can share.",
      "paragraphs": [
        "I’ve kept this colony of <i>Psyttala horrida</i> for several years. I filmed <a href=\"#watch-VLf5ceSdyA4\">a nymph feeding on the same roach as the others</a>.",
        "That’s how a Short about a group of assassin bugs ended up with the title “Even Assassins Can Share”."
      ]
    },
    "pachnoda-marginata": {
      "heading": "From grub to beetle.",
      "paragraphs": [
        "I made <a href=\"#watch-o7Ja1Ro3jDo\">a video about the life cycle of my sun beetles</a>. The larvae live down in the substrate. The adults spend much more time above ground.",
        "I’ve also included <a href=\"#observation-video\">a short clip of an adult</a> on this page."
      ]
    },
    "siuzi-theraphosa-apophysis": {
      "heading": "A bit of landscaping.",
      "paragraphs": [
        "I filmed Siuzi <a href=\"#watch-hlUmMUpgghw\">carrying soil out of her burrow</a>. Apparently there’s always room for a few improvements once I’ve finished setting up an enclosure.",
        "I included that clip in the <a href=\"../spider-behaviour.html#burrowing\">burrowing section of my behaviour guide</a>. I’ve also filmed <a href=\"#observation-video\">Siuzi walking</a>."
      ]
    },
    "morgana-ephebopus-murinus": {
      "heading": "Meeting Morgana.",
      "paragraphs": [
        "I introduced Morgana, <a href=\"./helle-idiothele-mira.html#collection-record\">Helle</a> and my <a href=\"./lasiodora-klugi.html#collection-record\"><i>Lasiodora klugi</i></a> in <a href=\"#watch-QEOpwJFTqX0\">the same video</a>.",
        "The <i>Ephebopus murinus</i> in the photo at the top of this page is another individual. The one in the video is Morgana."
      ]
    },
    "helle-idiothele-mira": {
      "heading": "Helle’s front door.",
      "paragraphs": [
        "Of the three tarantulas I introduced in <a href=\"#watch-QEOpwJFTqX0\">this video</a>, Helle is the one with a front door.",
        "I filmed <a href=\"#watch-OSbbMSWjZMU\">Helle opening her trapdoor</a>. I also included her in my article about <a href=\"../research/mauritian-tidal-trapdoor-spider/\">a different trapdoor spider found on Mauritius</a>."
      ]
    },
    "lasiodora-klugi": {
      "heading": "Two spiders, one species.",
      "paragraphs": [
        "The youngster I <a href=\"#watch-QEOpwJFTqX0\">introduced along with Morgana and Helle</a> is the <i>Lasiodora klugi</i> I keep now.",
        "The adult is one I used to keep. I used that photograph in <a href=\"../research/blue-tarantulas-may-be-easier-to-tell-apart-by-color-than-by-body-shape/\">my article on how researchers compared tarantula colours</a>."
      ]
    }
  };

  // New resident profiles; captions describe the species and visible details.
  Object.assign(profiles, {
  "morgana-ephebopus-murinus": {
    "seoTitle": "Ephebopus murinus – Skeleton Tarantula | Introvertebrates",
    "seoDescription": "Meet Morgana in my video and see how the South American burrowing tarantula Ephebopus murinus got its common name, the skeleton tarantula.",
    "resident": "Morgana",
    "species": "Ephebopus murinus",
    "group": "Tarantula",
    "sex": "Confirmed female",
    "family": "Theraphosidae",
    "range": "French Guiana, Suriname and Brazil",
    "taxonomicStatus": "Accepted species",
    "naturalHistory": [
      "Ephebopus murinus (Walckenaer, 1837) is the type species of Ephebopus. The World Spider Catalog accepts the name and records French Guiana, Suriname and Brazil. A 2008 revision provides the morphological baseline for the genus."
    ],
    "sources": [
      {
        "label": "World Spider Catalog — Ephebopus murinus",
        "url": "https://wsc.nmbe.ch/spec-data/44027"
      },
      {
        "label": "West and colleagues (2008) — revision of Ephebopus",
        "url": "https://www.mapress.com/zt/article/view/zootaxa.1849.1.3"
      },
      {
        "label": "Marshall and West (2008) — changes in retreat use during development",
        "url": "https://britishspiders.org.uk/system/files/library/140605.pdf"
      }
    ],
    "image": "morgana-ephebopus-murinus-archive-edited.jpg",
    "portraitOriginal": "morgana-ephebopus-murinus.jpg",
    "imageWidth": 1445,
    "imageHeight": 1088,
    "alt": "Ephebopus murinus showing pale leg markings on dark legs",
    "intro": "Morgana is my female Ephebopus murinus, also called the skeleton tarantula. The photo is of another individual. Morgana is in the video below.",
    "portraitCaption": "Ephebopus murinus · A different individual",
    "commonName": "Skeleton tarantula",
    "gallery": [],
    "video": null,
    "hideInstagram": true,
    "conservationReview": "Taxonomy and linked literature reviewed 18 October 2026. A Red List category and international trade status are not asserted here without a verified assessment or listing.",
    "codexFallback": "I haven’t shared any figures here yet."
  },
  "helle-idiothele-mira": {
    "seoTitle": "Idiothele mira – Trapdoor Tarantula | Introvertebrates",
    "seoDescription": "Learn about Idiothele mira, a South African tarantula with a delicate silken trapdoor. Explore its taxonomy, habitat and retreats, with photographs of Helle.",
    "resident": "Helle",
    "species": "Idiothele mira",
    "group": "Tarantula",
    "sex": "Confirmed female",
    "family": "Theraphosidae",
    "range": "South Africa",
    "taxonomicStatus": "Accepted species",
    "naturalHistory": [
      "Idiothele mira Gallon, 2010 is an accepted South African theraphosid. The original description records material from Ndumo and Tembe in northeastern South Africa and distinguishes it from Idiothele nigrofulva."
    ],
    "sources": [
      {
        "label": "World Spider Catalog — Idiothele mira",
        "url": "https://wsc.nmbe.ch/spec-data/44214"
      },
      {
        "label": "Gallon (2010) — original description and field ecology",
        "url": "https://britishspiders.org.uk/system/files/library/150201.pdf"
      }
    ],
    "image": "helle-idiothele-mira.jpg",
    "imageWidth": 1280,
    "imageHeight": 720,
    "alt": "Close portrait of Helle, an Idiothele mira, showing a gold-and-dark patterned carapace and surrounding legs",
    "intro": "This is Helle, my Idiothele mira. She’s a tarantula that builds a trapdoor over her burrow.",
    "portraitCaption": "Helle",
    "commonName": "Blue-foot baboon tarantula",
    "gallery": [
      {
        "src": "../assets/research/helle-idiothele-mira-trapdoor.jpg",
        "alt": "Helle’s trapdoor at the entrance to her burrow",
        "caption": "Helle lifting her trapdoor",
        "width": 1040,
        "height": 924
      }
    ],
    "video": null,
    "hideInstagram": true,
    "conservationReview": "Taxonomy and linked literature reviewed 18 October 2026. A Red List category and international trade status are not asserted here without a verified assessment or listing.",
    "codexFallback": "I haven’t shared any figures here yet."
  },
  "lasiodora-klugi": {
    "seoTitle": "Lasiodora klugi – Brazilian Tarantula | Introvertebrates",
    "seoDescription": "Learn about Lasiodora klugi, a large Brazilian terrestrial tarantula: natural range, habitat and reddish abdominal hairs, with original close-up photographs.",
    "resident": "Current resident",
    "species": "Lasiodora klugi",
    "group": "Tarantula",
    "sex": "Not confirmed",
    "family": "Theraphosidae",
    "range": "Brazil",
    "taxonomicStatus": "Accepted species",
    "naturalHistory": [
      "Lasiodora klugi (C. L. Koch, 1841) is an accepted Brazilian species and the type species of Lasiodora. Bertani’s 2023 revision synonymised Lasiodora itabunae with L. klugi and reassessed historical identifications."
    ],
    "sources": [
      {
        "label": "World Spider Catalog — Lasiodora klugi",
        "url": "https://wsc.nmbe.ch/spec-data/44261"
      },
      {
        "label": "Bertani (2023) — revision of Lasiodora",
        "url": "https://doi.org/10.11646/zootaxa.5390.1.1"
      }
    ],
    "image": "lasiodora-klugi-portrait-2026.jpg",
    "imageWidth": 893,
    "imageHeight": 853,
    "alt": "Close portrait of the current Lasiodora klugi showing its eyes, dark carapace and reddish abdominal hairs on soil",
    "intro": "I’ve kept Lasiodora klugi before. I’ve included both my current youngster and an adult I used to keep on this page.",
    "portraitCaption": "Lasiodora klugi · Current resident",
    "commonName": "Bahia scarlet tarantula",
    "gallery": [
      {
        "src": "../assets/collection/lasiodora-klugi-archive-horizontal.jpg",
        "alt": "Adult Lasiodora klugi showing dark legs and reddish abdominal hairs beside a mossy retreat",
        "caption": "Adult I previously kept · Dark legs and reddish abdominal hairs",
        "width": 1600,
        "height": 1600
      }
    ],
    "video": null,
    "hideInstagram": true,
    "conservationReview": "Taxonomy and linked literature reviewed 18 October 2026. A Red List category and international trade status are not asserted here without a verified assessment or listing.",
    "codexFallback": "I haven’t shared any figures here yet."
  }
});
  Object.assign(fieldGuides, {
  "morgana-ephebopus-murinus": {
    "lifestyle": "A retreat-building forest tarantula. Adults live in soil burrows, while field research in French Guiana documents a change in retreat use during development.",
    "standout": "Pale markings contrast with the dark legs. Ephebopus also carries specialised urticating setae on the pedipalps, rather than the abdominal patch familiar from many other American tarantulas.",
    "inCare": "Morgana is female. I introduced her on the channel along with Helle and my Lasiodora klugi."
  },
  "helle-idiothele-mira": {
    "lifestyle": "The original description reports densely silk-lined tunnels or cells beneath rocks and logs in lightly wooded habitats. A thin silk door can conceal the entrance.",
    "standout": "The blue distal leg segments help distinguish the species. The silk door can be inconspicuous in the field; not seeing one does not establish that a retreat lacks a closure.",
    "inCare": "I filmed <a href=\"#watch-OSbbMSWjZMU\">Helle opening her trapdoor</a>."
  },
  "lasiodora-klugi": {
    "lifestyle": "A ground-dwelling Brazilian tarantula. The current revision is the starting point for interpreting its morphology and distribution, especially where older sources used names differently.",
    "standout": "Dark legs and reddish abdominal hairs give the familiar scarlet contrast. Colour alone is insufficient to distinguish the species from all other Lasiodora.",
    "inCare": "I introduced this youngster in <a href=\"#watch-QEOpwJFTqX0\">the same video as Morgana and Helle</a>."
  }
});
  Object.assign(naturalHistorySections, {
  "morgana-ephebopus-murinus": {
    "taxonomy": "Ephebopus murinus (Walckenaer, 1837) is the type species of Ephebopus. The World Spider Catalog accepts the name and records French Guiana, Suriname and Brazil. A 2008 revision provides the morphological baseline for the genus.",
    "shelter": "Field observations describe adult burrows with silk-supported entrances. Young spiders can use elevated retreats, including bromeliads, so the label burrowing tarantula does not describe every life stage equally well.",
    "feeding": "A retreat provides both shelter and a base for detecting nearby prey. Interpreting feeding in captivity requires the animal’s own records; a species description cannot establish Morgana’s feeding frequency or preferred prey.",
    "defence": "The palpal urticating-seta pads are a distinctive feature of the genus. They are defensive structures, and their position shows why not every American tarantula uses the same hair-flicking mechanism.",
    "inference": "The field observations support providing usable shelter and substrate that can hold a retreat. Enclosure choices should also follow the animal’s developmental stage and observed use of space."
  },
  "helle-idiothele-mira": {
    "taxonomy": "Idiothele mira Gallon, 2010 is an accepted South African theraphosid. The original description records material from Ndumo and Tembe in northeastern South Africa and distinguishes it from Idiothele nigrofulva.",
    "shelter": "Gallon’s field account places retreats under rocks and logs. The entrance can be sealed with a thin, wafer-like silk trapdoor, a useful reminder that elaborate shelter is not restricted to spiders commonly called trapdoor spiders.",
    "feeding": "A concealed retreat is compatible with a predatory lifestyle. Helle’s prey choices and feeding responses belong in the individual collection record; they cannot be inferred from the taxonomic description.",
    "defence": "The description documents specialised sensory hairs and structures on the limbs and mouthparts. Retreat architecture offers another way to understand the animal without repeatedly opening or disturbing its shelter.",
    "inference": "A sheltered spot and substrate that can hold a burrow give the spider somewhere to build its trapdoor."
  },
  "lasiodora-klugi": {
    "taxonomy": "Lasiodora klugi (C. L. Koch, 1841) is an accepted Brazilian species and the type species of Lasiodora. Bertani’s 2023 revision synonymised Lasiodora itabunae with L. klugi and reassessed historical identifications.",
    "shelter": "For a large terrestrial tarantula, ground-level cover and usable substrate are more relevant than climbing height.",
    "feeding": "Like other tarantulas, Lasiodora klugi is a predator. The resident’s feeding intervals, refusals and prey choices require direct observation; size alone does not establish appetite or a suitable feeding schedule.",
    "defence": "Lasiodora possesses urticating setae. These defensive hairs are part of the biology reviewed in the genus revision. Defensive responses vary with context and should not be reduced to a fixed temperament label.",
    "inference": "A stable, substrate-focused enclosure and accessible shelter follow from a terrestrial body plan. Precise measurements and environmental observations should be recorded for the individual instead of copied from a generic care chart."
  }
});
  Object.assign(conservationProfiles, {
  "morgana-ephebopus-murinus": {
    "assessmentLabel": "Assessment not verified",
    "assessment": "A species-level IUCN category has not been verified for this profile. Lack of a published category here is not evidence of low extinction risk.",
    "tradeLabel": "Check current listings",
    "trade": "Consult the current CITES Checklist and relevant national requirements before any transfer. No legal status is inferred from the presence of the species in captivity.",
    "context": "The taxonomic sources establish a name and distribution, not a global population trend. Captive availability cannot substitute for field population data.",
    "keeper": "Keep provenance and acquisition records, and distinguish captive observations from claims about wild abundance."
  },
  "helle-idiothele-mira": {
    "assessmentLabel": "Assessment not verified",
    "assessment": "A species-level IUCN category has not been verified for this profile. Lack of a published category here is not evidence of low extinction risk.",
    "tradeLabel": "Check current listings",
    "trade": "Consult the current CITES Checklist and relevant national requirements before any transfer. No legal status is inferred from the presence of the species in captivity.",
    "context": "The taxonomic sources establish a name and distribution, not a global population trend. Captive availability cannot substitute for field population data.",
    "keeper": "Keep provenance and acquisition records, and distinguish captive observations from claims about wild abundance."
  },
  "lasiodora-klugi": {
    "assessmentLabel": "Assessment not verified",
    "assessment": "A species-level IUCN category has not been verified for this profile. Lack of a published category here is not evidence of low extinction risk.",
    "tradeLabel": "Check current listings",
    "trade": "Consult the current CITES Checklist and relevant national requirements before any transfer. No legal status is inferred from the presence of the species in captivity.",
    "context": "The taxonomic sources establish a name and distribution, not a global population trend. Captive availability cannot substitute for field population data.",
    "keeper": "Keep provenance and acquisition records, and distinguish captive observations from claims about wild abundance."
  }
});


  // The numbers on the page are resolved from these source keys, never added
  // blindly to keeper observations. Numeric keys refer to the original sources.
  const referenceLibrary = {
    feeding: { label: "Australian Museum — prey capture and feeding (general spider biology)", url: "https://australian.museum/learn/animals/spiders/prey-capture-and-feeding/" },
    hairs: { label: "Bertani & Guadanucci (2013) — morphology, evolution and usage of urticating setae", url: "https://doi.org/10.1590/S1984-46702013000400006" },
    cites: { label: "CITES — Appendices I, II and III (valid from 5 March 2026)", url: "https://cites.org/eng/app/appendices.php" },
    iucn: { label: "IUCN — Red List Categories and Criteria, version 3.1 (assessment definitions)", url: "https://portals.iucn.org/library/efiles/documents/rl-2001-001-2nd.pdf" },
    gallon: { label: "Gallon (2008) — African Harpactirinae, including Ceratogyrus darlingi field notes", url: "https://britishspiders.org.uk/system/files/library/140502.pdf" },
    chilobrachys: { label: "Frontiers in Arachnid Science (2025) — distribution and natural history of Chilobrachys", url: "https://www.frontiersin.org/journals/arachnid-science/articles/10.3389/frchs.2025.1598438/full" },
    linothele: { label: "Drolshagen & Bäckstam (2021) — taxonomic review of Linothele, including L. fallax natural history", url: "https://doi.org/10.5252/zoosystema2021v43a10" },
    chafer: { label: "Zoo Zürich — Congo rose chafer biology (Pachnoda marginata peregrina)", url: "https://zoo.ch/naturschutz/lexikon/kongo-rosenkaefer" },
    larvae: { label: "npj Biofilms and Microbiomes (2024) — the differentiated gut and plant-biomass digestion of Pachnoda marginata larvae", url: "https://www.nature.com/articles/s41522-024-00531-7" }
  };

  const profileReferencePlans = {
    "sabrina-brachypelma-hamorii": {
      lifestyle: [2], standout: ["conservation"], taxonomy: [1, "conservation"], shelter: [2], feeding: [2, "feeding"], defence: ["conservation"], assessment: ["conservation"], context: [2]
    },
    "ceratogyrus-darlingi": {
      lifestyle: ["gallon"], standout: ["gallon"], taxonomy: [1, 2], shelter: ["gallon"], feeding: ["feeding"], defence: ["hairs"], context: [1]
    },
    "chilobrachys-fimbriatus": {
      lifestyle: [2], taxonomy: [1], shelter: [2], feeding: [2], defence: ["hairs"]
    },
    "chilobrachys-kaeng-krachan": {
      standout: [1], taxonomy: [1], shelter: [2], defence: ["hairs"], assessment: [1]
    },
    "elvira-chilobrachys-natanicharum": {
      lifestyle: [1], standout: [1], taxonomy: [1], shelter: [1], feeding: ["chilobrachys"], defence: [1, "hairs"], context: [1]
    },
    "ruby-chromatopelma-cyaneopubescens": {
      lifestyle: [2], standout: ["conservation"], taxonomy: [1, 2], shelter: [2, "conservation"], feeding: ["feeding"], defence: ["conservation"], assessment: ["conservation"], context: [2]
    },
    "grammostola-pulchripes": {
      lifestyle: [2], standout: [2], taxonomy: [1, 2], feeding: ["feeding"], defence: ["hairs"], context: [1]
    },
    "linothele-fallax": {
      lifestyle: ["linothele", 3], standout: ["linothele", 3], taxonomy: [1, "linothele", 2], shelter: ["linothele", 3], feeding: ["feeding", 3], defence: ["hairs"]
    },
    "sonja-mauremys-reevesii": {
      lifestyle: ["conservation"], standout: ["conservation"], taxonomy: [1, 2, "conservation"], assessment: ["conservation"], context: ["conservation"]
    },
    "bella-monocentropus-balfouri": {
      lifestyle: [2], standout: [2], taxonomy: [1, 2], shelter: [2], feeding: ["feeding"], defence: ["hairs"], context: [2]
    },
    "belinda-monocentropus-balfouri": {
      lifestyle: [2], standout: [2], taxonomy: [1, 2], shelter: [2], feeding: ["feeding"], defence: ["hairs"], context: [2]
    },
    "omothymus-violaceopes": {
      lifestyle: [2], standout: [2], taxonomy: [1, 2], shelter: [2], feeding: ["feeding"], defence: [2, "hairs"], assessment: ["conservation"], context: ["conservation"]
    },
    "clara-psalmopoeus-irminia": {
      lifestyle: [1, "conservation"], taxonomy: [1, "conservation"], shelter: ["conservation"], feeding: ["feeding"], defence: ["hairs"], context: ["conservation"]
    },
    "psyttala-horrida": {
      lifestyle: [1], standout: [1], taxonomy: [1], history: [1], context: [1]
    },
    "pachnoda-marginata": {
      lifestyle: ["chafer", "larvae"], standout: ["chafer"], taxonomy: [1]
    },
    "siuzi-theraphosa-apophysis": {
      lifestyle: [2], taxonomy: [1], shelter: [2], feeding: [2, "feeding"], defence: ["hairs"]
    },
    "morgana-ephebopus-murinus": {
      lifestyle: [3], standout: [2, 3], taxonomy: [1, 2], shelter: [3], feeding: [3], defence: [2, 3]
    },
    "helle-idiothele-mira": {
      lifestyle: [2], standout: [2], taxonomy: [1, 2], shelter: [2], defence: [2]
    },
    "lasiodora-klugi": {
      lifestyle: [2], standout: [2], taxonomy: [1, 2], feeding: ["feeding"], defence: [2, "hairs"]
    }
  };

  profiles["omothymus-violaceopes"].collectionLabel = "Previously kept · Deceased";


  for (const [profileKey, plan] of Object.entries(profileReferencePlans)) {
    const profile = profiles[profileKey];
    const conservation = conservationProfiles[profileKey];
    const originalSources = [...profile.sources];
    const sourceNumbers = new Map(profile.sources.map((source, index) => [source.url, index + 1]));
    const resolve = (sourceKey) => {
      const source = typeof sourceKey === "number" ? originalSources[sourceKey - 1]
        : sourceKey === "conservation" ? conservation.source : referenceLibrary[sourceKey];
      if (!source) throw new Error(`Missing reference ${sourceKey} for ${profileKey}`);
      if (!sourceNumbers.has(source.url)) {
        profile.sources.push(source);
        sourceNumbers.set(source.url, profile.sources.length);
      }
      return sourceNumbers.get(source.url);
    };
    const sections = { ...plan, conservationIntro: ["iucn", "cites"], trade: ["cites"] };
    profile.references = Object.fromEntries(Object.entries(sections).map(([section, keys]) => [section, [...new Set(keys.map(resolve))]]));
    if (conservation.assessmentLabel === "Not Evaluated" || conservation.assessmentLabel === "Global status unassessed") {
      conservation.assessmentLabel = "Assessment not verified";
      conservation.assessment = profileKey === "omothymus-violaceopes"
        ? "A global IUCN category has not been verified for this profile. Singapore’s 2024 national Red Data Book classifies the species as Endangered locally; that national assessment is separate from global status."
        : "A species-level IUCN category has not been verified for this profile. This is an evidence gap here, not evidence of low extinction risk.";
    }
    if (conservation.trade.includes("checked in September 2026")) {
      conservation.trade = conservation.trade.replace("checked in September 2026", "valid from 5 March 2026, reviewed on 3 November 2026");
    }
    profile.conservationReview = "Sources reviewed 3 November 2026. Historical assessment dates are retained. Assessment uncertainty is not evidence of low risk; national requirements may differ from CITES.";
  }

  const localVideos = {
  "siuzi-theraphosa-apophysis": {
    "title": "Siuzi in motion.",
    "poster": "/assets/kryp/siuzi-video-poster.jpg",
    "label": "Siuzi walking among bark and leaf litter",
    "sources": [
      "/assets/kryp/video/siuzi-vertical.mp4",
      "/assets/kryp/video/siuzi.mp4"
    ],
    "caption": "Siuzi moves among bark and leaf litter."
  },
  "sabrina-brachypelma-hamorii": {
    "title": "Sabrina in motion.",
    "poster": "/assets/kryp/sabrina-video-poster.jpg",
    "label": "Sabrina moving forward between pieces of bark",
    "sources": [
      "/assets/kryp/video/sabrina-vertical.mp4",
      "/assets/kryp/video/sabrina.mp4"
    ],
    "caption": "Sabrina moves forward between pieces of bark."
  },
  "pachnoda-marginata": {
    "title": "Pachnoda marginata in motion.",
    "poster": "/assets/kryp/rosenbille-video-poster.jpg",
    "label": "Pachnoda marginata moving its antennae and front legs on a branch",
    "sources": [
      "/assets/kryp/video/rosenbille-vertical.mp4",
      "/assets/kryp/video/rosenbille.mp4"
    ],
    "caption": "An adult Pachnoda marginata moves its antennae and front legs on a branch."
  },
  "ruby-chromatopelma-cyaneopubescens": {
    "title": "Ruby in motion.",
    "poster": "/assets/kryp/ruby-video-poster.jpg",
    "label": "Ruby holding prey and turning on her silk",
    "sources": [
      "/assets/kryp/video/ruby-vertical.mp4",
      "/assets/kryp/video/ruby.mp4"
    ],
    "caption": "Ruby holds prey as she turns on a sheet of silk."
  }
};
  for (const [profileKey, video] of Object.entries(localVideos)) profiles[profileKey].localVideo = video;


  // Confirmed public channel uploads, matched to the animals they feature.
  // Keep unrelated channel announcements and scheduled uploads off profiles.
  const channelPosts = [
  {
    "id": "VLf5ceSdyA4",
    "kind": "short",
    "published": "2026-12-05",
    "title": "Even Assassins Can Share 🪳 | Assassin Bugs",
    "summary": "A nymph joins the other assassin bugs as they feed on a roach.",
    "profiles": [
      "psyttala-horrida"
    ],
    "verifiedPublicOn": "2026-12-25"
  },
  {
    "id": "kc8b3SVuTds",
    "kind": "short",
    "published": "2026-11-24",
    "title": "Spiders Use Hydraulics… So Why Do They Need Muscles? 🕷️",
    "summary": "Siuzi shows how fluid pressure and muscles work together as a tarantula moves.",
    "profiles": ["siuzi-theraphosa-apophysis"],
    "verifiedPublicOn": "2026-12-05"
  },
  {
    "id": "hlUmMUpgghw",
    "kind": "short",
    "published": "2026-11-15",
    "title": "What’s in This Tarantula’s Mouth?",
    "summary": "I filmed Siuzi carrying soil out of her burrow.",
    "profiles": ["siuzi-theraphosa-apophysis"],
    "verifiedPublicOn": "2026-12-05"
  },
  {
    "id": "HsXclIsdbiE",
    "kind": "short",
    "published": "2026-11-06",
    "title": "Tarantulas drink their dinner  🕷️",
    "summary": "Chilobrachys sp. “Kaeng Krachan” catches a dubia roach in slow motion, followed by a closer look at its liquid meal.",
    "profiles": ["chilobrachys-kaeng-krachan"],
    "verifiedPublicOn": "2026-12-05"
  },
  {
    "id": "93NbTdoMkYI",
    "kind": "short",
    "published": "2026-11-01",
    "title": "This Spider’s Web Is an Alarm System 🕷️ Linothele fallax",
    "summary": "Linothele fallax catches a roach in slow motion, with a closer look at vibrations in its web.",
    "profiles": [
      "linothele-fallax"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "OSbbMSWjZMU",
    "kind": "short",
    "published": "2026-10-23",
    "title": "This Tarantula Has a Trapdoor! 🕷️ Idiothele mira",
    "summary": "A short introduction to Idiothele mira, its silk trapdoor and blue feet.",
    "profiles": [
      "helle-idiothele-mira"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "QEOpwJFTqX0",
    "kind": "short",
    "published": "2026-09-19",
    "title": "Meet My 3 New Tarantulas! 🕷️",
    "summary": "Meet the new Lasiodora klugi, Idiothele mira and Ephebopus murinus in the collection.",
    "profiles": [
      "lasiodora-klugi",
      "helle-idiothele-mira",
      "morgana-ephebopus-murinus"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "b17sor4XiPE",
    "kind": "video",
    "published": "2026-09-13",
    "title": "New House, New Animal Room & What’s Next for Introvertebrates",
    "summary": "An animal-room update that includes Siuzi’s move and a paludarium build.",
    "profiles": [
      "siuzi-theraphosa-apophysis"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "OITj4VbUqTE",
    "kind": "short",
    "published": "2026-07-31",
    "title": "Moving My Giant Tarantula Into Her New Home 🕷️",
    "summary": "Siuzi’s move into her new home, ahead of the longer animal-room update.",
    "profiles": [
      "siuzi-theraphosa-apophysis"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "ZLVfP3GRFzE",
    "kind": "short",
    "published": "2026-02-01",
    "title": "Tarantula Strike in Real Speed vs Slow Motion",
    "summary": "A close view of a feeding strike by Chilobrachys fimbriatus.",
    "profiles": [
      "chilobrachys-fimbriatus"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "2UgmTqdbPwI",
    "kind": "video",
    "published": "2025-12-18",
    "title": "My Turtle Sonja Meets Her New Tankmates… 🐢🐟",
    "summary": "An update on Sonja, her tankmates and everyday life in her enclosure.",
    "profiles": [
      "sonja-mauremys-reevesii"
    ],
    "verifiedPublicOn": "2026-11-04"
  },
  {
    "id": "yfMHXo_TlGc",
    "kind": "short",
    "published": "2025-12-07",
    "title": "Did You Know Tarantulas Have Retractable Claws 🕷️",
    "summary": "The claws and adhesive hairs on a spider’s feet, with Clara and Ruby.",
    "profiles": [
      "clara-psalmopoeus-irminia",
      "ruby-chromatopelma-cyaneopubescens"
    ],
    "verifiedPublicOn": "2026-12-25"
  },
  {
    "id": "h-SCQ6Xon2A",
    "kind": "short",
    "published": "2025-12-14",
    "title": "This Isn’t a Spider… But Watch How It Hunts",
    "summary": "A closer look at Psyttala horrida, the assassin bugs in the collection.",
    "profiles": [
      "psyttala-horrida"
    ],
    "verifiedPublicOn": "2026-11-04"
  }
];

  const escapeProfileHtml = (value) => String(value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

  const illustrations = {
    "chilobrachys-kaeng-krachan": [
      {
        "href": "../spider-anatomy.html#how-tarantulas-eat",
        "image": "../assets/learn/discover/feeding.webp?v=552fbb609f",
        "label": "Interactive illustration",
        "title": "How does a tarantula eat a roach?"
      }
    ],
    "grammostola-pulchripes": [
      {
        "href": "../spider-anatomy.html#how-tarantulas-eat",
        "image": "../assets/learn/discover/feeding.webp?v=552fbb609f",
        "label": "Interactive illustration",
        "title": "How does venom get to the tip of a fang?"
      }
    ],
    "helle-idiothele-mira": [
      {
        "href": "../spider-behaviour.html#helle-trapdoor",
        "image": "../assets/learn/discover/trapdoor.webp?v=1643007123",
        "label": "Interactive challenge",
        "title": "Can you find Helle’s trapdoor?"
      },
      {
        "href": "../spider-anatomy.html#how-tarantulas-eat",
        "image": "../assets/learn/discover/feeding.webp?v=552fbb609f",
        "label": "Interactive illustration",
        "title": "Helle’s caught a mealworm. Now what?"
      }
    ],
    "linothele-fallax": [
      {
        "href": "../learn.html#linothele-fallax",
        "image": "../assets/collection/linothele-fallax-portrait-2026.jpg",
        "label": "Interactive comparison",
        "title": "Compare <i>Linothele fallax</i> with a zebra jumping spider"
      }
    ],
    "ruby-chromatopelma-cyaneopubescens": [
      {
        "href": "../spider-anatomy.html#senses",
        "image": "../assets/learn/discover/senses.webp?v=e5b7742880",
        "label": "Animated guide",
        "title": "What can a spider feel with its legs?"
      }
    ],
    "sabrina-brachypelma-hamorii": [
      {
        "href": "../spider-anatomy.html#lineages",
        "image": "../assets/learn/discover/fangs.webp?v=cc8e75f42d",
        "label": "Interactive comparison",
        "title": "Which way do Sabrina’s fangs fold?"
      }
    ],
    "siuzi-theraphosa-apophysis": [
      {
        "href": "../research/tarantulas-running-after-leg-loss/#tarantula-gaits",
        "image": "../assets/learn/discover/stride.webp?v=8022386cdd",
        "label": "Interactive research",
        "title": "How does a tarantula run on six legs?"
      }
    ]
  };

  const root = document.querySelector("[data-current-profile]");
  const key = document.body.dataset.profile;
  const profile = profiles[key];
  if (!root || !profile) return;

  const isFormerResident = profile.collectionStatus === "former";
  const namedResident = !profile.resident.startsWith("Current ");
  const title = namedResident ? profile.resident : profile.species;
  const subtitle = isFormerResident ? "Former collection resident" : namedResident ? `Meet ${profile.resident}` : profile.group;
  const story = collectionStories[key];
  const storyLabel = isFormerResident ? `Remembering ${profile.resident}`
    : namedResident ? `Meet ${profile.resident}`
    : profile.resident === "Current colony" ? "Meet the colony" : "In my collection";
  // Related profiles and their collection records. Four profiles
  // are standalone HTML, so their card details live alongside the links.
  const otherProfiles = {
    "acanthoscurria-geniculata": {"species": "Acanthoscurria geniculata", "resident": "Alma", "image": "alma-acanthoscurria-geniculata.jpg", "imageWidth": 1600, "imageHeight": 898},
    "brachypelma-auratum": {"species": "Brachypelma auratum", "resident": "", "archiveImage": "archive/brachypelma-auratum.jpg", "imageWidth": 1600, "imageHeight": 1000, "collectionStatus": "former"},
    "caribena-versicolor": {"species": "Caribena versicolor", "resident": "", "archiveImage": "archive/caribena-versicolor.jpg", "imageWidth": 1600, "imageHeight": 1000, "collectionStatus": "former"},
    "phormingochilus-hatihati": {"species": "Phormingochilus hatihati", "resident": "", "archiveImage": "archive/phormingochilus-hatihati-after-full.jpg", "imageWidth": 1497, "imageHeight": 1536, "collectionStatus": "former"}
  };
  const comparisons = {
    "grammostola-pulchripes": [
      ["acanthoscurria-geniculata", "The Brazilian white knee in my collection."],
      ["morgana-ephebopus-murinus", "My introduction to the skeleton tarantula."]
    ],
    "belinda-monocentropus-balfouri": [
      ["bella-monocentropus-balfouri", "My other Monocentropus balfouri."],
      ["chilobrachys-fimbriatus", "My rehousing video and a feeding strike."]
    ],
    "bella-monocentropus-balfouri": [
      ["belinda-monocentropus-balfouri", "The vivarium I built for Belinda."],
      ["chilobrachys-kaeng-krachan", "My jungle paludarium build."]
    ],
    "sabrina-brachypelma-hamorii": [
      ["brachypelma-auratum", "Another Mexican species I used to keep."],
      ["acanthoscurria-geniculata", "My Brazilian white knee."]
    ],
    "elvira-chilobrachys-natanicharum": [
      ["caribena-versicolor", "From juvenile to adult in an arboreal species."],
      ["ruby-chromatopelma-cyaneopubescens", "My greenbottle blue from Venezuela."]
    ],
    "ceratogyrus-darlingi": [
      ["helle-idiothele-mira", "Helle opening her trapdoor."],
      ["siuzi-theraphosa-apophysis", "Siuzi carrying soil out of her burrow."]
    ],
    "helle-idiothele-mira": [
      ["ceratogyrus-darlingi", "My rear-horned baboon spider."],
      ["bella-monocentropus-balfouri", "One of my two Socotra Island blues."]
    ],
    "chilobrachys-fimbriatus": [
      ["chilobrachys-kaeng-krachan", "Another Chilobrachys I keep."],
      ["belinda-monocentropus-balfouri", "Building a vivarium for Belinda."]
    ],
    "chilobrachys-kaeng-krachan": [
      ["chilobrachys-fimbriatus", "Rehousing my Chilobrachys fimbriatus."],
      ["linothele-fallax", "How silk carries vibrations."]
    ],
    "clara-psalmopoeus-irminia": [
      ["ruby-chromatopelma-cyaneopubescens", "Clara and Ruby both feature in my Short on claws."],
      ["phormingochilus-hatihati", "One male before and after his final moult."]
    ],
    "ruby-chromatopelma-cyaneopubescens": [
      ["clara-psalmopoeus-irminia", "The other tarantula in my Short on claws."],
      ["caribena-versicolor", "Another tree-dwelling tarantula."]
    ],
    "lasiodora-klugi": [
      ["morgana-ephebopus-murinus", "One of the three tarantulas I introduced together."],
      ["omothymus-violaceopes", "A male I used to keep."]
    ],
    "morgana-ephebopus-murinus": [
      ["lasiodora-klugi", "Another arrival from the same video."],
      ["sabrina-brachypelma-hamorii", "My Mexican red knee."]
    ],
    "omothymus-violaceopes": [
      ["phormingochilus-hatihati", "One male before and after his final moult."],
      ["elvira-chilobrachys-natanicharum", "The electric blue tarantula."]
    ],
    "pachnoda-marginata": [
      ["psyttala-horrida", "A colony of assassin bugs."],
      ["sonja-mauremys-reevesii", "My Reeves’s turtle."]
    ],
    "psyttala-horrida": [
      ["pachnoda-marginata", "The life cycle of my sun beetles."],
      ["lasiodora-klugi", "A terrestrial tarantula from Brazil."]
    ],
    "siuzi-theraphosa-apophysis": [
      ["linothele-fallax", "How silk carries vibrations."],
      ["helle-idiothele-mira", "Helle opening her trapdoor."]
    ],
    "linothele-fallax": [
      ["siuzi-theraphosa-apophysis", "Siuzi carrying soil out of her burrow."],
      ["chilobrachys-kaeng-krachan", "A feeding strike in slow motion."]
    ],
    "sonja-mauremys-reevesii": [
      ["pachnoda-marginata", "The life cycle of my sun beetles."],
      ["psyttala-horrida", "How a nymph develops into an adult."]
    ]
  };
  const relatedProfiles = comparisons[key].map(([slug, prompt]) => {
    const animal = profiles[slug] || otherProfiles[slug];
    const name = animal.resident;
    const named = name && !name.startsWith("Current ") && !animal.portraitOriginal;
    const former = animal.collectionStatus === "former";
    const image = animal.archiveImage || `collection/${animal.image}`;
    return `
              <a class="related-profile-card" href="./${slug}.html">
                <img src="../assets/${image}" alt="" width="${animal.imageWidth || 1600}" height="${animal.imageHeight || 898}" loading="lazy" decoding="async">
                <span class="related-profile-copy">
                  ${named ? `<strong>${escapeProfileHtml(name)}</strong>` : ""}
                  <i>${escapeProfileHtml(animal.species)}</i>
                  ${former ? '<span class="comparison-status">Previously kept</span>' : ""}
                  <span class="comparison-prompt">${escapeProfileHtml(prompt)}</span>
                </span>
              </a>`;
  }).join("");
  const isSpider = profile.family === "Theraphosidae" || profile.family === "Dipluridae";
  const gallery = (profile.gallery || []).map((photo) => ({
    ...photo,
    src: photo.src || `../assets/species/${key}/${photo.file}`
  }));
  const fieldGuide = fieldGuides[key];
  const deeperHistory = naturalHistorySections[key];
  const conservationProfile = conservationProfiles[key];
  const relatedChannelVideos = [
    ...channelPosts.filter((video) =>
      video.profiles.includes(key) && /^[A-Za-z0-9_-]{11}$/.test(video.id) &&
      video.verifiedPublicOn && new Date(video.published) <= new Date()
    ),
    ...(profile.video ? [{ ...profile.video, summary: profile.video.note }] : [])
  ].filter((video, index, videos) => videos.findIndex((item) => item.id === video.id) === index);
  const videoDate = (value) => new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  }).format(new Date(value));
  const referenceMarks = (section) => (profile.references?.[section] || []).map((number) => {
    const label = profile.sources[number - 1].label.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    return `<sup class="profile-reference"><a href="#source-${number}" title="${label}" aria-label="Reference ${number}: ${label}">[${number}]</a></sup>`;
  }).join(" ");
  const norwegianProfileAnchors = {
    "sabrina-brachypelma-hamorii": "sabrina",
    "ruby-chromatopelma-cyaneopubescens": "ruby",
    "sonja-mauremys-reevesii": "sonja",
    "siuzi-theraphosa-apophysis": "siuzi"
  };
  const norwegianProfileAnchor = norwegianProfileAnchors[key];
  const norwegianWeeklyStories = {
    "ruby-chromatopelma-cyaneopubescens": { slug: "2026-09-06-ruby-vever-et-sansekart", title: "Ruby på nært hold" },
    "sonja-mauremys-reevesii": { slug: "2026-09-13-sonja-baerer-skallet", title: "Sonjas skall er en del av skjelettet" },
    "sabrina-brachypelma-hamorii": { slug: "2026-10-18-sabrina-venter-ved-skjulet", title: "Sabrina venter ved skjulestedet" },
    "linothele-fallax": { slug: "2026-11-01-linothele-bygger-et-sansekart", title: "Linothele fallax bygger et sansekart av silke" },
    "pachnoda-marginata": { slug: "2026-11-08-rosenbillen-skifter-kropp", title: "Rosenbillen skifter kropp helt" }
  };
  const norwegianWeeklyStory = norwegianWeeklyStories[key];
  const researchConnections = {
    "helle-idiothele-mira": [
      { slug: "mauritian-tidal-trapdoor-spider", title: "What happens to a trapdoor when the tide comes in?", note: "I’ve included a photo of Helle’s trapdoor for comparison. The spider the researchers found in Mauritius belongs to a different species." }
    ],
    "siuzi-theraphosa-apophysis": [
      { slug: "tarantula-navigation", title: "Tarantulas may navigate more flexibly than we assumed", note: "Field observations of wild tarantulas, not a navigation experiment involving Siuzi." },
      { slug: "geolycosa-wolf-spider-excavation", title: "How burrowing wolf spiders dig with their fangs", note: "I filmed Siuzi carrying soil out of her burrow. High-speed footage shows how burrowing wolf spiders loosen the soil before they carry it out." },
      { slug: "tarantulas-urticating-hairs-against-ants", title: "Tarantulas actively use urticating hairs against ants", note: "An experimental tarantula defence study, not evidence of Siuzi behaving this way." }
    ],
    "ruby-chromatopelma-cyaneopubescens": [
      { slug: "tarantulas-urticating-hairs-against-ants", title: "Tarantulas actively use urticating hairs against ants", note: "Ruby illustrates the research article, but was not a participant in the experiment." }
    ],
    "sabrina-brachypelma-hamorii": [
      { slug: "tarantulas-after-zoo-talks", title: "What did three tarantulas do after a zoo talk?", note: "At London Zoo, researchers filmed three females of Sabrina’s species for 24 hours after each talk." },
      { slug: "tarantulas-urticating-hairs-against-ants", title: "Tarantulas actively use urticating hairs against ants", note: "A broader tarantula defence study, not a report of Sabrina's behaviour." }
    ],
    "clara-psalmopoeus-irminia": [
      { slug: "tarantula-navigation", title: "Tarantulas may navigate more flexibly than we assumed", note: "Field observations of wild tarantulas provide context for movement and retreats; Clara was not studied." }
    ],
    "linothele-fallax": [
      { slug: "spider-and-web-mechanical-gyroscope-prey-sensing", title: "A spider and its web may work together like a gyroscope", note: "Compare two types of web sensing: this experiment used an orb-weaver, not Linothele fallax." }
    ]
  };
  const relatedResearch = researchConnections[key] || [];

  root.innerHTML = `
    <header class="site-header">
      <div class="header-inner species-shell">
        <a class="brand" href="../index.html" aria-label="Introvertebrates home">
          <img src="../Only spider.png" alt="" width="500" height="500">
          <span>Introvertebrates</span>
        </a>
        <nav class="site-nav" aria-label="Primary navigation">
          <a href="../collection.html" aria-current="page">Collection</a>
          <a href="../learn.html">Learn</a>
          <a href="../conservation.html">Conservation</a>
          <a href="../research.html">Research</a>
          <a href="../community.html">Community</a>
          <a href="../kryp-og-krabater.html" aria-label="Kryp &amp; Krabater">Kryp</a>
        </nav>
      </div>
    </header>

    <main id="main-content" class="species-page compact-profile-page">
      <section class="species-hero species-shell" aria-labelledby="profile-title">
        <div class="hero-copy">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="../collection.html${isFormerResident ? "#archive-gallery-title" : ""}">${isFormerResident ? "Collection archive" : "Current collection"}</a><span aria-hidden="true">/</span><span>Profile</span>
          </nav>
          <p class="eyebrow">Species profile · ${profile.resident}</p>
          <h1 id="profile-title"${profile.species.length > 22 ? ' class="long-species-name"' : ""}><i>${profile.species}</i></h1>
          <p class="common-name">${profile.commonName || subtitle}</p>
          <p class="species-lede">${profile.intro}</p>
          ${profile.collectionLabel ? `<p class="archive-profile-status">${profile.collectionLabel}</p>` : ""}
          <div class="hero-actions">
            <a class="button button-primary" href="#collection-record">${storyLabel}</a>
            <a class="button" href="#natural-history">Explore the species</a>
            <a class="button" href="../collection.html">${isFormerResident ? "Back to collection" : "Back to all residents"}</a>
          </div>
        </div>
        <figure class="hero-portrait">
          <a class="profile-photo" href="../assets/collection/${profile.image}"><img src="../assets/collection/${profile.image}" alt="${profile.alt}" width="${profile.imageWidth || 1600}" height="${profile.imageHeight || 898}" loading="eager" fetchpriority="high"></a>
          <figcaption>${profile.portraitCaption || `${profile.resident} · ${profile.species}`}${profile.portraitOriginal ? ` · <a href="../assets/collection/${profile.portraitOriginal}">View original photograph</a>` : ""}</figcaption>
        </figure>
      </section>

      <section class="facts-strip species-shell" aria-label="Profile facts">
        <div class="fact"><span class="fact-label">Scientific name</span><span class="fact-value"><i>${profile.species}</i></span></div>
        <div class="fact"><span class="fact-label">Family</span><span class="fact-value">${profile.family}</span></div>
        <div class="fact"><span class="fact-label">Native range</span><span class="fact-value">${profile.range}</span></div>
        <div class="fact"><span class="fact-label">Taxonomy</span><span class="fact-value">${profile.taxonomicStatus}</span></div>
        <div class="fact"><span class="fact-label">Sex</span><span class="fact-value">${profile.sex}</span></div>
      </section>

      <section class="profile-section species-shell profile-story" id="collection-record" aria-labelledby="collection-record-title">
        <header class="section-heading"><p class="section-kicker">${isFormerResident ? "From my former collection" : "Life in my collection"}</p><h2 id="collection-record-title">${story.heading}</h2></header>
        <div class="section-copy">
          <div class="keeper-story">
            ${story.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("\n            ")}
          </div>
${illustrations[key] ? `
          <div class="ivg-entry ivg-profile">
            ${illustrations[key].map((card) => `<a class="ivg-item" href="${card.href}">
              <img alt="" src="${card.image}" width="94" height="66" decoding="async" loading="lazy">
              <span><span class="ivg-mini">${card.label}</span><span class="ivg-text">${card.title}</span></span>
              <svg class="ivg-arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12H20m-7-7 7 7-7 7"/></svg>
            </a>`).join("\n            ")}
          </div>
` : ""}          ${gallery.length > 0 ? `
            <div class="photo-gallery" aria-label="Photographs of ${title}">
              ${gallery.map((photo) => `
                <figure class="photo-card">
                  <a class="profile-photo" href="${photo.src}"><img src="${photo.src}" alt="${photo.alt}" width="${photo.width || 1600}" height="${photo.height || 898}" loading="lazy" decoding="async"></a>
                  ${photo.caption ? `<figcaption>${photo.caption}</figcaption>` : ""}
                </figure>
              `).join("")}
            </div>
          ` : ""}
        </div>
      </section>

      <section class="profile-section species-shell" id="natural-history" aria-labelledby="natural-history-title">
        <header class="section-heading"><p class="section-kicker">In the wild</p><h2 id="natural-history-title">Natural history.</h2></header>
        <div class="section-copy">
          <div class="species-guide-grid" aria-label="Species overview">
            <article class="species-guide-card"><span>Habitat &amp; lifestyle</span><p>${fieldGuide.lifestyle} ${referenceMarks("lifestyle")}</p></article>
            <article class="species-guide-card"><span>What to notice</span><p>${fieldGuide.standout} ${referenceMarks("standout")}</p></article>
            <article class="species-guide-card"><span>${isFormerResident ? "Collection archive" : "In this collection"}</span><p>${fieldGuide.inCare}</p></article>
          </div>
          <h3>Taxonomy and range</h3>
          <p>${deeperHistory?.taxonomy || profile.naturalHistory[0]} ${referenceMarks("taxonomy")}</p>
          ${deeperHistory ? `
            <h3>Burrows, shelter, and activity</h3>
            <p>${deeperHistory.shelter} ${referenceMarks("shelter")}</p>
            <h3>Feeding ecology</h3>
            <p>${deeperHistory.feeding} ${referenceMarks("feeding")}</p>
            <h3>Defence, senses, and movement</h3>
            <p>${deeperHistory.defence} ${referenceMarks("defence")}</p>
          ` : `
            <h3>What the record can show</h3>
            ${profile.naturalHistory.slice(1).map((paragraph) => `<p>${paragraph} ${referenceMarks("history")}</p>`).join("")}
          `}
          <aside class="context-note">
            <strong>${deeperHistory ? "Keeper interpretation" : "Research and keeper observations"}</strong>
            <p>${deeperHistory?.inference || "Published taxonomy and distribution are kept separate from photographs, videos, and Codex records of this resident. That makes it clear which statements come from research and which describe an animal in my care."}</p>
          </aside>
          ${relatedResearch.length ? `
            <aside class="profile-research-story" aria-label="Research related to this species">
              <p class="profile-research-label">Explore the science</p>
              <ul>
                ${relatedResearch.map((item) => `
                  <li><a href="../research/${item.slug}/">${escapeProfileHtml(item.title)} <span aria-hidden="true">→</span></a><p>${escapeProfileHtml(item.note)}</p></li>
                `).join("")}
              </ul>
            </aside>
          ` : ""}
        </div>
      </section>

      <section class="profile-section species-shell profile-conservation-section" id="conservation-context" aria-labelledby="conservation-context-title">
        <header class="section-heading"><p class="section-kicker">Conservation context</p><h2 id="conservation-context-title">Status, trade &amp; uncertainty.</h2></header>
        <div class="section-copy">
          <p class="profile-conservation-intro">IUCN evaluates extinction risk; CITES regulates international trade. They answer different questions, and missing data should remain visible. ${referenceMarks("conservationIntro")}</p>
          <div class="profile-conservation-grid">
            <article class="profile-conservation-card">
              <span>${conservationProfile.assessmentSystem || "IUCN Red List"}</span>
              <h3>${conservationProfile.assessmentLabel}</h3>
              <p>${conservationProfile.assessment} ${referenceMarks("assessment")}</p>
            </article>
            <article class="profile-conservation-card">
              <span>International trade</span>
              <h3>${conservationProfile.tradeLabel}</h3>
              <p>${conservationProfile.trade} ${referenceMarks("trade")}</p>
            </article>
            <article class="profile-conservation-card">
              <span>Conservation lens</span>
              <h3>What the evidence supports</h3>
              <p>${conservationProfile.context} ${referenceMarks("context")}</p>
            </article>
            <article class="profile-conservation-card">
              <span>Keeper connection</span>
              <h3>Make provenance visible</h3>
              <p>${conservationProfile.keeper}</p>
            </article>
          </div>
          <div class="profile-conservation-links">
            <a href="https://www.iucnredlist.org/" target="_blank" rel="noopener noreferrer">Check IUCN <span aria-hidden="true">↗</span></a>
            <a href="https://checklist.cites.org/" target="_blank" rel="noopener noreferrer">Check CITES <span aria-hidden="true">↗</span></a>
            ${conservationProfile.source ? '<a href="' + conservationProfile.source.url + '" target="_blank" rel="noopener noreferrer">' + conservationProfile.source.label + ' <span aria-hidden="true">↗</span></a>' : ""}
            <a href="../conservation.html">Conservation overview <span aria-hidden="true">→</span></a>
          </div>
          <p class="profile-conservation-note">${profile.conservationReview || "Reviewed 14 September 2026 against IUCN Red List version 2026-1 and the live CITES Checklist. “Not Evaluated” is not a low-risk category. National and local rules may be stricter."}</p>
        </div>
      </section>

      ${!profile.hideInstagram ? `
      <section class="profile-section species-shell profile-instagram-section" id="instagram-posts" data-instagram-profile="${key}" hidden aria-labelledby="instagram-profile-title">
        <header class="section-heading"><p class="section-kicker">From Instagram</p><h2 id="instagram-profile-title">Posts &amp; reels.</h2></header>
        <div class="section-copy">
          <p class="profile-social-intro">Photographs and reels connected to this animal or its biology, with links to the original Instagram posts.</p>
          <div class="related-profile-grid profile-instagram-grid" data-instagram-items></div>
        </div>
      </section>

      ` : ""}

      ${profile.localVideo ? `
      <section class="profile-section species-shell profile-local-video-section" id="observation-video" aria-labelledby="observation-video-title">
        <header class="section-heading"><p class="section-kicker">A closer look</p><h2 id="observation-video-title">${profile.localVideo.title}</h2></header>
        <div class="section-copy">
          <figure class="profile-video-card profile-local-video">
            <video class="profile-local-video-player" controls playsinline preload="none" poster="${profile.localVideo.poster}" aria-label="${profile.localVideo.label}">
              <source media="(max-width: 600px)" src="${profile.localVideo.sources[0]}" type="video/mp4">
              <source src="${profile.localVideo.sources[1]}" type="video/mp4">
              Your browser does not support this video.
            </video>
            <figcaption class="profile-video-copy"><p>${profile.localVideo.caption}</p></figcaption>
          </figure>
        </div>
      </section>
      ` : ""}

      ${relatedChannelVideos.length ? `
      <section class="profile-section species-shell profile-video-section" id="related-viewing" aria-labelledby="profile-video-title">
        <header class="section-heading"><p class="section-kicker">From the channel</p><h2 id="profile-video-title">Related viewing.</h2></header>
        <div class="section-copy">
          <div class="related-profile-grid profile-youtube-grid">
            ${relatedChannelVideos.map((video) => `
              <a class="related-profile-card profile-youtube-card" id="watch-${video.id}" data-youtube-video="${video.id}" href="https://www.youtube.com/${video.kind === "short" ? "shorts/" : "watch?v="}${video.id}" target="_blank" rel="noopener noreferrer">
                <span class="related-profile-copy">
                  <span class="profile-video-label">${video.kind === "short" ? "YouTube Short" : "YouTube video"}${video.published ? ` · <time datetime="${video.published}">${videoDate(video.published)}</time>` : ""}</span>
                  <strong>${escapeProfileHtml(video.title)}</strong>
                  <span class="profile-youtube-summary">${escapeProfileHtml(video.summary)}</span>
                  <span class="profile-youtube-action">Watch on YouTube <span aria-hidden="true">↗</span></span>
                </span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
      ` : ""}

      <section class="profile-section species-shell" id="codex-record" aria-labelledby="codex-title">
        <header class="section-heading"><p class="section-kicker">Personal observations</p><h2 id="codex-title">From the Codex.</h2></header>
        <div class="section-copy">
          <div class="codex-panel" data-codex-profile="${key}">
            <span class="codex-label">Introvertebrates Codex</span>
            <h3>${profile.resident} · ${isFormerResident ? "archived care history" : "care history"}</h3>
            <p class="codex-intro">${isFormerResident ? "Orion is no longer with me. You can still see him in the photographs and video above." : `I use the Codex to keep track of ${namedResident ? profile.resident : profile.species}. Any figures here come from my own collection.`}</p>
            <p class="codex-status" data-codex-status>${isFormerResident ? "I’ve kept this page in memory of Orion." : profile.codexFallback || "No figures to show at the moment."}</p>
            <div class="codex-metrics" data-codex-metrics hidden></div>
            <p class="codex-privacy">Private notes and identifying details are kept off the website.</p>
          </div>
        </div>
      </section>

      <section class="profile-section species-shell" id="sources" aria-labelledby="sources-title">
        <header class="section-heading"><p class="section-kicker">Read further</p><h2 id="sources-title">Sources.</h2></header>
        <div class="section-copy">
          <ul class="source-list">
            ${profile.sources.map((source, index) => `<li id="source-${index + 1}"><strong>${index + 1}. ${source.label}</strong><a href="${source.url}" target="_blank" rel="noopener noreferrer">View the source</a>.</li>`).join("")}
          </ul>
        </div>
      </section>
      <section class="profile-section species-shell" aria-labelledby="related-title">
        <header class="section-heading"><p class="section-kicker">Continue exploring</p><h2 id="related-title">Related profiles.</h2></header>
        <div class="section-copy">
          <div class="related-profile-grid profile-comparisons">${relatedProfiles}
          </div>
          <div class="profile-resource-links" aria-label="Continue learning">
            <a class="button" href="../research.html">Browse research updates</a>
            <a class="button" href="../learn.html">Visit the Learn hub</a>
            <a class="button" href="../community.html#submit">Submit a community record</a>
            ${norwegianProfileAnchor ? `<a class="button" href="../kryp-artsprofiler.html#${norwegianProfileAnchor}" lang="nb">Les profilen på norsk</a>` : ""}
            ${isSpider ? `<a class="button" href="../spider-anatomy.html">Spider anatomy</a><a class="button" href="../spider-facts.html">Amazing spider facts</a><a class="button" href="../spider-health.html">Health &amp; husbandry</a>` : ""}
          </div>
          ${norwegianWeeklyStory ? `
            <div class="profile-norwegian-story">
              <p class="profile-norwegian-story-label">Also in Norwegian · Kryp &amp; Krabater</p>
              <p><a href="../kryp/ukas-dyr/${norwegianWeeklyStory.slug}/" lang="nb" hreflang="nb">${escapeProfileHtml(norwegianWeeklyStory.title)} <span aria-hidden="true">→</span></a></p>
              <p>A short illustrated animal story with an observation activity for children.</p>
            </div>
          ` : ""}
        </div>
      </section>

    </main>

    <footer class="site-footer">
      <div class="footer-inner species-shell">
        <span>© 2026 Introvertebrates</span>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="../index.html">Home</a><a href="../collection.html">Collection</a><a href="../learn.html">Learn</a><a href="../conservation.html">Conservation</a><a href="../research.html">Research</a><a href="../community.html">Community</a><a href="../kryp-og-krabater.html">Kryp &amp; Krabater</a><a href="https://www.youtube.com/@Introvertebrates" target="_blank" rel="noopener noreferrer">YouTube</a><a href="https://www.instagram.com/introvertebrates_yt/" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="/videos.html">Videos</a><a href="/updates.html">Updates</a><a href="/image-use.html#ownership">Photos &amp; video</a><a href="/privacy.html">Privacy</a><a href="mailto:erlend@introvertebrates.com">Contact</a></nav>
      </div>
    </footer>
  `;

  const codexPanel = root.querySelector("[data-codex-profile]");
  const statusElement = codexPanel?.querySelector("[data-codex-status]");
  const metricsElement = codexPanel?.querySelector("[data-codex-metrics]");
  if (codexPanel && statusElement && metricsElement) {
    const renderMetric = (metric) => {
      const item = document.createElement("div");
      item.className = "codex-metric";
      item.innerHTML = `<span class="codex-metric-label"></span><strong class="codex-metric-value"></strong>${metric.detail ? '<span class="codex-metric-detail"></span>' : ""}`;
      item.querySelector(".codex-metric-label").textContent = metric.label;
      item.querySelector(".codex-metric-value").textContent = metric.value;
      const detail = item.querySelector(".codex-metric-detail");
      if (detail) detail.textContent = metric.detail;
      return item;
    };

    fetch("../assets/data/codex-public.json", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Public Codex data is unavailable.");
        return response.json();
      })
      .then((data) => {
        const codexProfile = data?.profiles?.[key];
        if (!codexProfile || codexProfile.status !== "ready" || !Array.isArray(codexProfile.metrics) || codexProfile.metrics.length === 0) return;
        metricsElement.replaceChildren(...codexProfile.metrics.map(renderMetric));
        metricsElement.hidden = false;
        const count = codexProfile.sampleSize;
        const updated = data.generatedAt
          ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(data.generatedAt))
          : null;
        statusElement.textContent = [
          updated && `Updated ${updated}`,
          count > 1 && `Figures for ${count} animals in my collection`
        ].filter(Boolean).join(" · ");
        statusElement.hidden = !statusElement.textContent;
      })
      .catch(() => {
        // Keep the honest fallback already present in the page.
      });
  }
})();

