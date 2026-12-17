/**
 * Contrôleur de carte Leaflet pour le guide mobile Vienne 2026.
 * Gère les tuiles OpenStreetMap (clair/sombre chaleureux via filtre CSS),
 * marqueurs divIcon lisibles au centre-ville, sélection au premier plan,
 * cadrage au-dessus de la fiche basse, tracés journaliers, popups GPS et géolocalisation.
 */

const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';

const VIENNA_CENTER = [48.2015, 16.3715];
const VIENNA_DEFAULT_ZOOM = 13;

const FIT_PADDING_TOP_LEFT = [32, 32];
const FIT_PADDING_BOTTOM_RIGHT = [32, 160];
const POPUP_PAN_TOP_LEFT = [24, 24];
const POPUP_PAN_BOTTOM_RIGHT = [24, 168];

const DAY_COLORS = {
  hotel: '#8C1D2F',
  'sun-20': '#8C1D2F',
  'mon-21': '#1F5E4B',
  'tue-22': '#1E4D7B',
  cafes: '#9A5B13',
  default: '#5C5248',
};

const ROUTE_DAYS = ['sun-20', 'mon-21', 'tue-22'];
const VALID_FILTERS = new Set(['all', 'sun-20', 'mon-21', 'tue-22', 'cafes']);

const STYLE_ELEMENT_ID = 'vienna-map-styles';

const CAFE_ICON_SVG =
  '<svg class="vm-pin-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1.5a3 3 0 0 1 0 6H17"/><path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Z"/><line x1="4" y1="21" x2="18" y2="21"/></svg>';

function escapeHtml(value) {
  if (value == null) return '';
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isValidCoord(lat, lng) {
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng)
  );
}

function isHotelPlace(place) {
  if (!place) return false;
  if (place.category === 'hotel') return true;
  const id = String(place.id || '').toLowerCase();
  return id === 'hotel' || id.includes('motel-one') || id.includes('motel_one');
}

function detectInitialDarkTheme() {
  if (typeof document === 'undefined') return false;
  const explicit = document.documentElement?.getAttribute('data-theme');
  if (explicit === 'dark') return true;
  if (explicit === 'light') return false;
  return Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
}

function injectMapStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ELEMENT_ID)) {
    return;
  }

  const style = document.createElement('style');
  style.id = STYLE_ELEMENT_ID;
  style.textContent = `
    .vm-container.leaflet-container {
      background: #EFEAE0;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
    }

    .vm-dark.leaflet-container {
      background: #191614;
    }

    .vm-dark .leaflet-tile-pane {
      filter: invert(94%) hue-rotate(188deg) saturate(46%) sepia(14%) brightness(88%) contrast(92%);
    }

    .vm-container .leaflet-bar {
      border: 1px solid rgba(36, 28, 24, 0.14);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(24, 16, 14, 0.16);
    }

    .vm-container .leaflet-bar a {
      width: 34px;
      height: 34px;
      line-height: 34px;
      background: rgba(255, 251, 244, 0.94);
      color: #2A201B;
      border-bottom-color: rgba(36, 28, 24, 0.12);
    }

    .vm-dark .leaflet-bar {
      border-color: rgba(255, 244, 224, 0.16);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
    }

    .vm-dark .leaflet-bar a {
      background: rgba(34, 29, 26, 0.92);
      color: #F4ECE2;
      border-bottom-color: rgba(255, 244, 224, 0.12);
    }

    .vm-dark .leaflet-control-attribution {
      background: rgba(25, 22, 20, 0.78);
      color: rgba(244, 236, 226, 0.72);
    }

    .vm-dark .leaflet-control-attribution a {
      color: #E2BE6F;
    }

    .vm-div-icon {
      background: transparent;
      border: 0;
    }

    .vm-hit {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      touch-action: manipulation;
    }

    .vm-pin {
      width: 25px;
      height: 25px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
      font-size: 11.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      color: #FFFDF9;
      border: 2px solid #FFFDF9;
      box-shadow: 0 2px 6px rgba(24, 16, 14, 0.34), 0 0 0 1px rgba(24, 16, 14, 0.08);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease;
    }

    .vm-dark .vm-pin {
      border-color: #1C1715;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(255, 244, 224, 0.24);
    }

    .vm-pin--hotel {
      width: 29px;
      height: 29px;
      font-size: 13px;
      background: linear-gradient(135deg, #982135 0%, #631120 100%);
      border: 2px solid #DFBA69;
      color: #FFF8EA;
      box-shadow: 0 3px 10px rgba(105, 18, 33, 0.44), 0 0 0 1px rgba(255, 251, 244, 0.85);
    }

    .vm-dark .vm-pin--hotel {
      border-color: #E5C16E;
      box-shadow: 0 3px 12px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(229, 193, 110, 0.35);
    }

    .vm-pin--cafe {
      background: #9A5B13;
    }

    .vm-pin-svg {
      display: block;
      flex-shrink: 0;
    }

    .vm-hit.is-selected .vm-pin {
      transform: scale(1.2);
      box-shadow: 0 0 0 2.5px #FFFDF9, 0 0 0 5px #D4A94B, 0 4px 14px rgba(24, 16, 14, 0.42);
    }

    .vm-dark .vm-hit.is-selected .vm-pin {
      box-shadow: 0 0 0 2.5px #1C1715, 0 0 0 5px #E5C16E, 0 4px 16px rgba(0, 0, 0, 0.7);
    }

    .vm-hit.is-pulsing::after {
      content: "";
      position: absolute;
      inset: 1px;
      border-radius: 999px;
      border: 2.5px solid #D9B15F;
      animation: vm-pulse-ring 1.15s ease-out infinite;
      pointer-events: none;
    }

    @keyframes vm-pulse-ring {
      0% {
        transform: scale(0.85);
        opacity: 0.95;
      }
      100% {
        transform: scale(1.75);
        opacity: 0;
      }
    }

    .vm-user-hit {
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .vm-user-dot {
      width: 15px;
      height: 15px;
      border-radius: 999px;
      background: #2563EB;
      border: 3px solid #FFFFFF;
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.55);
      position: relative;
      z-index: 2;
    }

    .vm-user-pulse {
      position: absolute;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: rgba(59, 130, 246, 0.35);
      animation: vm-user-pulse 1.8s ease-out infinite;
      z-index: 1;
    }

    @keyframes vm-user-pulse {
      0% {
        transform: scale(0.55);
        opacity: 0.9;
      }
      100% {
        transform: scale(1.65);
        opacity: 0;
      }
    }

    .vm-popup .leaflet-popup-content-wrapper {
      border-radius: 14px;
      padding: 0;
      box-shadow: 0 10px 26px rgba(20, 14, 12, 0.24);
      background: #FFFBF4;
      color: #241C18;
      border: 1px solid rgba(140, 29, 47, 0.12);
    }

    .vm-popup .leaflet-popup-tip {
      background: #FFFBF4;
    }

    .vm-popup .leaflet-popup-content {
      margin: 12px 14px;
      min-width: 195px;
      max-width: 245px;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
    }

    .vm-dark .vm-popup .leaflet-popup-content-wrapper {
      background: #221D1A;
      color: #F6EFE6;
      border: 1px solid rgba(226, 190, 111, 0.22);
    }

    .vm-dark .vm-popup .leaflet-popup-tip {
      background: #221D1A;
    }

    .vm-dark .vm-popup .leaflet-popup-close-button {
      color: rgba(246, 239, 230, 0.72);
    }

    .vm-popup-title {
      margin: 0 0 4px;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.25;
      padding-right: 12px;
    }

    .vm-popup-meta {
      margin: 0 0 10px;
      font-size: 12px;
      line-height: 1.35;
      opacity: 0.82;
    }

    .vm-popup-actions {
      display: flex;
      gap: 7px;
      flex-wrap: wrap;
    }

    .vm-popup-link {
      flex: 1 1 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 34px;
      padding: 6px 10px;
      border-radius: 9px;
      font-size: 12px;
      font-weight: 600;
      text-decoration: none;
      text-align: center;
      white-space: nowrap;
    }

    .vm-popup-link--apple {
      background: #8C1D2F;
      color: #FFFDF9 !important;
    }

    .vm-popup-link--google {
      background: rgba(140, 29, 47, 0.1);
      color: #8C1D2F !important;
      border: 1px solid rgba(140, 29, 47, 0.25);
    }

    .vm-dark .vm-popup-link--google {
      background: rgba(217, 177, 95, 0.16);
      color: #F2D28B !important;
      border-color: rgba(217, 177, 95, 0.34);
    }

    .vm-fallback {
      height: 100%;
      min-height: 260px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 20px;
      box-sizing: border-box;
      border-radius: 16px;
      background: rgba(140, 29, 47, 0.06);
      border: 1px dashed rgba(140, 29, 47, 0.28);
      color: inherit;
      gap: 10px;
    }

    .vm-fallback-title {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
    }

    .vm-fallback-text {
      margin: 0;
      max-width: 320px;
      font-size: 13px;
      line-height: 1.45;
      opacity: 0.85;
    }

    .vm-fallback-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin-top: 4px;
    }

    .vm-fallback-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 40px;
      padding: 8px 14px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      background: #8C1D2F;
      color: #FFFDF9;
    }

    .vm-fallback-btn--secondary {
      background: transparent;
      color: inherit;
      border: 1px solid currentColor;
    }
  `;
  document.head.appendChild(style);
}

