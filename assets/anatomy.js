(() => {
  const stage = document.querySelector('.body-map-stage');
  if (!stage) return;

  const controls = [...document.querySelectorAll('.body-map-control')];
  const mapParts = [...stage.querySelectorAll('[data-map-part]')];
  const kicker = document.getElementById('body-map-kicker');
  const name = document.getElementById('body-map-name');
  const description = document.getElementById('body-map-description');
  const deepLink = document.getElementById('body-map-link');

  const parts = {
    whole: {
      kicker: 'The complete plan',
      name: 'One animal, two body regions',
      description: 'A spider’s prosoma carries the eyes, mouthparts, pedipalps, and eight walking legs. A narrow pedicel joins it to the softer abdomen.',
      link: '#body-regions',
      label: 'See the two body regions'
    },
    prosoma: {
      kicker: 'Front body region',
      name: 'Prosoma',
      description: 'Also called the cephalothorax. It carries the eyes, chelicerae, pedipalps, and four pairs of walking legs beneath the dorsal carapace.',
      link: '#body-regions',
      label: 'Explore the body regions'
    },
    abdomen: {
      kicker: 'Rear body region',
      name: 'Opisthosoma',
      description: 'Commonly called the abdomen. It houses much of the digestive, circulatory, reproductive, respiratory, and silk-producing anatomy.',
      link: '#internal-anatomy',
      label: 'Look inside the abdomen'
    },
    legs: {
      kicker: 'Four pairs',
      name: 'Eight walking legs',
      description: 'Each walking leg has seven main segments from coxa to tarsus. Muscles and changes in internal pressure both contribute to movement.',
      link: '#legs',
      label: 'Follow a leg segment by segment'
    },
    pedipalps: {
      kicker: 'Second appendage pair',
      name: 'Pedipalps',
      description: 'Shorter than the walking legs, pedipalps help with sensing and handling food. In mature males, their tips carry specialised reproductive organs.',
      link: '#pedipalps',
      label: 'Take a closer look at the pedipalps'
    },
    chelicerae: {
      kicker: 'First appendage pair',
      name: 'Chelicerae and fangs',
      description: 'Each chelicera carries a hinged fang. Together they puncture, hold, and manipulate prey while venom can pass through an opening near each fang tip.',
      link: '#fangs',
      label: 'See the exposed fangs'
    },
    eyes: {
      kicker: 'Light-sensing organs',
      name: 'Simple eyes',
      description: 'Many spiders have eight eyes, but number, scale, and arrangement vary. On this tarantula, the eyes sit close together near the front of the prosoma.',
      link: '#eyes',
      label: 'Inspect the eye cluster'
    },
    spinnerets: {
      kicker: 'Silk delivery system',
      name: 'Spinnerets',
      description: 'Movable appendages at the rear of the abdomen carry many tiny spigots. Silk glands remain inside the abdomen; the spinnerets place the strands outside.',
      link: '#silk',
      label: 'Follow silk from gland to web'
    }
  };

  const selectPart = (part) => {
    const content = parts[part];
    if (!content) return;

    stage.dataset.activePart = part;
    controls.forEach((control) => {
      const active = control.dataset.part === part;
      control.classList.toggle('is-active', active);
      control.setAttribute('aria-pressed', String(active));
    });

    kicker.textContent = content.kicker;
    name.textContent = content.name;
    description.textContent = content.description;
    deepLink.href = content.link;
    deepLink.innerHTML = `${content.label} <span aria-hidden="true">→</span>`;
  };

  controls.forEach((control) => {
    control.addEventListener('click', () => selectPart(control.dataset.part));
  });

  mapParts.forEach((part) => {
    part.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) selectPart(part.dataset.mapPart);
    });
    part.addEventListener('click', () => selectPart(part.dataset.mapPart));
  });
})();

