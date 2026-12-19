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
import { ViennaMapController } from './map.js';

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
};

const ICONS = {
  star: `<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5L14.5 9.5L21.5 12L14.5 14.5L12 21.5L9.5 14.5L2.5 12L9.5 9.5L12 2.5Z"/></svg>`,
  snowflake: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>`,
  plane: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  train: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M12 3v8M8 21l2-3M16 21l-2-3M8.5 15h.01M15.5 15h.01"/></svg>`,
  download: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>`,
  calendar: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  copy: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg class="inline-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  chevronRight: `<svg class="inline-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`,
  alert: `<svg class="inline-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  taxi: `<svg class="inline-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h14v-5l-2-5H7L5 12v5z"/><path d="M9 4h6v3H9z"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/><path d="M6 17v2M18 17v2"/></svg>`,
  route: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>`,
  close: `<svg class="inline-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  history: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>`,
  eye: `<svg class="inline-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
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

function compactTerminal(value) {
  if (!value) return '';
  return String(value).replace(/^Terminal\s+/i, 'T');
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
    themeMeta.setAttribute('content', isDark ? '#14100F' : '#FAF6EE');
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
  const placeId = escapeHtml(place.id);
  return `
    <div class="action-row action-row--route">
      <a class="btn btn--sm btn--route" href="${escapeHtml(routeUrl(place, mode))}" target="_blank" rel="noopener">${ICONS.route}<span>Itinéraire</span></a>
      <button type="button" class="btn btn--sm btn--map" data-focus-place="${placeId}">Voir sur la carte</button>
    </div>
  `;
}

function renderHistoryAccordion(place, { compact = false } = {}) {
  const fullHistory = place?.history || (place?.id ? PLACES?.[place.id]?.history : null);
  const noteOnly = !fullHistory && place?.historyNote ? place.historyNote : null;
  if (!fullHistory && !noteOnly) return '';

  const sheetClass = compact ? ' accordion--history-sheet' : '';

  if (noteOnly) {
    return `
      <details class="accordion accordion--history${sheetClass}">
        <summary>
          <span class="history-summary-wrap">
            <span class="history-summary-label">${ICONS.history}<span>Histoire du lieu</span></span>
          </span>
        </summary>
        <div class="accordion-body history-body">
          <p class="history-intro">${escapeHtml(noteOnly)}</p>
        </div>
      </details>
    `;
  }

  const pointsHtml =
    Array.isArray(fullHistory.points) && fullHistory.points.length
      ? `
        <ul class="history-points">
          ${fullHistory.points
            .map(
              (pt) => `
              <li>
                <strong>${escapeHtml(pt.label)}</strong>
                <span>${escapeHtml(pt.text)}</span>
              </li>
            `
            )
            .join('')}
        </ul>
      `
      : '';

  const lookForHtml = fullHistory.lookFor
    ? `
      <div class="history-lookfor">
        ${ICONS.eye}
        <p><strong>À observer sur place :</strong> ${escapeHtml(fullHistory.lookFor)}</p>
      </div>
    `
    : '';

  return `
    <details class="accordion accordion--history${sheetClass}">
      <summary>
        <span class="history-summary-wrap">
          <span class="history-summary-label">${ICONS.history}<span>Point histoire</span></span>
          ${fullHistory.era ? `<span class="history-summary-era">${escapeHtml(fullHistory.era)}</span>` : ''}
        </span>
      </summary>
      <div class="accordion-body history-body">
        ${fullHistory.title ? `<p class="history-heading">${escapeHtml(fullHistory.title)}</p>` : ''}
        ${fullHistory.intro ? `<p class="history-intro">${escapeHtml(fullHistory.intro)}</p>` : ''}
        ${pointsHtml}
        ${lookForHtml}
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
  const time = item.step.time;
  if (!Number.isFinite(nowAbs)) return `${item.day.label} · ${time}`;
  const todayIndex = Math.floor(nowAbs / 1440);
  const itemIndex = Math.floor(item.start / 1440);
  if (itemIndex === todayIndex) return `${time} · ${formatDelay(item.start - nowAbs)}`;
  if (itemIndex === todayIndex + 1) return `Demain · ${time}`;
  return `${item.day.label} · ${time}`;
}