export class ViennaMapController {
  /**
   * @param {HTMLElement} containerEl
   * @param {Object} options
   * @param {Object|Array} options.places
   * @param {Array} options.days
   * @param {Array} options.cafes
   * @param {Function} [options.onSelectPlace]
   * @param {Function} [options.appleMapsUrl]
   * @param {Function} [options.googleMapsUrl]
   */
  constructor(
    containerEl,
    { places = {}, days = [], cafes = [], onSelectPlace, appleMapsUrl, googleMapsUrl } = {}
  ) {
    this.containerEl = containerEl;
    this.rawPlaces = places;
    this.days = Array.isArray(days) ? days : [];
    this.cafes = Array.isArray(cafes) ? cafes : [];
    this.onSelectPlace = typeof onSelectPlace === 'function' ? onSelectPlace : null;
    this.appleMapsUrl =
      typeof appleMapsUrl === 'function'
        ? appleMapsUrl
        : (place) =>
            `https://maps.apple.com/?daddr=${place.lat},${place.lng}&q=${encodeURIComponent(
              place.name || 'Vienne'
            )}&dirflg=r`;
    this.googleMapsUrl =
      typeof googleMapsUrl === 'function'
        ? googleMapsUrl
        : (place) =>
            `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=transit`;

    this.map = null;
    this.tileLayer = null;
    this.polylineLayer = null;
    this.markerLayer = null;
    this.userLayer = null;
    this.userMarker = null;
    this.userAccuracyCircle = null;

    this.currentFilter = 'all';
    this.isDark = detectInitialDarkTheme();
    this.activeMarkers = new Map();
    this.dayPolylines = new Map();
    this.placesById = new Map();
    this.cafesById = new Map();
    this.dayStops = new Map();
    this.placePrimaryMeta = new Map();
    this.hotelPlace = null;
    this.selectedPlaceId = null;
    this.selectedMarker = null;
    this.pendingFitBounds = null;
    this.pulseTimer = null;
    this.focusMoveHandler = null;
    this.focusRevealTimer = null;
    this.initialized = false;

    this._indexData();
  }

