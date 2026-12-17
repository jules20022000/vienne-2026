/**
 * Données complètes et vérifiées (décembre 2026) pour le séjour à Vienne
 * de Jules et Théo — du samedi 19 au mercredi 23 décembre 2026.
 */

export const TRIP_META = {
  title: 'Vienne · Noël 2026',
  subtitle: 'Carnet de route d’hiver',
  datesLabel: 'Sam. 19 – Mer. 23 déc. 2026',
  travelers: '2 adultes (Jules & Théo)',
  city: 'Vienne, Autriche',
  currency: 'EUR',
  weatherNote: '0–5 °C · Nuit dès 16h05 · Manteau, bonnet & gants',
  hotel: {
    name: 'Motel One Wien-Hauptbahnhof',
    address: 'Gerhard-Bronner-Straße 11',
    postalCode: '1100',
    city: 'Wien',
    fullAddress: 'Gerhard-Bronner-Straße 11, 1100 Wien, Autriche',
    dates: '19–23 déc. 2026 (4 nuits)',
    price: '519,44 €',
    lat: 48.1837,
    lng: 16.3783,
    walkToU1: '2 min à pied de Wien Hbf / U1',
    walkToVal1: '1–2 min de l’arrêt bus VAL 1 (Wien Hbf Süd)',
    walkToBelvedere: '10–12 min à pied du Belvédère Supérieur',
    phone: '+43 1 6020000'
  },
  flights: {
    pnr: '',
    bookingRef: '',
    airline: 'Austrian Airlines',
    outbound: {
      code: 'OS 156',
      date: 'Sam. 19 déc. 2026',
      from: 'Genève (GVA)',
      fromTerminal: 'Terminal 1',
      to: 'Vienne (VIE)',
      toTerminal: 'Terminal 3',
      depTime: '19h55',
      arrTime: '21h30',
      duration: '~1h35',
      notes: 'Au Terminal 3, suivre ÖBB / Railjet vers Wien Hauptbahnhof (direct 15 min).'
    },
    inbound: {
      code: 'OS 151',
      date: 'Mer. 23 déc. 2026',
      from: 'Vienne (VIE)',
      fromTerminal: 'Terminal 3',
      to: 'Genève (GVA)',
      toTerminal: 'Terminal 1',
      depTime: '07h15',
      arrTime: '08h50',
      duration: '~1h35',
      notes: 'Départ matinal : bus VAL 1 à 04h45 ou 05h15 (ou Uber/Bolt ~05h00) pour arriver vers 05h15–05h45 au T3.'
    }
  }
};

export const RESERVATIONS = [
  {
    id: 'res-belvedere',
    title: 'Belvédère Supérieur (Oberes Belvedere)',
    date: 'Lun. 21 déc. 2026',
    time: '12h15',
    status: 'confirmed',
    statusLabel: 'Confirmé',
    detail: '2 adultes — Billet horodaté (collection permanente, Le Baiser de Klimt)',
    price: '46 € (23 € / pers.)',
    address: 'Prinz-Eugen-Straße 27, 1030 Wien',
    placeId: 'belvedere',
    reference: 'Créneau 12h15 confirmé',
    tips: 'Arriver à 12h05 depuis le marché du Belvédère juste devant. Vestiaire obligatoire pour les sacs volumineux.'
  },
  {
    id: 'res-schonbrunn',
    title: 'Château de Schönbrunn — Palace Ticket',
    date: 'Mar. 22 déc. 2026',
    time: '14h30 – 14h45',
    status: 'confirmed',
    statusLabel: 'Confirmé',
    detail: '2 adultes — Palace Ticket (40 salles impériales, audioguide inclus)',
    price: '84 € TTC (42 € / pers.)',
    address: 'Schönbrunner Schloßstraße 47, 1130 Wien',
    placeId: 'schonbrunn',
    reference: 'Créneau entrée 14h30 – 14h45',
    tips: 'Voir d’abord le parc et la Gloriette de jour à 13h55, entrer à 14h30 (~1h15) puis sortir à 15h45 sur le marché illuminé.'
  },
  {
    id: 'res-plachutta',
    title: 'Plachuttas Gasthaus zur Oper',
    date: 'Mar. 22 déc. 2026',
    time: '18h30 – 20h00',
    status: 'confirmed',
    statusLabel: 'Confirmé',
    detail: 'Table confirmée pour 2 personnes (18h30–20h00)',
    price: 'À la carte (~35–50 € / pers.)',
    address: 'Walfischgasse 5-7, 1010 Wien',
    placeId: 'plachutta',
    reference: 'Table confirmée · 2 pers. (18h30–20h00)',
    tips: 'À 3 min à pied du métro Karlsplatz (U1/U4). À commander : Wiener Schnitzel de veau et Tafelspitz.'
  },
  {
    id: 'res-wienmobil',
    title: 'Pass 7 jours WienMobil (Transports)',
    date: 'Dim. 20 – Mar. 22 déc.',
    time: 'Illimité 7 jours',
    status: 'pending',
    statusLabel: 'À activer (appli)',
    detail: '2 pass numériques sur iPhone (appli WienMobil) — Pass 48h/72h supprimés en 2026',
    price: '25,20 € / pers. (28,90 € papier)',
    address: 'Zone 100 Vienne (métro, tram, bus)',
    placeId: 'wien-hbf',
    reference: 'shop.wienmobil.at',
    tips: 'Activer dès samedi soir pour ne payer que 2,30 € le Railjet depuis l’aéroport (au lieu de 5,50 €).'
  },
  {
    id: 'res-val1',
    title: 'Bus aéroport VAL 1 (retour matinal)',
    date: 'Mer. 23 déc. 2026',
    time: '04h45 ou 05h15',
    status: 'pending',
    statusLabel: 'À acheter (web / chauffeur)',
    detail: 'Ligne VAL 1 Wien Hauptbahnhof Süd → Aéroport T3 (~25–30 min)',
    price: '11 € / pers.',
    address: 'Wien Hauptbahnhof Süd (Gerhard-Bronner-Straße)',
    placeId: 'val1-stop',
    reference: 'viennaairportbus.com',
    tips: 'Arrêt à 1–2 min du Motel One. Achat sur viennaairportbus.com ou directement au chauffeur.'
  },
  {
    id: 'res-cafe-central',
    title: 'Café Central — Pause viennoise',
    date: 'Dim. 20 déc. 2026',
    time: '13h30 – 14h00',
    status: 'optional',
    statusLabel: 'Sans résa (file sur place)',
    detail: 'Rouvert le 10 déc. 2026 après 9 mois de travaux. Créneaux en ligne complets.',
    price: '~20–30 € pour 2 (café + pâtisseries)',
    address: 'Herrengasse 14, 1010 Wien',
    placeId: 'cafe-central',
    reference: 'File sur place ou Plan B',
    tips: 'Si la file dépasse 15–20 min, basculer sur Café Diglas (3 min), Demel, Bräunerhof ou Landtmann.'
  }
];

