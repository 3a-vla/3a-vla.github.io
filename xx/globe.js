(() => {
  'use strict';
  const source = 'https://raw.githubusercontent.com/3a-vla/3a-vla.github.io/refs/heads/codex/visitor-data/visitors.json';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const status = document.getElementById('data-status');
  const rotationButton = document.getElementById('rotation');
  const selection = document.getElementById('selection');
  let paused = reducedMotion.matches;
  let dragging = false;
  let longitude = -105;
  let latitude = -20;
  let selected = null;
  let previousFrame = null;
  const number = new Intl.NumberFormat();
  function setPaused(value) {
    paused = value;
    rotationButton.textContent = paused ? 'Resume rotation' : 'Pause rotation';
    rotationButton.setAttribute('aria-pressed', String(paused));
  }
  setPaused(paused);
  rotationButton.addEventListener('click', () => setPaused(!paused));
  reducedMotion.addEventListener('change', event => { if (event.matches) setPaused(true); });
  async function getJSON(url, timeout = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally { clearTimeout(timer); }
  }
  function validate(data) {
    if (!data || data.counter !== 'NEb2' || !Number.isFinite(Date.parse(data.updated_at)) || !Array.isArray(data.countries)) throw new Error('Invalid visitor data');
    const codes = new Set();
    for (const country of data.countries) {
      if (!/^[A-Z]{2}$/.test(country.code) || codes.has(country.code) || typeof country.name !== 'string' || !Number.isSafeInteger(country.visits) || country.visits < 0) throw new Error('Invalid country count');
      codes.add(country.code);
    }
    return data;
  }
  async function getCounts() {
    try { return { data: validate(await getJSON(source)), fallback: false }; }
    catch { return { data: validate(await getJSON('visitors.json')), fallback: true }; }
  }
  async function start() {
    if (!window.d3) throw new Error('Globe library unavailable');
    const svg = d3.select('#globe');
    const projection = d3.geoOrthographic().scale(133).translate([160, 160]).clipAngle(90).precision(.5);
    const path = d3.geoPath(projection);
    const defs = svg.append('defs');
    const ocean = defs.append('radialGradient').attr('id', 'ocean').attr('cx', '35%').attr('cy', '28%').attr('r', '75%');
    ocean.append('stop').attr('offset', '0%').attr('stop-color', '#faf9fd');
    ocean.append('stop').attr('offset', '70%').attr('stop-color', '#eeebf5');
    ocean.append('stop').attr('offset', '100%').attr('stop-color', '#d6d0e3');
    const shade = defs.append('radialGradient').attr('id', 'shade').attr('cx', '36%').attr('cy', '30%').attr('r', '72%');
    shade.append('stop').attr('offset', '55%').attr('stop-color', '#332348').attr('stop-opacity', '0');
    shade.append('stop').attr('offset', '100%').attr('stop-color', '#332348').attr('stop-opacity', '.19');
    svg.append('ellipse').attr('cx', 160).attr('cy', 302).attr('rx', 68).attr('ry', 5).attr('fill', '#d8d2e4').attr('opacity', '.3');
    const sphere = svg.append('path').datum({ type: 'Sphere' }).attr('fill', 'url(#ocean)').attr('stroke', '#d7d1e3').attr('stroke-width', '.8');
    const grid = svg.append('path').datum(d3.geoGraticule10()).attr('fill', 'none').attr('stroke', '#cfc8dc').attr('stroke-width', '.4').attr('opacity', '.6');
    const land = svg.append('g');
    const shadow = svg.append('path').datum({ type: 'Sphere' }).attr('fill', 'url(#shade)').attr('pointer-events', 'none');
    const dots = svg.append('g');
    const [world, locations] = await Promise.all([getJSON('world.json'), getJSON('locations.json')]);
    const lands = land.selectAll('path').data(world.features).join('path').attr('fill', '#c2bacf').attr('stroke', '#eeeaf5').attr('stroke-width', '.35');
    let points = [];
    function draw() {
      projection.rotate([longitude, latitude]);
      sphere.attr('d', path); grid.attr('d', path); lands.attr('d', path); shadow.attr('d', path);
      const center = projection.invert([160, 160]);
      dots.selectAll('g').attr('display', row => d3.geoDistance(row.position, center) > Math.PI / 2 ? 'none' : null)
        .attr('transform', row => `translate(${projection(row.position)})`)
        .select('circle').attr('fill', row => row.code === selected ? '#59328a' : '#8e6ab8');
    }
    function focusCountry(row) {
      selected = row.code;
      const position = locations[row.code];
      if (position) { longitude = -position[0]; latitude = -position[1]; setPaused(true); }
      selection.textContent = `${row.name} · ${number.format(row.visits)} ${row.visits === 1 ? 'visit' : 'visits'}`;
      for (const tr of document.querySelectorAll('#country-rows tr')) tr.classList.toggle('is-selected', tr.dataset.code === selected);
      draw();
    }
    let pointer;
    const canvas = document.getElementById('globe');
    canvas.addEventListener('pointerdown', event => {
      if (event.target.closest('.country-marker') || (event.pointerType === 'mouse' && event.button !== 0)) return;
      dragging = true; pointer = [event.clientX, event.clientY]; canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (!dragging) return;
      longitude += (event.clientX - pointer[0]) * .45;
      latitude = Math.max(-75, Math.min(75, latitude - (event.clientY - pointer[1]) * .45));
      pointer = [event.clientX, event.clientY]; draw();
    });
    function endDrag() { dragging = false; pointer = null; }
    canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag); canvas.addEventListener('lostpointercapture', endDrag);
    document.getElementById('reset').addEventListener('click', () => { longitude = -105; latitude = -20; selected = null; selection.textContent = 'Select a marker or country for its visit count.'; document.querySelectorAll('.is-selected').forEach(row => row.classList.remove('is-selected')); setPaused(reducedMotion.matches); draw(); });
    function animate(time) {
      const elapsed = previousFrame === null ? 0 : Math.min(time - previousFrame, 100);
      if (!paused && !dragging && !document.hidden) { longitude += elapsed * .004; draw(); }
      previousFrame = time;
      requestAnimationFrame(animate);
    }
    draw(); requestAnimationFrame(animate);
    const { data, fallback } = await getCounts();
    const rows = [...data.countries].sort((a, b) => b.visits - a.visits || a.name.localeCompare(b.name));
    document.getElementById('total').textContent = number.format(rows.reduce((sum, row) => sum + row.visits, 0));
    document.getElementById('country-count').textContent = number.format(rows.length);
    const age = Date.now() - Date.parse(data.updated_at);
    const updated = new Date(data.updated_at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
    status.textContent = `${fallback ? 'Saved snapshot' : 'Updated'} · ${updated}${age > 3 * 3600000 ? ' · Refresh delayed' : ''}`;
    status.classList.toggle('is-stale', age > 3 * 3600000);
    const tbody = document.getElementById('country-rows');
    for (const row of rows) {
      const tr = document.createElement('tr'); tr.dataset.code = row.code;
      const country = document.createElement('td'); const button = document.createElement('button');
      button.type = 'button'; button.textContent = row.name; button.addEventListener('click', () => focusCountry(row)); country.append(button);
      const count = document.createElement('td'); count.textContent = number.format(row.visits); tr.append(country, count); tbody.append(tr);
    }
    points = rows.filter(row => locations[row.code]).map(row => ({ ...row, position: locations[row.code] }));
    const markers = dots.selectAll('g').data(points).join('g').attr('class', 'country-marker').attr('role', 'button').attr('tabindex', '0').attr('aria-label', row => `${row.name}: ${number.format(row.visits)} visits`).on('click', (_, row) => focusCountry(row)).on('keydown', (event, row) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); focusCountry(row); } });
    markers.append('circle').attr('r', row => Math.min(8, 3.5 + Math.log10(row.visits + 1))).attr('stroke', '#fff').attr('stroke-width', '1.5');
    markers.append('title').text(row => `${row.name}: ${number.format(row.visits)} visits`);
    document.getElementById('empty').hidden = rows.length > 0;
    selection.textContent = rows.length ? 'Select a marker or country for its visit count.' : 'New visits will appear here.';
    draw();
  }
  start().catch(() => {
    status.textContent = 'Statistics could not load. Open the source counts below.';
    selection.textContent = 'Visitor data is currently unavailable.';
  });
})();
