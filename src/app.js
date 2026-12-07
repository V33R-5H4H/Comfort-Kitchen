(function() {
  const { AIDS, BUILTIN_VIEWS, RECIPE_META, DEFAULT_SELECTIONS, BUILTIN_PRESETS, OPTION_GROUPS, OPTION_DETAILS, EQUIPMENT_GUIDE, buildBuiltinRecipe, buildCustomRecipe } = window.KITCHEN_DATA;
  const STORAGE_KEY = 'comfort_kitchen_v1_state';
  const CIRCUMFERENCE = 2 * Math.PI * 29;
  let lastDockHtml = null;

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  // ---------------------------------------------------------
  // STATE, URL HASH SYNC & HAPTICS
  // ---------------------------------------------------------
  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { return {}; }
  }

  const state = Object.assign({
    view: 'hub',
    lastRecipeView: 'r1',
    theme: 'light',
    focusMode: false,
    animations: true,
    haptics: true,
    audio: true,
    units: 'both',
    scales: { r1: 1, r2: 1, r3: 1, r4: 1, g1: 1, g2: 1, g3: 1, g4: 1 },
    selections: JSON.parse(JSON.stringify(DEFAULT_SELECTIONS)),
    customPresets: { r1: [], r2: [], r3: [], r4: [], g1: [], g2: [], g3: [], g4: [] },
    customRecipes: [],
    configOpen: false,
    checks: {},
    steps: {},
    timers: {}
  }, loadState());

  ['r1','r2','r3','r4','g1','g2','g3','g4'].forEach(k => {
    if (!state.scales[k]) state.scales[k] = 1;
    state.selections[k] = Object.assign({}, DEFAULT_SELECTIONS[k], state.selections[k] || {});
    if (!state.customPresets[k]) state.customPresets[k] = [];
  });
  if (!Array.isArray(state.customRecipes)) state.customRecipes = [];

  function getAllViews() {
    const customViews = state.customRecipes.map(cr => ({
      id: cr.id, label: cr.title.length > 16 ? cr.title.slice(0, 15) + '…' : cr.title,
      dot: cr.accent || '#7c3aed', accent: cr.accent || '#7c3aed', isCustom: true
    }));
    return [...BUILTIN_VIEWS.slice(0, 9), ...customViews, BUILTIN_VIEWS[9]];
  }

  function getRecipe(vid) {
    if (['r1','r2','r3','r4','g1','g2','g3','g4'].includes(vid)) return buildBuiltinRecipe(vid, state.selections[vid], state.scales[vid]);
    const cr = state.customRecipes.find(x => x.id === vid);
    if (cr) return buildCustomRecipe(cr, state.scales[vid] || 1);
    return null;
  }

  function encodeB64(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeB64(str) {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function applyUrlHash() {
    const h = window.location.hash.replace(/^#/, '');
    if (!h) return;
    const [viewPart, queryPart] = h.split('?');
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      if (params.has('cr')) {
        try {
          const shared = decodeB64(params.get('cr'));
          if (shared && shared.id && shared.title && !state.customRecipes.some(x => x.id === shared.id)) {
            state.customRecipes.push(shared);
          }
        } catch (e) {}
      }
      if (state.selections[viewPart]) {
        params.forEach((val, key) => {
          if (key === 'scale') {
            const sc = parseFloat(val);
            if (Number.isFinite(sc) && sc >= 0.25 && sc <= 10) state.scales[viewPart] = sc;
          } else if (key in state.selections[viewPart]) {
            state.selections[viewPart][key] = val;
          }
        });
      }
    }
    if (getAllViews().some(v => v.id === viewPart)) state.view = viewPart;
  }
  applyUrlHash();

  function syncUrlHash() {
    let hash = '#' + state.view;
    if (state.selections[state.view]) {
      const params = new URLSearchParams();
      if (state.scales[state.view] !== 1) params.set('scale', String(state.scales[state.view]));
      Object.entries(state.selections[state.view]).forEach(([k, v]) => {
        if (v !== DEFAULT_SELECTIONS[state.view][k]) params.set(k, v);
      });
      const qs = params.toString();
      if (qs) hash += '?' + qs;
    } else {
      const cr = state.customRecipes.find(x => x.id === state.view);
      if (cr) {
        try {
          const enc = encodeB64(cr);
          if (enc.length < 2400) hash += '?cr=' + enc;
        } catch (e) {}
      }
    }
    try { history.replaceState(null, '', hash); } catch (e) {}
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    syncUrlHash();
  }

  function vibrate(pattern) {
    if (state.haptics && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (e) {}
    }
  }

  const BASE_TITLE = document.title;
  let wakeLockObj = null, toastTimeout = null, lastUndoSnapshot = null, alertTimerId = null;
  let flashedStepIds = new Set(), cookModeOpen = false, cookStepIndex = 0;
  const dialogReturnFocus = new WeakMap();

  function announce(msg) {
    const el = document.getElementById('sr-announce');
    if (el) { el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 20); }
  }

  function openDialog(el, focusEl) {
    if (!el) return;
    if (!el.classList.contains('open')) dialogReturnFocus.set(el, document.activeElement);
    el.classList.add('open');
    setTimeout(() => {
      const target = focusEl || el.querySelector('input:not([type="hidden"]), button:not([disabled]), select, textarea');
      if (target && target.focus) target.focus();
    }, 20);
  }

  function closeDialog(el) {
    if (!el || !el.classList.contains('open')) return;
    el.classList.remove('open');
    const prev = dialogReturnFocus.get(el);
    if (prev && prev.focus && document.contains(prev)) prev.focus();
  }

  function showToast(msg, withUndo) {
    const el = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    document.getElementById('toast-undo').style.display = withUndo ? 'inline-block' : 'none';
    el.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { el.classList.remove('show'); lastUndoSnapshot = null; }, withUndo ? 5000 : 2600);
  }

  function playChime() {
    if (!state.audio) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        const t0 = ctx.currentTime + i * 0.14;
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(0.16, t0 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(t0); osc.stop(t0 + 0.43);
      });
    } catch (e) {}
  }

  function speakAlert(txt) {
    if (!state.audio || !('speechSynthesis' in window)) return;
    try { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(txt)); } catch (e) {}
  }

  function formatMMSS(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function formatHuman(sec) {
    const m = Math.floor(sec / 60), r = sec % 60;
    return m === 0 ? `${r}s` : (r === 0 ? `${m}m` : `${m}m ${r}s`);
  }

  function formatQty(ing, scale) {
    if (ing.fixed) return ing.fixed;
    const m = ing.metric ? ing.metric(scale) : '', u = ing.us ? ing.us(scale) : '';
    if (state.units === 'metric') return m || u;
    if (state.units === 'us') return u || m;
    return (m && u) ? `${m} / ${u}` : (m || u);
  }

  function handleIngredientSwap(vid, groupKey, newVal, labelText) {
    if (state.selections[vid][groupKey] === newVal) return;
    state.selections[vid][groupKey] = newVal;
    const r = getRecipe(vid);
    const refreshed = [];
    flashedStepIds.clear();
    [...r.prepSteps.map(s => ({ s, p: 'ps' })), ...r.cookSteps.map(s => ({ s, p: 'cs' }))].forEach(({ s, p }) => {
      if (s.deps && s.deps.includes(groupKey)) {
        const sid = `${vid}_${p}_${s.id}`, tid = `${vid}_t_${p}_${s.id}`;
        flashedStepIds.add(sid);
        if (state.steps[sid]) { delete state.steps[sid]; refreshed.push(s.title); }
        Object.keys(state.checks).forEach(ck => { if (ck.startsWith(sid + '_c')) delete state.checks[ck]; });
        if (state.timers[tid]) delete state.timers[tid];
      }
    });
    vibrate(15);
    saveState();
    renderAll();
    const swapMsg = refreshed.length ? `Swapped to ${labelText} · ${refreshed.length} step(s) refreshed.` : `Adapted: ${labelText}`;
    showToast(swapMsg);
    announce(swapMsg);
  }

  // Combined Shopping List Modal
  const shopModal = document.getElementById('shopping-modal');
  if (!Array.isArray(state.shopPicks)) state.shopPicks = ['r1', 'r3'];
  if (!state.shopChecked) state.shopChecked = {};

  function categorizeIngredient(text) {
    const t = text.toLowerCase();
    if (/cheese|butter|milk|cream|ghee|buttermilk|mozzarella|cheddar/.test(t)) return 'Dairy & Cheese';
    if (/onion|garlic|chili|chilli|jalape|capsicum|pepper|apple|pear|banana|watermelon|cucumber|lime|lemon|mosambi|orange|cranberr|mint|basil|coriander|ginger|potato/.test(t)) return 'Produce & Herbs';
    if (/flour|maida|cornstarch|sugar|salt|oregano|paprika|cinnamon|cardamom|vanilla|pasta|sauce|oil|mayo|mix|bread|ice/.test(t)) return 'Pantry & Bakery';
    return 'Other';
  }

  function parseQtyNumber(raw) {
    const s = raw.trim();
    const frac = s.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (frac) return Number(frac[1]) + Number(frac[2]) / Number(frac[3]);
    const pureFrac = s.match(/^(\d+)\/(\d+)$/);
    if (pureFrac) return Number(pureFrac[1]) / Number(pureFrac[2]);
    const num = parseFloat(s);
    return Number.isFinite(num) ? num : null;
  }

  function sumQtyStrings(qtys) {
    if (qtys.length <= 1) return qtys[0] || '';
    if (qtys.some(q => q.includes(' / '))) {
      const halves = qtys.map(q => q.split(' / ').map(s => s.trim()));
      if (halves.every(h => h.length === 2)) {
        return `${sumQtyStrings(halves.map(h => h[0]))} / ${sumQtyStrings(halves.map(h => h[1]))}`;
      }
      return qtys.join(' + ');
    }
    const groups = new Map();
    const fallback = [];
    qtys.forEach(q => {
      const m = q.trim().match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s*(.*)$/);
      if (!m) { fallback.push(q); return; }
      const val = parseQtyNumber(m[1]);
      if (val === null) { fallback.push(q); return; }
      const unit = m[2].trim().toLowerCase().replace(/s$/, '');
      if (!groups.has(unit)) groups.set(unit, { sum: 0, displayUnit: m[2].trim() });
      groups.get(unit).sum += val;
    });
    const out = [];
    groups.forEach(g => {
      const rounded = Math.round(g.sum * 100) / 100;
      out.push(g.displayUnit ? `${rounded} ${g.displayUnit}` : String(rounded));
    });
    return [...out, ...fallback].join(' + ');
  }

  function buildConsolidatedShopItems() {
    const map = new Map();
    state.shopPicks.forEach(vid => {
      const r = getRecipe(vid);
      if (!r) return;
      const sc = state.scales[vid] || 1;
      r.ingredients.forEach(i => {
        const normName = i.text.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();
        const qty = formatQty(i, sc);
        const key = `${normName}`;
        if (map.has(key)) {
          const existing = map.get(key);
          existing.qtys.push(qty);
          if (!existing.froms.includes(r.title)) existing.froms.push(r.title);
        } else {
          map.set(key, {
            key: 'shop_' + normName.replace(/[^a-z0-9]/g, '_'),
            text: i.text,
            qtys: [qty],
            froms: [r.title],
            aisle: categorizeIngredient(i.text)
          });
        }
      });
    });
    return Array.from(map.values()).map(it => Object.assign(it, { totalQty: sumQtyStrings(it.qtys) }));
  }

  function renderShoppingModal() {
    const allRecs = [
      ...BUILTIN_VIEWS.filter(v => v.id !== 'hub' && v.id !== 'ref'),
      ...state.customRecipes.map(cr => ({ id: cr.id, label: cr.title }))
    ];
    document.getElementById('shop-recipe-picks').innerHTML = allRecs.map(v => {
      const on = state.shopPicks.includes(v.id);
      return `<button type="button" class="seg-btn ${on ? 'active' : ''}" data-shop-pick="${v.id}">${escapeHtml(v.label)}</button>`;
    }).join('');

    const items = buildConsolidatedShopItems();
    const aisles = ['Dairy & Cheese', 'Produce & Herbs', 'Pantry & Bakery', 'Other'];
    const listHtml = [];
    aisles.forEach(aisle => {
      const group = items.filter(it => it.aisle === aisle);
      if (!group.length) return;
      listHtml.push(`<li class="shop-group-label" style="cursor:default;">${aisle} (${group.length})</li>`);
      group.forEach(it => {
        const ck = !!state.shopChecked[it.key];
        const qtyStr = it.totalQty || it.qtys.join(' + ');
        listHtml.push(`<li class="${ck ? 'checked' : ''}" data-shop-chk="${it.key}"><input type="checkbox" ${ck ? 'checked' : ''}><span class="chk-txt"><span class="qty">${escapeHtml(qtyStr)}</span>${escapeHtml(it.text)} <span style="font-size:0.74rem;color:var(--text-secondary);">(${escapeHtml(it.froms.join(', '))})</span></span></li>`);
      });
    });

    document.getElementById('shop-count').textContent = `${items.length} unique item${items.length === 1 ? '' : 's'}`;
    document.getElementById('shop-list').innerHTML = items.length
      ? listHtml.join('')
      : '<li style="color:var(--text-secondary);">Select at least one recipe above to build your shopping list.</li>';

    document.querySelectorAll('[data-shop-pick]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.shopPick;
      if (state.shopPicks.includes(id)) state.shopPicks = state.shopPicks.filter(x => x !== id);
      else state.shopPicks.push(id);
      saveState(); renderShoppingModal();
    }));

    document.querySelectorAll('[data-shop-chk]').forEach(li => {
      const k = li.dataset.shopChk, cb = li.querySelector('input');
      li.addEventListener('click', (e) => {
        if (e.target !== cb) cb.checked = !cb.checked;
        li.classList.toggle('checked', cb.checked);
        state.shopChecked[k] = cb.checked; saveState();
      });
    });
  }

  document.getElementById('shopping-btn').addEventListener('click', () => { renderShoppingModal(); openDialog(shopModal); });
  document.getElementById('shop-close').addEventListener('click', () => closeDialog(shopModal));
  shopModal.addEventListener('click', (e) => { if (e.target === shopModal) closeDialog(shopModal); });
  document.getElementById('shop-all').addEventListener('click', () => {
    const allRecs = [
      ...BUILTIN_VIEWS.filter(v => v.id !== 'hub' && v.id !== 'ref').map(v => v.id),
      ...state.customRecipes.map(cr => cr.id)
    ];
    state.shopPicks = state.shopPicks.length === allRecs.length ? [] : allRecs;
    saveState(); renderShoppingModal();
  });
  document.getElementById('shop-clear-chk').addEventListener('click', () => {
    lastUndoSnapshot = JSON.stringify(state);
    state.shopChecked = {};
    saveState(); renderShoppingModal();
    showToast('Shopping checkboxes cleared.', true);
  });
  document.getElementById('shop-copy').addEventListener('click', async () => {
    const items = buildConsolidatedShopItems();
    if (!items.length) return showToast('Select at least one recipe first.');
    const aisles = ['Dairy & Cheese', 'Produce & Herbs', 'Pantry & Bakery', 'Other'];
    const lines = [];
    aisles.forEach(aisle => {
      const group = items.filter(it => it.aisle === aisle);
      if (!group.length) return;
      lines.push(`\n*${aisle}*`);
      group.forEach(it => lines.push(`- [ ] ${it.totalQty || it.qtys.join(' + ')} ${it.text}`));
    });
    try { await navigator.clipboard.writeText(lines.join('\n').trim()); showToast('Consolidated shopping list copied!'); }
    catch (e) { showToast('Clipboard unavailable.'); }
  });

  // Mobile Bottom Bar & Ingredients Quick-Peek Modal
  const ingPeekModal = document.getElementById('ing-peek-modal');
  function openIngPeek() {
    const r = getRecipe(state.view);
    if (!r) return;
    const sc = state.scales[state.view] || 1;
    document.getElementById('ing-peek-title').textContent = `${r.title} · Ingredients (${sc}×)`;
    const listEl = document.getElementById('ing-peek-list');
    listEl.innerHTML = r.ingredients.map(i => {
      const cid = `${state.view}_ing_${i.id}`, ck = !!state.checks[cid];
      return `<li class="${ck ? 'checked' : ''}" data-peek-chk="${cid}"><input type="checkbox" ${ck ? 'checked' : ''}><span class="chk-txt"><span class="qty">${formatQty(i, sc)}</span>${escapeHtml(i.text)}</span></li>`;
    }).join('');
    listEl.querySelectorAll('[data-peek-chk]').forEach(li => {
      const id = li.dataset.peekChk, cb = li.querySelector('input');
      li.addEventListener('click', (e) => {
        if (e.target !== cb) cb.checked = !cb.checked;
        li.classList.toggle('checked', cb.checked);
        state.checks[id] = cb.checked; vibrate(8); saveState(); renderAll();
      });
    });
    openDialog(ingPeekModal);
  }
  document.getElementById('ing-peek-close').addEventListener('click', () => closeDialog(ingPeekModal));
  ingPeekModal.addEventListener('click', (e) => { if (e.target === ingPeekModal) closeDialog(ingPeekModal); });
  document.getElementById('mob-ings').addEventListener('click', openIngPeek);
  document.getElementById('mob-hub').addEventListener('click', () => switchView('hub'));
  document.getElementById('mob-cook').addEventListener('click', openCookMode);
  document.getElementById('mob-shop').addEventListener('click', () => { renderShoppingModal(); openDialog(shopModal); });
  document.getElementById('mob-manage').addEventListener('click', () => openManagerModal(null));

  const cookStage = document.getElementById('cook-stage');
  if (cookStage) {
    let cookSwipeX = null;
    cookStage.addEventListener('touchstart', (e) => { cookSwipeX = e.changedTouches[0].screenX; }, { passive: true });
    cookStage.addEventListener('touchend', (e) => {
      if (cookSwipeX === null) return;
      const dx = e.changedTouches[0].screenX - cookSwipeX;
      cookSwipeX = null;
      if (Math.abs(dx) > 55) {
        const steps = getCurrentViewSteps();
        if (dx < 0 && cookStepIndex < steps.length - 1) { cookStepIndex++; vibrate(10); renderCookOverlay(); }
        else if (dx > 0 && cookStepIndex > 0) { cookStepIndex--; vibrate(10); renderCookOverlay(); }
      }
    }, { passive: true });
  }

  // Hide unsupported hardware/API controls so every visible button works
  if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) {
    const vb = document.getElementById('voice-btn');
    const cvb = document.getElementById('cook-voice-btn');
    if (vb) vb.style.display = 'none';
    if (cvb) cvb.style.display = 'none';
  }
  if (!('wakeLock' in navigator)) {
    const ow = document.getElementById('opt-wake');
    const cw = document.getElementById('cook-wake-btn');
    if (ow) ow.style.display = 'none';
    if (cw) cw.style.display = 'none';
  }
  if (!('vibrate' in navigator)) {
    const oh = document.getElementById('opt-haptics');
    if (oh) oh.style.display = 'none';
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(function() {});
  }

  // ---------------------------------------------------------
  // HANDS-FREE VOICE COMMANDS & COMMANDS MENU
  // ---------------------------------------------------------
  let recognition = null, voiceListening = false;
  const VOICE_COMMANDS = [
    { group: 'Timers', items: [
      { label: 'Start timer', say: 'start timer', phrase: 'start timer' },
      { label: 'Pause / Stop', say: 'pause', phrase: 'pause' },
      { label: '+30 seconds', say: 'add 30', phrase: 'add 30' },
      { label: '+1 minute', say: 'add 1 minute', phrase: 'add 1 minute' },
      { label: 'Reset timer', say: 'reset timer', phrase: 'reset timer' }
    ]},
    { group: 'Navigation & Actions', items: [
      { label: 'Next step', say: 'next step', phrase: 'next step' },
      { label: 'Previous step', say: 'previous', phrase: 'previous' },
      { label: 'Mark step done', say: 'mark done', phrase: 'mark done' },
      { label: 'Read step aloud', say: 'read step', phrase: 'read step' },
      { label: 'Show ingredients', say: 'ingredients', phrase: 'ingredients' },
      { label: 'Shopping list', say: 'shopping list', phrase: 'shopping list' },
      { label: 'Exit cook mode', say: 'exit', phrase: 'exit' }
    ]}
  ];

  function syncVoiceButtons() {
    const btn = document.getElementById('voice-btn'), lbl = document.getElementById('voice-lbl');
    const cBtn = document.getElementById('cook-voice-btn');
    const mTog = document.getElementById('voice-modal-toggle'), mStat = document.getElementById('voice-modal-status');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (btn) btn.classList.toggle('mic-live', voiceListening);
    if (lbl) lbl.textContent = voiceListening ? 'Listening' : 'Voice';
    if (cBtn) { cBtn.classList.toggle('mic-live', voiceListening); cBtn.textContent = voiceListening ? 'Mic ON' : 'Mic'; }
    if (mTog) mTog.textContent = voiceListening ? 'Pause Mic' : 'Start Listening';
    if (mStat) mStat.textContent = !SpeechRec ? 'Speech API Unsupported (Tap Chips Below)' : (voiceListening ? 'Listening Live...' : 'Mic Idle');
  }

  function readStepAloud() {
    if (!('speechSynthesis' in window)) return showToast('Read-aloud voice not supported in this browser.');
    let title = '', body = '', verify = '';
    if (cookModeOpen) {
      const cur = getCurrentViewSteps()[cookStepIndex];
      if (!cur) return;
      title = cur.step.title; body = cur.step.desc; verify = cur.step.verify;
    } else {
      const ac = document.querySelector('.step-card.focus-active') || document.querySelector('.step-card:not(.done)') || document.querySelector('.step-card');
      if (!ac) return showToast('Open a recipe to read a step aloud.');
      title = ac.querySelector('.step-title')?.textContent || '';
      body = ac.querySelector('.step-desc')?.textContent || '';
      verify = ac.querySelector('.verify-line span')?.textContent || '';
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(`${title}. ${body}. Verify: ${verify}`);
      u.rate = 1.0;
      window.speechSynthesis.speak(u);
      showToast(`Reading: ${title}`);
    } catch (e) {}
  }

  function toggleVoiceCommands() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return openVoiceMenu();
    if (voiceListening && recognition) {
      voiceListening = false; recognition.stop(); syncVoiceButtons();
      return showToast('Voice control paused.');
    }
    recognition = new SpeechRec();
    recognition.continuous = true; recognition.interimResults = false; recognition.lang = 'en-US';
    recognition.onstart = () => {
      voiceListening = true; syncVoiceButtons();
      showToast('Voice ON: Say "start timer", "read step", "next step", or tap Cmds.');
    };
    recognition.onerror = () => { voiceListening = false; syncVoiceButtons(); };
    recognition.onend = () => { if (voiceListening) { try { recognition.start(); } catch (e) {} } syncVoiceButtons(); };
    recognition.onresult = (e) => {
      const phrase = e.results[e.results.length - 1][0].transcript.toLowerCase().trim();
      const heard = document.getElementById('voice-heard-txt');
      if (heard) heard.textContent = `Last heard: "${phrase}"`;
      executeVoiceCommand(phrase);
    };
    try { recognition.start(); } catch (e) { showToast('Could not start microphone.'); }
  }

  function executeVoiceCommand(phrase) {
    vibrate(12);
    if (phrase.includes('read') || phrase.includes('speak')) return readStepAloud();
    if (phrase.includes('ingredient')) {
      if (state.view === 'hub' || state.view === 'ref') switchView(state.lastRecipeView || 'r1');
      return openIngPeek();
    }
    if (phrase.includes('shop')) { renderShoppingModal(); return openDialog(shopModal); }
    if (cookModeOpen) {
      const steps = getCurrentViewSteps(), cur = steps[cookStepIndex];
      if (!cur) return;
      if (phrase.includes('next')) { cookStepIndex = Math.min(steps.length - 1, cookStepIndex + 1); renderCookOverlay(); }
      else if (phrase.includes('back') || phrase.includes('previous')) { cookStepIndex = Math.max(0, cookStepIndex - 1); renderCookOverlay(); }
      else if (phrase.includes('reset')) { resetTimer(cur.tid); renderCookOverlay(); }
      else if (phrase.includes('minute') || phrase.includes('60')) { addTimer30(cur.tid); addTimer30(cur.tid); renderCookOverlay(); }
      else if (phrase.includes('30') || phrase.includes('thirty')) { addTimer30(cur.tid); renderCookOverlay(); }
      else if (phrase.includes('start') || phrase.includes('pause') || phrase.includes('stop')) { toggleTimer(cur.tid); renderCookOverlay(); }
      else if (phrase.includes('done') || phrase.includes('verify')) { document.getElementById('cook-verify').click(); }
      else if (phrase.includes('exit') || phrase.includes('close')) { closeCookMode(); }
      return;
    }
    const activeCard = document.querySelector('.step-card.focus-active') || document.querySelector('.step-card:not(.done)');
    if (!activeCard) return;
    const tm = activeCard.querySelector('.timer-module[data-tid]');
    if (phrase.includes('reset') && tm) resetTimer(tm.dataset.tid);
    else if ((phrase.includes('minute') || phrase.includes('60')) && tm) { addTimer30(tm.dataset.tid); addTimer30(tm.dataset.tid); }
    else if ((phrase.includes('start') || phrase.includes('pause') || phrase.includes('stop')) && tm) toggleTimer(tm.dataset.tid);
    else if ((phrase.includes('30') || phrase.includes('thirty')) && tm) addTimer30(tm.dataset.tid);
    else if (phrase.includes('done') || phrase.includes('next')) { const btn = activeCard.querySelector('.done-btn'); if (btn) btn.click(); }
    else if (phrase.includes('previous') || phrase.includes('back')) {
      const cards = Array.from(document.querySelectorAll('.step-card'));
      const idx = cards.indexOf(activeCard);
      if (idx > 0) cards[idx - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // ---------------------------------------------------------
  // FULL-SCREEN GUIDED COOK MODE
  // ---------------------------------------------------------
  function getCurrentViewSteps() {
    const r = getRecipe(state.view);
    if (!r) return [];
    return [
      ...r.prepSteps.map(s => ({ step: s, sid: `${state.view}_ps_${s.id}`, tid: `${state.view}_t_ps_${s.id}`, phase: 'Phase 1 · Preparation' })),
      ...r.cookSteps.map(s => ({ step: s, sid: `${state.view}_cs_${s.id}`, tid: `${state.view}_t_cs_${s.id}`, phase: 'Phase 2 · Execution' }))
    ];
  }

  function openCookMode() {
    if (state.view === 'hub' || state.view === 'ref') switchView(state.lastRecipeView || 'r1');
    const steps = getCurrentViewSteps();
    if (!steps.length) return;
    const firstUndone = steps.findIndex(x => !state.steps[x.sid]);
    cookStepIndex = firstUndone >= 0 ? firstUndone : 0;
    cookModeOpen = true;
    openDialog(document.getElementById('cook-overlay'), document.getElementById('cook-next'));
    renderCookOverlay();
  }

  function closeCookMode() {
    cookModeOpen = false;
    closeDialog(document.getElementById('cook-overlay'));
    renderAll();
  }

  function renderCookOverlay() {
    if (!cookModeOpen) return;
    const steps = getCurrentViewSteps(), item = steps[cookStepIndex];
    if (!item) return;
    const { step, sid, tid, phase } = item;
    const t = ensureTimer(tid, state.view, step.title, step.seconds);
    const isDone = !!state.steps[sid];

    document.getElementById('cook-counter').textContent = `${phase.toUpperCase()} · STEP ${cookStepIndex + 1} OF ${steps.length}`;
    document.getElementById('cook-prog-fill').style.width = `${Math.round(((cookStepIndex + 1) / steps.length) * 100)}%`;

    const aidHtml = step.aid ? `<div class="visual-aid"><div class="visual-aid-svg">${step.aid.svg}</div><div class="visual-aid-text">${step.aid.text}</div></div>` : '';
    const subHtml = (step.checks && step.checks.length)
      ? `<ul class="sub-checks">${step.checks.map((c, ci) => {
          const cid = `${sid}_c${ci}`, ck = !!state.checks[cid];
          return `<li class="${ck ? 'checked' : ''}" data-cook-chk="${cid}"><input type="checkbox" ${ck ? 'checked' : ''}><span>${c}</span></li>`;
        }).join('')}</ul>` : '';

    const runningList = Object.values(state.timers).filter(x => (x.running || x.done) && x.id !== tid);
    const otherTimersHtml = runningList.length
      ? `<div class="cook-active-timers" id="cook-other-timers">${runningList.map(x => `<span class="dock-chip ${x.done ? 'done' : ''}">${x.short} · ${formatMMSS(x.remainingMs)}</span>`).join('')}</div>`
      : '<div class="cook-active-timers" id="cook-other-timers" style="display:none;"></div>';

    const stepPillsHtml = `<div class="cook-step-pills" aria-label="Jump to step">${steps.map((x, idx) => `<button type="button" class="cook-step-pill ${idx === cookStepIndex ? 'active' : (state.steps[x.sid] ? 'done' : '')}" data-cook-jump="${idx}">${idx + 1}. ${escapeHtml(x.step.title.split(' ').slice(0, 2).join(' '))}</button>`).join('')}</div>`;

    document.getElementById('cook-stage').innerHTML = `
      ${otherTimersHtml}
      ${stepPillsHtml}
      <div class="cook-stage-top"><h2>${step.title}</h2><span class="step-setting">${step.setting}</span></div>
      <p class="cook-desc">${step.desc}</p>${aidHtml}${subHtml}
      <div class="verify-line"><strong>Verify:</strong> <span>${step.verify}</span></div>
      <div class="cook-timer-hero">
        <div class="cook-timer-digits ${t.done ? 'done' : ''}" id="cook-digits">${formatMMSS(t.remainingMs)}</div>
        <div class="cook-timer-btns">
          <button type="button" class="cook-big-btn primary" id="cook-t-toggle">${t.running ? 'Pause' : (t.done ? 'Restart' : 'Start Timer')}</button>
          <button type="button" class="cook-big-btn" id="cook-t-30">+30s</button>
          <button type="button" class="cook-big-btn" id="cook-t-60">+1m</button>
          <button type="button" class="cook-big-btn" id="cook-t-rst">Reset</button>
        </div>
      </div>
    `;

    document.getElementById('cook-prev').disabled = cookStepIndex === 0;
    document.getElementById('cook-next').textContent = cookStepIndex === steps.length - 1 ? 'Finish ✓' : 'Next Step →';
    const vBtn = document.getElementById('cook-verify');
    vBtn.textContent = isDone ? '✓ Step Verified' : 'Mark Step Verified';
    vBtn.classList.toggle('ok', !isDone);
    syncVoiceButtons();

    document.querySelectorAll('[data-cook-jump]').forEach(b => b.addEventListener('click', () => {
      cookStepIndex = parseInt(b.dataset.cookJump, 10) || 0;
      vibrate(8); renderCookOverlay();
    }));
    document.getElementById('cook-t-toggle').addEventListener('click', () => { toggleTimer(tid); renderCookOverlay(); });
    document.getElementById('cook-t-30').addEventListener('click', () => { addTimer30(tid); renderCookOverlay(); });
    document.getElementById('cook-t-60').addEventListener('click', () => { addTimer30(tid); addTimer30(tid); renderCookOverlay(); });
    document.getElementById('cook-t-rst').addEventListener('click', () => { resetTimer(tid); renderCookOverlay(); });

    document.querySelectorAll('[data-cook-chk]').forEach(li => {
      const id = li.dataset.cookChk, cb = li.querySelector('input');
      li.addEventListener('click', (e) => {
        if (e.target !== cb) cb.checked = !cb.checked;
        li.classList.toggle('checked', cb.checked);
        state.checks[id] = cb.checked; vibrate(10); saveState();
      });
    });
  }

  // ---------------------------------------------------------
  // CHROME, PROGRESS & TIMERS
  // ---------------------------------------------------------
  function applyThemeAndChrome() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--accent', state.theme === 'dark' ? '#f97316' : '#ea580c');
    document.body.classList.toggle('focus-mode', state.focusMode);
    document.body.classList.toggle('reduce-motion', !state.animations);
    document.body.classList.toggle('sidebar-collapsed', !!state.sidebarCollapsed);

    const setSt = (id, on) => { const el = document.getElementById(id); if (el) { el.textContent = on ? 'ON' : 'OFF'; el.classList.toggle('on', on); } };
    setSt('st-focus', state.focusMode); setSt('st-motion', state.animations);
    setSt('st-haptics', state.haptics); setSt('st-audio', state.audio); setSt('st-theme', state.theme === 'dark');
  }

  function renderHeaderTabs() {
    const views = getAllViews();
    const sidebar = document.getElementById('sidebar-nav');
    if (sidebar) {
      const makeBtn = (v) => {
        const p = (v.id === 'hub' || v.id === 'ref') ? '' : `<span class="sidebar-pct">${calcRecipeProgress(v.id).pct}%</span>`;
        return `<button type="button" class="sidebar-btn ${state.view === v.id ? 'active' : ''}" data-view="${v.id}" title="${escapeHtml(v.label)}"><span class="sidebar-btn-left"><span class="tab-dot" style="background:${v.dot}"></span><span class="sidebar-label-txt">${v.label}</span></span>${p}</button>`;
      };
      const sections = [
        { label: 'Overview', items: views.filter(v => v.id === 'hub') },
        { label: 'Savory & Cheese', items: views.filter(v => ['r1','r2','r3','r4'].includes(v.id)) },
        { label: 'Waffle Studio', items: views.filter(v => ['g1','g2','g3','g4'].includes(v.id)) },
        ...(state.customRecipes.length ? [{ label: 'Your Recipes', items: views.filter(v => v.isCustom) }] : []),
        { label: 'Guides', items: views.filter(v => v.id === 'ref') }
      ];
      sidebar.innerHTML = sections.map(s => `
        <div>
          <div class="sidebar-section-label">${s.label}</div>
          <div class="sidebar-list">${s.items.map(makeBtn).join('')}</div>
        </div>
      `).join('');
      sidebar.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));
    }
    document.getElementById('mobile-nav').innerHTML = views.map(v => `<option value="${v.id}" ${state.view === v.id ? 'selected' : ''}>${v.label}</option>`).join('');
    const mobIngsBtn = document.getElementById('mob-ings');
    if (mobIngsBtn) mobIngsBtn.style.display = (state.view !== 'hub' && state.view !== 'ref') ? 'flex' : 'none';
  }

  function switchView(viewId) {
    state.view = viewId;
    if (viewId !== 'hub' && viewId !== 'ref') state.lastRecipeView = viewId; saveState(); renderAll(); window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function calcRecipeProgress(vid) {
    if (vid === 'ref' || vid === 'hub') return { done: 0, total: 0, pct: 100 };
    const r = getRecipe(vid);
    if (!r) return { done: 0, total: 0, pct: 0 };
    const checkIds = [...r.equipment.map(e => `${vid}_eq_${e.id}`), ...r.ingredients.map(i => `${vid}_ing_${i.id}`), ...r.cleanup.map(c => `${vid}_cl_${c.id}`)];
    const stepIds = [...r.prepSteps.map(s => `${vid}_ps_${s.id}`), ...r.cookSteps.map(s => `${vid}_cs_${s.id}`)];
    const total = checkIds.length + stepIds.length;
    const done = checkIds.filter(id => state.checks[id]).length + stepIds.filter(id => state.steps[id]).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function updateHeaderProgress() {
    const p = calcRecipeProgress(state.view);
    document.getElementById('hdr-prog-fill').style.width = p.pct + '%';
    document.getElementById('hdr-prog-num').textContent = (state.view === 'ref' || state.view === 'hub') ? 'Studio' : `${p.pct}%`;
    updateFocusHighlight();
  }

  function updateFocusHighlight(autoScroll) {
    const cards = Array.from(document.querySelectorAll('.step-card'));
    cards.forEach(c => c.classList.remove('focus-active'));
    if (!state.focusMode) return;
    const next = cards.find(c => !c.classList.contains('done'));
    if (next) { next.classList.add('focus-active'); if (autoScroll) next.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  }

  function ensureTimer(timerId, view, label, baseSec) {
    if (!state.timers[timerId] || state.timers[timerId].baseSec !== baseSec) {
      state.timers[timerId] = {
        id: timerId, view, label, short: label.length > 15 ? label.slice(0, 14) + '…' : label,
        baseSec, totalSec: baseSec, remainingMs: baseSec * 1000, endAt: null, running: false, done: false
      };
    }
    return state.timers[timerId];
  }

  function toggleTimer(tid) {
    const t = state.timers[tid]; if (!t) return;
    vibrate(14);
    if (t.done || t.remainingMs <= 0) { t.remainingMs = t.totalSec * 1000; t.done = false; }
    if (t.running) { t.remainingMs = Math.max(0, t.endAt - Date.now()); t.running = false; t.endAt = null; }
    else {
      t.running = true; t.done = false; t.endAt = Date.now() + t.remainingMs;
      if ('Notification' in window && Notification.permission === 'default') {
        try { Notification.requestPermission().catch(() => {}); } catch (e) {}
      }
    }
    saveState(); renderTimerDOM(t);
  }

  function addTimer30(tid) {
    const t = state.timers[tid]; if (!t) return;
    vibrate(10); t.totalSec += 30; t.remainingMs += 30000;
    if (t.running) t.endAt += 30000;
    t.done = false; saveState(); renderTimerDOM(t);
  }

  function resetTimer(tid) {
    const t = state.timers[tid]; if (!t) return;
    t.running = false; t.done = false; t.totalSec = t.baseSec; t.remainingMs = t.baseSec * 1000; t.endAt = null;
    saveState(); renderTimerDOM(t);
  }

  function renderTimerDOM(t) {
    const box = document.querySelector(`.timer-module[data-tid="${t.id}"]`);
    if (box) {
      box.querySelector('.ring-time').textContent = formatMMSS(t.remainingMs);
      const frac = t.totalSec > 0 ? Math.max(0, Math.min(1, t.remainingMs / (t.totalSec * 1000))) : 0;
      box.querySelector('.ring-fg').style.strokeDashoffset = CIRCUMFERENCE * (1 - frac);
      box.classList.toggle('running', t.running); box.classList.toggle('finished', t.done);
      box.querySelector('[data-act="toggle"]').textContent = t.running ? 'Pause' : (t.done ? 'Again' : 'Start');
    }
    if (cookModeOpen) {
      const steps = getCurrentViewSteps();
      if (steps[cookStepIndex] && steps[cookStepIndex].tid === t.id) {
        const dEl = document.getElementById('cook-digits');
        if (dEl) { dEl.textContent = formatMMSS(t.remainingMs); dEl.classList.toggle('done', t.done); }
      }
    }
  }

  function renderStepCard(view, prefix, idx, step) {
    const sid = `${view}_${prefix}_${step.id}`, tid = `${view}_t_${prefix}_${step.id}`;
    const t = ensureTimer(tid, view, step.title, step.seconds);
    const isDone = !!state.steps[sid], isFlashed = flashedStepIds.has(sid);
    const aidHtml = step.aid ? `<div class="visual-aid"><div class="visual-aid-svg">${step.aid.svg}</div><div class="visual-aid-text">${step.aid.text}</div></div>` : '';
    const subHtml = (step.checks && step.checks.length)
      ? `<ul class="sub-checks">${step.checks.map((c, ci) => {
          const cid = `${sid}_c${ci}`, ck = !!state.checks[cid];
          return `<li class="${ck ? 'checked' : ''}" data-chk="${cid}"><input type="checkbox" ${ck ? 'checked' : ''}><span>${c}</span></li>`;
        }).join('')}</ul>` : '';

    return `
      <article class="step-card ${step.adapted ? 'adapted' : ''} ${isDone ? 'done' : ''} ${isFlashed ? 'flash-updated' : ''}" data-step-card="${sid}">
        <div>
          <div class="step-head">
            <span class="step-idx">${idx}</span>
            <span class="step-title">${step.title}${step.adapted ? '<span class="adapted-dot">Adapted</span>' : ''}</span>
            <span class="step-setting">${step.setting}</span>
          </div>
          <p class="step-desc">${step.desc}</p>${aidHtml}${subHtml}
          <div class="verify-line"><strong>Verify:</strong> <span>${step.verify}</span></div>
        </div>
        <div class="timer-module ${t.running ? 'running' : ''} ${t.done ? 'finished' : ''}" data-tid="${tid}">
          <div class="ring-wrap">
            <svg viewBox="0 0 68 68"><circle class="ring-bg" cx="34" cy="34" r="29"></circle><circle class="ring-fg" cx="34" cy="34" r="29" stroke-dasharray="${CIRCUMFERENCE}" stroke-dashoffset="0"></circle></svg>
            <span class="ring-time">${formatMMSS(t.remainingMs)}</span>
          </div>
          <div class="t-row">
            <button type="button" class="t-btn primary" data-act="toggle">${t.running ? 'Pause' : 'Start'}</button>
            <button type="button" class="t-btn" data-act="add30">+30s</button>
            <button type="button" class="t-btn" data-act="reset">Reset</button>
          </div>
          <button type="button" class="done-btn ${isDone ? 'is-done' : ''}" data-sid="${sid}">${isDone ? 'Verified' : 'Mark Done'}</button>
        </div>
      </article>
    `;
  }

  // ---------------------------------------------------------
  // VIEW RENDERERS
  // ---------------------------------------------------------
  let rolodexCat = 'all', rolodexQuery = '', rolodexIdx = 0, rolodexDir = null;

  function getRolodexCards() {
    const cards = [
      ...Object.keys(RECIPE_META).map(id => Object.assign({ id }, RECIPE_META[id])),
      ...state.customRecipes.map((cr, i) => ({
        id: cr.id, cat: 'custom', num: 'C' + (i + 1), tab: escapeHtml(cr.kicker || 'Custom Recipe'),
        title: escapeHtml(cr.title), desc: escapeHtml(cr.subtitle || 'Custom recipe saved in your studio.'), color: cr.accent || '#7c3aed'
      }))
    ];
    return cards.filter(c => {
      if (rolodexCat !== 'all' && c.cat !== rolodexCat) return false;
      if (rolodexQuery) {
        const q = rolodexQuery.toLowerCase();
        return c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.tab.toLowerCase().includes(q);
      }
      return true;
    });
  }

  function buildRolodexStageAndIndex() {
    const cards = getRolodexCards();
    if (rolodexIdx >= cards.length) rolodexIdx = 0;
    if (rolodexIdx < 0) rolodexIdx = Math.max(0, cards.length - 1);

    const active = cards[rolodexIdx];
    const back1 = cards.length > 1 ? cards[(rolodexIdx + 1) % cards.length] : null;
    const back2 = cards.length > 2 ? cards[(rolodexIdx + 2) % cards.length] : null;

    let stageHtml = '';
    if (!active) {
      stageHtml = `<div class="rolodex-card front-card"><p class="rolodex-front-desc" style="margin:0;">No recipes match "<strong>${escapeHtml(rolodexQuery)}</strong>". Clear the filter or add a new recipe.</p></div>`;
    } else {
      const r = getRecipe(active.id);
      const p = calcRecipeProgress(active.id);
      const prepSec = r.prepSteps.reduce((a, s) => a + s.seconds, 0);
      const cookSec = r.cookSteps.reduce((a, s) => a + s.seconds, 0);

      stageHtml = `
        ${back2 ? `<div class="rolodex-card back-card back-2" style="--card-accent:${back2.color}" data-rolodex-jump="${(rolodexIdx + 2) % cards.length}"><span class="rolodex-card-tab">${back2.tab}</span></div>` : ''}
        ${back1 ? `<div class="rolodex-card back-card back-1" style="--card-accent:${back1.color}" data-rolodex-jump="${(rolodexIdx + 1) % cards.length}"><span class="rolodex-card-tab">${back1.tab}</span></div>` : ''}
        <article class="rolodex-card front-card ${rolodexDir === 'next' ? 'flip-next' : (rolodexDir === 'prev' ? 'flip-prev' : '')}" style="--card-accent:${active.color}" id="rolodex-front-card">
          <div class="rolodex-rings" aria-hidden="true"><span class="rolodex-ring"></span><span class="rolodex-ring"></span></div>
          <span class="rolodex-card-tab">${active.tab}</span>
          <div class="rolodex-front-grid">
            <div>
              <h2 class="rolodex-front-title">${active.title}</h2>
              <p class="rolodex-front-desc">${active.desc}</p>
              <div class="spec-row">
                <span class="spec-chip">Prep ${formatHuman(prepSec)}</span>
                <span class="spec-chip">Cook ${formatHuman(cookSec)}</span>
                <span class="spec-chip">Yield ${r.yieldText}</span>
                <span class="spec-chip">${p.pct}% Done</span>
              </div>
              <div class="rolodex-actions">
                <button type="button" class="icon-btn primary" data-open-view="${active.id}">Open Recipe Guide →</button>
                <button type="button" class="icon-btn" data-quick-cook="${active.id}">Start Cook Mode</button>
              </div>
            </div>
            <div class="hero-visual">${r.heroSvg}</div>
          </div>
          <div class="rolodex-controls">
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span class="rolodex-counter">Card ${rolodexIdx + 1} of ${cards.length}</span>
              <span class="rolodex-wheel-hint">Scroll wheel or swipe</span>
            </div>
            <div class="rolodex-nav-btns">
              <button type="button" class="rolodex-circle-btn" id="rolodex-prev" title="Previous Recipe" aria-label="Previous Recipe">←</button>
              <button type="button" class="rolodex-circle-btn" id="rolodex-next" title="Next Recipe" aria-label="Next Recipe">→</button>
            </div>
          </div>
        </article>
      `;
    }

    const indexHtml = cards.map((c, idx) => `
      <button type="button" class="rolodex-idx-btn ${idx === rolodexIdx ? 'active' : ''}" data-rolodex-jump="${idx}">
        <span class="tab-dot" style="background:${c.color}"></span>
        <span>${c.num} · ${c.title}</span>
      </button>
    `).join('');

    return { stageHtml, indexHtml };
  }

  function renderHubView() {
    const { stageHtml, indexHtml } = buildRolodexStageAndIndex();

    const catBtns = [
      { id: 'all', label: `All (${8 + state.customRecipes.length})` },
      { id: 'savory', label: 'Savory & Cheese (4)' },
      { id: 'waffle', label: 'Waffle Studio (4)' }
    ];
    if (state.customRecipes.length) catBtns.push({ id: 'custom', label: `Custom (${state.customRecipes.length})` });

    const resumeId = state.lastRecipeView;
    const resumeProg = resumeId ? calcRecipeProgress(resumeId) : { pct: 0 };
    const resumeRec = (resumeProg.pct > 0 && resumeProg.pct < 100) ? getRecipe(resumeId) : null;
    const resumeBanner = resumeRec ? `
      <div class="resume-banner">
        <span><strong>In Progress:</strong> ${resumeRec.title} (${resumeProg.pct}% complete)</span>
        <button type="button" class="icon-btn primary" data-open-view="${resumeId}">Resume Cooking →</button>
      </div>
    ` : '';

    const activeTimersCount = Object.values(state.timers).filter(t => t.running).length;
    const allIds = [...Object.keys(RECIPE_META), ...state.customRecipes.map(c => c.id)];
    const avgPct = Math.round(allIds.reduce((a, id) => a + calcRecipeProgress(id).pct, 0) / Math.max(1, allIds.length));
    const savoryIds = ['r1', 'r2', 'r3', 'r4'];
    const waffleIds = ['g1', 'g2', 'g3', 'g4'];
    const savoryAvg = Math.round(savoryIds.reduce((a, id) => a + calcRecipeProgress(id).pct, 0) / savoryIds.length);
    const waffleAvg = Math.round(waffleIds.reduce((a, id) => a + calcRecipeProgress(id).pct, 0) / waffleIds.length);
    const savArc = Math.round((savoryAvg / 100) * 94);
    const wafArc = Math.round((waffleAvg / 100) * 94);
    const sparkPcts = allIds.map(id => calcRecipeProgress(id).pct);
    const sparkPts = sparkPcts.map((pct, i) => {
      const x = Math.round(6 + (i / Math.max(1, sparkPcts.length - 1)) * 168);
      const y = Math.round(36 - (pct / 100) * 26);
      return [x, y];
    });
    const sparkD = sparkPts.length ? sparkPts.map((pt, i) => (i === 0 ? `M${pt[0]} ${pt[1]}` : `L${pt[0]} ${pt[1]}`)).join(' ') : 'M6 34 L174 34';
    const focusIdx = Math.max(0, allIds.indexOf(resumeId || allIds[0]));
    const focusPt = sparkPts[focusIdx] || [174, 34];

    return `
      <section class="solaris-stage">
        <div class="solaris-top">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:#9ca3af;letter-spacing:0.06em;">STUDIO · ${allIds.length} RECIPES</div>
            <h1 style="font-size:clamp(1.35rem,2.4vw,1.8rem);font-weight:700;line-height:1.18;">Comfort Kitchen &amp; Waffle Studio</h1>
          </div>
          <div class="solaris-pills">
            ${catBtns.map(b => `<button type="button" class="solaris-pill ${rolodexCat === b.id ? 'active' : ''}" data-rolodex-cat="${b.id}">${b.label}</button>`).join('')}
          </div>
          <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap;">
            <input type="search" class="solaris-search" id="rolodex-search" value="${escapeHtml(rolodexQuery)}" placeholder="Filter cards..." aria-label="Filter recipe cards" />
            <button type="button" class="icon-btn primary" id="hub-manage-btn">+ Add / Manage</button>
          </div>
        </div>

        ${resumeBanner}

        <div class="solaris-deck-grid">
          <div class="rolodex-stage" id="rolodex-stage">${stageHtml}</div>
          <div class="solaris-float-col">
            <div class="solaris-float-card">
              <div class="solaris-float-label">Studio Completion, %</div>
              <div class="solaris-float-val">${avgPct}</div>
              <svg viewBox="0 0 180 42" width="100%" height="40" fill="none" style="margin-top:0.35rem;" aria-hidden="true">
                <line x1="6" y1="36" x2="174" y2="36" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
                <path d="${sparkD}" stroke="#9ca3af" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                ${sparkPts.map(pt => `<circle cx="${pt[0]}" cy="${pt[1]}" r="2" fill="rgba(255,255,255,0.45)"/>`).join('')}
                <circle cx="${focusPt[0]}" cy="${focusPt[1]}" r="3.8" fill="#ea580c"/>
              </svg>
            </div>
            <div class="solaris-float-card">
              <div class="solaris-float-label">Active Timers</div>
              <div class="solaris-float-val">${activeTimersCount}</div>
              <div style="font-size:0.74rem;color:#9ca3af;margin-top:0.2rem;">Units: ${state.units.toUpperCase()}</div>
            </div>
          </div>
        </div>

        <div class="solaris-index-strip rolodex-index" aria-label="Rolodex index tabs">${indexHtml}</div>
      </section>

      <section class="solaris-bento">
        <button type="button" class="bento-tile" data-open-view="${resumeRec ? resumeId : 'r1'}">
          <div class="bento-tile-head"><span>${resumeRec ? 'Resume Cooking' : 'Quick Start · Dip'}</span><span class="bento-arrow">↗</span></div>
          <div class="bento-metric">${resumeRec ? resumeProg.pct + '%' : '04m'}</div>
          <div class="bento-sub">${resumeRec ? resumeRec.title : 'Spicy Garlic Amul Cheese Dip'}</div>
          <div class="bento-bars" aria-hidden="true">
            <span class="b-bar" style="height:42%"></span>
            <span class="b-bar hi" style="height:82%"></span>
            <span class="b-bar" style="height:56%"></span>
            <span class="b-bar hi" style="height:95%"></span>
            <span class="b-bar" style="height:64%"></span>
            <span class="b-bar" style="height:38%"></span>
            <span class="b-bar hi" style="height:74%"></span>
          </div>
        </button>

        <button type="button" class="bento-tile" data-open-view="ref">
          <div class="bento-tile-head"><span>Studio Mastery</span><span class="bento-arrow">↗</span></div>
          <div class="bento-gauges">
            <div class="bento-gauge-item">
              <div class="bento-arc-wrap">
                <svg viewBox="0 0 80 46" width="84" height="48" fill="none">
                  <path d="M 10 40 A 30 30 0 0 1 70 40" stroke="var(--border)" stroke-width="5.5" stroke-linecap="round"/>
                  <path d="M 10 40 A 30 30 0 0 1 70 40" stroke="var(--text)" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${savArc} 100"/>
                </svg>
                <div class="bento-arc-num sm">${savoryAvg}</div>
              </div>
              <span class="bento-gauge-lbl">Savory %</span>
            </div>
            <div class="bento-gauge-item">
              <div class="bento-arc-wrap">
                <svg viewBox="0 0 80 46" width="84" height="48" fill="none">
                  <path d="M 10 40 A 30 30 0 0 1 70 40" stroke="var(--border)" stroke-width="5.5" stroke-linecap="round"/>
                  <path d="M 10 40 A 30 30 0 0 1 70 40" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${wafArc} 100"/>
                </svg>
                <div class="bento-arc-num sm">${waffleAvg}</div>
              </div>
              <span class="bento-gauge-lbl">Waffle %</span>
            </div>
          </div>
          <div class="bento-sub" style="text-align:center;">Technique Guide &amp; Fixes</div>
        </button>

        <button type="button" class="bento-tile" data-combo="r1,r3">
          <div class="bento-tile-head"><span>Snack Night Combo · Shop List</span><span class="bento-arrow">↗</span></div>
          <div class="bento-metric">2 <span class="bento-unit">dishes</span></div>
          <div class="bento-sub">Cheese Dip + Veggie Toast · Shared Amul Block</div>
          <div class="bento-scale-meta"><span>0</span><span>50</span><span>100</span></div>
          <div class="bento-bar"><div class="bento-bar-fill" style="width:72%"></div></div>
        </button>

        <button type="button" class="bento-tile" data-combo="g1,g2,g3,g4">
          <div class="bento-tile-head"><span>Waffle Breakfast Set · Shop List</span><span class="bento-arrow">↗</span></div>
          <div class="bento-split-kpis">
            <div><div class="bento-metric sm">4</div><div class="bento-gauge-lbl">Recipes</div></div>
            <div><div class="bento-metric sm">25m</div><div class="bento-gauge-lbl">Total Time</div></div>
          </div>
          <div class="bento-sub">Compote, Apple Glaze, Waffles &amp; Cooler</div>
          <div class="bento-bar"><div class="bento-bar-fill dark" style="width:100%"></div></div>
        </button>
      </section>
    `;
  }

  function renderRecipeView(vid) {
    const r = getRecipe(vid);
    if (!r) return renderHubView();
    const scale = state.scales[vid] || 1;
    const prepSec = r.prepSteps.reduce((a, s) => a + s.seconds, 0);
    const cookSec = r.cookSteps.reduce((a, s) => a + s.seconds, 0);

    let configHtml = '';
    const sp = r.specs || { device: { defaultDevice: 'Standard Cookware', deviceCue: '', alternatives: [] }, choices: [] };
    const setupPillsHtml = sp.choices.map(c =>
      `<button type="button" class="setup-pill ${c.isDefault ? '' : 'adapted'}" data-open-specs="${escapeHtml(c.key)}" title="${escapeHtml(c.spec)}">${escapeHtml(c.groupLabel)}: ${escapeHtml(c.selectedLabel)}${c.isDefault ? ' (Default)' : ' (Adapted)'}</button>`
    ).join('');
    const activeSetupStrip = `
      <section class="active-setup-strip" aria-label="Active device and ingredient setup">
        <div class="active-setup-info">
          <div class="active-setup-device">Active Setup: ${escapeHtml(sp.device.defaultDevice)}</div>
          <div class="active-setup-cue">${escapeHtml(sp.device.deviceCue || sp.device.whenDefault || '')}</div>
          ${setupPillsHtml ? `<div class="active-setup-pills">${setupPillsHtml}</div>` : ''}
        </div>
        <button type="button" class="icon-btn" id="open-specs-strip">Devices, Alts &amp; Specs ↗</button>
      </section>
    `;

    if (!r.isCustom) {
      const sel = state.selections[vid];
      const builtinBtns = BUILTIN_PRESETS[vid].map((p, idx) => `<button type="button" class="preset-pill" data-load-builtin="${idx}">${p.name}</button>`).join('');
      const customBtns = state.customPresets[vid].map((p, idx) => `<button type="button" class="preset-pill" data-load-custom="${idx}">${p.name}<span class="preset-del" data-del-custom="${idx}" title="Delete preset">×</span></button>`).join('');
      const cfgGroups = OPTION_GROUPS[vid].map(g => {
        const dis = r.disabledGroups.includes(g.key);
        const choiceInfo = sp.choices.find(x => x.key === g.key);
        return `
          <div class="cfg-group ${dis ? 'disabled' : ''}">
            <div class="cfg-label"><span>${g.label}</span>${dis ? '<span>Skipped</span>' : `<span>${choiceInfo && choiceInfo.isDefault ? 'Default' : 'Adapted'}</span>`}</div>
            <div class="seg-pills">
              ${g.options.map(o => `<button type="button" class="seg-btn ${sel[g.key] === o.value ? 'active' : ''}" data-cfg-g="${g.key}" data-cfg-v="${o.value}">${o.label}</button>`).join('')}
            </div>
            ${choiceInfo ? `<div style="font-size:0.75rem;color:var(--text-secondary);margin-top:0.42rem;line-height:1.4;">${escapeHtml(choiceInfo.spec)}</div>` : ''}
          </div>
        `;
      }).join('');
      const allDetailsList = sp.choices.filter(c => !c.skipped).map(c =>
        `<li><strong>${escapeHtml(c.groupLabel)} — ${escapeHtml(c.selectedLabel)}:</strong> ${escapeHtml(c.spec)} <em>(${escapeHtml(c.cue)})</em></li>`
      ).join('');
      const impactHtml = `
        <div class="impact-strip ${r.impacts.length ? 'has-swaps' : ''}">
          <strong>${r.impacts.length ? `${r.impacts.length} Active Adaptation${r.impacts.length > 1 ? 's' : ''} + Device Specs:` : 'Complete Active Setup (Default &amp; Device Info):'}</strong>
          <ul>
            <li><strong>Primary Device:</strong> ${escapeHtml(sp.device.defaultDevice)} — ${escapeHtml(sp.device.whenDefault || sp.device.deviceCue)}</li>
            ${allDetailsList}
          </ul>
        </div>`;

      configHtml = `
        <section class="config-bar ${state.configOpen ? 'expanded' : ''}" id="config-bar">
          <div class="config-summary" id="config-toggle">
            <div class="config-summary-left">
              <span>Adapt Method, Ingredients &amp; Saved Presets</span>
              <span class="config-summary-meta">(${r.impacts.length ? `${r.impacts.length} active swap${r.impacts.length > 1 ? 's' : ''}` : 'default config shown above'})</span>
            </div>
            <span class="config-summary-meta">${state.configOpen ? 'Hide ▲' : 'Edit Swaps & Presets ▼'}</span>
          </div>
          <div class="config-body">
            <div class="presets-strip">
              <div class="presets-left"><span class="rail-row-label">Presets:</span>${builtinBtns}${customBtns}</div>
              <button type="button" class="seg-btn" id="save-preset-btn">+ Save Current as Preset</button>
            </div>
            <div class="config-grid">${cfgGroups}</div>
            ${impactHtml}
          </div>
        </section>
      `;
    }

    const ingList = r.ingredients.map(i => {
      const cid = `${vid}_ing_${i.id}`, ck = !!state.checks[cid];
      return `<li class="${ck ? 'checked' : ''}" data-chk="${cid}"><input type="checkbox" ${ck ? 'checked' : ''}><span class="chk-txt"><span class="qty">${formatQty(i, scale)}</span>${i.text}${i.adapted ? '<span class="adapted-dot">Adapted</span>' : ''}</span></li>`;
    }).join('');
    const eqList = r.equipment.map(e => {
      const cid = `${vid}_eq_${e.id}`, ck = !!state.checks[cid];
      return `<li class="${ck ? 'checked' : ''}" data-chk="${cid}"><input type="checkbox" ${ck ? 'checked' : ''}><span class="chk-txt">${e.text}${e.adapted ? '<span class="adapted-dot">Adapted</span>' : ''}</span></li>`;
    }).join('');
    const clList = r.cleanup.map(c => {
      const cid = `${vid}_cl_${c.id}`, ck = !!state.checks[cid];
      return `<li class="${ck ? 'checked' : ''}" data-chk="${cid}"><input type="checkbox" ${ck ? 'checked' : ''}><span class="chk-txt">${c.text}</span></li>`;
    }).join('');

    const actionBtns = r.isCustom
      ? `<button type="button" class="icon-btn primary" id="hero-cook-btn">Start Cook Mode</button><button type="button" class="icon-btn" id="hero-specs-btn">Device &amp; Alts</button><button type="button" class="icon-btn" id="copy-markdown">Copy Markdown</button><button type="button" class="icon-btn" id="hero-print-btn">Print</button><button type="button" class="icon-btn" id="edit-custom-recipe">Edit Recipe</button><button type="button" class="icon-btn" id="del-custom-recipe" style="color:#f87171;">Delete</button>`
      : `<button type="button" class="icon-btn primary" id="hero-cook-btn">Start Cook Mode</button><button type="button" class="icon-btn" id="hero-specs-btn">Devices &amp; Alts</button><button type="button" class="icon-btn" id="copy-markdown">Copy Markdown</button><button type="button" class="icon-btn" id="hero-print-btn">Print</button><button type="button" class="icon-btn" id="clone-to-custom">Clone to Custom</button>`;

    return `
      <section class="editorial-hero">
        <div>
          <div class="kicker">${r.kicker}</div>
          <h1>${r.title}</h1>
          <p class="hero-sub">${r.subtitle}</p>
          <div class="spec-row">
            <span class="spec-chip">Prep ${formatHuman(prepSec)}</span>
            <span class="spec-chip">Execute ${formatHuman(cookSec)}</span>
            <span class="spec-chip">Yield ${r.yieldText}</span>
            ${!r.isCustom ? `<span class="spec-chip ${r.impacts.length ? 'adapted' : ''}">${r.impacts.length ? `${r.impacts.length} Swaps Active` : `Standard · ${scale}×`}</span>` : `<span class="spec-chip">Scale ${scale}×</span>`}
            ${actionBtns}
          </div>
        </div>
        <div class="hero-visual">${r.heroSvg}</div>
      </section>

      ${activeSetupStrip}
      ${configHtml}

      <div class="split-layout">
        <aside class="sticky-rail">
          <section class="panel">
            <div class="panel-head"><h2>Ingredients</h2><span class="panel-tag">${scale}× Batch</span></div>
            <div class="rail-controls">
              <div class="rail-row">
                <span class="rail-row-label">Scale</span>
                <div class="seg-pills">
                  ${[0.5, 1, 2, 3].map(sc => `<button type="button" class="seg-btn ${scale === sc ? 'active' : ''}" data-scale="${sc}">${sc}×</button>`).join('')}
                  <div class="scale-stepper" aria-label="Custom batch scale">
                    <button type="button" class="seg-btn" id="scale-dec" title="Decrease scale by 0.25x" aria-label="Decrease scale">−</button>
                    <span class="scale-val">${scale}×</span>
                    <button type="button" class="seg-btn" id="scale-inc" title="Increase scale by 0.25x" aria-label="Increase scale">+</button>
                  </div>
                </div>
              </div>
              ${!r.isCustom ? `
                <div class="rail-row">
                  <span class="rail-row-label">Units</span>
                  <div class="seg-pills">
                    <button type="button" class="seg-btn ${state.units === 'metric' ? 'active' : ''}" data-unit="metric">g/ml</button>
                    <button type="button" class="seg-btn ${state.units === 'us' ? 'active' : ''}" data-unit="us">Cups</button>
                    <button type="button" class="seg-btn ${state.units === 'both' ? 'active' : ''}" data-unit="both">Both</button>
                  </div>
                </div>` : ''}
            </div>
            <ul class="checklist">${ingList}</ul>
          </section>
          <section class="panel">
            <div class="panel-head"><h2>Equipment</h2><button type="button" class="seg-btn" id="rail-specs-btn">Alts ↗</button></div>
            <ul class="checklist">${eqList}</ul>
          </section>
        </aside>

        <div class="main-col">
          <section class="panel">
            <div class="panel-head"><h2>Phase 1 · Preparation</h2><span class="panel-tag">${formatHuman(prepSec)}</span></div>
            <div class="step-list">${r.prepSteps.map((s, i) => renderStepCard(vid, 'ps', i + 1, s)).join('')}</div>
          </section>
          <section class="panel">
            <div class="panel-head"><h2>Phase 2 · Execution</h2><span class="panel-tag">${formatHuman(cookSec)}</span></div>
            <div class="step-list">${r.cookSteps.map((s, i) => renderStepCard(vid, 'cs', i + 1, s)).join('')}</div>
            <div class="callout-tip"><strong>Chef's Note:</strong> ${r.tip}</div>
          </section>
          <section class="panel">
            <div class="panel-head"><h2>Phase 3 · Kitchen Reset</h2><span class="panel-tag">Cleanup</span></div>
            <ul class="checklist">${clList}</ul>
          </section>
        </div>
      </div>
    `;
  }

  function renderReferenceView() {
    return `
      <section class="editorial-hero">
        <div>
          <div class="kicker">Visual Reference &amp; Troubleshooting</div>
          <h1>Technique Aids, Heat Calibration &amp; Fixes</h1>
          <p class="hero-sub">All key rules from your recipe notes: cheese emulsification, acid timing, moisture barriers, osmosis salt-squeezing, and voice/keyboard shortcuts.</p>
          <div class="spec-row">
            <span class="spec-chip">8 Animated Diagrams</span>
            <span class="spec-chip">Voice Commands</span>
            <span class="spec-chip">Troubleshooting</span>
          </div>
        </div>
        <div class="hero-visual">
          <svg width="124" height="124" viewBox="0 0 124 124" fill="none" class="anim-float">
            <circle cx="62" cy="62" r="52" stroke="rgba(234,88,12,0.35)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
            <rect x="24" y="26" width="76" height="72" rx="10" fill="#ea580c" opacity="0.14" stroke="#ea580c" stroke-width="2"/>
            <line x1="36" y1="46" x2="88" y2="46" stroke="#f97316" stroke-width="2.5" stroke-linecap="round" class="anim-sweep"/>
            <line x1="36" y1="62" x2="76" y2="62" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="36" y1="78" x2="66" y2="78" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </div>
      </section>

      <div class="ref-grid">
        <section class="panel">
          <div class="panel-head"><h2>Heat Calibration</h2><span class="panel-tag">Stove &amp; Oven</span></div>
          <div class="table-scroll"><table class="ref-table">
            <thead><tr><th>Setting</th><th>Visual Cue</th><th>Used For</th></tr></thead>
            <tbody>
              <tr><td><strong>Lowest Heat</strong></td><td>Tiny rim shimmer; zero bubbling</td><td>Melting Amul + cheddar cheese</td></tr>
              <tr><td><strong>Low + Lid</strong></td><td>Gentle trapped steam</td><td>Cheese toast melt; rösti steaming</td></tr>
              <tr><td><strong>Med-Low</strong></td><td>Butter foams gently without browning</td><td>Sautéing garlic, onions, maida roux</td></tr>
              <tr><td><strong>180°C Air Fryer</strong></td><td>Golden-brown cheese spots</td><td>Open veggie cheese toast (4–5m)</td></tr>
            </tbody>
          </table></div>
        </section>

        <section class="panel">
          <div class="panel-head"><h2>Shortcuts &amp; Voice Commands</h2><span class="panel-tag">Hands-Free</span></div>
          <div class="table-scroll"><table class="ref-table">
            <thead><tr><th>Key</th><th>Action</th><th>Voice Phrase</th></tr></thead>
            <tbody>
              <tr><td><span class="kbd">G</span></td><td>Open Guided Cook Mode</td><td><em>"Next step" / "Previous"</em></td></tr>
              <tr><td><span class="kbd">Space</span></td><td>Start / Pause active timer</td><td><em>"Start timer" / "Pause"</em></td></tr>
              <tr><td><span class="kbd">Enter</span></td><td>Verify active step</td><td><em>"Mark done" / "Add 30"</em></td></tr>
              <tr><td><span class="kbd">F</span> / <span class="kbd">D</span></td><td>Focus Mode / Dark Theme</td><td><em>"Exit" (closes Cook Mode)</em></td></tr>
            </tbody>
          </table></div>
        </section>
      </div>

      <section class="panel" style="margin-bottom:1.2rem;">
        <div class="panel-head"><h2>Core Technique Visual Aids (Animated)</h2><span class="panel-tag">14 Key Cues</span></div>
        <div class="ref-grid" style="margin-bottom:0;">
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.grate.svg}</div><div class="visual-aid-text">${AIDS.grate.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.roux.svg}</div><div class="visual-aid-text">${AIDS.roux.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.acidTiming.svg}</div><div class="visual-aid-text">${AIDS.acidTiming.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.pastaWater.svg}</div><div class="visual-aid-text">${AIDS.pastaWater.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.preToast.svg}</div><div class="visual-aid-text">${AIDS.preToast.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.lidSteam.svg}</div><div class="visual-aid-text">${AIDS.lidSteam.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.saltSqueeze.svg}</div><div class="visual-aid-text">${AIDS.saltSqueeze.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.rostiSeal.svg}</div><div class="visual-aid-text">${AIDS.rostiSeal.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.pith.svg}</div><div class="visual-aid-text">${AIDS.pith.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.simmer.svg}</div><div class="visual-aid-text">${AIDS.simmer.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.nappe.svg}</div><div class="visual-aid-text">${AIDS.nappe.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.dice6mm.svg}</div><div class="visual-aid-text">${AIDS.dice6mm.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.steamCurve.svg}</div><div class="visual-aid-text">${AIDS.steamCurve.text}</div></div>
          <div class="visual-aid"><div class="visual-aid-svg">${AIDS.sandwich.svg}</div><div class="visual-aid-text">${AIDS.sandwich.text}</div></div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head"><h2>Troubleshooting Matrix</h2><span class="panel-tag">Quick Fixes</span></div>
        <div class="table-scroll"><table class="ref-table">
          <thead><tr><th>Symptom</th><th>Cause</th><th>Fix</th></tr></thead>
          <tbody>
            <tr><td><strong>Cheese dip curdles or separates</strong></td><td>Vinegar from pickled jalapeños/paprika added to hot milk, or heat too high</td><td>Always fold pickled toppings in OFF-HEAT; melt cheese on lowest setting.</td></tr>
            <tr><td><strong>Dip turns rubbery as it cools</strong></td><td>Melted cheese without liquid or roux</td><td>Use 1/2 tsp maida roux + 1/4 cup milk; whisk in 1 tbsp warm milk to loosen.</td></tr>
            <tr><td><strong>Cheese toast turns soggy</strong></td><td>Wet jalapeño brine or un-toasted bread under veggies</td><td>Pat jalapeños dry on paper towel, pre-toast top side 1–2m, uncover final 1m.</td></tr>
            <tr><td><strong>Rösti is soggy or falls apart</strong></td><td>Water left in raw grated potatoes</td><td>Toss with 1/4 tsp salt in Step 1 for 2 min, then twist dry in a towel.</td></tr>
            <tr><td><strong>Pink sauce slides off pasta</strong></td><td>Missing starch emulsion</td><td>Toss pasta with 1/4 cup reserved starchy pasta water.</td></tr>
            <tr><td><strong>Cranberry compote tastes bitter</strong></td><td>White citrus pith or high-heat boil</td><td>Remove peel immediately; stir in 1 tsp sugar + tiny pinch of salt.</td></tr>
            <tr><td><strong>Waffles turn soggy after baking</strong></td><td>Stacked on a flat plate while hot</td><td>Re-crisp 60 s in hot iron or toaster, then rest single-layer on wire rack.</td></tr>
            <tr><td><strong>Kuvings mint leaves not pressing</strong></td><td>Dropped alone on top of auger</td><td>Follow immediately with 2 firm watermelon chunks to push leaves through.</td></tr>
          </tbody>
        </table></div>
      </section>
    `;
  }

  // ---------------------------------------------------------
  // MASTER RENDER & EVENT BINDING
  // ---------------------------------------------------------
  function renderAll() {
    applyThemeAndChrome();
    renderHeaderTabs();
    const root = document.getElementById('app-root');

    if (state.view === 'hub') root.innerHTML = renderHubView();
    else if (state.view === 'ref') root.innerHTML = renderReferenceView();
    else root.innerHTML = renderRecipeView(state.view);

    function bindRolodexStageAndIndex() {
      const stage = document.getElementById('rolodex-stage');
      const indexBox = document.querySelector('.rolodex-index');
      if (!stage) return;
      stage.querySelectorAll('[data-open-view]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.openView)));
      stage.querySelectorAll('[data-quick-cook]').forEach(b => b.addEventListener('click', () => {
        switchView(b.dataset.quickCook);
        openCookMode();
      }));
      stage.querySelectorAll('[data-rolodex-jump]').forEach(b => b.addEventListener('click', () => {
        const target = parseInt(b.dataset.rolodexJump, 10) || 0;
        rolodexDir = target >= rolodexIdx ? 'next' : 'prev';
        rolodexIdx = target; vibrate(10); updateRolodexOnly(); rolodexDir = null;
      }));
      if (indexBox) {
        indexBox.querySelectorAll('[data-rolodex-jump]').forEach(b => b.addEventListener('click', () => {
          const target = parseInt(b.dataset.rolodexJump, 10) || 0;
          rolodexDir = target >= rolodexIdx ? 'next' : 'prev';
          rolodexIdx = target; vibrate(10); updateRolodexOnly(); rolodexDir = null;
        }));
      }
      const rPrev = document.getElementById('rolodex-prev'), rNext = document.getElementById('rolodex-next');
      if (rPrev) rPrev.addEventListener('click', () => flipRolodex(-1));
      if (rNext) rNext.addEventListener('click', () => flipRolodex(1));
    }

    function updateRolodexOnly() {
      const stage = document.getElementById('rolodex-stage');
      const indexBox = document.querySelector('.rolodex-index');
      if (!stage || !indexBox) return renderAll();
      const { stageHtml, indexHtml } = buildRolodexStageAndIndex();
      stage.innerHTML = stageHtml;
      indexBox.innerHTML = indexHtml;
      bindRolodexStageAndIndex();
      const activeIdxBtn = indexBox.querySelector('.rolodex-idx-btn.active');
      if (activeIdxBtn && activeIdxBtn.scrollIntoView) {
        activeIdxBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }

    function flipRolodex(delta) {
      const c = getRolodexCards();
      if (!c.length) return;
      rolodexDir = delta > 0 ? 'next' : 'prev';
      rolodexIdx = (rolodexIdx + delta + c.length) % c.length;
      vibrate(10);
      updateRolodexOnly();
      rolodexDir = null;
    }

    root.querySelectorAll('[data-open-view]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.openView)));
    root.querySelectorAll('[data-rolodex-cat]').forEach(b => b.addEventListener('click', () => {
      rolodexCat = b.dataset.rolodexCat; rolodexIdx = 0; rolodexDir = 'next'; vibrate(10);
      root.querySelectorAll('[data-rolodex-cat]').forEach(btn => btn.classList.toggle('active', btn.dataset.rolodexCat === rolodexCat));
      updateRolodexOnly(); rolodexDir = null;
    }));
    const rSearch = document.getElementById('rolodex-search');
    if (rSearch) {
      rSearch.addEventListener('input', (e) => {
        rolodexQuery = e.target.value; rolodexIdx = 0; rolodexDir = null; updateRolodexOnly();
      });
    }
    bindRolodexStageAndIndex();

    const rStage = document.getElementById('rolodex-stage');
    if (rStage) {
      let lastWheelAt = 0;
      rStage.addEventListener('wheel', (e) => {
        const c = getRolodexCards();
        if (c.length <= 1) return;
        e.preventDefault();
        const now = Date.now();
        if (now - lastWheelAt < 120) return;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (Math.abs(delta) < 4) return;
        lastWheelAt = now;
        flipRolodex(delta > 0 ? 1 : -1);
      }, { passive: false });

      let touchStartX = null;
      rStage.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      rStage.addEventListener('touchmove', (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].screenX - touchStartX;
        const fc = document.getElementById('rolodex-front-card');
        if (fc && Math.abs(dx) > 6) {
          const clamped = Math.max(-70, Math.min(70, dx * 0.45));
          fc.style.transition = 'none';
          fc.style.transform = `translateY(28px) translateX(${clamped}px) rotate(${clamped * 0.04}deg)`;
        }
      }, { passive: true });
      rStage.addEventListener('touchend', (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].screenX - touchStartX;
        touchStartX = null;
        const fc = document.getElementById('rolodex-front-card');
        if (fc) { fc.style.transition = ''; fc.style.transform = ''; }
        if (Math.abs(dx) > 45) flipRolodex(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    const heroCookBtn = document.getElementById('hero-cook-btn');
    if (heroCookBtn) heroCookBtn.addEventListener('click', openCookMode);
    ['hero-specs-btn', 'open-specs-strip', 'rail-specs-btn'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => openSpecsModal(state.view));
    });
    root.querySelectorAll('[data-open-specs]').forEach(b => b.addEventListener('click', () => openSpecsModal(state.view)));

    root.querySelectorAll('[data-combo]').forEach(b => b.addEventListener('click', () => {
      state.shopPicks = b.dataset.combo.split(',');
      saveState();
      renderShoppingModal();
      openDialog(shopModal);
    }));

    const hubMgrBtn = document.getElementById('hub-manage-btn');
    if (hubMgrBtn) hubMgrBtn.addEventListener('click', () => openManagerModal(null));

    const copyMdBtn = document.getElementById('copy-markdown');
    if (copyMdBtn) {
      copyMdBtn.addEventListener('click', async () => {
        const r = getRecipe(state.view), scale = state.scales[state.view] || 1;
        if (!r) return;
        const md = [
          `# ${r.title} (${scale}x)`,
          r.subtitle ? `_${r.subtitle}_` : '',
          `**Yield:** ${r.yieldText}`,
          '',
          '## Ingredients',
          ...r.ingredients.map(i => `- ${formatQty(i, scale)} ${i.text}`),
          '',
          '## Preparation',
          ...r.prepSteps.map((s, idx) => `${idx + 1}. **${s.title}** (${s.setting}): ${s.desc}`),
          '',
          '## Cooking',
          ...r.cookSteps.map((s, idx) => `${idx + 1}. **${s.title}** (${s.setting}): ${s.desc}`),
          '',
          `> **Chef's Note:** ${r.tip}`
        ].filter(Boolean).join('\n');
        try { await navigator.clipboard.writeText(md); showToast('Copied recipe as Markdown!'); }
        catch (e) { showToast('Clipboard unavailable.'); }
      });
    }

    const heroPrintBtn = document.getElementById('hero-print-btn');
    if (heroPrintBtn) heroPrintBtn.addEventListener('click', () => window.print());

    const cloneBtn = document.getElementById('clone-to-custom');
    if (cloneBtn) {
      cloneBtn.addEventListener('click', () => {
        const r = getRecipe(state.view), scale = state.scales[state.view] || 1;
        if (!r) return;
        const newId = 'c_' + Date.now().toString(36);
        const vObj = getAllViews().find(v => v.id === state.view);
        state.customRecipes.push({
          id: newId,
          title: `${r.title} (Custom)`,
          kicker: r.kicker,
          yieldText: r.yieldText,
          accent: vObj ? vObj.accent : '#b45309',
          subtitle: r.subtitle,
          ingredients: r.ingredients.map(i => ({ qty: formatQty(i, scale), text: i.text })),
          prepSteps: r.prepSteps.map(s => ({ title: s.title, seconds: s.seconds, desc: s.desc })),
          cookSteps: r.cookSteps.map(s => ({ title: s.title, seconds: s.seconds, desc: s.desc })),
          tip: r.tip
        });
        saveState();
        switchView(newId);
        showToast('Cloned to Custom Recipe! Click Edit Recipe to customize.');
      });
    }

    const editCustomBtn = document.getElementById('edit-custom-recipe');
    if (editCustomBtn) {
      editCustomBtn.addEventListener('click', () => openManagerModal(state.view));
    }

    const delCustomBtn = document.getElementById('del-custom-recipe');
    if (delCustomBtn) {
      delCustomBtn.addEventListener('click', () => {
        lastUndoSnapshot = JSON.stringify(state);
        state.customRecipes = state.customRecipes.filter(x => x.id !== state.view);
        switchView('hub');
        showToast('Custom recipe deleted.', true);
        announce('Custom recipe deleted');
      });
    }

    const cfgToggle = document.getElementById('config-toggle');
    if (cfgToggle) {
      cfgToggle.addEventListener('click', () => {
        state.configOpen = !state.configOpen; saveState();
        document.getElementById('config-bar').classList.toggle('expanded', state.configOpen);
        cfgToggle.querySelector('.config-summary-meta:last-child').textContent = state.configOpen ? 'Hide ▲' : 'Edit Swaps & Presets ▼';
      });
    }

    root.querySelectorAll('[data-load-builtin]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = BUILTIN_PRESETS[state.view][parseInt(btn.dataset.loadBuiltin, 10)];
        state.selections[state.view] = Object.assign({}, p.sel); state.scales[state.view] = p.scale;
        vibrate(14); saveState(); renderAll(); showToast(`Loaded preset: ${p.name}`);
      });
    });

    root.querySelectorAll('[data-load-custom]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.dataset.delCustom !== undefined) {
          e.stopPropagation(); state.customPresets[state.view].splice(parseInt(e.target.dataset.delCustom, 10), 1);
          saveState(); renderAll(); return showToast('Preset deleted.');
        }
        const p = state.customPresets[state.view][parseInt(btn.dataset.loadCustom, 10)];
        state.selections[state.view] = Object.assign({}, p.sel); state.scales[state.view] = p.scale;
        vibrate(14); saveState(); renderAll(); showToast(`Loaded preset: ${p.name}`);
      });
    });

    const savePresetBtn = document.getElementById('save-preset-btn');
    if (savePresetBtn) {
      savePresetBtn.addEventListener('click', () => {
        const name = prompt('Name this preset:');
        if (!name || !name.trim()) return;
        state.customPresets[state.view].push({ name: name.trim().slice(0, 28), scale: state.scales[state.view], sel: Object.assign({}, state.selections[state.view]) });
        saveState(); renderAll(); showToast(`Saved preset: ${name.trim()}`);
      });
    }

    root.querySelectorAll('[data-cfg-g]').forEach(btn => btn.addEventListener('click', () => handleIngredientSwap(state.view, btn.dataset.cfgG, btn.dataset.cfgV, btn.textContent)));
    function setRecipeScale(newScale) {
      const clamped = Math.round(Math.min(8, Math.max(0.25, newScale)) * 100) / 100;
      state.scales[state.view] = clamped;
      vibrate(10); saveState(); renderAll();
      announce(`Batch scale updated to ${clamped}x`);
    }
    root.querySelectorAll('[data-scale]').forEach(btn => btn.addEventListener('click', () => setRecipeScale(parseFloat(btn.dataset.scale))));
    const sDec = document.getElementById('scale-dec'), sInc = document.getElementById('scale-inc');
    if (sDec) sDec.addEventListener('click', () => setRecipeScale((state.scales[state.view] || 1) - 0.25));
    if (sInc) sInc.addEventListener('click', () => setRecipeScale((state.scales[state.view] || 1) + 0.25));
    root.querySelectorAll('[data-unit]').forEach(btn => btn.addEventListener('click', () => { state.units = btn.dataset.unit; saveState(); renderAll(); }));

    root.querySelectorAll('li[data-chk]').forEach(li => {
      const id = li.dataset.chk, cb = li.querySelector('input[type="checkbox"]');
      li.addEventListener('click', (e) => {
        if (e.target !== cb) cb.checked = !cb.checked;
        li.classList.toggle('checked', cb.checked);
        state.checks[id] = cb.checked; vibrate(8); saveState(); updateHeaderProgress();
      });
      if (id.includes('_ing_')) {
        const keywords = li.textContent.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !['tbsp','cups','cup','fresh','finely','grated','chopped','diced','melted','warm','room','temp','extra','salt','water'].includes(w));
        li.addEventListener('mouseenter', () => {
          document.querySelectorAll('.step-card').forEach(card => {
            const txt = card.textContent.toLowerCase();
            if (keywords.some(k => txt.includes(k))) card.classList.add('ing-highlight');
          });
        });
        li.addEventListener('mouseleave', () => {
          document.querySelectorAll('.step-card.ing-highlight').forEach(card => card.classList.remove('ing-highlight'));
        });
      }
    });

    root.querySelectorAll('.done-btn[data-sid]').forEach(btn => {
      const sid = btn.dataset.sid, card = btn.closest('.step-card');
      btn.addEventListener('click', () => {
        const next = !state.steps[sid]; state.steps[sid] = next;
        btn.classList.toggle('is-done', next); card.classList.toggle('done', next);
        btn.textContent = next ? 'Verified' : 'Mark Done';
        vibrate(next ? [15, 30, 15] : 10); saveState(); updateHeaderProgress();
        if (next && state.focusMode) updateFocusHighlight(true);
      });
    });

    root.querySelectorAll('.timer-module[data-tid]').forEach(box => {
      const tid = box.dataset.tid, t = state.timers[tid]; if (!t) return;
      renderTimerDOM(t);
      box.querySelector('[data-act="toggle"]').addEventListener('click', () => toggleTimer(tid));
      box.querySelector('[data-act="add30"]').addEventListener('click', () => addTimer30(tid));
      box.querySelector('[data-act="reset"]').addEventListener('click', () => resetTimer(tid));
    });

    flashedStepIds.clear();
    updateHeaderProgress();
  }

  function showTimerAlert(t) {
    alertTimerId = t.id;
    const banner = document.getElementById('timer-alert-banner');
    const txt = document.getElementById('timer-alert-text');
    if (txt) txt.textContent = `Complete: ${t.label}`;
    if (banner) banner.classList.add('open');
    announce(`Timer complete: ${t.label}`);
    if ('Notification' in window && Notification.permission === 'granted') {
      try { new Notification('Kitchen Studio Timer', { body: `${t.label} is complete!` }); } catch (e) {}
    }
  }
  const alertAddBtn = document.getElementById('timer-alert-add60');
  const alertDismissBtn = document.getElementById('timer-alert-dismiss');
  if (alertAddBtn) alertAddBtn.addEventListener('click', () => {
    document.getElementById('timer-alert-banner').classList.remove('open');
    if (alertTimerId && state.timers[alertTimerId]) {
      const t = state.timers[alertTimerId];
      t.remainingMs = 60000; t.totalSec = Math.max(t.totalSec, 60); t.done = false; t.running = true; t.endAt = Date.now() + 60000;
      saveState(); renderTimerDOM(t);
    }
  });
  if (alertDismissBtn) alertDismissBtn.addEventListener('click', () => {
    document.getElementById('timer-alert-banner').classList.remove('open');
  });

  // Global 250ms Drift-Free Ticker
  setInterval(() => {
    const now = Date.now(), dockChips = [];
    let dirty = false, minRun = null;
    Object.values(state.timers).forEach(t => {
      if (t.running && t.endAt) {
        const rem = t.endAt - now;
        if (rem <= 0) {
          t.remainingMs = 0; t.running = false; t.endAt = null; t.done = true; dirty = true;
          playChime(); vibrate([70, 50, 70]); speakAlert(`${t.label} complete.`); showToast(`Timer complete: ${t.label}`);
          showTimerAlert(t);
        } else {
          t.remainingMs = rem;
          if (!minRun || rem < minRun.remainingMs) minRun = t;
        }
        renderTimerDOM(t);
      }
      if (t.running || t.done) {
        dockChips.push(`<button type="button" class="dock-chip ${t.done ? 'done' : ''}" data-jump-tid="${t.id}" data-jump-view="${t.view}">${t.short} · ${formatMMSS(t.remainingMs)}</button>`);
      }
    });
    const nextTitle = minRun ? `(${formatMMSS(minRun.remainingMs)}) ${minRun.short} — Kitchen Studio` : BASE_TITLE;
    if (document.title !== nextTitle) document.title = nextTitle;
    if (dirty) saveState();
    const chipsHtml = dockChips.join('');
    if (cookModeOpen) {
      const steps = getCurrentViewSteps();
      const cur = steps[cookStepIndex];
      const otherEl = document.getElementById('cook-other-timers');
      if (otherEl && cur) {
        const others = Object.values(state.timers).filter(x => (x.running || x.done) && x.id !== cur.tid);
        otherEl.style.display = others.length ? 'flex' : 'none';
        otherEl.innerHTML = others.map(x => `<span class="dock-chip ${x.done ? 'done' : ''}">${x.short} · ${formatMMSS(x.remainingMs)}</span>`).join('');
      }
    }
    if (chipsHtml !== lastDockHtml) {
      lastDockHtml = chipsHtml;
      const dock = document.getElementById('timer-dock');
      const mobBar = document.getElementById('mobile-timer-bar');
      dock.innerHTML = chipsHtml;
      if (mobBar) {
        mobBar.innerHTML = chipsHtml;
        mobBar.classList.toggle('has-timers', dockChips.length > 0);
      }
      [dock, mobBar].filter(Boolean).forEach(container => {
        container.querySelectorAll('[data-jump-tid]').forEach(chip => {
          chip.addEventListener('click', () => {
            const v = chip.dataset.jumpView, tid = chip.dataset.jumpTid;
            if (state.view !== v) switchView(v);
            setTimeout(() => { const el = document.querySelector(`.timer-module[data-tid="${tid}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 40);
          });
        });
      });
    }
  }, 250);

  // Recipe Manager Modal Wiring (Row Builder + Quick Paste + Duplicate-Safe Import)
  const mgrModal = document.getElementById('manager-modal');
  let editingCustomId = null, mgrMode = 'rows', pendingImport = null;

  function addIngRow(qty, text) {
    const row = document.createElement('div');
    row.className = 'builder-row ing';
    row.innerHTML = `<input class="form-input b-ing-q" placeholder="Qty (e.g. 1 cup)" value="${escapeHtml(qty || '')}" /><input class="form-input b-ing-t" placeholder="Ingredient" value="${escapeHtml(text || '')}" /><button type="button" class="builder-del" title="Remove row" aria-label="Remove ingredient">×</button>`;
    row.querySelector('.builder-del').addEventListener('click', () => row.remove());
    document.getElementById('mgr-ing-rows').appendChild(row);
  }

  function addStepRow(containerId, title, seconds, desc) {
    const row = document.createElement('div');
    row.className = 'builder-row step';
    row.innerHTML = `<input class="form-input b-step-t" placeholder="Step title" value="${escapeHtml(title || '')}" /><input type="number" min="5" step="5" class="form-input b-step-s" placeholder="Secs" value="${seconds ? escapeHtml(String(seconds)) : '120'}" /><input class="form-input b-step-desc" placeholder="Instruction" value="${escapeHtml(desc || '')}" /><button type="button" class="builder-del" title="Remove row" aria-label="Remove step">×</button>`;
    row.querySelector('.builder-del').addEventListener('click', () => row.remove());
    document.getElementById(containerId).appendChild(row);
  }

  function syncRowsToTextareas() {
    const ings = Array.from(document.querySelectorAll('#mgr-ing-rows .builder-row')).map(r => {
      const q = r.querySelector('.b-ing-q').value.trim(), t = r.querySelector('.b-ing-t').value.trim();
      return t ? `${q || 'To taste'} | ${t}` : '';
    }).filter(Boolean);
    const readSteps = (id) => Array.from(document.querySelectorAll(`#${id} .builder-row`)).map(r => {
      const t = r.querySelector('.b-step-t').value.trim(), s = parseInt(r.querySelector('.b-step-s').value, 10) || 120, d = r.querySelector('.b-step-desc').value.trim();
      return (t || d) ? `${t || 'Step'} | ${s} | ${d || t}` : '';
    }).filter(Boolean);
    document.getElementById('mgr-ings').value = ings.join('\n');
    document.getElementById('mgr-prep').value = readSteps('mgr-prep-rows').join('\n');
    document.getElementById('mgr-cook').value = readSteps('mgr-cook-rows').join('\n');
  }

  function syncTextareasToRows() {
    document.getElementById('mgr-ing-rows').innerHTML = '';
    document.getElementById('mgr-prep-rows').innerHTML = '';
    document.getElementById('mgr-cook-rows').innerHTML = '';
    const parseLines = (id) => document.getElementById(id).value.split('\n').map(l => l.trim()).filter(Boolean);
    const ings = parseLines('mgr-ings');
    if (ings.length) ings.forEach(l => { const [q, t] = l.includes('|') ? l.split('|').map(x => x.trim()) : ['To taste', l]; addIngRow(q, t); });
    else addIngRow('', '');
    const fillSteps = (taId, boxId) => {
      const lines = parseLines(taId);
      if (lines.length) lines.forEach(l => { const p = l.split('|').map(x => x.trim()); addStepRow(boxId, p[0], parseInt(p[1], 10) || 120, p[2] || p[0]); });
      else addStepRow(boxId, '', 120, '');
    };
    fillSteps('mgr-prep', 'mgr-prep-rows');
    fillSteps('mgr-cook', 'mgr-cook-rows');
  }

  function setMgrMode(mode) {
    if (mode === mgrMode) return;
    if (mgrMode === 'rows') syncRowsToTextareas();
    else syncTextareasToRows();
    mgrMode = mode;
    document.getElementById('mgr-tab-rows').classList.toggle('active', mode === 'rows');
    document.getElementById('mgr-tab-paste').classList.toggle('active', mode === 'paste');
    document.getElementById('mgr-rows-wrap').style.display = mode === 'rows' ? 'flex' : 'none';
    document.getElementById('mgr-paste-wrap').style.display = mode === 'paste' ? 'flex' : 'none';
  }
  document.getElementById('mgr-tab-rows').addEventListener('click', () => setMgrMode('rows'));
  document.getElementById('mgr-tab-paste').addEventListener('click', () => setMgrMode('paste'));
  document.getElementById('mgr-add-ing').addEventListener('click', () => addIngRow('', ''));
  document.getElementById('mgr-add-prep').addEventListener('click', () => addStepRow('mgr-prep-rows', '', 120, ''));
  document.getElementById('mgr-add-cook').addEventListener('click', () => addStepRow('mgr-cook-rows', '', 180, ''));

  function openManagerModal(editId) {
    editingCustomId = editId || null;
    pendingImport = null;
    document.getElementById('mgr-import-confirm').style.display = 'none';
    const saveBtn = document.getElementById('mgr-save');
    if (editingCustomId) {
      const cr = state.customRecipes.find(x => x.id === editingCustomId);
      if (cr) {
        document.getElementById('mgr-title').value = cr.title || '';
        document.getElementById('mgr-kicker').value = cr.kicker || '';
        document.getElementById('mgr-yield').value = cr.yieldText || '';
        document.getElementById('mgr-accent').value = cr.accent || '#f59e0b';
        document.getElementById('mgr-sub').value = cr.subtitle || '';
        document.getElementById('mgr-ings').value = (cr.ingredients || []).map(i => `${i.qty} | ${i.text}`).join('\n');
        document.getElementById('mgr-prep').value = (cr.prepSteps || []).map(s => `${s.title} | ${s.seconds} | ${s.desc}`).join('\n');
        document.getElementById('mgr-cook').value = (cr.cookSteps || []).map(s => `${s.title} | ${s.seconds} | ${s.desc}`).join('\n');
        document.getElementById('mgr-tip').value = cr.tip || '';
        saveBtn.textContent = 'Save Changes';
      }
    } else {
      ['mgr-title','mgr-kicker','mgr-yield','mgr-sub','mgr-ings','mgr-prep','mgr-cook','mgr-tip'].forEach(id => { document.getElementById(id).value = ''; });
      saveBtn.textContent = '+ Add Recipe to Studio';
    }
    syncTextareasToRows();
    openDialog(mgrModal, document.getElementById('mgr-title'));
  }

  document.getElementById('manage-btn').addEventListener('click', () => openManagerModal(null));
  document.getElementById('mgr-close').addEventListener('click', () => closeDialog(mgrModal));
  mgrModal.addEventListener('click', (e) => { if (e.target === mgrModal) closeDialog(mgrModal); });

  document.getElementById('mgr-save').addEventListener('click', () => {
    if (mgrMode === 'rows') syncRowsToTextareas();
    const title = document.getElementById('mgr-title').value.trim();
    if (!title) return showToast('Please enter a recipe title.');
    const parseLines = (txt) => txt.split('\n').map(l => l.trim()).filter(Boolean);
    const ingredients = parseLines(document.getElementById('mgr-ings').value).map(l => {
      const [qty, text] = l.includes('|') ? l.split('|').map(x => x.trim()) : ['To taste', l];
      return { qty, text };
    });
    const parseSteps = (txt) => parseLines(txt).map(l => {
      const parts = l.split('|').map(x => x.trim());
      return { title: parts[0] || 'Step', seconds: parseInt(parts[1], 10) || 120, desc: parts[2] || parts[0] };
    });
    const payload = {
      id: editingCustomId || ('c_' + Date.now().toString(36)),
      title,
      kicker: document.getElementById('mgr-kicker').value.trim() || 'Custom Recipe',
      yieldText: document.getElementById('mgr-yield').value.trim() || '2 servings',
      accent: document.getElementById('mgr-accent').value,
      subtitle: document.getElementById('mgr-sub').value.trim(),
      ingredients: ingredients.length ? ingredients : [{ qty: '1', text: 'Main ingredient' }],
      prepSteps: parseSteps(document.getElementById('mgr-prep').value),
      cookSteps: parseSteps(document.getElementById('mgr-cook').value),
      tip: document.getElementById('mgr-tip').value.trim()
    };
    if (editingCustomId) {
      const idx = state.customRecipes.findIndex(x => x.id === editingCustomId);
      if (idx >= 0) state.customRecipes[idx] = payload;
    } else {
      state.customRecipes.push(payload);
    }
    ['mgr-title','mgr-kicker','mgr-yield','mgr-sub','mgr-ings','mgr-prep','mgr-cook','mgr-tip'].forEach(id => { document.getElementById(id).value = ''; });
    closeDialog(mgrModal);
    switchView(payload.id);
    showToast(editingCustomId ? `Updated "${title}"!` : `Added "${title}" to your Recipe Studio!`);
    editingCustomId = null;
  });

  document.getElementById('mgr-export').addEventListener('click', () => {
    const data = JSON.stringify({ customRecipes: state.customRecipes, customPresets: state.customPresets }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'comfort-kitchen-recipes-backup.json';
    a.click();
    showToast('Exported JSON backup.');
  });

  document.getElementById('mgr-import').addEventListener('change', (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const recCount = Array.isArray(parsed.customRecipes) ? parsed.customRecipes.length : 0;
        const presetCount = parsed.customPresets ? Object.values(parsed.customPresets).reduce((a, x) => a + (Array.isArray(x) ? x.length : 0), 0) : 0;
        if (!recCount && !presetCount) return showToast('No recipes or presets found in backup.');
        pendingImport = parsed;
        document.getElementById('mgr-import-msg').textContent = `Found ${recCount} recipe(s) & ${presetCount} preset(s):`;
        document.getElementById('mgr-import-confirm').style.display = 'flex';
      } catch (err) { showToast('Invalid JSON backup file.'); }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('mgr-import-merge').addEventListener('click', () => {
    if (!pendingImport) return;
    if (Array.isArray(pendingImport.customRecipes)) {
      pendingImport.customRecipes.forEach(cr => {
        if (!cr || !cr.title) return;
        const idx = state.customRecipes.findIndex(x => x.id === cr.id);
        if (idx >= 0) state.customRecipes[idx] = cr;
        else state.customRecipes.push(cr);
      });
    }
    if (pendingImport.customPresets) state.customPresets = Object.assign(state.customPresets, pendingImport.customPresets);
    pendingImport = null; document.getElementById('mgr-import-confirm').style.display = 'none';
    saveState(); renderAll(); closeDialog(mgrModal);
    showToast('Merged backup into your studio!');
  });

  document.getElementById('mgr-import-replace').addEventListener('click', () => {
    if (!pendingImport) return;
    lastUndoSnapshot = JSON.stringify(state);
    if (Array.isArray(pendingImport.customRecipes)) state.customRecipes = pendingImport.customRecipes;
    if (pendingImport.customPresets) state.customPresets = Object.assign({}, pendingImport.customPresets);
    pendingImport = null; document.getElementById('mgr-import-confirm').style.display = 'none';
    saveState(); renderAll(); closeDialog(mgrModal);
    showToast('Replaced collection from backup.', true);
  });

  document.getElementById('mgr-import-cancel').addEventListener('click', () => {
    pendingImport = null;
    document.getElementById('mgr-import-confirm').style.display = 'none';
  });

  document.getElementById('mgr-autoformat').addEventListener('click', () => {
    const ingEl = document.getElementById('mgr-ings');
    const prepEl = document.getElementById('mgr-prep');
    const cookEl = document.getElementById('mgr-cook');
    ingEl.value = ingEl.value.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      if (l.includes('|')) return l;
      const m = l.match(/^((?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s*(?:cups?|tbsp|tsp|g|kg|ml|l|oz|lb|cloves?|slices?|cubes?|pieces?|pinch(?:es)?)?)\s+(.+)$/i);
      return m ? `${m[1].trim()} | ${m[2].trim()}` : `To taste | ${l}`;
    }).join('\n');
    const fmtStepBox = (txt) => txt.split('\n').map(l => l.trim()).filter(Boolean).map((l, idx) => {
      if (l.includes('|')) return l;
      const minM = l.match(/(\d+)\s*(?:mins?|minutes?)/i);
      const secM = l.match(/(\d+)\s*(?:secs?|seconds?)/i);
      const secs = minM ? parseInt(minM[1], 10) * 60 : (secM ? parseInt(secM[1], 10) : 120);
      const shortTitle = l.split(/[.,;:]/)[0].split(/\s+/).slice(0, 4).join(' ') || `Step ${idx + 1}`;
      return `${shortTitle} | ${secs} | ${l}`;
    }).join('\n');
    prepEl.value = fmtStepBox(prepEl.value);
    cookEl.value = fmtStepBox(cookEl.value);
    showToast('Formatted lines to studio pipe syntax.');
  });

  // Header, Sidebar & Overlay Controls
  const collapseBtn = document.getElementById('sidebar-collapse');
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      saveState();
      applyThemeAndChrome();
    });
  }
  document.getElementById('mobile-nav').addEventListener('change', (e) => switchView(e.target.value));
  document.getElementById('cook-mode-btn').addEventListener('click', openCookMode);
  document.getElementById('cook-close').addEventListener('click', closeCookMode);
  document.getElementById('cook-prev').addEventListener('click', () => { if (cookStepIndex > 0) { cookStepIndex--; vibrate(10); renderCookOverlay(); } });
  document.getElementById('cook-next').addEventListener('click', () => {
    const steps = getCurrentViewSteps();
    if (cookStepIndex < steps.length - 1) { cookStepIndex++; vibrate(10); renderCookOverlay(); }
    else closeCookMode();
  });
  document.getElementById('cook-verify').addEventListener('click', () => {
    const steps = getCurrentViewSteps(), item = steps[cookStepIndex]; if (!item) return;
    state.steps[item.sid] = !state.steps[item.sid]; vibrate([15, 30, 15]); saveState();
    if (state.steps[item.sid] && cookStepIndex < steps.length - 1) cookStepIndex++;
    renderCookOverlay();
  });
  document.getElementById('voice-btn').addEventListener('click', toggleVoiceCommands);
  const voiceModal = document.getElementById('voice-modal');
  const specsModal = document.getElementById('specs-modal');

  function openVoiceMenu() {
    const grid = document.getElementById('voice-cmd-grid');
    grid.innerHTML = VOICE_COMMANDS.map(cat => `
      <div class="voice-cat-card">
        <div class="voice-cat-title">${escapeHtml(cat.group)}</div>
        <div class="voice-chips">
          ${cat.items.map(it => `<button type="button" class="voice-chip" data-voice-cmd="${escapeHtml(it.phrase)}" title="Say: '${escapeHtml(it.say)}'">"${escapeHtml(it.say)}" → ${escapeHtml(it.label)}</button>`).join('')}
        </div>
      </div>
    `).join('');
    grid.querySelectorAll('[data-voice-cmd]').forEach(btn => btn.addEventListener('click', () => {
      const cmd = btn.dataset.voiceCmd;
      const heard = document.getElementById('voice-heard-txt');
      if (heard) heard.textContent = `Triggered: "${cmd}"`;
      closeDialog(voiceModal);
      executeVoiceCommand(cmd);
    }));
    syncVoiceButtons();
    openDialog(voiceModal);
  }
  document.getElementById('voice-menu-btn').addEventListener('click', openVoiceMenu);
  document.getElementById('voice-close').addEventListener('click', () => closeDialog(voiceModal));
  document.getElementById('voice-modal-toggle').addEventListener('click', toggleVoiceCommands);
  voiceModal.addEventListener('click', (e) => { if (e.target === voiceModal) closeDialog(voiceModal); });

  const cRead = document.getElementById('cook-read-btn');
  const cIngs = document.getElementById('cook-ings-btn');
  const cVoice = document.getElementById('cook-voice-btn');
  const cVoiceMenu = document.getElementById('cook-voice-menu-btn');
  if (cRead) cRead.addEventListener('click', readStepAloud);
  if (cIngs) cIngs.addEventListener('click', openIngPeek);
  if (cVoice) cVoice.addEventListener('click', toggleVoiceCommands);
  if (cVoiceMenu) cVoiceMenu.addEventListener('click', openVoiceMenu);

  function renderSpecsModalContent(vid) {
    const r = getRecipe(vid);
    if (!r) return;
    const sp = r.specs || { device: { defaultDevice: 'Standard Cookware', deviceCue: '', whenDefault: '', alternatives: [] }, choices: [] };
    document.getElementById('specs-modal-title').textContent = `${r.title} · Devices, Swaps & Specs`;
    const altHtml = (sp.device.alternatives && sp.device.alternatives.length)
      ? `<div class="specs-alt-grid">${sp.device.alternatives.map(a => `
          <div class="specs-alt-card">
            <strong>${escapeHtml(a.name)}</strong>
            <div style="color:var(--accent);font-size:0.74rem;font-weight:600;">Best when: ${escapeHtml(a.when)}</div>
            <div style="color:var(--text-secondary);line-height:1.42;">${escapeHtml(a.adjustment)}</div>
          </div>`).join('')}</div>`
      : '<p style="font-size:0.82rem;color:var(--text-secondary);">Standard pan or oven cooking applies.</p>';

    const choicesHtml = sp.choices.length
      ? sp.choices.map(c => {
          const grp = (OPTION_GROUPS[vid] || []).find(g => g.key === c.key);
          const pills = grp ? grp.options.map(o => `<button type="button" class="seg-btn ${c.selectedValue === o.value ? 'active' : ''}" data-spec-g="${c.key}" data-spec-v="${o.value}">${escapeHtml(o.label)}</button>`).join('') : '';
          return `
            <div class="specs-choice-row ${c.skipped ? 'disabled' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <strong>${escapeHtml(c.groupLabel)}: ${escapeHtml(c.selectedLabel)}</strong>
                <span class="panel-tag">${c.skipped ? 'Skipped' : (c.isDefault ? 'Default' : 'Adapted')}</span>
              </div>
              <div class="seg-pills">${pills}</div>
              <div style="font-size:0.8rem;color:var(--text);line-height:1.45;">${escapeHtml(c.spec)}</div>
              ${c.cue ? `<div style="font-size:0.75rem;color:var(--accent);font-family:var(--font-mono);">Cue: ${escapeHtml(c.cue)}</div>` : ''}
            </div>
          `;
        }).join('')
      : '<div class="specs-card"><strong>Custom Recipe Ingredients:</strong> Scale ingredients directly on the left rail using Scale presets or the +/- stepper.</div>';

    const body = document.getElementById('specs-modal-body');
    body.innerHTML = `
      <div class="specs-card highlight">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <strong>Currently Selected Device &amp; Setup</strong>
          <span class="panel-tag">Primary</span>
        </div>
        <div style="font-size:0.92rem;font-weight:700;">${escapeHtml(sp.device.defaultDevice)}</div>
        ${sp.device.whenDefault ? `<div style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(sp.device.whenDefault)}</div>` : ''}
        <div style="font-size:0.76rem;color:var(--accent);font-family:var(--font-mono);">Calibration: ${escapeHtml(sp.device.deviceCue)}</div>
      </div>
      <div>
        <div class="cfg-label" style="margin-bottom:0.45rem;"><span>Alternative Equipment &amp; Appliance Swaps</span></div>
        ${altHtml}
      </div>
      <div>
        <div class="cfg-label" style="margin-bottom:0.45rem;"><span>Current Ingredient &amp; Method Selections (Tap Any Option to Switch)</span></div>
        <div style="display:flex;flex-direction:column;gap:0.55rem;">${choicesHtml}</div>
      </div>
    `;
    body.querySelectorAll('[data-spec-g]').forEach(btn => btn.addEventListener('click', () => {
      handleIngredientSwap(vid, btn.dataset.specG, btn.dataset.specV, btn.textContent);
      renderSpecsModalContent(vid);
    }));
  }

  function openSpecsModal(vid) {
    renderSpecsModalContent(vid);
    openDialog(specsModal);
  }
  document.getElementById('specs-close').addEventListener('click', () => closeDialog(specsModal));
  specsModal.addEventListener('click', (e) => { if (e.target === specsModal) closeDialog(specsModal); });

  const pop = document.getElementById('settings-popover'), setBtn = document.getElementById('settings-btn');
  setBtn.addEventListener('click', (e) => { e.stopPropagation(); setBtn.setAttribute('aria-expanded', String(pop.classList.toggle('open'))); });
  document.addEventListener('click', (e) => { if (!pop.contains(e.target) && e.target !== setBtn) { pop.classList.remove('open'); setBtn.setAttribute('aria-expanded', 'false'); } });

  document.getElementById('opt-focus').addEventListener('click', () => { state.focusMode = !state.focusMode; saveState(); applyThemeAndChrome(); updateFocusHighlight(true); });
  document.getElementById('opt-motion').addEventListener('click', () => { state.animations = !state.animations; saveState(); applyThemeAndChrome(); });
  document.getElementById('opt-haptics').addEventListener('click', () => { state.haptics = !state.haptics; saveState(); applyThemeAndChrome(); vibrate(15); });
  document.getElementById('opt-audio').addEventListener('click', () => { state.audio = !state.audio; saveState(); applyThemeAndChrome(); });
  document.getElementById('opt-theme').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); applyThemeAndChrome(); });

  async function toggleWakeLock() {
    const st = document.getElementById('st-wake');
    const cw = document.getElementById('cook-wake-btn');
    if (!('wakeLock' in navigator)) return showToast('Wake Lock not supported.');
    try {
      if (wakeLockObj) {
        await wakeLockObj.release();
        wakeLockObj = null;
        if (st) { st.textContent = 'OFF'; st.classList.remove('on'); }
        if (cw) cw.textContent = 'Awake: OFF';
      } else {
        wakeLockObj = await navigator.wakeLock.request('screen');
        if (st) { st.textContent = 'ON'; st.classList.add('on'); }
        if (cw) cw.textContent = 'Awake: ON';
        showToast('Screen will stay awake.');
      }
    } catch (e) { showToast('Wake Lock unavailable.'); }
  }
  document.getElementById('opt-wake').addEventListener('click', toggleWakeLock);
  const cookWakeBtn = document.getElementById('cook-wake-btn');
  if (cookWakeBtn) cookWakeBtn.addEventListener('click', toggleWakeLock);

  // Mobile Bottom Sheet swipe-down-to-close gesture
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    const box = bd.querySelector('.modal-box');
    if (!box) return;
    let sy = 0;
    box.addEventListener('touchstart', (e) => { sy = (box.scrollTop <= 2 && e.touches.length) ? e.touches[0].clientY : 0; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (!sy || !e.changedTouches.length) return;
      if (e.changedTouches[0].clientY - sy > 85) closeDialog(bd);
      sy = 0;
    }, { passive: true });
  });

  document.getElementById('opt-share').addEventListener('click', async () => {
    pop.classList.remove('open'); syncUrlHash();
    try { await navigator.clipboard.writeText(window.location.href); showToast('Shareable link copied.'); }
    catch (e) { showToast('URL updated in address bar.'); }
  });
  document.getElementById('opt-print').addEventListener('click', () => { pop.classList.remove('open'); window.print(); });
  document.getElementById('opt-reset').addEventListener('click', () => {
    pop.classList.remove('open'); lastUndoSnapshot = JSON.stringify(state);
    const v = state.view;
    Object.keys(state.checks).forEach(k => { if (k.startsWith(v + '_')) delete state.checks[k]; });
    Object.keys(state.steps).forEach(k => { if (k.startsWith(v + '_')) delete state.steps[k]; });
    Object.keys(state.timers).forEach(k => { if (k.startsWith(v + '_')) delete state.timers[k]; });
    if (DEFAULT_SELECTIONS[v]) { state.selections[v] = Object.assign({}, DEFAULT_SELECTIONS[v]); state.scales[v] = 1; }
    saveState(); renderAll(); showToast('Current view reset.', true);
  });

  const helpModal = document.getElementById('help-modal');
  document.getElementById('help-btn').addEventListener('click', () => openDialog(helpModal));
  document.getElementById('opt-help').addEventListener('click', () => { pop.classList.remove('open'); openDialog(helpModal); });
  document.getElementById('help-close').addEventListener('click', () => closeDialog(helpModal));
  helpModal.addEventListener('click', (e) => { if (e.target === helpModal) closeDialog(helpModal); });

  document.getElementById('toast-undo').addEventListener('click', () => {
    if (!lastUndoSnapshot) return;
    Object.assign(state, JSON.parse(lastUndoSnapshot)); lastUndoSnapshot = null; saveState(); renderAll(); showToast('Action undone.');
  });

  // Command Palette (Ctrl+K / /)
  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  let cmdItems = [], cmdSelIdx = 0;

  function renderCmdList(query) {
    const q = (query || '').toLowerCase().trim();
    const baseItems = [
      ...getAllViews().map(v => ({ label: v.label, tag: v.id === 'hub' ? 'Home' : (v.id === 'ref' ? 'Guide' : 'Recipe'), act: () => switchView(v.id) })),
      { label: 'Launch Full-Screen Cook Mode', tag: 'G', act: openCookMode },
      { label: 'Open Voice Commands Menu', tag: 'Voice', act: openVoiceMenu },
      { label: 'View Devices, Alts & Ingredients Specs', tag: 'Specs', act: () => { if (state.view === 'hub' || state.view === 'ref') switchView(state.lastRecipeView || 'r1'); openSpecsModal(state.view); } },
      { label: 'Open Combined Shopping List', tag: 'Shop', act: () => { renderShoppingModal(); openDialog(shopModal); } },
      { label: 'Add / Manage Custom Recipes', tag: 'Manage', act: () => openManagerModal(null) },
      { label: 'Toggle Light / Dark Theme', tag: 'D', act: () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); applyThemeAndChrome(); } }
    ];
    const deepItems = q ? [
      ...getAllViews().filter(v => v.id !== 'hub' && v.id !== 'ref').flatMap(v => {
        const r = getRecipe(v.id);
        return r ? r.ingredients.map(i => ({ label: `${v.label} — ${i.text}`, tag: 'Ingredient', act: () => switchView(v.id) })) : [];
      }),
      { label: 'Cheese Emulsification, Split Fix & Low Heat Rules', tag: 'Troubleshooting', act: () => switchView('ref') },
      { label: 'Crispy Waffle Moisture & Buttermilk Swap Guide', tag: 'Guide', act: () => switchView('ref') },
      { label: 'Voice Commands & Keyboard Shortcuts Reference', tag: 'Shortcuts', act: () => switchView('ref') }
    ] : [];
    const seen = new Set();
    cmdItems = [...baseItems, ...deepItems].filter(it => {
      if (q && !it.label.toLowerCase().includes(q) && !it.tag.toLowerCase().includes(q)) return false;
      if (seen.has(it.label)) return false;
      seen.add(it.label);
      return true;
    });

    if (cmdSelIdx >= cmdItems.length) cmdSelIdx = 0;
    if (cmdSelIdx < 0) cmdSelIdx = Math.max(0, cmdItems.length - 1);

    cmdList.innerHTML = cmdItems.map((it, i) => `
      <button type="button" class="cmd-item ${i === cmdSelIdx ? 'selected' : ''}" data-cmd-idx="${i}">
        <span>${escapeHtml(it.label)}</span>
        <span class="panel-tag">${it.tag}</span>
      </button>
    `).join('') || '<div style="padding:0.75rem;color:var(--text-secondary);font-size:0.84rem;">No matching commands.</div>';

    cmdList.querySelectorAll('[data-cmd-idx]').forEach(b => b.addEventListener('click', () => {
      const item = cmdItems[parseInt(b.dataset.cmdIdx, 10)];
      closeDialog(cmdModal);
      if (item) item.act();
    }));
  }

  function openCmdPalette() {
    cmdInput.value = '';
    cmdSelIdx = 0;
    renderCmdList('');
    openDialog(cmdModal, cmdInput);
  }

  document.getElementById('cmd-trigger').addEventListener('click', openCmdPalette);
  cmdInput.addEventListener('input', (e) => { cmdSelIdx = 0; renderCmdList(e.target.value); });
  cmdInput.addEventListener('keydown', (e) => {
    if (!cmdItems.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); cmdSelIdx = (cmdSelIdx + 1) % cmdItems.length; renderCmdList(cmdInput.value); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSelIdx = (cmdSelIdx - 1 + cmdItems.length) % cmdItems.length; renderCmdList(cmdInput.value); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = cmdItems[cmdSelIdx];
      closeDialog(cmdModal);
      if (chosen) chosen.act();
    }
  });
  cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeDialog(cmdModal); });

  function getActiveDialog() {
    const cookEl = document.getElementById('cook-overlay');
    const order = [cmdModal, voiceModal, specsModal, helpModal, ingPeekModal, mgrModal, shopModal, cookEl];
    return order.find(el => el && el.classList.contains('open')) || null;
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdModal.classList.contains('open') ? closeDialog(cmdModal) : openCmdPalette();
      return;
    }
    if (e.key === 'Tab') {
      const activeDlg = getActiveDialog();
      if (activeDlg) {
        const focusables = Array.from(activeDlg.querySelectorAll('button:not([disabled]), input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(el => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    }
    if (e.key === 'Escape') {
      if (cmdModal.classList.contains('open')) { closeDialog(cmdModal); return; }
      if (voiceModal.classList.contains('open')) { closeDialog(voiceModal); return; }
      if (specsModal.classList.contains('open')) { closeDialog(specsModal); return; }
      if (helpModal.classList.contains('open')) { closeDialog(helpModal); return; }
      if (ingPeekModal.classList.contains('open')) { closeDialog(ingPeekModal); return; }
      if (cookModeOpen) return closeCookMode();
      if (mgrModal.classList.contains('open')) { closeDialog(mgrModal); return; }
      if (shopModal.classList.contains('open')) { closeDialog(shopModal); return; }
      if (pop && pop.classList.contains('open')) { pop.classList.remove('open'); setBtn.setAttribute('aria-expanded', 'false'); return; }
    }
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === '/') { e.preventDefault(); openCmdPalette(); return; }
    if (e.key === '?') { e.preventDefault(); helpModal.classList.contains('open') ? closeDialog(helpModal) : openDialog(helpModal); return; }
    if (e.key === 'g' || e.key === 'G') return cookModeOpen ? closeCookMode() : openCookMode();
    if (state.view === 'hub' && !cookModeOpen && !mgrModal.classList.contains('open')) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const c = getRolodexCards();
        if (c.length) { rolodexDir = 'next'; rolodexIdx = (rolodexIdx + 1) % c.length; renderAll(); rolodexDir = null; }
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const c = getRolodexCards();
        if (c.length) { rolodexDir = 'prev'; rolodexIdx = (rolodexIdx - 1 + c.length) % c.length; renderAll(); rolodexDir = null; }
        return;
      }
    }
    if (e.key === 'f' || e.key === 'F') { state.focusMode = !state.focusMode; saveState(); applyThemeAndChrome(); updateFocusHighlight(true); }
    else if (e.key === 'd' || e.key === 'D') { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); applyThemeAndChrome(); }
    else if (e.code === 'Space' && !e.target.closest('button')) {
      e.preventDefault();
      if (cookModeOpen) { const steps = getCurrentViewSteps(); if (steps[cookStepIndex]) { toggleTimer(steps[cookStepIndex].tid); renderCookOverlay(); } }
      else { const ac = document.querySelector('.step-card.focus-active') || document.querySelector('.step-card:not(.done)'); if (ac) { const tm = ac.querySelector('.timer-module[data-tid]'); if (tm) toggleTimer(tm.dataset.tid); } }
    } else if (e.key === 'Enter' && !e.target.closest('button')) {
      if (cookModeOpen) document.getElementById('cook-verify').click();
      else { const ac = document.querySelector('.step-card.focus-active') || document.querySelector('.step-card:not(.done)'); if (ac) { const btn = ac.querySelector('.done-btn'); if (btn) btn.click(); } }
    }
  });

  renderAll();

})();