export const PLACES = {
  hotel: {
    id: 'hotel',
    name: 'Motel One Wien-Hauptbahnhof',
    shortName: 'Motel One Hbf',
    category: 'hotel',
    day: 'hotel',
    order: 0,
    address: 'Gerhard-Bronner-Straße 11, 1100 Wien',
    lat: 48.1837,
    lng: 16.3783,
    hours: 'Réception 24h/24',
    price: '519,44 € (4 nuits confirmées)',
    bookingStatus: 'confirmed',
    bookingDetail: 'Check-in sam. 19 déc. soir · Check-out mer. 23 déc. ~04h40',
    duration: 'Camp de base',
    summary: 'Hôtel design juste derrière Wien Hauptbahnhof : 2 min du métro U1 et du Railjet, 1–2 min du bus VAL 1, 10–12 min à pied du Belvédère.',
    tips: 'Utiliser la carte « Montrer au taxi » dans l’onglet Pratique pour les retours tardifs.',
    highlights: ['2 min gare Wien Hbf & U1', '1–2 min arrêt bus VAL 1', '10–12 min à pied du Belvédère'],
    officialUrl: 'https://www.motel-one.com/en/hotels/vienna/hotel-vienna-hauptbahnhof/',
    transitFromPrev: ''
  },
  'vie-airport': {
    id: 'vie-airport',
    name: 'Aéroport de Vienne-Schwechat (Terminal 3)',
    shortName: 'Aéroport VIE T3',
    category: 'transport',
    day: 'sat-19',
    order: 1,
    address: 'Flughafen Wien, Terminal 3, 1300 Schwechat',
    lat: 48.1202,
    lng: 16.5642,
    hours: '24h/24',
    price: 'Vols OS 156 & OS 151 confirmés',
    bookingStatus: 'confirmed',
    bookingDetail: 'Vols OS 156 & OS 151 confirmés (billets dans Apple Cartes)',
    duration: 'Arrivée 21h30 · Départ 07h15',
    summary: 'Terminal d’Austrian Airlines. À l’arrivée samedi soir, descendre directement vers la gare souterraine ÖBB (panneaux rouges).',
    tips: 'Railjet ÖBB direct vers Wien Hbf en 15 min (2 départs par heure en soirée).',
    highlights: ['Terminal 3 Austrian Airlines', 'Gare Railjet souterraine intégrée', 'Dépôt bus VAL 1 juste devant le T3'],
    officialUrl: 'https://www.viennaairport.com/',
    transitFromPrev: 'Vol OS 156 Genève T1 (19h55) → Vienne T3 (21h30)'
  },
  'wien-hbf': {
    id: 'wien-hbf',
    name: 'Gare Wien Hauptbahnhof (U1 & Railjet)',
    shortName: 'Wien Hbf / U1',
    category: 'transport',
    day: 'sat-19',
    order: 2,
    address: 'Am Hauptbahnhof 1, 1100 Wien',
    lat: 48.1851,
    lng: 16.3764,
    hours: '24h/24 (U1 ~05h00–00h30, continu ven/sam)',
    price: 'Railjet aéroport : 5,50 € (ou 2,30 € avec pass 7j)',
    bookingStatus: 'free',
    bookingDetail: 'Sortie Süd / Gerhard-Bronner-Straße vers Motel One',
    duration: '2 min à pied de l’hôtel',
    summary: 'Gare centrale de Vienne et station U1 (Südtiroler Platz-Hauptbahnhof) reliant Stephansplatz et Karlsplatz en 3 à 5 min.',
    tips: 'Suivre « Ausgang Gerhard-Bronner-Straße / Süd » pour arriver directement devant le Motel One.',
    highlights: ['Direct aéroport en 15 min', 'U1 vers Stephansplatz en 5 min', 'Supermarchés ouverts tard dans la galerie'],
    officialUrl: 'https://www.oebb.at/',
    transitFromPrev: 'Railjet ÖBB direct depuis l’aéroport (15 min)'
  },
  stephansdom: {
    id: 'stephansdom',
    name: 'Cathédrale Saint-Étienne (Stephansdom)',
    shortName: 'Stephansdom',
    category: 'monument',
    day: 'sun-20',
    order: 1,
    address: 'Stephansplatz 3, 1010 Wien',
    lat: 48.2085,
    lng: 16.3731,
    hours: 'Dim. 07h00–22h00 (tour Nord ~09h00–17h30)',
    price: 'Nef gratuite · Tour Nord (ascenseur) ~6–7 €',
    bookingStatus: 'free',
    bookingDetail: 'Sans réservation — respecter les messes du dimanche matin',
    duration: '45 min – 1h',
    summary: 'Emblème gothique de Vienne et son toit de tuiles polychromes. Nef accessible gratuitement, parvis animé et vue sur les toits depuis la tour Nord (ascenseur).',
    tips: 'En cas de ciel dégagé, monter à la tour Nord (cloche Pummerin) pour la vue sur le toit en chevrons.',
    highlights: ['Toit de tuiles vernissées', 'Tour Nord en ascenseur (Pummerin)', 'Parvis Stephansplatz'],
    officialUrl: 'https://www.stephanskirche.at/',
    transitFromPrev: 'U1 direct Hauptbahnhof → Stephansplatz (5 min)'
  },
  'graben-kohlmarkt': {
    id: 'graben-kohlmarkt',
    name: 'Graben & Kohlmarkt',
    shortName: 'Graben & Kohlmarkt',
    category: 'walk',
    day: 'sun-20',
    order: 2,
    address: 'Graben / Kohlmarkt, 1010 Wien',
    lat: 48.2086,
    lng: 16.3694,
    hours: 'Accès libre 24h/24',
    price: 'Gratuit',
    bookingStatus: 'free',
    bookingDetail: 'Artères piétonnes impériales vers la Hofburg',
    duration: '30 min',
    summary: 'Promenade architecturale entre Stephansplatz et la Hofburg : colonne de la Peste (Pestsäule), lustres de Noël suspendus et façades historiques.',
    tips: 'S’arrêter devant la vitrine pâtissière du Café Demel (Kohlmarkt 14) juste avant la coupole Saint-Michel.',
    highlights: ['Colonne de la Peste', 'Lustres de Noël géants', 'Perspective sur la Michaelerkuppel'],
    officialUrl: 'https://www.wien.info/',
    transitFromPrev: '2 min à pied depuis Stephansplatz'
  },
  hofburg: {
    id: 'hofburg',
    name: 'Palais de la Hofburg & Prunksaal',
    shortName: 'Hofburg',
    category: 'museum',
    day: 'sun-20',
    order: 3,
    address: 'Josefsplatz 1 / Michaelerkuppel, 1010 Wien',
    lat: 48.2063,
    lng: 16.3663,
    hours: 'Cours 24h/24 · Prunksaal dim. 09h00–18h00 · Sisi 09h00–17h30',
    price: 'Cours gratuites · Prunksaal 10 € · Musée Sisi 27 €',
    bookingStatus: 'optional',
    bookingDetail: 'Choix rapide : Prunksaal 10 € sans résa ou Musée Sisi 27 € (créneau fixe)',
    duration: '1h – 1h30',
    summary: 'Ancienne résidence d’hiver des Habsbourg. Traverser Michaelerplatz, les cours (In der Burg, Heldenplatz) et visiter la salle d’apparat baroque de la Bibliothèque nationale (Prunksaal) ou le Musée Sisi.',
    tips: 'Entrée du Prunksaal sur Josefsplatz 1 : 35–45 min suffisent et l’effet waouh baroque est garanti.',
    highlights: ['Salle d’apparat Prunksaal (10 €, sans résa)', 'Cours impériales & Heldenplatz', 'École espagnole d’équitation (extérieur)'],
    officialUrl: 'https://www.onb.ac.at/en/museums/state-hall',
    transitFromPrev: '2 min à pied au bout de Kohlmarkt'
  },
  'cafe-central': {
    id: 'cafe-central',
    name: 'Café Central',
    shortName: 'Café Central',
    category: 'cafe',
    day: 'sun-20',
    order: 4,
    address: 'Herrengasse 14, 1010 Wien',
    lat: 48.2104,
    lng: 16.3654,
    hours: 'Dim. 08h00–22h00 (rouvert le 10 déc. 2026)',
    price: 'Melange ~6,20 € · Strudel ~7,50 € · Kaiserschmarrn ~13,90 €',
    bookingStatus: 'optional',
    bookingDetail: 'Rouvert le 10 déc. 2026 (9 mois de travaux) — complet en ligne, file sur place',
    duration: '1h – 1h15',
    summary: 'Le café historique sous les voûtes du Palais Ferstel, tout fraîchement rouvert en décembre 2026. Parfait pour la grande pause pâtisseries avant la nuit.',
    tips: 'Éviter les gros plats chauds ici. Si la file dépasse 15–20 min, filer chez Café Diglas im Schottenstift (3 min).',
    highlights: ['Voûtes néo-Renaissance du Palais Ferstel', 'Kaiserschmarrn (~13,90 €) à partager à deux', 'Apfelstrudel (~7,50 €) & Gulaschsuppe (~8,50–10,50 €)'],
    officialUrl: 'https://cafecentral.wien/en/',
    transitFromPrev: '4 min à pied depuis la Hofburg via Herrengasse'
  },
  rathausplatz: {
    id: 'rathausplatz',
    name: 'Marché de Noël de Rathausplatz',
    shortName: 'Rathausplatz',
    category: 'market',
    day: 'sun-20',
    order: 5,
    address: 'Rathausplatz, 1010 Wien',
    lat: 48.2110,
    lng: 16.3576,
    hours: '10h00–22h00 (illuminations dès 16h00)',
    price: 'Entrée gratuite · Glühwein/Punch ~5–6 € (+ consigne ~5 €)',
    bookingStatus: 'free',
    bookingDetail: 'Accès libre — dîner sur place dans les chalets',
    duration: '2h – 2h30',
    summary: 'Le grand Christkindlmarkt face à l’Hôtel de Ville néogothique illuminé : parc féerique, arbre aux cœurs (Herzerlbaum), grande patinoire et chalets gourmands.',
    tips: 'Prévoir des espèces pour les chalets et la consigne (Pfand) des tasses de Noël.',
    highlights: ['Façade illuminée du Rathaus', 'Patinoire & arbre aux cœurs (Herzerlbaum)', 'Dîner street-food & vin chaud'],
    officialUrl: 'https://www.christkindlmarkt.at/',
    transitFromPrev: '7 min à pied depuis Café Central'
  },
  'belvedere-market': {
    id: 'belvedere-market',
    name: 'Marché de Noël du Belvédère & Jardins',
    shortName: 'Marché Belvédère',
    category: 'market',
    day: 'mon-21',
    order: 1,
    address: 'Prinz-Eugen-Straße 27, 1030 Wien',
    lat: 48.1909,
    lng: 16.3807,
    hours: 'Lun.–Ven. 11h00–21h00',
    price: 'Entrée gratuite',
    bookingStatus: 'free',
    bookingDetail: 'Ouverture à 11h00 en semaine — idéal avant le musée à 12h15',
    duration: '1h',
    summary: 'Village de Noël raffiné face au miroir d’eau du Belvédère Supérieur, bordé par les jardins baroques en terrasses.',
    tips: 'Boire un chocolat chaud ou manger un bretzel au calme dès 11h avant d’entrer au palais à 12h15.',
    highlights: ['Reflet du palais sur le bassin', 'Chalets calmes dès 11h00', 'Jardins baroques gratuits'],
    officialUrl: 'https://www.weihnachtsdorf.at/schloss-belvedere/',
    transitFromPrev: '10–12 min à pied depuis le Motel One'
  },
  belvedere: {
    id: 'belvedere',
    name: 'Belvédère Supérieur (Oberes Belvedere)',
    shortName: 'Belvédère Sup.',
    category: 'museum',
    day: 'mon-21',
    order: 2,
    address: 'Prinz-Eugen-Straße 27, 1030 Wien',
    lat: 48.1915,
    lng: 16.3809,
    hours: 'Lun. 09h00–18h00 (créneau confirmé 12h15)',
    price: '46 € pour 2 (23 € / pers., payé)',
    bookingStatus: 'confirmed',
    bookingDetail: 'Billet horodaté confirmé : Lun. 21 déc. à 12h15 (2 adultes)',
    duration: '1h30 (12h15–13h45)',
    summary: 'Palais baroque abritant la plus grande collection au monde de Gustav Klimt (Le Baiser, Judith) ainsi que des chefs-d’œuvre d’Egon Schiele et Kokoschka.',
    tips: 'Monter au 1er étage pour la salle Klimt et la salle de marbre avec vue sur les jardins et le centre-ville.',
    highlights: ['Le Baiser de Gustav Klimt', 'Œuvres d’Egon Schiele', 'Grand escalier & salle de marbre'],
    officialUrl: 'https://www.belvedere.at/',
    transitFromPrev: 'Sur place, juste derrière le marché'
  },
  naschmarkt: {
    id: 'naschmarkt',
    name: 'Naschmarkt (déjeuner)',
    shortName: 'Naschmarkt',
    category: 'food',
    day: 'mon-21',
    order: 3,
    address: 'Naschmarkt (Wienzeile), 1060 Wien',
    lat: 48.1987,
    lng: 16.3636,
    hours: 'Lun.–Ven. 06h00–21h00',
    price: '12–20 € / pers.',
    bookingStatus: 'free',
    bookingDetail: 'Déjeuner libre vers 14h15 — sans réservation',
    duration: '1h',
    summary: 'Marché gastronomique incontournable : falafels, mezzés orientaux (Neni), spécialités autrichiennes, soupes chaudes et étals d’épices.',
    tips: 'Depuis le Belvédère : tram D (Schloss Belvedere → Schwarzenbergplatz) puis 8 min à pied, ou ~20 min de marche directe.',
    highlights: ['Neni (mezzés chauds) ou Urbanek', 'Comptoirs rapides et variés', 'À 6 min à pied de Karlskirche'],
    officialUrl: 'https://www.wien.info/',
    transitFromPrev: '~20 min à pied ou tram D puis 8 min de marche'
  },
  karlskirche: {
    id: 'karlskirche',
    name: 'Karlskirche & Art Advent (Karlsplatz)',
    shortName: 'Karlskirche',
    category: 'market',
    day: 'mon-21',
    order: 4,
    address: 'Kreuzherrengasse 1 / Karlsplatz, 1040 Wien',
    lat: 48.1983,
    lng: 16.3719,
    hours: 'Église 07h30–19h00 · Art Advent 12h00–20h00 (boissons 21h00)',
    price: 'Marché gratuit · Intérieur église ~9,50 € (optionnel)',
    bookingStatus: 'free',
    bookingDetail: 'Illuminé dès 16h00 — artisanat local & gastronomie 100 % bio',
    duration: '1h',
    summary: 'Chef-d’œuvre baroque à coupole verte reflété dans son bassin, entouré du marché Art Advent : artisans sélectionnés, punch et cuisine 100 % bio.',
    tips: 'Profiter du coucher de soleil vers 16h00 pour voir la façade baroque s’illuminer sur le bassin.',
    highlights: ['Façade baroque reflétée dans l’eau', 'Art Advent : 100 % bio & artisanal', 'Punch chaud à la pomme / vin chaud bio'],
    officialUrl: 'https://divinaart.at/',
    transitFromPrev: '6 min à pied depuis le Naschmarkt'
  },
  spittelberg: {
    id: 'spittelberg',
    name: 'Marché de Noël de Spittelberg',
    shortName: 'Spittelberg',
    category: 'market',
    day: 'mon-21',
    order: 5,
    address: 'Spittelberggasse, 1070 Wien',
    lat: 48.2034,
    lng: 16.3552,
    hours: 'Lun.–Jeu. 14h00–21h30',
    price: 'Entrée gratuite · Dîner street-food ~12–18 €',
    bookingStatus: 'free',
    bookingDetail: 'De nuit dans les ruelles pavées Biedermeier',
    duration: '1h30 – 2h',
    summary: 'Le marché le plus chaleureux et intimiste de Vienne, niché dans les ruelles pavées du quartier Spittelberg juste derrière le MuseumsQuartier.',
    tips: 'Goûter les Käsespätzle, le Langos ou les marrons chauds dans Spittelberggasse.',
    highlights: ['Ruelles pavées Biedermeier illuminées', 'Traversée du MuseumsQuartier (MQ)', 'Meilleure street-food & punch du soir'],
    officialUrl: 'https://www.spittelberg.at/',
    transitFromPrev: '15–18 min à pied via MuseumsQuartier'
  },
  albertina: {
    id: 'albertina',
    name: 'Musée Albertina',
    shortName: 'Albertina',
    category: 'museum',
    day: 'tue-22',
    order: 1,
    address: 'Albertinaplatz 1, 1010 Wien',
    lat: 48.2047,
    lng: 16.3683,
    hours: 'Mar. 10h00–18h00',
    price: '~20,90 € / pers.',
    bookingStatus: 'optional',
    bookingDetail: 'Sans réservation dès l’ouverture à 10h00',
    duration: '1h50 (10h00–11h50)',
    summary: 'Palais des Habsbourg abritant la collection Batliner (Monet à Picasso : Chagall, Matisse, Rothko), les appartements d’apparat et de grandes expos temporaires.',
    tips: 'Monter par l’escalator de la terrasse face à l’Opéra dès 10h00 pour éviter la file.',
    highlights: ['Collection Monet à Picasso', 'Salles d’apparat des Habsbourg', 'Terrasse panoramique face à l’Opéra'],
    officialUrl: 'https://www.albertina.at/',
    transitFromPrev: 'U1 Hauptbahnhof → Karlsplatz (5 min) + 4 min à pied'
  },
  staatsoper: {
    id: 'staatsoper',
    name: 'Opéra d’État de Vienne (Wiener Staatsoper)',
    shortName: 'Staatsoper',
    category: 'monument',
    day: 'tue-22',
    order: 2,
    address: 'Opernring 2, 1010 Wien',
    lat: 48.2031,
    lng: 16.3689,
    hours: 'Extérieur 24h/24 · Visites guidées selon planning',
    price: 'Extérieur gratuit · Visite guidée ~18 € (optionnelle)',
    bookingStatus: 'optional',
    bookingDetail: 'Extérieur / foyer (~15 min) ou visite guidée (~40 min)',
    duration: '20 – 40 min',
    summary: 'L’une des scènes lyriques les plus célèbres au monde, juste en face de l’Albertina : façade néo-Renaissance, loggia et arcades sur le Ring.',
    tips: 'Avec le créneau Schönbrunn à 14h30, privilégier l’extérieur pour garder une marge confortable avant le U4 de 13h30.',
    highlights: ['Façade néo-Renaissance & loggia', 'Juste en face de l’Albertina', 'À 2 min du métro U4 Karlsplatz'],
    officialUrl: 'https://www.wiener-staatsoper.at/',
    transitFromPrev: '1 min à pied en descendant de l’Albertina'
  },
  bitzinger: {
    id: 'bitzinger',
    name: 'Bitzinger Würstelstand',
    shortName: 'Bitzinger',
    category: 'food',
    day: 'tue-22',
    order: 3,
    address: 'Albertinaplatz 1, 1010 Wien',
    lat: 48.2041,
    lng: 16.3686,
    hours: 'Tous les jours 08h00–04h00',
    price: '~6–10 € / pers.',
    bookingStatus: 'free',
    bookingDetail: 'Déjeuner express culte (ou alternative assise Café Mozart)',
    duration: '25 – 35 min',
    summary: 'Le kiosque à saucisses le plus célèbre de Vienne, posé au pied de l’Albertina face à l’Opéra. Rapide, chaud et typiquement viennois.',
    tips: 'Commander une Käsekrainer (saucisse au fromage) ou une Bosna avec pain frais et moutarde douce.',
    highlights: ['Käsekrainer légendaire', 'Service express avant le métro U4', 'Alternative chauffée à 50 m : Café Mozart'],
    officialUrl: 'https://www.bitzinger-wien.at/',
    transitFromPrev: '1 min à pied entre Albertina et Opéra'
  },
  'cafe-mozart': {
    id: 'cafe-mozart',
    name: 'Café Mozart (alternative déjeuner assis)',
    shortName: 'Café Mozart',
    category: 'food',
    day: 'optional',
    order: null,
    address: 'Albertinaplatz 2, 1010 Wien',
    lat: 48.2043,
    lng: 16.3695,
    hours: 'Tous les jours 08h00–22h00',
    price: '~15–25 € / pers.',
    bookingStatus: 'optional',
    bookingDetail: 'Alternative chauffée juste derrière l’Albertina',
    duration: '45 min',
    summary: 'Café-restaurant traditionnel juste à côté de l’Albertina, parfait si le froid donne envie d’un déjeuner assis avant Schönbrunn.',
    tips: 'Prendre un plat simple ou une soupe rapide pour ne pas manquer le départ U4 à 13h30.',
    highlights: ['À 50 m de l’Albertina', 'Soupes & classiques viennois', 'Intérieur calme et chauffé'],
    officialUrl: 'https://www.cafe-mozart.at/',
    transitFromPrev: '1 min à pied depuis Albertinaplatz'
  },
  'schonbrunn-park': {
    id: 'schonbrunn-park',
    name: 'Parc de Schönbrunn & vue Gloriette',
    shortName: 'Parc & Gloriette',
    category: 'walk',
    day: 'tue-22',
    order: 4,
    address: 'Schloßpark Schönbrunn, 1130 Wien',
    lat: 48.1816,
    lng: 16.3111,
    hours: 'Parc ouvert dès 06h30 (lumière optimale avant 14h30)',
    price: 'Accès parc gratuit',
    bookingStatus: 'free',
    bookingDetail: 'À faire à 13h55 AVANT le château (il fera nuit à 15h45)',
    duration: '30 min (13h55–14h25)',
    summary: 'Grand parterre à la française, fontaine de Neptune et perspective impériale sur la Gloriette. Indispensable de jour avant le coucher du soleil.',
    tips: 'Rester sur le grand parterre et devant la fontaine de Neptune pour revenir sans courir à l’entrée à 14h25.',
    highlights: ['Vue dégagée sur la Gloriette', 'Fontaine de Neptune', 'Lumière d’hiver avant 14h30'],
    officialUrl: 'https://www.schoenbrunn.at/',
    transitFromPrev: 'U4 Karlsplatz → Schönbrunn (~10 min) + 10 min à pied'
  },
  schonbrunn: {
    id: 'schonbrunn',
    name: 'Château de Schönbrunn (Palace Ticket)',
    shortName: 'Schönbrunn',
    category: 'museum',
    day: 'tue-22',
    order: 5,
    address: 'Schönbrunner Schloßstraße 47, 1130 Wien',
    lat: 48.1844,
    lng: 16.3119,
    hours: 'Créneau confirmé 14h30 – 14h45',
    price: '84 € TTC pour 2 (42 € / pers., payé)',
    bookingStatus: 'confirmed',
    bookingDetail: 'Palace Ticket confirmé (2 adultes) — entrée 14h30–14h45',
    duration: '1h15 (14h30–15h45)',
    summary: 'Résidence d’été des Habsbourg : parcours complet des 40 salles d’apparat (François-Joseph, Sisi, Grande Galerie, salon des Millions) avec audioguide français.',
    tips: 'Avoir les billets QR prêts sur iPhone à l’entrée principale entre 14h30 et 14h45.',
    highlights: ['40 salles impériales (Palace Ticket)', 'Grande Galerie des réceptions', 'Audioguide français inclus'],
    officialUrl: 'https://www.schoenbrunn.at/',
    transitFromPrev: '3 min à pied en redescendant du grand parterre'
  },
  'schonbrunn-market': {
    id: 'schonbrunn-market',
    name: 'Marché de Noël de Schönbrunn',
    shortName: 'Marché Schönbrunn',
    category: 'market',
    day: 'tue-22',
    order: 6,
    address: 'Ehrenhof, Schloß Schönbrunn, 1130 Wien',
    lat: 48.1856,
    lng: 16.3122,
    hours: '10h00–21h00',
    price: 'Entrée gratuite',
    bookingStatus: 'free',
    bookingDetail: 'Illuminé dès 16h00 juste à la sortie du château',
    duration: '1h30 – 1h45 (15h45–17h30)',
    summary: 'Cour d’honneur impériale illuminée devant le château jaune Marie-Thérèse : sapin monumental, concerts de Noël, artisanat raffiné et tasses collector.',
    tips: 'Rejoindre la station U4 Schönbrunn vers 17h45 pour arriver serein chez Plachutta à 18h30.',
    highlights: ['Cour d’honneur illuminée à la nuit tombée', 'Grand sapin impérial', 'Tasses collector Schönbrunn'],
    officialUrl: 'https://www.weihnachtsmarkt-schoenbrunn.at/',
    transitFromPrev: 'Directement dans la cour à la sortie du château'
  },
  plachutta: {
    id: 'plachutta',
    name: 'Plachuttas Gasthaus zur Oper',
    shortName: 'Plachutta Oper',
    category: 'restaurant',
    day: 'tue-22',
    order: 7,
    address: 'Walfischgasse 5-7, 1010 Wien',
    lat: 48.2036,
    lng: 16.3712,
    hours: 'Lun.–Dim. 11h00–23h00 (résa 18h30–20h00)',
    price: '~35–50 € / pers.',
    bookingStatus: 'confirmed',
    bookingDetail: 'Table confirmée pour 2 (18h30–20h00)',
    duration: '1h30 (18h30–20h00)',
    summary: 'Grande maison viennoise juste derrière l’Opéra : le dîner final idéal pour savourer la Wiener Schnitzel de veau dorée et le Tafelspitz traditionnel.',
    tips: 'Partager ou comparer une Schnitzel de veau et un Tafelspitz (servi avec bouillon, os à moelle et sauce ciboulette/raifort).',
    highlights: ['Wiener Schnitzel de veau', 'Tafelspitz dans son caquelon', 'À 3 min du métro Karlsplatz (U1)'],
    officialUrl: 'https://www.plachutta-oper.at/',
    transitFromPrev: 'U4 Schönbrunn → Karlsplatz (~10 min) + 3 min à pied'
  },
  'val1-stop': {
    id: 'val1-stop',
    name: 'Arrêt bus aéroport VAL 1 (Wien Hbf Süd)',
    shortName: 'Arrêt Bus VAL 1',
    category: 'transport',
    day: 'wed-23',
    order: 1,
    address: 'Gerhard-Bronner-Straße / Wien Hauptbahnhof Süd, 1100 Wien',
    lat: 48.1845,
    lng: 16.3769,
    hours: 'Départs VAL 1 : 04h45, 05h15 (puis toutes les 30 min)',
    price: '11 € / pers. (en ligne ou au chauffeur)',
    bookingStatus: 'pending',
    bookingDetail: 'Départ conseillé mer. 23 à 04h45 ou 05h15 (~25–30 min vers T3)',
    duration: '25–30 min vers VIE T3',
    summary: 'Option la plus fiable et directe pour le vol OS 151 de 07h15 : arrêt à 1–2 min du Motel One, dépose juste devant le Terminal 3.',
    tips: 'Alternative porte-à-porte : Uber ou Bolt vers 05h00 (~35–45 €).',
    highlights: ['À 1–2 min à pied du Motel One', 'Direct Terminal 3 en ~25–30 min', 'Billets viennaairportbus.com ou chauffeur'],
    officialUrl: 'https://www.viennaairportbus.com/',
    transitFromPrev: '1–2 min à pied depuis la porte du Motel One'
  }
};

