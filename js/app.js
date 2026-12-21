import {
  TRIP_META,
  RESERVATIONS,
  PLACES,
  DAYS,
  CAFES,
  QUICK_OPTIONS,
  TRANSPORT_GUIDE,
  CHECKLIST_ITEMS,
  EMERGENCY_INFO,
  appleMapsUrl,
  googleMapsUrl,
} from '../data/trip-data.js';
import { ViennaMapController } from './map.js?v=10';

const STORAGE_KEYS = {
  theme: 'vienne2026_theme',
  checklist: 'vienne2026_checklist',
  activeTab: 'vienne2026_tab',
  activeDay: 'vienne2026_day',
  routeApp: 'vienne2026_route_app',
};

const state = {
  activeTab: 'overview',
  activeDayId: 'sat-19',
  autoDayId: null, // jour sélectionné automatiquement (aujourd'hui)
  routeApp: 'apple', // 'apple' | 'google'
  activeMapFilter: 'all',
  activeCafeFilter: 'all',
  checklist: {},
  themeOverride: null, // 'light' | 'dark' | null
  mapController: null,
  selectedPlaceId: null,
  toastTimer: null,
  scrollByTab: {}, // position de lecture gardée pour chaque onglet
};

const ICONS = {
  snowflake: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>`,
  plane: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  train: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M12 3v8M8 21l2-3M16 21l-2-3M8.5 15h.01M15.5 15h.01"/></svg>`,
  download: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>`,
  copy: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  chevronRight: `<svg class="inline-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`,
  alert: `<svg class="inline-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  taxi: `<svg class="inline-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h14v-5l-2-5H7L5 12v5z"/><path d="M9 4h6v3H9z"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/><path d="M6 17v2M18 17v2"/></svg>`,
  route: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>`,
  close: `<svg class="inline-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  history: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>`,
  walk: `<svg class="inline-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4" r="1.6"/><path d="M7 21l3-6M16 21l-2-6-3-3 1-5-4 2-1 4M12 7l3 4 3 1"/></svg>`,
  pin: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  price: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6.5A7 7 0 1 0 18 17.5M4 10.5h9M4 13.5h8"/></svg>`,
  chevron: `<svg class="inline-icon chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`,
};

function escapeHtml(value) {
  if (value == null) return '';
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
  }
  state.toastTimer = setTimeout(() => {
    toastEl.hidden = true;
    state.toastTimer = null;
  }, 2400);
}

async function copyText(text, label = 'Copié', triggerBtn = null) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    showToast(`${label} : ${text}`);
    if (triggerBtn) {
      const original = triggerBtn.innerHTML;
      triggerBtn.classList.add('is-copied');
      triggerBtn.innerHTML = `${ICONS.check}<span>Copié</span>`;
      setTimeout(() => {
        triggerBtn.classList.remove('is-copied');
        triggerBtn.innerHTML = original;
      }, 1500);
    }
  } catch {
    showToast('Impossible de copier automatiquement.');
  }
}

/* ---------------- Theme Management ---------------- */

const darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function getEffectiveIsDark() {
  if (state.themeOverride === 'dark') return true;
  if (state.themeOverride === 'light') return false;
  return darkMediaQuery.matches;
}

function applyTheme() {
  const root = document.documentElement;
  if (state.themeOverride === 'light' || state.themeOverride === 'dark') {
    root.setAttribute('data-theme', state.themeOverride);
  } else {
    root.removeAttribute('data-theme');
  }

  const isDark = getEffectiveIsDark();
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', isDark ? '#0D1528' : '#E9EEF4');
  }

  const toggleBtn = document.getElementById('btn-theme-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Passer au thème clair' : 'Passer au thème sombre'
    );
  }

  state.mapController?.setTheme(isDark);
}

function initTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') {
      state.themeOverride = saved;
    }
  } catch {
    // ignore storage errors
  }

  applyTheme();

  darkMediaQuery.addEventListener('change', () => {
    if (!state.themeOverride) {
      applyTheme();
    }
  });

  document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
    const nextTheme = getEffectiveIsDark() ? 'light' : 'dark';
    state.themeOverride = nextTheme;
    try {
      localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
    } catch {
      // ignore
    }
    applyTheme();
  });
}

/* ---------------- Native Dialogs + iOS Fallback ---------------- */

function setupDialogBackdrops() {
  const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;

  document.querySelectorAll('dialog').forEach((dialog) => {
    if (!supportsClosedBy) {
      let pointerStartedOutside = false;

      const isOutsideDialogBox = (event) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      dialog.addEventListener('pointerdown', (event) => {
        pointerStartedOutside = event.target === dialog && isOutsideDialogBox(event);
      });

      dialog.addEventListener('pointerup', (event) => {
        if (pointerStartedOutside && event.target === dialog && isOutsideDialogBox(event)) {
          dialog.close();
        }
        pointerStartedOutside = false;
      });
    }
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-dialog');
      const dialog = targetId ? document.getElementById(targetId) : btn.closest('dialog');
      dialog?.close();
    });
  });
}

function openDialog(id) {
  const dialog = document.getElementById(id);
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

/* ---------------- Checklist Persistence ---------------- */

function loadChecklistState() {
  const initial = {};
  for (const item of CHECKLIST_ITEMS) {
    initial[item.id] = Boolean(item.defaultDone);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.checklist);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.assign(initial, parsed);
      }
    }
  } catch {
    // ignore storage errors
  }
  state.checklist = initial;
}

function saveChecklistState() {
  try {
    localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(state.checklist));
  } catch {
    // ignore storage errors
  }
}

/* ---------------- Helpers for Places & Badges ---------------- */

function getBadgeClass(status) {
  switch (status) {
    case 'confirmed':
      return 'badge--confirmed';
    case 'recommended':
    case 'pending':
      return 'badge--recommended';
    case 'option':
      return 'badge--option';
    case 'transit':
      return 'badge--transit';
    case 'alert':
      return 'badge--alert';
    default:
      return 'badge--optional';
  }
}

function getPlaceForId(placeId) {
  if (!placeId) return null;
  return PLACES?.[placeId] || CAFES?.find((c) => c.id === placeId) || null;
}

function findMatchingDayForPlace(place) {
  if (!place) return null;
  const direct = DAYS.find((d) => d.id === place.day);
  if (direct) return direct;

  const byStep = DAYS.find((d) => d.steps.some((s) => s.placeId === place.id));
  if (byStep) return byStep;

  const bestDay = String(place.bestDay || '').toLowerCase();
  if (bestDay.includes('dim')) return DAYS.find((d) => d.id === 'sun-20') || null;
  if (bestDay.includes('lun')) return DAYS.find((d) => d.id === 'mon-21') || null;
  if (bestDay.includes('mar')) return DAYS.find((d) => d.id === 'tue-22') || null;
  return null;
}

/* ---------------- Itinéraire : une seule appli préférée ---------------- */

function getDefaultRouteApp() {
  return /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) ? 'apple' : 'google';
}

function loadRouteAppPreference() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEYS.routeApp);
  } catch {
    // ignore
  }
  state.routeApp = saved === 'apple' || saved === 'google' ? saved : getDefaultRouteApp();
}

function routeUrl(place, mode = 'transit') {
  return state.routeApp === 'google' ? googleMapsUrl(place, mode) : appleMapsUrl(place, mode);
}

function hasCoords(place) {
  return Boolean(place) && typeof place.lat === 'number' && typeof place.lng === 'number';
}