(() => {
  const model = document.querySelector('.leg-model');
  if (!model) return;

  const controls = [...model.querySelectorAll('.leg-model-control')];
  const segments = [...model.querySelectorAll('[data-leg-segment]')];
  const position = document.getElementById('leg-model-position');
  const name = document.getElementById('leg-model-name');
  const description = document.getElementById('leg-model-description');
  const content = {
    whole: ['Body → foot', 'A linked, bent limb', 'Seven main segments connect the body to the foot. Select one to hold it in the light while the others recede.'],
    coxa: ['Segment 1 · nearest the body', 'Coxa', 'The basal segment attaches the walking leg to the prosoma and forms the first link in the limb.'],
    trochanter: ['Segment 2', 'Trochanter', 'A short segment between the coxa and femur. Its small size can make it easy to overlook in photographs.'],
    femur: ['Segment 3', 'Femur', 'Usually one of the longest and most substantial segments, extending outward from the short basal segments.'],
    patella: ['Segment 4', 'Patella', 'A shorter joint segment between the femur and tibia—the spider-leg equivalent of a clearly defined intermediate link.'],
    tibia: ['Segment 5', 'Tibia', 'A long segment beyond the patella. In mature males of some species it may carry specialised structures, but these vary.'],
    metatarsus: ['Segment 6', 'Metatarsus', 'The long penultimate segment between tibia and tarsus. Its proportions vary with lineage and lifestyle.'],
    tarsus: ['Segment 7 · the foot', 'Tarsus', 'The terminal segment bears the claws and may carry dense adhesive hairs. The exact arrangement differs among spiders.']
  };

  const selectSegment = (segment) => {
    if (!content[segment]) return;
    model.dataset.activeSegment = segment;
    controls.forEach((control) => {
      const active = control.dataset.segment === segment;
      control.classList.toggle('is-active', active);
      control.setAttribute('aria-pressed', String(active));
    });
    [position.textContent, name.textContent, description.textContent] = content[segment];
  };

  controls.forEach((control) => {
    control.addEventListener('click', () => selectSegment(control.dataset.segment));
    control.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) selectSegment(control.dataset.segment);
    });
  });
  segments.forEach((segment) => {
    segment.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) selectSegment(segment.dataset.legSegment);
    });
    segment.addEventListener('click', () => selectSegment(segment.dataset.legSegment));
  });
})();

(() => {
  const figure = document.querySelector('.side-cutaway');
  if (!figure) return;

  const key = figure.querySelector('.side-cutaway-key');
  const notes = [...figure.querySelectorAll('[data-note]')];
  const targets = [...figure.querySelectorAll('svg [data-organ]')];

  // Use the numbered descriptions as the key, including when scripts are off.
  const buttons = notes.map((note, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = note.className;
    button.dataset.organ = note.dataset.note;
    if (note.dataset.note !== 'whole') {
      const number = document.createElement('span');
      number.textContent = index + 1;
      number.setAttribute('aria-hidden', 'true');
      button.append(number);
    }
    button.append(note.querySelector('strong').textContent);
    key.append(button);
    return button;
  });

  const select = (organ) => {
    if (figure.dataset.activeOrgan === organ) return;
    figure.dataset.activeOrgan = organ;
    targets.forEach(target => target.classList.toggle('is-active', target.dataset.organ === organ));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.organ === organ)));
    notes.forEach(note => note.classList.toggle('is-active', note.dataset.note === organ));
  };

  // Only a click (including a completed tap) changes the selection. Swiping
  // across the diagram or moving towards a video must leave the reading intact.
  [...buttons, ...targets].forEach(target => {
    target.addEventListener('click', () => select(target.dataset.organ));
  });
  figure.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (event.target.closest('.side-cutaway-notes')) key.querySelector('[aria-pressed="true"]').focus();
      select('whole');
    }
  });
  select('whole');
  figure.querySelector('[data-note="whole"]').hidden = false;
  key.hidden = false;
})();

(() => {
  const map = document.querySelector('.internal-map');
  if (!map) return;

  const controls = [...map.querySelectorAll('.internal-key-item')];
  const systems = [...map.querySelectorAll('[data-internal-system]')];
  const selectionName = document.getElementById('internal-selection-name');
  const hoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  const names = {
    whole: 'All systems',
    nerves: 'Nervous system',
    venom: 'Venom glands',
    heart: 'Heart',
    gut: 'Digestive tract',
    lungs: 'Respiration',
    silk: 'Silk glands',
    reproduction: 'Reproductive organs'
  };

  const selectSystem = (system) => {
    if (!Object.prototype.hasOwnProperty.call(names, system)) return;
    map.dataset.activeSystem = system;
    if (selectionName) selectionName.textContent = names[system];
    controls.forEach((control) => {
      const active = control.dataset.system === system;
      control.classList.toggle('is-active', active);
      control.setAttribute('aria-pressed', String(active));
    });
  };

  controls.forEach((control) => {
    control.addEventListener('click', () => selectSystem(control.dataset.system));
    control.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse' && hoverPointer.matches) {
        selectSystem(control.dataset.system);
      }
    });
  });
  systems.forEach((system) => {
    system.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse' && hoverPointer.matches) {
        selectSystem(system.dataset.internalSystem);
      }
    });
    system.addEventListener('click', () => {
      if (hoverPointer.matches) selectSystem(system.dataset.internalSystem);
    });
  });
})();