export const DAYS = [
  {
    id: 'sat-19',
    label: 'Samedi 19 déc.',
    shortLabel: 'Sam 19',
    dateLabel: '19 déc.',
    title: 'Arrivée à Vienne & installation',
    themeColor: '#6B4C3B',
    summary: 'Vol OS 156 Genève → Vienne (19h55 → 21h30), Railjet ÖBB direct vers Wien Hauptbahnhof (15 min) et check-in au Motel One à 2 min à pied.',
    transitSummary: 'Vol OS 156 · Railjet ÖBB (15 min) · 2 min à pied',
    steps: [
      {
        id: 'sat-flight',
        placeId: 'vie-airport',
        time: '19h55',
        endTime: '21h30',
        title: 'Vol Austrian OS 156 · Genève → Vienne',
        badge: 'Confirmé · OS 156',
        badgeType: 'confirmed',
        transitNote: 'Genève Terminal 1 → Vienne Terminal 3 (~1h35)',
        description: 'Décollage à 19h55 de Genève T1, atterrissage à Vienne Terminal 3 à 21h30. Suivre directement les panneaux « ÖBB / Trains » vers la gare souterraine.',
        tips: 'Activer le Pass 7 jours WienMobil dès l’arrivée si vous voulez profiter du Railjet à 2,30 € au lieu de 5,50 €.',
        options: null
      },
      {
        id: 'sat-railjet',
        placeId: 'wien-hbf',
        time: '21h50',
        endTime: '22h10',
        title: 'Railjet ÖBB direct → Wien Hauptbahnhof',
        badge: 'Direct 15 min',
        badgeType: 'transit',
        transitNote: 'Gare VIE T3 → Wien Hbf (5,50 € ou 2,30 € avec pass 7j)',
        description: 'Train direct sans arrêt jusqu’à Wien Hauptbahnhof en 15 min. À l’arrivée, suivre « Ausgang Süd / Gerhard-Bronner-Straße ».',
        tips: 'Billets aux bornes rouges ÖBB ou sur l’appli ÖBB. Ne pas prendre le CAT (va à Wien Mitte, loin de l’hôtel).',
        options: null
      },
      {
        id: 'sat-checkin',
        placeId: 'hotel',
        time: '22h15',
        endTime: null,
        title: 'Check-in Motel One Wien-Hauptbahnhof',
        badge: 'Confirmé',
        badgeType: 'confirmed',
        transitNote: '2 min à pied depuis la sortie Süd de Wien Hbf',
        description: 'Installation pour 4 nuits au Motel One (Gerhard-Bronner-Straße 11). Bonne nuit pour démarrer le dimanche matin dès 9h15.',
        tips: 'Supermarchés/boulangeries dans la galerie de Wien Hbf en cas de besoin d’eau ou d’un encas tardif.',
        options: null
      }
    ]
  },
  {
    id: 'sun-20',
    label: 'Dimanche 20 déc.',
    shortLabel: 'Dim 20',
    dateLabel: '20 déc.',
    title: 'Cœur historique, Hofburg, Café & Rathausplatz',
    themeColor: '#8C1D2F',
    summary: 'Stephansdom, Graben & Kohlmarkt, Hofburg (Prunksaal ou Musée Sisi), pause café viennois au Café Central (ou plan B) et dîner sous les lumières de Rathausplatz.',
    transitSummary: 'U1 (5 min) puis tout le centre à pied',
    steps: [
      {
        id: 'sun-stephansdom',
        placeId: 'stephansdom',
        time: '09h30',
        endTime: '10h45',
        title: 'Cathédrale Saint-Étienne (Stephansdom)',
        badge: 'Nef gratuite',
        badgeType: 'free',
        transitNote: 'U1 direct Hauptbahnhof → Stephansplatz (5 min)',
        description: 'Découverte du parvis et de la cathédrale gothique : nef gratuite et montée optionnelle à la tour Nord en ascenseur (~6–7 €).',
        tips: 'Des messes ont lieu le dimanche matin dans la nef centrale : circuler discrètement dans le déambulatoire.',
        options: null
      },
      {
        id: 'sun-graben',
        placeId: 'graben-kohlmarkt',
        time: '11h00',
        endTime: '11h30',
        title: 'Graben & Kohlmarkt jusqu’à la Hofburg',
        badge: 'Balade libre',
        badgeType: 'free',
        transitNote: '2 min à pied depuis Stephansplatz',
        description: 'Les deux plus belles rues piétonnes de Vienne : colonne de la Peste, façades impériales, vitrines de Noël et coupole Saint-Michel en perspective.',
        tips: 'Coup d’œil obligatoire au Café Demel (Kohlmarkt 14) sur la droite en descendant vers la Hofburg.',
        options: null
      },
      {
        id: 'sun-hofburg',
        placeId: 'hofburg',
        time: '11h30',
        endTime: '13h15',
        title: 'Hofburg : cours impériales & choix visite',
        badge: 'Choix rapide',
        badgeType: 'option',
        transitNote: '2 min à pied au bout de Kohlmarkt',
        description: 'Traversée des cours impériales (In der Burg, Heldenplatz, Josefsplatz) + choix sur place : Prunksaal (10 €, ouvert dim. 9h–18h sans résa) ou Musée Sisi (27 €, créneau fixe).',
        tips: 'Le Prunksaal offre le meilleur rapport beauté / prix / liberté le dimanche sans contrainte d’horaire.',
        options: 'hofburg-choice'
      },
      {
        id: 'sun-cafe',
        placeId: 'cafe-central',
        time: '13h30',
        endTime: '14h45',
        title: 'Pause café viennois : Café Central (ou plan B)',
        badge: 'Rouvert 10 déc. 2026',
        badgeType: 'recommended',
        transitNote: '4 min à pied depuis la Hofburg par Herrengasse',
        description: 'Rouvert le 10 déc. 2026 après 9 mois de travaux ! Complet en ligne : accueil sans réservation (file sur place) ou bascule immédiate vers un plan B à 3 min.',
        tips: 'Conseils menu : Kaiserschmarrn (~13,90 €) à partager, Wiener Apfelstrudel (~7,50 €), Wiener Melange (~6,20 €), Gulaschsuppe (~8,50–10,50 €).',
        options: 'sunday-cafe-choice'
      },
      {
        id: 'sun-rathausplatz',
        placeId: 'rathausplatz',
        time: '16h00',
        endTime: '19h00',
        title: 'Marché de Noël de Rathausplatz (illuminé)',
        badge: '10h–22h · Dîner sur place',
        badgeType: 'free',
        transitNote: '7 min à pied depuis Café Central (2 min depuis Landtmann)',
        description: 'Arrivée à la tombée du jour : illuminations du Rathaus, parc féerique, patinoire, vin chaud et dîner libre aux chalets.',
        tips: 'Retour hôtel simple en métro U2/U1 (via Karlsplatz → Hauptbahnhof) ou tram 1 / D.',
        options: null
      }
    ]
  },
  {
    id: 'mon-21',
    label: 'Lundi 21 déc.',
    shortLabel: 'Lun 21',
    dateLabel: '21 déc.',
    title: 'Belvédère, Klimt, Naschmarkt & Spittelberg',
    themeColor: '#1F5E4B',
    summary: 'Départ à pied vers le Belvédère (marché à 11h + musée confirmé 12h15), déjeuner au Naschmarkt, Karlskirche & Art Advent puis Spittelberg de nuit.',
    transitSummary: '10 min à pied · Tram D / marche · U2 + U1 retour',
    steps: [
      {
        id: 'mon-belvedere-market',
        placeId: 'belvedere-market',
        time: '10h45',
        endTime: '12h05',
        title: 'Départ à pied → Marché du Belvédère & jardins',
        badge: 'Ouverture 11h00',
        badgeType: 'free',
        transitNote: '10 min à pied depuis le Motel One (via Prinz-Eugen-Straße)',
        description: 'Départ de l’hôtel à 10h45 pour l’ouverture du marché de Noël du Belvédère à 11h00 (11h–21h en semaine) et tour dans les jardins baroques.',
        tips: 'Se présenter devant l’entrée du Belvédère Supérieur vers 12h05 pour le créneau de 12h15.',
        options: null
      },
      {
        id: 'mon-belvedere',
        placeId: 'belvedere',
        time: '12h15',
        endTime: '13h45',
        title: 'Belvédère Supérieur — Le Baiser de Klimt',
        badge: 'Confirmé · 46 €',
        badgeType: 'confirmed',
        transitNote: 'Sur place, entrée principale du palais',
        description: 'Visite confirmée (2 adultes, 23 €/pers.) : Le Baiser et Judith de Klimt, galerie Schiele et grandes salles baroques.',
        tips: 'Environ 1h30 de visite avant de filer déjeuner vers le Naschmarkt.',
        options: null
      },
      {
        id: 'mon-naschmarkt',
        placeId: 'naschmarkt',
        time: '14h15',
        endTime: '15h15',
        title: 'Déjeuner au Naschmarkt',
        badge: 'Libre · Street-food / restos',
        badgeType: 'free',
        transitNote: '~20 min à pied ou tram D depuis Schloss Belvedere',
        description: 'Pause déjeuner au grand marché gourmand : mezzés, falafels, soupes chaudes et spécialités autrichiennes.',
        tips: 'S’il fait très froid, viser les tables chauffées de Neni ou Tewa directement dans l’allée du marché.',
        options: null
      },
      {
        id: 'mon-karlskirche',
        placeId: 'karlskirche',
        time: '15h30',
        endTime: '16h30',
        title: 'Karlskirche & Marché bio Art Advent',
        badge: 'Illuminé dès 16h',
        badgeType: 'recommended',
        transitNote: '6 min à pied depuis le Naschmarkt',
        description: 'Église baroque Karlskirche (7h30–19h) et marché artisanal 100 % bio Art Advent sur Karlsplatz (artisanat 12h–20h, boissons 21h).',
        tips: 'Rester jusqu’aux illuminations de 16h00 pour les reflets dans le bassin devant l’église.',
        options: null
      },
      {
        id: 'mon-spittelberg',
        placeId: 'spittelberg',
        time: '17h00',
        endTime: '20h30',
        title: 'Marché de Noël de Spittelberg (de nuit)',
        badge: '14h–21h30',
        badgeType: 'recommended',
        transitNote: '15–18 min à pied via MuseumsQuartier',
        description: 'Traversée des cours illuminées du MuseumsQuartier puis immersion dans les ruelles pavées de Spittelberg : artisanat, punch maison et dîner street-food.',
        tips: 'Retour hôtel en métro U2 (Volkstheater → Karlsplatz) puis U1 (→ Hauptbahnhof).',
        options: null
      }
    ]
  },
  {
    id: 'tue-22',
    label: 'Mardi 22 déc.',
    shortLabel: 'Mar 22',
    dateLabel: '22 déc.',
    title: 'Albertina, Schönbrunn (14h30) & Plachutta',
    themeColor: '#1E4D7B',
    summary: 'Journée inversée autour de Schönbrunn (14h30) : Albertina dès 10h, Opéra + déjeuner centre, parc de jour, château à 14h30, marché illuminé et dîner confirmé chez Plachutta.',
    transitSummary: 'U1 (5 min) → U4 Schönbrunn (10 min) → U4 + U1 retour',
    steps: [
      {
        id: 'tue-albertina',
        placeId: 'albertina',
        time: '10h00',
        endTime: '11h50',
        title: 'Musée Albertina dès l’ouverture',
        badge: 'Sans résa · ~20,90 €',
        badgeType: 'recommended',
        transitNote: 'U1 direct Hauptbahnhof → Karlsplatz (5 min) + 4 min à pied',
        description: 'Visite dès 10h00 (ouvert 10h–18h) des appartements d’apparat et de la collection Monet à Picasso sans file d’attente.',
        tips: 'Billets aux caisses dès l’ouverture ou sur mobile le matin même.',
        options: null
      },
      {
        id: 'tue-opera-lunch',
        placeId: 'staatsoper',
        time: '12h00',
        endTime: '12h30',
        title: 'Wiener Staatsoper (Opéra d’État)',
        badge: 'Choix rapide',
        badgeType: 'option',
        transitNote: '1 min à pied juste en face de l’Albertina',
        description: 'Découverte de la façade néo-Renaissance et des arcades de l’Opéra, ou visite guidée (~18 €) uniquement si un créneau court correspond.',
        tips: 'Objectif clé : être dans le métro U4 à Karlsplatz à 13h30 pour voir le parc de Schönbrunn de jour.',
        options: 'tue-opera-choice'
      },
      {
        id: 'tue-bitzinger',
        placeId: 'bitzinger',
        time: '12h30',
        endTime: '13h20',
        title: 'Déjeuner rapide centre : Bitzinger ou Café Mozart',
        badge: 'Choix rapide',
        badgeType: 'option',
        transitNote: '1 min à pied sur Albertinaplatz',
        description: 'Déjeuner efficace juste devant l’Albertina : Käsekrainer chaude chez Bitzinger Würstelstand ou alternative assise au chaud au Café Mozart.',
        tips: 'Station U4 Karlsplatz à 2 min à pied : départ à 13h30 direction Hütteldorf.',
        options: 'tue-lunch-choice'
      },
      {
        id: 'tue-schonbrunn-park',
        placeId: 'schonbrunn-park',
        time: '13h55',
        endTime: '14h25',
        title: 'Parc de Schönbrunn & vue Gloriette de jour',
        badge: 'Accès libre',
        badgeType: 'free',
        transitNote: 'Métro U4 Karlsplatz → Schönbrunn (~10 min) + 10 min à pied',
        description: 'Balade sur le grand parterre et devant la fontaine de Neptune pour profiter de la vue sur la Gloriette avant la tombée de la nuit.',
        tips: 'Revenir vers la cour d’entrée à 14h20 pour le créneau strict de 14h30.',
        options: null
      },
      {
        id: 'tue-schonbrunn',
        placeId: 'schonbrunn',
        time: '14h30',
        endTime: '15h45',
        title: 'Château de Schönbrunn (Palace Ticket)',
        badge: 'Confirmé · 84 € TTC',
        badgeType: 'confirmed',
        transitNote: 'Créneau entrée 14h30 – 14h45 (~1h15 de visite)',
        description: 'Visite impériale des 40 salles (Palace Ticket confirmé, 2 adultes, 42 €/pers.) avec audioguide français inclus.',
        tips: 'Sortie prévue vers 15h45, juste au moment où les illuminations s’allument dehors.',
        options: null
      },
      {
        id: 'tue-schonbrunn-market',
        placeId: 'schonbrunn-market',
        time: '15h45',
        endTime: '17h30',
        title: 'Marché de Noël de Schönbrunn illuminé',
        badge: '10h–21h · Nuit dès 16h',
        badgeType: 'recommended',
        transitNote: 'Directement dans la cour d’honneur à la sortie',
        description: 'Marché impérial illuminé devant le château : grand sapin, chorales, vin chaud et artisanat autrichien.',
        tips: 'Reprendre le métro U4 (Schönbrunn → Karlsplatz) à 17h45 pour arriver tranquille au restaurant.',
        options: null
      },
      {
        id: 'tue-plachutta',
        placeId: 'plachutta',
        time: '18h30',
        endTime: '20h00',
        title: 'Dîner chez Plachuttas Gasthaus zur Oper',
        badge: 'Confirmé · 18h30–20h00',
        badgeType: 'confirmed',
        transitNote: 'U4 Schönbrunn → Karlsplatz (~10 min) + 3 min à pied',
        description: 'Dernier dîner viennois confirmé (18h30–20h00, 2 pers.) : Wiener Schnitzel de veau et Tafelspitz.',
        tips: 'À 20h05, U1 Karlsplatz → Hauptbahnhof (3 min) : retour à l’hôtel ~20h20 avant le réveil à 4h15.',
        options: null
      }
    ]
  },
  {
    id: 'wed-23',
    label: 'Mercredi 23 déc.',
    shortLabel: 'Mer 23',
    dateLabel: '23 déc.',
    title: 'Départ matinal & vol retour Genève',
    themeColor: '#9E2A2B',
    summary: 'Réveil ~4h15, bus VAL 1 à 4h45 ou 5h15 devant l’hôtel (ou Uber/Bolt ~5h00) vers le Terminal 3, puis vol OS 151 à 07h15.',
    transitSummary: '1–2 min à pied · Bus VAL 1 (25–30 min, 11 €) · Vol OS 151',
    steps: [
      {
        id: 'wed-wakeup',
        placeId: 'hotel',
        time: '04h15',
        endTime: '04h40',
        title: 'Réveil & check-out express Motel One',
        badge: 'Réveil tôt',
        badgeType: 'alert',
        transitNote: 'Préparer les valises mardi soir (retour ~20h20)',
        description: 'Remise rapide des clés à la réception 24h/24 et sortie côté Gerhard-Bronner-Straße vers l’arrêt Wien Hauptbahnhof Süd.',
        tips: 'Check ultime avant de fermer la porte : passeports/CNI, chargeurs iPhone, liquides/souvenirs en soute.',
        options: null
      },
      {
        id: 'wed-val1',
        placeId: 'val1-stop',
        time: '04h45',
        endTime: '05h45',
        title: 'Bus VAL 1 (04h45 ou 05h15) ou Uber/Bolt (~05h00)',
        badge: 'Alerte : pas de CAT / S7',
        badgeType: 'alert',
        transitNote: 'Arrêt à 1–2 min de l’hôtel → Terminal 3 en 25–30 min (11 €)',
        description: 'Bus direct VAL 1 depuis Wien Hauptbahnhof Süd jusqu’au Terminal 3 (11 €, viennaairportbus.com ou au chauffeur). Uber/Bolt (~35–45 €) possible à 05h00.',
        tips: 'ALERTE 2026 : NE PAS prendre le CAT (1er train 5h37 trop tard). Travaux S7 2026 (limité à Wien St. Marx). 1er Railjet à 5h42 (arrivée 5h57) jouable UNIQUEMENT sans bagage en soute.',
        options: null
      },
      {
        id: 'wed-flight',
        placeId: 'vie-airport',
        time: '07h15',
        endTime: '08h50',
        title: 'Vol Austrian OS 151 · Vienne → Genève',
        badge: 'Confirmé · OS 151',
        badgeType: 'confirmed',
        transitNote: 'Vienne Terminal 3 (07h15) → Genève Terminal 1 (08h50, ~1h35)',
        description: 'Dépose bagage éventuelle, passage sécurité au Terminal 3 et vol retour direct vers Genève.',
        tips: 'Atterrissage prévu à Genève Terminal 1 à 08h50.',
        options: null
      }
    ]
  }
];

