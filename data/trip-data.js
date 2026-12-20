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
    id: 'res-sisi',
    title: 'Musée Sisi & Appartements impériaux (Hofburg)',
    date: 'Mar. 22 déc. 2026',
    time: '16h15 – 16h30',
    status: 'pending',
    statusLabel: 'À finaliser (16h15–16h30)',
    detail: '2 adultes — Billet horodaté (Sisi + Appartements impériaux, fermeture 17h30)',
    price: '54 € (27 € / pers.)',
    address: 'Michaelerkuppel, 1010 Wien',
    placeId: 'sisi-museum',
    reference: 'sisimuseum-hofburg.at / imperialtickets.com',
    tips: 'Sortir de Schönbrunn vers 15h35–15h40 pour prendre le U4 (Karlsplatz) + 12 min à pied. Après 17h30, 10 min à pied vers Plachutta (18h30).'
  },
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
    tips: 'Voir le marché et le parc de jour à 13h00–14h20, entrer à 14h30 et sortir vers 15h35–15h40 pour filer en U4 vers le Musée Sisi (16h15).'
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
    history: {
      title: 'Histoire · Cathédrale Saint-Étienne',
      era: '1147 – 1945 · Gothique & cœur de Vienne',
      intro: 'Consacrée dès 1147, la cathédrale Saint-Étienne (Stephansdom) est le cœur spirituel et géographique de Vienne depuis près de neuf siècles. Reconstruite en gothique à partir de 1359 sous le duc Rodolphe IV le Fondateur, elle a traversé les deux sièges ottomans (1529 et 1683) avant d’être ravagée par un incendie en avril 1945 puis restaurée grâce aux dons de toute l’Autriche.',
      points: [
        {
          label: 'Le toit aux 230 000 tuiles',
          text: 'Les tuiles vernissées en chevrons forment côté sud l’aigle bicéphale impérial des Habsbourg et, côté nord, les armoiries de la ville de Vienne et de la République d’Autriche.'
        },
        {
          label: 'Le « Steffl » & la tour Nord inachevée',
          text: 'La flèche Sud (136,4 m, achevée en 1433) servit pendant des siècles de tour de guet contre les incendies et les invasions. La tour Nord fut stoppée à 68 m en 1511 : selon la légende viennoise, son maître d’œuvre aurait rompu un pacte avec le diable.'
        },
        {
          label: 'La Pummerin & les canons ottomans',
          text: 'La tour Nord abrite la Pummerin (plus de 20 tonnes), plus grande cloche d’Autriche, coulée à l’origine en 1711 avec le bronze des canons ottomans abandonnés après le siège de 1683, puis refondue en 1951 après l’incendie de 1945.'
        },
        {
          label: 'Mozart & les sépultures Habsbourg',
          text: 'Mozart s’y est marié avec Constanze Weber en 1782 et ses funérailles y ont eu lieu en décembre 1791. Sous l’église, les catacombes conservent des urnes de bronze contenant les viscères des souverains Habsbourg (les corps reposent à la Crypte des Capucins, les cœurs à l’église des Augustins).'
        }
      ],
      lookFor: 'À l’intérieur, cherchez sous la chaire gothique d’Anton Pilgram (1515) le célèbre autoportrait du sculpteur penché à une petite fenêtre (le « Fenstergucker ») avec compas et équerre.'
    },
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
    history: {
      title: 'Histoire · Graben & Kohlmarkt',
      era: 'Camp romain de Vindobona → Cour impériale',
      intro: 'Ces deux artères piétonnes racontent deux mille ans d’urbanisme viennois : du fossé défensif d’un camp légionnaire romain jusqu’à la vitrine la plus chic des fournisseurs de la Cour impériale.',
      points: [
        {
          label: 'Graben, l’ancien fossé romain',
          text: '« Graben » signifie littéralement « fossé » : la rue suit le tracé des douves sud du camp romain de Vindobona (Ier–Ve s.). Le fossé fut comblé vers 1200 lors de l’agrandissement médiéval de Vienne — financé en partie par la colossale rançon en argent payée pour libérer le roi Richard Cœur de Lion, capturé près de Vienne en 1192.'
        },
        {
          label: 'La Colonne de la Peste (Pestsäule, 1693)',
          text: 'Commandée par l’empereur Léopold Ier après la grande épidémie de peste de 1679, ce monument baroque théâtral superpose nuages dorés, anges, allégorie de la Foi terrassant la Peste et l’empereur agenouillé en prière.'
        },
        {
          label: 'Kohlmarkt, du charbon aux joyaux impériaux',
          text: 'Ancien « marché au charbon de bois » médiéval dès le XIIIe siècle, la rue est devenue par sa proximité immédiate avec la Hofburg le fief des fournisseurs brevetés de la Cour (K.u.K. Hoflieferanten), dont la pâtisserie Demel (fondée en 1786).'
        },
        {
          label: 'Le scandale de la Looshaus (1910)',
          text: 'Au bout de Kohlmarkt, sur Michaelerplatz (n° 3), l’immeuble sans ornements conçu par Adolf Loos fit scandale face au palais impérial : surnommé « la maison sans sourcils », il aurait poussé François-Joseph à éviter cette sortie du palais.'
        }
      ],
      lookFor: 'En arrivant sur Michaelerplatz au bout de Kohlmarkt, comparez d’un même coup d’œil la façade ultra-dépouillée de la Looshaus (1910) et la coupole néobaroque exubérante de la Hofburg juste en face.'
    },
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
    history: {
      title: 'Histoire · Palais de la Hofburg & Prunksaal',
      era: '1279 – 1918 · 600 ans de pouvoir Habsbourg',
      intro: 'Résidence d’hiver et centre nerveux de la dynastie des Habsbourg pendant plus de six siècles, la Hofburg est passée d’un château fort médiéval à une véritable ville dans la ville de 18 ailes, 19 cours et près de 2 600 pièces.',
      points: [
        {
          label: 'Un palais agrandi à chaque règne',
          text: 'Chaque empereur y ajouta son empreinte, créant un musée vivant d’architecture du gothique (chapelle) à la Renaissance (porte des Suisses), du baroque (chancellerie et bibliothèque) jusqu’à la monumentale Neue Burg achevée au début du XXe siècle.'
        },
        {
          label: 'La Prunksaal (1723–1726)',
          text: 'Construite sous Charles VI par Johann Bernhard et Joseph Emanuel Fischer von Erlach, cette nef baroque de 77 m couronnée d’une coupole peinte par Daniel Gran abrite plus de 200 000 ouvrages anciens, dont la bibliothèque du prince Eugène de Savoie et des globes vénitiens de Coronelli.'
        },
        {
          label: 'Heldenplatz, gloire & tragédie',
          text: 'La « Place des Héros » met face à face les statues équestres du prince Eugène et de l’archiduc Charles (vainqueur de Napoléon à Aspern en 1809). Elle reste aussi marquée par le discours de Hitler annonçant l’Anschluss depuis le balcon de la Neue Burg le 15 mars 1938.'
        },
        {
          label: 'L’École espagnole d’équitation',
          text: 'Documentée dès 1565–1572, elle tire son nom des chevaux ibériques à l’origine des lipizzans. Aujourd’hui encore, la Hofburg abrite les bureaux du président fédéral autrichien.'
        }
      ],
      lookFor: 'Au centre de Michaelerplatz, penchez-vous au-dessus des fouilles à ciel ouvert : ce sont les murs authentiques du quartier civil romain de Vindobona, à deux pas de la porte impériale.'
    },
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
    history: {
      title: 'Histoire · Café Central, Palais Ferstel & Herrengasse',
      era: '1876 · Âge d’or des Kaffeehäuser viennois',
      intro: 'Installé dans la Herrengasse — la « rue des Seigneurs » bordée de palais aristocratiques depuis la Renaissance — le Café Central incarne l’âge d’or de la culture des cafés viennois, inscrite au patrimoine immatériel de l’UNESCO en 2011.',
      points: [
        {
          label: 'Le Palais Ferstel (1856–1860)',
          text: 'Conçu par Heinrich von Ferstel dans un style néo-Renaissance vénitien et florentin pour héberger la Banque nationale et la Bourse, le bâtiment prête au café ses spectaculaires colonnes et voûtes en croisée d’ogives.'
        },
        {
          label: 'Le salon intellectuel de 1900',
          text: 'Ouvert en 1876, le Café Central devint le « salon prolongé » de la Vienne Fin-de-siècle : Sigmund Freud, Stefan Zweig, Arthur Schnitzler, Adolf Loos et Léon Trotski (qui y jouait aux échecs entre 1907 et 1914) y avaient leurs habitudes.'
        },
        {
          label: 'L’anecdote de Peter Altenberg',
          text: 'L’écrivain bohème Peter Altenberg y passait tellement de temps qu’il donnait l’adresse du Café Central pour recevoir son courrier ! Sa statue en papier mâché accueille toujours les visiteurs près de l’entrée.'
        },
        {
          label: 'L’art de vivre du Kaffeehaus',
          text: 'Le principe historique viennois : pour le prix d’un seul Melange (servi sur un plateau argenté avec un verre d’eau), on pouvait lire gratuitement la presse internationale et refaire le monde pendant des heures.'
        }
      ],
      lookFor: 'En sortant, traversez la galerie intérieure du Palais Ferstel (Ferstel-Passage) et sa fontaine néo-Renaissance inspirée de l’ondine du Danube (Donaunixenbrunnen).'
    },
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
    history: {
      title: 'Histoire · Le Rathaus, la Ringstraße & le Christkindlmarkt',
      era: '1298 & 1857–1883 · Vitrine impériale du Ring',
      intro: 'La place de l’Hôtel de Ville est l’un des décors les plus théâtraux de la Ringstraße, le grand boulevard circulaire inauguré en 1865 par François-Joseph Ier à la place des anciens remparts médiévaux.',
      points: [
        {
          label: 'La Ringstraße, manifeste de l’historicisme',
          text: 'En décembre 1857, l’empereur ordonne la démolition des fortifications pour entourer la vieille ville d’un boulevard monumental. Chaque édifice adopte le style de son idéal : néogrec pour le Parlement (démocratie), néobaroque pour le Burgtheater, néogothique pour le Rathaus (libertés bourgeoises).'
        },
        {
          label: 'L’astuce du Rathausmann (1883)',
          text: 'L’architecte Friedrich von Schmidt s’inspira des hôtels de ville gothiques flamands (Bruxelles). Pour ne pas dépasser les 99 m de la Votivkirche voisine, il arrêta la tour à 98 m… puis la coiffa du Rathausmann en cuivre (3,4 m), dépassant tout de même les 100 m !'
        },
        {
          label: 'Sept siècles de marchés de Noël',
          text: 'La tradition remonte à 1298, quand le duc Albert Ier accorda aux Viennois le privilège d’un marché de décembre (Dezembermarkt / Krippenmarkt). Installé sur Rathausplatz depuis 1975, il est devenu le symbole hivernal de la ville.'
        }
      ],
      lookFor: 'Juste en face du Rathaus, de l’autre côté du Ring, admirez la façade néobaroque du Burgtheater (1888), théâtre national de langue allemande où brillèrent les plus grands dramaturges autrichiens.'
    },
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
    history: {
      title: 'Histoire · Jardins du Belvédère & Prince Eugène',
      era: '1714 – 1723 · Un Versailles baroque en terrasses',
      intro: 'Avant d’entrer au musée, la promenade dans les jardins raconte la destinée romanesque du prince Eugène de Savoie (1663–1736), l’homme qui a façonné la puissance autrichienne du XVIIIe siècle.',
      points: [
        {
          label: 'Le général rejeté par Louis XIV',
          text: 'Né à Paris dans une famille franco-savoyarde, Eugène se vit refuser un commandement militaire par Louis XIV. Parti offrir ses services aux Habsbourg à 19 ans, il participa à la libération de Vienne en 1683 et devint le plus grand stratège de l’Empire.'
        },
        {
          label: 'Un jardin signé par un élève de Le Nôtre',
          text: 'Dessinés entre 1717 et 1723 par Dominique Girard (ancien collaborateur d’André Le Nôtre à Versailles), les jardins relient le Belvédère Inférieur (résidence d’été) au Belvédère Supérieur (palais des fêtes) par trois grandes terrasses symétriques.'
        },
        {
          label: 'De l’ombre vers l’Olympe',
          text: 'Le programme sculpté forme une allégorie baroque ascendante : on monte du monde souterrain (en bas), gardé par des sphinx symbolisant force et sagesse, jusqu’au Parnasse et à l’Olympe autour du Belvédère Supérieur.'
        }
      ],
      lookFor: 'Depuis le miroir d’eau devant la façade sud (côté marché de Noël), observez comment le bassin a été calculé pour refléter intégralement la silhouette baroque du palais.'
    },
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
    history: {
      title: 'Histoire · Belvédère Supérieur, 1955 & Sécession',
      era: '1723 · 1908 · 1955 · Baroque, Klimt & Liberté',
      intro: 'Édifié entre 1717 et 1723 par Johann Lukas von Hildebrandt pour les fêtes somptueuses du prince Eugène, le Belvédère Supérieur est à la fois un joyau baroque, un sanctuaire de la Sécession viennoise et le lieu de naissance de l’Autriche moderne.',
      points: [
        {
          label: 'L’un des premiers musées publics du monde',
          text: 'Racheté par l’impératrice Marie-Thérèse en 1752 après la mort du prince Eugène, le palais ouvrit la galerie impériale de peintures au public dès 1781 — bien avant la plupart des grands musées européens.'
        },
        {
          label: '15 mai 1955 : « Österreich ist frei ! »',
          text: 'Dans la majestueuse Salle de marbre (Marmorsaal) fut signé le Traité d’État autrichien mettant fin à dix ans d’occupation alliée d’après-guerre et consacrant la neutralité du pays. Le ministre Leopold Figl brandit le traité sur le balcon devant une foule en liesse.'
        },
        {
          label: 'Le Baiser de Gustav Klimt (1907–1908)',
          text: 'Sommet du « cycle d’or » de Klimt, peint avec de véritables feuilles d’or après son voyage devant les mosaïques byzantines de Ravenne. Les motifs géométriques rectangulaires évoquent le masculin, les spirales et fleurs le féminin.'
        },
        {
          label: 'La relève expressionniste',
          text: 'À côté de Klimt, le musée expose Egon Schiele et Oskar Kokoschka, figures radicales du tournant du XXe siècle qui brisèrent l’esthétique décorative de 1900 par des portraits psychologiques intenses.'
        }
      ],
      lookFor: 'Dans le vestibule d’entrée (Sala Terrena), levez les yeux vers les quatre atlantes colossaux qui soutiennent littéralement la voûte sur leurs épaules — signature théâtrale de Hildebrandt.'
    },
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
    history: {
      title: 'Histoire · Naschmarkt & Art nouveau de la Wienzeile',
      era: '1774 – 1916 · Rivière enfouie & Jugendstil',
      intro: 'Ventre gourmand de Vienne depuis le XVIIIe siècle, le Naschmarkt cache une prouesse d’ingénierie urbaine sous ses pavés et est encadré par les plus célèbres façades Art nouveau de la ville.',
      points: [
        {
          label: 'Un marché posé sur une rivière souterraine',
          text: 'Le Naschmarkt recouvre directement le lit voûté de la rivière Vienne (Wienfluss), canalisée et enterrée entre 1895 et 1900 sous la direction d’Otto Wagner pour assainir la ville et tracer un boulevard impérial.'
        },
        {
          label: 'Pourquoi « Naschmarkt » ?',
          text: 'Apparu en 1774 comme marché au lait et aux produits agricoles, son nom viendrait d’« Aschenmarkt » (des seaux de lait en bois de frêne, Asch), glissant ensuite par jeu de langue vers le verbe naschen (« grignoter »). Les pavillons alignés actuels datent de 1916.'
        },
        {
          label: 'Les façades Jugendstil d’Otto Wagner (1898)',
          text: 'Juste en bordure du marché, sur Linke Wienzeile (n° 38 et 40), Otto Wagner signa deux manifestes de la Sécession viennoise : la Majolikahaus entièrement parée de céramiques florales multicolores et sa voisine aux médaillons dorés.'
        },
        {
          label: 'Le pavillon de la Sécession au bout de l’allée',
          text: 'À l’extrémité est du marché se dresse le bâtiment de la Sécession (1898, Joseph Maria Olbrich), coiffé d’une coupole ajourée de feuilles de laurier dorées — affectueusement surnommée « le chou doré » par les Viennois.'
        }
      ],
      lookFor: 'En sortant côté Linke Wienzeile n° 40, prenez 2 minutes pour lever les yeux vers la façade fleurie en céramique de la Majolikahaus — un contraste saisissant avec le baroque impérial.'
    },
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
    history: {
      title: 'Histoire · Karlskirche & Pavillons de Karlsplatz',
      era: '1713 – 1737 · Vœu contre la peste & Rome impériale',
      intro: 'Chef-d’œuvre le plus audacieux du baroque viennois, l’église Saint-Charles-Borromée (Karlskirche) est née d’un vœu impérial lors de la dernière grande peste qui frappa Vienne en 1713.',
      points: [
        {
          label: 'Le vœu de l’empereur Charles VI',
          text: 'En 1713, l’empereur jure d’ériger une église dédiée à son saint patron Charles Borromée — archevêque de Milan qui soigna les pestiférés au XVIe siècle — si l’épidémie épargne Vienne. Le chantier débute en 1716 sous Johann Bernhard Fischer von Erlach et s’achève en 1737 avec son fils.'
        },
        {
          label: 'Un manifeste architectural universel',
          text: 'Pour proclamer Vienne héritière de Rome et de Constantinople, l’architecte ose un assemblage inédit : portique de temple grec, coupole ovale baroque de 72 m inspirée de Saint-Pierre de Rome et deux pavillons latéraux.'
        },
        {
          label: 'Les deux colonnes inspirées de Trajan',
          text: 'Hautes de 33 m, elles reprennent la colonne Trajane de Rome avec des bas-reliefs en spirale retraçant la vie de saint Charles Borromée, tout en évoquant les Colonnes d’Hercule et la devise impériale « Constance et Force ».'
        },
        {
          label: 'Les pavillons Art nouveau de Karlsplatz (1899)',
          text: 'Sur le côté de la place, ne manquez pas les deux anciens pavillons du métro Stadtbahn dessinés par Otto Wagner : ossature métallique vert réséda, plaques de marbre blanc et tournesols dorés.'
        }
      ],
      lookFor: 'Sur le fronton triangulaire au-dessus des colonnes grecques, le relief raconte en pierre la détresse des Viennois durant la peste de 1713, puis leur délivrance.'
    },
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
    history: {
      title: 'Histoire · Spittelberg & MuseumsQuartier',
      era: '1683 · Biedermeier (1815–1848) · Écuries impériales',
      intro: 'La balade du soir relie deux métamorphoses fascinantes de Vienne : les anciennes écuries monumentales des empereurs et un ancien faubourg sulfureux sauvé de la démolition.',
      points: [
        {
          label: 'Le MuseumsQuartier, ex-Écuries impériales',
          text: 'En traversant les cours du MQ depuis Karlskirche, vous marchez dans les anciennes Hofstallungen bâties en 1725 par Fischer von Erlach pour héberger 600 chevaux et 200 carrosses impériaux — reconverties en 2001 en immense pôle culturel.'
        },
        {
          label: 'Un faubourg né d’un hôpital et reconstruit en Biedermeier',
          text: 'Spittelberg tire son nom d’un hôpital (Spital) fondé au XVIe siècle au pied de la colline. Rasé pendant le siège ottoman de 1683, le quartier fut reconstruit au XVIIIe siècle puis à l’époque Biedermeier (1815–1848) en ruelles pavées étroites et maisons basses à cours intérieures (Pawlatschenhöfe).'
        },
        {
          label: 'Un passé très sulfureux !',
          text: 'Au XIXe siècle, Spittelberg avait la réputation d’être le quartier des tavernes bruyantes, des musiciens de rue et des maisons closes — l’empereur Joseph II lui-même s’y serait aventuré incognito.'
        },
        {
          label: 'Sauvé par les artistes dans les années 1970',
          text: 'Délabré et promis aux bulldozers, le quartier fut sauvé par une mobilisation d’artistes, d’étudiants et d’habitants qui réhabilitèrent ses façades pastel. Son marché de Noël intimiste y a vu le jour en 1986.'
        }
      ],
      lookFor: 'Dans Spittelberggasse et Gutenberggasse, jetez un œil dans les passages ouverts (Durchhäuser) menant aux cours intérieures pavées et galeries en bois typiques du Vienne Biedermeier.'
    },
    officialUrl: 'https://www.spittelberg.at/',
    transitFromPrev: '15–18 min à pied via MuseumsQuartier'
  },
  albertina: {
    id: 'albertina',
    name: 'Musée Albertina (optionnel)',
    shortName: 'Albertina',
    category: 'museum',
    day: 'optional',
    order: null,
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
    history: {
      title: 'Histoire · Palais Albertina & Bastion des Augustins',
      era: 'Remparts médiévaux → Collection du duc Albert (1795)',
      intro: 'Si l’Albertina domine la place et l’Opéra, ce n’est pas un hasard : le palais repose directement sur l’un des tout derniers bastions conservés des anciens remparts de Vienne.',
      points: [
        {
          label: 'Perché sur l’Augustinerbastei',
          text: 'Alors que presque toutes les fortifications viennoises furent rasées à partir de 1857 pour créer la Ringstraße, ce massif bastion du XVIe siècle a été conservé comme socle monumental du palais.'
        },
        {
          label: 'Le duc Albert de Saxe-Teschen',
          text: 'Le musée porte le prénom du duc Albert (1738–1822), gendre de l’impératrice Marie-Thérèse, qui installa ici dès 1795 sa fabuleuse collection d’estampes et de dessins — aujourd’hui riche de plus d’un million d’œuvres, dont le célèbre Lièvre d’Albrecht Dürer.'
        },
        {
          label: 'Salles d’apparat & modernisme',
          text: 'Réaménagés en style néoclassique dans les années 1820 pour l’archiduc Charles, les vingt salons d’apparat des Habsbourg dialoguent aujourd’hui avec la collection Batliner (Monet, Degas, Chagall, Picasso) et l’audacieux auvent en titane « Soravia Wing » signé Hans Hollein (2003).'
        }
      ],
      lookFor: 'Avant d’entrer, faites deux pas sur la terrasse au pied de la statue équestre de l’archiduc Albert : vous êtes littéralement au niveau des anciens remparts, avec l’une des plus belles vues plongeantes sur l’Opéra.'
    },
    officialUrl: 'https://www.albertina.at/',
    transitFromPrev: 'U1 Hauptbahnhof → Karlsplatz (5 min) + 4 min à pied'
  },
  staatsoper: {
    id: 'staatsoper',
    name: 'Opéra d’État de Vienne (Wiener Staatsoper)',
    shortName: 'Staatsoper',
    category: 'monument',
    day: 'tue-22',
    order: 1,
    address: 'Opernring 2, 1010 Wien',
    lat: 48.2031,
    lng: 16.3689,
    hours: 'Extérieur 24h/24 (visites guidées indisponibles)',
    price: 'Extérieur gratuit',
    bookingStatus: 'free',
    bookingDetail: 'Façade extérieure uniquement — visites guidées non disponibles',
    duration: '15 – 20 min',
    summary: 'L’une des scènes lyriques les plus célèbres au monde : façade néo-Renaissance, loggia et arcades sur le Ring (extérieur uniquement).',
    tips: 'Admirer la façade et les cinq arcades de la loggia puis filer prendre un café viennois au chaud avant le déjeuner.',
    highlights: ['Façade néo-Renaissance & loggia', 'Photo depuis Albertinaplatz', 'À 2 min du métro U4 Karlsplatz'],
    history: {
      title: 'Histoire · Wiener Staatsoper (Opéra d’État)',
      era: '1869 & 1955 · Drame des architectes & renaissance',
      intro: 'Premier grand monument inauguré sur la nouvelle Ringstraße le 25 mai 1869 avec Don Giovanni de Mozart, la Staatsoper est le temple lyrique de Vienne — mais son histoire débute par une tragédie.',
      points: [
        {
          label: 'Le destin tragique de ses deux architectes',
          text: 'Après un rehaussement de la chaussée du Ring, la presse moqua le bâtiment en le surnommant « la malle échouée » et François-Joseph émit de vives réserves. Effondré, Eduard van der Nüll se suicida en 1868 et August Sicard von Sicardsburg mourut peu après, sans voir l’inauguration.'
        },
        {
          label: 'La phrase culte de François-Joseph',
          text: 'Bouleversé par ce drame, l’empereur jura de ne plus jamais critiquer publiquement une œuvre artistique et se contenta dès lors de sa formule polie devenue célèbre : « Es war sehr schön, es hat mich sehr gefreut » (« C’était très beau, cela m’a beaucoup plu »).'
        },
        {
          label: 'Bombardé en 1945, ressuscité en 1955',
          text: 'Détruit par un bombardement le 12 mars 1945 (seuls la façade, l’escalier d’honneur, le foyer Schwind et le salon de thé furent épargnés), l’Opéra fut reconstruit avec ferveur et rouvert le 5 novembre 1955 avec Fidelio de Beethoven, hymne à la liberté.'
        },
        {
          label: 'L’âge d’or de Gustav Mahler',
          text: 'Directeur de 1897 à 1907, Gustav Mahler révolutionna la mise en scène et imposa le silence absolu (et l’extinction des lumières) dans la salle pendant les représentations.'
        }
      ],
      lookFor: 'Observez les cinq grandes arcades de la loggia donnant sur l’Opernring : elles font partie des éléments originaux de 1869 qui ont miraculeusement survécu au bombardement de 1945.'
    },
    officialUrl: 'https://www.wiener-staatsoper.at/',
    transitFromPrev: 'U1 Hauptbahnhof → Karlsplatz (5 min) + 3 min à pied'
  },
  bitzinger: {
    id: 'bitzinger',
    name: 'Bitzinger Würstelstand',
    shortName: 'Bitzinger',
    category: 'food',
    day: 'tue-22',
    order: 2,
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
    history: {
      title: 'Histoire · La culture des Würstelstände (UNESCO)',
      era: 'Empire austro-hongrois → UNESCO 2024',
      intro: 'Bien plus qu’un simple snack de rue, les kiosques à saucisses viennois (Wiener Würstelstände) ont été inscrits au patrimoine culturel immatériel de l’UNESCO en Autriche en novembre 2024.',
      points: [
        {
          label: 'Nés sur des charrettes impériales',
          text: 'Apparus sous la monarchie austro-hongroise comme charrettes ambulantes confiées notamment aux invalides de guerre pour leur garantir un revenu, ils obtinrent le droit de devenir des kiosques fixes en 1969.'
        },
        {
          label: 'Le grand égalisateur social de Vienne',
          text: 'Posé entre l’Albertina et la Staatsoper, le kiosque Bitzinger illustre parfaitement cette tradition : le soir, amateurs d’opéra en smoking et passants pressés s’y retrouvent coude à coude autour d’une Käsekrainer (saucisse fumée au fromage, née en Haute-Autriche dans les années 1970).'
        }
      ],
      lookFor: 'Dans le jargon viennois, commander une « Eitrige mit Bugl » (une Käsekrainer avec le croûton du pain) fait sourire les habitués du comptoir.'
    },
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
    history: {
      title: 'Histoire · Café Mozart & « Le Troisième Homme »',
      era: '1794 · Cinéma & tradition viennoise',
      intro: 'Fondé en 1794 à deux pas de l’Albertina et rebaptisé Café Mozart en 1929, ce café classique servit de refuge à l’écrivain Graham Greene lorsqu’il écrivit le scénario du film culte « Le Troisième Homme » (1949) sur la Vienne d’après-guerre.',
      points: [
        {
          label: 'Un décor d’après-guerre mythique',
          text: 'Dans le film, la terrasse du Café Mozart et les ruelles alentour incarnent la Vienne occupée par les quatre puissances alliées — une atmosphère qui contraste avec le confort feutré de ses salons actuels.'
        }
      ]
    },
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
    bookingDetail: 'À faire à 13h45 AVANT le château',
    duration: '35 min (13h45–14h20)',
    summary: 'Grand parterre à la française, fontaine de Neptune et perspective impériale sur la Gloriette. Indispensable de jour avant le coucher du soleil.',
    tips: 'Rester sur le grand parterre et devant la fontaine de Neptune pour revenir sans courir à l’entrée à 14h20.',
    highlights: ['Vue dégagée sur la Gloriette', 'Fontaine de Neptune', 'Lumière d’hiver avant 14h30'],
    history: {
      title: 'Histoire · Parc impérial, Fontaine de Neptune & Gloriette',
      era: '1752 – 1780 · Paysage théâtral de Marie-Thérèse',
      intro: 'Redessiné dans les années 1770 par Johann Ferdinand Hetzendorf von Hohenberg sous l’impératrice Marie-Thérèse, le parc prolonge le château sur plus d’un kilomètre en un vaste théâtre baroque à la française.',
      points: [
        {
          label: 'La Gloriette (1775)',
          text: 'Érigée au sommet de la colline en colonnade triomphale dédiée à la « guerre juste » et à la victoire de Kolin (1757) contre la Prusse, elle réutilise en partie les pierres d’un palais Renaissance inachevé (Schloss Neugebäude). Elle servait de salle de petit-déjeuner et de belvédère impérial.'
        },
        {
          label: 'La Fontaine de Neptune (1780)',
          text: 'Sculptée par Wilhelm Beyer au pied de la colline, elle met en scène le dieu des mers apaisant les flots — allégorie classique du bon souverain qui maîtrise le destin de son empire.'
        },
        {
          label: 'Le plus ancien zoo du monde (1752)',
          text: 'Dans la partie ouest du parc, la ménagerie impériale fondée en 1752 par François-Étienne de Lorraine (époux de Marie-Thérèse) est toujours ouverte : c’est le plus vieux zoo du monde encore en activité.'
        }
      ],
      lookFor: 'Depuis le pied de la Fontaine de Neptune, retournez-vous vers le château : l’axe central a été tracé pour encadrer parfaitement la façade jaune entre les deux allées de statues mythologiques.'
    },
    officialUrl: 'https://www.schoenbrunn.at/',
    transitFromPrev: '3 min à pied depuis la cour d’honneur (marché)'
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
    duration: '1h05 (14h30–15h35)',
    summary: 'Résidence d’été des Habsbourg : parcours complet des 40 salles d’apparat (François-Joseph, Sisi, Grande Galerie, salon des Millions) avec audioguide français.',
    tips: 'Sortir vers 15h35–15h40 (rythme soutenu) pour prendre le U4 vers Karlsplatz et rejoindre le Musée Sisi à 16h15.',
    highlights: ['40 salles impériales (Palace Ticket)', 'Grande Galerie des réceptions', 'Audioguide français inclus'],
    history: {
      title: 'Histoire · Le Château de Schönbrunn & les Habsbourg',
      era: '1612 – 1918 · Résidence d’été & UNESCO',
      intro: 'Son nom vient de « Schöner Brunnen » (« belle source »), découverte selon la légende en 1612 par l’empereur Matthias à la chasse. Transformé en résidence d’été monumentale sous Marie-Thérèse (1743–1749), le château compte 1 441 pièces et est classé à l’UNESCO depuis 1996.',
      points: [
        {
          label: 'Le célèbre « jaune Schönbrunn »',
          text: 'Cette teinte ocre dorée, adoptée au XIXe siècle pour évoquer l’or à moindre coût, devint la couleur officielle des palais, gares et bâtiments publics de tout l’Empire austro-hongrois.'
        },
        {
          label: 'Mozart enfant & le salon des Glaces (1762)',
          text: 'À seulement 6 ans, Wolfgang Amadeus Mozart donna ici son premier concert devant la famille impériale — et, dit-on, sauta spontanément sur les genoux de Marie-Thérèse pour l’embrasser.'
        },
        {
          label: 'Napoléon & le Congrès de Vienne',
          text: 'Napoléon Bonaparte y établit son quartier général en 1805 et 1809 ; quelques années plus tard, en 1814–1815, la Grande Galerie de 40 m accueillit les bals fastueux du Congrès de Vienne qui redessina l’Europe.'
        },
        {
          label: 'La fin d’un empire de 640 ans (1918)',
          text: 'L’empereur François-Joseph Ier y naquit en 1830 et y mourut en 1916 dans une chambre d’une sobriété étonnante. Le 11 novembre 1918, dans le Salon Bleu chinois, l’empereur Charles Ier y signa l’acte renonçant aux affaires de l’État.'
        }
      ],
      lookFor: 'Pendant la visite, comparez l’austérité militaire du lit en fer de François-Joseph Ier avec la somptuosité rococo du Salon des Millions (boiseries en bois de rose et miniatures indo-persanes).'
    },
    officialUrl: 'https://www.schoenbrunn.at/',
    transitFromPrev: '3 min à pied en redescendant du grand parterre'
  },
  'schonbrunn-market': {
    id: 'schonbrunn-market',
    name: 'Marché de Noël de Schönbrunn',
    shortName: 'Marché Schönbrunn',
    category: 'market',
    day: 'tue-22',
    order: 3,
    address: 'Ehrenhof, Schloß Schönbrunn, 1130 Wien',
    lat: 48.1856,
    lng: 16.3122,
    hours: '10h00–21h00',
    price: 'Entrée gratuite',
    bookingStatus: 'free',
    bookingDetail: 'De jour avant le parc et le château (ouvert dès 10h00)',
    duration: '45 min (13h00–13h45)',
    summary: 'Cour d’honneur impériale devant le château jaune Marie-Thérèse : sapin monumental, artisanat raffiné et tasses collector.',
    tips: 'Visite avancée de jour avant le château afin d’enchaîner Schönbrunn (14h30) → Musée Sisi (16h15) → Plachutta (18h30).',
    highlights: ['Cour d’honneur devant le château', 'Grand sapin impérial', 'Tasses collector Schönbrunn'],
    history: {
      title: 'Histoire · L’Ehrenhof (Cour d’honneur)',
      era: 'XVIIIe s. · Protocole impérial & Avent',
      intro: 'Le marché de Noël s’installe au cœur de l’Ehrenhof, la vaste cour d’honneur encadrée par les deux ailes basses du palais où s’arrêtaient jadis les carrosses des ambassadeurs et de la noblesse venus saluer la cour d’été.',
      points: [
        {
          label: 'Les obélisques aux aigles dorés',
          text: 'Aux grilles d’entrée, les deux obélisques surmontés d’aigles napoléoniens/impériaux marquent le seuil cérémoniel du domaine — les aigles actuels ont été posés lors de l’occupation par Napoléon en 1805–1809 puis conservés comme trophées d’histoire.'
        },
        {
          label: 'Du marché impérial au Neujahrsmarkt',
          text: 'Créé en 1994 dans ce décor baroque, ce marché met à l’honneur l’artisanat traditionnel autrichien (verre soufflé, bois tourné, céramique) et se prolonge après Noël en marché du Nouvel An.'
        }
      ],
      lookFor: 'Reculez vers le grand portail d’entrée pour embrasser d’un seul regard le grand sapin et toute la façade jaune du château.'
    },
    officialUrl: 'https://www.weihnachtsmarkt-schoenbrunn.at/',
    transitFromPrev: 'U4 Karlsplatz → Schönbrunn (~10 min) + 10 min à pied'
  },
  'sisi-museum': {
    id: 'sisi-museum',
    name: 'Musée Sisi & Appartements impériaux',
    shortName: 'Musée Sisi',
    category: 'museum',
    day: 'tue-22',
    order: 6,
    address: 'Michaelerkuppel, 1010 Wien',
    lat: 48.2066,
    lng: 16.3659,
    hours: 'Mar. 09h00–17h30 (créneau 16h15–16h30)',
    price: '27 € / pers. (54 € pour 2)',
    bookingStatus: 'pending',
    bookingDetail: 'Créneau choisi : 16h15–16h30 (fermeture du musée à 17h30)',
    duration: '1h15 (16h15–17h30)',
    summary: 'Parcours complet au cœur de la Hofburg dédié à la vie d’Élisabeth d’Autriche (Sisi) et aux appartements impériaux de François-Joseph.',
    tips: 'Sortir de Schönbrunn vers 15h35–15h40 → U4 Karlsplatz (~10 min) + 12 min à pied. Après la fermeture à 17h30, 10 min à pied jusqu’à Plachutta (18h30).',
    highlights: ['Objets personnels & portrait de Sisi', 'Appartements impériaux de François-Joseph', 'Argenterie impériale (option rapide ~20 min)'],
    officialUrl: 'https://www.sisimuseum-hofburg.at/',
    transitFromPrev: 'U4 Schönbrunn → Karlsplatz (~10 min) + 12 min à pied'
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
    history: {
      title: 'Histoire · Walfischgasse & le rituel du Tafelspitz',
      era: 'XVIe – XIXe s. · Rue de la Baleine & table impériale',
      intro: 'Dernier dîner au cœur de l’histoire gourmande viennoise, dans une ruelle toute proche des anciens remparts de la porte de Carinthie.',
      points: [
        {
          label: 'Walfischgasse, la « rue de la Baleine »',
          text: 'Son nom vient d’une célèbre auberge du XVIe siècle, « Zum goldenen Walfisch » (À la Baleine d’or), qui suspendait une véritable côte de baleine au-dessus de son enseigne pour attirer les voyageurs.'
        },
        {
          label: 'Le Tafelspitz, plat fétiche de François-Joseph',
          text: 'Cette pointe de culotte de bœuf mijotée longuement au bouillon et servie en rituel (bouillon, os à moelle sur pain noir grillé, viande tendre avec sauce ciboulette et compote de pommes au raifort Apfelkren) était le plat quotidien favori de l’empereur François-Joseph Ier.'
        },
        {
          label: 'La Wiener Schnitzel',
          text: 'Codifiée à Vienne au XIXe siècle, l’authentique Wiener Schnitzel est obligatoirement préparée avec une fine escalope de veau panée et soufflée à la poêle, servie traditionnellement avec un quartier de citron et une salade de pommes de terre tiède.'
        }
      ],
      lookFor: 'Si vous prenez un Tafelspitz, respectez l’ordre viennois : commencez par le bouillon clair en entrée, tartinez la moelle chaude sur le pain noir salé/poivré, puis passez à la viande avec l’Apfelkren.'
    },
    officialUrl: 'https://www.plachutta-oper.at/',
    transitFromPrev: '10 min à pied depuis la Hofburg (Musée Sisi)'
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
        title: 'Hofburg : cours impériales & Bibliothèque nationale',
        badge: 'Fait · Prunksaal',
        badgeType: 'confirmed',
        transitNote: '2 min à pied au bout de Kohlmarkt',
        description: 'Traversée des cours impériales (In der Burg, Heldenplatz, Josefsplatz) et visite de la Bibliothèque nationale (Prunksaal). Le Musée Sisi est décalé à mardi 22 déc. (16h15–16h30).',
        tips: 'Musée Sisi déplacé à mardi 22 déc. à 16h15–16h30 (entre Schönbrunn et Plachutta).',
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
    title: 'Opéra, Schönbrunn (14h30), Musée Sisi (16h15) & Plachutta',
    themeColor: '#1E4D7B',
    summary: 'Matinée sans Albertina : façade de l’Opéra et déjeuner centre, marché et parc de Schönbrunn de jour, château à 14h30 (sortie 15h35), Musée Sisi à 16h15 et dîner confirmé chez Plachutta (18h30).',
    transitSummary: 'U1 (5 min) → U4 Schönbrunn (10 min) → U4 + marche Hofburg → 10 min à pied',
    steps: [
      {
        id: 'tue-opera-lunch',
        placeId: 'staatsoper',
        time: '11h00',
        endTime: '11h20',
        title: 'Wiener Staatsoper (façade extérieure)',
        badge: 'Extérieur uniquement',
        badgeType: 'free',
        transitNote: 'U1 direct Hauptbahnhof → Karlsplatz (5 min) + 3 min à pied',
        description: 'Matinée détendue (sans Albertina). Découverte de la façade néo-Renaissance et des cinq arcades de la loggia (les visites guidées ne sont pas disponibles).',
        tips: 'Belle vue d’ensemble depuis le parvis et la terrasse surélevée d’Albertinaplatz.',
        options: null
      },
      {
        id: 'tue-bitzinger',
        placeId: 'bitzinger',
        time: '11h25',
        endTime: '12h20',
        title: 'Déjeuner centre : Bitzinger, Café Mozart ou boulangeries',
        badge: 'Choix rapide',
        badgeType: 'option',
        transitNote: '1 min à pied sur Albertinaplatz',
        description: 'Déjeuner tranquille avant le métro : Käsekrainer chaude chez Bitzinger, pause assise au Café Mozart ou boulangeries vers Karlsplatz.',
        tips: 'Départ métro U4 Karlsplatz (direction Hütteldorf) à 12h30 pour voir le marché et le parc de Schönbrunn de jour.',
        options: 'tue-lunch-choice'
      },
      {
        id: 'tue-schonbrunn-market',
        placeId: 'schonbrunn-market',
        time: '13h00',
        endTime: '13h45',
        title: 'Marché de Noël de Schönbrunn (de jour)',
        badge: 'Ouvert dès 10h00',
        badgeType: 'free',
        transitNote: 'U4 Karlsplatz → Schönbrunn (~10 min) + 10 min à pied',
        description: 'Balade dans la cour d’honneur avant le château (grand sapin, artisanat, vin chaud) car on file directement au Musée Sisi à la sortie.',
        tips: 'Partir vers le grand parterre du parc à 13h45.',
        options: null
      },
      {
        id: 'tue-schonbrunn-park',
        placeId: 'schonbrunn-park',
        time: '13h45',
        endTime: '14h20',
        title: 'Parc de Schönbrunn & vue Gloriette (de jour)',
        badge: 'Accès libre',
        badgeType: 'free',
        transitNote: '3 min à pied depuis la cour d’honneur',
        description: 'Balade sur le grand parterre et devant la fontaine de Neptune pour profiter de la vue sur la Gloriette avant la tombée de la nuit.',
        tips: 'Revenir vers l’entrée principale à 14h20 pour le créneau strict de 14h30.',
        options: null
      },
      {
        id: 'tue-schonbrunn',
        placeId: 'schonbrunn',
        time: '14h30',
        endTime: '15h35',
        title: 'Château de Schönbrunn (Palace Ticket)',
        badge: 'Confirmé · 84 € TTC',
        badgeType: 'confirmed',
        transitNote: 'Créneau entrée 14h30 – 14h45 (~1h05 rythme soutenu)',
        description: 'Visite impériale des 40 salles (Palace Ticket confirmé, 2 adultes, 42 €/pers.) avec audioguide français inclus.',
        tips: 'IMPORTANT : sortir vers 15h35–15h40 pour prendre le U4 à Schönbrunn → Karlsplatz (~10 min) + 12 min à pied vers la Hofburg.',
        options: null
      },
      {
        id: 'tue-sisi',
        placeId: 'sisi-museum',
        time: '16h15',
        endTime: '17h30',
        title: 'Musée Sisi & Appartements impériaux (Hofburg)',
        badge: 'Créneau 16h15–16h30',
        badgeType: 'alert',
        transitNote: 'U4 Schönbrunn → Karlsplatz (~10 min) + 12 min à pied',
        description: 'Visite décalée depuis dimanche (54 € pour 2) : Musée Sisi et appartements impériaux jusqu’à la fermeture à 17h30 (~1h–1h15).',
        tips: 'Dernière entrée à 16h30. Après la fermeture à 17h30, ~50 min tranquilles avant le dîner (10 min à pied vers Plachutta).',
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
        transitNote: '10 min à pied depuis la Hofburg (via Kohlmarkt / Opéra)',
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
    notes: 'Rouvert le 10 déc. 2026 après 9 mois de travaux. Éviter les gros plats chauds. Si la file dépasse 15–20 min, basculer sur un plan B.',
    historyNote: 'Ouvert en 1876 sous les voûtes néo-Renaissance du Palais Ferstel (1860), ce fut le repaire de Freud, Stefan Zweig, Léon Trotski et Peter Altenberg.'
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
    notes: 'Excellent plan B chic juste avant d’entrer au marché de Noël de Rathausplatz.',
    historyNote: 'Fondé en 1873 sur la Ringstraße toute neuve : c’était le café favori de Sigmund Freud et de Gustav Mahler, et le lieu de rendez-vous des acteurs du Burgtheater voisin.'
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
    notes: 'Ancien fournisseur de la Cour impériale ; superbe pause sucrée à deux pas de l’Opéra.',
    historyNote: 'Maison fondée en 1847 et nommée fournisseur officiel de la Cour impériale (K.u.K. Hofzuckerbäcker) en 1873 ; son salon occupe les pièces d’apparat du Palais Todesco (1864).'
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
    notes: 'Position ultra pratique entre l’Opéra, Karlsplatz et le Naschmarkt.',
    historyNote: 'Inauguré en 1899 sur un dessin radicalement épuré d’Adolf Loos (surnommé « Café Nihilismus »), il réunissait Gustav Klimt, Egon Schiele, Oskar Kokoschka et les artistes de la Sécession.'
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
    notes: 'Beaucoup moins de file touristique que le Café Central, atmosphère authentique.',
    historyNote: 'Ouvert en 1861, c’est le plus ancien café de la Ringstraße encore en activité ; son décor de boiseries et miroirs a survécu depuis l’ère de François-Joseph.'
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
    notes: 'Meilleur repli si la file du Café Central est trop longue : pile sur le chemin de Rathausplatz.',
    historyNote: 'Installé dans la cour paisible du Schottenstift, l’abbaye bénédictine fondée en 1155 par des moines irlandais (appelés « Scoti » au Moyen Âge, d’où le nom de la rue).'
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
    notes: 'Tout proche de la sortie du Prunksaal, ambiance viennoise pur jus.',
    historyNote: 'Fondé en 1921 dans la Stallburggasse (à deux pas des écuries impériales), ce café littéraire sans prétention était le QG de l’écrivain autrichien Thomas Bernhard.'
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
    notes: 'Parfait pour un café rapide ou un arrêt chaleureux en fin de journée.',
    historyNote: 'Ouvert en 1939 par Leopold et Josefine Hawelka, devenu après 1945 le bastion bohème des artistes et écrivains viennois — célèbre pour ses Buchteln chaudes sorties du four le soir.'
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
    notes: 'Même si le salon est plein, le guichet Kaiserschmarrn à emporter permet d’en partager un tout chaud sur Kohlmarkt.',
    historyNote: 'Fondée en 1786 et installée au 14 Kohlmarkt depuis 1888, la confiserie Demel fournissait les desserts de la Hofburg (dont les violettes confites adorées par l’impératrice Sisi).'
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
    label: 'QR codes Belvédère (lun. 12h15), Schönbrunn (mar. 14h30) & Musée Sisi (mar. 16h15)',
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
