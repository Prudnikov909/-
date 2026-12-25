/* Дневник — личный PWA-ежедневник. Чистый JS без зависимостей. */
(function () {
  'use strict';

  /* ===================== Иконки ===================== */
  const ICONS = {
    today: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3 10h18M8 3v4M16 3v4M8 14h3M8 17.5h6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trades: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18l5-5 4 4 7-8M20 9h-4.5M20 9v4.5M4 21h16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    health: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    reading: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10.3 5.2 8 4.8 4.5 5v13c3.5-.2 5.8.2 7.5 1.5 1.7-1.3 4-1.7 7.5-1.5V5c-3.5-.2-5.8.2-7.5 1.5zM12 6.5v13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tasks: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8 12.2l2.6 2.6L16 9.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    notes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h8.5L19 8.5V19a1 1 0 01-1 1H6a1 1 0 01-1-1V5a1 1 0 011-1z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M14.5 4v4.5H19M8.5 12.5h7M8.5 16h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4zM19.4 13.5l1.7 1.3-1.8 3.1-2.1-.8a7.4 7.4 0 01-1.9 1.1l-.3 2.2h-3.6l-.3-2.2a7.4 7.4 0 01-1.9-1.1l-2.1.8-1.8-3.1 1.7-1.3a7.6 7.6 0 010-2.3L2.6 9.9l1.8-3.1 2.1.8a7.4 7.4 0 011.9-1.1l.3-2.2h3.6l.3 2.2a7.4 7.4 0 011.9 1.1l2.1-.8 1.8 3.1-1.7 1.3a7.6 7.6 0 010 2.3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    palette: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 100 17c1.3 0 2.2-.9 2.2-2 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h1.9c1.6 0 2.9-1.3 2.9-2.9C19.9 6.5 16.4 3.5 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="8" cy="11" r="1.3" fill="currentColor"/><circle cx="11" cy="7.6" r="1.3" fill="currentColor"/><circle cx="15.2" cy="8.4" r="1.3" fill="currentColor"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2 2 0 000-2.8l-1.2-1.2a2 2 0 00-2.8 0L4 16v4zM13.5 7.5l3 3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5s6 6.3 6 10.4a6 6 0 11-12 0c0-4.1 6-10.4 6-10.4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 3.8 5 5.4 5 10a5 5 0 11-10 0c0-2 .8-3.3 1.8-4.5.3 1.5.9 2.3 1.7 2.7C10.2 8.6 10.6 5.5 12 3z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h10a3 3 0 013 3V20H8a3 3 0 01-3-3V4.5zM5 17a3 3 0 013-3h10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    scale: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 006 0L6 8M19 8l-2.5 6a3 3 0 006 0L20 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    upload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V5m0 0l-4 4m4-4l4 4M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 00-9 0v4.8L6 17zM10 20a2 2 0 004 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sync: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 00-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0014.3 4.9L20 16M20 20v-4h-4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8 20h8M12 16.5V20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  };

  /* ===================== Константы ===================== */
  const STORAGE_KEY = 'dnevnik.state.v1';
  const RECORDS_KEY = 'dnevnik.sync.records.v1';
  const META_KEY = 'dnevnik.sync.meta.v1';
  const ROUTES = [
    { id: 'today', label: 'Сегодня', icon: 'today' },
    { id: 'tasks', label: 'Задачи', icon: 'tasks' },
    { id: 'notes', label: 'Заметки', icon: 'notes' },
    { id: 'trades', label: 'Сделки', icon: 'trades' },
    { id: 'health', label: 'Здоровье', icon: 'health' },
    { id: 'reading', label: 'Чтение', icon: 'reading' },
    { id: 'settings', label: 'Настройки', icon: 'settings' },
  ];
  const PAGES = {
    today: { title: 'Сегодня', icon: 'today' },
    tasks: { title: 'Задачи', icon: 'tasks' },
    notes: { title: 'Заметки', icon: 'notes' },
    trades: { title: 'Журнал сделок', icon: 'trades' },
    health: { title: 'Питание и здоровье', icon: 'health' },
    reading: { title: 'Чтение', icon: 'reading' },
    settings: { title: 'Настройки', icon: 'settings' },
  };
  const SESSION_LABELS = { asia: 'Азия', london: 'Лондон', ny: 'Нью-Йорк' };
  const WEEKDAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const MONTHS_FULL = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const COLOR_OPTIONS = [
    { id: 'red', name: 'Красный' },
    { id: 'orange', name: 'Оранжевый' },
    { id: 'yellow', name: 'Жёлтый' },
    { id: 'green', name: 'Зелёный' },
    { id: 'blue', name: 'Синий' },
    { id: 'violet', name: 'Фиолетовый' },
    { id: 'pink', name: 'Розовый' },
    { id: 'gray', name: 'Серый' },
  ];
  const COLOR_IDS = COLOR_OPTIONS.map((c) => c.id);
  const EMPTY_MACROS = { kcal: 0, protein: 0, fat: 0, carbs: 0 };

  /* ===================== Утилиты ===================== */
  const pad = (n) => String(n).padStart(2, '0');
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseDate(s); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const shortDate = (s) => { const d = parseDate(s); return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`; };
  const longDate = (s) => { const d = parseDate(s); return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}, ${WEEKDAYS[d.getDay()]}`; };
  const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const num = (v) => { if (v === '' || v === null || v === undefined) return NaN; const n = Number(String(v).replace(',', '.')); return Number.isFinite(n) ? n : NaN; };
  const round = (v, digits = 2) => { const f = 10 ** digits; return Math.round((v + Number.EPSILON) * f) / f; };
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const niceStep = (span) => { const raw = span / 50; const mag = 10 ** Math.floor(Math.log10(raw)); const f = raw / mag; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * mag; };
  const snapRange = (min, max) => { if (min === max) return [min - 1, max + 1]; const st = niceStep(max - min); return [Math.floor(min / st) * st, Math.ceil(max / st) * st]; };
  const fmtNum = (v, maxDigits = 2) => {
    if (!Number.isFinite(v)) return '0';
    return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: maxDigits }).format(v);
  };
  const fmtInt = (v) => fmtNum(Math.round(v), 0);
  const currencySuffix = () => {
    const cur = state && state.ui && state.ui.currency ? state.ui.currency : '$';
    return cur === 'none' ? '' : ` ${cur}`;
  };
  const fmtAmount = (v) => `${fmtNum(v, 2)}${currencySuffix()}`;
  const fmtMoney = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtNum(Math.abs(v), 2)}${currencySuffix()}`;
  const fmtPct = (v, digits = 0) => `${fmtNum(v, digits)}%`;
  const plural = (n, one, few, many) => { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return one; if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few; return many; };
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function sumMacros(items) {
    return items.reduce((acc, it) => ({
      kcal: acc.kcal + it.kcal, protein: acc.protein + it.protein, fat: acc.fat + it.fat, carbs: acc.carbs + it.carbs,
    }), { ...EMPTY_MACROS });
  }
  function pct(cur, goal) { return goal > 0 ? clamp((cur / goal) * 100, 0, 100) : 0; }
  const cleanColor = (c) => (COLOR_IDS.includes(c) ? c : '');
  const colorName = (c) => { const x = COLOR_OPTIONS.find((o) => o.id === c); return x ? x.name : 'Без цвета'; };
  function dateHeading(s) { const d = parseDate(s); return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]} ${d.getFullYear()}, ${WEEKDAYS[d.getDay()]}`; }
  function cleanColorMap(obj) {
    const out = {};
    if (!obj || typeof obj !== 'object') return out;
    Object.keys(obj).forEach((k) => { const c = cleanColor(obj[k]); if (/^\d{4}-\d{2}-\d{2}$/.test(k) && c) out[k] = c; });
    return out;
  }
  const isDateStr = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const isItemId = (s) => typeof s === 'string' && /^[A-Za-z0-9_-]{1,60}$/.test(s);
  function cleanTasks(list) {
    const out = [];
    if (!Array.isArray(list)) return out;
    list.forEach((t) => {
      if (!t || typeof t !== 'object' || !isDateStr(t.date)) return;
      const id = isItemId(t.id) ? t.id : uid();
      out.push({ id, title: String(t.title || '').slice(0, 300), date: t.date, done: !!t.done, color: cleanColor(t.color), created: Number(t.created) || 0 });
    });
    return out;
  }
  function cleanNotes(list) {
    const out = [];
    if (!Array.isArray(list)) return out;
    list.forEach((n) => {
      if (!n || typeof n !== 'object' || !isDateStr(n.date)) return;
      const id = isItemId(n.id) ? n.id : uid();
      out.push({ id, text: String(n.text || '').slice(0, 4000), date: n.date, color: cleanColor(n.color), created: Number(n.created) || 0 });
    });
    return out;
  }

  /* ===================== Состояние ===================== */
  function defaultState() {
    return {
      settings: {
        name: '',
        goalKcal: 2200,
        goalProtein: 130,
        goalFat: 70,
        goalCarbs: 260,
        goalWater: 2000,
        goalPages: 20,
        goalWeight: 0,
      },
      reminders: {
        water: { enabled: false, time: '11:00', every: 2, from: '09:00', to: '21:00', repeatAllDay: true },
        reading: { enabled: false, time: '21:00' },
        journal: { enabled: false, time: '20:30' },
        lastFired: {},
      },
      ui: { balanceStart: 0, currency: '$' },
      trades: [],
      products: [],
      meals: {},
      water: {},
      weights: [],
      books: [],
      readingLog: {},
      tasks: [],
      notes: [],
      dayColors: { tasks: {}, notes: {} },
    };
  }
  /* ===================== Данные и синхронизация: записи =====================
     Синхронизируемые данные хранятся в виде набора записей:
     rid -> { t: метка времени изменения, by: id устройства, d: 0|1 (удалено), data }.
     В localStorage лежит один документ с записями; состояние приложения собирается из них.
     Правило конфликтов: побеждает более поздняя запись (t), при равенстве — по by. */
  const cloneData = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  function stableValue(v) {
    if (v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(stableValue);
    const out = {};
    Object.keys(v).sort().forEach((k) => { if (v[k] !== undefined) out[k] = stableValue(v[k]); });
    return out;
  }
  function stableStringify(v) { try { return JSON.stringify(stableValue(v)); } catch (e) { return ''; } }
  function jsonEqual(a, b) { return stableStringify(a) === stableStringify(b); }

  function defaultReminders() { return defaultState().reminders; }
  function normalizeState(parsed) {
    const base = defaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    const remRaw = (parsed.reminders && typeof parsed.reminders === 'object') ? parsed.reminders : {};
    const rem = {};
    ['water', 'reading', 'journal'].forEach((k) => { rem[k] = { ...defaultReminders()[k], ...((remRaw[k] && typeof remRaw[k] === 'object') ? remRaw[k] : {}) }; });
    const ps = (parsed.settings && typeof parsed.settings === 'object') ? parsed.settings : {};
    const srcUi = (parsed.ui && typeof parsed.ui === 'object') ? parsed.ui : {};
    const ui = { ...base.ui, ...srcUi };
    if (ps.balanceStart !== undefined && srcUi.balanceStart === undefined) ui.balanceStart = Number(ps.balanceStart) || 0;
    if (ps.currency !== undefined && srcUi.currency === undefined) ui.currency = ps.currency;
    if (!['$', '₽', '€', 'none'].includes(ui.currency)) ui.currency = '$';
    const settings = { ...base.settings, ...ps };
    delete settings.balanceStart; delete settings.currency;
    return {
      ...base, ...parsed,
      ui,
      settings,
      reminders: { ...base.reminders, ...rem },
      trades: Array.isArray(parsed.trades) ? parsed.trades : [],
      products: Array.isArray(parsed.products) ? parsed.products : [],
      meals: parsed.meals && typeof parsed.meals === 'object' ? parsed.meals : {},
      water: parsed.water && typeof parsed.water === 'object' ? parsed.water : {},
      weights: Array.isArray(parsed.weights) ? parsed.weights : [],
      books: Array.isArray(parsed.books) ? parsed.books : [],
      readingLog: parsed.readingLog && typeof parsed.readingLog === 'object' ? parsed.readingLog : {},
      tasks: cleanTasks(parsed.tasks),
      notes: cleanNotes(parsed.notes),
      dayColors: {
        tasks: cleanColorMap(parsed.dayColors && parsed.dayColors.tasks),
        notes: cleanColorMap(parsed.dayColors && parsed.dayColors.notes),
      },
    };
  }

  let memoryOnly = false;
  let autoSyncTimer = null;
  let syncDoc = { records: {} };
  let syncMeta = loadSyncMeta();
  let state = defaultState();

  function loadSyncMeta() {
    const base = { deviceId: 'web-' + uid(), peers: [], auto: true, prefs: { ...defaultState().ui }, reminderFired: {} };
    try {
      const raw = localStorage.getItem(META_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      return {
        deviceId: typeof p.deviceId === 'string' && p.deviceId ? p.deviceId : base.deviceId,
        auto: p.auto !== false,
        prefs: { ...base.prefs, ...((p.prefs && typeof p.prefs === 'object') ? p.prefs : {}) },
        reminderFired: (p.reminderFired && typeof p.reminderFired === 'object') ? { ...p.reminderFired } : {},
        peers: Array.isArray(p.peers) ? p.peers.filter((x) => x && typeof x === 'object' && typeof x.url === 'string').map((x) => ({
          id: String(x.id || 'peer-' + uid()),
          name: String(x.name || 'ПК').slice(0, 40),
          url: normalizePeerUrl(x.url),
          key: String(x.key || ''),
          local: !!x.local,
          peerId: x.peerId ? String(x.peerId) : '',
          lastSyncAt: x.lastSyncAt || null,
          lastError: x.lastError || '',
        })) : [],
      };
    } catch (e) {
      return base;
    }
  }
  function saveSyncMeta() {
    try { localStorage.setItem(META_KEY, JSON.stringify(syncMeta)); }
    catch (e) { toast('Не удалось сохранить настройки синхронизации'); }
  }
  function persistRecords() {
    if (memoryOnly) return;
    try { localStorage.setItem(RECORDS_KEY, JSON.stringify({ v: 1, records: syncDoc.records })); }
    catch (e) {
      memoryOnly = true;
      toast('Браузер не даёт сохранять данные — изменения останутся до закрытия вкладки');
    }
  }
  function isValidRid(rid) {
    return typeof rid === 'string' && (rid === 'settings' || rid === 'reminders' || /^(trade|product|meal|water|weight|book|readlog|task|note|daycolor):[^\u0000-\u001f]{1,140}$/.test(rid));
  }
  function sanitizeRecord(rid, r) {
    if (!isValidRid(rid) || !r || typeof r !== 'object') return null;
    const t = Number(r.t);
    if (!Number.isFinite(t)) return null;
    const by = String(r.by || '').slice(0, 80);
    const d = r.d ? 1 : 0;
    if (d === 1) return { t, by, d: 1, data: null };
    if (!r.data || typeof r.data !== 'object' || Array.isArray(r.data)) return null;
    return { t, by, d: 0, data: cloneData(r.data) };
  }
  function compareRecords(a, b) {
    if (a.t !== b.t) return a.t > b.t ? 1 : -1;
    if (a.by !== b.by) return a.by > b.by ? 1 : -1;
    if (a.d !== b.d) return a.d > b.d ? 1 : -1;
    const sa = stableStringify(a.data), sb = stableStringify(b.data);
    return sa === sb ? 0 : (sa > sb ? 1 : -1);
  }
  function mergeIncoming(incoming, persist = true) {
    let changed = 0;
    Object.keys(incoming || {}).forEach((rid) => {
      const inc = sanitizeRecord(rid, incoming[rid]);
      if (!inc) return;
      const cur = syncDoc.records[rid];
      if (!cur || compareRecords(inc, cur) > 0) {
        syncDoc.records[rid] = inc;
        changed++;
      }
    });
    if (changed && persist) persistRecords();
    return changed;
  }
  function materialize(records) {
    const base = defaultState();
    const s = base;
    const get = (rid) => { const r = records[rid]; return r && !r.d ? cloneData(r.data) : null; };
    const st = get('settings');
    if (st) s.settings = { ...base.settings, ...st };
    const rem = get('reminders');
    if (rem) {
      const dr = defaultReminders();
      const clean = {};
      ['water', 'reading', 'journal'].forEach((k) => { clean[k] = { ...dr[k], ...((rem[k] && typeof rem[k] === 'object') ? rem[k] : {}) }; });
      delete clean.lastFired;
      s.reminders = { ...dr, ...clean };
    }
    Object.keys(records).sort().forEach((rid) => {
      const r = records[rid];
      if (!r || r.d) return;
      const d = r.data || {};
      if (rid.startsWith('trade:')) s.trades.push({ ...d, id: d.id || rid.slice(6) });
      else if (rid.startsWith('product:')) s.products.push({ ...d, id: d.id || rid.slice(8) });
      else if (rid.startsWith('meal:')) {
        const rest = rid.slice(5); const i = rest.indexOf(':'); if (i < 0) return;
        const date = rest.slice(0, i), id = rest.slice(i + 1);
        if (!s.meals[date]) s.meals[date] = [];
        s.meals[date].push({ id, ...d });
      }
      else if (rid.startsWith('water:')) s.water[rid.slice(6)] = Number(d.ml) || 0;
      else if (rid.startsWith('weight:')) s.weights.push({ date: rid.slice(7), kg: d.kg });
      else if (rid.startsWith('book:')) s.books.push({ id: rid.slice(5), title: d.title || '', author: d.author || '', pages: Number(d.pages) || 0, read: Number(d.read) || 0 });
      else if (rid.startsWith('readlog:')) s.readingLog[rid.slice(8)] = Number(d.pages) || 0;
      else if (rid.startsWith('task:')) {
        if (isDateStr(d.date)) s.tasks.push({ id: d.id || rid.slice(5), title: String(d.title || '').slice(0, 300), date: d.date, done: !!d.done, color: cleanColor(d.color), created: Number(d.created) || 0 });
      }
      else if (rid.startsWith('note:')) {
        if (isDateStr(d.date)) s.notes.push({ id: d.id || rid.slice(5), text: String(d.text || '').slice(0, 4000), date: d.date, color: cleanColor(d.color), created: Number(d.created) || 0 });
      }
      else if (rid.startsWith('daycolor:')) {
        const rest = rid.slice(9); const i = rest.indexOf(':');
        if (i > 0) {
          const tab = rest.slice(0, i), date = rest.slice(i + 1), c = cleanColor(d.color);
          if ((tab === 'tasks' || tab === 'notes') && isDateStr(date) && c) s.dayColors[tab][date] = c;
        }
      }
    });
    s.weights.sort((a, b) => a.date.localeCompare(b.date));
    return s;
  }
  function collectStateMap(s) {
    const map = {};
    map.settings = cloneData(s.settings || {});
    map.reminders = cloneData({ water: s.reminders.water, reading: s.reminders.reading, journal: s.reminders.journal });
    (s.trades || []).forEach((t) => { if (t && t.id) map['trade:' + t.id] = cloneData(t); });
    (s.products || []).forEach((p) => { if (p && p.id) map['product:' + p.id] = cloneData(p); });
    Object.keys(s.meals || {}).forEach((date) => {
      (s.meals[date] || []).forEach((it) => { if (it && it.id) map['meal:' + date + ':' + it.id] = cloneData({ name: it.name, grams: it.grams, kcal: it.kcal, protein: it.protein, fat: it.fat, carbs: it.carbs }); });
    });
    Object.keys(s.water || {}).forEach((date) => { map['water:' + date] = { ml: Number(s.water[date]) || 0 }; });
    (s.weights || []).forEach((w) => { if (w && w.date) map['weight:' + w.date] = { kg: w.kg }; });
    (s.books || []).forEach((b) => { if (b && b.id) map['book:' + b.id] = { title: b.title || '', author: b.author || '', pages: Number(b.pages) || 0, read: Number(b.read) || 0 }; });
    Object.keys(s.readingLog || {}).forEach((date) => { map['readlog:' + date] = { pages: Number(s.readingLog[date]) || 0 }; });
    (s.tasks || []).forEach((t) => { if (t && t.id && t.date) map['task:' + t.id] = { title: String(t.title || ''), date: t.date, done: !!t.done, color: cleanColor(t.color), created: Number(t.created) || 0 }; });
    (s.notes || []).forEach((n) => { if (n && n.id && n.date) map['note:' + n.id] = { text: String(n.text || ''), date: n.date, color: cleanColor(n.color), created: Number(n.created) || 0 }; });
    ['tasks', 'notes'].forEach((tab) => {
      const dc = (s.dayColors && s.dayColors[tab]) || {};
      Object.keys(dc).forEach((date) => { const c = cleanColor(dc[date]); if (c) map['daycolor:' + tab + ':' + date] = { color: c }; });
    });
    return map;
  }
  function loadInitialState() {
    let records = null;
    try {
      const raw = localStorage.getItem(RECORDS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.records && typeof parsed.records === 'object') {
          records = {};
          Object.keys(parsed.records).forEach((rid) => { const r = sanitizeRecord(rid, parsed.records[rid]); if (r) records[rid] = r; });
        }
      }
    } catch (e) { records = null; }
    if (records) {
      syncDoc = { records };
      state = materialize(records);
      state.reminders.lastFired = { ...(syncMeta.reminderFired || {}) };
      return state;
    }
    let legacy = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) legacy = normalizeState(JSON.parse(raw));
    } catch (e) { legacy = null; }
    const st = legacy || defaultState();
    state = st;
    state.reminders.lastFired = { ...(syncMeta.reminderFired || {}) };
    syncDoc = { records: {} };
    if (legacy && legacy.ui) { syncMeta.prefs = { ...st.ui }; saveSyncMeta(); }
    commitState();
    if (legacy) { try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ } }
    return st;
  }
  function commitState() {
    const map = collectStateMap(state);
    const dflt = defaultState();
    /* Заводские настройки не отправляем, пока пользователь их не менял: иначе новое устройство
       перезаписало бы настройки, уже сохранённые на других устройствах. */
    if (!syncDoc.records.settings && jsonEqual(state.settings, dflt.settings)) delete map.settings;
    if (!syncDoc.records.reminders && jsonEqual(map.reminders, { water: dflt.reminders.water, reading: dflt.reminders.reading, journal: dflt.reminders.journal })) delete map.reminders;
    const now = Date.now();
    let changed = false;
    Object.keys(map).forEach((rid) => {
      const cur = syncDoc.records[rid];
      if (!cur || cur.d || !jsonEqual(cur.data, map[rid])) {
        syncDoc.records[rid] = { t: Math.max(now, cur ? cur.t + 1 : 0), by: syncMeta.deviceId, d: 0, data: cloneData(map[rid]) };
        changed = true;
      }
    });
    Object.keys(syncDoc.records).forEach((rid) => {
      if (Object.prototype.hasOwnProperty.call(map, rid)) return;
      const cur = syncDoc.records[rid];
      if (cur && !cur.d) {
        syncDoc.records[rid] = { t: Math.max(now, cur.t + 1), by: syncMeta.deviceId, d: 1, data: null };
        changed = true;
      }
    });
    if (changed) { persistRecords(); scheduleAutoSync(); }
    return changed;
  }
  function save() { commitState(); }

  /* ===================== Синхронизация: сеть ===================== */
  function normalizePeerUrl(u) {
    let s = String(u || '').trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'http://' + s;
    return s.replace(/\/+$/, '');
  }
  function apiUrl(peer, path) {
    let base = String(peer.url || '').replace(/\/+$/, '');
    const m = base.match(/^(https?:\/\/[^/]+)(\/.*)?$/i);
    if (m) {
      let prefix = m[2] || '';
      if (prefix.toLowerCase().endsWith('/index.html')) prefix = prefix.slice(0, -'/index.html'.length);
      prefix = prefix.replace(/\/+$/, '');
      base = m[1] + prefix;
    }
    return base + path;
  }
  async function apiFetchJson(url, options, timeoutMs) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctrl.signal });
      const text = await res.text();
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
      if (!res.ok) {
        const err = new Error((data && data.error) || `HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return data;
    } finally { clearTimeout(timer); }
  }
  function isLocalHostPage() {
    return location.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(location.hostname);
  }
  function isPhone() {
    const ua = navigator.userAgent || '';
    return /Android|iPhone|iPad|Mobile/i.test(ua);
  }
  function deviceLabel() {
    if (isLocalHostPage()) return 'ПК (этот)';
    if (isPhone()) return /iPhone|iPad/i.test(navigator.userAgent || '') ? 'Телефон (iPhone)' : 'Телефон (Android)';
    return 'Телефон/браузер';
  }
  function describeSyncError(err) {
    if (!err) return 'Неизвестная ошибка';
    if (err.name === 'AbortError') return 'Сервер не отвечает (таймаут). Проверьте, что ПК включён и вы в его сети.';
    if (err.status === 401) return 'Неверный ключ доступа. Скопируйте ключ из окна сервера на ПК.';
    if (err.status === 403) return 'Этот ПК не принимает новое устройство. Отключите на нём запрет в окне сервера.';
    if (err.status === 409) return 'Конфликт идентификатора устройства. Нажмите «Перегенерировать ID» или смените ключ.';
    if (err.status === 413) return 'Слишком большой объём данных для синхронизации.';
    if (err.status === 404) return 'Сервис синхронизации не найден. Проверьте адрес и порт.';
    if (err.status === 426 || /Protocols/i.test(err.message || '')) return 'Нужен HTTPS-адрес (https://…:8443). Проверьте адрес и установленный сертификат.';
    if (/Failed to fetch|NetworkError|Load failed/i.test(err.message || '') || err.name === 'TypeError') {
      if (location.protocol === 'https:' && /^http:\/\//i.test(err.__url || '')) return 'Браузер запрещает запрос с HTTPS-страницы на HTTP. Укажите адрес с https://.';
      return 'Сеть недоступна: ПК выключен, вы не в одной сети или порт закрыт.';
    }
    return err.message || 'Ошибка сети';
  }
  async function syncWithPeer(peer, { manual = false } = {}) {
    const timeout = manual ? 8000 : 3500;
    let info = null;
    try {
      info = await apiFetchJson(apiUrl(peer, '/api/info'), { method: 'GET' }, timeout);
    } catch (e) {
      if (!e.status) { e.__url = apiUrl(peer, '/api/info'); }
      return { ok: false, error: describeSyncError(e), errorRaw: e };
    }
    if (info && info.peerId && peer.peerId && info.peerId !== peer.peerId && !peer._peerReset) {
      /* peerId мог смениться (переустановка хаба/другой ПК на том же адресе): уточняем один раз тем же ключом. */
      peer._peerReset = true;
      return { ok: false, error: 'По этому адресу другой сервер (ID изменился). Если это ваш ПК — нажмите «Синхронизировать» ещё раз, чтобы принять его; иначе проверьте адрес.', peerChanged: true };
    }
    if (info && info.peerId) { peer.peerId = String(info.peerId); peer._peerReset = false; }
    let result;
    try {
      result = await apiFetchJson(apiUrl(peer, '/api/sync'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Sync-Key': peer.key || '' },
        body: JSON.stringify({ deviceId: syncMeta.deviceId, deviceName: deviceLabel(), app: 'dnevnik-pwa', records: syncDoc.records }),
      }, manual ? 20000 : 12000);
    } catch (e) {
      return { ok: false, error: describeSyncError(e), errorRaw: e };
    }
    const merged = mergeIncoming(result && result.records);
    if (merged) {
      state = materialize(syncDoc.records);
      state.reminders.lastFired = { ...(syncMeta.reminderFired || {}) };
      state.ui = { ...state.ui, ...(syncMeta.prefs || {}) };
      if (ui.route && PAGES[ui.route] && !isEditing()) render();
      else if (ui.route && PAGES[ui.route]) setTimeout(() => { if (!isEditing()) render(); }, 400);
    }
    return { ok: true, merged, serverTime: result && result.serverTime, peerId: info && info.peerId };
  }
  function isEditing() {
    if (document.querySelector('#modalRoot .modal')) return true;
    const a = document.activeElement;
    return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
  }
  async function syncAll({ manual = false, silent = false } = {}) {
    if (ui.syncBusy) return false;
    if (!manual && isEditing()) return false;
    if (!syncMeta.peers.length) { if (manual) toast('Добавьте хотя бы один ПК в разделе «Синхронизация»'); return false; }
    ui.syncBusy = true;
    if (ui.route === 'settings') render();
    let anyOk = false; let mergedTotal = 0; let lastErr = ''; let okNames = [];
    /* Сетевые запросы выполняем по порядку; после каждого успешного шлём обновлённый набор записей. */
    for (const peer of syncMeta.peers) {
      const r = await syncWithPeer(peer, { manual });
      if (r.ok) {
        anyOk = true; mergedTotal += r.merged || 0; okNames.push(peer.name);
        peer.lastSyncAt = Date.now(); peer.lastError = '';
      } else {
        peer.lastError = r.error || 'Ошибка';
        lastErr = peer.lastError;
      }
    }
    saveSyncMeta();
    ui.syncBusy = false;
    if (ui.route === 'settings' && !document.querySelector('#modalRoot .modal')) render();
    const wasHidden = !!ui.syncErrorToastShown;
    if (anyOk) {
      ui.syncErrorToastShown = false;
      if (manual) toast(mergedTotal ? `Синхронизировано (${okNames.join(', ')}): получено ${mergedTotal} ${plural(mergedTotal, 'запись', 'записи', 'записей')}` : `Синхронизировано: ${okNames.join(', ')}`);
      else if (mergedTotal && !silent) toast(`Получены изменения с ПК: ${okNames.join(', ')}`);
    } else if (manual) {
      toast('Не удалось синхронизироваться: ' + (lastErr || 'ПК недоступен'));
    } else if (!wasHidden && lastErr) {
      /* один раз предупреждаем, если ПК недоступен, и не повторяем при каждой фоновой попытке */
      ui.syncErrorToastShown = true;
      toast('Синхронизация: ' + lastErr);
    }
    return anyOk;
  }
  function scheduleAutoSync(delay = 1200) {
    if (!syncMeta.auto) return;
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => { syncAll({ silent: true }); }, delay);
  }

  state = loadInitialState();
  state.ui = { ...state.ui, ...(syncMeta.prefs || {}) };
  const ui = { route: 'today', tradeFilter: 'all', tradePeriod: 'all', day: todayStr(), taskDay: todayStr(), taskMonth: todayStr().slice(0, 7), noteDay: todayStr(), noteMonth: todayStr().slice(0, 7), installEvent: null, pendingImport: null, hubInfo: null, syncBusy: false };



  /* ===================== Тосты и модальные окна ===================== */
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  let modalKeyHandler = null;
  function closeModalRoot() {
    const root = document.getElementById('modalRoot');
    if (root) root.innerHTML = '';
    if (modalKeyHandler) { document.removeEventListener('keydown', modalKeyHandler); modalKeyHandler = null; }
    document.body.style.overflow = '';
  }
  function openModal({ title, body, foot, onMount, onSubmit, submitLabel = 'Сохранить' }) {
    closeModalRoot();
    const root = document.getElementById('modalRoot');
    document.body.style.overflow = 'hidden';
    root.innerHTML = `
      <div class="modal-backdrop" data-backdrop>
        <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
          <div class="modal-head">
            <h2>${esc(title)}</h2>
            <button type="button" class="btn-icon" data-close aria-label="Закрыть">${ICONS.close}</button>
          </div>
          <form id="modalForm" novalidate>
            <div class="modal-body">${body}</div>
            ${onSubmit ? `<div class="modal-foot"><button type="button" class="btn btn-secondary" data-close>Отмена</button><button type="submit" class="btn">${esc(submitLabel)}</button></div>` : ''}
          </form>
        </div>
      </div>`;
    const backdrop = root.querySelector('[data-backdrop]');
    const form = root.querySelector('#modalForm');
    const close = () => closeModalRoot();
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    modalKeyHandler = onKey;
    document.addEventListener('keydown', onKey);
    root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
    backdrop.addEventListener('mousedown', (e) => { if (e.target === backdrop) close(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (onSubmit) onSubmit(new FormData(form), close, form);
    });
    if (onMount) onMount(root.querySelector('.modal'), close);
    const first = root.querySelector('input:not([type=hidden]), select, textarea, button.btn:not([data-close])');
    if (first) setTimeout(() => first.focus(), 30);
    return close;
  }
  function confirmDialog(title, message, confirmLabel, onConfirm) {
    openModal({
      title,
      body: `<p class="muted">${esc(message)}</p>`,
      onSubmit: (fd, close) => { close(); onConfirm(); },
      submitLabel: confirmLabel,
    });
    const btn = document.querySelector('#modalForm button[type=submit]');
    if (btn) btn.className = 'btn btn-danger-solid';
  }

  /* ===================== Форматирование даты для дней недели ===================== */
  function setInvalid(form, name, message) {
    const field = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-error="${name}"]`);
    if (field) field.setAttribute('aria-invalid', 'true');
    if (err) err.textContent = message;
    if (field) field.focus();
  }
  function clearErrors(form) {
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    form.querySelectorAll('[data-error]').forEach((el) => { el.textContent = ''; });
  }
  function val(fd, key) { return String(fd.get(key) ?? '').trim(); }

  /* ===================== Расчёты: здоровье ===================== */
  function dayMeals(date) { return state.meals[date] || []; }
  function dayMacros(date) { return sumMacros(dayMeals(date)); }
  function dayWater(date) { return state.water[date] || 0; }
  function findProduct(name) { return state.products.find((p) => p.name.toLowerCase() === name.toLowerCase()); }
  function computeItemMacros(productName, grams) {
    const p = findProduct(productName);
    if (!p || !(grams > 0)) return { ...EMPTY_MACROS };
    const k = grams / 100;
    return { kcal: p.kcal * k, protein: p.protein * k, fat: p.fat * k, carbs: p.carbs * k };
  }
  function latestWeight() { return state.weights.length ? state.weights[state.weights.length - 1] : null; }

  /* ===================== Расчёты: сделки ===================== */
  function computePnl(t) {
    if (t.outcome === 'breakeven') return 0;
    if (t.outcome === 'open') return NaN;
    if (t.pnl !== null && t.pnl !== undefined && Number.isFinite(t.pnl)) return t.pnl;
    if (t.assetType !== 'futures' && Number.isFinite(t.exit) && Number.isFinite(t.entry) && Number.isFinite(t.volume)) {
      const dir = t.direction === 'buy' ? 1 : -1;
      return (t.exit - t.entry) * dir * t.volume * 100000;
    }
    return NaN;
  }
  function tradePips(t) {
    if (!Number.isFinite(t.exit) || !Number.isFinite(t.entry)) return null;
    const dir = t.direction === 'buy' ? 1 : -1;
    const diff = (t.exit - t.entry) * dir;
    if (t.assetType === 'futures') return diff;
    const asset = String(t.asset || '').toUpperCase();
    const factor = asset.includes('JPY') ? 100 : asset.includes('XAU') ? 10 : 10000;
    return diff * factor;
  }
  function filterTrades() {
    let list = state.trades.slice().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    if (ui.tradeFilter === 'open') list = list.filter((t) => t.outcome === 'open');
    if (ui.tradeFilter === 'closed') list = list.filter((t) => t.outcome !== 'open');
    if (ui.tradePeriod !== 'all') {
      const days = Number(ui.tradePeriod);
      const from = addDays(todayStr(), -days + 1);
      list = list.filter((t) => t.date >= from);
    }
    return list;
  }
  function tradeStats(list) {
    const closed = list.filter((t) => t.outcome !== 'open' && Number.isFinite(computePnl(t)));
    const pnls = closed.map(computePnl);
    const wins = pnls.filter((v) => v > 0);
    const losses = pnls.filter((v) => v < 0);
    const total = pnls.reduce((a, b) => a + b, 0);
    const grossWin = wins.reduce((a, b) => a + b, 0);
    const grossLoss = Math.abs(losses.reduce((a, b) => a + b, 0));
    return {
      count: list.length,
      closedCount: closed.length,
      total,
      wins: wins.length,
      losses: losses.length,
      winrate: closed.length ? (wins.length / closed.length) * 100 : 0,
      avg: closed.length ? total / closed.length : 0,
      best: pnls.length ? Math.max(...pnls) : 0,
      worst: pnls.length ? Math.min(...pnls) : 0,
      profitFactor: grossLoss > 0 ? grossWin / grossLoss : (grossWin > 0 ? Infinity : 0),
    };
  }
  function balanceSeries(list) {
    const closed = list.filter((t) => t.outcome !== 'open' && Number.isFinite(computePnl(t))).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    let bal = Number(state.ui.balanceStart) || 0;
    const pts = [{ date: null, value: bal }];
    closed.forEach((t) => { bal += computePnl(t); pts.push({ date: t.date, value: bal }); });
    return pts;
  }

  /* ===================== Расчёты: чтение ===================== */
  function bookProgress(book) {
    const done = clamp(Number(book.read) || 0, 0, book.pages);
    return { done, pct: book.pages > 0 ? (done / book.pages) * 100 : 0, finished: book.pages > 0 && done >= book.pages };
  }
  function readingStreak() {
    const days = new Set(Object.keys(state.readingLog).filter((d) => state.readingLog[d] > 0));
    let streak = 0;
    let cur = days.has(todayStr()) ? todayStr() : addDays(todayStr(), -1);
    while (days.has(cur)) { streak++; cur = addDays(cur, -1); }
    return streak;
  }

  /* ===================== Напоминания ===================== */
  function notifySupported() { return 'Notification' in window && window.isSecureContext; }
  function notifPermission() { return notifySupported() ? Notification.permission : 'unsupported'; }
  function remindersActive() {
    const r = state.reminders;
    return r.water.enabled || r.reading.enabled || r.journal.enabled;
  }
  function requestNotifications() {
    if (!notifySupported()) { toast('Уведомления недоступны: откройте приложение через localhost или HTTPS'); return; }
    if (Notification.permission === 'default') {
      Notification.requestPermission().then((p) => {
        if (p === 'granted') toast('Уведомления включены');
        else toast('Уведомления не разрешены — будут показываться напоминания внутри приложения');
        render();
      });
    } else if (Notification.permission === 'denied') {
      toast('Уведомления запрещены в настройках браузера — напоминания показываются внутри приложения');
    }
  }
  function sendNotification(title, body, tag) {
    if (notifPermission() !== 'granted') { toast(`${title}: ${body}`); return; }
    const opts = { body, tag, icon: 'icons/icon-192.png', badge: 'icons/favicon-32.png' };
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready
        .then((reg) => reg.showNotification(title, opts))
        .catch(() => { try { new Notification(title, opts); } catch (e) { toast(`${title}: ${body}`); } });
      return;
    }
    try { new Notification(title, opts); } catch (e) { toast(`${title}: ${body}`); }
  }
  function minutesOf(hhmm) { const [h, m] = String(hhmm || '00:00').split(':').map(Number); return h * 60 + (m || 0); }
  function checkReminders() {
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const dayKey = todayStr();
    if (!state.reminders.lastFired) state.reminders.lastFired = { ...(syncMeta.reminderFired || {}) };
    const fired = state.reminders.lastFired;
    let changed = false;
    const w = state.reminders.water;
    if (w.enabled) {
      const body = `Выпито ${dayWater(dayKey)} из ${state.settings.goalWater} мл`;
      if (w.repeatAllDay !== false) {
        const from = minutesOf(w.from), to = minutesOf(w.to);
        if (nowMin >= from && nowMin <= to) {
          const slot = Math.floor((nowMin - from) / (Math.max(1, Number(w.every) || 1) * 60));
          const slotKey = `${dayKey}#${slot}`;
          if (fired.waterSlot !== slotKey) {
            fired.waterSlot = slotKey;
            changed = true;
            sendNotification('Пора выпить воды', body, `water-${slotKey}`);
          }
        }
      } else if (fired.water !== dayKey) {
        const late = nowMin - minutesOf(w.time);
        if (late >= 0 && late < 15) {
          fired.water = dayKey;
          changed = true;
          sendNotification('Пора выпить воды', body, `water-${dayKey}`);
        } else if (late >= 15 && late < 360) {
          fired.water = dayKey;
          changed = true;
          toast(`Пропущено напоминание: вода (${w.time})`);
        }
      }
    }
    const simple = [
      ['reading', 'Время читать', `Цель на сегодня — ${state.settings.goalPages} стр.`],
      ['journal', 'Запишите день', 'Сделки, питание и прочитанные страницы — подведите итог.'],
    ];
    simple.forEach(([key, title, body]) => {
      const r = state.reminders[key];
      if (!r.enabled) return;
      const last = fired[key] || '';
      if (last === dayKey) return;
      const t = minutesOf(r.time);
      const late = nowMin - t;
      if (late >= 0 && late < 15) {
        fired[key] = dayKey;
        changed = true;
        sendNotification(title, body, `${key}-${dayKey}`);
      } else if (late >= 15 && late < 360) {
        fired[key] = dayKey;
        changed = true;
        toast(`Пропущено напоминание: ${title.toLowerCase()} (${r.time})`);
      }
    });
    if (changed) {
      syncMeta.reminderFired = { ...fired };
      saveSyncMeta();
    }
  }
  function reminderSummary() {
    const parts = [];
    const r = state.reminders;
    if (r.water.enabled) parts.push(`вода каждые ${r.water.every} ч (${r.water.from}–${r.water.to})`);
    if (r.reading.enabled) parts.push(`чтение в ${r.reading.time}`);
    if (r.journal.enabled) parts.push(`итог дня в ${r.journal.time}`);
    return parts.join(' · ');
  }

  /* ===================== Иконка установки / онлайн ===================== */
  function updateChrome() {
    const installBtn = document.getElementById('btnInstall');
    installBtn.hidden = !ui.installEvent;
    const dot = document.getElementById('bellDot');
    dot.hidden = !(remindersActive() && notifPermission() !== 'granted');
    const foot = document.getElementById('railFoot');
    const name = state.settings.name.trim();
    foot.innerHTML = `<div class="profile-line">${name ? esc(name) : 'Личный дневник'}</div><div class="profile-sub">${remindersActive() ? esc(reminderSummary()) : 'Данные хранятся на этом устройстве'}</div>`;
  }

  /* ===================== Навигация ===================== */
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const id = h.split('?')[0] || 'today';
    return PAGES[id] ? id : 'today';
  }
  function navigate(id) { location.hash = '#/' + id; }
  function renderNav() {
    const rail = document.getElementById('railNav');
    const tabbar = document.getElementById('tabbar');
    const mk = (r, cls) => `<a class="${cls}" href="#/${r.id}" ${ui.route === r.id ? 'aria-current="page"' : ''}>${ICONS[r.icon]}<span>${esc(r.label)}</span></a>`;
    rail.innerHTML = ROUTES.map((r) => mk(r, 'nav-item')).join('');
    tabbar.innerHTML = ROUTES.map((r) => mk(r, 'tab')).join('');
  }

  function render() {
    ui.route = parseHash();
    renderNav();
    document.getElementById('pageTitle').textContent = PAGES[ui.route].title;
    const d = new Date();
    document.getElementById('todayLabel').textContent = `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}, ${WEEKDAYS[d.getDay()]}`;
    const view = document.getElementById('view');
    const renderers = { today: renderToday, tasks: renderTasks, notes: renderNotes, trades: renderTrades, health: renderHealth, reading: renderReading, settings: renderSettings };
    view.innerHTML = `<div class="stack">${renderers[ui.route]()}</div>`;
    bindRoute(ui.route);
    updateChrome();
  }

  /* ===================== Экран: Сегодня ===================== */
  function renderToday() {
    const today = todayStr();
    const m = dayMacros(today);
    const water = dayWater(today);
    const s = state.settings;
    const kcalPct = pct(m.kcal, s.goalKcal);
    const waterPct = pct(water, s.goalWater);
    const pagesToday = state.readingLog[today] || 0;
    const pagesPct = pct(pagesToday, s.goalPages);
    const monthPrefix = today.slice(0, 7);
    const monthTrades = state.trades.filter((t) => t.date.startsWith(monthPrefix));
    const ts = tradeStats(monthTrades);
    const activeBooks = state.books.filter((b) => !bookProgress(b).finished);

    const remActive = remindersActive();
    const remPerm = notifPermission();
    const remSummary = reminderSummary();
    let remBanner = '';
    if (remActive && remPerm === 'default') {
      remBanner = `<div class="card card-flat">
        <div class="card-head"><span class="card-title">Напоминания включены</span><button class="card-link" data-action="ask-notify">Разрешить уведомления</button></div>
        <p class="small muted">Пока браузер не может показывать уведомления, напоминания появляются внутри приложения, когда оно открыто. Нажмите «Разрешить», чтобы получать их на телефон и компьютер.</p>
      </div>`;
    }

    return `
      <div class="grid-4">
        <a class="stat tone-amber" href="#/health">
          <span class="stat-top">Калории ${ICONS.flame}</span>
          <span class="stat-value">${fmtInt(m.kcal)} <small>/ ${fmtInt(s.goalKcal)} ккал</small></span>
          <span class="progress amber"><span style="width:${kcalPct}%"></span></span>
          <span class="stat-sub">${fmtPct(kcalPct)} дневной нормы</span>
        </a>
        <a class="stat tone-blue" href="#/health">
          <span class="stat-top">Вода ${ICONS.drop}</span>
          <span class="stat-value">${fmtInt(water)} <small>/ ${fmtInt(s.goalWater)} мл</small></span>
          <span class="progress blue"><span style="width:${waterPct}%"></span></span>
          <span class="stat-sub">${fmtPct(waterPct)} от цели</span>
        </a>
        <a class="stat tone-green" href="#/reading">
          <span class="stat-top">Чтение сегодня ${ICONS.book}</span>
          <span class="stat-value">${fmtInt(pagesToday)} <small>/ ${fmtInt(s.goalPages)} стр.</small></span>
          <span class="progress"><span style="width:${pagesPct}%"></span></span>
          <span class="stat-sub">${fmtPct(pagesPct)} дневной цели</span>
        </a>
        <a class="stat ${ts.total < 0 ? 'tone-red' : 'tone-green'}" href="#/trades">
          <span class="stat-top">Сделки за месяц ${ICONS.trades}</span>
          <span class="stat-value">${ts.closedCount ? fmtMoney(ts.total) : '—'} <small>${ts.count} шт.</small></span>
          <span class="stat-sub">${ts.closedCount ? `Winrate ${fmtPct(ts.winrate)}` : 'Закрытых сделок пока нет'}</span>
        </a>
      </div>

      ${remBanner}

      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2 class="card-title">Питание сегодня</h2><button class="card-link" data-action="go-health">Открыть дневник</button></div>
          <div class="progress-row"><span>Калории</span><strong>${fmtInt(m.kcal)} / ${fmtInt(s.goalKcal)} ккал · ${fmtPct(kcalPct)}</strong></div>
          <div class="progress amber"><span style="width:${kcalPct}%"></span></div>
          <div class="macro-grid" style="margin-top:14px">
            <div class="macro"><strong>${fmtNum(m.protein, 1)} г</strong><span>Белки · ${fmtPct(pct(m.protein, s.goalProtein))}</span></div>
            <div class="macro"><strong>${fmtNum(m.fat, 1)} г</strong><span>Жиры · ${fmtPct(pct(m.fat, s.goalFat))}</span></div>
            <div class="macro"><strong>${fmtNum(m.carbs, 1)} г</strong><span>Углеводы · ${fmtPct(pct(m.carbs, s.goalCarbs))}</span></div>
          </div>
          <div style="margin-top:14px" class="progress-row"><span>Вода</span><strong>${fmtInt(water)} / ${fmtInt(s.goalWater)} мл</strong></div>
          <div class="progress blue"><span style="width:${waterPct}%"></span></div>
          <div class="water-row" style="margin-top:12px">
            <button class="btn btn-sm btn-secondary" data-action="add-water-today" data-ml="200">+200 мл</button>
            <button class="btn btn-sm btn-secondary" data-action="add-water-today" data-ml="250">+250 мл</button>
            <button class="btn btn-sm btn-secondary" data-action="add-water-today" data-ml="500">+500 мл</button>
          </div>
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">Чтение</h2><button class="card-link" data-action="go-reading">К книгам</button></div>
          <div class="progress-row"><span>Сегодня</span><strong>${fmtInt(pagesToday)} / ${fmtInt(s.goalPages)} стр. · ${fmtPct(pagesPct)}</strong></div>
          <div class="progress"><span style="width:${pagesPct}%"></span></div>
          <div class="list" style="margin-top:10px">
            ${activeBooks.length ? activeBooks.slice(0, 3).map((b) => {
              const p = bookProgress(b);
              return `
              <div class="row">
                <div class="row-main">
                  <div class="row-title">${esc(b.title)}</div>
                  <div class="row-sub">${b.author ? esc(b.author) + ' · ' : ''}${fmtInt(p.done)} из ${fmtInt(b.pages)} стр. · ${fmtPct(p.pct, 1)}</div>
                  <div class="progress amber" style="margin-top:7px"><span style="width:${p.pct}%"></span></div>
                </div>
              </div>`;
            }).join('') : `<div class="empty" style="margin-top:12px"><strong>Книг пока нет</strong>Добавьте первую книгу и отмечайте прочитанные страницы.</div>`}
          </div>
          ${activeBooks.length > 3 ? `<p class="small muted" style="margin-top:8px">Ещё книг в процессе: ${activeBooks.length - 3}</p>` : ''}
        </section>
      </div>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Напоминания</h2><button class="card-link" data-action="open-reminders">Настроить</button></div>
        ${remActive
          ? `<p class="small"><strong>${esc(remSummary)}</strong></p><p class="small muted" style="margin-top:4px">${remPerm === 'granted' ? 'Уведомления разрешены.' : 'Уведомления не разрешены — напоминания показываются внутри приложения.'}</p>`
          : `<p class="small muted">Поставьте напоминание пить воду, читать или подводить итоги дня. Настройки откроются здесь же.</p>
          <div style="margin-top:12px"><button class="btn btn-sm" data-action="open-reminders">${ICONS.bell} Включить напоминание</button></div>`}
      </section>`;
  }

  /* ===================== Экраны: Задачи и Заметки ===================== */
  function plannerItems(tab, date) {
    const src = tab === 'tasks' ? state.tasks : state.notes;
    return src.filter((x) => x && x.date === date).sort((a, b) => (Number(a.created) || 0) - (Number(b.created) || 0) || String(a.id).localeCompare(String(b.id)));
  }
  function dayColorOf(tab, date) {
    const dc = (state.dayColors && state.dayColors[tab]) || {};
    return cleanColor(dc[date]);
  }
  function plannerUiKey(tab) { return tab === 'tasks' ? 'task' : 'note'; }
  function shiftPlannerMonth(tab, delta) {
    const pk = plannerUiKey(tab);
    const day = isDateStr(ui[pk + 'Day']) ? ui[pk + 'Day'] : todayStr();
    const ym = /^\d{4}-\d{2}$/.test(ui[pk + 'Month'] || '') ? ui[pk + 'Month'] : day.slice(0, 7);
    const [y, m] = ym.split('-').map(Number);
    const target = new Date(y, m - 1 + delta, 1);
    const dim = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    const dnum = Math.min(Number(day.slice(8, 10)) || 1, dim);
    const next = `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(dnum)}`;
    ui[pk + 'Month'] = next.slice(0, 7);
    ui[pk + 'Day'] = next;
  }
  function paletteHtml(current) {
    return `<div class="palette" role="group" aria-label="Цвет строки">
        <button type="button" class="swatch-none" data-palette-opt="" aria-pressed="${!current}">Без цвета</button>
        ${COLOR_OPTIONS.map((c) => `<button type="button" class="swatch c-${c.id}" data-palette-opt="${c.id}" aria-pressed="${current === c.id}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`).join('')}
      </div><input type="hidden" name="color" value="${esc(current)}">`;
  }
  function bindPalette(root) {
    const hidden = root.querySelector('input[name="color"]');
    const opts = Array.from(root.querySelectorAll('[data-palette-opt]'));
    opts.forEach((btn) => btn.addEventListener('click', () => {
      if (hidden) hidden.value = btn.dataset.paletteOpt || '';
      opts.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }));
  }
  function colorPickerModal(title, current, onPick) {
    openModal({
      title,
      body: `<p class="small muted" style="margin-bottom:12px">Выберите цвет строки или оставьте её без цвета.</p>
        <div class="palette palette-lg" role="group" aria-label="Цвет строки">
          ${COLOR_OPTIONS.map((c) => `<button type="button" class="swatch c-${c.id}" data-pick="${c.id}" aria-pressed="${current === c.id}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`).join('')}
          <button type="button" class="swatch-none" data-pick="" aria-pressed="${!current}" aria-label="Без цвета" title="Без цвета">Без цвета</button>
        </div>`,
      onMount(root, close) {
        root.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
          const c = cleanColor(b.dataset.pick);
          close();
          onPick(c);
        }));
      },
    });
  }
  function renderPlanner(tab) {
    const isTasks = tab === 'tasks';
    const today = todayStr();
    const pk = plannerUiKey(tab);
    const day = isDateStr(ui[pk + 'Day']) ? ui[pk + 'Day'] : today;
    const ym = /^\d{4}-\d{2}$/.test(ui[pk + 'Month'] || '') ? ui[pk + 'Month'] : day.slice(0, 7);
    const [y, m] = ym.split('-').map(Number);
    const firstDow = (new Date(y, m - 1, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(y, m, 0).getDate();
    const counts = {};
    (isTasks ? state.tasks : state.notes).forEach((x) => { if (x && x.date) counts[x.date] = (counts[x.date] || 0) + 1; });
    const cells = [];
    for (let i = 0; i < firstDow; i++) cells.push('<span class="cal-blank" aria-hidden="true"></span>');
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${ym}-${pad(d)}`;
      const col = dayColorOf(tab, ds);
      const cnt = counts[ds] || 0;
      const cls = ['cal-day', col ? 'colored c-' + col : '', ds === today ? 'today' : '', ds === day ? 'selected' : ''].filter(Boolean).join(' ');
      cells.push(`<button type="button" class="${cls}" data-action="cal-pick" data-tab="${tab}" data-date="${ds}" aria-label="${esc(dateHeading(ds))}${cnt ? `, записей: ${cnt}` : ''}"${ds === day ? ' aria-current="date"' : ''}><span class="cal-num">${d}</span>${cnt ? `<span class="cal-mark" title="Записей: ${cnt}">${cnt}</span>` : ''}</button>`);
    }
    const dow = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const items = plannerItems(tab, day);
    const dayCol = dayColorOf(tab, day);
    const dayIsToday = day === today;
    const addLabel = isTasks ? 'Новая задача' : 'Новая заметка';
    const listHtml = items.length
      ? `<div class="list">${items.map(isTasks ? renderTaskRow : renderNoteRow).join('')}</div>`
      : `<div class="empty"><strong>${isTasks ? 'На эту дату задач нет' : 'На эту дату заметок нет'}</strong>${isTasks ? 'Нажмите «Новая задача», чтобы добавить.' : 'Нажмите «Новая заметка», чтобы записать.'}</div>`;
    const summary = isTasks && items.length
      ? `<span class="small muted">Выполнено ${items.filter((t) => t.done).length} из ${items.length}</span>`
      : '';
    return `
      <div class="planner">
        <section class="card">
          <div class="cal-head">
            <button type="button" class="icon-btn" data-action="cal-move" data-tab="${tab}" data-n="-1" aria-label="Предыдущий месяц">${ICONS.chevL}</button>
            <h2>${esc(MONTHS_FULL[m - 1])} ${y}</h2>
            <button type="button" class="icon-btn" data-action="cal-move" data-tab="${tab}" data-n="1" aria-label="Следующий месяц">${ICONS.chevR}</button>
          </div>
          <div class="cal-grid" aria-label="Календарь">
            ${dow.map((w) => `<div class="cal-dow">${w}</div>`).join('')}
            ${cells.join('')}
          </div>
          <p class="hint" style="margin-top:10px">Нажмите на дату, чтобы открыть её записи. Цвет даты задаётся в карточке рядом.</p>
        </section>

        <section class="card planner-day">
          <div class="day-head">
            <div>
              <h2>${esc(dateHeading(day))}</h2>
              ${summary}
            </div>
            <div class="toolbar">
              ${dayIsToday ? '' : `<button type="button" class="btn btn-sm btn-secondary" data-action="cal-today" data-tab="${tab}">Сегодня</button>`}
              <button type="button" class="btn" data-action="${isTasks ? 'task-add' : 'note-add'}">${ICONS.plus} ${addLabel}</button>
            </div>
          </div>
          <div class="day-colors">
            <span class="small muted">Цвет даты</span>
            <div class="palette" role="group" aria-label="Цвет даты">
              ${COLOR_OPTIONS.map((c) => `<button type="button" class="swatch c-${c.id}" data-action="date-color" data-tab="${tab}" data-date="${day}" data-color="${c.id}" aria-pressed="${dayCol === c.id}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`).join('')}
              <button type="button" class="swatch-none" data-action="date-color" data-tab="${tab}" data-date="${day}" data-color="" aria-pressed="${!dayCol}" aria-label="Без цвета" title="Без цвета">Без цвета</button>
            </div>
          </div>
          ${listHtml}
        </section>
      </div>`;
  }
  function renderTasks() { return renderPlanner('tasks'); }
  function renderNotes() { return renderPlanner('notes'); }
  function renderTaskRow(t) {
    const color = cleanColor(t.color);
    const done = !!t.done;
    return `
      <div class="row item-row ${color ? 'colored c-' + color : ''}">
        <button type="button" class="task-check ${done ? 'is-done' : ''}" data-action="task-toggle" data-id="${esc(t.id)}" aria-pressed="${done}" aria-label="${done ? 'Вернуть в работу' : 'Отметить выполненной'}" title="${done ? 'Выполнено' : 'Отметить выполненной'}">${done ? ICONS.check : ''}</button>
        <div class="row-main"><div class="row-title ${done ? 'done' : ''}">${esc(t.title)}</div></div>
        <div class="row-end">
          <button type="button" class="btn-icon color-btn" data-action="task-color" data-id="${esc(t.id)}" aria-label="Цвет задачи" title="Цвет строки">${color ? `<span class="color-dot c-${color}"></span>` : ICONS.palette}</button>
          <button type="button" class="btn-icon" data-action="task-edit" data-id="${esc(t.id)}" aria-label="Изменить задачу">${ICONS.edit}</button>
          <button type="button" class="btn-icon danger" data-action="task-del" data-id="${esc(t.id)}" aria-label="Удалить задачу">${ICONS.trash}</button>
        </div>
      </div>`;
  }
  function renderNoteRow(n) {
    const color = cleanColor(n.color);
    return `
      <div class="row item-row ${color ? 'colored c-' + color : ''}">
        <div class="row-main"><div class="note-text">${esc(n.text)}</div></div>
        <div class="row-end">
          <button type="button" class="btn-icon color-btn" data-action="note-color" data-id="${esc(n.id)}" aria-label="Цвет заметки" title="Цвет строки">${color ? `<span class="color-dot c-${color}"></span>` : ICONS.palette}</button>
          <button type="button" class="btn-icon" data-action="note-edit" data-id="${esc(n.id)}" aria-label="Изменить заметку">${ICONS.edit}</button>
          <button type="button" class="btn-icon danger" data-action="note-del" data-id="${esc(n.id)}" aria-label="Удалить заметку">${ICONS.trash}</button>
        </div>
      </div>`;
  }
  function taskModal(existing) {
    const t = existing || { title: '', date: ui.taskDay || todayStr(), done: false, color: '' };
    openModal({
      title: existing ? 'Изменить задачу' : 'Новая задача',
      submitLabel: existing ? 'Сохранить' : 'Добавить задачу',
      body: `
        <div class="form-grid">
          <div class="field span-2"><label for="tk-title">Задача</label><input class="input" id="tk-title" name="title" placeholder="Например, позвонить в сервис" value="${esc(t.title)}" autocomplete="off"><span class="error-text" data-error="title"></span></div>
          <div class="field"><label for="tk-date">Дата</label><input class="input" id="tk-date" name="date" type="date" value="${esc(t.date)}"></div>
          <div class="field"><span class="field-label">Цвет строки</span>${paletteHtml(cleanColor(t.color))}</div>
          ${existing ? `<div class="field span-2"><label class="check"><input type="checkbox" name="done" ${t.done ? 'checked' : ''}> Выполнена</label></div>` : ''}
        </div>`,
      onMount: bindPalette,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const title = String(fd.get('title') || '').trim();
        if (!title) { setInvalid(form, 'title', 'Напишите, что нужно сделать'); return; }
        const date = isDateStr(val(fd, 'date')) ? val(fd, 'date') : todayStr();
        const rec = {
          id: existing ? existing.id : uid(),
          title: title.slice(0, 300),
          date,
          done: existing ? !!fd.get('done') : false,
          color: cleanColor(val(fd, 'color')),
          created: existing ? (Number(existing.created) || Date.now()) : Date.now(),
        };
        if (existing) state.tasks = state.tasks.map((x) => (x.id === existing.id ? rec : x));
        else state.tasks.push(rec);
        ui.taskDay = date; ui.taskMonth = date.slice(0, 7);
        save(); close(); render(); toast(existing ? 'Задача обновлена' : 'Задача добавлена');
      },
    });
  }
  function noteModal(existing) {
    const n = existing || { text: '', date: ui.noteDay || todayStr(), color: '' };
    openModal({
      title: existing ? 'Изменить заметку' : 'Новая заметка',
      submitLabel: existing ? 'Сохранить' : 'Добавить заметку',
      body: `
        <div class="form-grid">
          <div class="field span-2"><label for="nt-text">Заметка</label><textarea class="input" id="nt-text" name="text" rows="6" placeholder="Текст заметки">${esc(n.text)}</textarea><span class="error-text" data-error="text"></span></div>
          <div class="field"><label for="nt-date">Дата</label><input class="input" id="nt-date" name="date" type="date" value="${esc(n.date)}"></div>
          <div class="field"><span class="field-label">Цвет строки</span>${paletteHtml(cleanColor(n.color))}</div>
        </div>`,
      onMount: bindPalette,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const text = String(fd.get('text') || '').trim();
        if (!text) { setInvalid(form, 'text', 'Введите текст заметки'); return; }
        const date = isDateStr(val(fd, 'date')) ? val(fd, 'date') : todayStr();
        const rec = {
          id: existing ? existing.id : uid(),
          text: text.slice(0, 4000),
          date,
          color: cleanColor(val(fd, 'color')),
          created: existing ? (Number(existing.created) || Date.now()) : Date.now(),
        };
        if (existing) state.notes = state.notes.map((x) => (x.id === existing.id ? rec : x));
        else state.notes.push(rec);
        ui.noteDay = date; ui.noteMonth = date.slice(0, 7);
        save(); close(); render(); toast(existing ? 'Заметка обновлена' : 'Заметка добавлена');
      },
    });
  }

  /* ===================== Экран: Сделки ===================== */
  function renderTrades() {
    const list = filterTrades();
    const s = tradeStats(list);
    const series = balanceSeries(list);
    const openCount = state.trades.filter((t) => t.outcome === 'open').length;
    const balanceNow = series[series.length - 1].value;
    const pf = s.profitFactor === Infinity ? '∞' : fmtNum(s.profitFactor, 2);

    return `
      <div class="toolbar">
        <button class="btn" data-action="trade-add">${ICONS.plus} Новая сделка</button>
        <div class="seg" role="group" aria-label="Тип сделок">
          ${[['all', 'Все'], ['closed', 'Закрытые'], ['open', `Открытые${openCount ? ` (${openCount})` : ''}`]].map(([v, l]) => `<button data-action="trade-filter" data-value="${v}" aria-pressed="${ui.tradeFilter === v}">${l}</button>`).join('')}
        </div>
        <select class="input grow" aria-label="Период" data-action="trade-period" style="max-width:220px">
          ${[['all', 'За всё время'], ['30', 'Последние 30 дней'], ['90', 'Последние 90 дней'], ['365', 'Последний год']].map(([v, l]) => `<option value="${v}" ${ui.tradePeriod === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
      </div>

      <div class="grid-4">
        <div class="stat ${s.total < 0 ? 'tone-red' : 'tone-green'}"><span class="stat-top">Результат</span><span class="stat-value">${s.closedCount ? fmtMoney(s.total) : '—'}</span><span class="stat-sub">${s.closedCount} ${plural(s.closedCount, 'закрытая сделка', 'закрытые сделки', 'закрытых сделок')}</span></div>
        <div class="stat"><span class="stat-top">Winrate</span><span class="stat-value">${s.closedCount ? fmtPct(s.winrate) : '—'}</span><span class="stat-sub">${s.wins} прибыльных · ${s.losses} убыточных</span></div>
        <div class="stat"><span class="stat-top">Профит-фактор</span><span class="stat-value">${s.closedCount ? pf : '—'}</span><span class="stat-sub">Средняя сделка: ${s.closedCount ? fmtMoney(s.avg) : '—'}</span></div>
        <div class="stat"><span class="stat-top">Баланс</span><span class="stat-value">${fmtAmount(balanceNow)}</span><span class="stat-sub">Старт: ${fmtAmount(Number(state.ui.balanceStart) || 0)}</span></div>
      </div>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Кривая баланса</h2><span class="small muted">${s.closedCount ? `Лучшая ${fmtMoney(s.best)} · худшая ${fmtMoney(s.worst)}` : ''}</span></div>
        ${s.closedCount ? `<div id="balanceChart">${balanceChartSvg(series)}</div>` : `<div class="empty"><strong>График появится после первой закрытой сделки</strong>Внесите сделку с результатом, и здесь построится кривая баланса.</div>`}
      </section>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Сделки</h2><span class="small muted">${list.length} ${plural(list.length, 'запись', 'записи', 'записей')}</span></div>
        ${list.length ? `<div class="list">${list.map(renderTradeRow).join('')}</div>` : `<div class="empty"><strong>${state.trades.length ? 'За выбранный фильтр сделок нет' : 'Журнал пуст'}</strong>${state.trades.length ? 'Смените фильтр или период.' : 'Нажмите «Новая сделка», чтобы записать первую.'}</div>`}
      </section>`;
  }
  function renderTradeRow(t) {
    const pnl = computePnl(t);
    const pips = tradePips(t);
    const outcomePill = t.outcome === 'open' ? '<span class="pill pill-warn">Открыта</span>'
      : pnl > 0 ? `<span class="pill pill-buy">Прибыль ${fmtMoney(pnl)}</span>`
      : pnl < 0 ? `<span class="pill pill-sell">Убыток ${fmtMoney(pnl)}</span>`
      : '<span class="pill pill-muted">Безубыток</span>';
    const parts = [`${t.direction === 'buy' ? 'Покупка' : 'Продажа'} · ${t.volume} лот`];
    if (Number.isFinite(t.entry)) parts.push(`вход ${fmtNum(t.entry, 5)}`);
    if (Number.isFinite(t.exit)) parts.push(`выход ${fmtNum(t.exit, 5)}`);
    if (Number.isFinite(t.stop)) parts.push(`SL ${fmtNum(t.stop, 5)}`);
    if (Number.isFinite(t.take)) parts.push(`TP ${fmtNum(t.take, 5)}`);
    if (Number.isFinite(t.risk)) parts.push(`риск ${fmtNum(t.risk, 2)}%`);
    if (pips !== null) parts.push(`${fmtNum(pips, 1)} п.`);
    if (t.session) parts.push(SESSION_LABELS[t.session]);
    const tags = (t.tags || '').split(',').map((x) => x.trim()).filter(Boolean);
    return `
      <div class="row">
        <div class="row-main">
          <div class="row-title">${esc(t.asset)} <span class="pill ${t.direction === 'buy' ? 'pill-buy' : 'pill-sell'}">${t.direction === 'buy' ? 'BUY' : 'SELL'}</span></div>
          <div class="row-sub">${esc(shortDate(t.date))}${t.time ? ', ' + esc(t.time) : ''} · ${esc(parts.join(' · '))}</div>
          ${tags.length ? `<div class="row-sub" style="margin-top:3px">${tags.map((x) => `<span class="pill pill-muted">${esc(x)}</span>`).join(' ')}</div>` : ''}
          ${t.notes ? `<div class="row-sub" style="margin-top:3px">${esc(t.notes)}</div>` : ''}
        </div>
        <div class="row-end">
          ${outcomePill}
          <button class="btn-icon" data-action="trade-edit" data-id="${t.id}" aria-label="Изменить сделку">${ICONS.edit}</button>
          <button class="btn-icon danger" data-action="trade-del" data-id="${t.id}" aria-label="Удалить сделку">${ICONS.trash}</button>
        </div>
      </div>`;
  }
  function balanceChartSvg(pts) {
    const W = 360, H = 200, padL = 8, padR = 8, padT = 22, padB = 24;
    const values = pts.map((p) => p.value);
    const [min, max] = snapRange(Math.min(...values), Math.max(...values));
    const span = max - min;
    const x = (i) => padL + (pts.length === 1 ? 0 : (i / (pts.length - 1)) * (W - padL - padR));
    const y = (v) => padT + (1 - (v - min) / span) * (H - padT - padB);
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
    const area = `${line} L${x(pts.length - 1).toFixed(1)},${H - padB} L${x(0).toFixed(1)},${H - padB} Z`;
    const lastPt = pts[pts.length - 1];
    const first = pts[0].value;
    const last = lastPt.value;
    const step = Math.max(1, Math.ceil((pts.length - 1) / 5));
    const labels = pts.map((p, i) => (i === 0 || i === pts.length - 1 || i % step === 0) && p.date
      ? `<text x="${clamp(x(i), 24, W - 24).toFixed(1)}" y="${H - 5}" text-anchor="middle">${esc(shortDate(p.date))}</text>` : '').join('');
    const minLabel = fmtNum(min, 2), maxLabel = fmtNum(max, 2);
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Кривая баланса">
      <defs><linearGradient id="balFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1f7a5c" stop-opacity=".22"/><stop offset="1" stop-color="#1f7a5c" stop-opacity="0"/></linearGradient></defs>
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#dbe4dc" stroke-width="1"/>
      <text x="${padL}" y="${padT - 4}" text-anchor="start">${esc(maxLabel)}</text>
      <text x="${padL}" y="${H - padB - 5}" text-anchor="start">${esc(minLabel)}</text>
      <path d="${area}" fill="url(#balFill)"/>
      <path d="${line}" fill="none" stroke="${last >= first ? '#1f7a5c' : '#b83a2f'}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      <circle cx="${x(pts.length - 1).toFixed(1)}" cy="${y(last).toFixed(1)}" r="4" fill="${last >= first ? '#1f7a5c' : '#b83a2f'}"/>
      ${labels}
    </svg>`;
  }
  function tradeModal(existing) {
    const t = existing || { asset: '', direction: 'buy', volume: 0.1, assetType: 'forex', entry: '', exit: '', stop: '', take: '', pnl: '', risk: '', session: '', date: todayStr(), time: nowHM(), tags: '', notes: '', outcome: 'win' };
    const outcome = existing ? (existing.outcome === 'open' ? 'open' : existing.outcome === 'breakeven' ? 'breakeven' : (Number.isFinite(computePnl(existing)) && computePnl(existing) >= 0 ? 'win' : 'loss')) : 'win';
    openModal({
      title: existing ? 'Изменить сделку' : 'Новая сделка',
      submitLabel: existing ? 'Сохранить' : 'Добавить сделку',
      body: `
        <div class="form-grid form-grid-3">
          <div class="field span-2"><label for="tr-asset">Инструмент</label><input class="input" id="tr-asset" name="asset" list="assetList" placeholder="EURUSD" value="${esc(t.asset)}" autocomplete="off"><span class="error-text" data-error="asset"></span></div>
          <datalist id="assetList"><option value="EURUSD"><option value="GBPUSD"><option value="USDJPY"><option value="XAUUSD"><option value="US500"><option value="BTCUSD"></datalist>
          <div class="field"><label for="tr-type">Тип актива</label><select class="input" id="tr-type" name="assetType"><option value="forex" ${t.assetType === 'forex' ? 'selected' : ''}>Форекс / CFD</option><option value="futures" ${t.assetType === 'futures' ? 'selected' : ''}>Фьючерс</option></select></div>
          <div class="field"><label for="tr-dir">Направление</label><select class="input" id="tr-dir" name="direction"><option value="buy" ${t.direction === 'buy' ? 'selected' : ''}>Покупка (Long)</option><option value="sell" ${t.direction === 'sell' ? 'selected' : ''}>Продажа (Short)</option></select></div>
          <div class="field"><label for="tr-vol">Объём, лот</label><input class="input" id="tr-vol" name="volume" type="number" inputmode="decimal" step="0.01" min="0" value="${esc(t.volume)}"><span class="error-text" data-error="volume"></span></div>
          <div class="field"><label for="tr-date">Дата</label><input class="input" id="tr-date" name="date" type="date" value="${esc(t.date)}"></div>
          <div class="field"><label for="tr-time">Время</label><input class="input" id="tr-time" name="time" type="time" value="${esc(t.time)}"></div>
          <div class="field"><label for="tr-session">Сессия</label><select class="input" id="tr-session" name="session"><option value="">—</option>${Object.entries(SESSION_LABELS).map(([k, v]) => `<option value="${k}" ${t.session === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
          <div class="field"><label for="tr-entry">Цена входа</label><input class="input" id="tr-entry" name="entry" type="number" inputmode="decimal" step="any" value="${t.entry === '' ? '' : esc(t.entry)}"></div>
          <div class="field"><label for="tr-exit">Цена выхода</label><input class="input" id="tr-exit" name="exit" type="number" inputmode="decimal" step="any" value="${t.exit === '' ? '' : esc(t.exit)}"><span class="error-text" data-error="exit"></span></div>
          <div class="field"><label for="tr-stop">Стоп-лосс</label><input class="input" id="tr-stop" name="stop" type="number" inputmode="decimal" step="any" value="${t.stop === '' ? '' : esc(t.stop)}"></div>
          <div class="field"><label for="tr-take">Тейк-профит</label><input class="input" id="tr-take" name="take" type="number" inputmode="decimal" step="any" value="${t.take === '' ? '' : esc(t.take)}"></div>
          <div class="field"><label for="tr-risk">Риск, % депозита</label><input class="input" id="tr-risk" name="risk" type="number" inputmode="decimal" step="0.1" min="0" value="${t.risk === '' ? '' : esc(t.risk)}"></div>
          <div class="field"><label for="tr-outcome">Статус</label><select class="input" id="tr-outcome" name="outcome">${[['open', 'Открытая'], ['win', 'Закрытая']].map(([v, l]) => `<option value="${v}" ${(outcome === 'open') === (v === 'open') ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div class="field span-2"><label for="tr-pnl">Результат, валюта счёта (необязательно)</label><input class="input" id="tr-pnl" name="pnl" type="number" inputmode="decimal" step="any" placeholder="Можно оставить пустым" value="${Number.isFinite(t.pnl) && t.outcome !== 'open' ? esc(t.pnl) : ''}"><span class="error-text" data-error="pnl"></span><span class="hint" id="pnlHint"></span></div>
          <div class="field span-2"><label for="tr-tags">Теги / стратегия</label><input class="input" id="tr-tags" name="tags" placeholder="пробой, тренд, новости" value="${esc(t.tags || '')}"><span class="hint">Через запятую — потом удобно фильтровать глазами.</span></div>
          <div class="field span-2"><label for="tr-notes">Заметка</label><textarea class="input" id="tr-notes" name="notes" rows="2" placeholder="Что сработало, что нет, эмоции">${esc(t.notes || '')}</textarea></div>
        </div>`,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const asset = val(fd, 'asset');
        if (!asset) { setInvalid(form, 'asset', 'Укажите инструмент, например EURUSD'); return; }
        const volume = num(val(fd, 'volume'));
        if (!(volume > 0)) { setInvalid(form, 'volume', 'Объём должен быть больше нуля'); return; }
        const outcome = val(fd, 'outcome');
        const entry = num(val(fd, 'entry'));
        const exit = num(val(fd, 'exit'));
        let pnl = num(val(fd, 'pnl'));
        const assetType = val(fd, 'assetType') === 'futures' ? 'futures' : 'forex';
        const direction = val(fd, 'direction') === 'sell' ? 'sell' : 'buy';
        if (outcome === 'open') pnl = null;
        else if (!Number.isFinite(pnl)) {
          if (assetType === 'forex' && Number.isFinite(entry) && Number.isFinite(exit)) {
            pnl = (exit - entry) * (direction === 'buy' ? 1 : -1) * volume * 100000;
          } else {
            setInvalid(form, 'pnl', assetType === 'futures'
              ? 'Для фьючерсов укажите результат вручную'
              : 'Укажите результат в валюте или цены входа и выхода');
            return;
          }
        }
        const finalOutcome = pnl === 0 ? 'breakeven' : pnl > 0 ? 'win' : 'loss';
        const stop = num(val(fd, 'stop'));
        const take = num(val(fd, 'take'));
        const risk = num(val(fd, 'risk'));
        const rec = {
          id: existing ? existing.id : uid(),
          asset: asset.toUpperCase(),
          assetType,
          direction,
          volume,
          entry: Number.isFinite(entry) ? entry : null,
          exit: Number.isFinite(exit) ? exit : null,
          stop: Number.isFinite(stop) ? stop : null,
          take: Number.isFinite(take) ? take : null,
          risk: Number.isFinite(risk) ? risk : null,
          outcome: outcome === 'open' ? 'open' : finalOutcome,
          pnl: Number.isFinite(pnl) ? round(pnl, 2) : null,
          session: val(fd, 'session'),
          date: val(fd, 'date') || todayStr(),
          time: val(fd, 'time'),
          tags: val(fd, 'tags'),
          notes: val(fd, 'notes'),
        };
        if (existing) state.trades = state.trades.map((x) => (x.id === existing.id ? rec : x));
        else state.trades.push(rec);
        save(); close(); render(); toast(existing ? 'Сделка обновлена' : 'Сделка добавлена');
      },
      onMount(root) {
        const outcomeEl = root.querySelector('#tr-outcome');
        const typeEl = root.querySelector('#tr-type');
        const hint = root.querySelector('#pnlHint');
        const pnlEl = root.querySelector('#tr-pnl');
        const sync = () => {
          const open = outcomeEl.value === 'open';
          pnlEl.closest('.field').style.display = open ? 'none' : '';
          hint.textContent = typeEl.value === 'futures'
            ? 'Для фьючерсов результат вводится вручную — как в отчёте брокера.'
            : 'Если оставить пустым, результат посчитается по ценам: (выход − вход) × направление × объём × 100000 — для пар с котировкой в валюте счёта (например, EURUSD). Для USDJPY, золота, индексов и крипты укажите результат из отчёта брокера.';
        };
        outcomeEl.addEventListener('change', sync);
        typeEl.addEventListener('change', sync);
        sync();
      },
    });
  }

  /* ===================== Экран: Здоровье ===================== */
  function renderHealth() {
    const day = ui.day;
    const isToday = day === todayStr();
    const items = dayMeals(day);
    const m = dayMacros(day);
    const water = dayWater(day);
    const s = state.settings;
    const weights = state.weights.slice().sort((a, b) => a.date.localeCompare(b.date));
    const lastW = weights.length ? weights[weights.length - 1] : null;

    return `
      <div class="toolbar">
        <div class="day-nav">
          <button class="icon-btn" data-action="health-shift" data-n="-1" aria-label="Предыдущий день">${ICONS.chevL}</button>
          <input class="input" type="date" id="healthDay" aria-label="Дата" value="${day}" max="${todayStr()}" style="width:160px">
          <button class="icon-btn" data-action="health-shift" data-n="1" aria-label="Следующий день" ${isToday ? 'disabled' : ''}>${ICONS.chevR}</button>
        </div>
        <span class="small muted">${isToday ? 'Сегодня' : longDate(day)}</span>
        ${isToday ? '' : `<button class="btn btn-sm btn-secondary" data-action="health-today">Сегодня</button>`}
      </div>

      <div class="grid-4">
        <div class="stat tone-amber"><span class="stat-top">Калории ${ICONS.flame}</span><span class="stat-value">${fmtInt(m.kcal)} <small>/ ${fmtInt(s.goalKcal)}</small></span><span class="progress amber"><span style="width:${pct(m.kcal, s.goalKcal)}%"></span></span><span class="stat-sub">${fmtPct(pct(m.kcal, s.goalKcal))} нормы</span></div>
        <div class="stat tone-green"><span class="stat-top">Белки</span><span class="stat-value">${fmtNum(m.protein, 1)} <small>/ ${fmtInt(s.goalProtein)} г</small></span><span class="progress"><span style="width:${pct(m.protein, s.goalProtein)}%"></span></span><span class="stat-sub">${fmtPct(pct(m.protein, s.goalProtein))}</span></div>
        <div class="stat tone-amber"><span class="stat-top">Жиры</span><span class="stat-value">${fmtNum(m.fat, 1)} <small>/ ${fmtInt(s.goalFat)} г</small></span><span class="progress amber"><span style="width:${pct(m.fat, s.goalFat)}%"></span></span><span class="stat-sub">${fmtPct(pct(m.fat, s.goalFat))}</span></div>
        <div class="stat tone-blue"><span class="stat-top">Углеводы</span><span class="stat-value">${fmtNum(m.carbs, 1)} <small>/ ${fmtInt(s.goalCarbs)} г</small></span><span class="progress blue"><span style="width:${pct(m.carbs, s.goalCarbs)}%"></span></span><span class="stat-sub">${fmtPct(pct(m.carbs, s.goalCarbs))}</span></div>
      </div>

      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2 class="card-title">Рацион · ${isToday ? 'сегодня' : shortDate(day)}</h2><button class="btn btn-sm" data-action="meal-add">${ICONS.plus} Добавить продукт</button></div>
          ${items.length ? `<div class="list">${items.map((it, idx) => `
            <div class="row">
              <div class="row-main">
                <div class="row-title">${esc(it.name)} <span class="muted small">· ${fmtNum(it.grams, 0)} г</span></div>
                <div class="row-sub">${fmtInt(it.kcal)} ккал · Б ${fmtNum(it.protein, 1)} / Ж ${fmtNum(it.fat, 1)} / У ${fmtNum(it.carbs, 1)} г</div>
              </div>
              <div class="row-end"><button class="btn-icon danger" data-action="meal-del" data-idx="${idx}" aria-label="Удалить ${esc(it.name)}">${ICONS.trash}</button></div>
            </div>`).join('')}</div>`
            : `<div class="empty"><strong>За этот день записей нет</strong>Добавьте продукт порцией в граммах — КБЖУ посчитается автоматически из базы продуктов.</div>`}
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">Вода</h2><span class="small muted">${fmtInt(water)} / ${fmtInt(s.goalWater)} мл · ${fmtPct(pct(water, s.goalWater))}</span></div>
          <div class="progress blue"><span style="width:${pct(water, s.goalWater)}%"></span></div>
          <div class="water-row" style="margin-top:14px">
            <button class="btn btn-sm btn-secondary" data-action="add-water" data-ml="200">+200 мл</button>
            <button class="btn btn-sm btn-secondary" data-action="add-water" data-ml="250">+250 мл</button>
            <button class="btn btn-sm btn-secondary" data-action="add-water" data-ml="500">+500 мл</button>
            <button class="btn btn-sm btn-secondary" data-action="add-water" data-ml="-250" ${water <= 0 ? 'disabled' : ''}>−250 мл</button>
          </div>
        </section>
      </div>

      <section class="card">
        <div class="card-head"><h2 class="card-title">База продуктов</h2><button class="btn btn-sm btn-secondary" data-action="product-add">${ICONS.plus} Новый продукт</button></div>
        <div class="toolbar" style="margin-bottom:10px">
          <input class="input grow" id="productSearch" type="search" placeholder="Поиск по названию" aria-label="Поиск по продуктам" autocomplete="off">
        </div>
        <div id="productList">${renderProductList('')}</div>
      </section>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Вес</h2><button class="btn btn-sm btn-secondary" data-action="weight-add">${ICONS.plus} Записать вес</button></div>
        ${weights.length ? `
          <div class="progress-row" style="margin-bottom:6px"><span>Последний замер · ${esc(shortDate(lastW.date))}</span><strong>${fmtNum(lastW.kg, 1)} кг${s.goalWeight > 0 ? ` · цель ${fmtNum(s.goalWeight, 1)} кг` : ''}</strong></div>
          ${s.goalWeight > 0 && weights.length >= 2 ? `<div class="progress-row" style="margin-top:10px"><span>Прогресс к цели</span><strong>${fmtPct(weightPct(weights))}</strong></div><div class="progress ${lastW.kg <= s.goalWeight ? '' : 'amber'}"><span style="width:${weightPct(weights)}%"></span></div>` : ''}
          <div id="weightChart" style="margin-top:12px">${weightChartSvg(weights)}</div>
          <div class="list" style="margin-top:8px">${weights.slice().reverse().slice(0, 8).map((w) => `
            <div class="row"><div class="row-main"><div class="row-title">${fmtNum(w.kg, 1)} кг</div><div class="row-sub">${esc(longDate(w.date))}</div></div><div class="row-end"><button class="btn-icon danger" data-action="weight-del" data-date="${esc(w.date)}" aria-label="Удалить замер">${ICONS.trash}</button></div></div>`).join('')}</div>`
          : `<div class="empty"><strong>Замеров пока нет</strong>Записывайте вес и следите за трендом. Цель можно задать в настройках.</div>`}
      </section>`;
  }
  function weightPct(weights) {
    const goal = Number(state.settings.goalWeight);
    const first = weights[0].kg, last = weights[weights.length - 1].kg;
    if (!(goal > 0) || weights.length < 2 || first === goal) return weights.length ? 100 : 0;
    return clamp(((first - last) / (first - goal)) * 100, 0, 100);
  }
  function weightChartSvg(weights) {
    const pts = weights.slice(-30);
    if (pts.length < 2) return `<p class="small muted">График появится после двух замеров.</p>`;
    const W = 360, H = 180, padL = 10, padR = 10, padT = 22, padB = 24;
    const values = pts.map((p) => p.kg);
    let min = Math.min(...values), max = Math.max(...values);
    const goal = Number(state.settings.goalWeight);
    if (goal > 0) { min = Math.min(min, goal); max = Math.max(max, goal); }
    [min, max] = snapRange(min, max);
    const span = max - min;
    const x = (i) => padL + (i / (pts.length - 1)) * (W - padL - padR);
    const y = (v) => padT + (1 - (v - min) / span) * (H - padT - padB);
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(' ');
    const step = Math.max(1, Math.ceil((pts.length - 1) / 5));
    const labels = pts.map((p, i) => (i === 0 || i === pts.length - 1 || i % step === 0)
      ? `<text x="${clamp(x(i), 24, W - 24).toFixed(1)}" y="${H - 5}" text-anchor="middle">${esc(shortDate(p.date))}</text>` : '').join('');
    const goalLine = goal > 0 ? `<line x1="${padL}" y1="${y(goal).toFixed(1)}" x2="${W - padR}" y2="${y(goal).toFixed(1)}" stroke="#c47a17" stroke-dasharray="5 5" stroke-width="1.5"/><text x="${W - padR}" y="${(y(goal) - 5).toFixed(1)}" text-anchor="end" fill="#c47a17">цель ${fmtNum(goal, 1)}</text>` : '';
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="График веса">
      <text x="${padL}" y="${padT - 5}" text-anchor="start">${fmtNum(max, 1)} кг</text>
      <text x="${padL}" y="${H - padB - 5}" text-anchor="start">${fmtNum(min, 1)} кг</text>
      ${goalLine}
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#dbe4dc" stroke-width="1"/>
      <path d="${line}" fill="none" stroke="#2c6f8e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      <circle cx="${x(pts.length - 1).toFixed(1)}" cy="${y(pts[pts.length - 1].kg).toFixed(1)}" r="4" fill="#2c6f8e"/>
      ${labels}
    </svg>`;
  }
  function renderProductList(query) {
    const q = query.trim().toLowerCase();
    const list = state.products.slice().sort((a, b) => a.name.localeCompare(b.name, 'ru')).filter((p) => !q || p.name.toLowerCase().includes(q));
    if (!state.products.length) {
      return `<div class="empty"><strong>База продуктов пуста</strong>Добавьте продукты, которые едите чаще всего: калории, белки, жиры и углеводы на 100 г.</div>`;
    }
    if (!list.length) return `<div class="empty"><strong>Ничего не найдено</strong>Попробуйте другое название или добавьте продукт.</div>`;
    return `<div class="list">${list.map((p) => `
      <div class="row">
        <div class="row-main">
          <div class="row-title">${esc(p.name)}</div>
          <div class="row-sub">${fmtInt(p.kcal)} ккал · Б ${fmtNum(p.protein, 1)} / Ж ${fmtNum(p.fat, 1)} / У ${fmtNum(p.carbs, 1)} г на 100 г</div>
        </div>
        <div class="row-end">
          <button class="btn btn-sm btn-secondary" data-action="product-eat" data-id="${p.id}">В рацион</button>
          <button class="btn-icon" data-action="product-edit" data-id="${p.id}" aria-label="Изменить ${esc(p.name)}">${ICONS.edit}</button>
          <button class="btn-icon danger" data-action="product-del" data-id="${p.id}" aria-label="Удалить ${esc(p.name)}">${ICONS.trash}</button>
        </div>
      </div>`).join('')}</div>`;
  }
  function productModal(existing) {
    const p = existing || { name: '', kcal: '', protein: '', fat: '', carbs: '' };
    openModal({
      title: existing ? 'Изменить продукт' : 'Новый продукт',
      submitLabel: existing ? 'Сохранить' : 'Добавить в базу',
      body: `
        <div class="form-grid form-grid-3">
          <div class="field span-2"><label for="pr-name">Название</label><input class="input" id="pr-name" name="name" placeholder="Куриная грудка" value="${esc(p.name)}" autocomplete="off"><span class="error-text" data-error="name"></span></div>
          <div class="field"><label for="pr-kcal">Калории на 100 г</label><input class="input" id="pr-kcal" name="kcal" type="number" inputmode="decimal" min="0" step="any" value="${esc(p.kcal)}"><span class="error-text" data-error="kcal"></span></div>
          <div class="field"><label for="pr-protein">Белки, г</label><input class="input" id="pr-protein" name="protein" type="number" inputmode="decimal" min="0" step="any" value="${esc(p.protein)}"></div>
          <div class="field"><label for="pr-fat">Жиры, г</label><input class="input" id="pr-fat" name="fat" type="number" inputmode="decimal" min="0" step="any" value="${esc(p.fat)}"></div>
          <div class="field"><label for="pr-carbs">Углеводы, г</label><input class="input" id="pr-carbs" name="carbs" type="number" inputmode="decimal" min="0" step="any" value="${esc(p.carbs)}"></div>
        </div>
        <p class="hint" style="margin-top:10px">Значения берутся с упаковки или из справочника — в расчёте на 100 г продукта.</p>`,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const name = val(fd, 'name');
        if (!name) { setInvalid(form, 'name', 'Укажите название продукта'); return; }
        const dup = findProduct(name);
        if (dup && (!existing || dup.id !== existing.id)) { setInvalid(form, 'name', 'Такой продукт уже есть в базе'); return; }
        const kcal = num(val(fd, 'kcal'));
        if (!(kcal >= 0)) { setInvalid(form, 'kcal', 'Введите калорийность (не может быть отрицательной)'); return; }
        const rec = {
          id: existing ? existing.id : uid(),
          name,
          kcal,
          protein: Math.max(0, num(val(fd, 'protein')) || 0),
          fat: Math.max(0, num(val(fd, 'fat')) || 0),
          carbs: Math.max(0, num(val(fd, 'carbs')) || 0),
        };
        if (existing) state.products = state.products.map((x) => (x.id === existing.id ? rec : x));
        else state.products.push(rec);
        save(); close(); render(); toast(existing ? 'Продукт обновлён' : 'Продукт добавлен');
      },
    });
  }
  function mealModal(presetProduct) {
    if (!state.products.length) { toast('Сначала добавьте продукт в базу'); productModal(); return; }
    const sorted = state.products.slice().sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    openModal({
      title: 'Добавить в рацион',
      submitLabel: 'Добавить',
      body: `
        <div class="form-grid">
          <div class="field span-2"><label for="ml-product">Продукт</label><select class="input" id="ml-product" name="product">${sorted.map((p) => `<option value="${esc(p.name)}" ${presetProduct && p.name === presetProduct ? 'selected' : ''}>${esc(p.name)} — ${fmtInt(p.kcal)} ккал/100 г</option>`).join('')}</select></div>
          <div class="field span-2"><label for="ml-grams">Порция, г</label><input class="input" id="ml-grams" name="grams" type="number" inputmode="decimal" min="1" step="any" value="100"><span class="error-text" data-error="grams"></span></div>
          <div class="field span-2"><p class="hint" id="mealPreview"></p></div>
        </div>`,
      onMount(root) {
        const select = root.querySelector('#ml-product');
        const grams = root.querySelector('#ml-grams');
        const preview = root.querySelector('#mealPreview');
        const update = () => {
          const m = computeItemMacros(select.value, num(grams.value) || 0);
          preview.textContent = `Будет записано: ${fmtInt(m.kcal)} ккал · Б ${fmtNum(m.protein, 1)} г · Ж ${fmtNum(m.fat, 1)} г · У ${fmtNum(m.carbs, 1)} г`;
        };
        select.addEventListener('change', update);
        grams.addEventListener('input', update);
        update();
      },
      onSubmit(fd, close, form) {
        clearErrors(form);
        const name = val(fd, 'product');
        const grams = num(val(fd, 'grams'));
        if (!(grams > 0)) { setInvalid(form, 'grams', 'Введите вес порции больше нуля'); return; }
        const day = ui.day;
        const list = (state.meals[day] || []).slice();
        list.push({ id: uid(), name, grams: round(grams, 1), ...computeItemMacros(name, grams) });
        state.meals[day] = list;
        save(); close(); render(); toast('Добавлено в рацион');
      },
    });
  }
  function weightModal() {
    const last = latestWeight();
    openModal({
      title: 'Записать вес',
      submitLabel: 'Сохранить',
      body: `
        <div class="form-grid">
          <div class="field"><label for="wt-date">Дата</label><input class="input" id="wt-date" name="date" type="date" value="${todayStr()}"></div>
          <div class="field"><label for="wt-kg">Вес, кг</label><input class="input" id="wt-kg" name="kg" type="number" inputmode="decimal" min="1" step="0.1" value="${last ? last.kg : ''}"><span class="error-text" data-error="kg"></span></div>
        </div>
        <p class="hint" style="margin-top:10px">Если на эту дату уже есть замер, он будет заменён.</p>`,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const date = val(fd, 'date') || todayStr();
        const kg = num(val(fd, 'kg'));
        if (!(kg >= 20 && kg <= 400)) { setInvalid(form, 'kg', 'Введите вес от 20 до 400 кг'); return; }
        state.weights = state.weights.filter((w) => w.date !== date);
        state.weights.push({ date, kg: round(kg, 1) });
        state.weights.sort((a, b) => a.date.localeCompare(b.date));
        save(); close(); render(); toast('Вес записан');
      },
    });
  }

  /* ===================== Экран: Чтение ===================== */
  function renderReading() {
    const today = todayStr();
    const pagesToday = state.readingLog[today] || 0;
    const s = state.settings;
    const books = state.books.slice().sort((a, b) => Number(bookProgress(a).finished) - Number(bookProgress(b).finished));
    const finished = books.filter((b) => bookProgress(b).finished).length;
    const streak = readingStreak();

    const last14 = [];
    for (let i = 13; i >= 0; i--) { const d = addDays(today, -i); last14.push({ date: d, pages: state.readingLog[d] || 0 }); }
    const total14 = last14.reduce((a, b) => a + b.pages, 0);
    const maxPages = Math.max(s.goalPages, ...last14.map((d) => d.pages), 1);

    const dowOrder = [1, 2, 3, 4, 5, 6, 0];
    const dom = dowOrder.map((n) => Math.max(0, ...last14.filter((d) => parseDate(d.date).getDay() === n).map((d) => d.pages)));
    const domMax = Math.max(1, ...dom);

    return `
      <div class="grid-4">
        <div class="stat tone-green"><span class="stat-top">Сегодня ${ICONS.book}</span><span class="stat-value">${fmtInt(pagesToday)} <small>/ ${fmtInt(s.goalPages)} стр.</small></span><span class="progress"><span style="width:${pct(pagesToday, s.goalPages)}%"></span></span><span class="stat-sub">${fmtPct(pct(pagesToday, s.goalPages))} дневной цели</span></div>
        <div class="stat"><span class="stat-top">За 14 дней</span><span class="stat-value">${fmtInt(total14)} <small>стр.</small></span><span class="stat-sub">В среднем ${fmtNum(total14 / 14, 1)} стр./день</span></div>
        <div class="stat tone-amber"><span class="stat-top">Серия</span><span class="stat-value">${streak} <small>${plural(streak, 'день', 'дня', 'дней')}</small></span><span class="stat-sub">Подряд дней с чтением</span></div>
        <div class="stat"><span class="stat-top">Прочитано книг</span><span class="stat-value">${finished}</span><span class="stat-sub">${books.length - finished} в процессе</span></div>
      </div>

      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2 class="card-title">Сколько прочитано сегодня</h2></div>
          <form id="pagesForm" class="toolbar" novalidate>
            <div class="field grow" style="flex:1 1 140px"><label for="pagesInput">Страницы</label><input class="input" id="pagesInput" name="pages" type="number" inputmode="numeric" min="1" step="1" placeholder="Например, 25" value=""></div>
            <button class="btn" type="submit" style="align-self:flex-end">${ICONS.plus} Записать</button>
          </form>
          <p class="hint" style="margin-top:8px">Уже сегодня: ${fmtInt(pagesToday)} стр. Ввод добавляется к сумме за день.</p>
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">Чтение по дням недели</h2><span class="small muted">Цель — ${fmtInt(s.goalPages)} стр./день</span></div>
          <div class="bars" role="img" aria-label="Прочитанные страницы по дням недели за последние 14 дней">
            ${dom.map((pages, i) => `<div class="bar-col" title="${WEEKD[dowOrder[i]]}: ${pages} стр."><span class="bar-val">${pages || ''}</span><span class="bar ${s.goalPages > 0 && pages >= s.goalPages ? 'done' : ''}" style="height:${Math.max(3, Math.round((pages / domMax) * 92))}px"></span><span class="bar-day">${WEEKD[dowOrder[i]]}</span></div>`).join('')}
          </div>
          <p class="hint" style="margin-top:8px">Максимум за день недели. Сегодня — ${esc(WEEKD[new Date().getDay()])}: ${fmtInt(pagesToday)} стр.</p>
        </section>
      </div>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Книги</h2><button class="btn btn-sm" data-action="book-add">${ICONS.plus} Добавить книгу</button></div>
        ${books.length ? `<div class="stack" style="gap:12px">${books.map(renderBookCard).join('')}</div>` : `<div class="empty"><strong>Полка пуста</strong>Добавьте книгу, укажите общее число страниц — прогресс будет считаться сам.</div>`}
      </section>`;
  }
  const WEEKD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  function renderBookCard(b) {
    const p = bookProgress(b);
    return `
      <div class="card card-flat" style="padding:14px">
        <div class="toolbar" style="justify-content:space-between">
          <div style="min-width:0;flex:1 1 200px">
            <div class="row-title">${esc(b.title)}</div>
            <div class="row-sub">${b.author ? esc(b.author) + ' · ' : ''}${fmtInt(p.done)} из ${fmtInt(b.pages)} стр.${p.finished ? ' · <span class="pill pill-buy">Прочитана</span>' : ''}</div>
          </div>
          <div class="row-end">
            <button class="btn btn-sm btn-secondary" data-action="book-pages" data-id="${b.id}" ${p.finished ? 'disabled' : ''}>${ICONS.plus} Страницы</button>
            <button class="btn-icon" data-action="book-edit" data-id="${b.id}" aria-label="Изменить книгу ${esc(b.title)}">${ICONS.edit}</button>
            <button class="btn-icon danger" data-action="book-del" data-id="${b.id}" aria-label="Удалить книгу ${esc(b.title)}">${ICONS.trash}</button>
          </div>
        </div>
        <div class="progress-row" style="margin-top:12px"><span>Прогресс</span><strong>${fmtPct(p.pct, 1)}</strong></div>
        <div class="progress ${p.finished ? '' : 'amber'}"><span style="width:${p.pct}%"></span></div>
      </div>`;
  }
  function bookModal(existing) {
    const b = existing || { title: '', author: '', pages: '' };
    openModal({
      title: existing ? 'Изменить книгу' : 'Новая книга',
      submitLabel: existing ? 'Сохранить' : 'Добавить книгу',
      body: `
        <div class="form-grid">
          <div class="field span-2"><label for="bk-title">Название</label><input class="input" id="bk-title" name="title" placeholder="Как называется книга" value="${esc(b.title)}" autocomplete="off"><span class="error-text" data-error="title"></span></div>
          <div class="field"><label for="bk-author">Автор</label><input class="input" id="bk-author" name="author" placeholder="Необязательно" value="${esc(b.author || '')}" autocomplete="off"></div>
          <div class="field"><label for="bk-pages">Всего страниц</label><input class="input" id="bk-pages" name="pages" type="number" inputmode="numeric" min="1" step="1" value="${esc(b.pages)}"><span class="error-text" data-error="pages"></span></div>
        </div>
        ${existing ? `<p class="hint" style="margin-top:10px">Уже прочитано: ${fmtInt(existing.read || 0)} стр.</p>` : ''}`,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const title = val(fd, 'title');
        if (!title) { setInvalid(form, 'title', 'Введите название книги'); return; }
        const pages = num(val(fd, 'pages'));
        if (!(pages >= 1 && Number.isInteger(pages))) { setInvalid(form, 'pages', 'Целое число страниц больше нуля'); return; }
        const rec = { id: existing ? existing.id : uid(), title, author: val(fd, 'author'), pages: Math.round(pages), read: existing ? Math.min(existing.read || 0, Math.round(pages)) : 0 };
        if (existing) state.books = state.books.map((x) => (x.id === existing.id ? rec : x));
        else state.books.push(rec);
        save(); close(); render(); toast(existing ? 'Книга обновлена' : 'Книга добавлена');
      },
    });
  }
  function bookPagesModal(book) {
    const p = bookProgress(book);
    const left = Math.max(0, book.pages - p.done);
    openModal({
      title: `Сколько прочитано в «${book.title}»`,
      submitLabel: 'Прибавить',
      body: `
        <div class="form-grid">
          <div class="field span-2"><label for="bp-pages">Страниц</label><input class="input" id="bp-pages" name="pages" type="number" inputmode="numeric" min="1" step="1" value=""><span class="error-text" data-error="pages"></span></div>
          <div class="field span-2"><label class="check"><input type="checkbox" name="alsoToday" checked> Учесть в дневной норме чтения</label></div>
        </div>
        <p class="hint" style="margin-top:10px">Осталось ${fmtInt(left)} стр. из ${fmtInt(book.pages)}. Если ввести больше, книга закроется ровно на последней странице.</p>`,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const n = num(val(fd, 'pages'));
        if (!(n >= 1 && Number.isInteger(n))) { setInvalid(form, 'pages', 'Введите целое число больше нуля'); return; }
        const add = Math.min(n, left);
        state.books = state.books.map((x) => (x.id === book.id ? { ...x, read: p.done + add } : x));
        if (fd.get('alsoToday')) {
          const today = todayStr();
          state.readingLog[today] = (state.readingLog[today] || 0) + add;
        }
        save(); close(); render();
        toast(add < n ? `Книга прочитана! Записано ${add} стр.` : `Записано ${add} стр.`);
      },
    });
  }

  /* ===================== Синхронизация: интерфейс ===================== */
  function fmtSyncTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return `${pad(d.getDate())} ${MONTHS_SHORT[d.getMonth()]}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  async function copyText(text) {
    const value = String(text ?? '');
    if (!value) return;
    try { await navigator.clipboard.writeText(value); toast('Скопировано'); return; } catch (e) { /* fallback */ }
    const ta = document.createElement('textarea');
    ta.value = value; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Скопировано'); } catch (err) { toast('Не удалось скопировать — выделите текст вручную'); }
    ta.remove();
  }
  function renderPeerRow(peer) {
    const local = peer.local;
    const status = peer.lastError
      ? `<span class="sync-err">${esc(peer.lastError)}</span>`
      : peer.lastSyncAt ? `Синхронизировано ${esc(fmtSyncTime(peer.lastSyncAt))}` : 'Ещё не синхронизировался';
    return `
      <div class="sync-peer">
        <span class="sync-peer-icon" aria-hidden="true">${ICONS.monitor}</span>
        <div class="row-main">
          <div class="row-title">${esc(peer.name)} ${local ? '<span class="pill pill-muted">этот ПК</span>' : ''}</div>
          <div class="row-sub">${local ? 'Локальный хаб на этом компьютере' : esc(peer.url)}</div>
          <div class="row-sub">${status}</div>
        </div>
        ${local ? '' : `<div class="row-end">
          <button class="btn-icon" data-action="peer-edit" data-id="${esc(peer.id)}" aria-label="Изменить подключение ${esc(peer.name)}">${ICONS.edit}</button>
          <button class="btn-icon danger" data-action="peer-del" data-id="${esc(peer.id)}" aria-label="Удалить подключение ${esc(peer.name)}">${ICONS.trash}</button>
        </div>`}
      </div>`;
  }
  function renderHubConnect(info) {
    const urls = Array.isArray(info.lanUrls) ? info.lanUrls : [];
    const primary = urls[0] || '';
    const key = info.key || '';
    return `
      <div class="hub-connect">
        <div class="card-head" style="margin-bottom:8px"><h3 class="card-title">Подключение телефона к этому ПК</h3></div>
        <p class="small muted">Откройте приложение на телефоне и в разделе «Синхронизация» нажмите «Добавить ПК» — введите адрес и ключ ниже.</p>
        ${primary
          ? `<div class="copy-row"><span class="copy-label">Адрес</span><code>${esc(primary)}</code><button class="btn btn-sm btn-secondary" data-action="copy" data-copy="${esc(primary)}">Скопировать</button></div>`
          : `<p class="small sync-err">Не удалось определить IP этого ПК в локальной сети. Проверьте подключение к сети и перезапустите сервер.</p>`}
        ${urls.slice(1).map((u) => `<div class="copy-row"><span class="copy-label">Ещё адрес</span><code>${esc(u)}</code><button class="btn btn-sm btn-secondary" data-action="copy" data-copy="${esc(u)}">Скопировать</button></div>`).join('')}
        <div class="copy-row"><span class="copy-label">Ключ</span><code class="key-code">${esc(key)}</code><button class="btn btn-sm btn-secondary" data-action="copy" data-copy="${esc(key)}">Скопировать</button></div>
        <div class="toolbar" style="margin-top:10px">
          <a class="btn btn-sm btn-secondary" href="/api/ca.crt" download="dnevnik-ca.crt">${ICONS.download} Сертификат для телефона</a>
        </div>
        <p class="hint" style="margin-top:8px">На Android: скачайте сертификат, откройте его и установите как «Сертификат ЦС» (Настройки → Безопасность → Шифрование и учётные данные → Установить сертификат → Сертификат ЦС). При первом подключении разрешите приложению доступ к локальной сети. Ключ и сертификат никому не передавайте.</p>
      </div>`;
  }
  function renderSyncSection() {
    const peers = syncMeta.peers.slice().sort((a, b) => Number(!!b.local) - Number(!!a.local));
    const busy = ui.syncBusy;
    const lastOk = peers.map((p) => p.lastSyncAt).filter(Boolean).sort((a, b) => b - a)[0];
    const anyErr = peers.find((p) => p.lastError);
    const statusText = busy
      ? 'Идёт синхронизация…'
      : lastOk ? `Последняя синхронизация: ${fmtSyncTime(lastOk)}`
      : anyErr ? 'Связи с ПК пока нет'
      : 'Синхронизация ещё не выполнялась';
    return `
      <section class="card" id="syncCard">
        <div class="card-head">
          <h2 class="card-title">${ICONS.sync} Синхронизация</h2>
          <span class="sync-auto"><span class="small muted">Авто</span><button class="switch" role="switch" aria-checked="${syncMeta.auto}" aria-label="Автосинхронизация" data-action="sync-auto-toggle"></button></span>
        </div>
        <p class="small muted">Телефон переносит изменения между ПК: дома синхронизируется с домашним, на работе — с рабочим. ПК напрямую не общаются; синхронизация срабатывает, когда ПК включён и устройство в его сети.</p>
        <div class="toolbar" style="margin-top:12px">
          <button class="btn" id="syncNowBtn" data-action="sync-now" ${busy ? 'disabled' : ''}>${ICONS.sync} ${busy ? 'Синхронизация…' : 'Синхронизировать сейчас'}</button>
          <button class="btn btn-secondary" data-action="peer-add">${ICONS.plus} Добавить ПК</button>
          <span class="small muted" id="syncStatus">${esc(statusText)}</span>
        </div>
        ${peers.length
          ? `<div class="sync-peers">${peers.map(renderPeerRow).join('')}</div>`
          : `<div class="empty" style="margin-top:12px"><strong>ПК ещё не подключены</strong>${ui.hubInfo ? 'Этот компьютер — хаб синхронизации. Добавьте его адрес и ключ в приложении на телефоне.' : 'Нажмите «Добавить ПК» и укажите адрес и ключ из приложения на компьютере.'}</div>`}
        ${ui.hubInfo ? renderHubConnect(ui.hubInfo) : ''}
        <p class="hint" style="margin-top:10px">Если одну и ту же запись меняли на двух ПК без связи, после синхронизации останется более поздняя версия. Резервная копия в разделе «Профиль и данные» поможет начать с чистого листа.</p>
      </section>`;
  }
  function peerModal(existing) {
    const p = existing || { name: '', url: '', key: '' };
    openModal({
      title: existing ? 'Изменить подключение' : 'Подключить ПК',
      submitLabel: existing ? 'Сохранить' : 'Добавить и синхронизировать',
      body: `
        <div class="form-grid">
          <div class="field span-2"><label for="peer-name">Название</label><input class="input" id="peer-name" name="name" placeholder="Дом или Работа" value="${esc(p.name)}" autocomplete="off"><span class="error-text" data-error="name"></span></div>
          <div class="field span-2"><label for="peer-url">Адрес sync-сервера ПК</label><input class="input" id="peer-url" name="url" placeholder="https://192.168.1.50:8443" value="${esc(p.url)}" autocomplete="off" spellcheck="false" inputmode="url"><span class="error-text" data-error="url"></span><span class="hint">На телефоне нужен адрес с <code>https://</code> — его и ключ показывает раздел «Синхронизация» на ПК. Если ввести адрес без схемы, подставится <code>https://</code>.</span></div>
          <div class="field span-2"><label for="peer-key">Ключ доступа</label><input class="input key-input" id="peer-key" name="key" placeholder="Ключ из окна сервера на ПК" value="${esc(p.key || '')}" autocomplete="off" spellcheck="false"><span class="error-text" data-error="key"></span></div>
        </div>`,
      onSubmit(fd, close, form) {
        clearErrors(form);
        const name = (val(fd, 'name') || 'ПК').slice(0, 40);
        let url = String(fd.get('url') || '').trim();
        if (url && !/^[a-z]+:\/\//i.test(url)) url = 'https://' + url;
        url = url.replace(/\/+$/, '');
        if (!/^https?:\/\/[^/\s]+/i.test(url)) { setInvalid(form, 'url', 'Укажите адрес вида https://192.168.1.50:8443'); return; }
        const key = String(fd.get('key') || '').trim();
        if (!key) { setInvalid(form, 'key', 'Введите ключ доступа с ПК'); return; }
        if (existing) {
          Object.assign(existing, { name, url, key, lastError: '' });
        } else {
          syncMeta.peers.push({ id: 'peer-' + uid(), name, url, key, local: false, peerId: '', lastSyncAt: null, lastError: '' });
        }
        saveSyncMeta(); close(); render();
        setTimeout(() => { syncAll({ manual: true }); }, 150);
      },
    });
  }
  async function initLocalHub() {
    if (location.protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(location.hostname)) return;
    try {
      const res = await fetch('/api/hub-info', { cache: 'no-store' });
      if (!res.ok) return;
      const info = await res.json();
      if (!info || !info.key) return;
      if (!info.hub) info.hub = true;
      if (!Array.isArray(info.lanUrls)) info.lanUrls = [];
      ui.hubInfo = info;
      const existing = syncMeta.peers.find((p) => p.id === 'local-hub');
      const url = location.origin;
      if (existing) {
        const keyChanged = existing.key !== info.key;
        Object.assign(existing, { name: 'Этот ПК', url, key: info.key, local: true, peerId: info.peerId || '' });
        if (keyChanged) { existing.lastError = ''; existing.lastSyncAt = null; }
      } else {
        syncMeta.peers.unshift({ id: 'local-hub', name: 'Этот ПК', url, key: info.key, local: true, peerId: info.peerId || '', lastSyncAt: null, lastError: '' });
      }
      saveSyncMeta();
      if (ui.route === 'settings') render();
      syncAll({ silent: true });
    } catch (e) { /* приложение открыто не через локальный хаб */ }
  }

  /* ===================== Экран: Настройки ===================== */
  function renderSettings() {
    const s = state.settings;
    const u = state.ui;
    const r = state.reminders;
    const perm = notifPermission();
    const permText = perm === 'unsupported'
      ? 'Уведомления недоступны в этом режиме открытия (нужен localhost или HTTPS). Напоминания будут показываться внутри приложения, пока оно открыто.'
      : perm === 'granted' ? 'Уведомления разрешены.'
      : perm === 'denied' ? 'Уведомления запрещены в браузере. Разрешите их в настройках сайта, чтобы получать фоновые напоминания.'
      : 'Разрешите уведомления, чтобы напоминания приходили, даже когда приложение открыто в фоне.';

    return `
      ${renderSyncSection()}

      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2 class="card-title">Цели на день</h2></div>
          <form id="goalsForm" novalidate>
            <div class="form-grid form-grid-3">
              <div class="field"><label for="st-goalKcal">Калории, ккал</label><input class="input" id="st-goalKcal" name="goalKcal" type="number" inputmode="numeric" min="1" value="${esc(s.goalKcal)}"></div>
              <div class="field"><label for="st-goalProtein">Белки, г</label><input class="input" id="st-goalProtein" name="goalProtein" type="number" inputmode="numeric" min="1" value="${esc(s.goalProtein)}"></div>
              <div class="field"><label for="st-goalFat">Жиры, г</label><input class="input" id="st-goalFat" name="goalFat" type="number" inputmode="numeric" min="1" value="${esc(s.goalFat)}"></div>
              <div class="field"><label for="st-goalCarbs">Углеводы, г</label><input class="input" id="st-goalCarbs" name="goalCarbs" type="number" inputmode="numeric" min="1" value="${esc(s.goalCarbs)}"></div>
              <div class="field"><label for="st-goalWater">Вода, мл</label><input class="input" id="st-goalWater" name="goalWater" type="number" inputmode="numeric" min="100" value="${esc(s.goalWater)}"></div>
              <div class="field"><label for="st-goalPages">Чтение, стр./день</label><input class="input" id="st-goalPages" name="goalPages" type="number" inputmode="numeric" min="1" value="${esc(s.goalPages)}"></div>
              <div class="field"><label for="st-goalWeight">Цель по весу, кг</label><input class="input" id="st-goalWeight" name="goalWeight" type="number" inputmode="decimal" min="0" step="0.1" value="${esc(s.goalWeight)}"></div>
              <div class="field"><label for="st-balanceStart">Стартовый баланс</label><input class="input" id="st-balanceStart" name="balanceStart" type="number" inputmode="decimal" step="any" value="${esc(u.balanceStart)}"></div>
              <div class="field"><label for="st-currency">Валюта счёта</label><select class="input" id="st-currency" name="currency">${[['$', 'Доллар ($)'], ['₽', 'Рубль (₽)'], ['€', 'Евро (€)'], ['none', 'Без символа']].map(([v, l]) => `<option value="${v}" ${u.currency === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
            </div>
            <div class="modal-foot" style="justify-content:flex-start"><button class="btn" type="submit">Сохранить цели</button></div>
          </form>
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">Напоминания</h2></div>
          <div class="list">
            <div class="toggle-row">
              <div class="row-main"><div class="row-title">Вода</div><div class="row-sub">${r.water.repeatAllDay !== false ? `Каждые ${esc(r.water.every)} ч с ${esc(r.water.from)} до ${esc(r.water.to)}` : `Один раз в ${esc(r.water.time)}`}</div></div>
              <button class="switch" role="switch" aria-checked="${r.water.enabled}" aria-label="Напоминания о воде" data-action="rem-toggle" data-key="water"></button>
            </div>
            <div class="form-grid form-grid-3 rem-grid">
              <div class="field"><label for="rem-water-every">Каждые, часов</label><input class="input" id="rem-water-every" type="number" min="1" max="8" step="1" value="${esc(r.water.every)}" data-rem="water.every"></div>
              <div class="field"><label for="rem-water-from">С</label><input class="input" id="rem-water-from" type="time" value="${esc(r.water.from)}" data-rem="water.from"></div>
              <div class="field"><label for="rem-water-to">До</label><input class="input" id="rem-water-to" type="time" value="${esc(r.water.to)}" data-rem="water.to"></div>
            </div>
            <div class="rem-grid" style="display:grid;grid-template-columns:1fr;">
              <label class="check" style="padding:0 0 12px"><input type="checkbox" data-rem="water.repeatAllDay" ${r.water.repeatAllDay !== false ? 'checked' : ''}> Повторять между «С» и «До» (если выключено — один раз в «Первый раз»)</label>
              <div class="field" style="margin-top:2px"><label for="rem-water-time">Первый раз</label><input class="input" id="rem-water-time" type="time" value="${esc(r.water.time)}" data-rem="water.time"></div>
            </div>
            <div class="toggle-row">
              <div class="row-main"><div class="row-title">Чтение</div><div class="row-sub">Напомнить в ${esc(r.reading.time)}</div></div>
              <button class="switch" role="switch" aria-checked="${r.reading.enabled}" aria-label="Напоминания о чтении" data-action="rem-toggle" data-key="reading"></button>
            </div>
            <div class="form-grid form-grid-3" style="padding:0 0 12px">
              <div class="field"><label for="rem-reading-time">Время</label><input class="input" id="rem-reading-time" type="time" value="${esc(r.reading.time)}" data-rem="reading.time"></div>
            </div>
            <div class="toggle-row">
              <div class="row-main"><div class="row-title">Итоги дня</div><div class="row-sub">Напомнить в ${esc(r.journal.time)}</div></div>
              <button class="switch" role="switch" aria-checked="${r.journal.enabled}" aria-label="Напоминания об итогах дня" data-action="rem-toggle" data-key="journal"></button>
            </div>
            <div class="form-grid form-grid-3" style="padding:0 0 12px">
              <div class="field"><label for="rem-journal-time">Время</label><input class="input" id="rem-journal-time" type="time" value="${esc(r.journal.time)}" data-rem="journal.time"></div>
            </div>
          </div>
          <div class="card card-flat" style="padding:12px;margin-top:6px">
            <p class="small">${esc(permText)}</p>
            <div class="toolbar" style="margin-top:10px">
              <button class="btn btn-sm" data-action="ask-notify" ${perm === 'granted' || perm === 'denied' || perm === 'unsupported' ? 'hidden' : ''}>Разрешить уведомления</button>
              <button class="btn btn-sm btn-secondary" data-action="test-notify">${ICONS.bell} Проверить напоминание</button>
            </div>
          </div>
          <p class="hint" style="margin-top:10px">Когда приложение открыто (в том числе в фоновой вкладке), напоминания срабатывают по расписанию. Для доставки при закрытом приложении нужен сервер push-уведомлений — сейчас его нет.</p>
        </section>
      </div>

      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2 class="card-title">Профиль и данные</h2></div>
          <form id="profileForm" class="toolbar" novalidate>
            <div class="field grow"><label for="st-name">Имя (необязательно)</label><input class="input" id="st-name" name="name" placeholder="Как к вам обращаться" value="${esc(s.name)}" autocomplete="off"></div>
            <button class="btn btn-secondary" type="submit" style="align-self:flex-end">Сохранить</button>
          </form>
          <div class="toolbar" style="margin-top:14px">
            <button class="btn btn-secondary" data-action="export">${ICONS.download} Скачать резервную копию</button>
            <button class="btn btn-secondary" data-action="import">${ICONS.upload} Загрузить из файла</button>
            <input type="file" id="importFile" accept="application/json,.json" hidden>
          </div>
          <p class="hint" style="margin-top:10px">Данные хранятся на устройстве; с подключёнными ПК они обмениваются в разделе «Синхронизация». Резервная копия — файл JSON со всеми записями; её можно перенести на другое устройство или восстановить после переустановки.</p>
          <div class="toolbar" style="margin-top:14px">
            <button class="btn btn-danger" data-action="reset">Очистить все данные</button>
          </div>
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">Установка приложения</h2></div>
          <div class="stack" style="gap:10px">
            <p class="small"><strong>Компьютер.</strong> В Chrome или Edge нажмите значок установки в адресной строке или меню браузера → «Установить приложение». Приложение появится отдельным окном и на рабочем столе.</p>
            <p class="small"><strong>Телефон Android.</strong> Откройте HTTPS-адрес приложения в Chrome, меню → «Установить приложение» (или «Добавить на главный экран»).</p>
            <p class="small muted">Установка и офлайн-режим работают, когда приложение открыто с сайта по HTTPS или через локальный адрес <code>localhost</code>, а не из папки как файл.</p>
            <div class="toolbar">
              <button class="btn btn-secondary" data-action="install" ${ui.installEvent ? '' : 'hidden'}>Установить приложение</button>
              <button class="btn btn-secondary" data-action="install-help">Как установить</button>
            </div>
          </div>
        </section>
      </div>`;
  }
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dnevnik-backup-${todayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Резервная копия сохранена');
  }
  function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.trades) || !Array.isArray(parsed.books)) throw new Error('bad');
        ui.pendingImport = normalizeState(parsed);
        openModal({
          title: 'Загрузить резервную копию?',
          submitLabel: 'Заменить данные',
          body: `<p class="muted">Файл содержит: задач — ${ui.pendingImport.tasks.length}, заметок — ${ui.pendingImport.notes.length}, сделок — ${ui.pendingImport.trades.length}, продуктов — ${(ui.pendingImport.products || []).length}, книг — ${ui.pendingImport.books.length}. Текущие данные на этом устройстве будут заменены, а после синхронизации — и на подключённых ПК.</p>`,
          onSubmit(fd, close) {
            state = normalizeState(ui.pendingImport); ui.pendingImport = null;
            syncMeta.prefs = { ...state.ui };
            saveSyncMeta();
            save(); close(); render(); toast('Данные восстановлены из файла');
            scheduleAutoSync(1500);
          },
        });
      } catch (e) {
        toast('Не удалось прочитать файл: это не резервная копия Дневника');
      }
    };
    reader.readAsText(file);
  }

  /* ===================== Обработчики ===================== */
  function addWater(date, ml) {
    const cur = dayWater(date);
    const next = Math.max(0, cur + ml);
    if (next === cur && ml < 0) return;
    state.water[date] = next;
    if (next === 0) delete state.water[date];
    save(); render();
    if (ml > 0 && cur < state.settings.goalWater && next >= state.settings.goalWater) toast('Цель по воде выполнена');
  }

  function bindRoute(route) {
    const view = document.getElementById('view');
    if (route === 'health') {
      const dayInput = view.querySelector('#healthDay');
      dayInput.addEventListener('change', () => {
        if (!dayInput.value) return;
        ui.day = dayInput.value > todayStr() ? todayStr() : dayInput.value;
        render();
      });
      const search = view.querySelector('#productSearch');
      search.addEventListener('input', () => { view.querySelector('#productList').innerHTML = renderProductList(search.value); });
    }
    if (route === 'reading') {
      const form = view.querySelector('#pagesForm');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('#pagesInput');
        const n = num(input.value);
        if (!(n >= 1 && Number.isInteger(n))) { input.setAttribute('aria-invalid', 'true'); input.focus(); toast('Введите целое число страниц больше нуля'); return; }
        const today = todayStr();
        state.readingLog[today] = (state.readingLog[today] || 0) + n;
        save(); render(); toast(`Записано ${n} стр. Всего сегодня — ${state.readingLog[today]}`);
      });
      const inp = form.querySelector('#pagesInput');
      inp.addEventListener('input', () => inp.removeAttribute('aria-invalid'));
    }
    if (route === 'settings') {
      const goals = view.querySelector('#goalsForm');
      goals.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(goals);
        const keys = [['goalKcal', 100], ['goalProtein', 10], ['goalFat', 10], ['goalCarbs', 10], ['goalWater', 100], ['goalPages', 1]];
        const next = { ...state.settings };
        for (const [k, min] of keys) {
          const v = num(val(fd, k));
          if (!(v >= min)) { toast('Проверьте цели: значения должны быть положительными'); const f = goals.querySelector(`[name="${k}"]`); if (f) { f.setAttribute('aria-invalid', 'true'); f.focus(); } return; }
          next[k] = round(v, 1);
        }
        const gw = num(val(fd, 'goalWeight'));
        next.goalWeight = Number.isFinite(gw) && gw > 0 ? round(gw, 1) : 0;
        const bs = num(val(fd, 'balanceStart'));
        const cur = val(fd, 'currency');
        state.settings = next;
        state.ui = { ...state.ui, balanceStart: Number.isFinite(bs) ? round(bs, 2) : 0, currency: ['$', '₽', '€', 'none'].includes(cur) ? cur : '$' };
        syncMeta.prefs = { ...state.ui };
        saveSyncMeta();
        save(); render(); toast('Цели сохранены');
      });
      const profile = view.querySelector('#profileForm');
      profile.addEventListener('submit', (e) => {
        e.preventDefault();
        state.settings.name = String(new FormData(profile).get('name') || '').trim().slice(0, 40);
        save(); render(); toast('Сохранено');
      });
      view.querySelectorAll('[data-rem]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const [key, prop] = inp.dataset.rem.split('.');
          let v;
          if (inp.type === 'checkbox') v = inp.checked;
          else if (prop === 'every') v = clamp(Math.round(num(inp.value)) || 1, 1, 8);
          else v = inp.value;
          if (v === '' || v === undefined) return;
          state.reminders[key][prop] = v;
          save(); render();
        });
      });
      const fileInput = view.querySelector('#importFile');
      fileInput.addEventListener('change', () => { if (fileInput.files && fileInput.files[0]) importData(fileInput.files[0]); fileInput.value = ''; });
    }
  }

  function openRemindersModal() {
    const w = state.reminders.water;
    const wDesc = w.repeatAllDay !== false
      ? `Напоминать каждые ${esc(w.every)} ч с ${esc(w.from)} до ${esc(w.to)}`
      : `Напомнить один раз в ${esc(w.time)}`;
    openModal({
      title: 'Напоминания',
      body: `
        <div class="list">
          <div class="toggle-row"><div class="row-main"><div class="row-title">Вода</div><div class="row-sub">${wDesc}</div></div><button class="switch" role="switch" aria-checked="${w.enabled}" aria-label="Напоминания о воде" data-action="rem-toggle" data-key="water"></button></div>
          <div class="toggle-row"><div class="row-main"><div class="row-title">Чтение</div><div class="row-sub">Напомнить в ${esc(state.reminders.reading.time)}</div></div><button class="switch" role="switch" aria-checked="${state.reminders.reading.enabled}" aria-label="Напоминания о чтении" data-action="rem-toggle" data-key="reading"></button></div>
          <div class="toggle-row"><div class="row-main"><div class="row-title">Итоги дня</div><div class="row-sub">Напомнить в ${esc(state.reminders.journal.time)}</div></div><button class="switch" role="switch" aria-checked="${state.reminders.journal.enabled}" aria-label="Напоминания об итогах дня" data-action="rem-toggle" data-key="journal"></button></div>
        </div>
        <div class="modal-foot" style="justify-content:space-between">
          <button type="button" class="btn btn-secondary" data-action="rem-more">Время и интервалы</button>
          <button type="button" class="btn btn-secondary" data-close>Готово</button>
        </div>`,
    });
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const id = el.dataset.id;
    switch (action) {
      case 'ask-notify': requestNotifications(); break;
      case 'test-notify': sendNotification('Дневник', 'Так выглядит напоминание. Всё работает.'); break;
      case 'open-reminders': openRemindersModal(); break;
      case 'rem-more': { closeModalRoot(); navigate('settings'); break; }
      case 'go-health': navigate('health'); if (ui.day !== todayStr()) { ui.day = todayStr(); } break;
      case 'go-reading': navigate('reading'); break;
      case 'add-water-today': addWater(todayStr(), Number(el.dataset.ml)); break;
      case 'add-water': addWater(ui.day, Number(el.dataset.ml)); break;
      case 'health-shift': { const n = Number(el.dataset.n); const next = addDays(ui.day, n); ui.day = next > todayStr() ? todayStr() : next; render(); break; }
      case 'health-today': ui.day = todayStr(); render(); break;
      case 'cal-move': { const tab = el.dataset.tab; if (tab === 'tasks' || tab === 'notes') { shiftPlannerMonth(tab, Number(el.dataset.n)); render(); } break; }
      case 'cal-pick': {
        const tab = el.dataset.tab, date = el.dataset.date;
        if ((tab === 'tasks' || tab === 'notes') && isDateStr(date)) { const pk = plannerUiKey(tab); ui[pk + 'Day'] = date; ui[pk + 'Month'] = date.slice(0, 7); render(); }
        break;
      }
      case 'cal-today': { const tab = el.dataset.tab; if (tab === 'tasks' || tab === 'notes') { const pk = plannerUiKey(tab); ui[pk + 'Day'] = todayStr(); ui[pk + 'Month'] = todayStr().slice(0, 7); render(); } break; }
      case 'date-color': {
        const tab = el.dataset.tab, date = el.dataset.date, color = cleanColor(el.dataset.color);
        if ((tab !== 'tasks' && tab !== 'notes') || !isDateStr(date)) break;
        if (!state.dayColors[tab]) state.dayColors[tab] = {};
        if (color) state.dayColors[tab][date] = color; else delete state.dayColors[tab][date];
        save(); render();
        toast(color ? `Цвет даты: ${colorName(color).toLowerCase()}` : 'Цвет даты убран');
        break;
      }
      case 'task-add': taskModal(null); break;
      case 'task-edit': { const t = state.tasks.find((x) => x.id === id); if (t) taskModal(t); break; }
      case 'task-toggle': {
        const t = state.tasks.find((x) => x.id === id);
        if (!t) break;
        state.tasks = state.tasks.map((x) => (x.id === id ? { ...x, done: !x.done } : x));
        save(); render();
        break;
      }
      case 'task-color': {
        const t = state.tasks.find((x) => x.id === id);
        if (!t) break;
        colorPickerModal('Цвет задачи', cleanColor(t.color), (c) => {
          state.tasks = state.tasks.map((x) => (x.id === id ? { ...x, color: c } : x));
          save(); render(); toast(c ? `Цвет задачи: ${colorName(c).toLowerCase()}` : 'Цвет убран');
        });
        break;
      }
      case 'task-del': {
        const t = state.tasks.find((x) => x.id === id);
        if (!t) break;
        confirmDialog('Удалить задачу?', `«${t.title}» будет удалена без возможности восстановления.`, 'Удалить', () => {
          state.tasks = state.tasks.filter((x) => x.id !== id);
          save(); render(); toast('Задача удалена');
        });
        break;
      }
      case 'note-add': noteModal(null); break;
      case 'note-edit': { const n = state.notes.find((x) => x.id === id); if (n) noteModal(n); break; }
      case 'note-color': {
        const n = state.notes.find((x) => x.id === id);
        if (!n) break;
        colorPickerModal('Цвет заметки', cleanColor(n.color), (c) => {
          state.notes = state.notes.map((x) => (x.id === id ? { ...x, color: c } : x));
          save(); render(); toast(c ? `Цвет заметки: ${colorName(c).toLowerCase()}` : 'Цвет убран');
        });
        break;
      }
      case 'note-del': {
        const n = state.notes.find((x) => x.id === id);
        if (!n) break;
        const preview = n.text.length > 60 ? n.text.slice(0, 60) + '…' : n.text;
        confirmDialog('Удалить заметку?', `«${preview}» будет удалена без возможности восстановления.`, 'Удалить', () => {
          state.notes = state.notes.filter((x) => x.id !== id);
          save(); render(); toast('Заметка удалена');
        });
        break;
      }
      case 'trade-add': tradeModal(null); break;
      case 'trade-edit': { const t = state.trades.find((x) => x.id === id); if (t) tradeModal(t); break; }
      case 'trade-del': { const t = state.trades.find((x) => x.id === id); if (!t) break; confirmDialog('Удалить сделку?', `${t.asset} от ${shortDate(t.date)} будет удалена без возможности восстановления.`, 'Удалить', () => { state.trades = state.trades.filter((x) => x.id !== id); save(); render(); toast('Сделка удалена'); }); break; }
      case 'trade-filter': ui.tradeFilter = el.dataset.value; render(); break;
      case 'meal-add': mealModal(null); break;
      case 'meal-del': { const list = (state.meals[ui.day] || []).slice(); const idx = Number(el.dataset.idx); if (list[idx]) { list.splice(idx, 1); if (list.length) state.meals[ui.day] = list; else delete state.meals[ui.day]; save(); render(); toast('Запись удалена'); } break; }
      case 'product-add': productModal(null); break;
      case 'product-edit': { const p = state.products.find((x) => x.id === id); if (p) productModal(p); break; }
      case 'product-eat': { const p = state.products.find((x) => x.id === id); if (p) mealModal(p.name); break; }
      case 'product-del': { const p = state.products.find((x) => x.id === id); if (!p) break; confirmDialog('Удалить продукт?', `«${p.name}» исчезнет из базы. Уже записанные в рацион порции останутся.`, 'Удалить', () => { state.products = state.products.filter((x) => x.id !== id); save(); render(); toast('Продукт удалён'); }); break; }
      case 'weight-add': weightModal(); break;
      case 'weight-del': { const date = el.dataset.date; confirmDialog('Удалить замер веса?', `Запись за ${shortDate(date)} будет удалена.`, 'Удалить', () => { state.weights = state.weights.filter((w) => w.date !== date); save(); render(); toast('Замер удалён'); }); break; }
      case 'book-add': bookModal(null); break;
      case 'book-edit': { const b = state.books.find((x) => x.id === id); if (b) bookModal(b); break; }
      case 'book-pages': { const b = state.books.find((x) => x.id === id); if (b) bookPagesModal(b); break; }
      case 'book-del': { const b = state.books.find((x) => x.id === id); if (!b) break; confirmDialog('Удалить книгу?', `«${b.title}» будет убрана с полки. Записанные по дням страницы останутся в статистике.`, 'Удалить', () => { state.books = state.books.filter((x) => x.id !== id); save(); render(); toast('Книга удалена'); }); break; }
      case 'rem-toggle': {
        const key = el.dataset.key;
        const next = !state.reminders[key].enabled;
        state.reminders[key].enabled = next;
        save();
        if (next && notifPermission() === 'default') requestNotifications();
        if (ui.route === 'settings') render();
        else { const root = document.getElementById('modalRoot'); if (root.innerHTML) { closeModalRoot(); openRemindersModal(); } else render(); }
        toast(next ? 'Напоминание включено' : 'Напоминание выключено');
        break;
      }
      case 'export': exportData(); break;
      case 'import': { const fi = document.getElementById('importFile'); if (fi) fi.click(); break; }
      case 'reset': confirmDialog('Очистить все данные?', 'Будут удалены задачи, заметки, цвета дат, сделки, продукты, рацион, вода, вес, книги и настройки на этом устройстве и, после синхронизации, на подключённых ПК. Это действие нельзя отменить — сначала можно скачать резервную копию.', 'Очистить', () => { const keepUi = { ...state.ui }; state = defaultState(); state.ui = keepUi; syncMeta.prefs = { ...keepUi }; saveSyncMeta(); save(); ui.day = todayStr(); ui.taskDay = todayStr(); ui.taskMonth = todayStr().slice(0, 7); ui.noteDay = todayStr(); ui.noteMonth = todayStr().slice(0, 7); render(); toast('Все данные очищены'); scheduleAutoSync(1200); }); break;
      case 'sync-now': syncAll({ manual: true }); break;
      case 'sync-auto-toggle': {
        syncMeta.auto = !syncMeta.auto;
        saveSyncMeta();
        if (!syncMeta.auto) clearTimeout(autoSyncTimer); else scheduleAutoSync(300);
        render();
        toast(syncMeta.auto ? 'Автосинхронизация включена' : 'Автосинхронизация выключена');
        break;
      }
      case 'peer-add': peerModal(null); break;
      case 'peer-edit': { const p = syncMeta.peers.find((x) => x.id === id); if (p && !p.local) peerModal(p); break; }
      case 'peer-del': {
        const p = syncMeta.peers.find((x) => x.id === id);
        if (!p) break;
        confirmDialog('Удалить подключение?', `ПК «${p.name}» больше не будет синхронизироваться с этого устройства. Данные на самом ПК останутся.`, 'Удалить', () => {
          syncMeta.peers = syncMeta.peers.filter((x) => x.id !== id);
          saveSyncMeta(); render(); toast('Подключение удалено');
        });
        break;
      }
      case 'copy': copyText(el.dataset.copy); break;
      case 'install': if (ui.installEvent) { ui.installEvent.prompt(); ui.installEvent.userChoice.finally(() => { ui.installEvent = null; updateChrome(); }); } break;
      case 'install-help': openModal({ title: 'Как установить приложение', body: `
        <div class="stack" style="gap:12px">
          <p class="small"><strong>Компьютер (Chrome / Edge).</strong> Откройте приложение, нажмите значок установки в адресной строке или меню → «Установить приложение».</p>
          <p class="small"><strong>Android.</strong> Chrome → меню → «Установить приложение» или «Добавить на главный экран».</p>
          <p class="small"><strong>iPhone / iPad.</strong> Safari → «Поделиться» → «На экран «Домой»».</p>
          <p class="small muted">Чтобы приложение устанавливалось и работало офлайн, открывайте его по HTTPS или через локальный адрес, выданный скриптом запуска, а не как файл из папки.</p>
        </div>` }); break;
    }
  });
  document.addEventListener('change', (e) => {
    const el = e.target.closest('[data-action="trade-period"]');
    if (el) { ui.tradePeriod = el.value; render(); }
  });

  const btnBell = document.getElementById('btnBell');
  btnBell.addEventListener('click', () => { if (ui.route === 'settings') { document.getElementById('rem-water-every').focus(); } else openRemindersModal(); });

  /* ===================== Запуск ===================== */
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ui.installEvent = e; updateChrome(); });
  window.addEventListener('appinstalled', () => { ui.installEvent = null; updateChrome(); toast('Приложение установлено'); });
  window.addEventListener('online', () => { toast('Соединение восстановлено'); syncAll({ silent: true }); });
  window.addEventListener('offline', () => toast('Нет сети — данные сохраняются на устройстве'));

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  render();
  registerServiceWorker();
  checkReminders();
  setInterval(checkReminders, 30000);
  initLocalHub();
  setTimeout(() => syncAll({ silent: true }), 1000);
  setInterval(() => { if (!document.hidden) { checkReminders(); syncAll({ silent: true }); } }, 120000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { checkReminders(); syncAll({ silent: true }); }
  });
  window.__dnevnik = {
    get state() { return state; },
    get syncMeta() { return syncMeta; },
    get syncDoc() { return syncDoc; },
    get ui() { return ui; },
    checkReminders, todayStr, syncAll, materialize, mergeIncoming, initLocalHub,
  };
})();