export const CAFES = [
  {
    id: 'cafe-central',
    name: 'Café Central',
    address: 'Herrengasse 14, 1010 Wien',
    lat: 48.2104,
    lng: 16.3654,
    vibe: 'Mythique & grandiose sous les voûtes du Palais Ferstel',
    priceRange: '€€€ · ~12–18 €',
    mustTry: 'Kaiserschmarrn (~13,90 € à partager), Wiener Apfelstrudel (~7,50 €), Wiener Melange (~6,20 €), Gulaschsuppe (~8,50–10,50 €)',
    reservationStatus: 'Rouvert 10 déc. 2026 · Complet en ligne (file sans résa)',
    reservationUrl: 'https://cafecentral.wien/en/',
    bestDay: 'Dimanche 20 déc. (13h30–14h00)',
    walkFromHofburg: '4 min à pied depuis la Hofburg',
    notes: 'Rouvert le 10 déc. 2026 après 9 mois de travaux. Éviter les gros plats chauds. Si la file dépasse 15–20 min, basculer sur un plan B.'
  },
  {
    id: 'cafe-landtmann',
    name: 'Café Landtmann',
    address: 'Universitätsring 4, 1010 Wien',
    lat: 48.2116,
    lng: 16.3615,
    vibe: 'Grand café élégant face au Burgtheater, service en nœud papillon',
    priceRange: '€€€ · ~13–18 €',
    mustTry: 'Landtmann’s Guglhupf, Apfelstrudel tiède, Einspänner (Melange ~6,50 €)',
    reservationStatus: 'Réservation conseillée le dimanche',
    reservationUrl: 'https://www.landtmann.at/en/',
    bestDay: 'Dimanche 20 déc. (à 2 min de Rathausplatz)',
    walkFromHofburg: '6 min à pied depuis la Hofburg',
    notes: 'Excellent plan B chic juste avant d’entrer au marché de Noël de Rathausplatz.'
  },
  {
    id: 'cafe-gerstner',
    name: 'Café Gerstner – Palais Todesco',
    address: 'Kärntner Straße 51, 1010 Wien',
    lat: 48.2031,
    lng: 16.3700,
    vibe: 'Salon impérial au 1er étage face à l’Opéra (lustres & fresques)',
    priceRange: '€€€ · ~13–17 €',
    mustTry: 'Gâteau Sisi, Sachertorte maison, chocolat chaud viennois',
    reservationStatus: 'Réservation possible en ligne',
    reservationUrl: 'https://www.gerstner-konditorei.at/en/',
    bestDay: 'Mardi 22 déc. (secteur Albertina / Opéra)',
    walkFromHofburg: '8 min à pied depuis la Hofburg',
    notes: 'Ancien fournisseur de la Cour impériale ; superbe pause sucrée à deux pas de l’Opéra.'
  },
  {
    id: 'cafe-museum',
    name: 'Café Museum',
    address: 'Operngasse 7, 1010 Wien',
    lat: 48.2015,
    lng: 16.3676,
    vibe: 'Design historique épuré (Adolf Loos), banquettes rouges',
    priceRange: '€€ · ~10–15 €',
    mustTry: 'Topfenstrudel, Wiener Melange (~5,80 €), pâtisseries maison',
    reservationStatus: 'Réservation en ligne facile',
    reservationUrl: 'https://www.cafemuseum.at/en/',
    bestDay: 'Lundi 21 déc. (Karlskirche) ou Mardi 22 déc.',
    walkFromHofburg: '9 min à pied (à 2 min de Karlsplatz)',
    notes: 'Position ultra pratique entre l’Opéra, Karlsplatz et le Naschmarkt.'
  },
  {
    id: 'cafe-schwarzenberg',
    name: 'Café Schwarzenberg',
    address: 'Kärntner Ring 17, 1010 Wien',
    lat: 48.2019,
    lng: 16.3739,
    vibe: 'Plus ancien café du Ring (1861), boiseries et clientèle locale',
    priceRange: '€€ · ~10–15 €',
    mustTry: 'Esterházy Torte, Gulaschsuppe, Verlängerter (Melange ~5,60 €)',
    reservationStatus: 'Sans résa souvent jouable / résa en ligne',
    reservationUrl: 'https://www.cafe-schwarzenberg.at/',
    bestDay: 'Lundi 21 déc. (entre Belvédère et centre)',
    walkFromHofburg: '10 min à pied (à 5 min de Plachutta)',
    notes: 'Beaucoup moins de file touristique que le Café Central, atmosphère authentique.'
  },
  {
    id: 'cafe-diglas',
    name: 'Café Diglas im Schottenstift',
    address: 'Schottengasse 2, 1010 Wien',
    lat: 48.2126,
    lng: 16.3640,
    vibe: 'Cour d’abbaye paisible près du Freyung, cadre intimiste',
    priceRange: '€€ · ~10–14 €',
    mustTry: 'Cremeschnitte, Scheiterhaufen, café viennois (Melange ~5,20 €)',
    reservationStatus: 'Sans résa facile (plan B n°1 du dimanche)',
    reservationUrl: 'https://www.diglas.at/',
    bestDay: 'Dimanche 20 déc. (plan B à 3 min du Café Central)',
    walkFromHofburg: '6 min à pied (3 min depuis Café Central)',
    notes: 'Meilleur repli si la file du Café Central est trop longue : pile sur le chemin de Rathausplatz.'
  },
  {
    id: 'cafe-braunerhof',
    name: 'Café Bräunerhof',
    address: 'Stallburggasse 2, 1010 Wien',
    lat: 48.2072,
    lng: 16.3688,
    vibe: 'Café littéraire rétro (Thomas Bernhard), zéro folklore touristique',
    priceRange: '€€ · ~9–13 €',
    mustTry: 'Apfelstrudel, Melange (~5,00 €), trio classique le dimanche après-midi',
    reservationStatus: 'Sans réservation (premier arrivé)',
    reservationUrl: 'https://www.braeunerhof.at/',
    bestDay: 'Dimanche 20 déc. (derrière la Hofburg)',
    walkFromHofburg: '2 min à pied depuis Josefsplatz',
    notes: 'Tout proche de la sortie du Prunksaal, ambiance viennoise pur jus.'
  },
  {
    id: 'cafe-hawelka',
    name: 'Café Hawelka',
    address: 'Dorotheergasse 6, 1010 Wien',
    lat: 48.2079,
    lng: 16.3694,
    vibe: 'Bohème & légendaire depuis 1939, tables en marbre et lumière tamisée',
    priceRange: '€€ · ~9–13 €',
    mustTry: 'Buchteln chaudes (~6,50 €, brioches à la confiture servies en fin d’après-midi/soir), Melange (~5,20 €)',
    reservationStatus: 'Sans réservation',
    reservationUrl: 'https://www.hawelka.at/',
    bestDay: 'Dimanche 20 déc. (entre Graben et Hofburg)',
    walkFromHofburg: '3 min à pied depuis la Hofburg',
    notes: 'Parfait pour un café rapide ou un arrêt chaleureux en fin de journée.'
  },
  {
    id: 'cafe-demel',
    name: 'Café Demel',
    address: 'Kohlmarkt 14, 1010 Wien',
    lat: 48.2086,
    lng: 16.3672,
    vibe: 'Ancien pâtissier impérial (K.u.K.), comptoir célèbre sur Kohlmarkt',
    priceRange: '€€€ · ~9–16 €',
    mustTry: 'Kaiserschmarrn minute (~8,50 € au guichet à emporter), Sachertorte, langues de chat',
    reservationStatus: 'Sans résa (file au salon, rapide au comptoir)',
    reservationUrl: 'https://www.demel.com/',
    bestDay: 'Dimanche 20 déc. (sur Kohlmarkt)',
    walkFromHofburg: '1 min à pied devant la Michaelerplatz',
    notes: 'Même si le salon est plein, le guichet Kaiserschmarrn à emporter permet d’en partager un tout chaud sur Kohlmarkt.'
  }
];