// All photographs remain ordinary full-size links without native dialog support.
(() => {
  const viewer = document.querySelector('.anatomy-viewer');
  const links = [...document.querySelectorAll('.anatomy-page .macro-link')];
  if (!viewer || typeof viewer.showModal !== 'function' || !links.length) return;

  const stage = viewer.querySelector('.viewer-stage');
  const count = viewer.querySelector('.viewer-count');
  const look = viewer.querySelector('.viewer-look');
  const caption = viewer.querySelector('.viewer-caption');
  const zoom = viewer.querySelector('[data-action="zoom"]');
  let current = 0;
  let opener;

  const fit = () => {
    stage.classList.remove('is-zoomed');
    stage.style.removeProperty('--detail-width');
    zoom.textContent = 'Zoom in';
    stage.scrollLeft = stage.scrollTop = 0;
  };

  const display = index => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const photo = link.querySelector('img');
    const image = new Image();
    image.alt = photo.alt;
    image.width = Number(photo.getAttribute('width'));
    image.height = Number(photo.getAttribute('height'));
    image.src = link.href;
    fit();
    stage.replaceChildren(image);
    count.textContent = (current + 1) + ' / ' + links.length;
    look.textContent = link.dataset.look;
    const credit = link.closest('figure').querySelector('figcaption');
    caption.replaceChildren(...[...credit.childNodes].map(node => node.cloneNode(true)));
  };

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      display(index);
      viewer.showModal();
      document.documentElement.classList.add('viewing-anatomy');
    });
  });

  zoom.addEventListener('click', () => {
    if (stage.classList.contains('is-zoomed')) return fit();
    // Zoom the fitted photo, excluding the letterbox around wide images on phones.
    const source = links[current].querySelector('img');
    const ratio = Number(source.getAttribute('width')) / Number(source.getAttribute('height'));
    const fittedWidth = Math.min(stage.clientWidth, stage.clientHeight * ratio);
    stage.style.setProperty('--detail-width', (fittedWidth * 2.4) + 'px');
    stage.classList.add('is-zoomed');
    zoom.textContent = 'Fit image';
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
    stage.focus({ preventScroll: true });
  });
  viewer.querySelector('[data-action="close"]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-action="previous"]').addEventListener('click', () => display(current - 1));
  viewer.querySelector('[data-action="next"]').addEventListener('click', () => display(current + 1));
  viewer.addEventListener('keydown', event => {
    // Leave arrow keys to the scrollable image while inspecting a detail.
    if (event.altKey || event.metaKey || event.ctrlKey || stage.classList.contains('is-zoomed')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      display(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing-anatomy');
    stage.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();

(() => {
  const films = [...document.querySelectorAll('.anatomy-motion video')];
  films.forEach(video => {
    const speed = video.closest('figure').querySelector('.motion-speed');
    const sync = () => speed.setAttribute('aria-pressed', String(video.playbackRate === 0.5));
    speed.addEventListener('click', () => {
      const rate = video.playbackRate === 0.5 ? 1 : 0.5;
      // Keep a choice made before play, even with preload="none".
      video.defaultPlaybackRate = rate;
      video.playbackRate = rate;
      sync();
    });
    video.addEventListener('ratechange', sync);
    video.addEventListener('play', () => {
      films.forEach(other => { if (other !== video) other.pause(); });
    });
    speed.hidden = false;
  });
})();

(() => {
  const lung = document.querySelector('#book-lung');
  if (!lung) return;
  const key = lung.querySelector('.lung-key');
  const steps = [...lung.querySelectorAll('[data-step]')];
  const buttons = steps.map((step, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = (index + 1) + ' · ' + step.querySelector('strong').textContent;
    button.addEventListener('click', () => select(index));
    key.append(button);
    return button;
  });
  const select = index => {
    lung.dataset.show = steps[index].dataset.step;
    steps.forEach((step, number) => {
      step.hidden = number !== index;
      buttons[number].setAttribute('aria-pressed', String(index === number));
    });
  };
  // The diagram and its keyboard controls share the same three steps.
  lung.querySelectorAll('[data-region]').forEach(region => {
    const index = steps.findIndex(step => step.dataset.step === region.dataset.region);
    if (index >= 0) region.addEventListener('click', () => select(index));
  });
  select(0);
  key.hidden = false;
})();