function getTripCountdownBanner() {
  const now = getNow();
  const tripStart = new Date('2026-12-19T00:00:00+01:00');
  const tripEnd = new Date('2026-12-23T23:59:59+01:00');

  if (now < tripStart) {
    const diffDays = Math.ceil((tripStart - now) / (1000 * 60 * 60 * 24));
    return diffDays === 1
      ? 'Départ demain · Vienne sous les lumières de l’Avent'
      : `Départ dans ${diffDays} jours · Sam. 19 déc. 2026`;
  }
  if (now <= tripEnd) {
    const dayIndex = Math.floor((now - tripStart) / (1000 * 60 * 60 * 24));
    const currentDay = DAYS[dayIndex];
    return currentDay
      ? `En direct · ${currentDay.label} — ${currentDay.title}`
      : 'En direct à Vienne';
  }
  return 'Carnet archivé · 19–23 décembre 2026';
}

/* ---------------- Render: Overview ---------------- */

function renderNowCard() {
  const { abs, current, next } = getNowAndNext();
  const focus = next || current;
  if (!focus) return '';

  const focusPlace = getPlaceForId(focus.step.placeId);
  const transit = next ? getStepTransit(next.step, next.index) : '';
  const isOutboundFlight = focus.step.id === 'sat-flight';
  const showRoute = Boolean(next) && Number.isFinite(abs) && !isOutboundFlight && hasCoords(focusPlace);

  const currentBlock = current
    ? `
      <div class="now-block now-block--current">
        <span class="now-label now-label--live"><span class="now-dot" aria-hidden="true"></span>En ce moment · ${escapeHtml(current.step.time)}${current.step.endTime ? ` – ${escapeHtml(current.step.endTime)}` : ''}</span>
        <p class="now-title">${escapeHtml(current.step.title)}</p>
      </div>
    `
    : '';

  const nextBlock = next
    ? `
      <div class="now-block">
        <span class="now-label">${current ? 'Ensuite' : 'Prochaine étape'} · ${escapeHtml(formatWhen(next, abs))}</span>
        <p class="now-title now-title--big">${escapeHtml(next.step.title)}</p>
        ${transit ? `<p class="now-transit">${ICONS.train}<span>${escapeHtml(transit)}</span></p>` : ''}
      </div>
    `
    : '';

  return `
    <section class="now-card" aria-label="Maintenant et prochaine étape">
      ${currentBlock}
      ${nextBlock}
      <div class="now-actions">
        ${showRoute ? `<a class="btn btn--primary" href="${escapeHtml(routeUrl(focusPlace))}" target="_blank" rel="noopener">${ICONS.route}<span>Y aller</span></a>` : ''}
        <button type="button" class="btn btn--secondary" data-jump-step-day="${escapeHtml(focus.day.id)}" data-jump-step-id="${escapeHtml(focus.step.id)}">Voir dans le programme</button>
      </div>
    </section>
  `;
}

function updateNowCard() {
  const slot = document.getElementById('now-card-slot');
  if (slot) slot.innerHTML = renderNowCard();
}

function isStandaloneApp() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function renderReservationCard(res) {
  const place = getPlaceForId(res.placeId);
  return `
    <article class="card">
      <div class="wallet-top">
        <div>
          <h3 class="wallet-title">${escapeHtml(res.title)}</h3>
          <p class="wallet-sub">${escapeHtml(res.date)} · ${escapeHtml(res.time)}</p>
        </div>
        <span class="badge ${getBadgeClass(res.status)}">${escapeHtml(res.statusLabel || 'Confirmé')}</span>
      </div>
      <p class="step-desc">${escapeHtml(res.detail)}</p>
      <p class="step-meta-line">${escapeHtml(res.price)}${res.reference ? ` · ${escapeHtml(res.reference)}` : ''}</p>
      ${
        res.tips
          ? `
          <details class="accordion">
            <summary>Conseil pratique</summary>
            <div class="accordion-body">
              <p>${escapeHtml(res.tips)}</p>
            </div>
          </details>
        `
          : ''
      }
      ${place ? renderPlaceActionButtons(place) : ''}
    </article>
  `;
}