export const QUICK_OPTIONS = [
  {
    id: 'hofburg-choice',
    dayId: 'sun-20',
    title: 'Hofburg : quelle visite choisir ?',
    subtitle: 'Décision sur place vers 11h30 selon votre rythme',
    choices: [
      {
        id: 'prunksaal',
        label: 'Bibliothèque nationale (Prunksaal)',
        badge: 'Recommandé · Sans résa',
        price: '10 € / pers.',
        duration: '35–45 min',
        booking: 'Sans réservation (dim. 9h–18h)',
        summary: 'La plus belle salle baroque du monde (fresques, globes, 200 000 livres anciens). Zéro contrainte horaire.',
        placeId: 'hofburg',
        url: 'https://www.onb.ac.at/en/museums/state-hall'
      },
      {
        id: 'sisi-museum',
        label: 'Musée Sisi & Appartements impériaux',
        badge: 'Créneau fixe requis',
        price: '27 € / pers.',
        duration: '1h15–1h30',
        booking: 'Billet horodaté obligatoire en ligne',
        summary: 'Parcours complet sur la vie d’Élisabeth d’Autriche et la cour des Habsbourg. Plus long et plus cher.',
        placeId: 'hofburg',
        url: 'https://www.sisimuseum-hofburg.at/'
      }
    ]
  },
  {
    id: 'sunday-cafe-choice',
    dayId: 'sun-20',
    title: 'Pause café dimanche (13h30–14h00)',
    subtitle: 'Café Central en priorité, ou plan B immédiat si longue file',
    choices: [
      {
        id: 'opt-central',
        label: 'Café Central (Herrengasse 14)',
        badge: 'Priorité · Rouvert 10 déc.',
        price: '~12–18 € / pers.',
        duration: '1h',
        booking: 'Sans résa (file sur place)',
        summary: 'Tout fraîchement rouvert le 10 déc. 2026. Partager un Kaiserschmarrn (~13,90 €) + Apfelstrudel (~7,50 €) + Melange (~6,20 €).',
        placeId: 'cafe-central',
        url: 'https://cafecentral.wien/en/'
      },
      {
        id: 'opt-diglas',
        label: 'Plan B : Café Diglas im Schottenstift',
        badge: 'À 3 min à pied',
        price: '~10–14 € / pers.',
        duration: '50 min',
        booking: 'Généralement sans attente',
        summary: 'Dans la cour du Schottenstift (Schottengasse 2), calme, authentique et pile sur la route de Rathausplatz.',
        placeId: 'cafe-diglas',
        url: 'https://www.diglas.at/'
      },
      {
        id: 'opt-landtmann',
        label: 'Plan B2 : Café Landtmann',
        badge: 'À 2 min de Rathausplatz',
        price: '~13–18 € / pers.',
        duration: '1h',
        booking: 'Résa en ligne ou sur place',
        summary: 'Grand café chic sur le Ring juste face au marché de Noël de Rathausplatz.',
        placeId: 'cafe-landtmann',
        url: 'https://www.landtmann.at/en/'
      }
    ]
  },
  {
    id: 'tue-opera-choice',
    dayId: 'tue-22',
    title: 'Wiener Staatsoper (mardi 12h00)',
    subtitle: 'Selon le temps disponible avant le départ U4 à 13h30',
    choices: [
      {
        id: 'opera-ext',
        label: 'Façade, loggia & hall extérieur',
        badge: 'Recommandé · Zéro stress',
        price: 'Gratuit',
        duration: '15–20 min',
        booking: 'Accès libre',
        summary: 'Admirer l’Opéra depuis la terrasse de l’Albertina et le parvis, puis déjeuner tranquillement avant Schönbrunn.',
        placeId: 'staatsoper',
        url: 'https://www.wiener-staatsoper.at/'
      },
      {
        id: 'opera-tour',
        label: 'Visite guidée intérieure',
        badge: 'Optionnel · Selon horaire',
        price: '~18 € / pers.',
        duration: '40 min',
        booking: 'Horaires du jour sur wiener-staatsoper.at',
        summary: 'Escalier d’honneur, salon de thé et grande salle si un créneau de midi s’insère avant 13h00.',
        placeId: 'staatsoper',
        url: 'https://www.wiener-staatsoper.at/en/your-visit/guided-tours/'
      }
    ]
  },
  {
    id: 'tue-lunch-choice',
    dayId: 'tue-22',
    title: 'Déjeuner rapide mardi centre (12h30)',
    subtitle: 'À 2 min du métro U4 Karlsplatz pour partir à 13h30',
    choices: [
      {
        id: 'lunch-bitzinger',
        label: 'Bitzinger Würstelstand (Albertinaplatz)',
        badge: 'Culte & express',
        price: '~6–10 € / pers.',
        duration: '20–30 min',
        booking: 'Comptoir debout',
        summary: 'La référence viennoise pour une Käsekrainer chaude juste devant l’Albertina et l’Opéra.',
        placeId: 'bitzinger',
        url: 'https://www.bitzinger-wien.at/'
      },
      {
        id: 'lunch-mozart',
        label: 'Café Mozart (Albertinaplatz 2)',
        badge: 'Au chaud · Assis',
        price: '~15–25 € / pers.',
        duration: '45 min',
        booking: 'Sans résa pour un midi rapide',
        summary: 'Alternative assise juste derrière l’Albertina pour une soupe ou un plat léger si le froid pique.',
        placeId: 'cafe-mozart',
        url: 'https://www.cafe-mozart.at/'
      },
      {
        id: 'lunch-naschmarkt',
        label: 'Boulangeries / comptoirs vers Karlsplatz',
        badge: 'Ultra flexible',
        price: '~8–14 € / pers.',
        duration: '20 min',
        booking: 'Sans résa',
        summary: 'Boulangeries viennoises (Joseph Brot, Ströck, Anker) sur le chemin direct vers la station U4 Karlsplatz.',
        placeId: 'staatsoper',
        url: 'https://www.wien.info/'
      }
    ]
  }
];

