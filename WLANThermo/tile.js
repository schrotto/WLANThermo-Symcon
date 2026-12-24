'use strict';
(() => {
  const $ = id => document.getElementById(id);
  let state = {}, selected = 0, pending = null, pendingAction = '', timeout = null;
  const deviceLight = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
  let themeSignature = '';
  const hexColor = value => /^#[0-9a-f]{6}$/i.test(value || '') ? value.toLowerCase() : null;
  const rgb = color => [1,3,5].map(offset => parseInt(color.slice(offset,offset+2),16));
  const hex = color => '#' + color.map(value => Math.round(value).toString(16).padStart(2,'0')).join('');
  const mix = (a,b,amount) => a.map((value,index) => value * (1-amount) + b[index] * amount);
  const luminance = color => color.map(value => { value /= 255; return value <= .04045 ? value/12.92 : ((value+.055)/1.055)**2.4; }).reduce((sum,value,index) => sum + value * [.2126,.7152,.0722][index],0);
  const contrast = (a,b) => (Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
  function readable(color, backgrounds, text, ratio = 4.6) {
    for (let step=0; step<=20; step++) {
      const candidate = mix(color,text,step/20);
      if (backgrounds.every(background => contrast(candidate,background) >= ratio)) return candidate;
    }
    return text;
  }
  function hostBackground() {
    if (!window.getComputedStyle) return null;
    const raw = window.getComputedStyle(document.documentElement).getPropertyValue('--card-color').trim();
    if (!raw || /^(?:inherit|initial|unset|revert(?:-layer)?|currentcolor)$/i.test(raw)) return null;
    if (hexColor(raw)) return raw.toLowerCase();
    // Der Browser löst zulässige CSS-Farben auf. Keine CSS-Anweisungen übernehmen.
    const probe = $('theme-color-probe');
    probe.style.color = ''; probe.style.color = raw;
    if (!probe.style.color) return null;
    const match = window.getComputedStyle(probe).color.match(/^rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/);
    if (!match || (match[4] !== undefined && Number(match[4]) !== 1)) return null;
    const values = match.slice(1,4).map(Number);
    return values.every(value => value >= 0 && value <= 255) ? hex(values) : null;
  }
  function applyTheme() {
    const cfg = state.config || {}, theme = ['symcon','auto','light','dark','custom'].includes(cfg.theme) ? cfg.theme : 'auto';
    const automatic = deviceLight?.matches ? '#f2f4f2' : '#101519';
    const background = theme === 'symcon' ? hostBackground() || automatic : theme === 'custom' ? hexColor(cfg.background) || '#101519' : theme === 'light' ? '#f2f4f2' : theme === 'dark' ? '#101519' : automatic;
    const accent = hexColor(cfg.accent) || '#f48941', signature = [theme,background,accent].join(':');
    if (signature === themeSignature) return;
    themeSignature = signature;
    const bg = rgb(background), dark = rgb('#000000'), light = rgb('#ffffff');
    const text = contrast(dark,bg) >= contrast(light,bg) ? dark : light;
    const shade = amount => {
      const candidate = mix(bg,text,amount);
      return contrast(text,candidate) >= 4.6 ? candidate : mix(bg,text === dark ? light : dark,amount);
    };
    const surface = shade(.035), raised = shade(.075), backgrounds = [bg,surface,raised];
    const palette = {'--bg':bg,'--text':text,'--surface':surface,'--raised':raised,'--border':mix(bg,text,.23),
      '--muted':readable(mix(text,bg,.32),backgrounds,text), '--ok':readable(rgb('#269d70'),backgrounds,text),
      '--danger':readable(rgb('#d96132'),backgrounds,text), '--target-alert':readable(rgb('#e13838'),backgrounds,text),
      '--accent-ink':readable(rgb(accent),backgrounds,text)};
    const root = document.documentElement;
    root.dataset.theme = theme;
    for (const [name,color] of Object.entries(palette)) root.style.setProperty(name,hex(color));
    root.style.setProperty('--accent',accent);
    root.style.setProperty('color-scheme',text === dark ? 'light' : 'dark');
  }
  if (deviceLight?.addEventListener) deviceLight.addEventListener('change',applyTheme);
  else if (deviceLight?.addListener) deviceLight.addListener(applyTheme);
  if (window.MutationObserver) {
    const themeObserver = new window.MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['style','class']});
    if (document.head) themeObserver.observe(document.head,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['style','media','href']});
  }
  const narrowLayout = window.matchMedia ? window.matchMedia('(max-width: 940px)') : null;
  const touchInput = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  function arrangeDeviceInfo() {
    const host = narrowLayout?.matches ? $('mobile-device-info') : $('header-status');
    for (const id of ['details', 'header-device-line']) {
      if (narrowLayout?.matches) host.append($(id));
      else host.insertBefore($(id), $('wired-selector'));
    }
    if (narrowLayout?.matches) host.insertBefore($('connection-actions'), $('header-device-line'));
    else $('header-brand-column').append($('connection-actions'));
  }
  if (narrowLayout?.addEventListener) narrowLayout.addEventListener('change', arrangeDeviceInfo);
  arrangeDeviceInfo();
  const probes = new Map(), pitmasters = new Map(), wiredButtons = new Map();
  const fmt = value => typeof value === 'number' && Number.isFinite(value) ? new Intl.NumberFormat('de-DE', {maximumFractionDigits:1}).format(value) : '—';
  const node = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el; };
  let noticeTimer = null, noticeGeneration = 0, wiredMenuMode = false, wiredMenuOpen = false;
  const announce = (message, error = false) => {
    if (noticeTimer !== null) clearTimeout(noticeTimer);
    const generation = ++noticeGeneration;
    $('notice').textContent = message; $('notice').className = error ? 'error' : ''; $('notice').hidden = !message;
    if (message) noticeTimer = setTimeout(() => { if (generation === noticeGeneration) { $('notice').hidden = true; $('notice').textContent = ''; noticeTimer = null; } }, error ? 8000 : 4000);
  };
  const soundCycles = new Map();
  let soundReady = false, soundChecking = false, soundGeneration = 0;
  let soundLoadedKey = null, soundRestored = false, soundBlocked = false;
  const soundStorageKey = () => Number.isSafeInteger(state.instanceID) && state.instanceID > 0 ? 'WLANThermo:targetSound:' + state.instanceID : '';
  function soundHint(text) { $('target-sound-hint').textContent = text; $('target-sound-hint').hidden = !text; }
  function rememberSound(enabled) {
    try {
      const key = soundStorageKey();
      if (!key || !window.localStorage) throw new Error('Storage unavailable');
      window.localStorage.setItem(key, enabled ? '1' : '0'); return true;
    } catch (error) {
      soundHint('Die Ton-Einstellung konnte auf diesem Gerät nicht dauerhaft gespeichert werden. Sie gilt nur für diese geöffnete Ansicht. Browserspeicher prüfen.'); return false;
    }
  }
  function updateSoundControls() {
    const enabled = state.config?.targetSoundEnabled === true && state.enabled !== false && state.active !== false;
    const button = $('target-sound-toggle'); button.hidden = !enabled;
    if (!enabled) {
      if (soundReady || soundChecking) { ++soundGeneration; $('target-audio').pause?.(); }
      soundReady = false; soundChecking = false; soundRestored = false; soundBlocked = false; soundLoadedKey = null; soundHint('');
    } else if (soundLoadedKey !== soundStorageKey()) {
      ++soundGeneration; $('target-audio').pause?.(); soundChecking = false; soundReady = false; soundRestored = false; soundBlocked = false;
      soundLoadedKey = soundStorageKey(); soundHint('');
      try { soundReady = Boolean(soundLoadedKey && window.localStorage?.getItem(soundLoadedKey) === '1'); } catch (error) { soundReady = false; }
      soundRestored = soundReady;
      // Nur verfügbare Auskunft nutzen; keine Browserfreigabe vortäuschen oder umgehen.
      if (soundReady && typeof window.navigator?.getAutoplayPolicy === 'function') {
        try {
          const policy = window.navigator.getAutoplayPolicy($('target-audio'));
          if (policy === 'disallowed' || policy === 'allowed-muted') {
            soundReady = false; soundBlocked = true;
            soundHint('Ton-Einstellung gespeichert, aber der Browser blockiert die automatische Wiedergabe. „Ton freigeben“ antippen oder Autoplay für die Symcon-Seite erlauben.');
          }
        } catch (error) { /* Ohne verlässliche Auskunft entscheidet der nächste Wiedergabeversuch. */ }
      }
    }
    button.disabled = soundChecking || typeof $('target-audio').play !== 'function';
    button.textContent = soundChecking ? 'Ton wird aktiviert …' : soundReady ? (soundRestored ? 'Ton gespeichert' : 'Ton an') : soundBlocked ? 'Ton freigeben' : 'Ton aktivieren';
    button.setAttribute('aria-pressed', String(soundReady));
    button.setAttribute('title', soundReady ? (soundRestored ? 'Gespeicherte Toneinstellung aktiv; Browserfreigabe wird bei Wiedergabe geprüft. Zum Ausschalten klicken.' : 'Hinweiston auf diesem Gerät ausschalten und Einstellung speichern') : 'Ton auf diesem Gerät aktivieren, testen und dauerhaft merken');
  }
  function playTargetSound(test = false) {
    const player = $('target-audio'), generation = ++soundGeneration;
    if (test) soundChecking = true;
    const failed = () => {
      if (generation !== soundGeneration) return;
      soundReady = false; soundChecking = false; soundBlocked = true; soundRestored = false;
      soundHint('Ton konnte nicht abgespielt werden. „Ton freigeben“ antippen; automatische Audiowiedergabe und Lautstärke im Browser/IPSView prüfen. Eine gespeicherte Auswahl bleibt erhalten.');
      updateSoundControls();
    };
    try {
      player.volume = Math.max(0, Math.min(1, (state.config?.targetSoundVolume ?? 60) / 100));
      player.pause?.(); player.currentTime = 0;
      const attempt = player.play();
      Promise.resolve(attempt).then(() => {
        if (generation !== soundGeneration) return;
        soundChecking = false; soundRestored = false; soundBlocked = false; soundHint('');
        if (test) {
          soundReady = true;
          const saved = rememberSound(true);
          announce(saved ? 'Hinweiston ist aktiviert und für dieses Gerät gespeichert.' : 'Hinweiston ist für diese geöffnete Ansicht aktiviert.');
        }
        updateSoundControls();
      }).catch(failed);
    } catch (error) { failed(); }
    updateSoundControls();
  }
  function monitorTargetSound(channels) {
    updateSoundControls();
    if (state.config?.targetSoundEnabled !== true || state.enabled === false || state.active === false) { soundCycles.clear(); return; }
    const observed = channels.filter(ch => typeof ch.soundKey === 'string' && ch.soundKey !== '');
    for (const [number] of soundCycles) if (!observed.some(ch => ch.number === number)) soundCycles.delete(number);
    const now = Number(state.lastUpdate), reached = [];
    if (!Number.isFinite(now) || now <= 0) return;
    for (const ch of observed) {
      let cycle = soundCycles.get(ch.number);
      if (!cycle || cycle.key !== ch.soundKey || now - cycle.lastSeen > Math.max(90, (state.config?.pollSeconds || 10) * 3)) {
        // Bereits erreichte Ziele beim Öffnen, Quell-/Zielwechsel oder nach Datenlücke nicht nachträglich abspielen.
        soundCycles.set(ch.number, {key:ch.soundKey, fired:ch.targetReached === true, lastSeen:now, coolSince:null}); continue;
      }
      if (now <= cycle.lastSeen) continue;
      cycle.lastSeen = now;
      if (ch.soundReset === true) {
        if (cycle.coolSince === null) cycle.coolSince = now;
        if (now - cycle.coolSince >= 300) cycle.fired = false;
      } else cycle.coolSince = null;
      if (ch.targetReached === true && !cycle.fired) {
        cycle.fired = true;
        if (soundReady) reached.push((ch.displayName || ch.probeName || ch.name) + ' · ' + fmt(ch.temperature) + ' ' + state.unit);
      }
    }
    if (reached.length) { announce('Kerntemperatur erreicht: ' + reached.join(', ')); playTargetSound(); }
  }
  const fraction = ch => state.config?.forecast !== false && Number.isFinite(ch.forecast?.progress) ? ch.forecast.progress : ch.valid && Number.isFinite(ch.max) && ch.max > 0 ? Math.max(0, Math.min(1, ch.temperature / ch.max)) : 0;
  const aboveMaximum = ch => ch.valid && Number.isFinite(ch.max) && ch.temperature > ch.max;
  const forecastIsRunning = ch => ch.valid && ch.forecast?.status === 'estimated' && ch.temperature < ch.max;
  const describe = ch => !ch.valid ? 'Kein aktueller Messwert' : !Number.isFinite(ch.max) ? 'Keine Obergrenze verfügbar' : ch.temperature > ch.max ? 'Obergrenze überschritten' : ch.temperature === ch.max ? 'Obergrenze erreicht' : 'Noch ' + fmt(ch.max - ch.temperature) + ' ' + state.unit + ' bis zur Obergrenze';
  const forecastText = forecast => {
    if (!forecast) return 'Temperaturverlauf wird gesammelt …';
    if (forecast.status === 'estimated' && Number.isFinite(forecast.seconds)) {
      if (forecast.seconds < 60) return 'Noch weniger als 1 Min.';
      const minutes = Math.max(1, Math.round(forecast.seconds / 60));
      const duration = minutes >= 60 ? Math.floor(minutes / 60) + ' Std. ' + (minutes % 60) + ' Min.' : minutes + ' Min.';
      return 'Noch ca. ' + duration;
    }
    return ({reached:'Obergrenze erreicht', learning:'Temperaturverlauf wird gesammelt …', stalled:'Temperaturplateau – keine Restzeitschätzung', cooling:'Temperatur fällt – keine Restzeitschätzung', unstable:'Schwankender Verlauf – keine verlässliche Restzeit', distant:'Ziel zu weit entfernt – noch keine verlässliche Restzeit', stale:'Messverlauf nicht aktuell', no_target:'Keine Obergrenze verfügbar', disabled:''})[forecast.status] || 'Noch keine verlässliche Restzeit';
  };
  function forecastElements(number) {
    const el = node('details', 'forecast'); el.setAttribute('aria-label', 'Restzeitschätzung und Temperaturverlauf');
    const summary = node('summary', 'forecast-summary'), title = node('span', 'forecast-title'), eta = node('span', 'forecast-eta'), chevron = node('span', 'forecast-chevron', '⌄');
    chevron.setAttribute('aria-hidden', 'true'); summary.append(title, eta, chevron);
    const content = node('div', 'forecast-content'), detail = node('p', 'forecast-detail');
    const svgNode = tag => document.createElementNS('http://www.w3.org/2000/svg', tag);
    const chart = svgNode('svg'); chart.setAttribute('viewBox', '0 0 320 104'); chart.setAttribute('role', 'img'); chart.classList.add('forecast-chart');
    const target = svgNode('line'), actual = svgNode('polyline'), predicted = svgNode('line');
    target.setAttribute('class', 'forecast-target'); actual.setAttribute('class', 'forecast-actual'); predicted.setAttribute('class', 'forecast-predicted');
    chart.append(target, actual, predicted);
    const legend = node('div', 'forecast-legend', 'Messverlauf · Trend gestrichelt · Obergrenze punktiert');
    const times = node('div', 'forecast-times'), startTime = node('span'), endTime = node('span'); times.append(startTime, endTime);
    const reset = node('button', 'forecast-reset', 'Verlauf neu starten'); reset.type = 'button'; reset.setAttribute('aria-label', 'Temperaturverlauf für Kanal ' + number + ' neu starten');
    reset.addEventListener('click', () => send('forecastReset', {number}));
    content.append(detail, chart, legend, times, reset); el.append(summary, content);
    return {el, summary, title, eta, content, detail, chart, target, actual, predicted, legend, times, startTime, endTime, reset};
  }
  function renderForecast(ui, ch, cfg) {
    const forecast = ch.forecast, enabled = cfg.forecast !== false;
    ui.el.hidden = !enabled;
    if (!enabled) return;
    const compact = {learning:'Restzeit wird ermittelt',stalled:'Temperaturplateau',cooling:'Temperatur fällt',unstable:'Schätzung unsicher',distant:'Restzeit noch offen',stale:'Kein aktueller Trend',no_target:'Kein Zielwert',reached:'Obergrenze erreicht'};
    ui.title.textContent = forecast?.status === 'estimated' ? forecastText(forecast).replace('Noch ca. ', 'ca. ').replace('Noch weniger als ', '< ') : compact[forecast?.status] || 'Restzeit wird ermittelt';
    ui.summary.setAttribute('aria-label', forecastText(forecast) + '. Verlauf und Details ein- oder ausklappen.');
    const estimated = forecast?.status === 'estimated' && Number.isFinite(forecast.eta);
    ui.eta.textContent = estimated ? 'gegen ' + new Date(forecast.eta * 1000).toLocaleTimeString('de-DE', {hour:'2-digit',minute:'2-digit'}) : 'Details';
    const details = [forecastText(forecast)];
    if (estimated) details.push('Ziel voraussichtlich gegen ' + new Date(forecast.eta * 1000).toLocaleTimeString('de-DE', {hour:'2-digit', minute:'2-digit'}) + ' · Trend-Schätzung');
    if (Number.isFinite(forecast?.rate)) details.push((forecast.rate > 0 ? '+' : '') + new Intl.NumberFormat('de-DE', {maximumFractionDigits:2}).format(forecast.rate) + ' ' + state.unit + '/min');
    if (!forecast || forecast.status === 'learning') details.push('Mindestens 3 Minuten und 6 gültige Messpunkte erforderlich.');
    ui.detail.textContent = details.join(' · ');
    ui.reset.hidden = !cfg.controls; ui.reset.disabled = Boolean(pending) || !state.online;
    const points = (forecast?.points || []).filter(p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]));
    const visible = cfg.forecastChart !== false && points.length >= 2 && Number.isFinite(ch.max);
    ui.chart.hidden = ui.legend.hidden = ui.times.hidden = !visible;
    ui.chart.style.display = visible ? 'block' : 'none';
    ui.chart.setAttribute('aria-hidden', String(!visible));
    if (!visible) return;
    const first = points[0], last = points[points.length - 1];
    const horizon = estimated ? Math.min(forecast.seconds, Math.max(300, last[0] - first[0])) : 0;
    const end = last[0] + horizon;
    const nextValue = estimated ? Math.min(ch.max, last[1] + forecast.rate * horizon / 60) : last[1];
    const values = points.map(p => p[1]).concat([ch.max, nextValue]);
    const bottom = Math.min(...values), top = Math.max(...values), pad = Math.max(0.5, (top - bottom) * 0.12);
    const x = time => 8 + 304 * (time - first[0]) / Math.max(1, end - first[0]);
    const y = value => 96 - 88 * (value - bottom + pad) / Math.max(1, top - bottom + 2 * pad);
    ui.actual.setAttribute('points', points.map(p => x(p[0]).toFixed(2) + ',' + y(p[1]).toFixed(2)).join(' '));
    for (const [key, val] of Object.entries({x1:8,x2:312,y1:y(ch.max),y2:y(ch.max)})) ui.target.setAttribute(key, val);
    ui.predicted.hidden = !estimated;
    ui.predicted.setAttribute('visibility', estimated ? 'visible' : 'hidden');
    if (estimated) for (const [key, val] of Object.entries({x1:x(last[0]),y1:y(last[1]),x2:x(end),y2:y(nextValue)})) ui.predicted.setAttribute(key, val);
    ui.chart.setAttribute('aria-label', 'Gemessener Temperaturverlauf bis ' + fmt(ch.temperature) + ' ' + state.unit + ', Obergrenze ' + fmt(ch.max) + ' ' + state.unit + (estimated ? ', gestrichelte Trendfortschreibung' : ''));
    const clock = time => new Date(time * 1000).toLocaleTimeString('de-DE', {hour:'2-digit',minute:'2-digit'});
    ui.startTime.textContent = clock(first[0]); ui.endTime.textContent = clock(end) + (estimated ? ' · Trend' : '');
  }
  function send(action, values = {}) {
    if (pending) return;
    if (typeof window.requestAction !== 'function') { announce('Bedienung ist nur in der verbundenen Symcon-Visualisierung verfügbar.', true); return; }
    const requestId = 'wlt_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    pending = requestId;
    pendingAction = action;
    announce(action === 'refresh' ? 'Messwerte werden abgerufen …' : action === 'visibility' ? 'Fühleranzeige wird gespeichert …' : 'Änderung wird am Gerät geprüft …');
    render();
    timeout = setTimeout(() => { pending = null; pendingAction = ''; announce('Keine Bestätigung erhalten. Vor erneutem Bedienen bitte aktualisieren.', true); render(); }, state.config?.actionTimeout || 35000);
    try { window.requestAction('TileAction', JSON.stringify({requestId, action, ...values})); }
    catch (error) { clearTimeout(timeout); pending = null; pendingAction = ''; announce('Anfrage konnte nicht gesendet werden.', true); render(); }
  }
  function validNumber(input) {
    const value = String(input.value).trim(), number = Number(value);
    const valid = value !== '' && Number.isInteger(number) && number >= Number(input.min) && number <= Number(input.max);
    if (!valid) announce('Bitte eine ganze Zahl zwischen ' + input.min + ' und ' + input.max + ' eingeben.', true);
    return valid;
  }
  function field(label, type, min, max) {
    const wrapper = node('label', 'field'); wrapper.append(node('span', '', label));
    const input = node('input'); input.type = type; input.step = '1'; input.min = String(min); input.max = String(max); input.required = true;
    wrapper.append(input);
    if (touchInput && type === 'number') {
      input.readOnly = true; input.inputMode = 'none';
      const keypad = node('div', 'touch-keypad'); keypad.hidden = true;
      let replace = true;
      const toggle = () => { if (!input.disabled) { keypad.hidden = !keypad.hidden; replace = true; } };
      input.addEventListener('click', toggle);
      input.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } if (event.key === 'Escape') keypad.hidden = true; });
      for (const key of ['1','2','3','4','5','6','7','8','9','±','0','⌫','−1','Fertig','+1']) {
        const button = node('button', '', key); button.type = 'button';
        button.setAttribute('aria-label', key === '⌫' ? 'Letzte Ziffer löschen' : key === '±' ? 'Vorzeichen wechseln' : key);
        button.addEventListener('click', event => {
          event.preventDefault(); if (input.disabled) return;
          if (key === 'Fertig') { keypad.hidden = true; return; }
          let value = String(input.value);
          if (key === '⌫') value = value.slice(0,-1);
          else if (key === '±') value = value.startsWith('-') ? value.slice(1) : '-' + value;
          else if (key === '−1' || key === '+1') value = String(Math.min(Number(input.max), Math.max(Number(input.min), (Number(value) || 0) + (key === '+1' ? 1 : -1))));
          else value = (replace ? '' : value) + key;
          input.value = value; replace = false;
          input.dispatchEvent(new Event('input', {bubbles:true}));
        }); keypad.append(button);
      }
      wrapper.append(keypad);
    }
    return {wrapper, input};
  }
  function probe(ch) {
    const el = node('article', 'probe'); el.tabIndex = 0; el.setAttribute('aria-label', 'Kanal ' + ch.number);
    const head = node('div', 'probe-head'), names = node('div'), name = node('h3');
    names.append(name); head.append(names, node('span', 'probe-status'));
    const value = node('div', 'probe-value'), label = node('div', 'probe-label'), rail = node('div', 'rail'), bar = node('span'), limits = node('div', 'rail-labels'), high = node('span');
    rail.append(bar); limits.append(high);
    const details = node('details', 'probe-limit'), summary = node('summary', 'limit-summary'), caption = node('span', 'limit-caption', 'Obergrenze'), chevron = node('span', 'limit-chevron', '⌄'), form = node('form', 'limits-form');
    chevron.setAttribute('aria-hidden', 'true'); summary.append(caption, high, chevron); limits.hidden = true;
    const max = field('Obergrenze', 'number', -30, 999), submit = node('button', '', 'Obergrenze übernehmen'); submit.type = 'submit';
    form.append(max.wrapper, submit); details.append(summary, form);
    const forecast = forecastElements(ch.number);
    const presetBox = node('div', 'core-presets'), presetSummary = node('label', 'preset-summary'), presetValue = node('strong', 'preset-value', 'Wählen …'), presetName = node('span', 'preset-name'), presetChevron = node('span', 'preset-chevron', '⌄');
    presetChevron.setAttribute('aria-hidden', 'true'); presetSummary.append(node('span', 'preset-caption', 'Vorgaben'), presetValue, presetName, presetChevron);
    const presetEditor = node('div', 'preset-editor'), presetSelect = node('select'), presetApply = node('button', '', 'Übernehmen');
    presetSelect.className = 'preset-direct-select'; presetSummary.append(presetSelect); presetApply.type = 'button'; presetEditor.append(presetApply); presetBox.append(presetSummary, presetEditor);
    presetSelect.setAttribute('aria-label', 'Kerntemperatur-Vorlage für Kanal ' + ch.number);
    const touchPresetToggle = node('button', 'touch-preset-toggle'); touchPresetToggle.type = 'button';
    touchPresetToggle.hidden = !touchInput; touchPresetToggle.setAttribute('aria-label', 'Vorgaben auswählen'); touchPresetToggle.setAttribute('aria-expanded', 'false');
    const touchPresetList = node('div', 'touch-preset-list'); touchPresetList.hidden = true;
    if (touchInput) { presetSelect.hidden = true; presetSummary.append(touchPresetToggle); presetBox.append(touchPresetList); }
    touchPresetToggle.addEventListener('click', event => { event.preventDefault(); if (!touchPresetToggle.disabled) { touchPresetList.hidden = !touchPresetList.hidden; touchPresetToggle.setAttribute('aria-expanded', String(!touchPresetList.hidden)); } });
    const presetKey = item => JSON.stringify([item.name, item.temperature]);
    const selectedPreset = () => (state.config?.corePresets || []).find(item => presetKey(item) === presetSelect.value);
    presetSelect.addEventListener('change', () => { const ui = probes.get(ch.number); if (ui) ui.presetDirty = true; render(); });
    presetApply.addEventListener('click', () => {
      const item = selectedPreset();
      if (item && !presetApply.disabled && state.canWrite && state.config?.controls) send('channel', {number:ch.number, max:item.temperature, preset:item});
    });
    el.append(head, value, label, rail, limits, forecast.el, details, presetBox);
    summary.addEventListener('click', event => { if (pending || !state.canWrite || !state.config?.controls) event.preventDefault(); });
    const choose = () => { if (state.config?.hero && !state.config?.primary) { selected = ch.number; render(); } };
    head.addEventListener('click', choose); value.addEventListener('click', choose);
    el.addEventListener('keydown', event => { if (event.target === el && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); choose(); } });
    form.addEventListener('submit', event => { event.preventDefault(); if (validNumber(max.input) && form.reportValidity()) send('channel', {number:ch.number, max:Number(max.input.value)}); });
    return {el, name, value, label, bar, rail, high, details, forecast, max:max.input, submit, presetBox, presetSelect, presetApply, presetKey, selectedPreset, presetSignature:null, presetValue, presetName, presetEditor, touchPresetToggle, touchPresetList, presetDirty:false};
  }
  function pitmaster(pm) {
    const el = node('article', 'pitmaster'), heading = node('div', 'pm-heading'), title = node('h3', '', 'Pitmaster ' + pm.id), meta = node('span', 'pm-meta'); heading.append(title, meta);
    const form = node('form', 'pm-fields'), label = node('label', 'field'); label.append(node('span', '', 'Betriebsart'));
    const mode = node('select'); for (const [value, caption] of [['off','Aus'],['auto','Automatisch'],['manual','Manuell']]) { const option = node('option', '', caption); option.value = value; mode.append(option); }
    label.append(mode);
    const target = field('Solltemperatur', 'number', 0, 999), output = field('Stellwert in %', 'number', 0, 100), submit = node('button', 'submit', 'Am Gerät übernehmen'); submit.type = 'submit';
    form.append(label, target.wrapper, output.wrapper, submit); el.append(heading, form);
    const sync = () => { target.wrapper.hidden = mode.value !== 'auto'; output.wrapper.hidden = mode.value !== 'manual'; target.input.disabled = mode.disabled || mode.value !== 'auto'; output.input.disabled = mode.disabled || mode.value !== 'manual'; };
    mode.addEventListener('change', () => { form.dataset.dirty = 'true'; sync(); });
    form.addEventListener('input', () => { form.dataset.dirty = 'true'; });
    form.addEventListener('submit', event => { event.preventDefault(); if (!form.reportValidity() || (mode.value === 'auto' && !validNumber(target.input)) || (mode.value === 'manual' && !validNumber(output.input))) return; const values = {id:pm.id, mode:mode.value}; if (mode.value === 'auto') values.target = Number(target.input.value); if (mode.value === 'manual') values.output = Number(output.input.value); send('pitmaster', values); });
    return {el, meta, form, mode, target:target.input, targetLabel:target.wrapper.firstChild, output:output.input, submit, sync};
  }
  function render() {
    const cfg = state.config || {}, active = state.enabled !== false, editable = active && state.canWrite && !pending;
    const preservingVisibility = Boolean(pending && pendingAction === 'visibility');
    applyTheme();
    document.body.classList.toggle('compact', Boolean(cfg.compact)); document.body.classList.toggle('no-icons', cfg.icons === false); document.body.classList.toggle('no-details', cfg.details === false); document.body.classList.toggle('no-animation', cfg.animations === false); document.body.classList.toggle('disabled', !active); document.body.classList.toggle('busy', Boolean(pending));
    $('refresh').disabled = !active || !state.canRefresh || Boolean(pending);
    $('connection').textContent = !active ? 'Kachel deaktiviert' : !state.active ? 'Deaktiviert' : state.online ? 'Verbunden' : state.status >= 200 ? 'Fehler' : 'Standby';
    $('connection').classList.toggle('online', Boolean(active && state.online));
    const channels = active && state.online ? (state.channels || []).filter(ch => ch.valid === true && Number.isFinite(ch.temperature) && ch.temperature !== 999) : [];
    const wired = active && state.online ? state.wiredChannels || [] : [];
    monitorTargetSound(channels);
    for (const [number, ui] of wiredButtons) if (!wired.some(ch => ch.number === number)) { ui.button.remove(); wiredButtons.delete(number); }
    for (const ch of wired) {
      let ui = wiredButtons.get(ch.number);
      if (!ui) {
        const button = node('button', 'wired-toggle'), name = node('span', 'wired-name'); button.type = 'button';
        const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); icon.setAttribute('viewBox','0 0 24 24'); icon.setAttribute('aria-hidden','true'); icon.setAttribute('class','wired-toggle-icon icon');
        const eye = document.createElementNS('http://www.w3.org/2000/svg', 'path'); eye.setAttribute('d','M2 12s3-6 10-6 10 6 10 6-3 6-10 6S2 12 2 12Z');
        const pupil = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); pupil.setAttribute('cx','12'); pupil.setAttribute('cy','12'); pupil.setAttribute('r','2.5');
        const strike = document.createElementNS('http://www.w3.org/2000/svg', 'path'); strike.setAttribute('d','M3 3l18 18'); icon.append(eye,pupil,strike);
        button.append(icon,name);
        button.addEventListener('click', () => { const current = (state.wiredChannels || []).find(item => item.number === ch.number); if (current && !button.disabled) send('visibility',{number:ch.number,visible:!current.visible}); });
        ui = {button,name,strike}; wiredButtons.set(ch.number,ui); $('wired-toolbar').append(button);
      }
      ui.name.textContent = ch.name;
      ui.button.setAttribute('aria-pressed',String(ch.visible));
      ui.button.setAttribute('aria-label','Kanal ' + ch.number + ' · ' + ch.name + (ch.visible ? ' ausblenden' : ' einblenden'));
      ui.button.setAttribute('title',ch.name + (ch.visible ? ' ausblenden' : ' einblenden'));
      ui.button.classList.toggle('is-hidden',!ch.visible); ui.strike.setAttribute('visibility',ch.visible ? 'hidden' : 'visible'); ui.button.disabled = Boolean(pending);
    }
    $('wired-selector').hidden = wired.length === 0;
    const useWiredMenu = wired.length >= 5;
    if (useWiredMenu !== wiredMenuMode || !useWiredMenu) wiredMenuOpen = false;
    wiredMenuMode = useWiredMenu;
    $('wired-selector').classList.toggle('is-menu', useWiredMenu);
    $('wired-selector').classList.toggle('is-open', useWiredMenu && wiredMenuOpen);
    $('wired-selector').classList.toggle('is-multi-row', !useWiredMenu && wired.length >= 3);
    $('wired-selector-toggle').hidden = !useWiredMenu;
    $('wired-selector-toggle').setAttribute('aria-expanded', String(useWiredMenu && wiredMenuOpen));
    $('wired-toolbar').hidden = wired.length === 0 || (useWiredMenu && !wiredMenuOpen);

    const headerChannel = channels.find(ch => ch.number === cfg.headerChannel);
    const showHeader = cfg.headerEnabled === true && Boolean(headerChannel);
    $('tile-title').textContent = cfg.title || 'Grillstation';
    const titleVisible = cfg.titleVisible !== false;
    $('brand').hidden = !titleVisible;
    document.body.classList.toggle('no-title',!titleVisible);
    const images = titleVisible ? cfg.brandImages || ['',''] : ['',''], stacked = cfg.brandLayout === 'stacked';
    const showImage = (id, source) => { const image = $(id); image.hidden = !source; if (source) { if (image.src !== source) image.src = source; } else image.removeAttribute('src'); };
    showImage('brand-image-1', images[0]); showImage('brand-image-2-stack', stacked ? images[1] : ''); showImage('brand-image-2-after', stacked ? '' : images[1]);
    $('brand-images').hidden = !images[0] && !(stacked && images[1]);
    $('brand-default').hidden = Boolean(images[0] || images[1]);
    const leading = $('brand-images'), trailing = $('brand-image-2-after');
    if (showHeader) {
      if (leading.parentElement !== $('header-image-left')) $('header-image-left').append(leading);
      if (trailing.parentElement !== $('header-image-right')) $('header-image-right').append(trailing);
    } else {
      if (leading.parentElement !== $('brand')) $('brand').insertBefore(leading, $('brand-title'));
      if (trailing.parentElement !== $('brand')) $('brand').append(trailing);
    }
    $('header-temperature').classList.toggle('has-header-images', Boolean(images[0] || images[1]));


    $('grill').setAttribute('aria-label', 'WLANThermo · ' + (cfg.title || 'Grillstation'));
    $('header-temperature').hidden = !showHeader;
    document.body.classList.toggle('has-header-temperature', showHeader);
    $('header-temperature-name').textContent = cfg.headerName || 'Grilltemperatur';
    $('header-temperature').setAttribute('aria-label', cfg.headerName || 'Grilltemperatur');
    $('header-temperature-value').textContent = fmt(headerChannel?.temperature);
    $('header-temperature-unit').textContent = state.unit || '°C';
    if (!channels.some(ch => ch.number === selected)) selected = cfg.primary > 0 ? (channels.some(ch => ch.number === cfg.primary) ? cfg.primary : 0) : channels[0]?.number || 0;
    const main = channels.find(ch => ch.number === (cfg.primary > 0 ? cfg.primary : selected));
    $('hero').hidden = !cfg.hero || !main;
    $('hero').classList.toggle('target-alert', Boolean(main?.targetAlert));
    $('hero').classList.toggle('target-blink', Boolean(main?.targetAlert && cfg.alertBlink));
    document.body.classList.toggle('has-hero', !$('hero').hidden);
    $('empty-state').hidden = !active || channels.length > 0 || wired.length > 0;
    $('empty-state').textContent = state.online ? 'Keine gültigen Fühlerwerte verfügbar. Nicht angeschlossene Fühler werden automatisch ausgeblendet.' : 'Keine aktuellen Fühlerwerte – Gerät nicht erreichbar oder noch kein erfolgreicher Abruf.';
    $('hero-channel').textContent = main ? 'KANAL ' + main.number + (main.wireless ? ' · BLUETOOTH' : ' · FÜHLER') : 'TEMPERATUR';
    $('hero-name').textContent = main?.displayName || (main?.sensorRole ? main.probeName + ' · ' + (main.sensorRole === 'core' ? 'Kerntemperatur' : 'Garraumtemperatur') : main?.name || (state.online ? 'Keine Fühler ausgewählt' : 'Noch keine Messwerte'));
    $('hero-temperature').textContent = fmt(main?.valid ? main.temperature : null); $('hero-unit').textContent = state.unit || '°C';
    const mainAmbient = main?.sensorRole === 'ambient';
    $('hero-state').textContent = !active ? 'Kachel in der Instanz deaktiviert.' : mainAmbient ? 'Garraumtemperatur · Messwert' : main ? describe(main) : 'Auf einen erfolgreichen Datenabruf warten.';
    $('hero-state').classList.toggle('warning', !main?.valid || Boolean(main && !mainAmbient && aboveMaximum(main)));
    $('hero-forecast').hidden = !main || mainAmbient || cfg.forecast === false;
    const mainEstimated = main?.forecast?.status === 'estimated' && Number.isFinite(main.forecast.seconds);
    $('hero-forecast').classList.toggle('estimated', mainEstimated);
    $('hero-forecast-value').textContent = main ? forecastText(main.forecast) : '';
    $('hero-forecast-eta').hidden = !mainEstimated || !Number.isFinite(main?.forecast?.eta);
    $('hero-forecast-eta').textContent = mainEstimated && Number.isFinite(main.forecast.eta) ? 'Obergrenze voraussichtlich gegen ' + new Date(main.forecast.eta * 1000).toLocaleTimeString('de-DE', {hour:'2-digit',minute:'2-digit'}) : '';
    $('hero-range').textContent = main ? 'Obergrenze ' + fmt(main.max) + ' ' + state.unit : '';
    $('hero-range').hidden = mainAmbient;
    $('gauge-range').textContent = main ? fmt(main.max) + ' ' + state.unit : '—';
    $('gauge').hidden = !main || mainAmbient || !Number.isFinite(main.max) || (main.max <= 0 && !Number.isFinite(main.forecast?.progress));
    $('gauge').style.setProperty('--progress', ((main ? fraction(main) : 0) * 360) + 'deg');
    $('gauge').setAttribute('aria-label', main && cfg.forecast !== false && Number.isFinite(main.forecast?.progress) ? 'Temperaturfortschritt seit Start: ' + Math.round(main.forecast.progress * 100) + ' Prozent' : main ? 'Temperatur im Verhältnis zur Obergrenze: ' + describe(main) : 'Keine Obergrenze verfügbar');
    const overview = channels.filter(ch => !showHeader || ch.number !== headerChannel.number);
    const cores = new Map(overview.filter(ch => ch.sensorRole === 'core' && ch.pairKey).map(ch => [ch.pairKey, ch]));
    const ambientSensors = new Map(overview.filter(ch => ch.sensorRole === 'ambient' && ch.pairKey).map(ch => [ch.pairKey, ch]));
    const cards = overview.filter(ch => !(ch.sensorRole === 'ambient' && ch.pairKey && cores.has(ch.pairKey)));
    for (const [number, ui] of probes) if (!cards.some(ch => ch.number === number)) { ui.el.remove(); probes.delete(number); }
    cards.forEach((ch, index) => {
      const ambient = ch.sensorRole === 'core' && ch.pairKey ? ambientSensors.get(ch.pairKey) : null;
      const ambientOnly = ch.sensorRole === 'ambient';
      let ui = probes.get(ch.number); if (!ui) { ui = probe(ch); probes.set(ch.number, ui); $('channels').insertBefore(ui.el, $('channels').children[index] || null); }
      ui.el.tabIndex = cfg.hero && !cfg.primary ? 0 : -1;
      ui.el.className = 'probe' + (ambient ? ' paired-probe' : '') + (cfg.hero && !cfg.primary ? ' choose' : '') + (cfg.hero && (main?.number === ch.number || (ambient && main?.number === ambient.number)) ? ' selected' : '') + (!ch.valid ? ' invalid' : !ambientOnly && aboveMaximum(ch) ? ' warning' : '');
      ui.name.textContent = ch.displayName || ch.probeName || ch.name;
      ui.el.setAttribute('aria-label', (ch.displayName || ch.probeName || ch.name) + ', Kanal ' + ch.number + (ambient ? ' und ' + ambient.number : ''));
      ui.value.classList.toggle('paired-values', Boolean(ambient));
      if (ch.sensorRole) {
        const measurement = (sensor, caption) => {
          const block = node('div', 'measurement'), title = node('span', 'measurement-label', caption), reading = node('div', 'measurement-reading');
          reading.append(document.createTextNode(fmt(sensor.temperature)), node('small', '', state.unit)); block.append(title, reading); return block;
        };
        ui.value.replaceChildren(measurement(ch, ambientOnly ? 'Garraumtemperatur' : 'Kerntemperatur'));
        if (ambient) ui.value.append(measurement(ambient, 'Garraumtemperatur'));
      } else ui.value.replaceChildren(document.createTextNode(fmt(ch.valid ? ch.temperature : null)), node('small', '', state.unit));
      ui.el.classList.toggle('target-alert', Boolean(ch.targetAlert));
      ui.el.classList.toggle('target-blink', Boolean(ch.targetAlert && cfg.alertBlink));
      ui.rail.classList.toggle('is-running', forecastIsRunning(ch));
      ui.label.textContent = describe(ch); ui.bar.style.width = fraction(ch) * 100 + '%'; ui.rail.setAttribute('aria-label', Number.isFinite(ch.forecast?.progress) ? 'Temperaturfortschritt seit Start: ' + Math.round(ch.forecast.progress * 100) + ' Prozent' : 'Temperatur im Verhältnis zur Obergrenze'); ui.rail.hidden = !Number.isFinite(ch.max) || (ch.max <= 0 && !Number.isFinite(ch.forecast?.progress)); ui.high.textContent = fmt(ch.max) + ' ' + state.unit;
      renderForecast(ui.forecast, ch, cfg);
      if (ambientOnly) { ui.label.textContent = 'Garraumtemperatur · Messwert'; ui.rail.hidden = true; ui.high.textContent = ''; ui.forecast.el.hidden = true; }
      ui.details.hidden = ambientOnly || !Number.isFinite(ch.max);
      ui.details.classList.toggle('read-only', !editable);
      ui.details.children[0].setAttribute('aria-disabled', String(!editable));
      ui.details.children[0].setAttribute('aria-label', 'Obergrenze ' + fmt(ch.max) + ' ' + state.unit + (editable ? ', zum Ändern öffnen' : ', schreibgeschützt'));
      ui.details.children[1].hidden = !editable && !preservingVisibility;
      if (!editable && !preservingVisibility) ui.details.open = false;
      // Offene Eingaben werden von eintreffenden Messwerten nicht überschrieben.
      if (!ui.details.open) { ui.max.value = ch.max ?? ''; }
      ui.max.disabled = ui.submit.disabled = !editable;
      const presets = cfg.corePresets || [];
      const presetSignature = JSON.stringify(presets);
      if (ui.presetSignature !== presetSignature) {
        const choice = ui.presetSelect.value;
        const placeholder = node('option', '', 'Vorlage wählen …'); placeholder.value = '';
        ui.presetSelect.replaceChildren(placeholder);
        for (const item of presets) { const option = node('option', '', item.name + ' · ' + fmt(item.temperature) + ' ' + state.unit); option.value = ui.presetKey(item); ui.presetSelect.append(option); }
        ui.presetSelect.value = presets.some(item => ui.presetKey(item) === choice) ? choice : '';
        ui.touchPresetList.replaceChildren();
        if (touchInput) for (const item of presets) {
          const option = node('button', '', item.name + ' · ' + fmt(item.temperature) + ' ' + state.unit); option.type = 'button';
          option.addEventListener('click', () => {
            if (ui.presetSelect.disabled) return;
            ui.presetSelect.value = ui.presetKey(item); ui.presetDirty = true; ui.touchPresetList.hidden = true; ui.touchPresetToggle.setAttribute('aria-expanded', 'false'); render();
          }); ui.touchPresetList.append(option);
        }
        ui.presetSignature = presetSignature;
      }
      if (!ui.presetDirty) { ui.presetSelect.value = ch.selectedPreset && presets.some(item => ui.presetKey(item) === ui.presetKey(ch.selectedPreset)) ? ui.presetKey(ch.selectedPreset) : ''; }
      const displayedPreset = ui.selectedPreset();
      ui.presetValue.textContent = displayedPreset ? fmt(displayedPreset.temperature) + ' ' + state.unit : 'Wählen …';
      ui.presetName.textContent = displayedPreset?.name || ''; ui.presetName.hidden = !displayedPreset;
      ui.presetBox.classList.toggle('has-selection', Boolean(displayedPreset));
      ui.presetBox.classList.toggle('read-only', !editable);
      ui.presetSelect.setAttribute('aria-disabled', String(!editable));
      ui.presetEditor.hidden = (!editable && !preservingVisibility) || !ui.presetDirty || !displayedPreset;
      ui.presetBox.hidden = ambientOnly || cfg.controls === false || presets.length === 0;
      ui.el.classList.toggle('has-presets', !ui.presetBox.hidden);
      ui.presetSelect.disabled = ui.touchPresetToggle.disabled = !editable;
      if (!editable) { ui.touchPresetList.hidden = true; ui.touchPresetToggle.setAttribute('aria-expanded', 'false'); }
      ui.presetApply.disabled = !editable || !ui.selectedPreset();
    });
    $('channels-section').hidden = cards.length === 0 && wired.length === 0;
    $('wired-empty').hidden = cards.length > 0 || wired.length === 0;
    const pms = active ? state.pitmasters || [] : [];
    for (const [id, ui] of pitmasters) if (!pms.some(pm => pm.id === id)) { ui.el.remove(); pitmasters.delete(id); }
    pms.forEach(pm => {
      let ui = pitmasters.get(pm.id); if (!ui) { ui = pitmaster(pm); pitmasters.set(pm.id, ui); $('pitmasters').append(ui.el); }
      ui.meta.textContent = 'Kanal ' + pm.channel + ' · ' + fmt(pm.value) + ' %';
      if (ui.form.dataset.dirty !== 'true') { ui.mode.value = pm.typ; ui.target.value = pm.set; ui.output.value = pm.value; }
      ui.targetLabel.textContent = 'Solltemperatur in ' + state.unit; ui.mode.disabled = !editable; ui.submit.disabled = !editable; ui.submit.hidden = cfg.controls === false; ui.sync();
    });
    $('pitmasters-section').hidden = pms.length === 0;
    $('device').textContent = state.device || 'Mini V3';
    $('telemetry').textContent = [Number.isFinite(state.battery) ? 'Akku ' + fmt(state.battery) + ' %' : '', Number.isFinite(state.rssi) ? 'WLAN ' + fmt(state.rssi) + ' dBm' : ''].filter(Boolean).join(' · ');
    $('updated').textContent = state.lastUpdate ? 'Stand ' + new Date(state.lastUpdate * 1000).toLocaleTimeString('de-DE', {hour:'2-digit', minute:'2-digit', second:'2-digit'}) : 'Noch kein erfolgreicher Abruf';
    $('bluetooth').hidden = typeof state.bluetooth !== 'boolean'; $('bluetooth').textContent = 'Bluetooth ' + (state.bluetooth ? 'an' : 'aus'); $('bluetooth').setAttribute('aria-pressed', String(Boolean(state.bluetooth))); $('bluetooth').disabled = !editable || Boolean(state.bluetoothError);
    $('device-error').textContent = [state.error, state.notificationError, cfg.details ? state.bluetoothError : ''].filter(Boolean).join(' · '); $('device-error').hidden = !$('device-error').textContent;
  }
  window.handleMessage = data => {
    try { if (typeof data === 'string') data = JSON.parse(data); if (!data || typeof data !== 'object' || Array.isArray(data)) return;
      if (data.enabled === false) { state = {...state, enabled:false}; if (data.response?.requestId === pending) announce(data.response.message, !data.response.ok); clearTimeout(timeout); pending = null; pendingAction = ''; render(); return; }
      if (data.version !== 1) return;
      if (data.config && !Object.prototype.hasOwnProperty.call(data.config, 'brandImages')) data.config.brandImages = state.config?.brandImages || ['',''];
      if (data.config?.primary !== state.config?.primary) selected = data.config?.primary || 0;
      state = data;
      if (data.response && data.response.requestId === pending) {
        const preserveEditors = pendingAction === 'visibility'; pendingAction = '';
        clearTimeout(timeout); pending = null; announce(data.response.message, !data.response.ok);
        if (data.response.ok && !preserveEditors) { for (const ui of pitmasters.values()) delete ui.form.dataset.dirty; for (const ui of probes.values()) { ui.details.open = false; ui.presetDirty = false; } }
      }
      render();
    } catch (error) { announce('Kacheldaten konnten nicht verarbeitet werden.', true); }
  };
  $('wired-selector-toggle').addEventListener('click', () => { if (wiredMenuMode) { wiredMenuOpen = !wiredMenuOpen; render(); } });
  $('wired-selector').addEventListener('keydown', event => { if (event.key === 'Escape' && wiredMenuMode && wiredMenuOpen) { wiredMenuOpen = false; render(); $('wired-selector-toggle').focus(); } });
  $('target-sound-toggle').addEventListener('click', () => {
    if (state.config?.targetSoundEnabled !== true || state.enabled === false || state.active === false || soundChecking) return;
    if (soundReady) { soundReady = false; soundRestored = false; soundBlocked = false; ++soundGeneration; $('target-audio').pause?.(); soundHint(''); rememberSound(false); updateSoundControls(); }
    else playTargetSound(true);
  });
  $('refresh').addEventListener('click', () => send('refresh'));
  $('bluetooth').addEventListener('click', () => send('bluetooth', {enabled:!state.bluetooth}));
  try { window.handleMessage(JSON.parse($('initial-state').textContent)); } catch (error) { announce('Initiale Kacheldaten fehlen.', true); }
})();