function renderOverview() {
  const container = document.getElementById('view-overview');
  if (!container) return;

  const { hotel, flights } = TRIP_META;
  const hotelPlace = getPlaceForId('hotel') || {
    id: 'hotel',
    name: hotel.name,
    lat: hotel.lat,
    lng: hotel.lng,
  };

  const doneCount = CHECKLIST_ITEMS.filter((item) => state.checklist[item.id]).length;
  const totalCount = CHECKLIST_ITEMS.length;

  const mainDays = DAYS.filter((d) => ['sun-20', 'mon-21', 'tue-22'].includes(d.id));
  const confirmedRes = RESERVATIONS.filter((r) => r.status === 'confirmed');
  const otherRes = RESERVATIONS.filter((r) => r.status !== 'confirmed');

  const programmeDayId = (getTodayDay() || DAYS[0]).id;
  const showInstall = !isStandaloneApp();

  container.innerHTML = `
    <div id="now-card-slot">${renderNowCard()}</div>

    <div class="hero-card" id="heading-overview">
      <div class="hero-eyebrow">${ICONS.star}<span>${escapeHtml(getTripCountdownBanner())}</span></div>
      <h2 class="hero-heading">${escapeHtml(TRIP_META.title)}</h2>
      <p class="hero-meta">${escapeHtml(TRIP_META.datesLabel)} · ${escapeHtml(TRIP_META.travelers)}</p>
      <div class="hero-weather-note">
        ${ICONS.snowflake}
        <span>${escapeHtml(TRIP_META.weatherNote || '0–5 °C, nuit dès 16h05 : manteau chaud, bonnet, gants et bonnes chaussures.')}</span>
      </div>
      <div class="hero-pills">
        <span class="hero-pill">${ICONS.plane}<span>OS 156 / OS 151</span></span>
        <span class="hero-pill">${ICONS.train}<span>Pass 7j WienMobil 25,20 €</span></span>
      </div>
      <div class="hero-actions ${showInstall ? '' : 'hero-actions--single'}">
        ${showInstall ? `<button type="button" class="btn btn--gold" id="btn-open-install">${ICONS.download}<span>Installer iPhone</span></button>` : ''}
        <button type="button" class="btn btn--gold" data-jump-tab="itinerary" data-jump-day="${escapeHtml(programmeDayId)}">${ICONS.calendar}<span>Programme</span></button>
      </div>
    </div>

    <div class="section-head">
      <h2 class="section-title">Portefeuille Réservations</h2>
      <span class="section-kicker">Accès hors-ligne</span>
    </div>

    <div class="wallet-grid">
      <article class="card">
        <div class="wallet-top">
          <div>
            <h3 class="wallet-title">Vols ${escapeHtml(flights.airline)}</h3>
            <p class="wallet-sub">${flights.bookingRef ? `Dossier ${escapeHtml(flights.bookingRef)}` : 'Genève (GVA) ⇄ Vienne (VIE) · Billets dans Apple Cartes'}</p>
          </div>
          <span class="badge badge--confirmed">Confirmé</span>
        </div>
        ${flights.pnr ? `
        <div class="pnr-bar">
          <div>
            <span class="pnr-label">Code PNR</span>
            <div class="pnr-code">${escapeHtml(flights.pnr)}</div>
          </div>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(flights.pnr)}" data-copy-label="PNR copié">
            ${ICONS.copy}<span>Copier</span>
          </button>
        </div>` : ''}
        <div class="flight-legs">
          <div class="flight-leg">
            <div class="flight-leg-top">
              <span class="flight-code">${ICONS.plane}<span>Aller · ${escapeHtml(flights.outbound.code)}</span></span>
              <span class="flight-times-inline">${escapeHtml(flights.outbound.depTime)} → ${escapeHtml(flights.outbound.arrTime)}</span>
            </div>
            <div class="flight-leg-bottom">
              <span class="flight-route">${escapeHtml(flights.outbound.date)} · ${escapeHtml(flights.outbound.from)} (${escapeHtml(compactTerminal(flights.outbound.fromTerminal))}) → ${escapeHtml(flights.outbound.to)} (${escapeHtml(compactTerminal(flights.outbound.toTerminal))})</span>
              <span class="flight-duration">${escapeHtml(flights.outbound.duration)}</span>
            </div>
          </div>
          <div class="flight-leg">
            <div class="flight-leg-top">
              <span class="flight-code">${ICONS.plane}<span>Retour · ${escapeHtml(flights.inbound.code)}</span></span>
              <span class="flight-times-inline">${escapeHtml(flights.inbound.depTime)} → ${escapeHtml(flights.inbound.arrTime)}</span>
            </div>
            <div class="flight-leg-bottom">
              <span class="flight-route">${escapeHtml(flights.inbound.date)} · ${escapeHtml(flights.inbound.from)} (${escapeHtml(compactTerminal(flights.inbound.fromTerminal))}) → ${escapeHtml(flights.inbound.to)} (${escapeHtml(compactTerminal(flights.inbound.toTerminal))})</span>
              <span class="flight-duration">${escapeHtml(flights.inbound.duration)}</span>
            </div>
          </div>
        </div>
      </article>

      <article class="card">
        <div class="wallet-top">
          <div>
            <h3 class="wallet-title">${escapeHtml(hotel.name)}</h3>
            <p class="wallet-sub">${escapeHtml(hotel.dates)}</p>
          </div>
          <span class="badge badge--confirmed">${escapeHtml(hotel.price)}</span>
        </div>
        <div class="pnr-bar">
          <span class="wallet-sub" style="margin:0;">${escapeHtml(hotel.address)}, ${escapeHtml(hotel.postalCode)} ${escapeHtml(hotel.city)}</span>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(hotel.fullAddress)}" data-copy-label="Adresse copiée">
            ${ICONS.copy}<span>Copier</span>
          </button>
        </div>
        <p class="step-meta-line">${escapeHtml(hotel.walkToU1)} · ${escapeHtml(hotel.walkToVal1)}</p>
        ${renderPlaceActionButtons(hotelPlace)}
      </article>

      ${confirmedRes.map(renderReservationCard).join('')}
    </div>

    ${
      otherRes.length > 0
        ? `
        <div class="section-head">
          <h2 class="section-title">Transports &amp; Pause café</h2>
          <span class="section-kicker">À activer / libre</span>
        </div>
        <div class="wallet-grid">
          ${otherRes.map(renderReservationCard).join('')}
        </div>
      `
        : ''
    }

    <div class="section-head">
      <h2 class="section-title">Les 3 journées clés</h2>
      <button type="button" class="btn btn--sm btn--secondary" data-jump-tab="itinerary" data-jump-day="sat-19">5 jours complets</button>
    </div>

    <div class="day-summary-list">
      ${mainDays
        .map(
          (day) => `
          <button type="button" class="day-summary-card" style="--day-accent: ${escapeHtml(day.themeColor || '#8C1D2F')}" data-jump-tab="itinerary" data-jump-day="${escapeHtml(day.id)}">
            <div>
              <strong>${escapeHtml(day.label)} · ${escapeHtml(day.title)}</strong>
              <span>${escapeHtml(day.summary)}</span>
            </div>
            <span class="day-summary-arrow" aria-hidden="true">${ICONS.chevronRight}</span>
          </button>
        `
        )
        .join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">Checklist départ</h2>
      <span class="checklist-progress" id="checklist-progress">${doneCount}/${totalCount} prêts</span>
    </div>

    <article class="card">
      <div class="checklist-items" id="checklist-items">
        ${CHECKLIST_ITEMS.map((item) => {
          const checked = Boolean(state.checklist[item.id]);
          return `
            <label class="check-row ${checked ? 'is-done' : ''}">
              <input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''}>
              <span class="check-row-text">
                <strong>${escapeHtml(item.label)}</strong>
                ${item.detail ? `<span>${escapeHtml(item.detail)}</span>` : ''}
              </span>
            </label>
          `;
        }).join('')}
      </div>
    </article>

    <div class="section-head">
      <h2 class="section-title">Mini-budget estimé (2 pers.)</h2>
      <span class="section-kicker">Repères sur place</span>
    </div>

    <article class="card">
      <ul class="budget-list">
        <li><span>Hôtel Motel One (4 nuits)</span><span>519,44 €</span></li>
        <li><span>Belvédère Supérieur (2 adultes)</span><span>46,00 €</span></li>
        <li><span>Schönbrunn Palace Ticket (2 adultes)</span><span>84,00 €</span></li>
        <li><span>Transports (2× Pass 7j + VAL 1 + Railjet)</span><span>~83,40 €</span></li>
        <li><span>Repas, cafés &amp; marchés (hors vols)</span><span>~260 – 340 €</span></li>
        <li><span>Total estimé (hors vols)</span><span>~990 – 1 075 €</span></li>
      </ul>
    </article>
  `;
}