export const TRANSPORT_GUIDE = {
  airportArrival: {
    title: 'Arrivée sam. 19 déc. (21h30) · Aéroport T3 → Motel One',
    recommended: 'Railjet ÖBB direct → Wien Hauptbahnhof (15 min)',
    price: '5,50 € / pers. (ou 2,30 € si Pass 7 jours WienMobil déjà activé)',
    steps: [
      'Sortir du Terminal 3 et suivre les panneaux rouges « ÖBB / Railjet ».',
      'Prendre le Railjet direct vers Wien Hauptbahnhof (15 min, aucun arrêt).',
      'À Wien Hbf, suivre « Ausgang Süd / Gerhard-Bronner-Straße » : Motel One à 2 min à pied.'
    ],
    avoidNote: 'Ne pas prendre le CAT (plus cher et termine à Wien Mitte).'
  },
  cityPass: {
    title: 'Titres de transport Vienne (Tarifs 2026)',
    headline: 'Pass 7 jours WienMobil : 25,20 € (numérique) / 28,90 € (papier)',
    importantChange2026: 'ATTENTION 2026 : les pass 48h et 72h ont été supprimés au 1er janvier 2026.',
    options: [
      {
        name: 'Pass 7 jours numérique (appli WienMobil / shop.wienmobil.at)',
        price: '25,20 €',
        note: 'Meilleur choix pour couvrir dim. 20, lun. 21, mar. 22 (et réduire le Railjet samedi à 2,30 € si activé dès samedi).'
      },
      {
        name: 'Pass 7 jours papier (distributeurs Wiener Linien)',
        price: '28,90 €',
        note: 'Même validité illimitée en zone 100 (métro, tram, bus).'
      },
      {
        name: 'Ticket simple (1 trajet)',
        price: '2,40 €',
        note: 'Intéressant uniquement si vous effectuez moins de 10 trajets sur le séjour.'
      }
    ]
  },
  airportDeparture: {
    title: 'Départ mer. 23 déc. matin (Vol OS 151 à 07h15)',
    recommended: 'Bus VAL 1 à 04h45 ou 05h15 (ou Uber/Bolt ~05h00)',
    stopName: 'Wien Hauptbahnhof Süd (Gerhard-Bronner-Straße, à 1–2 min de l’hôtel)',
    duration: '~25–30 min direct jusqu’au Terminal 3',
    price: '11 € / pers. (viennaairportbus.com ou au chauffeur) · Uber/Bolt ~35–45 €',
    steps: [
      'Réveil ~04h15 et check-out rapide du Motel One.',
      'Rejoindre l’arrêt VAL 1 « Wien Hauptbahnhof Süd » à 1–2 min à pied.',
      'Monter dans le bus de 04h45 (très large) ou 05h15 (arrivée ~05h45 au T3).'
    ]
  },
  alerts: [
    {
      id: 'alert-no-cat',
      severity: 'high',
      title: 'NE PAS prendre le CAT mercredi matin',
      detail: 'Le 1er train CAT part à 05h37 de Wien Mitte — beaucoup trop tard pour votre vol OS 151 à 07h15.'
    },
    {
      id: 'alert-s7-works',
      severity: 'high',
      title: 'Travaux ligne S7 en 2026',
      detail: 'La ligne S7 est limitée à Wien St. Marx en 2026 : ne pas compter dessus le 23 décembre au matin.'
    },
    {
      id: 'alert-railjet-542',
      severity: 'medium',
      title: '1er Railjet à 05h42 (arrivée 05h57)',
      detail: 'Jouable UNIQUEMENT sans bagage en soute et avec carte d’embarquement déjà sur iPhone. Avec valise en soute : VAL 1 (4h45/5h15) ou Uber.'
    },
    {
      id: 'alert-no-72h',
      severity: 'info',
      title: 'Pass 48h / 72h supprimés depuis janv. 2026',
      detail: 'Prendre le Pass 7 jours numérique WienMobil à 25,20 €.'
    }
  ],
  metroLines: [
    { line: 'U1', color: '#E30613', route: 'Hauptbahnhof ↔ Karlsplatz ↔ Stephansplatz (3–5 min)', usage: 'Ligne directe depuis l’hôtel vers Stephansdom (dim.) et Albertina / Plachutta (mar.).' },
    { line: 'U4', color: '#009640', route: 'Karlsplatz ↔ Schönbrunn (~10 min)', usage: 'Directe mardi pour le château et le marché de Noël de Schönbrunn.' },
    { line: 'Tram D', color: '#6E7781', route: 'Schloss Belvedere ↔ Schwarzenbergplatz ↔ Oper/Ring', usage: 'Utile lundi pour relier le Belvédère au centre / Naschmarkt.' }
  ]
};