  _indexData() {
    this.placesById.clear();
    this.cafesById.clear();
    this.dayStops.clear();
    this.placePrimaryMeta.clear();
    this.hotelPlace = null;

    const placeList = Array.isArray(this.rawPlaces)
      ? this.rawPlaces
      : Object.values(this.rawPlaces || {});

    for (const place of placeList) {
      if (!place || !place.id) continue;
      this.placesById.set(place.id, place);
      if (!this.hotelPlace && isHotelPlace(place) && isValidCoord(place.lat, place.lng)) {
        this.hotelPlace = place;
      }
    }

    for (const cafe of this.cafes) {
      if (!cafe || !cafe.id) continue;
      const normalized = {
        ...cafe,
        category: cafe.category || 'cafe',
      };
      this.cafesById.set(cafe.id, normalized);
    }

    for (const day of this.days) {
      if (!day || !day.id) continue;
      const steps = Array.isArray(day.steps) ? day.steps : [];
      const stops = [];
      let stopOrder = 1;

      for (const step of steps) {
        if (!step?.placeId) continue;
        const place = this.placesById.get(step.placeId) || this.cafesById.get(step.placeId);
        if (!place || !isValidCoord(place.lat, place.lng)) continue;

        const isHotel = isHotelPlace(place);
        const orderNum = isHotel ? null : stopOrder++;
        stops.push({ place, step, orderNum, isHotel });

        if (!isHotel && ROUTE_DAYS.includes(day.id) && !this.placePrimaryMeta.has(place.id)) {
          this.placePrimaryMeta.set(place.id, { dayId: day.id, orderNum });
        }
      }

      // Ajoute les éventuels lieux rattachés à ce jour dans PLACES mais absents de steps
      for (const place of this.placesById.values()) {
        if (place.day !== day.id || !isValidCoord(place.lat, place.lng)) continue;
        if (stops.some((entry) => entry.place.id === place.id)) continue;
        const isHotel = isHotelPlace(place);
        const orderNum = isHotel ? null : stopOrder++;
        stops.push({ place, step: null, orderNum, isHotel });
        if (!isHotel && ROUTE_DAYS.includes(day.id) && !this.placePrimaryMeta.has(place.id)) {
          this.placePrimaryMeta.set(place.id, { dayId: day.id, orderNum });
        }
      }

      this.dayStops.set(day.id, stops);
    }
  }

  init() {
    if (!this.containerEl) return this;
    if (this.initialized) {
      this.invalidateSize();
      return this;
    }

    injectMapStyles();

    const L = typeof window !== 'undefined' ? window.L : null;
    if (!L) {
      this._renderUnavailableFallback();
      return this;
    }

    this.containerEl.innerHTML = '';
    this.containerEl.classList.add('vm-container');
    this.containerEl.classList.toggle('vm-dark', this.isDark);

    this.map = L.map(this.containerEl, {
      center: VIENNA_CENTER,
      zoom: VIENNA_DEFAULT_ZOOM,
      zoomControl: false,
      attributionControl: true,
      tapTolerance: 18,
    });

    L.control.zoom({ position: 'topright' }).addTo(this.map);

    this.tileLayer = L.tileLayer(OSM_TILE_URL, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 19,
    }).addTo(this.map);

    this.polylineLayer = L.layerGroup().addTo(this.map);
    this.markerLayer = L.layerGroup().addTo(this.map);
    this.userLayer = L.layerGroup().addTo(this.map);

    this._buildDayPolylines();
    this.initialized = true;
    this.setFilter(this.currentFilter);