/* ---------------- Render: Itinerary ---------------- */

function renderQuickOptionBlock(option) {
  if (!option) return '';
  return `
    <article class="card">
      <div class="wallet-top">
        <div>
          <h3 class="wallet-title">${escapeHtml(option.title)}</h3>
          ${option.subtitle ? `<p class="wallet-sub">${escapeHtml(option.subtitle)}</p>` : ''}
        </div>
        <span class="badge badge--recommended">Choix rapide</span>
      </div>
      <div class="choice-grid">
        ${(option.choices || [])
          .map((choice) => {
            const place = choice.placeId ? getPlaceForId(choice.placeId) : null;
            return `
              <div class="choice-item">
                <div class="choice-item-head">
                  <strong>${escapeHtml(choice.label)}</strong>
                  ${choice.badge ? `<span class="badge badge--optional">${escapeHtml(choice.badge)}</span>` : ''}
                </div>
                ${choice.summary ? `<p>${escapeHtml(choice.summary)}</p>` : ''}
                <div class="choice-item-meta">
                  ${[choice.price, choice.duration, choice.booking].filter(Boolean).map(escapeHtml).join(' · ')}
                </div>
                ${
                  place || choice.url
                    ? `<div class="action-row action-row--2" style="margin-top:8px;">
                        ${place ? `<button type="button" class="btn btn--sm btn--map" data-focus-place="${escapeHtml(place.id)}">Voir sur carte</button>` : ''}
                        ${choice.url ? `<a class="btn btn--sm btn--secondary" href="${escapeHtml(choice.url)}" target="_blank" rel="noopener">Site / Infos</a>` : ''}
                      </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </article>
  `;
}

function renderItinerary() {
  const container = document.getElementById('view-itinerary');
  if (!container) return;

  const activeDay = DAYS.find((d) => d.id === state.activeDayId) || DAYS[0];
  const dayOptions = QUICK_OPTIONS.filter((opt) => opt.dayId === activeDay.id);
  const todayId = getTodayDay()?.id || null;

  container.innerHTML = `
    <h2 id="heading-itinerary" class="visually-hidden">Programme jour par jour</h2>
    <div class="day-pills-bar" role="tablist" aria-label="Choisir un jour">
      ${DAYS.map((day) => {
        const isActive = day.id === activeDay.id;
        const isToday = day.id === todayId;
        return `
          <button
            type="button"
            class="day-pill ${isActive ? 'is-active' : ''} ${isToday ? 'is-today' : ''}"
            role="tab"
            aria-selected="${isActive}"
            ${isToday ? `aria-label="${escapeHtml(day.shortLabel)} (aujourd’hui)"` : ''}
            data-day-pill="${escapeHtml(day.id)}">
            ${escapeHtml(day.shortLabel)}
          </button>
        `;
      }).join('')}
    </div>

    <div class="day-banner" style="border-top-color: ${escapeHtml(activeDay.themeColor || '#8C1D2F')}">
      <div class="day-banner-date">${escapeHtml(activeDay.dateLabel)}</div>
      <h2>${escapeHtml(activeDay.title)}</h2>
      <p>${escapeHtml(activeDay.summary)}</p>
      ${
        activeDay.transitSummary
          ? `<div class="day-transit-note">${ICONS.train}<span>${escapeHtml(activeDay.transitSummary)}</span></div>`
          : ''
      }
    </div>

    <div class="timeline">
      ${activeDay.steps
        .map((step, index) => {
          const place = getPlaceForId(step.placeId);
          const transit = step.transitNote || (index > 0 ? place?.transitFromPrev : '');
          const tipsList = []
            .concat(step.tips || [])
            .concat(place?.tips && place.tips !== step.tips ? [place.tips] : [])
            .concat(place?.highlights || [])
            .filter(Boolean);

          const isAlert = step.badgeType === 'alert';

          return `
            ${transit ? `<div class="transit-connector"><span>${escapeHtml(transit)}</span></div>` : ''}
            <article class="step-card ${isAlert ? 'step-card--alert' : ''}" id="step-${escapeHtml(step.id)}">
              <div class="step-top-row">
                <span class="step-time">${escapeHtml(step.time)}${step.endTime ? ` – ${escapeHtml(step.endTime)}` : ''}</span>
                ${step.badge ? `<span class="badge ${getBadgeClass(step.badgeType)}">${escapeHtml(step.badge)}</span>` : ''}
              </div>
              <h3 class="step-title">${escapeHtml(step.title)}</h3>
              <p class="step-desc">${escapeHtml(step.description)}</p>
              ${
                place
                  ? `<p class="step-meta-line">${[place.address, place.hours, place.price].filter(Boolean).map(escapeHtml).join(' · ')}</p>`
                  : ''
              }
              ${place ? renderHistoryAccordion(place) : ''}
              ${
                tipsList.length > 0
                  ? `
                  <details class="accordion">
                    <summary>Astuces &amp; repères sur place</summary>
                    <div class="accordion-body">
                      <ul>
                        ${tipsList.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}
                      </ul>
                      ${
                        place?.officialUrl
                          ? `<p><a href="${escapeHtml(place.officialUrl)}" target="_blank" rel="noopener">Site officiel</a></p>`
                          : ''
                      }
                    </div>
                  </details>
                `
                  : ''
              }
              ${place ? renderPlaceActionButtons(place) : ''}
            </article>
          `;
        })
        .join('')}
    </div>

    ${
      dayOptions.length > 0
        ? `
        <div class="quick-options-block">
          <div class="section-head" style="margin-bottom:0;">
            <h2 class="section-title">Choix rapides du jour</h2>
          </div>
          ${dayOptions.map(renderQuickOptionBlock).join('')}
        </div>
      `
        : ''
    }
  `;

  applyStepHighlights();
}

/** Marque l'étape en cours et la suivante dans le programme affiché (sans re-rendu). */
function applyStepHighlights() {
  const { current, next } = getNowAndNext();
  document.querySelectorAll('.step-card.is-now, .step-card.is-next').forEach((el) => {
    el.classList.remove('is-now', 'is-next');
  });
  if (current) document.getElementById(`step-${current.step.id}`)?.classList.add('is-now');
  if (next) document.getElementById(`step-${next.step.id}`)?.classList.add('is-next');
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
      <article class="card">
        <div class="wallet-top">
          <div>
            <h3 class="wallet-title">${escapeHtml(cafe.name)}</h3>
            <p class="wallet-sub">${escapeHtml(cafe.address)}</p>
          </div>
          <span class="badge badge--optional">${escapeHtml(cafe.priceRange || '€€')}</span>
        </div>
        <p class="step-desc">${escapeHtml(cafe.vibe)} · <strong>${escapeHtml(cafe.mustTry)}</strong></p>
        <p class="step-meta-line">${escapeHtml(cafe.bestDay)} · ${escapeHtml(cafe.walkFromHofburg)}</p>
        ${
          cafe.historyNote || cafe.notes || cafe.reservationStatus || cafe.reservationUrl
            ? `
            <details class="accordion">
              <summary>${cafe.historyNote ? 'Infos, histoire &amp; réservation' : 'Infos &amp; réservation'}</summary>
              <div class="accordion-body">
                ${cafe.historyNote ? `<p class="cafe-history-note"><strong>Histoire :</strong> ${escapeHtml(cafe.historyNote)}</p>` : ''}
                ${cafe.reservationStatus ? `<p><strong>Accès :</strong> ${escapeHtml(cafe.reservationStatus)}</p>` : ''}
                ${cafe.notes ? `<p>${escapeHtml(cafe.notes)}</p>` : ''}
                ${
                  cafe.reservationUrl
                    ? `<p><a href="${escapeHtml(cafe.reservationUrl)}" target="_blank" rel="noopener">Site officiel / Réservation</a></p>`
                    : ''
                }
              </div>
            </details>
          `
            : ''
        }
        ${renderPlaceActionButtons(cafe, 'walk')}
      </article>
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
  if (!Array.isArray(metroLines) || !metroLines.length) return '';
  return `
    <div class="metro-list">
      ${metroLines
        .map(
          (m) => `
          <div class="metro-item">
            <span class="metro-badge" style="background:${escapeHtml(m.color || '#8C1D2F')}">${escapeHtml(m.line)}</span>
            <div>
              <strong>${escapeHtml(m.route)}</strong>
              <div>${escapeHtml(m.usage)}</div>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderInfo() {
  const container = document.getElementById('view-info');
  if (!container) return;

  const { airportArrival, cityPass, airportDeparture, alerts, metroLines } = TRANSPORT_GUIDE;
  const { numbers, hotelCard, phrases } = EMERGENCY_INFO;

  container.innerHTML = `
    <h2 id="heading-info" class="visually-hidden">Informations pratiques et urgences</h2>

    <article class="card">
      <div class="wallet-top">
        <div>
          <h3 class="wallet-title">Carte Taxi · Hôtel</h3>
          <p class="wallet-sub">${escapeHtml(hotelCard.name)} · ${escapeHtml(hotelCard.address)}</p>
        </div>
        <span class="badge badge--recommended">Plein écran</span>
      </div>
      <div style="margin-top:12px;">
        <button type="button" class="btn btn--primary" style="width:100%;" id="btn-info-taxi">${ICONS.taxi}<span>Montrer l’adresse au chauffeur</span></button>
      </div>
    </article>

    <article class="card route-pref-card">
      <div>
        <h3 class="wallet-title">Boutons « Itinéraire »</h3>
        <p class="wallet-sub">Appli ouverte pour aller d’un lieu à l’autre</p>
      </div>
      <div class="segmented" role="group" aria-label="Appli d’itinéraire">
        <button type="button" class="segmented-btn ${state.routeApp === 'apple' ? 'is-active' : ''}" data-route-app="apple" aria-pressed="${state.routeApp === 'apple'}">Apple Plans</button>
        <button type="button" class="segmented-btn ${state.routeApp === 'google' ? 'is-active' : ''}" data-route-app="google" aria-pressed="${state.routeApp === 'google'}">Google Maps</button>
      </div>
    </article>

    <div class="section-head">
      <h2 class="section-title">Vols &amp; Transferts aéroport</h2>
    </div>

    <article class="card alert-card">
      <div class="wallet-top">
        <h3 class="alert-title">${ICONS.alert}<span>Mercredi 23 matin · Vol OS 151 à 07h15</span></h3>
        <span class="badge badge--alert">Critique</span>
      </div>
      <p class="step-desc">
        <strong>Bus VAL 1 à 04h45 ou 05h15</strong> devant l’hôtel (Wien Hbf Süd, 25–30 min, 11 €) ou Uber/Bolt vers 05h00.
        <strong>NE PAS prendre le CAT (5h37 trop tard)</strong> ni la S7 (travaux 2026).
      </p>
      <details class="accordion">
        <summary>Détails arrivée sam. 19 &amp; départ mer. 23</summary>
        <div class="accordion-body">
          <p><strong>${escapeHtml(airportArrival?.title || 'Arrivée sam. 19 (OS 156 → 21h30)')} :</strong></p>
          ${renderAirportLeg(airportArrival)}
          <p><strong>${escapeHtml(airportDeparture?.title || 'Départ mer. 23 (OS 151 → 07h15)')} :</strong></p>
          ${renderAirportLeg(airportDeparture)}
          ${alerts ? `<p><strong>Alertes 2026 :</strong></p>${renderAlertsList(alerts)}` : ''}
        </div>
      </details>
    </article>

    <div class="section-head">
      <h2 class="section-title">Transports Vienne 2026</h2>
      <span class="section-kicker">Tarifs 2026</span>
    </div>

    <article class="card">
      <div class="wallet-top">
        <div>
          <h3 class="wallet-title">${escapeHtml(cityPass?.headline || 'Pass 7 jours WienMobil · 25,20 €')}</h3>
          <p class="wallet-sub">Pass 48h et 72h supprimés au 1er janv. 2026</p>
        </div>
        <span class="badge badge--confirmed">Recommandé</span>
      </div>
      <details class="accordion" open>
        <summary>Lignes clés U1 / U4 / Tram D &amp; billets</summary>
        <div class="accordion-body">
          ${renderCityPassDetails(cityPass)}
          ${metroLines ? `<p><strong>Lignes utiles :</strong></p>${renderMetroLines(metroLines)}` : ''}
        </div>
      </details>
    </article>

    <div class="section-head">
      <h2 class="section-title">Les 9 Cafés viennois</h2>
      <span class="section-kicker">Pause dimanche &amp; centre</span>
    </div>

    <article class="card" style="margin-bottom:12px;">
      <h3 class="wallet-title">Repères menus Café Central &amp; Plachutta</h3>
      <p class="step-desc">
        <strong>Café Central</strong> (rouvert 10 déc. 2026, sans résa) : Kaiserschmarrn (~13,90 € à partager), Apfelstrudel (~7,50 €), Melange (~6,20 €), Gulaschsuppe (~8,50–10,50 €).<br>
        <strong>Plachutta</strong> (Mar 22 18h30 confirmé) : Wiener Schnitzel de veau &amp; Tafelspitz.
      </p>
    </article>

    <div class="cafe-filter-row" role="group" aria-label="Filtrer les cafés">
      <button type="button" class="filter-pill ${state.activeCafeFilter === 'all' ? 'is-active' : ''}" data-cafe-filter="all">Les 9 cafés</button>
      <button type="button" class="filter-pill ${state.activeCafeFilter === 'sun-20' ? 'is-active' : ''}" data-cafe-filter="sun-20">Dimanche</button>
      <button type="button" class="filter-pill ${state.activeCafeFilter === 'no-resa' ? 'is-active' : ''}" data-cafe-filter="no-resa">Sans résa</button>
    </div>

    <div class="cafe-card-list" id="cafes-list"></div>

    <div class="section-head">
      <h2 class="section-title">Urgences &amp; Allemand utile</h2>
    </div>

    <article class="card">
      <h3 class="wallet-title">Numéros d’urgence (Autriche)</h3>
      <div class="emergency-grid">
        ${numbers
          .map(
            (n) => `
            <a class="emergency-link" href="tel:${escapeHtml(n.number)}">
              <strong>${escapeHtml(n.number)}</strong>
              <span>${escapeHtml(n.label)}</span>
            </a>
          `
          )
          .join('')}
      </div>
      <details class="accordion">
        <summary>Mots &amp; phrases utiles en allemand</summary>
        <div class="accordion-body">
          <div class="phrases-list">
            ${phrases
              .map(
                (p) => `
                <div class="phrase-row">
                  <span>${escapeHtml(p.fr)}</span>
                  <strong>${escapeHtml(p.de)}</strong>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      </details>
    </article>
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
  const metaParts = isCafe
    ? [place.address, place.priceRange, place.mustTry ? `À goûter : ${place.mustTry}` : '']
    : [place.address, place.hours, place.price];

  const matchingDay = findMatchingDayForPlace(place);

  sheetEl.innerHTML = `
    <div class="sheet-head">
      <div>
        <h3>${escapeHtml(place.name)}</h3>
        <p class="sheet-meta">${metaParts.filter(Boolean).map(escapeHtml).join(' · ')}</p>
      </div>
      <button type="button" class="sheet-close" id="btn-close-sheet" aria-label="Fermer la fiche">${ICONS.close}</button>
    </div>
    ${renderHistoryAccordion(place, { compact: true })}
    <div class="action-row ${matchingDay ? 'action-row--route' : 'action-row--1'}">
      <a class="btn btn--sm btn--route" href="${escapeHtml(routeUrl(place, isCafe ? 'walk' : 'transit'))}" target="_blank" rel="noopener">${ICONS.route}<span>Itinéraire</span></a>
      ${
        matchingDay
          ? `<button type="button" class="btn btn--sm btn--map" data-jump-step-day="${escapeHtml(matchingDay.id)}" data-jump-place="${escapeHtml(place.id)}">Programme</button>`
          : ''
      }
    </div>
  `;
  sheetEl.hidden = false;

  document.getElementById('btn-close-sheet')?.addEventListener('click', () => {
    sheetEl.hidden = true;
    state.selectedPlaceId = null;
  });
}

function focusPlaceOnMap(placeId) {
  const place = getPlaceForId(placeId);
  switchTab('map');
  requestAnimationFrame(() => {
    const controller = ensureMapInitialized();
    if (!controller) return;
    controller.invalidateSize();
    controller.focusPlace(placeId);
    if (controller.currentFilter && controller.currentFilter !== state.activeMapFilter) {
      syncMapFilterPills(controller.currentFilter);
    }
    if (place) showMapPlaceSheet(place);
  });
}

/* ---------------- Tab & Day Switching ---------------- */

function switchTab(tabId) {
  const validTabs = ['overview', 'itinerary', 'map', 'info'];
  if (!validTabs.includes(tabId)) tabId = 'overview';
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

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const isActive = btn.getAttribute('data-tab') === tabId;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (tabId === 'map') {
    requestAnimationFrame(() => {
      const controller = ensureMapInitialized();
      controller?.invalidateSize();
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function selectItineraryDay(dayId) {
  if (!DAYS.some((d) => d.id === dayId)) return;
  state.activeDayId = dayId;
  try {
    localStorage.setItem(STORAGE_KEYS.activeDay, dayId);
  } catch {
    // ignore
  }
  renderItinerary();
}

/* ---------------- Global Event Delegation ---------------- */

function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-tab'));
    });
  });

  document.getElementById('btn-open-taxi')?.addEventListener('click', () => {
    openDialog('dialog-taxi');
  });

  document.querySelectorAll('[data-map-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.getAttribute('data-map-filter');
      syncMapFilterPills(key);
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

    if (target.closest('#btn-info-taxi')) {
      openDialog('dialog-taxi');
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
            document.getElementById(`step-${stepObj.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
      progressEl.textContent = `${done}/${CHECKLIST_ITEMS.length} prêts`;
    }
  });
}

function hydrateTaxiDialog() {
  const contentEl = document.getElementById('taxi-dialog-content');
  if (!contentEl) return;

  const { hotelCard } = EMERGENCY_INFO;
  const hotel = TRIP_META.hotel;
  const hotelPlace = getPlaceForId('hotel') || {
    id: 'hotel',
    name: hotel.name,
    lat: hotel.lat,
    lng: hotel.lng,
  };

  contentEl.innerHTML = `
    <p class="taxi-kicker">Bitte zu dieser Adresse fahren:</p>
    <p class="taxi-hotel-name">${escapeHtml(hotelCard.name || hotel.name)}</p>
    <p class="taxi-hotel-address">${escapeHtml(hotel.address)}<br>${escapeHtml(hotel.postalCode)} ${escapeHtml(hotel.city)}</p>
    <p class="taxi-station-note">${escapeHtml(hotelCard.station || hotel.walkToU1)}</p>
    <div class="taxi-actions">
      <button type="button" class="btn btn--secondary" data-copy="${escapeHtml(hotel.fullAddress)}" data-copy-label="Adresse copiée">
        ${ICONS.copy}<span>Copier</span>
      </button>
      <a class="btn btn--primary" href="${escapeHtml(appleMapsUrl(hotelPlace, 'transit'))}" target="_blank" rel="noopener">Apple Plans</a>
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
  switchTab(state.activeTab);
  startLiveClock();
  registerServiceWorker();
}

init();
