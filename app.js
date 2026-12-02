(() => {
  const seatLimit = 4;
  const { t, place, venue, format, isEnglish, screenNote, seatNote } = CinemaLanguage;
  const halls = new Map(Auditorium.halls.map(hall => [hall.id, hall]));
  const cases = Auditorium.halls.filter(hall => hall.basis === 'workbook');
  const sessions = new Map(Auditorium.halls.map(hall => [hall.id, {
    selected: new Set(hall.demo), viewing: hall.demo[0], zoom: 1,
    overview: !['#preview', '#analysis'].includes(location.hash), side: location.hash === '#tiers'
  }]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const parameters = new URLSearchParams(location.search);
  let hall = profileFor(parameters.get('cinema'), parameters.get('layout')) ?? profileFor('dg-gt', parameters.get('layout'));
  let session = sessions.get(hall.id);
  let mode = ['#overview', '#tiers', '#preview', '#analysis'].includes(location.hash) ? 'preview' : 'map';
  let view = location.hash === '#analysis' ? 'analysis' : '3d';
  let naturalView = true;
  let basePose = cameraPose();
  let pose = { ...basePose };
  let travel;
  let yawAim = pose.yaw;
  let pitchAim = pose.pitch;
  let zoomAim = pose.zoom;
  let screening = false;
  let lighting = 0;
  let screenBounce = true;
  let drag;
  let hoveredSeat, pendingSeatClick, lastSeatClick, pendingSeatAction;
  let pendingChipClick;
  const clickDelay = 550;
  let exitAnimationStart = 0, exitProgress = 1, exitRouteKey = '';
  let renderer;
  let screenImage;
  let imageRequest = 0;
  let frame;
  let lastDraw;
  let previewIntro = false;
  let previewTimer;
  let returningToMap = false;
  let selectionNotice = false;
  let panelEntrance;
  let navigationUntil = 0;
  let sceneVisible = false;
  let manualCamera = true;
  let inspectFromAnalysis = false;

  const get = id => document.getElementById(id);
  const grid = get('seat-grid');
  const seatScroll = get('seat-scroll');
  const workspace = get('workspace');
  const stage = get('immersive-stage');
  get('map-zoom').addEventListener('click', () => {
    const enlarged = stage.dataset.mapZoom !== 'enlarged';
    stage.dataset.mapZoom = enlarged ? 'enlarged' : 'fit';
    get('map-zoom').setAttribute('aria-pressed', String(enlarged));
    get('map-zoom').dataset.i18n = enlarged ? 'fitMap' : 'enlargeMap';
    get('map-zoom').textContent = t(enlarged ? 'fitMap' : 'enlargeMap');
    requestAnimationFrame(() => {
      const active = seatButtons.get(session.viewing);
      seatScroll.scrollLeft = Math.max(0, (seatScroll.scrollWidth - seatScroll.clientWidth) / 2);
      if (enlarged && active) {
        seatScroll.scrollLeft += active.getBoundingClientRect().left - seatScroll.getBoundingClientRect().left - seatScroll.clientWidth / 2 + active.offsetWidth / 2;
        const row = active.parentElement;
        seatScroll.scrollTop = Math.max(0, row.offsetTop - seatScroll.offsetTop - seatScroll.clientHeight / 2);
      } else seatScroll.scrollTop = 0;
      detectOverflow();
    });
  });
  const mapPanel = get('map-panel');
  const mapTitle = get('map-title');
  const preview = get('preview-panel');
  const previewStory = get('preview-story');
  const previewTitle = get('preview-title');
  const analysisPanel = get('analysis-panel');
  const analysisTitle = get('analysis-title');
  const perspective = get('perspective-view');
  const canvas = get('auditorium');
  const viewport = get('viewport');
  const cameraToggle = get('camera-view');
  const sideCamera = get('side-camera');
  const worldSeat = get('world-seat');
  const plan = get('plan-view');
  const profile = get('profile-view');
  const acoustics = get('show-acoustics');
  const chips = get('seat-chips');
  const status = get('selection-status');
  const reset = get('reset-view');
  const levelView = get('level-view');
  const riseMargin = get('rise-margin');
  const rowNavigation = get('row-navigation');
  const rowForward = get('row-forward');
  const rowBack = get('row-back');
  const seatLeft = get('seat-left');
  const seatRight = get('seat-right');
  const lightingMode = get('lighting-mode');
  const fullscreen = get('fullscreen-view');
  const clear = get('clear-selection');
  const error = get('view-error');
  const seatingEntry = get('seating-entry');
  const previewEntry = get('preview-entry');
  const analysisEntry = get('analysis-entry');
  const viewNavigation = get('view-navigation');
  const viewEntries = [seatingEntry, previewEntry, analysisEntry];
  const analysisSeatPicker = get('analysis-seat-picker');
  const previewSelection = get('preview-selection');
  const pairedView = get('paired-view');
  const booking = get('booking-dialog');
  const bookSeats = get('book-seats');
  const exitPanel = get('exit-guide');
  const exitMap = get('exit-map');
  const exitSeat = get('exit-seat');
  const dock = get('seat-selection');
  const dockExpand = get('dock-expand');
  const previewControls = get('preview-controls');
  const basisButtons = Array.from(document.querySelectorAll('[data-basis]'));
  const regionPicker = get('region-picker');
  const cityPicker = get('city-picker');
  const cinemaPicker = get('cinema-picker');
  const languageSwitch = get('language-switch');
  const seatButtons = new Map();
  const chipButtons = new Map();

  function profileFor(caseId, basis) {
    const ticket = basis === 'ticket' && halls.get(caseId);
    return ticket || halls.get(`${caseId}-workbook`);
  }

  function cameraPose() {
    if (session.overview) {
      const rear = hall.rows.at(-1)[0];
      if (session.side) {
        const x = -hall.width * 0.39;
        const y = rear.floor * 0.68 + 3;
        const z = hall.screen.z + hall.firstRow * 0.39;
        const depth = (hall.rows[0][0].z + rear.z) / 2 - z;
        return { x, y, z, yaw: Math.atan2(-x, -depth),
          pitch: Math.atan2(rear.floor / 2 + 0.6 - y, Math.hypot(x, depth)), lens: 1.21, zoom: session.zoom, overhead: 1, natural: 0 };
      }
      const y = Math.min(hall.ceiling - 0.55, rear.floor + Math.max(6, hall.screen.height * 0.53));
      const z = hall.length - 0.70;
      const upper = Math.atan2(hall.screen.bottom + hall.screen.height * 0.76 - y, z - hall.screen.z);
      const lower = Math.atan2(rear.floor + 0.45 - y, z - rear.z);
      return { x: 0, y, z, yaw: 0, pitch: (upper + lower) / 2,
        lens: Math.max(1.05, Math.min(1.64, upper - lower + 0.23)), zoom: session.zoom, overhead: 1, natural: 0 };
    }
    const seat = hall.seatMap.get(session.viewing ?? hall.demo[0]);
    const { angle, eye, centerElevation } = Auditorium.sightline(hall, seat);
    const radians = Math.PI / 180;
    return {
      x: seat.x, y: eye, z: seat.z,
      yaw: angle * radians, pitch: centerElevation * radians - 0.13, lens: 1.36, zoom: 1, overhead: 0, natural: Number(naturalView)
    };
  }

  let draftHall = hall;
  function syncCinemaPickers(target = hall) {
    draftHall = target;
    const regions = [...new Set(cases.map(item => item.region))];
    regionPicker.replaceChildren(...regions.map(region =>
      new Option(t('regionOption', place(region), cases.filter(item => item.region === region).length), region)));
    regionPicker.value = target.region;
    const regionalCases = cases.filter(item => item.region === target.region);
    const cities = [...new Set(regionalCases.map(item => item.city))]
      .sort((a, b) => place(a).localeCompare(place(b), document.documentElement.lang));
    cityPicker.replaceChildren(...cities.map(city => new Option(place(city), city)));
    cityPicker.value = target.city;
    cinemaPicker.replaceChildren(...regionalCases.filter(item => item.city === target.city)
      .map(item => new Option(venue(item), item.caseId)));
    cinemaPicker.value = target.caseId;
    get('directory-current').textContent = t('currentCinema', venue(hall));
    get('candidate-name').textContent = venue(target);
    get('candidate-format').textContent = format(target.format);
    get('candidate-screen').textContent = `${target.screen.width.toFixed(2)} × ${target.screen.height.toFixed(2)} m`;
    for (const picker of [regionPicker, cityPicker, cinemaPicker]) picker.disabled = picker.options.length === 1;
  }
  regionPicker.addEventListener('change', () => {
    const first = cases.find(item => item.region === regionPicker.value);
    if (first) syncCinemaPickers(profileFor(first.caseId, hall.basis));
  });
  cityPicker.addEventListener('change', () => {
    const first = cases.find(item => item.region === regionPicker.value && item.city === cityPicker.value);
    if (first) syncCinemaPickers(profileFor(first.caseId, hall.basis));
  });
  cinemaPicker.addEventListener('change', () => {
    const option = profileFor(cinemaPicker.value, hall.basis);
    if (option) syncCinemaPickers(option);
  });
  const directory = get('cinema-directory');
  get('open-directory').addEventListener('click', () => {
    syncCinemaPickers();
    directory.showModal();
  });
  function cancelDirectory() { syncCinemaPickers(); directory.close(); }
  get('cancel-directory').addEventListener('click', cancelDirectory);
  directory.addEventListener('cancel', () => syncCinemaPickers());
  get('confirm-directory').addEventListener('click', () => {
    const target = draftHall;
    directory.close();
    changeHall(target);
  });
  directory.addEventListener('close', () => { if (!directory.open) syncCinemaPickers(); });
  directory.addEventListener('click', event => {
    const box = directory.getBoundingClientRect();
    if (event.target === directory && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) cancelDirectory();
  });
  CinemaLanguage.apply();
  syncCinemaPickers();
  for (const button of basisButtons) {
    button.addEventListener('click', () => changeHall(profileFor(hall.caseId, button.dataset.basis)));
  }

  function rowLabel(row, column) {
    const label = document.createElement('span');
    label.className = 'row-label';
    label.setAttribute('aria-hidden', 'true');
    label.textContent = row;
    label.style.gridColumn = column;
    return label;
  }

  function buildSeatMap() {
    seatButtons.clear();
    const rows = document.createDocumentFragment();
    for (const row of hall.rows) {
      const line = document.createElement('div');
      line.className = 'seat-row';
      const floor = row[0].floor;
      const ratio = floor / (hall.treads.at(-1).height || 1);
      const color = [39, 82, 90].map((value, i) => Math.round(value + ([157, 87, 49][i] - value) * ratio));
      line.style.setProperty('--height-color', `rgb(${color.join(' ')})`);
      line.append(rowLabel(row[0].row, 1));
      for (const seat of row) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'seat';
        button.textContent = seat.number;
        button.dataset.seat = seat.id;
        button.style.gridColumn = seat.slot + 1;
        button.addEventListener('click', () => {
          if (inspectFromAnalysis) {
            inspectFromAnalysis = false;
            inspectSeat(seat);
            showAnalysis();
          } else toggleSeat(seat.id);
        });
        seatButtons.set(seat.id, button);
        line.append(button);
      }
      line.append(rowLabel(row[0].row, hall.columns + 2));
      rows.append(line);
    }
    grid.style.setProperty('--seat-columns', `var(--row-label-width) repeat(${hall.columns}, minmax(var(--seat-min), 1fr)) var(--row-label-width)`);
    grid.style.setProperty('--columns', hall.columns);
    grid.style.setProperty('--rows', hall.rows.length);
    grid.style.setProperty('--map-spacing', `calc(2 * var(--row-label-width) + ${hall.columns + 1} * var(--seat-gap))`);
    grid.replaceChildren(rows);
    const analysisMap = get('analysis-seat-map');
    analysisMap.replaceChildren(grid.cloneNode(true));
    analysisMap.firstElementChild.removeAttribute('id');
    analysisMap.firstElementChild.removeAttribute('aria-describedby');
    for (const button of analysisMap.querySelectorAll('button')) {
      button.addEventListener('click', () => {
        get('analysis-selection-status').textContent = '';
        session.overview = false;
        session.side = false;
        changeView(button.dataset.seat, false);
        render();
      });
      button.addEventListener('dblclick', event => {
        event.preventDefault();
        selectAnalysisSeat(button.dataset.seat);
      });
    }
    localizeSeatMap();
    seatScroll.scrollLeft = Math.max(0, (seatScroll.scrollWidth - seatScroll.clientWidth) / 2);
    seatScroll.scrollTop = 0;
    get('map').style.setProperty('--screen-span', `${Math.round(hall.screen.width / hall.width * 100)}%`);
    get('map').style.setProperty('--screen-arch', hall.screen.curve ? '50% 50% 0 0 / 95% 95% 0 0' : '7% 7% 0 0 / 15% 15% 0 0');
  }

  function seatLabel(seat) {
    return t('rowSeat', seat.row, seat.number);
  }

  function localizeSeatMap() {
    for (const [id, button] of seatButtons) {
      const seat = hall.seatMap.get(id);
      const label = seatLabel(seat);
      button.setAttribute('aria-label', label);
      button.title = t('seatDetails', label, seat.floor.toFixed(2), (seat.floor + hall.eyeHeight).toFixed(2));
    }
    for (const button of get('analysis-seat-map').querySelectorAll('button')) {
      button.setAttribute('aria-label', seatLabel(hall.seatMap.get(button.dataset.seat)));
      button.title = button.getAttribute('aria-label');
    }
  }
  function selectAnalysisSeat(id = session.viewing) {
    const seat = hall.seatMap.get(id);
    if (!seat) return;
    const wasSelected = session.selected.has(id);
    if (!session.selected.has(id) && session.selected.size >= seatLimit) {
      get('analysis-selection-status').textContent = t('analysisSelectionFull');
      return;
    }
    toggleSeat(id, false);
    get('analysis-selection-status').textContent = t(wasSelected ? 'analysisDeselected' : 'analysisSelected', seatLabel(seat));
  }
  get('analysis-select-seat').addEventListener('click', () => selectAnalysisSeat());
  function inspectAnalysisSeat(id) {
    session.overview = false;
    session.side = false;
    changeView(id, false);
    get('analysis-selection-status').textContent = '';
    render();
  }
  get('analysis-row-picker').addEventListener('change', event => {
    const row = hall.rows[Number(event.target.value)-1];
    const previous = hall.seatMap.get(session.viewing);
    const nearest = row.reduce((best, seat) => Math.abs(seat.x-(previous?.x??0)) < Math.abs(best.x-(previous?.x??0)) ? seat : best);
    inspectAnalysisSeat(nearest.id);
  });
  get('analysis-number-picker').addEventListener('change', event => inspectAnalysisSeat(event.target.value));

  const emptySelection = document.createElement('span');
  emptySelection.className = 'selection-empty';
  chips.append(emptySelection);

  function metric(parent, label, list = false) {
    const container = document.createElement(list ? 'div' : 'span');
    const value = document.createElement(list ? 'dd' : 'strong');
    if (list) {
      const term = document.createElement('dt');
      term.dataset.i18n = label;
      term.textContent = t(label);
      container.append(term);
    } else {
      container.dataset.i18n = label;
      container.append(t(label));
    }
    container.append(value);
    get(parent).append(container);
    return value;
  }
  const distanceValue = metric('view-metrics', 'distance');
  const angleValue = metric('view-metrics', 'offset');
  const viewEyeValue = metric('view-metrics', 'eyeHeight');
  const sideValue = metric('analysis-metrics', 'offset', true);
  const spanValue = metric('analysis-metrics', 'screenSpan', true);
  const centerValue = metric('analysis-metrics', 'centerAngle', true);
  const subtitleValue = metric('analysis-metrics', 'subtitleAngle', true);
  const floorValue = metric('analysis-metrics', 'floorElevation', true);
  const eyeValue = metric('analysis-metrics', 'seatedEyeHeight', true);

  function angleText(value) {
    const display = Math.abs(value) < 0.05 ? 0 : value;
    return `${display.toFixed(1)}°`;
  }

  function reportAngle(element, value, direction) {
    element.textContent = angleText(value);
    if (!direction) return;
    const detail = document.createElement('small');
    detail.textContent = direction;
    element.append(detail);
  }

  function announce(notice = false) {
    selectionNotice = notice;
    status.textContent = t(notice ? 'seatLimitReached' : 'seatLimit', seatLimit);
    status.classList.toggle('notice', notice);
  }

  function toggleSeat(id, follow = true) {
    const { selected, viewing } = session;
    if (selected.has(id)) {
      selected.delete(id);
      if (follow && id === viewing) changeView(Array.from(selected).at(-1));
    } else {
      if (selected.size >= seatLimit) {
        announce(true);
        return;
      }
      selected.add(id);
      if (follow) changeView(id);
    }
    announce();
    render();
    if (mode === 'map' && !reduceMotion.matches) {
      const button = seatButtons.get(id);
      button.getAnimations().forEach(animation => animation.cancel());
      button.animate([
        { transform: 'scale(.91)' },
        { transform: 'scale(1.065)', offset: 0.58 },
        { transform: 'none' }
      ], { duration: 210, easing: 'cubic-bezier(.22,.7,.28,1)' });
    }
  }

  function changeView(id, animate = true) {
    const previous = session.viewing;
    session.viewing = id;
    if (animate && session.overview) return;
    if (animate && id === previous) {
      recenter();
      return;
    }
    moveCamera(Boolean(animate && id && previous));
  }

  function moveCamera(animate) {
    const next = cameraPose();
    hoveredSeat = undefined;
    next.yaw = pose.yaw + Math.atan2(Math.sin(next.yaw - pose.yaw), Math.cos(next.yaw - pose.yaw));
    basePose = next;
    yawAim = next.yaw;
    pitchAim = next.pitch;
    zoomAim = next.zoom;
    travel = undefined;
    if (!animate || reduceMotion.matches || !sceneVisible || !renderer) {
      pose = { ...next };
      return;
    }
    const distance = Math.hypot(next.x - pose.x, next.z - pose.z);
    const changingHeight = Math.abs(next.overhead - pose.overhead) > 0.05;
    travel = {
      source: { ...pose },
      target: next,
      start: performance.now(),
      duration: changingHeight ? Math.min(2100, 1650 + distance * 18) : Math.min(840, 390 + distance * 27),
      controls: changingHeight ? flightControls(pose, next) : null,
      lift: changingHeight ? 0 : Math.min(0.38, distance * 0.09)
    };
  }

  function flightControls(source, target) {
    const descending = source.overhead > target.overhead;
    const [upper, lower] = descending ? [source, target] : [target, source];
    const depth = upper.z - lower.z;
    const drop = upper.y - lower.y;
    const cruise = {
      x: upper.x + (lower.x - upper.x) * 0.40,
      y: upper.y - drop * 0.10,
      z: upper.z - depth * 0.42
    };
    const approach = {
      x: lower.x,
      y: lower.y + drop * 0.32,
      z: lower.z + Math.sign(depth) * Math.min(1.5, Math.abs(depth) * 0.22)
    };
    return descending ? [cruise, approach] : [approach, cruise];
  }

  function interpolateCamera(source, target, progress, controls, lift = 0) {
    const result = {};
    for (const key of ['x', 'y', 'z', 'lens', 'overhead', 'pitch', 'zoom', 'natural']) {
      result[key] = source[key] + (target[key] - source[key]) * progress;
    }
    const yawDelta = Math.atan2(Math.sin(target.yaw - source.yaw), Math.cos(target.yaw - source.yaw));
    result.yaw = source.yaw + yawDelta * progress;
    if (controls) {
      // Settle the tighter seated lens after the room's position is established.
      const lensProgress = source.overhead > target.overhead ? Math.max(0, Math.min(1, (progress - 0.28) / 0.72)) : progress;
      const lensEase = lensProgress * lensProgress * (3 - 2 * lensProgress);
      result.natural = source.natural + (target.natural - source.natural) * lensEase;
      const inverse = 1 - progress;
      for (const key of ['x', 'y', 'z']) {
        result[key] = inverse ** 3 * source[key] + 3 * inverse ** 2 * progress * controls[0][key] +
          3 * inverse * progress ** 2 * controls[1][key] + progress ** 3 * target[key];
      }
    } else result.y += Math.sin(Math.PI * progress) * lift;
    return result;
  }

  function resizeStory() {
    previewStory.style.removeProperty('--story-height');
  }

  function changeHall(option, updateLocation = true) {
    if (hall === option) return;
    stopPreviewFlow();
    clearTimeout(pendingSeatClick);
    lastSeatClick = undefined;
    const changingCinema = hall.caseId !== option.caseId;
    const changingProfile = hall.id !== option.id;
    hall = option;
    if (changingCinema) syncCinemaPickers();
    if (changingProfile && updateLocation) {
      const url = new URL(location.href);
      url.searchParams.set('cinema', hall.caseId);
      if (hall.basis === 'ticket') url.searchParams.set('layout', hall.basis);
      else url.searchParams.delete('layout');
      history.replaceState(history.state, '', url);
    }
    session = sessions.get(hall.id);
    if (mode === 'map') session.overview = true;
    if (get('cinema-directory').open) get('cinema-directory').close();
    changeView(session.viewing, false);
    for (const button of chipButtons.values()) button.remove();
    chipButtons.clear();
    buildSeatMap();
    announce();
    render();
    fadeScene();
  }

  function fadeScene() {
    if (!reduceMotion.matches && mode === 'preview' && view === '3d') {
      viewport.getAnimations().forEach(animation => animation.cancel());
      viewport.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
    }
  }

  function syncChips() {
    for (const [id, button] of chipButtons) {
      if (!session.selected.has(id)) {
        button.remove();
        chipButtons.delete(id);
      }
    }
    for (const id of session.selected) {
      let button = chipButtons.get(id);
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'seat-chip';
        button.textContent = id;
        button.addEventListener('click', () => {
          clearTimeout(pendingChipClick);
          const model = hall;
          pendingChipClick = setTimeout(() => {
            if (hall !== model || !session.selected.has(id)) return;
            if (mode === 'map') session.viewing = id;
            else changeView(id);
            render();
          }, clickDelay);
        });
        button.addEventListener('dblclick', event => {
          event.preventDefault();
          clearTimeout(pendingChipClick);
          if (session.selected.has(id)) selectAnalysisSeat(id);
        });
        chips.append(button);
        chipButtons.set(id, button);
      }
      button.disabled = false;
      button.setAttribute('aria-label', t('previewChipCancel', id));
      button.setAttribute('aria-pressed', id === session.viewing);
    }
    emptySelection.hidden = session.selected.size > 0;
    emptySelection.textContent = t('noSeat');
  }

  function detectOverflow() {
    const horizontal = seatScroll.scrollWidth > seatScroll.clientWidth + 1;
    const vertical = seatScroll.scrollHeight > seatScroll.clientHeight + 1;
    const hint = get('scroll-hint');
    hint.hidden = !horizontal && !vertical;
    hint.textContent = t(horizontal && vertical ? 'scrollBoth' : horizontal ? 'scrollSides' : 'scrollRows');
  }

  function renderSources() {
    get('hall-tag').textContent = format(hall.format);
    get('cinema-name').textContent = venue(hall);
    get('source-status').textContent = t(hall.basis === 'ticket' ? 'archiveEstimate' :
      hall.genericModel ? 'publicEstimate' : 'workbookEstimate');
    get('source-layout').hidden = !halls.has(hall.caseId);
    for (const button of basisButtons) button.setAttribute('aria-pressed', hall.basis === button.dataset.basis);
    get('screen-source-note').textContent = screenNote(hall);
    get('seat-source-note').textContent = seatNote(hall);
    const screenLink = get('screen-source');
    screenLink.hidden = !hall.screenSource;
    if (hall.screenSource) screenLink.href = hall.screenSource;
    const seatLink = get('seat-source');
    seatLink.hidden = !hall.seatSource;
    if (hall.seatSource) seatLink.href = hall.seatSource;
    else seatLink.removeAttribute('href');
    const intro = t(hall.genericModel ? 'modelGeneric' : 'modelWorkbook');
    const inputs = [hall.firstRow, hall.screen.bottom, hall.spacing, hall.pitch, hall.eyeHeight,
      hall.clearance, hall.extraClearance, hall.screen.curve];
    get('model-parameters').textContent = intro + ' ' + t('modelValues', ...inputs.map(value => value.toFixed(2)));
  }

  function recenter() {
    turn(yawAim + Math.atan2(Math.sin(basePose.yaw-yawAim), Math.cos(basePose.yaw-yawAim)), basePose.pitch);
  }

  function inspectSeat(seat) {
    if (!session.overview && session.viewing === seat.id) return;
    stopPreviewFlow();
    session.viewing = seat.id;
    session.overview = false;
    moveCamera(true);
    render();
  }

  function moveRow(offset) {
    const current = hall.seatMap.get(session.viewing);
    if (!current || !renderer) return;
    const row = hall.rows[current.row - 1 + offset];
    if (!row) return;
    const nearest = row.reduce((best, seat) =>
      Math.abs(seat.x - current.x) < Math.abs(best.x - current.x) ? seat : best);
    const focused = document.activeElement;
    inspectSeat(nearest);
    if ((focused === rowForward || focused === rowBack) && focused.disabled) canvas.focus({ preventScroll: true });
  }

  function neighborSeat(seat, offset) {
    if (!seat) return;
    const row = hall.rows[seat.row - 1];
    const index = row.indexOf(seat);
    return row[index + offset];
  }

  function moveAcrossRow(offset) {
    const next = neighborSeat(hall.seatMap.get(session.viewing), offset);
    if (!next) return;
    const focused = document.activeElement;
    inspectSeat(next);
    if ((focused === seatLeft || focused === seatRight) && focused.disabled) canvas.focus({ preventScroll: true });
  }

  function updateFullscreen() {
    fullscreen.hidden = !renderer || !document.fullscreenEnabled;
    fullscreen.textContent = t(document.fullscreenElement === perspective ? 'exitFullscreen' : 'fullscreen');
  }

  function stopPreviewFlow() {
    clearTimeout(pendingChipClick);
    clearTimeout(pendingSeatClick);
    lastSeatClick = undefined;
    manualCamera = true;
    clearTimeout(previewTimer);
    previewIntro = false;
    returningToMap = false;
  }

  function rememberPage(hash) {
    if (location.hash === hash) return;
    const url = new URL(location.href);
    url.hash = hash;
    history.pushState(null, '', url);
  }

  function reveal(panel, target, entering = false) {
    navigationUntil = performance.now() + (reduceMotion.matches ? 80 : 1100);
    target.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    if (!entering) return;
    panelEntrance?.cancel();
    if (!reduceMotion.matches) {
      panelEntrance = panel.animate([
        { opacity: 0.62, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 250, easing: 'cubic-bezier(.2,.72,.25,1)' });
    }
  }

  function updateSeatLabel(element, label, visible) {
    if (element.textContent === label) return;
    const hadLabel = Boolean(element.textContent);
    element.textContent = label;
    if (!visible || !hadLabel || reduceMotion.matches) return;
    element.getAnimations().forEach(animation => animation.cancel());
    element.animate([
      { opacity: 0.5, transform: 'translateY(4px)' },
      { opacity: 1, transform: 'none' }
    ], { duration: 175, easing: 'cubic-bezier(.22,.7,.28,1)' });
  }

  function showMap(record = true) {
    inspectFromAnalysis = false;
    const entering = mode !== 'map';
    stopPreviewFlow();
    mode = 'map';
    view = '3d';
    travel = undefined;
    session.overview = true;
    session.side = false;
    moveCamera(false);
    if (record) rememberPage('#seats');
    render();
    reveal(stage, mapTitle, entering);
  }

  function leavePreview() {
    stopPreviewFlow();
    if (mode !== 'preview' || view !== '3d' || !renderer || reduceMotion.matches || pose.overhead > 0.96) {
      showMap();
      return;
    }
    returningToMap = true;
    session.overview = true;
    session.side = false;
    moveCamera(true);
    render();
  }

  function showAnalysis(record = true) {
    const entering = mode !== 'preview' || view !== 'analysis';
    stopPreviewFlow();
    travel = undefined;
    mode = 'preview';
    view = 'analysis';
    if (record) rememberPage('#analysis');
    render();
    reveal(analysisPanel, analysisTitle, entering);
  }

  function enterPreview(atSeat = false, record = true, overview = '') {
    inspectFromAnalysis = false;
    const entering = mode !== 'preview' || view !== '3d';
    stopPreviewFlow();
    session.viewing ??= Array.from(session.selected).at(-1);
    mode = 'preview';
    view = '3d';
    previewIntro = !atSeat && !overview && Boolean(session.viewing) && Boolean(renderer) && !reduceMotion.matches;
    manualCamera = true;
    session.overview = Boolean(overview) || !session.viewing || previewIntro;
    session.side = overview === '#tiers';
    if (record) rememberPage('#preview');
    moveCamera(false);
    render();
    reveal(stage, renderer ? canvas : previewTitle, false);
  }

  function drawExitRoute() {
    if (!session.confirmation) return;
    const { hall: model, seats } = session.confirmation;
    const seat = model.seatMap.get(exitSeat.value);
    const route = ExitGuide.route(model, seat);
    if (!route) {
      exitMap.dataset.progress = '0';
      get('exit-summary').textContent = t('noExitRoute');
      get('exit-steps').replaceChildren();
      get('exit-replay').disabled = true;
      ExitGuide.draw(exitMap, model, seats, seat, null);
      return;
    }
    get('exit-replay').disabled = false;
    const key = model.id + ':' + seat.id;
    if (exitRouteKey !== key) { exitRouteKey = key; exitAnimationStart = performance.now(); exitProgress = 0; }
    const elapsed = Math.max(0, performance.now() - exitAnimationStart);
    const cycleDuration = 4000;
    exitProgress = reduceMotion.matches ? 1 : Math.min(1, (elapsed % cycleDuration) / 3200);
    exitMap.dataset.cycle = String(Math.floor(elapsed / cycleDuration));
    const { exit, distance } = route;
    get('exit-cinema').textContent = venue(model);
    get('exit-summary').textContent = t('exitSummary', exit.id, t('exit' + exit.id), distance.toFixed(1));
    const steps = [
      t('exitFirst', seatLabel(seat)),
      t(exit.x < 0 ? 'exitLeft' : 'exitRight'),
      t(exit.towardScreen ? 'exitFront' : 'exitRear', exit.id)
    ];
    get('exit-steps').replaceChildren(...steps.map(step => {
      const item = document.createElement('li');
      item.textContent = step;
      return item;
    }));
    const lineProgress = reduceMotion.matches ? 1 : Math.min(1, elapsed / 3200);
    ExitGuide.draw(exitMap, model, seats, seat, route, exitProgress, lineProgress);
    exitMap.dataset.lineProgress = String(lineProgress);
    exitMap.dataset.progress = String(exitProgress);
    if (mode === 'exit' && !reduceMotion.matches) scheduleDraw();
  }

  function showExitGuide(record = true) {
    if (!session.confirmation) return;
    const entering = mode !== 'exit';
    stopPreviewFlow();
    exitRouteKey = '';
    travel = undefined;
    const { seats, origin } = session.confirmation;
    exitSeat.replaceChildren(...seats.map(seat => new Option(seatLabel(seat), seat.id)));
    exitSeat.value = origin;
    mode = 'exit';
    if (record) rememberPage('#exit');
    render();
    drawExitRoute();
    reveal(exitPanel, get('exit-title'), entering);
  }

  function render() {
    const previewing = mode === 'preview';
    const showingRoute = mode === 'exit';
    const focusedPreview = previewing && view === '3d';
    const analyzing = previewing && view === 'analysis';
    if (mode === 'map' || focusedPreview) stage.dataset.mode = mode === 'map' ? 'map' : 'preview';
    mapPanel.inert = stage.dataset.mode !== 'map';
    mapPanel.setAttribute('aria-hidden', String(mapPanel.inert));
    perspective.inert = stage.dataset.mode === 'map';
    dock.dataset.context = focusedPreview ? 'preview' : showingRoute ? 'route' : analyzing ? 'analysis' : 'map';
    previewControls.hidden = !focusedPreview || !renderer || document.fullscreenElement;
    if (!focusedPreview) previewControls.open = false;
    dockExpand.textContent = t(dockExpand.getAttribute('aria-expanded') === 'true' ? 'dockLess' : 'dockMore');
    const seat = hall.seatMap.get(session.viewing);
    const analysisRow = get('analysis-row-picker'), analysisNumber = get('analysis-number-picker');
    analysisRow.replaceChildren(...hall.rows.map(row => new Option(String(row[0].row), String(row[0].row))));
    analysisRow.value = String(seat?.row ?? 1);
    analysisNumber.replaceChildren(...hall.rows[(seat?.row ?? 1)-1].map(item => new Option(String(item.number), item.id)));
    analysisNumber.value = seat?.id ?? hall.rows[0][0].id;
    const comparing = get('compare-seat');
    const comparisonIds = [...new Set([session.viewing, ...session.selected].filter(Boolean))];
    comparing.replaceChildren(...comparisonIds.map(id => new Option(seatLabel(hall.seatMap.get(id)), id)));
    comparing.value = session.viewing ?? '';
    comparing.hidden = !focusedPreview || comparisonIds.length < 2;
    get('dock-current-seat').hidden = !focusedPreview || !seat;
    get('dock-current-seat').textContent = seat ? t('currentPreview', seatLabel(seat)) : '';
    get('dock-select-seat').hidden = !focusedPreview || !seat || session.overview || session.selected.has(session.viewing);
    get('dock-select-seat').textContent = t('selectSeat');
    get('dock-select-seat').disabled = !session.selected.has(session.viewing) && session.selected.size >= seatLimit;
    get('cancel-current-seat').hidden = showingRoute || !seat || !session.selected.has(session.viewing);
    get('cancel-current-seat').disabled = !seat || !session.selected.has(session.viewing);
    get('cancel-current-seat').title = seat ? t('cancelSeat', seatLabel(seat)) : t('cancelCurrentSeat');
    get('cancel-current-seat').setAttribute('aria-label', get('cancel-current-seat').title);
    workspace.classList.remove('map-only', 'focused-preview', 'show-elevations');
    workspace.classList.toggle('wide-map', hall.columns > 12);
    workspace.hidden = false;
    get('seat-selection').hidden = false;
    exitPanel.hidden = !session.confirmation;
    if (session.confirmation) {
      const { seats, origin } = session.confirmation;
      exitSeat.replaceChildren(...seats.map(seat => new Option(seatLabel(seat), seat.id)));
      exitSeat.value = origin;
    }
    mapPanel.hidden = false;
    preview.hidden = false;
    perspective.hidden = false;
    get('analysis-view').hidden = false;
    const currentView = mode === 'map' ? 0 : focusedPreview ? 1 : analyzing ? 2 : -1;
    for (const [index, entry] of viewEntries.entries()) {
      if (index === currentView) entry.setAttribute('aria-current', 'page');
      else entry.removeAttribute('aria-current');
    }
    viewNavigation.toggleAttribute('data-active-view', currentView !== -1);
    if (currentView !== -1) viewNavigation.style.setProperty('--active-view', currentView);
    previewTitle.textContent = t('previewTitle');
    analysisSeatPicker.hidden = false;
    pairedView.textContent = t('analyzeSeat');
    pairedView.disabled = !seat;
    get('analysis-preview').disabled = !seat;
    get('analysis-select-seat').disabled = !seat || session.selected.has(session.viewing);
    get('analysis-select-seat').textContent = t(session.selected.has(session.viewing) ? 'alreadySelected' : 'selectSeat');
    get('map-analysis-hint').hidden = true;
    for (const picker of [regionPicker, cityPicker, cinemaPicker]) picker.disabled = picker.options.length === 1;
    for (const button of basisButtons) button.disabled = false;
    for (const [id, button] of seatButtons) {
      button.setAttribute('aria-pressed', session.selected.has(id));
      if (id === session.viewing) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
      button.classList.toggle('selected', session.selected.has(id));
      button.classList.toggle('viewing', previewing && id === session.viewing);
    }
    for (const button of get('analysis-seat-map').querySelectorAll('button')) {
      button.classList.toggle('selected', session.selected.has(button.dataset.seat));
      button.classList.toggle('viewing', session.viewing === button.dataset.seat);
      button.setAttribute('aria-pressed', String(session.selected.has(button.dataset.seat)));
      if (session.viewing === button.dataset.seat) button.setAttribute('aria-current', 'true'); else button.removeAttribute('aria-current');
    }
    get('map').setAttribute('aria-label', t('seatMapLabel', isEnglish() ? venue(hall) : hall.label));
    get('map-meta').textContent = t(hall.basis === 'workbook' ? 'mapModelCount' : 'mapSeatCount', hall.rows.length, hall.seatMap.size);
    get('screen-mark-label').textContent = t('screenWidth', hall.screen.width.toFixed(2));
    get('preview-meta').textContent = `${hall.screen.width.toFixed(2)} × ${hall.screen.height.toFixed(2)} m`;
    renderSources();
    syncChips();
    get('seat-count').textContent = `${session.selected.size} / ${seatLimit}`;
    clear.disabled = !session.selected.size;
    bookSeats.disabled = !session.selected.size;
    previewSelection.disabled = returningToMap;
    previewSelection.textContent = t('navPreview');
    viewport.classList.toggle('empty', !seat && !session.overview);
    viewport.classList.toggle('overview', session.overview);
    canvas.tabIndex = renderer ? 0 : -1;
    rowNavigation.hidden = !seat || !renderer;
    rowForward.disabled = !seat || seat.row === 1;
    rowBack.disabled = !seat || seat.row === hall.rows.length;
    seatLeft.disabled = !neighborSeat(seat, -1);
    seatRight.disabled = !neighborSeat(seat, 1);
    lightingMode.hidden = !renderer;
    updateLightingButton();
    get('natural-view').setAttribute('aria-pressed', String(naturalView));
    get('wide-view').setAttribute('aria-pressed', String(!naturalView));
    updateFullscreen();
    get('view-empty').hidden = Boolean(seat) || session.overview || !renderer;
    get('view-drag').hidden = !renderer || (!seat && !session.overview);
    get('view-drag').textContent = t(session.overview ? 'overviewTip' : 'seatTip');
    const seatBadge = get('view-seat');
    seatBadge.hidden = !renderer || (!seat && !session.overview);
    const badgeLabel = session.overview ? t(session.side ? 'sideView' : 'overview') :
      seat ? t('viewBadge', seat.row, seat.number) : '';
    updateSeatLabel(seatBadge, badgeLabel, focusedPreview && !seatBadge.hidden);
    sideCamera.hidden = !session.overview || !renderer;
    sideCamera.textContent = t(session.side ? 'backToOverview' : 'showSideView');
    cameraToggle.hidden = !renderer;
    cameraToggle.disabled = session.overview && !seat;
    cameraToggle.textContent = session.overview ? t(seat ? 'enterSeat' : 'enterAfterSelection', seat?.id) : t('overview');
    worldSeat.textContent = seat?.id ?? '';
    if (!seat || !renderer) worldSeat.hidden = true;
    updateSeatLabel(get('analysis-seat'), seat ? seatLabel(seat) : t('noSeat'), analyzing);
    get('profile-rise').textContent = seat ? t('rowElevation', seat.row, seat.floor.toFixed(2)) : t('elevationReference');
    const rises = hall.treads.map(tread => tread.height);
    const lastRise = rises.at(-1).toFixed(2);
    const highestStep = Math.max(...rises.slice(1).map((rise, i) => rise - rises[i]));
    riseMargin.value = String(hall.extraClearance);
    get('rise-range').textContent = t('riseRange', lastRise, highestStep.toFixed(3));
    get('last-row-height').textContent = t('lastElevation', lastRise);
    get('chart-note').textContent = t(acoustics.checked ? 'acousticsNote' : 'chartNote');
    get('view-metrics').hidden = !seat;
    get('analysis-metrics').hidden = !seat;
    if (seat) {
      const { eye, distance, angle, span, centerElevation, subtitleElevation } = Auditorium.sightline(hall, seat);
      distanceValue.textContent = `${distance.toFixed(1)} m`;
      angleValue.textContent = angleText(Math.abs(angle));
      viewEyeValue.textContent = `+${eye.toFixed(2)} m`;
      floorValue.textContent = `+${seat.floor.toFixed(2)} m`;
      eyeValue.textContent = `+${eye.toFixed(2)} m`;
      reportAngle(sideValue, Math.abs(angle), Math.abs(angle) < 0.05 ? '' : t(angle > 0 ? 'rightward' : 'leftward'));
      reportAngle(spanValue, span);
      reportAngle(centerValue, centerElevation);
      reportAngle(subtitleValue, subtitleElevation);
    }
    detectOverflow();
    scheduleDraw();
  }

  function scheduleDraw() {
    const centered = yawAim === basePose.yaw && pitchAim === basePose.pitch;
    reset.disabled = !session.viewing || session.overview || !renderer || centered;
    levelView.disabled = !session.viewing || session.overview || !renderer || pitchAim === 0;
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = undefined;
    const seat = hall.seatMap.get(session.viewing);
    AnalysisView.plan(plan, hall, session.selected, seat, acoustics.checked);
    AnalysisView.profile(profile, hall, seat, seat && Auditorium.sightline(hall, seat));
    if (session.confirmation && mode === 'exit') drawExitRoute();
    if (!renderer || !sceneVisible) return;
    const elapsed = Math.min(64, now - (lastDraw ?? now - 16));
    lastDraw = now;
    if (travel) {
      const progress = Math.max(0, Math.min(1, (now - travel.start) / travel.duration));
      const eased = progress ** 3 * (10 + progress * (-15 + 6 * progress));
      const { source, target, controls, lift } = travel;
      pose = interpolateCamera(source, target, eased, controls, lift);
      const yawDelta = Math.atan2(Math.sin(yawAim - source.yaw), Math.cos(yawAim - source.yaw));
      pose.yaw = progress === 1 ? yawAim : source.yaw + yawDelta * eased;
      pose.pitch = source.pitch + (pitchAim - source.pitch) * eased;
      pose.zoom = source.zoom + (zoomAim - source.zoom) * eased;
      if (progress === 1) travel = undefined;
    }
    const aiming = !reduceMotion.matches && Math.max(Math.abs(pose.yaw - yawAim),
      Math.abs(pose.pitch - pitchAim), Math.abs(pose.zoom - zoomAim)) > 0.001;
    if (!travel && (manualCamera || reduceMotion.matches)) {
      const blend = aiming ? 1 - Math.exp(-elapsed / 65) : 1;
      pose.yaw += (yawAim - pose.yaw) * blend;
      pose.pitch += (pitchAim - pose.pitch) * blend;
      pose.zoom += (zoomAim - pose.zoom) * blend;
    }
    const targetLighting = Number(screening);
    const dimming = !reduceMotion.matches && Math.abs(lighting - targetLighting) > 0.004;
    lighting = dimming ? lighting + (targetLighting - lighting) * (1 - Math.exp(-elapsed / 70)) : targetLighting;
    const moving = Boolean(travel || aiming || drag?.moved) && !reduceMotion.matches;
    const marker = renderer.draw(hall, pose, moving, hall.seatMap.get(session.viewing), lighting, screenBounce, session.selected, hoveredSeat?.id);
    if (previewIntro) {
      previewIntro = false;
      previewTimer = setTimeout(() => {
        session.overview = false;
        moveCamera(true);
        render();
      }, 240);
    }
    worldSeat.hidden = !marker;
    if (marker) {
      worldSeat.style.transform = `translate3d(${marker.x}px, ${marker.y - 8}px, 0) translate(-50%, -100%)`;
      worldSeat.style.opacity = Math.min(1, (pose.overhead - 0.08) / 0.35);
    }
    if (returningToMap && !travel) {
      showMap();
      return;
    }
    if (travel || aiming || dimming) scheduleDraw();
  }

  function turn(yaw, pitch = pitchAim) {
    hoveredSeat = undefined;
    canvas.style.cursor = 'grab';
    yawAim = yaw;
    pitchAim = Math.max(-0.85, Math.min(1.30, pitch));
    scheduleDraw();
  }

  seatingEntry.addEventListener('click', leavePreview);
  dockExpand.addEventListener('click', () => {
    const expanded = dockExpand.getAttribute('aria-expanded') !== 'true';
    dockExpand.setAttribute('aria-expanded', expanded);
    dock.classList.toggle('expanded', expanded);
    render();
  });
  previewControls.addEventListener('toggle', () => {
    if (previewControls.open) manualCamera = true;
  });
  previewEntry.addEventListener('click', () => {
    if (mode === 'preview' && view === '3d') reveal(preview, renderer ? canvas : previewTitle);
    else enterPreview(mode !== 'map');
  });
  languageSwitch.addEventListener('change', () => {
    CinemaLanguage.select(languageSwitch.value);
    CinemaLanguage.apply();
    syncCinemaPickers();
    localizeSeatMap();
    announce(selectionNotice);
    render();
    if (mode === 'exit') {
      for (const option of exitSeat.options) option.text = seatLabel(session.confirmation.hall.seatMap.get(option.value));
      drawExitRoute();
    }
  });
  analysisEntry.addEventListener('click', () => showAnalysis());
  get('analysis-door').addEventListener('click', () => showAnalysis());
  analysisSeatPicker.addEventListener('click', () => {
    showMap();
    inspectFromAnalysis = true;
    reveal(stage, seatButtons.get(session.viewing) ?? mapTitle);
  });
  pairedView.addEventListener('click', () => showAnalysis());
  get('analysis-preview').addEventListener('click', () => enterPreview(true));
  previewSelection.addEventListener('click', () => {
    enterPreview(mode === 'preview' && view === 'analysis');
  });
  clear.addEventListener('click', () => {
    stopPreviewFlow();
    session.selected.clear();
    changeView(undefined, false);
    announce();
    render();
    if (mode !== 'map') canvas.focus({ preventScroll: true });
    else seatButtons.get(hall.demo[0]).focus({ preventScroll: true });
  });
  get('dock-select-seat').addEventListener('click', () => {
    if (session.viewing) toggleSeat(session.viewing, false);
  });
  get('cancel-current-seat').addEventListener('click', () => {
    clearTimeout(pendingChipClick);
    if (session.viewing && session.selected.has(session.viewing)) selectAnalysisSeat(session.viewing);
  });
  get('compare-seat').addEventListener('change', event => {
    stopPreviewFlow();
    session.overview = false;
    changeView(event.target.value);
    render();
  });
  get('screen-bounce').addEventListener('click', () => {
    screenBounce = !screenBounce;
    get('screen-bounce').setAttribute('aria-pressed', String(screenBounce));
    scheduleDraw();
  });
  bookSeats.addEventListener('click', () => {
    get('booking-hall').textContent = venue(hall);
    get('booking-seats').textContent = Array.from(session.selected, id => seatLabel(hall.seatMap.get(id))).join(' · ');
    booking.returnValue = '';
    booking.showModal();
  });
  booking.addEventListener('close', () => {
    if (booking.returnValue !== 'confirm') return;
    const seats = Array.from(session.selected, id => hall.seatMap.get(id));
    if (!seats.length) return;
    const origin = session.selected.has(session.viewing) ? session.viewing : seats[0].id;
    session.confirmation = { hall, seats, origin };
    showExitGuide();
  });
  get('exit-back').addEventListener('click', () => showMap());
  get('exit-analysis').addEventListener('click', () => {
    changeView(exitSeat.value, false);
    showAnalysis();
  });
  exitSeat.addEventListener('change', () => {
    session.confirmation.origin = exitSeat.value;
    drawExitRoute();
  });
  get('exit-replay').addEventListener('click', () => { exitRouteKey = ''; drawExitRoute(); });
  window.addEventListener('popstate', () => {
    const route = new URL(location.href);
    const { searchParams, hash } = route;
    const option = profileFor(searchParams.get('cinema') ?? 'dg-gt', searchParams.get('layout'));
    if (option) changeHall(option, false);
    if (hash === '#exit' && session.confirmation) showExitGuide(false);
    else if (hash === '#analysis') showAnalysis(false);
    else if (hash === '#preview') enterPreview(true, false);
    else if (hash === '#overview' || hash === '#tiers') enterPreview(true, false, hash);
    else showMap(false);
  });
  new ResizeObserver(drawExitRoute).observe(exitMap);
  reset.addEventListener('click', recenter);
  async function loadScreenImage(source, custom = false) {
    const request = ++imageRequest;
    try {
      const image = new Image();
      image.src = source;
      await image.decode();
      if (request !== imageRequest) return;
      screenImage = image;
      renderer?.setFilmImage(image);
      get('reset-film').disabled = !custom;
      const label = custom ? 'filmImageLoaded' : 'filmImageHint';
      get('film-status').dataset.i18n = label;
      get('film-status').textContent = t(label);
      scheduleDraw();
    } catch {
      if (request !== imageRequest) return;
      get('film-status').dataset.i18n = 'filmImageError';
      get('film-status').textContent = t('filmImageError');
    }
  }
  get('change-film').addEventListener('click', () => get('film-file').click());
  get('reset-film').addEventListener('click', () => loadScreenImage('assets/screen-mountain.jpg'));
  get('film-file').addEventListener('change', async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) {
      get('film-status').dataset.i18n = 'filmImageError';
      get('film-status').textContent = t('filmImageError');
      return;
    }
    const url = URL.createObjectURL(file);
    try { await loadScreenImage(url, true); } finally { URL.revokeObjectURL(url); }
  });
  for (const [id, natural] of [['natural-view', true], ['wide-view', false]]) {
    get(id).addEventListener('click', () => {
      if (naturalView === natural) return;
      stopPreviewFlow();
      naturalView = natural;
      // Changing the lens preserves the current position and look direction.
      basePose = { ...basePose, natural: session.overview ? 0 : Number(naturalView) };
      const target = { ...(travel?.target ?? pose), natural: basePose.natural };
      const remaining = travel ? Math.max(480, travel.duration - (performance.now() - travel.start)) : 480;
      const controls = travel?.controls ? flightControls(pose, target) : null;
      travel = reduceMotion.matches ? undefined : {
        source: { ...pose }, target,
        start: performance.now(), duration: remaining, controls, lift: 0
      };
      if (reduceMotion.matches) pose.natural = basePose.natural;
      render();
    });
  }
  levelView.addEventListener('click', () => turn(yawAim, 0));
  riseMargin.addEventListener('change', () => {
    const option = Auditorium.withExtraClearance(hall, Number(riseMargin.value));
    halls.set(option.id, option);
    changeHall(option);
  });
  for (const [button, offset] of [[rowForward, -1], [rowBack, 1]]) {
    button.addEventListener('click', () => moveRow(offset));
  }
  for (const [button, offset] of [[seatLeft, -1], [seatRight, 1]]) {
    button.addEventListener('click', () => moveAcrossRow(offset));
  }
  function updateLightingButton() {
    lightingMode.setAttribute('aria-checked', String(!screening));
    lightingMode.setAttribute('aria-label', t('hallLights'));
    lightingMode.textContent = t(screening ? 'lightsOff' : 'lightsOn');
    lightingMode.title = t(screening ? 'turnLightsOn' : 'turnLightsOff');
  }
  lightingMode.addEventListener('click', () => {
    screening = !screening;
    updateLightingButton();
    scheduleDraw();
  });
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement === perspective) await document.exitFullscreen();
      else await perspective.requestFullscreen();
    } catch (reason) {
      console.warn(reason);
      fullscreen.hidden = true;
    }
  });
  document.addEventListener('fullscreenchange', updateFullscreen);
  cameraToggle.addEventListener('click', () => {
    stopPreviewFlow();
    session.overview = !session.overview;
    moveCamera(true);
    render();
  });
  sideCamera.addEventListener('click', () => {
    stopPreviewFlow();
    session.side = !session.side;
    moveCamera(true);
    render();
  });
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) {
      panelEntrance?.cancel();
      if (travel) changeView(session.viewing, false);
    }
    resizeStory();
    scheduleDraw();
  });

  acoustics.addEventListener('change', () => {
    for (const label of document.querySelectorAll('.acoustics-key')) label.hidden = !acoustics.checked;
    get('chart-note').textContent = t(acoustics.checked ? 'acousticsNote' : 'chartNote');
    scheduleDraw();
  });

  canvas.addEventListener('pointerdown', event => {
    if (!renderer || !event.isPrimary || event.button !== 0) return;
    canvas.focus({ preventScroll: true });
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: yawAim, pitch: pitchAim, moved: false };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) {
      const hit = renderer?.pickSeat(hall, event.clientX, event.clientY, session.overview ? undefined : session.viewing);
      if (hit?.id !== hoveredSeat?.id) { hoveredSeat = hit; scheduleDraw(); }
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      return;
    }
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) { drag.moved = true; clearTimeout(pendingSeatClick); lastSeatClick = undefined; hoveredSeat = undefined; canvas.style.cursor = 'grabbing'; }
    if (drag.moved && session.viewing && !session.overview) {
      turn(drag.yaw - dx * 0.0048, drag.pitch + dy * 0.0040);
    }
  });
  canvas.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const moved = drag.moved || Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6;
    drag = undefined;
    if (!moved) {
      const hit = renderer?.pickSeat(hall, event.clientX, event.clientY, session.overview ? undefined : session.viewing);
      if (hit) {
        if (lastSeatClick?.id === hit.id && performance.now() - lastSeatClick.time < clickDelay) {
          clearTimeout(pendingSeatClick);
          lastSeatClick = undefined;
          inspectSeat(hit);
        } else {
          if (lastSeatClick && lastSeatClick.id !== hit.id) pendingSeatAction?.();
          clearTimeout(pendingSeatClick);
          const model = hall;
          lastSeatClick = { id: hit.id, time: performance.now() };
          pendingSeatAction = () => {
            lastSeatClick = undefined;
            if (hall === model && !session.selected.has(hit.id)) toggleSeat(hit.id, false);
          };
          pendingSeatClick = setTimeout(pendingSeatAction, clickDelay);
        }
      }
    }
    scheduleDraw();
  });
  canvas.addEventListener('pointerleave', () => { hoveredSeat = undefined; canvas.style.cursor = 'grab'; scheduleDraw(); });
  canvas.addEventListener('pointercancel', () => { drag = undefined; clearTimeout(pendingSeatClick); lastSeatClick = undefined; });
  canvas.addEventListener('lostpointercapture', () => {
    drag = undefined;
    scheduleDraw();
  });
  canvas.addEventListener('wheel', event => {
    if (!session.overview || !renderer || event.ctrlKey || event.metaKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? canvas.clientHeight : 1;
    const delta = event.deltaY * unit;
    session.zoom = Math.max(0.72, Math.min(2.30, session.zoom * Math.exp(-delta * 0.0015)));
    zoomAim = session.zoom;
    scheduleDraw();
  }, { passive: false });
  perspective.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.fullscreenElement) {
      leavePreview();
      event.preventDefault();
      return;
    }
    if (!session.viewing || !renderer || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!event.shiftKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      moveRow(event.key === 'ArrowUp' ? -1 : 1);
      event.preventDefault();
      return;
    }
    if (event.shiftKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      moveAcrossRow(event.key === 'ArrowLeft' ? -1 : 1);
      event.preventDefault();
      return;
    }
    if (session.overview) return;
    switch (event.key) {
      case 'ArrowLeft': turn(yawAim - 0.12); break;
      case 'ArrowRight': turn(yawAim + 0.12); break;
      case 'ArrowUp': turn(yawAim, pitchAim + 0.10); break;
      case 'ArrowDown': turn(yawAim, pitchAim - 0.10); break;
      case 'Home': recenter(); break;
      default: return;
    }
    event.preventDefault();
  });

  function initializeView() {
    try {
      renderer = Auditorium.create(canvas);
      if (screenImage) renderer.setFilmImage(screenImage);
      error.hidden = true;
    } catch (reason) {
      error.hidden = false;
      console.warn(reason);
    }
    render();
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    renderer = undefined;
    error.hidden = false;
    if (returningToMap) {
      showMap();
      return;
    }
    render();
  });
  canvas.addEventListener('webglcontextrestored', initializeView);
  const resize = new ResizeObserver(() => {
    resizeStory();
    detectOverflow();
    scheduleDraw();
  });
  for (const element of [preview, viewport, plan, profile, seatScroll, grid]) resize.observe(element);
  const chapters = [stage, analysisPanel, exitPanel];
  let scrollFrame;
  function followScroll() {
    scrollFrame = undefined;
    if (performance.now() < navigationUntil || document.fullscreenElement) return;
    const active = chapters.findLast(panel => !panel.hidden && panel.getBoundingClientRect().top < innerHeight * 0.48) ?? stage;
    const nextMode = active === stage && stage.dataset.mode === 'map' ? 'map' : active === exitPanel ? 'exit' : 'preview';
    const nextView = active === analysisPanel ? 'analysis' : '3d';
    if (mode === nextMode && view === nextView) return;
    mode = nextMode;
    view = nextView;
    const hash = active === stage ? (nextMode === 'map' ? '#seats' : '#preview') : active === analysisPanel ? '#analysis' : '#exit';
    const url = new URL(location.href);
    url.hash = hash;
    history.replaceState(history.state, '', url);
    render();
  }
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(followScroll);
  }, { passive: true });
  const chapterObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('chapter-visible', entry.isIntersecting);
      if (entry.target !== stage) continue;
      sceneVisible = entry.isIntersecting;
      if (sceneVisible) scheduleDraw();
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  for (const chapter of chapters) chapterObserver.observe(chapter);
  const mobileLayout = matchMedia('(max-width: 600px)');
  function mountMobileDock() {
    get('analysis-map-disclosure').open = !mobileLayout.matches;
    if (mobileLayout.matches) get('mobile-dock-host').append(dock);
    else workspace.after(dock);
  }
  mobileLayout.addEventListener('change', mountMobileDock);
  mountMobileDock();
  buildSeatMap();
  announce();
  initializeView();
  loadScreenImage('assets/screen-mountain.jpg');
  if (location.hash === '#analysis') reveal(analysisPanel, analysisTitle);
  else if (['#preview', '#overview', '#tiers'].includes(location.hash)) reveal(preview, previewTitle);
})();