function renderPlaceActionButtons(place, mode = 'transit') {
  if (!hasCoords(place)) return '';
  return `
    <div class="action-row">
      <a class="btn btn--route" href="${escapeHtml(routeUrl(place, mode))}" target="_blank" rel="noopener">${ICONS.route}<span>Itinéraire</span></a>
      <button type="button" class="btn btn--quiet" data-focus-place="${escapeHtml(place.id)}">Carte</button>
    </div>
  `;
}

/** Trajet avec les lignes U1, U4, tram D… en pastilles aux couleurs des Wiener Linien. */
function renderTransit(text, tag = 'p') {
  if (!text) return '';
  const icon = /\bvol\b|Terminal \d.*→.*Terminal \d/i.test(text)
    ? ICONS.plane
    : /\bU\d\b|tram|bus|railjet|VAL 1/i.test(text)
      ? ICONS.train
      : ICONS.walk;
  const html = escapeHtml(text)
    .replace(/\bU([1-6])\b/g, '<span class="line line--u$1">U$1</span>')
    .replace(/\b([Tt]ram) ([A-Z]|\d{1,2})\b/g, '$1 <span class="line">$2</span>');
  return `<${tag} class="transit">${icon}<span>${html}</span></${tag}>`;
}

function renderFacts(place) {
  const facts = [
    [ICONS.pin, place.address],
    [ICONS.clock, place.hours],
    [ICONS.price, place.price || place.priceRange],
  ].filter(([, value]) => value);
  if (!facts.length) return '';
  return `
    <div class="facts">
      ${facts.map(([icon, value]) => `<div class="fact">${icon}<span>${escapeHtml(value)}</span></div>`).join('')}
    </div>
  `;
}

function renderHistory(place) {
  const history = place?.history || (place?.id ? PLACES?.[place.id]?.history : null);
  const note = !history && place?.historyNote ? place.historyNote : null;
  if (!history && !note) return '';

  return `
    <details class="fold">
      <summary>
        ${ICONS.history}
        <span>Histoire du lieu${history?.era ? `<span class="fold-sub">${escapeHtml(history.era)}</span>` : ''}</span>
        ${ICONS.chevron}
      </summary>
      <div class="prose">
        ${note ? `<p>${escapeHtml(note)}</p>` : ''}
        ${history?.title ? `<p class="history-heading">${escapeHtml(history.title)}</p>` : ''}
        ${history?.intro ? `<p>${escapeHtml(history.intro)}</p>` : ''}
        ${
          Array.isArray(history?.points) && history.points.length
            ? `<ul class="history-points">${history.points
                .map((pt) => `<li><strong>${escapeHtml(pt.label)}</strong>${escapeHtml(pt.text)}</li>`)
                .join('')}</ul>`
            : ''
        }
        ${history?.lookFor ? `<p class="history-lookfor"><strong>À observer sur place :</strong> ${escapeHtml(history.lookFor)}</p>` : ''}
      </div>
    </details>
  `;
}

/* ---------------- Horloge du voyage (heure de Vienne) ---------------- */

const TRIP_YEAR = 2026;
const TRIP_MONTH = 12;