export const CHECKLIST_ITEMS = [
  {
    id: 'chk-flights',
    category: 'Documents & Vols',
    label: 'Cartes d’embarquement Austrian dans Apple Cartes',
    detail: 'Vols OS 156 (sam. 19, 19h55) et OS 151 (mer. 23, 07h15) — réf. dans le mail de confirmation.',
    defaultDone: true
  },
  {
    id: 'chk-ids',
    category: 'Documents & Vols',
    label: 'Cartes d’identité / Passeports valides (2 voyageurs)',
    detail: 'Indispensables pour les vols Genève ↔ Vienne et le check-in Motel One.',
    defaultDone: false
  },
  {
    id: 'chk-tickets',
    category: 'Billets & Réservations',
    label: 'QR codes Belvédère (lun. 12h15) & Schönbrunn (mar. 14h30)',
    detail: 'Enregistrer les PDF hors-ligne dans Fichiers sur les deux iPhones.',
    defaultDone: false
  },
  {
    id: 'chk-wienmobil',
    category: 'Transports',
    label: 'Appli WienMobil + 2 Pass 7 jours numériques (25,20 €)',
    detail: 'Pass 48h/72h supprimés en 2026. Activer samedi soir pour payer le Railjet 2,30 €.',
    defaultDone: false
  },
  {
    id: 'chk-val1',
    category: 'Transports',
    label: 'Prévoir le bus VAL 1 du mercredi 23 (04h45 ou 05h15)',
    detail: '11 € sur viennaairportbus.com ou au chauffeur à Wien Hbf Süd.',
    defaultDone: false
  },
  {
    id: 'chk-cash',
    category: 'Argent & Pratique',
    label: 'Prévoir 40–60 € en espèces pour les marchés de Noël',
    detail: 'Certains chalets (vin chaud, consigne tasse Pfand 5 €, snacks) n’acceptent que le liquide.',
    defaultDone: false
  },
  {
    id: 'chk-winter',
    category: 'Tenue d’hiver',
    label: 'Gants, bonnet, écharpe & chaussures chaudes imperméables',
    detail: 'Nuit dès 16h05 et marchés en extérieur entre 0 °C et 5 °C.',
    defaultDone: false
  },
  {
    id: 'chk-powerbank',
    category: 'Tech iPhone',
    label: 'Batterie externe + câble (le froid décharge vite les iPhones)',
    detail: 'Indispensable pour les QR codes, Apple Plans et les photos de nuit.',
    defaultDone: false
  }
];