    return this;
  }

  _clearPendingFocus() {
    if (this.focusMoveHandler && this.map) {
      this.map.off('moveend', this.focusMoveHandler);
      this.focusMoveHandler = null;
    }
    if (this.focusRevealTimer) {
      clearTimeout(this.focusRevealTimer);
      this.focusRevealTimer = null;
    }
  }

  _clearPulseTimer() {
    if (this.pulseTimer) {
      clearTimeout(this.pulseTimer);
      this.pulseTimer = null;
    }
  }

  _getShiftedCenter(lat, lng, zoom) {
    if (!this.map) return [lat, lng];
    const containerHeight = this.containerEl?.clientHeight || 0;
    if (containerHeight <= 0) return [lat, lng];
    // Décale le centre vers le sud afin de remonter le marqueur au-dessus de la fiche basse (~150px)
    const offsetY = Math.min(78, Math.max(48, Math.round(containerHeight * 0.14)));
    const projected = this.map.project([lat, lng], zoom);
    return this.map.unproject([projected.x, projected.y + offsetY], zoom);
  }

  _setSelectedMarker(placeId, marker) {
    if (this.selectedMarker && this.selectedMarker !== marker) {
      const baseZ = this.selectedMarker._vmBaseZIndex ?? 300;
      this.selectedMarker.setZIndexOffset(baseZ);
      this.selectedMarker.getElement()?.querySelector('.vm-hit')?.classList.remove('is-selected');
    }

    this.selectedPlaceId = marker ? placeId : null;
    this.selectedMarker = marker || null;

    if (marker) {
      marker.setZIndexOffset(1000);
      marker.getElement()?.querySelector('.vm-hit')?.classList.add('is-selected');
    }
  }

  _renderUnavailableFallback() {
    if (!this.containerEl) return;
    const hotel = this.hotelPlace;
    const hotelLinks = hotel
      ? `
        <div class="vm-fallback-links">
          <a class="vm-fallback-btn" href="${escapeHtml(
            this.appleMapsUrl(hotel, 'transit')
          )}" target="_blank" rel="noopener">Hôtel · Apple Plans</a>
          <a class="vm-fallback-btn vm-fallback-btn--secondary" href="${escapeHtml(
            this.googleMapsUrl(hotel, 'transit')
          )}" target="_blank" rel="noopener">Hôtel · Google Maps</a>
        </div>
      `
      : '';

    this.containerEl.innerHTML = `
      <div class="vm-fallback" role="status">
        <p class="vm-fallback-title">Carte interactive indisponible hors ligne</p>
        <p class="vm-fallback-text">
          La bibliothèque cartographique n’a pas encore pu être chargée sans connexion.
          Utilisez les boutons Apple Plans et Google Maps depuis les onglets Programme et Pratique.
        </p>
        ${hotelLinks}
      </div>
    `;
  }

  _buildDayPolylines() {
    const L = window.L;
    if (!L) return;

    this.dayPolylines.clear();
    for (const dayId of ROUTE_DAYS) {
      const stops = this.dayStops.get(dayId) || [];
      const coords = stops
        .filter((entry) => isValidCoord(entry.place.lat, entry.place.lng))
        .map((entry) => [entry.place.lat, entry.place.lng]);

      if (coords.length < 2) continue;

      const polyline = L.polyline(coords, {
        color: DAY_COLORS[dayId] || DAY_COLORS.default,
        weight: 2.75,
        opacity: 0.72,
        dashArray: '5 7',
        lineCap: 'round',
        lineJoin: 'round',
      });
      this.dayPolylines.set(dayId, polyline);
    }
  }

  _createDivIcon({ color, label, isHotel = false, isCafe = false }) {
    const L = window.L;
    const pinClasses = ['vm-pin'];
    if (isHotel) pinClasses.push('vm-pin--hotel');
    if (isCafe) pinClasses.push('vm-pin--cafe');

    const styleAttr = isHotel ? '' : `style="background:${escapeHtml(color)};"`;
    const innerContent = isCafe ? CAFE_ICON_SVG : escapeHtml(label);
    const html = `<div class="vm-hit"><span class="${pinClasses.join(' ')}" ${styleAttr}>${innerContent}</span></div>`;

    return L.divIcon({
      className: 'vm-div-icon',
      html,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -16],
    });
  }

  _buildPopupContent(place) {
    const title = place.name || place.shortName || 'Lieu';
    const metaParts = [];

    if (place.hours) {
      metaParts.push(place.hours);
    } else if (place.vibe) {
      metaParts.push(place.vibe);
    }

    if (place.bookingDetail) {
      metaParts.push(place.bookingDetail);
    } else if (place.bestDay) {
      metaParts.push(place.bestDay);
    } else if (place.address && !metaParts.length) {
      metaParts.push(place.address);
    }

    const metaHtml = metaParts.length
      ? `<p class="vm-popup-meta">${escapeHtml(metaParts.slice(0, 2).join(' · '))}</p>`
      : '';

    const appleHref = escapeHtml(this.appleMapsUrl(place, 'transit'));
    const googleHref = escapeHtml(this.googleMapsUrl(place, 'transit'));

    return `
      <div class="vm-popup-body">
        <p class="vm-popup-title">${escapeHtml(title)}</p>
        ${metaHtml}
        <div class="vm-popup-actions">
          <a class="vm-popup-link vm-popup-link--apple" href="${appleHref}" target="_blank" rel="noopener">Apple Plans</a>
          <a class="vm-popup-link vm-popup-link--google" href="${googleHref}" target="_blank" rel="noopener">Google Maps</a>
        </div>
      </div>
    `;
  }

  _createMarker(place, { color, label, isHotel = false, isCafe = false }) {
    const L = window.L;
    const baseZIndex = isHotel ? 600 : isCafe ? 150 : 300;
    const marker = L.marker([place.lat, place.lng], {
      icon: this._createDivIcon({ color, label, isHotel, isCafe }),
      title: place.name || '',
      alt: place.name || '',
      zIndexOffset: baseZIndex,
    });

    marker._vmBaseZIndex = baseZIndex;

    marker.bindPopup(this._buildPopupContent(place), {
      className: 'vm-popup',
      maxWidth: 260,
      closeButton: true,
      autoPanPaddingTopLeft: POPUP_PAN_TOP_LEFT,
      autoPanPaddingBottomRight: POPUP_PAN_BOTTOM_RIGHT,
    });

    marker.on('click', () => {
      this._setSelectedMarker(place.id, marker);
      if (this.onSelectPlace) {
        this.onSelectPlace(place);
      }
    });

    return marker;
  }

  _addMarkerToLayer(place, styleOptions) {
    if (!place || !isValidCoord(place.lat, place.lng)) return null;
    const marker = this._createMarker(place, styleOptions);
    marker.addTo(this.markerLayer);
    this.activeMarkers.set(place.id, marker);
    return marker;
  }

  setFilter(filterKey) {
    const normalizedFilter = VALID_FILTERS.has(filterKey) ? filterKey : 'all';
    this.currentFilter = normalizedFilter;

    if (!this.map || !this.markerLayer || !this.polylineLayer) return;

    this._clearPendingFocus();
    this._clearPulseTimer();
    this.selectedMarker = null;

    this.markerLayer.clearLayers();
    this.polylineLayer.clearLayers();
    this.activeMarkers.clear();

    const boundsTargetCoords = [];

    // Hôtel toujours présent comme point de repère
    if (this.hotelPlace) {
      this._addMarkerToLayer(this.hotelPlace, {
        color: DAY_COLORS.hotel,
        label: 'H',
        isHotel: true,
      });
      if (normalizedFilter !== 'cafes') {
        boundsTargetCoords.push([this.hotelPlace.lat, this.hotelPlace.lng]);
      }
    }

    if (normalizedFilter === 'cafes') {
      for (const cafe of this.cafesById.values()) {
        if (!isValidCoord(cafe.lat, cafe.lng)) continue;
        this._addMarkerToLayer(cafe, {
          color: DAY_COLORS.cafes,
          label: 'C',
          isCafe: true,
        });
        boundsTargetCoords.push([cafe.lat, cafe.lng]);
      }
      if (!boundsTargetCoords.length && this.hotelPlace) {
        boundsTargetCoords.push([this.hotelPlace.lat, this.hotelPlace.lng]);
      }
    } else if (ROUTE_DAYS.includes(normalizedFilter)) {
      const polyline = this.dayPolylines.get(normalizedFilter);
      if (polyline) {
        polyline.addTo(this.polylineLayer);
      }

      const stops = this.dayStops.get(normalizedFilter) || [];
      for (const { place, orderNum, isHotel } of stops) {
        if (isHotel || this.activeMarkers.has(place.id)) continue;
        this._addMarkerToLayer(place, {
          color: DAY_COLORS[normalizedFilter] || DAY_COLORS.default,
          label: orderNum != null ? String(orderNum) : '•',
        });
        boundsTargetCoords.push([place.lat, place.lng]);
      }
    } else {
      // Filtre 'all' : hôtel + étapes principales Dim/Lun/Mar
      for (const dayId of ROUTE_DAYS) {
        const polyline = this.dayPolylines.get(dayId);
        if (polyline) {
          polyline.addTo(this.polylineLayer);
        }

        const stops = this.dayStops.get(dayId) || [];
        for (const { place, orderNum, isHotel } of stops) {
          if (isHotel || this.activeMarkers.has(place.id)) continue;
          const primary = this.placePrimaryMeta.get(place.id);
          const colorDay = primary?.dayId || dayId;
          const num = primary?.orderNum ?? orderNum;
          this._addMarkerToLayer(place, {
            color: DAY_COLORS[colorDay] || DAY_COLORS.default,
            label: num != null ? String(num) : '•',
          });
          boundsTargetCoords.push([place.lat, place.lng]);
        }
      }
    }

    if (this.selectedPlaceId && this.activeMarkers.has(this.selectedPlaceId)) {
      this._setSelectedMarker(this.selectedPlaceId, this.activeMarkers.get(this.selectedPlaceId));
    }

    this._fitMapToCoords(boundsTargetCoords, 15);
  }

  _fitMapToCoords(coords, maxZoom = 15) {
    const L = window.L;
    if (!this.map || !L) return;

    if (!coords.length) {
      this.map.setView(VIENNA_CENTER, VIENNA_DEFAULT_ZOOM);
      this.pendingFitBounds = null;
      return;
    }

    const hasSize =
      this.containerEl && this.containerEl.clientWidth > 0 && this.containerEl.clientHeight > 0;
    if (!hasSize) {
      this.pendingFitBounds = { coords: [...coords], maxZoom };
      return;
    }

    this.pendingFitBounds = null;
    if (coords.length === 1) {
      const shifted = this._getShiftedCenter(coords[0][0], coords[0][1], maxZoom);
      this.map.setView(shifted, maxZoom);
      return;
    }

    const bounds = L.latLngBounds(coords);
    this.map.fitBounds(bounds, {
      paddingTopLeft: FIT_PADDING_TOP_LEFT,
      paddingBottomRight: FIT_PADDING_BOTTOM_RIGHT,
      maxZoom,
    });
  }

  _pulseMarker(marker) {
    if (!marker) return;
    const el = marker.getElement();
    const hit = el?.querySelector('.vm-hit');
    if (!hit) return;

    this._clearPulseTimer();

    this.containerEl
      ?.querySelectorAll('.vm-hit.is-pulsing')
      .forEach((node) => node.classList.remove('is-pulsing'));

    hit.classList.add('is-pulsing');
    this.pulseTimer = setTimeout(() => {
      hit.classList.remove('is-pulsing');
      this.pulseTimer = null;
    }, 2400);
  }

  focusPlace(placeId) {
    if (!placeId) return;
    if (!this.initialized) {
      this.init();
    }
    if (!this.map || !window.L) return;

    this._clearPendingFocus();

    let marker = this.activeMarkers.get(placeId);
    let place = this.placesById.get(placeId) || this.cafesById.get(placeId);

    if (!marker && place) {
      // Si le lieu appartient aux cafés secondaires hors vue courante, basculer sur 'cafes'
      // Sinon si c'est un lieu d'un autre jour, basculer vers 'all' ou l'ajouter
      if (this.cafesById.has(placeId) && !this.placePrimaryMeta.has(placeId)) {
        this.setFilter('cafes');
        marker = this.activeMarkers.get(placeId);
      } else {
        const primary = this.placePrimaryMeta.get(placeId);
        if (primary && this.currentFilter !== 'all' && this.currentFilter !== primary.dayId) {
          this.setFilter('all');
          marker = this.activeMarkers.get(placeId);
        }
      }

      // Fallback ultime : si le lieu (ex. aéroport, gare, option) n'est pas dans les filtres principaux, on l'ajoute
      if (!marker && isValidCoord(place.lat, place.lng)) {
        const isCafe = place.category === 'cafe' || this.cafesById.has(placeId);
        const isHotel = isHotelPlace(place);
        const primary = this.placePrimaryMeta.get(placeId);
        marker = this._addMarkerToLayer(place, {
          color: isCafe
            ? DAY_COLORS.cafes
            : DAY_COLORS[primary?.dayId || place.day] || DAY_COLORS.default,
          label: isHotel ? 'H' : isCafe ? 'C' : primary?.orderNum ? String(primary.orderNum) : '•',
          isHotel,
          isCafe,
        });
      }
    }

    if (!marker || !place || !isValidCoord(place.lat, place.lng)) return;

    this.invalidateSize();
    this.pendingFitBounds = null;
    this._setSelectedMarker(place.id, marker);

    const targetZoom = 16;
    const shiftedCenter = this._getShiftedCenter(place.lat, place.lng, targetZoom);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      this._clearPendingFocus();
      if (this.activeMarkers.get(place.id) !== marker) return;
      marker.openPopup();
      this._pulseMarker(marker);
    };

    this.focusMoveHandler = reveal;
    this.map.once('moveend', reveal);
    this.map.flyTo(shiftedCenter, targetZoom, { duration: 0.6 });
    this._pulseMarker(marker);

    // Filet de sécurité si la carte était déjà centrée sur le point et n'émet pas moveend
    this.focusRevealTimer = setTimeout(reveal, 680);
  }

  locateUser() {
    return new Promise((resolve, reject) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        reject(new Error('La géolocalisation n’est pas prise en charge par ce navigateur.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          const accuracy = position.coords.accuracy;

          const L = typeof window !== 'undefined' ? window.L : null;
          if (this.initialized && this.map && L && this.userLayer) {
            this._clearPendingFocus();
            this.userLayer.clearLayers();

            this.userAccuracyCircle = L.circle([lat, lng], {
              radius: Math.min(Math.max(accuracy || 25, 15), 600),
              color: '#2563EB',
              fillColor: '#3B82F6',
              fillOpacity: 0.14,
              weight: 1.5,
            }).addTo(this.userLayer);

            const userIcon = L.divIcon({
              className: 'vm-div-icon',
              html: '<div class="vm-user-hit"><span class="vm-user-pulse"></span><span class="vm-user-dot"></span></div>',
              iconSize: [30, 30],
              iconAnchor: [15, 15],
            });

            this.userMarker = L.marker([lat, lng], {
              icon: userIcon,
              title: 'Votre position',
              zIndexOffset: 900,
            })
              .bindPopup('<div class="vm-popup-body"><p class="vm-popup-title">Vous êtes ici</p></div>', {
                className: 'vm-popup',
                autoPanPaddingTopLeft: POPUP_PAN_TOP_LEFT,
                autoPanPaddingBottomRight: POPUP_PAN_BOTTOM_RIGHT,
              })
              .addTo(this.userLayer);

            this.invalidateSize();
            const targetZoom = Math.max(this.map.getZoom() || 14, 15);
            const shiftedCenter = this._getShiftedCenter(lat, lng, targetZoom);
            this.map.flyTo(shiftedCenter, targetZoom, {
              duration: 0.6,
            });
          }

          resolve({ lat, lng });
        },
        (err) => {
          let message = 'Impossible d’obtenir votre position pour le moment.';
          if (err?.code === 1) {
            message =
              'Accès à la position refusé. Autorisez la localisation dans Réglages > Safari.';
          } else if (err?.code === 2) {
            message = 'Position indisponible actuellement. Vérifiez votre signal GPS ou réseau.';
          } else if (err?.code === 3) {
            message = 'Délai dépassé pour la géolocalisation. Réessayez dans un instant.';
          }
          reject(new Error(message));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 30000,
        }
      );
    });
  }

  setTheme(isDark) {
    this.isDark = Boolean(isDark);
    if (this.containerEl) {
      this.containerEl.classList.toggle('vm-dark', this.isDark);
    }
  }

  invalidateSize() {
    this.map?.invalidateSize();
    if (
      this.pendingFitBounds &&
      this.containerEl &&
      this.containerEl.clientWidth > 0 &&
      this.containerEl.clientHeight > 0
    ) {
      const { coords, maxZoom } = this.pendingFitBounds;
      this._fitMapToCoords(coords, maxZoom);
    }
  }

  destroy() {
    this._clearPendingFocus();
    this._clearPulseTimer();
    this.selectedMarker = null;
    this.selectedPlaceId = null;
    this.activeMarkers.clear();
    this.dayPolylines.clear();
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
    this.tileLayer = null;
    this.polylineLayer = null;
    this.markerLayer = null;
    this.userLayer = null;
    this.userMarker = null;
    this.userAccuracyCircle = null;
    this.initialized = false;
  }
}