/** Heure actuelle. Pour tester : ajouter ?now=2026-12-21T12:30 à l'URL (heure de Vienne). */
function getNow() {
  const override = new URLSearchParams(window.location.search).get('now');
  if (override) {
    const hasZone = /(Z|[+-]\d{2}:?\d{2})$/.test(override);
    const date = new Date(hasZone ? override : `${override}+01:00`);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return new Date();
}

function getViennaClock(date = getNow()) {
  const parts = {};
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Vienna',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
    .formatToParts(date)
    .forEach((p) => {
      parts[p.type] = p.value;
    });
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function dayOfMonth(day) {
  return Number(String(day.id).split('-')[1]);
}

function getTodayDay(clock = getViennaClock()) {
  if (clock.year !== TRIP_YEAR || clock.month !== TRIP_MONTH) return null;
  return DAYS.find((d) => dayOfMonth(d) === clock.day) || null;
}

function parseClockTime(value) {
  const match = /^(\d{1,2})h(\d{2})/.exec(String(value || ''));
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** Toutes les étapes du séjour à plat, avec début / fin en minutes « absolues » (jour × 1440 + minutes). */
function getTimeline() {
  const items = [];
  for (const day of DAYS) {
    const base = dayOfMonth(day) * 1440;
    day.steps.forEach((step, index) => {
      const start = parseClockTime(step.time);
      if (start === null) return;
      const nextStart = parseClockTime(day.steps[index + 1]?.time);
      const end = parseClockTime(step.endTime) ?? nextStart ?? start + 60;
      items.push({ day, step, index, start: base + start, end: base + Math.max(end, start + 1) });
    });
  }
  return items;
}

function getNowAndNext(date = getNow()) {
  const clock = getViennaClock(date);
  let abs;
  if (clock.year < TRIP_YEAR || (clock.year === TRIP_YEAR && clock.month < TRIP_MONTH)) abs = -Infinity;
  else if (clock.year > TRIP_YEAR || clock.month > TRIP_MONTH) abs = Infinity;
  else abs = clock.day * 1440 + clock.minutes;

  const timeline = getTimeline();
  const ongoing = timeline.filter((item) => item.start <= abs && abs < item.end);
  const current = ongoing[ongoing.length - 1] || null; // la plus récente si chevauchement
  const next = timeline.find((item) => item.start > abs) || null;
  return { abs, clock, current, next };
}

function getStepTransit(step, index) {
  const place = getPlaceForId(step.placeId);
  return step.transitNote || (index > 0 ? place?.transitFromPrev : '') || '';
}

function formatDelay(minutes) {
  if (minutes < 60) return `dans ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `dans ${h} h ${String(m).padStart(2, '0')}` : `dans ${h} h`;
}

function formatWhen(item, nowAbs) {
  if (!Number.isFinite(nowAbs)) return item.day.label;
  const daysAhead = Math.floor(item.start / 1440) - Math.floor(nowAbs / 1440);
  if (daysAhead === 0) return formatDelay(item.start - nowAbs);
  return daysAhead === 1 ? 'demain' : item.day.label;
}

function getHeaderSubtitle() {
  const now = getNow();
  const today = getTodayDay();
  if (today) return `${today.label}, jour ${DAYS.indexOf(today) + 1} sur ${DAYS.length}`;
  const tripStart = new Date('2026-12-19T00:00:00+01:00');
  if (now < tripStart) {
    const days = Math.ceil((tripStart - now) / 86400000);
    return days === 1 ? 'Départ demain' : `Départ dans ${days} jours`;
  }
  return '19–23 décembre 2026';
}

function updateHeader() {
  const el = document.getElementById('header-subtitle');
  if (el) el.textContent = getHeaderSubtitle();
}

/* ---------------- Render: Accueil ---------------- */

/** Le ciel de l'accueil suit l'heure de Vienne (coucher du soleil vers 16h05 en décembre). */
function getSkyPhase({ minutes } = getViennaClock()) {
  if (minutes >= 495 && minutes < 930) return 'day';
  if ((minutes >= 405 && minutes < 495) || (minutes >= 930 && minutes < 1020)) return 'twilight';
  return 'night';
}

/** Grande roue du Prater, Hôtel de ville, Stephansdom et Karlskirche au-dessus des toits. */
const CITY_SVG = `
  <svg class="sky-city" viewBox="0 0 400 146" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <g class="city-line" stroke-width="2.4">
      <circle cx="46" cy="80" r="36"/>
      <path stroke-width="1" d="M46 44V116M10 80H82M20.5 54.500L71.500 105.500M71.500 54.500L20.500 105.500M32 47L60 113M60 47L32 113M13 66L79 94M79 66L13 94"/>
      <path d="M46 80L30 140M46 80L62 140"/>
    </g>
    <g class="city">
      <path d="M42 40h8v7h-8zM42 113h8v7h-8zM6 76h7v8H6zM79 76h7v8h-7zM16 50h8v7h-8zM68 50h8v7h-8zM16 103h8v7h-8zM68 103h8v7h-8z"/>
      <path d="M96 146V100h12V84l4-12 4 12v16h5V58h3l5-30 5 30h3v42h5V84l4-12 4 12v16h12v46z"/>
      <path d="M186 146V98l3-4 2-32 4-3 2-29 2-2 2.500-26 2.500 26 2 2 2 29 4 3 2 32 3 4v10l9-35h52l10 35V84l-1-3 7-13 7 13-1 3v62z"/>
      <path d="M316 146V84l-1-4 5-8 5 8-1 4v14h4c0-22 7-33 18-34l1-8 2-7 2 7 1 8c11 1 18 12 18 34h4V84l-1-4 5-8 5 8-1 4v62z"/>
    </g>
    <path class="roof-pattern" d="M228 100l5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8M230 91l4-7 5 7 5-7 5 7 5-7 5 7 5-7 5 7 4-7"/>
    <path class="windows" d="M127 66h4v6h-4zM127 82h4v6h-4zM103 108h3v7h-3zM112 108h3v7h-3zM121 108h3v7h-3zM134 108h3v7h-3zM143 108h3v7h-3zM152 108h3v7h-3zM199 72h4v9h-4zM199 100h4v10h-4zM230 112h4v12h-4zM243 112h4v12h-4zM256 112h4v12h-4zM269 112h4v12h-4zM335 84h4v8h-4zM347 84h4v8h-4zM359 84h4v8h-4zM344 108h10v14h-10z"/>
    <path class="ground" d="M0 152V131l22-10 26 11 32-14 34 14 30-10 28 10 36-13 38 13 30-9 28 9 34-14 36 14 26-10v30z"/>
  </svg>
`;

function renderSky() {
  const { abs, clock, current, next } = getNowAndNext();
  const focus = next || current;
  const phase = getSkyPhase(clock);

  if (!focus) {
    return `
      <section class="sky" data-phase="${phase}">
        <p class="sky-title">Le séjour est terminé</p>
        <p>Le programme et la carte restent consultables.</p>
        ${CITY_SVG}
      </section>
    `;
  }

  const place = getPlaceForId(focus.step.placeId);
  const showRoute =
    Boolean(next) && Number.isFinite(abs) && focus.step.id !== 'sat-flight' && hasCoords(place);

  return `
    <section class="sky" data-phase="${phase}" aria-label="Maintenant et prochaine étape">
      ${
        current && next
          ? `<p class="sky-now"><span>En ce moment : ${escapeHtml(current.step.title)}${current.step.endTime ? `, jusqu’à ${escapeHtml(current.step.endTime)}` : ''}</span></p>`
          : ''
      }
      <p class="sky-when"><span class="sky-time">${escapeHtml(focus.step.time)}</span><span>${next ? escapeHtml(formatWhen(next, abs)) : 'en ce moment'}</span></p>
      <h2 class="sky-title" id="heading-overview">${escapeHtml(focus.step.title)}</h2>
      ${next ? renderTransit(getStepTransit(next.step, next.index)) : ''}
      <div class="sky-actions">
        ${showRoute ? `<a class="btn btn--go" href="${escapeHtml(routeUrl(place))}" target="_blank" rel="noopener">${ICONS.route}<span>Y aller</span></a>` : ''}
        <button type="button" class="btn btn--sky" data-jump-step-day="${escapeHtml(focus.day.id)}" data-jump-step-id="${escapeHtml(focus.step.id)}">Voir l’étape</button>
      </div>
      ${CITY_SVG}
    </section>
  `;
}

/** Les étapes du jour, ou celles du lendemain quand la journée est finie. */
function renderAgenda() {
  const { abs, clock, current, next } = getNowAndNext();
  const timeline = getTimeline();
  const today = getTodayDay(clock);
  const todayHasMore = today && timeline.some((item) => item.day === today && item.end > abs);
  const day = todayHasMore ? today : next?.day;
  if (!day) return '';

  let heading = day.label;
  if (day === today) heading = 'Aujourd’hui';
  else if (today && DAYS.indexOf(day) === DAYS.indexOf(today) + 1) heading = 'Demain';

  return `
    <div class="section-head">
      <h2 class="section-title">${escapeHtml(heading)}</h2>
      <button type="button" class="text-btn" data-jump-tab="itinerary" data-jump-day="${escapeHtml(day.id)}">Tout le programme</button>
    </div>
    <div class="group">
      ${timeline
        .filter((item) => item.day === day)
        .map((item) => {
          const isNow = current?.step === item.step;
          const isNext = next?.step === item.step;
          const isDone = !isNow && item.end <= abs;
          const label = isNow ? 'En cours' : isNext ? 'Prochaine' : isDone ? 'Passée' : '';
          return `
            <button type="button" class="row ${isNow ? 'is-now' : ''} ${isNext ? 'is-next' : ''} ${isDone ? 'is-done' : ''}" data-jump-step-day="${escapeHtml(day.id)}" data-jump-step-id="${escapeHtml(item.step.id)}">
              <span class="row-time">${escapeHtml(item.step.time)}</span>
              <span class="row-main"><strong>${escapeHtml(item.step.title)}</strong></span>
              ${label ? `<span class="row-state">${label}</span>` : ICONS.chevronRight}
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

function updateNowCard() {
  updateHeader();
  const sky = document.getElementById('sky-slot');
  if (sky) sky.innerHTML = renderSky();
  const agenda = document.getElementById('agenda-slot');
  if (agenda) agenda.innerHTML = renderAgenda();
}

function isStandaloneApp() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

/** Dates d'un billet : « Dim. 20 – Mar. 22 déc. » → premier et dernier jour du mois. */
function parseTicketDays(dateLabel) {
  const text = String(dateLabel || '').replace(/\b20\d{2}\b/g, '');
  const days = [...text.matchAll(/\b(\d{1,2})\b/g)].map((m) => Number(m[1]));
  return { first: days[0], last: days[days.length - 1] };
}

function getTickets() {
  const { hotel, flights } = TRIP_META;
  const flightTicket = (leg) => ({
    dateLabel: leg.date,
    time: `${leg.depTime} – ${leg.arrTime}`,
    title: `${leg.from.replace(/ \(.*/, '')} → ${leg.to.replace(/ \(.*/, '')}`,
    subtitle: `Vol ${leg.code}, ${leg.depTime} – ${leg.arrTime}`,
    status: 'confirmed',
    statusLabel: 'Confirmé',
    body: `
      <div class="prose">
        <p><strong>${escapeHtml(flights.airline)} ${escapeHtml(leg.code)}</strong>, ${escapeHtml(leg.duration)}. Billets dans Apple Cartes.</p>
        <p>Départ ${escapeHtml(leg.from)}, ${escapeHtml(leg.fromTerminal)}.<br>Arrivée ${escapeHtml(leg.to)}, ${escapeHtml(leg.toTerminal)}.</p>
        ${leg.notes ? `<p>${escapeHtml(leg.notes)}</p>` : ''}
        ${
          flights.pnr
            ? `<div class="copy-line"><span>Code PNR <strong>${escapeHtml(flights.pnr)}</strong></span><button type="button" class="copy-btn" data-copy="${escapeHtml(flights.pnr)}" data-copy-label="PNR copié">${ICONS.copy}<span>Copier</span></button></div>`
            : ''
        }
      </div>
    `,
  });

  const hotelTicket = {
    dateLabel: hotel.dates.replace(/\(.*/, ''),
    time: '04h40', // check-out
    title: hotel.name,
    subtitle: '4 nuits',
    status: 'confirmed',
    statusLabel: 'Confirmé',
    body: `
      <div class="prose">
        <div class="copy-line"><span>${escapeHtml(hotel.address)}<br>${escapeHtml(hotel.postalCode)} ${escapeHtml(hotel.city)}</span><button type="button" class="copy-btn" data-copy="${escapeHtml(hotel.fullAddress)}" data-copy-label="Adresse copiée">${ICONS.copy}<span>Copier</span></button></div>
        <p>${escapeHtml(hotel.walkToU1)}. ${escapeHtml(hotel.walkToVal1)}.</p>
        <p>${escapeHtml(hotel.price)} pour ${escapeHtml(hotel.dates)}</p>
      </div>
      ${renderPlaceActionButtons(getPlaceForId('hotel') || { id: 'hotel', ...hotel })}
    `,
  };

  const reservationTickets = RESERVATIONS.map((res) => ({
    dateLabel: res.date,
    time: res.time,
    title: res.title,
    subtitle: res.time,
    status: res.status,
    statusLabel: res.statusLabel || 'Confirmé',
    body: `
      <div class="prose">
        <p>${escapeHtml(res.detail)}</p>
        <div class="facts">
          <div class="fact">${ICONS.pin}<span>${escapeHtml(res.address)}</span></div>
          <div class="fact">${ICONS.price}<span>${escapeHtml(res.price)}</span></div>
        </div>
        ${res.reference ? `<p>${escapeHtml(res.reference)}</p>` : ''}
        ${res.tips ? `<p>${escapeHtml(res.tips)}</p>` : ''}
      </div>
      ${renderPlaceActionButtons(getPlaceForId(res.placeId))}
    `,
  }));

  return [flightTicket(flights.outbound), hotelTicket, ...reservationTickets, flightTicket(flights.inbound)]
    .map((ticket) => {
      const { first, last } = parseTicketDays(ticket.dateLabel);
      const times = [...ticket.time.matchAll(/(\d{1,2})h(\d{2})/g)].map((m) => Number(m[1]) * 60 + Number(m[2]));
      // Sans horaire, le billet vaut jusqu'à la fin de la journée.
      const lastTime = times.length ? times[times.length - 1] : 1439;
      return { ...ticket, first, last, end: last * 1440 + lastTime };
    })
    .sort((x, y) => x.end - y.end);
}

function renderTicket(ticket) {
  const isRange = ticket.first !== ticket.last;
  const firstDay = DAYS.find((d) => dayOfMonth(d) === ticket.first);
  const lastDay = DAYS.find((d) => dayOfMonth(d) === ticket.last);
  const weekday = (day) => escapeHtml(day?.shortLabel.split(' ')[0] || '');
  return `
    <details class="ticket">
      <summary>
        <span class="day-tile">
          ${isRange ? `${weekday(firstDay)}–${weekday(lastDay)}` : weekday(lastDay)}
          <b class="${isRange ? 'is-range' : ''}">${isRange ? `${ticket.first}–${ticket.last}` : ticket.last}</b>
        </span>
        <span class="row-main">
          <strong>${escapeHtml(ticket.title)}</strong>
          <span>${escapeHtml(ticket.subtitle)}</span>
          <span class="badge ${getBadgeClass(ticket.status)}">${escapeHtml(ticket.statusLabel)}</span>
        </span>
        ${ICONS.chevron}
      </summary>
      <div class="ticket-body">${ticket.body}</div>
    </details>
  `;
}

function renderOverview() {
  const container = document.getElementById('view-overview');
  if (!container) return;

  const { abs } = getNowAndNext();
  const tickets = getTickets();
  // 1 h 30 de marge : un billet reste sous la main pendant la visite.
  const past = tickets.filter((t) => t.end + 90 < abs);
  const upcoming = tickets.filter((t) => !past.includes(t));
  const doneCount = CHECKLIST_ITEMS.filter((item) => state.checklist[item.id]).length;

  container.innerHTML = `
    <div id="sky-slot">${renderSky()}</div>
    ${abs === Infinity ? '' : `<p class="weather">${ICONS.snowflake}<span>${escapeHtml(TRIP_META.weatherNote)}</span></p>`}
    <div id="agenda-slot">${renderAgenda()}</div>

    <div class="section-head">
      <h2 class="section-title">Billets et réservations</h2>
    </div>
    <div class="tickets">${upcoming.map(renderTicket).join('')}</div>
    ${
      past.length
        ? `
        <details class="past-tickets">
          <summary>Billets passés (${past.length})${ICONS.chevron}</summary>
          <div class="tickets">${past.map(renderTicket).join('')}</div>
        </details>
      `
        : ''
    }

    <div class="section-head">
      <h2 class="section-title">Les 5 jours</h2>
    </div>
    <div class="group">
      ${DAYS.map((day) => {
        const [weekday, number] = day.shortLabel.split(' ');
        return `
          <button type="button" class="row" data-jump-tab="itinerary" data-jump-day="${escapeHtml(day.id)}">
            <span class="day-tile">${escapeHtml(weekday)}<b>${escapeHtml(number)}</b></span>
            <span class="row-main"><strong>${escapeHtml(day.title)}</strong></span>
            ${ICONS.chevronRight}
          </button>
        `;
      }).join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">Préparatifs</h2>
    </div>
    <div class="group">
      <details>
        <summary class="row">
          <span class="row-main"><strong>Checklist</strong></span>
          <span class="row-state" id="checklist-progress">${doneCount} sur ${CHECKLIST_ITEMS.length}</span>
          ${ICONS.chevron}
        </summary>
        ${CHECKLIST_ITEMS.map((item) => {
          const checked = Boolean(state.checklist[item.id]);
          return `
            <label class="check-row ${checked ? 'is-done' : ''}">
              <input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''}>
              <span>
                <strong>${escapeHtml(item.label)}</strong>
                ${item.detail ? `<span>${escapeHtml(item.detail)}</span>` : ''}
              </span>
            </label>
          `;
        }).join('')}
      </details>
      <details>
        <summary class="row">
          <span class="row-main"><strong>Budget pour deux</strong></span>
          <span class="row-state">~990 – 1 075 €</span>
          ${ICONS.chevron}
        </summary>
        <ul class="budget-list">
          <li><span>Hôtel Motel One (4 nuits)</span><span>519,44 €</span></li>
          <li><span>Belvédère Supérieur (2 adultes)</span><span>46,00 €</span></li>
          <li><span>Schönbrunn Palace Ticket (2 adultes)</span><span>84,00 €</span></li>
          <li><span>Transports (2× Pass 7j + VAL 1 + Railjet)</span><span>~83,40 €</span></li>
          <li><span>Repas, cafés et marchés</span><span>~260 – 340 €</span></li>
          <li><span>Total estimé, hors vols</span><span>~990 – 1 075 €</span></li>
        </ul>
      </details>
      ${
        isStandaloneApp()
          ? ''
          : `<button type="button" class="row" id="btn-open-install"><span class="row-main"><strong>Installer sur l’iPhone</strong><span>Ouvrir le carnet comme une application, même hors ligne</span></span>${ICONS.download}</button>`
      }
    </div>
  `;
}

/* ---------------- Render: Itinerary ---------------- */

function renderQuickOptionBlock(option) {
  return `
    <div class="section-head">
      <div>
        <h2 class="section-title">${escapeHtml(option.title)}</h2>
        ${option.subtitle ? `<p class="fold-sub">${escapeHtml(option.subtitle)}</p>` : ''}
      </div>
    </div>
    <div class="group">
      ${(option.choices || [])
        .map((choice) => {
          const place = choice.placeId ? getPlaceForId(choice.placeId) : null;
          const facts = [choice.price, choice.duration, choice.booking].filter(Boolean);
          return `
            <div class="choice">
              <div class="choice-head">
                <strong>${escapeHtml(choice.label)}</strong>
                ${choice.badge ? `<span class="badge">${escapeHtml(choice.badge)}</span>` : ''}
              </div>
              ${choice.summary ? `<p>${escapeHtml(choice.summary)}</p>` : ''}
              ${facts.length ? `<p>${facts.map(escapeHtml).join('<br>')}</p>` : ''}
              ${
                place || choice.url
                  ? `<div class="action-row">
                      ${place ? `<button type="button" class="btn btn--quiet" data-focus-place="${escapeHtml(place.id)}">Carte</button>` : ''}
                      ${choice.url ? `<a class="btn btn--quiet" href="${escapeHtml(choice.url)}" target="_blank" rel="noopener">Site officiel</a>` : ''}
                    </div>`
                  : ''
              }
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderStep(step, index) {
  const place = getPlaceForId(step.placeId);
  const transit = getStepTransit(step, index);
  const tips = []
    .concat(step.tips || [])
    .concat(place?.tips && place.tips !== step.tips ? [place.tips] : [])
    .concat(place?.highlights || [])
    .filter(Boolean);

  return `
    ${transit ? `<li class="leg">${renderTransit(transit, 'div')}</li>` : ''}
    <li class="step-card" id="step-${escapeHtml(step.id)}">
      <span class="step-node" aria-hidden="true">${ICONS.check}</span>
      <div class="step-top-row">
        <span class="step-time">${escapeHtml(step.time)}${step.endTime ? ` – ${escapeHtml(step.endTime)}` : ''}</span>
        <span class="step-state"></span>
      </div>
      <h3 class="step-title">${escapeHtml(step.title)}</h3>
      ${step.badge ? `<span class="badge ${getBadgeClass(step.badgeType)}">${escapeHtml(step.badge)}</span>` : ''}
      <p class="step-desc">${escapeHtml(step.description)}</p>
      ${
        place || tips.length
          ? `
          <details class="fold">
            <summary>${ICONS.pin}<span>Infos et astuces</span>${ICONS.chevron}</summary>
            <div class="prose">
              ${place ? renderFacts(place) : ''}
              ${tips.length ? `<ul>${tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}</ul>` : ''}
              ${place?.officialUrl ? `<p><a href="${escapeHtml(place.officialUrl)}" target="_blank" rel="noopener">Site officiel</a></p>` : ''}
            </div>
          </details>
        `
          : ''
      }
      ${place ? renderHistory(place) : ''}
      ${place ? renderPlaceActionButtons(place) : ''}
    </li>
  `;
}

function renderItinerary(slide = '') {
  const container = document.getElementById('view-itinerary');
  if (!container) return;

  const activeDay = DAYS.find((d) => d.id === state.activeDayId) || DAYS[0];
  const dayOptions = QUICK_OPTIONS.filter((opt) => opt.dayId === activeDay.id);
  const todayId = getTodayDay()?.id || null;

  container.innerHTML = `
    <div class="day-pills-bar" role="group" aria-label="Choisir un jour">
      ${DAYS.map((day) => {
        const isActive = day.id === activeDay.id;
        const isToday = day.id === todayId;
        const [weekday, number] = day.shortLabel.split(' ');
        return `
          <button
            type="button"
            class="day-pill ${isActive ? 'is-active' : ''} ${isToday ? 'is-today' : ''}"
            aria-pressed="${isActive}"
            aria-label="${escapeHtml(day.label)}${isToday ? ', aujourd’hui' : ''}"
            data-day-pill="${escapeHtml(day.id)}"><span>${escapeHtml(weekday)}</span><b>${escapeHtml(number)}</b></button>
        `;
      }).join('')}
    </div>

    <div class="day-content ${slide ? `slide-${slide}` : ''}">
      <div class="day-intro">
        <h2 id="heading-itinerary">${escapeHtml(activeDay.title)}</h2>
        <p>${escapeHtml(activeDay.summary)}</p>
      </div>
      <ol class="timeline">${activeDay.steps.map(renderStep).join('')}</ol>
      ${dayOptions.map(renderQuickOptionBlock).join('')}
    </div>
  `;

  applyStepHighlights();
}

/** Marque l'étape en cours et la suivante dans le programme affiché (sans re-rendu). */
function applyStepHighlights() {
  const { abs, current, next } = getNowAndNext();
  for (const item of getTimeline()) {
    const el = document.getElementById(`step-${item.step.id}`);
    if (!el) continue;
    const isNow = current?.step === item.step;
    el.classList.toggle('is-now', isNow);
    el.classList.toggle('is-next', next?.step === item.step);
    el.classList.toggle('is-past', !isNow && item.end <= abs);
  }
}

/* ---------------- Render: Info / Pratique ---------------- */

function renderCafesList() {
  const listEl = document.getElementById('cafes-list');
  if (!listEl) return;

  const filtered = CAFES.filter((cafe) => {
    if (state.activeCafeFilter === 'all') return true;
    if (state.activeCafeFilter === 'sun-20') {
      return String(cafe.bestDay || '').toLowerCase().includes('dim');
    }
    if (state.activeCafeFilter === 'no-resa') {
      return !String(cafe.reservationStatus || '').toLowerCase().includes('compl');
    }
    return true;
  });

  listEl.innerHTML = filtered
    .map(
      (cafe) => `
      <details>
        <summary class="row">
          <span class="row-main">
            <strong>${escapeHtml(cafe.name)}</strong>
            <span>${escapeHtml(cafe.vibe)}</span>
          </span>
          ${ICONS.chevron}
        </summary>
        <div class="fold-body">
          <div class="prose">
            <p><strong>À goûter :</strong> ${escapeHtml(cafe.mustTry)}</p>
            ${renderFacts(cafe)}
            <p>${escapeHtml(cafe.bestDay)}. ${escapeHtml(cafe.walkFromHofburg)}.</p>
            ${cafe.reservationStatus ? `<p><strong>Accès :</strong> ${escapeHtml(cafe.reservationStatus)}</p>` : ''}
            ${cafe.notes ? `<p>${escapeHtml(cafe.notes)}</p>` : ''}
            ${cafe.historyNote ? `<p><strong>Histoire :</strong> ${escapeHtml(cafe.historyNote)}</p>` : ''}
            ${cafe.reservationUrl ? `<p><a href="${escapeHtml(cafe.reservationUrl)}" target="_blank" rel="noopener">Site officiel et réservation</a></p>` : ''}
          </div>
          ${renderPlaceActionButtons(cafe, 'walk')}
        </div>
      </details>
    `
    )
    .join('');
}

function renderAirportLeg(leg) {
  if (!leg) return '';
  return `
    <div>
      ${leg.recommended ? `<p><strong>Recommandé :</strong> ${escapeHtml(leg.recommended)}</p>` : ''}
      ${leg.stopName ? `<p><strong>Arrêt :</strong> ${escapeHtml(leg.stopName)}</p>` : ''}
      ${leg.duration ? `<p><strong>Durée :</strong> ${escapeHtml(leg.duration)}</p>` : ''}
      ${leg.price ? `<p><strong>Tarif :</strong> ${escapeHtml(leg.price)}</p>` : ''}
      ${
        Array.isArray(leg.steps) && leg.steps.length
          ? `<ul>${leg.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>`
          : ''
      }
      ${leg.avoidNote ? `<p><strong>À éviter :</strong> ${escapeHtml(leg.avoidNote)}</p>` : ''}
    </div>
  `;
}

function renderAlertsList(alertsList) {
  if (!Array.isArray(alertsList) || !alertsList.length) return '';
  return `
    <ul>
      ${alertsList
        .map(
          (a) =>
            `<li><strong>${escapeHtml(a.title)} :</strong> ${escapeHtml(a.detail)}</li>`
        )
        .join('')}
    </ul>
  `;
}

function renderCityPassDetails(cityPass) {
  if (!cityPass) return '';
  return `
    <div>
      ${cityPass.importantChange2026 ? `<p><strong>${escapeHtml(cityPass.importantChange2026)}</strong></p>` : ''}
      ${
        Array.isArray(cityPass.options)
          ? `<ul>${cityPass.options
              .map(
                (opt) =>
                  `<li><strong>${escapeHtml(opt.name)} (${escapeHtml(opt.price)}) :</strong> ${escapeHtml(opt.note)}</li>`
              )
              .join('')}</ul>`
          : ''
      }
    </div>
  `;
}

function renderMetroLines(metroLines) {
  return (metroLines || [])
    .map(
      (m) => `
      <div class="metro-item">
        <span class="line ${/^U\d$/.test(m.line) ? `line--${m.line.toLowerCase()}` : ''}">${escapeHtml(m.line)}</span>
        <div><strong>${escapeHtml(m.route)}</strong>${escapeHtml(m.usage)}</div>
      </div>
    `
    )
    .join('');
}

/** Adresse de l'hôtel en plaque de rue viennoise, lisible par le chauffeur. */
function renderStreetSign() {
  const { hotel } = TRIP_META;
  return `
    <span lang="de">
      <small>${escapeHtml(hotel.name)}</small>
      <strong>${escapeHtml(hotel.address)}</strong>
      <small>${escapeHtml(hotel.postalCode)} ${escapeHtml(hotel.city)}</small>
    </span>
  `;
}

function renderInfo() {
  const container = document.getElementById('view-info');
  if (!container) return;

  const { airportArrival, cityPass, airportDeparture, alerts, metroLines } = TRANSPORT_GUIDE;
  const { numbers, phrases } = EMERGENCY_INFO;

  const cafeFilter = (key, label) =>
    `<button type="button" class="filter-pill ${state.activeCafeFilter === key ? 'is-active' : ''}" data-cafe-filter="${key}" aria-pressed="${state.activeCafeFilter === key}">${label}</button>`;
  const routeOption = (key, label) =>
    `<button type="button" class="segmented-btn ${state.routeApp === key ? 'is-active' : ''}" data-route-app="${key}" aria-pressed="${state.routeApp === key}">${label}</button>`;

  container.innerHTML = `
    <h2 id="heading-info" class="visually-hidden">Informations pratiques et urgences</h2>

    <button type="button" class="street-sign" data-open-taxi>${renderStreetSign()}</button>
    <button type="button" class="btn btn--primary" data-open-taxi>${ICONS.taxi}<span>Montrer au chauffeur</span></button>

    <div class="section-head">
      <h2 class="section-title">Aéroport</h2>
    </div>
    <article class="notice">
      <h3>${ICONS.alert}<span>Vol retour mercredi 23 à 07h15</span></h3>
      <div class="prose">
        <p><strong>Bus VAL 1 à 04h45 ou 05h15</strong> devant l’hôtel (Wien Hbf Süd, 25–30 min, 11 €) ou Uber/Bolt vers 05h00.</p>
        <p><strong>Ne prenez pas le CAT</strong> (5h37, trop tard) ni la S7 (travaux 2026).</p>
      </div>
      <details class="fold">
        <summary><span>Détail des transferts</span>${ICONS.chevron}</summary>
        <div class="prose">
          <p class="history-heading">${escapeHtml(airportDeparture?.title || 'Départ mer. 23')}</p>
          ${renderAirportLeg(airportDeparture)}
          <p class="history-heading">${escapeHtml(airportArrival?.title || 'Arrivée sam. 19')}</p>
          ${renderAirportLeg(airportArrival)}
          ${alerts ? `<p class="history-heading">Alertes 2026</p>${renderAlertsList(alerts)}` : ''}
        </div>
      </details>
    </article>

    <div class="section-head">
      <h2 class="section-title">Métro et tram</h2>
    </div>
    <div class="group">
      ${renderMetroLines(metroLines)}
      <details>
        <summary class="row">
          <span class="row-main"><strong>${escapeHtml(cityPass?.headline || 'Pass 7 jours WienMobil · 25,20 €')}</strong><span>Les pass 48h et 72h n’existent plus</span></span>
          ${ICONS.chevron}
        </summary>
        <div class="fold-body prose">${renderCityPassDetails(cityPass)}</div>
      </details>
    </div>

    <div class="section-head">
      <h2 class="section-title">Cafés viennois</h2>
    </div>
    <div class="cafe-filter-row" role="group" aria-label="Filtrer les cafés">
      ${cafeFilter('all', 'Les 9 cafés')}
      ${cafeFilter('sun-20', 'Dimanche')}
      ${cafeFilter('no-resa', 'Sans résa')}
    </div>
    <div class="group" id="cafes-list"></div>
    <div class="group">
      <details>
        <summary class="row">
          <span class="row-main"><strong>Que commander</strong><span>Café Central et Plachutta</span></span>
          ${ICONS.chevron}
        </summary>
        <div class="fold-body prose">
          <p><strong>Café Central</strong> (rouvert le 10 déc. 2026, sans résa) : Kaiserschmarrn (~13,90 € à partager), Apfelstrudel (~7,50 €), Melange (~6,20 €), Gulaschsuppe (~8,50–10,50 €).</p>
          <p><strong>Plachutta</strong> (mardi 22 à 18h30, confirmé) : Wiener Schnitzel de veau et Tafelspitz.</p>
        </div>
      </details>
    </div>

    <div class="section-head">
      <h2 class="section-title">Urgences</h2>
    </div>
    <div class="emergency-grid">
      ${numbers
        .map(
          (n) =>
            `<a class="emergency-link" href="tel:${escapeHtml(n.number)}"><strong>${escapeHtml(n.number)}</strong>${escapeHtml(n.label)}</a>`
        )
        .join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">Allemand utile</h2>
    </div>
    <div class="group">
      ${phrases
        .map(
          (p) =>
            `<div class="phrase-row"><strong lang="de">${escapeHtml(p.de)}</strong><span>${escapeHtml(p.fr)}</span></div>`
        )
        .join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">Ouvrir les itinéraires dans</h2>
    </div>
    <div class="segmented" role="group" aria-label="Appli d’itinéraire">
      ${routeOption('apple', 'Apple Plans')}
      ${routeOption('google', 'Google Maps')}
    </div>
  `;

  renderCafesList();
}

/* ---------------- Map Controller & Sheet ---------------- */

function ensureMapInitialized() {
  if (state.mapController) return state.mapController;
  const mapEl = document.getElementById('map-container');
  if (!mapEl) return null;

  state.mapController = new ViennaMapController(mapEl, {
    places: PLACES,
    days: DAYS,
    cafes: CAFES,
    onSelectPlace: (place) => showMapPlaceSheet(place),
    appleMapsUrl,
    googleMapsUrl,
    routeUrl: (place, mode) => routeUrl(place, mode),
  });
  state.mapController.init();
  state.mapController.setTheme(getEffectiveIsDark());
  return state.mapController;
}

function syncMapFilterPills(filterKey) {
  state.activeMapFilter = filterKey;
  document.querySelectorAll('[data-map-filter]').forEach((pill) => {
    const active = pill.getAttribute('data-map-filter') === filterKey;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-pressed', String(active));
  });
}

function showMapPlaceSheet(place) {
  const sheetEl = document.getElementById('map-place-sheet');
  if (!sheetEl || !place) return;
  state.selectedPlaceId = place.id;

  const isCafe = place.category === 'cafe' || CAFES.some((c) => c.id === place.id);
  const matchingDay = findMatchingDayForPlace(place);

  sheetEl.innerHTML = `
    <span class="sheet-grip" aria-hidden="true"></span>
    <div class="sheet-head">
      <h3>${escapeHtml(place.name)}</h3>
      <button type="button" class="sheet-close" id="btn-close-sheet" aria-label="Fermer la fiche">${ICONS.close}</button>
    </div>
    <div class="prose">
      ${renderFacts(place)}
      ${isCafe && place.mustTry ? `<p><strong>À goûter :</strong> ${escapeHtml(place.mustTry)}</p>` : ''}
    </div>
    ${renderHistory(place)}
    <div class="action-row">
      <a class="btn btn--primary" href="${escapeHtml(routeUrl(place, isCafe ? 'walk' : 'transit'))}" target="_blank" rel="noopener">${ICONS.route}<span>Itinéraire</span></a>
      ${
        matchingDay
          ? `<button type="button" class="btn btn--quiet" data-jump-step-day="${escapeHtml(matchingDay.id)}" data-jump-place="${escapeHtml(place.id)}">Programme</button>`
          : ''
      }
    </div>
  `;
  sheetEl.scrollTop = 0;
  sheetEl.hidden = false;
  state.mapController?.setBottomInset(sheetEl.offsetHeight, place);
}

function closeMapSheet() {
  const sheetEl = document.getElementById('map-place-sheet');
  if (sheetEl) sheetEl.hidden = true;
  state.selectedPlaceId = null;
  state.mapController?.setBottomInset(0);
  state.mapController?.clearSelection();
}

/** Glisser une feuille vers le bas pour la fermer. */
function enableSwipeToClose(sheet, close) {
  let startY = null;
  let delta = 0;

  sheet.addEventListener(
    'touchstart',
    (event) => {
      startY = sheet.scrollTop <= 0 && event.touches.length === 1 ? event.touches[0].clientY : null;
      delta = 0;
    },
    { passive: true }
  );
  sheet.addEventListener(
    'touchmove',
    (event) => {
      if (startY === null) return;
      delta = event.touches[0].clientY - startY;
      if (delta <= 0) {
        sheet.style.translate = '';
        return;
      }
      event.preventDefault();
      sheet.style.transition = 'none';
      sheet.style.translate = `0 ${delta}px`;
    },
    { passive: false }
  );
  const release = (event) => {
    if (startY === null) return;
    startY = null;
    sheet.style.transition = '';
    sheet.style.translate = '';
    if (event.type === 'touchend' && delta > 90) close();
  };
  sheet.addEventListener('touchend', release);
  sheet.addEventListener('touchcancel', release);
}

function focusPlaceOnMap(placeId) {
  const place = getPlaceForId(placeId);
  switchTab('map');
  requestAnimationFrame(() => {
    const controller = ensureMapInitialized();
    if (!controller) return;
    controller.invalidateSize();
    if (place) showMapPlaceSheet(place);
    controller.focusPlace(placeId);
    if (controller.currentFilter && controller.currentFilter !== state.activeMapFilter) {
      syncMapFilterPills(controller.currentFilter);
    }
  });
}

/* ---------------- Tab & Day Switching ---------------- */

function switchTab(tabId, { keepScroll = false } = {}) {
  const validTabs = ['overview', 'itinerary', 'map', 'info'];
  if (!validTabs.includes(tabId)) tabId = 'overview';
  state.scrollByTab[state.activeTab] = window.scrollY;
  state.activeTab = tabId;

  try {
    localStorage.setItem(STORAGE_KEYS.activeTab, tabId);
  } catch {
    // ignore
  }

  validTabs.forEach((id) => {
    const view = document.getElementById(`view-${id}`);
    if (view) view.hidden = id !== tabId;
  });

  document.querySelector('.top-nav')?.style.setProperty('--tab-index', validTabs.indexOf(tabId));
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const isActive = btn.getAttribute('data-tab') === tabId;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  window.scrollTo(0, keepScroll ? state.scrollByTab[tabId] || 0 : 0);

  if (tabId === 'map') {
    requestAnimationFrame(() => {
      const controller = ensureMapInitialized();
      controller?.invalidateSize();
    });
  }
}

function selectItineraryDay(dayId) {
  const nextIndex = DAYS.findIndex((d) => d.id === dayId);
  if (nextIndex < 0) return;
  const previousIndex = DAYS.findIndex((d) => d.id === state.activeDayId);
  state.activeDayId = dayId;
  try {
    localStorage.setItem(STORAGE_KEYS.activeDay, dayId);
  } catch {
    // ignore
  }
  const moved = nextIndex - previousIndex;
  renderItinerary(state.activeTab === 'itinerary' && moved ? (moved > 0 ? 'next' : 'prev') : '');
}

/** Balayer le programme à gauche ou à droite pour changer de jour. */
function enableDaySwipe() {
  const view = document.getElementById('view-itinerary');
  let start = null;

  view?.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.touches[0];
      // Les bords restent au geste « retour » d'iOS.
      const fromEdge = touch.clientX < 28 || touch.clientX > window.innerWidth - 28;
      start = event.touches.length === 1 && !fromEdge ? { x: touch.clientX, y: touch.clientY } : null;
    },
    { passive: true }
  );
  view?.addEventListener('touchend', (event) => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    start = null;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2) return;
    const target = DAYS[DAYS.findIndex((d) => d.id === state.activeDayId) + (dx < 0 ? 1 : -1)];
    if (!target) return;
    selectItineraryDay(target.id);
    window.scrollTo(0, 0);
  });
}

/** L'en-tête s'estompe en défilant ; seuls les onglets restent. */
function enableHeaderFade() {
  const chrome = document.querySelector('.app-top-chrome');
  const update = () => {
    chrome?.style.setProperty('--header-opacity', String(Math.max(0, 1 - window.scrollY / 44)));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------------- Global Event Delegation ---------------- */

function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      if (tab === state.activeTab) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
        return;
      }
      switchTab(tab, { keepScroll: true });
    });
  });

  document.getElementById('btn-open-taxi')?.addEventListener('click', () => {
    openDialog('dialog-taxi');
  });

  document.querySelectorAll('[data-map-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.getAttribute('data-map-filter');
      syncMapFilterPills(key);
      closeMapSheet();
      const controller = ensureMapInitialized();
      controller?.setFilter(key);
    });
  });

  document.getElementById('btn-locate-user')?.addEventListener('click', async () => {
    const statusEl = document.getElementById('map-status');
    const controller = ensureMapInitialized();
    if (!controller) return;
    if (statusEl) {
      statusEl.textContent = 'Recherche de votre position GPS…';
      statusEl.hidden = false;
    }
    try {
      await controller.locateUser();
      if (statusEl) statusEl.hidden = true;
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = err?.message || 'Impossible de vous géolocaliser.';
        statusEl.hidden = false;
      }
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const copyBtn = target.closest('[data-copy]');
    if (copyBtn) {
      copyText(
        copyBtn.getAttribute('data-copy'),
        copyBtn.getAttribute('data-copy-label') || 'Copié',
        copyBtn
      );
      return;
    }

    if (target.closest('#btn-open-install')) {
      openDialog('dialog-install');
      return;
    }

    if (target.closest('[data-open-taxi]')) {
      openDialog('dialog-taxi');
      return;
    }

    if (target.closest('#btn-close-sheet')) {
      closeMapSheet();
      return;
    }

    const jumpTabBtn = target.closest('[data-jump-tab]');
    if (jumpTabBtn) {
      const tab = jumpTabBtn.getAttribute('data-jump-tab');
      const day = jumpTabBtn.getAttribute('data-jump-day');
      if (day) selectItineraryDay(day);
      switchTab(tab);
      return;
    }

    const jumpStepBtn = target.closest('[data-jump-step-day]');
    if (jumpStepBtn) {
      const day = jumpStepBtn.getAttribute('data-jump-step-day');
      const placeId = jumpStepBtn.getAttribute('data-jump-place');
      const stepId = jumpStepBtn.getAttribute('data-jump-step-id');
      if (day) selectItineraryDay(day);
      switchTab('itinerary');
      if (placeId || stepId) {
        requestAnimationFrame(() => {
          const dayObj = DAYS.find((d) => d.id === day);
          const stepObj = stepId
            ? dayObj?.steps.find((s) => s.id === stepId)
            : dayObj?.steps.find((s) => s.placeId === placeId);
          if (stepObj) {
            document.getElementById(`step-${stepObj.id}`)?.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        });
      }
      return;
    }

    const routeAppBtn = target.closest('[data-route-app]');
    if (routeAppBtn) {
      setRouteApp(routeAppBtn.getAttribute('data-route-app'));
      return;
    }

    const dayPill = target.closest('[data-day-pill]');
    if (dayPill) {
      selectItineraryDay(dayPill.getAttribute('data-day-pill'));
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const focusBtn = target.closest('[data-focus-place]');
    if (focusBtn) {
      focusPlaceOnMap(focusBtn.getAttribute('data-focus-place'));
      return;
    }

    const cafeFilterBtn = target.closest('[data-cafe-filter]');
    if (cafeFilterBtn) {
      state.activeCafeFilter = cafeFilterBtn.getAttribute('data-cafe-filter');
      document.querySelectorAll('[data-cafe-filter]').forEach((btn) => {
        btn.classList.toggle('is-active', btn === cafeFilterBtn);
        btn.setAttribute('aria-pressed', String(btn === cafeFilterBtn));
      });
      renderCafesList();
    }
  });

  document.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const checkId = input.getAttribute('data-check-id');
    if (!checkId) return;

    state.checklist[checkId] = input.checked;
    saveChecklistState();

    const row = input.closest('.check-row');
    row?.classList.toggle('is-done', input.checked);

    const progressEl = document.getElementById('checklist-progress');
    if (progressEl) {
      const done = CHECKLIST_ITEMS.filter((item) => state.checklist[item.id]).length;
      progressEl.textContent = `${done} sur ${CHECKLIST_ITEMS.length}`;
    }
  });
}

function hydrateTaxiDialog() {
  const contentEl = document.getElementById('taxi-dialog-content');
  if (!contentEl) return;

  const { hotelCard } = EMERGENCY_INFO;
  const { hotel } = TRIP_META;

  contentEl.innerHTML = `
    <div class="street-sign">${renderStreetSign()}</div>
    <p class="taxi-station-note" lang="de">${escapeHtml(hotelCard.station)}</p>
    <div class="action-row">
      <button type="button" class="btn btn--quiet" data-copy="${escapeHtml(hotel.fullAddress)}" data-copy-label="Adresse copiée">${ICONS.copy}<span>Copier</span></button>
      <a class="btn btn--primary" href="${escapeHtml(routeUrl(getPlaceForId('hotel') || hotel))}" target="_blank" rel="noopener">${ICONS.route}<span>Itinéraire</span></a>
    </div>
  `;
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fallback when served in environments without SW support
      });
    });
  }
}

function setRouteApp(app) {
  if (app !== 'apple' && app !== 'google') return;
  state.routeApp = app;
  try {
    localStorage.setItem(STORAGE_KEYS.routeApp, app);
  } catch {
    // ignore
  }
  document.querySelectorAll('[data-route-app]').forEach((btn) => {
    const isActive = btn.getAttribute('data-route-app') === app;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  renderOverview();
  renderItinerary();
  renderCafesList();
  hydrateTaxiDialog();
  const sheetPlace = getPlaceForId(state.selectedPlaceId);
  if (sheetPlace && !document.getElementById('map-place-sheet')?.hidden) showMapPlaceSheet(sheetPlace);
  showToast(app === 'apple' ? 'Itinéraires dans Apple Plans' : 'Itinéraires dans Google Maps');
}

/** Si on est pendant le séjour, le programme s'ouvre sur le jour en cours. */
function syncTodayDay() {
  const today = getTodayDay();
  if (!today || state.autoDayId === today.id) return false;
  state.autoDayId = today.id;
  state.activeDayId = today.id;
  return true;
}

/** Remet à jour « Maintenant / Ensuite » quand l'app revient au premier plan et chaque minute. */
function startLiveClock() {
  const refresh = () => {
    if (syncTodayDay()) {
      renderItinerary();
      renderOverview();
      updateHeader();
    } else {
      updateNowCard();
      applyStepHighlights();
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
  window.setInterval(() => {
    if (document.visibilityState === 'visible') refresh();
  }, 60 * 1000);
}

function init() {
  initTheme();
  loadChecklistState();
  loadRouteAppPreference();
  setupDialogBackdrops();

  try {
    const savedDay = localStorage.getItem(STORAGE_KEYS.activeDay);
    if (savedDay && DAYS.some((d) => d.id === savedDay)) {
      state.activeDayId = savedDay;
    }
    const savedTab = localStorage.getItem(STORAGE_KEYS.activeTab);
    if (savedTab && ['overview', 'itinerary', 'map', 'info'].includes(savedTab)) {
      state.activeTab = savedTab;
    }
  } catch {
    // ignore
  }

  syncTodayDay();

  hydrateTaxiDialog();
  renderOverview();
  renderItinerary();
  renderInfo();
  bindEvents();
  updateHeader();
  enableHeaderFade();
  enableDaySwipe();
  document.querySelectorAll('dialog').forEach((dialog) => enableSwipeToClose(dialog, () => dialog.close()));
  const mapSheet = document.getElementById('map-place-sheet');
  if (mapSheet) enableSwipeToClose(mapSheet, closeMapSheet);
  switchTab(state.activeTab);
  startLiveClock();
  registerServiceWorker();
}

init();