export const EMERGENCY_INFO = {
  numbers: [
    { label: 'Urgences européennes (général)', number: '112', note: 'Fonctionne sans code PIN / multi-langues' },
    { label: 'Samu / Ambulance (Rettung)', number: '144', note: 'Urgences médicales en Autriche' },
    { label: 'Police (Polizei)', number: '133', note: 'Vol, perte de papiers, incident' },
    { label: 'Pompiers (Feuerwehr)', number: '122', note: 'Incendie & secours' }
  ],
  hotelCard: {
    title: 'Motel One Wien-Hauptbahnhof',
    name: 'Motel One Wien-Hauptbahnhof',
    address: 'Gerhard-Bronner-Straße 11, 1100 Wien',
    station: 'U1 Südtiroler Platz-Hauptbahnhof / Wien Hbf (Ausgang Süd)'
  },
  phrases: [
    { fr: 'Bonjour / Bonsoir', de: 'Grüß Gott / Guten Abend' },
    { fr: 'Merci beaucoup', de: 'Vielen Dank / Danke schön' },
    { fr: 'S’il vous plaît / Excusez-moi', de: 'Bitte / Entschuldigung' },
    { fr: 'Deux cafés Melange, s’il vous plaît', de: 'Zwei Melange, bitte' },
    { fr: 'L’addition, s’il vous plaît (carte acceptée ?)', de: 'Zahlen, bitte! (Kann man mit Karte zahlen?)' },
    { fr: 'Avec ou sans consigne pour la tasse ?', de: 'Mit Pfand?' },
    { fr: 'Où est la station de métro ?', de: 'Wo ist die U-Bahn-Station?' }
  ]
};

/**
 * Génère un lien universel Apple Plans (iPhone).
 * @param {{ lat: number, lng: number, name: string }} place
 * @param {'transit' | 'walk'} mode
 * @returns {string}
 */
export function appleMapsUrl(place, mode = 'transit') {
  return `https://maps.apple.com/?daddr=${place.lat},${place.lng}&q=${encodeURIComponent(place.name)}&dirflg=${mode === 'walk' ? 'w' : 'r'}`;
}

/**
 * Génère un lien d'itinéraire Google Maps.
 * @param {{ lat: number, lng: number }} place
 * @param {'transit' | 'walk'} mode
 * @returns {string}
 */
export function googleMapsUrl(place, mode = 'transit') {
  return `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=${mode === 'walk' ? 'walking' : 'transit'}`;
}
