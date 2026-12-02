'use strict';

const STORE_KEY = 'indonesien-reiseplan-v1';

// ---------- Icons (schlanke Linien-Icons, übernehmen die Textfarbe) ----------
const ICONS = {
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  boat: '<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.9 5.3 2.8 7.8"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',
  train: '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
  bus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
  scooter: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-1.8 5.4a2 2 0 0 1-1.3 1.3L7.8 16.2l1.8-5.4a2 2 0 0 1 1.3-1.3z"/>',
  bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
  pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  pencil: '<path d="M21.2 6.8a1 1 0 0 0-4-4L3.8 16.2a2 2 0 0 0-.5.8L2 21.4a.5.5 0 0 0 .6.6l4.4-1.3a2 2 0 0 0 .8-.5z"/><path d="m15 5 4 4"/>'
};
function ic(name) {
  return `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}
const plc = p => esc(p).replace('✈', ic('plane'));
const stripEmoji = s => String(s).replace(/\p{Extended_Pictographic}️?\s*/gu, '');

const TRANSPORT = {
  none:    { label: '— keine Reise —', icon: '',   color: '#94a3b8' },
  flight:  { label: 'Flug',            icon: ic('plane'), color: '#e8372b', dash: '8 8' },
  train:   { label: 'Zug',             icon: ic('train'), color: '#2563eb' },
  bus:     { label: 'Bus / Shuttle',   icon: ic('bus'), color: '#7c3aed' },
  car:     { label: 'Auto / Fahrer',   icon: ic('car'), color: '#1630f4' },
  boat:    { label: 'Boot / Fähre',    icon: ic('boat'), color: '#3d8bff', dash: '0.1 10', dots: true },
  scooter: { label: 'Roller',          icon: ic('scooter'), color: '#65a30d' },
  other:   { label: 'Sonstiges',       icon: ic('compass'), color: '#64748b' }
};

// ---------- Daten ----------

function uid() { return Math.random().toString(36).slice(2, 10); }

const DEFAULT_START = '2027-07-01';

// Route (27 Tage): Jakarta → Orang-Utans (Borneo) → Yogyakarta (Borobudur, Prambanan) → Flores (Komodo) → Lombok (Süd) → Gili Air → Bali (Ubud mit Sidemen als Ausflug) → Rückflug ab Denpasar
// Ausflugsziele ohne eigenen Tag: erscheinen als unnummerierte Pins beim Spot (Lagen ungefähr)
// Index = Tag - 1; [Name, Breite, Länge]
const PINS = {
  5:  [['Jomblang-Höhle', -8.0256, 110.6489]],
  11: [['Rinca (Komodowarane)', -8.6417, 119.7083]],
  12: [['Padar', -8.6528, 119.5819], ['Pink Beach', -8.5990, 119.4967]],
  14: [['Tanjung Aan', -8.9026, 116.3345]],
  15: [['Selong Belanak', -8.8667, 116.1667], ['Gua Sumur (Fledermaushöhle)', -8.8700, 116.2750]],
  16: [['Benang Kelambu Wasserfall', -8.4890, 116.3880]],
  19: [['Gili Meno', -8.3517, 116.0575]],
  22: [['Muttertempel Besakih', -8.3741, 115.4513]],
  23: [['Tegallalang Reisterrassen', -8.4312, 115.2793], ['Tirta Empul', -8.4153, 115.3153], ['Gunung Kawi', -8.4366, 115.3211]]
};

function sampleTrip(start = DEFAULT_START) {
  const P = {
    jakarta:   ['Jakarta ✈', -6.1256, 106.6559],
    tputing:   ['Tanjung Puting (Borneo)', -2.7600, 111.9200],
    pbun:      ['Pangkalan Bun', -2.6860, 111.6250],
    yogya:     ['Yogyakarta', -7.7956, 110.3695],
    lombokSued:['Lombok-Süd (Kuta)', -8.8953, 116.2767],
    borobudur: ['Borobudur', -7.6079, 110.2038],
    prambanan: ['Prambanan', -7.7520, 110.4915],
    ubud:      ['Ubud, Bali', -8.5069, 115.2625],
    sidemen:   ['Sidemen, Bali', -8.4720, 115.4480],
    giliair:   ['Gili Air', -8.3577, 116.0820],
    lbj:       ['Labuan Bajo', -8.4964, 119.8877],
    komodo:    ['Komodo-Nationalpark', -8.6000, 119.5200],
    dps:       ['Denpasar ✈', -8.7482, 115.1675]
  };
  // [Ort, Aktivitäten, Unterkunft, Status, Notizen, Tagesausflug?] – Anreise (Verkehrsmittel, Dauer) steht in TRAVEL_TIMES
  const plan = [
    ['jakarta', 'Ankunft, ankommen und ausschlafen', 'Hotel am Flughafen CGK', 'open', 'Der Weiterflug nach Pangkalan Bun geht meist am Vormittag – ein Hotel am Flughafen spart Stress.'],
    ['pbun', 'Ankunft in Pangkalan Bun, Auto zum Hafen Kumai, Einschiffen auf den Klotok\nKlotok-Tour Tag 1: Fahrt auf dem Sekonyer-Fluss\nFütterung im Camp Tanjung Harapan\nNasenaffen am Ufer bei Sonnenuntergang', 'Auf dem Klotok (Schlafen an Deck mit Moskitonetz)', 'open', 'Klotok-Tour 3 Tage / 2 Nächte – 1–2 Monate vorher buchen (Juli ist Hochsaison). Guide, Koch und Parkgebühren meist inklusive.'],
    ['tputing', 'Klotok-Tour Tag 2: Fütterung Pondok Tanggui\nCamp Leakey: Orang-Utans, Dschungelwanderung\nGlühwürmchen am Fluss', 'Auf dem Klotok', 'open', 'Tagesausflug ab Pangkalan Bun (Klotok-Tour).', true],
    ['tputing', 'Klotok-Tour Tag 3: letzter Morgen am Fluss, Vögel & Gibbons\nMittags zurück nach Kumai, Auto nach Pangkalan Bun', 'Hotel in Pangkalan Bun', 'open', 'Für den Flug am nächsten Morgen: Flughafen liegt nur wenige Minuten entfernt.', true],
    ['yogya', 'Ankunft in Yogyakarta, einchecken\nAbends Streetfood (Gudeg probieren)', 'Hotel in Prawirotaman, Yogyakarta', 'open', ''],
    ['yogya', 'Jomblang-Höhle (Lichtstrahl gegen Mittag)\nAlternativ: ausruhen nach der Borneo-Tour, Malioboro oder Kraton (Sultanspalast)', 'Hotel in Prawirotaman, Yogyakarta', 'open', 'Jomblang-Höhle früh buchen (begrenzte Plätze, Lichtstrahl nur gegen Mittag). Tage noch nicht endgültig aufgeteilt – durch den Wegfall von Bromo und der Zugfahrt ist hier ein Tag frei geworden.'],
    ['yogya', 'Wasserschloss Taman Sari\nBatik-Workshop\nAlternativ: Merapi-Jeeptour am Vulkan (früh starten)', 'Hotel in Prawirotaman, Yogyakarta', 'open', ''],
    ['borobudur', 'Sonnenaufgang vom Setumbu-Hügel mit Blick auf Borobudur\nBorobudur-Tempel mit Guide\nFahrradtour durch die Dörfer', 'Hotel in Prawirotaman, Yogyakarta', 'open', 'Tickets für den Aufstieg auf den Tempel vorab online buchen – begrenztes Tageskontingent, feste Zeitfenster. Für den Sonnenaufgang früh los (ca. 1 h Fahrt) – alternativ eine Nacht nahe Borobudur.', true],
    ['prambanan', 'Prambanan-Tempelanlage\nPlaosan- und Sewu-Tempel\nSonnenuntergang am Ratu Boko\nRamayana-Ballett vor Prambanan', 'Hotel in Prawirotaman, Yogyakarta', 'open', 'Ramayana-Ballett läuft in der Trockenzeit auf der Freilichtbühne – Spieltage vorher prüfen und Tickets reservieren.', true],
    ['lbj', 'Reisetag: Weiterflug nach Labuan Bajo, einchecken\nSonnenuntergang vom Hügel über dem Hafen', 'Hotel in Labuan Bajo', 'open', 'Ankunft je nach Flug am Nachmittag oder Abend – abends nichts Großes vorhaben.'],
    ['lbj', 'Tauchen oder Schnorcheln, Rangko-Höhle oder ruhiger Tag\nPuffer vor der Bootstour', 'Hotel in Labuan Bajo', 'open', 'Optional: Tagesausflug zur Rangko-Höhle.'],
    ['komodo', 'Bootstour Tag 1: Kelor-Insel\nRinca: Komodowarane mit Ranger\nFlughunde bei Sonnenuntergang an der Kalong-Insel', 'An Bord (Kabine auf dem Phinisi)', 'open', 'Nationalpark-Gebühren vorab klären (oft nicht im Tourpreis). Juli/August: früh buchen.', true],
    ['komodo', 'Sonnenaufgang auf Padar\nPink Beach\nKomodo-Insel: Warane\nManta Point & Taka Makassar', 'An Bord (Kabine auf dem Phinisi)', 'open', '', true],
    ['komodo', '🏖️ Strandtag: Schnorcheln und Baden an einer Insel (z. B. Kanawa oder Kelor)\nAbends zurück nach Labuan Bajo', 'Hotel in Labuan Bajo', 'open', 'Phinisi-Tour 3 Tage / 2 Nächte statt 2 Tage / 1 Nacht buchen.', true],
    ['lombokSued', 'Ankunft in Lombok-Süd\n🏖️ Strandtag 1: Tanjung Aan\nSonnenuntergang am Strand', 'Unterkunft in Kuta Lombok', 'open', 'Strände und Unterkunft noch auswählen.'],
    ['lombokSued', '🏖️ Strandtag 2: Selong Belanak, Surfkurs für Anfänger möglich\nGua Sumur (Fledermaushöhle) mit Lichtstrahlen gegen Mittag, Fledermäuse fliegen gegen 18 Uhr aus', 'Unterkunft in Kuta Lombok', 'open', 'Gua Sumur liegt etwa 10 Minuten von Kuta, gehört zum Höhlensystem Goa Bangkang. Feste Schuhe, es riecht stark nach Fledermäusen.'],
    ['lombokSued', 'Ausflug zum Wasserfall Benang Kelambu (Vorhang-Wasserfall) und Benang Stokel am Fuß des Rinjani\nAbends Strand und Sonnenuntergang', 'Unterkunft in Kuta Lombok', 'open', 'Etwa 1½ h Fahrt je Strecke, am besten mit Fahrer; geführte Tagestouren ab Kuta gibt es auch. Eintritt für beide Wasserfälle zusammen.'],
    ['giliair', '🏖️ Strandtag 1: ankommen, Strand, Sonnenuntergang', 'Bungalow am Strand, Gili Air', 'open', 'Keine Autos auf den Gilis – Fahrrad oder zu Fuß.'],
    ['giliair', '🏖️ Strandtag 2: Schnorcheln mit Meeresschildkröten', 'Bungalow am Strand, Gili Air', 'open', ''],
    ['giliair', '🏖️ Strandtag 3: Rad- oder Schnorchelausflug nach Gili Meno', 'Bungalow am Strand, Gili Air', 'open', ''],
    ['giliair', '🏖️ Strandtag 4: Strand, Yoga oder Massage, Sonnenuntergang\nVorbereitung für das Speedboat am nächsten Morgen', 'Bungalow am Strand, Gili Air', 'open', ''],
    ['ubud', 'Ankommen in Ubud nach der Bootsfahrt, Spaziergang durch Ubud\nAbendessen mit Blick auf die Reisfelder', 'Unterkunft in Ubud (gern mit Pool)', 'open', ''],
    ['sidemen', 'Reisfelder-Wanderung im Sidemen-Tal\nMuttertempel Besakih (optional)', 'Unterkunft in Ubud', 'open', 'Ruhiges Tal im Osten Balis, Tagesausflug ab Ubud.', true],
    ['ubud', 'Reisterrassen Tegallalang\nWassertempel Tirta Empul\nGunung Kawi', 'Unterkunft in Ubud', 'open', ''],
    ['ubud', 'Affenwald, Ubud-Palast\nBalinesischer Kochkurs', 'Unterkunft in Ubud', 'open', ''],
    ['ubud', 'Campuhan Ridge Walk zum Sonnenuntergang\nAbends Legong- oder Kecak-Tanz\nLetzter Abend: Abschiedsessen, Sachen packen', 'Unterkunft in Ubud', 'open', ''],
    ['dps', 'Rückflug', '', 'none', '']
  ];
  const base = parseDate(start);
  const trip = {
    title: 'Indonesien',
    days: plan.map(([k, activities, hotel, hotelStatus, notes, dayTrip], i) => {
      const [place, lat, lng] = P[k];
      return { id: uid(), date: toIso(new Date(base.getFullYear(), base.getMonth(), base.getDate() + i)),
               place, lat, lng, activities, transport: 'none', travel: '', duration: '', hotel, hotelStatus, hotelNote: '', notes,
               ...(dayTrip ? { dayTrip: true } : {}) };
    })
  };
  Object.entries(PINS).forEach(([i, list]) => { if (trip.days[i]) trip.days[i].pins = list.map(([name, lat, lng]) => ({ name, lat, lng })); });
  applyTravelTimes(trip);
  return trip;
}

// Recherchierte Reisezeiten je Tag (Stand Nov. 2026, Richtwerte – Fahrpläne vor Buchung prüfen)
// [Verkehrsmittel, Strecke, Dauer, Zusatznotiz]
const PLAN_VERSION = 16;
const OLD_FLIGHT_NOTES = /^(Gabelflug buchen|Alternativen: Qatar|Ankunft in Hamburg|Zugzeiten|Nur wenige Direktfl|Laut Aggregatoren)/;
const TRAVEL_TIMES = [
  ['flight', 'Hamburg → Dubai → Jakarta (CGK) mit Emirates, Abflug am Vortag', 'ca. 18–19 h inkl. Umstieg',
   'Gabelflug buchen: hin nach Jakarta, zurück ab Bali. Emirates fliegt ab Hamburg zweimal täglich nonstop nach Dubai (ca. 6 h) und von dort weiter nach Jakarta und Bali.'],
  ['flight', 'CGK → Pangkalan Bun (PKN) mit Batik Air oder NAM Air, Auto zum Hafen Kumai, dann mit dem Klotok flussaufwärts', 'ca. 1¼ h Flug + 20 min Auto', ''],
  ['none', '', '', ''],
  ['boat', 'Klotok zurück nach Kumai, Auto nach Pangkalan Bun', 'ca. 2 h Boot + 20 min Auto', ''],
  ['flight', 'PKN → Yogyakarta (YIA) mit Batik Air oder NAM Air, 1 Umstieg (meist Jakarta)', 'ca. 6–9 h inkl. Umstieg',
   'Kein Nonstop-Flug PKN–YIA (ab Pangkalan Bun nur Direktflüge nach Jakarta, Semarang und Surabaya). Früh fliegen (Abflug ca. 8 Uhr), dann ist man am Nachmittag in Yogyakarta.'],
  ['none', '', '', ''],
  ['none', '', '', ''],
  ['car', 'Tagesausflug: Fahrer Yogyakarta → Borobudur und zurück', 'ca. 1 h je Strecke', ''],
  ['car', 'Tagesausflug: Fahrer Yogyakarta → Prambanan und zurück', 'ca. 30 min je Strecke', ''],
  ['flight', 'Yogyakarta (YIA) → Denpasar (DPS) oder Jakarta (CGK), dann Weiterflug nach Labuan Bajo (LBJ)', 'ca. 5–8 h inkl. Umstieg (Richtwert)',
   'Kein Nonstop-Flug YIA–LBJ, aber beide Teilstrecken sind Direktflüge (z. B. über DPS oder CGK; CGK–LBJ ca. 2 h 20 min). Besser ein durchgehendes Ticket buchen; bei zwei getrennten Tickets mindestens 3 h Umstiegspuffer. Flores liegt 1 Stunde vor Java.'],
  ['none', '', '', ''],
  ['boat', 'Phinisi-Boot ab Hafen Labuan Bajo (3 Tage / 2 Nächte)', '', ''],
  ['none', '', '', ''],
  ['none', '', '', ''],
  ['flight', 'LBJ → Lombok (LOP) mit Wings Air, dann Fahrer nach Kuta Lombok', 'ca. 1¼ h Flug + 30–45 min Auto',
   'Nur Wings Air fliegt LBJ–LOP nonstop (laut Fahrplänen etwa 2× täglich, Abflüge z. B. gegen 9:30 und 12:45 Uhr) – Zeiten für Juli prüfen. Gilt auch in der Gegenrichtung.'],
  ['none', '', '', ''],
  ['car', 'Tagesausflug: Fahrer Kuta Lombok → Benang Kelambu und zurück', 'ca. 1½ h je Strecke (Richtwert)', ''],
  ['boat', 'Fahrer Kuta Lombok → Bangsal, Boot → Gili Air', 'ca. 3 h Auto + ca. 20 min Boot (Richtwert)',
   'Öffentliche Boote ab Bangsal fahren meist nur bis ca. 16 Uhr – früh los. Alternative: privater Transfer mit Auto und Speedboat.'],
  ['none', '', '', ''],
  ['none', '', '', ''],
  ['none', '', '', ''],
  ['boat', 'Speedboat Gili Air → Padang Bai (Bali), dann Fahrer nach Ubud', 'ca. 1½–2½ h Boot + ca. 1–1½ h Auto (Richtwert)',
   'Mehrere Anbieter fahren täglich (z. B. BlueWater Express, Gili Gili, Semaya One), meist vormittags bis mittags – Zeiten prüfen und vorab buchen. Die Überfahrt kann ruppig sein: Tabletten gegen Seekrankheit mitnehmen; Verspätungen von über einer Stunde kommen vor. Transfer ab Padang Bai nach Ubud vorab buchen.'],
  ['car', 'Tagesausflug: Fahrer Ubud → Sidemen und zurück', 'ca. 1 h je Strecke', ''],
  ['car', 'Fahrer für den Tag', '', ''],
  ['none', '', '', ''],
  ['none', '', '', ''],
  ['car', 'Fahrer Ubud → Flughafen DPS, dann DPS → Dubai → Hamburg mit Emirates', 'ca. 1½–2 h Auto, danach ca. 19 h Flug inkl. Umstieg',
   'Ankunft in Hamburg meist am Folgetag. Abflugzeit prüfen und Abfahrt in Ubud entsprechend früh planen.']
];

function applyTravelTimes(trip) {
  const days = [...trip.days].sort((a, b) => a.date.localeCompare(b.date));
  if (days.length !== TRAVEL_TIMES.length) return;
  days.forEach((d, i) => {
    const [transport, travel, duration, note] = TRAVEL_TIMES[i];
    d.transport = transport; d.travel = travel; d.duration = duration;
    // veraltete Hinweise entfernen, dann aktuelle Notiz anhängen
    const kept = (d.notes || '').split('\n').filter(l => l.trim() && !OLD_FLIGHT_NOTES.test(l.trim()));
    if (note && !kept.includes(note)) kept.push(note);
    d.notes = kept.join('\n');
  });
  trip.planVersion = PLAN_VERSION;
}

let state;
let selectedId = null;
let editingId = null;

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s && Array.isArray(s.days) && s.title !== 'Indonesien 2027 (Beispiel)') {
      if ((s.title === 'Indonesien – 4 Wochen' || s.title === 'Indonesien') && (s.planVersion || 1) < PLAN_VERSION) {
        // Route wurde neu geplant (Flores vor Lombok, Bali am Schluss): alten Plan sichern, neuen mit gleichem Startdatum anlegen
        try { localStorage.setItem(STORE_KEY + '-backup', JSON.stringify(s)); } catch (e) {}
        const first = [...s.days].map(d => d.date).sort()[0];
        return sampleTrip(first || DEFAULT_START);
      }
      if (s.title === 'Indonesien – 4 Wochen') s.title = 'Indonesien';
      return s;
    }
  } catch (e) {}
  return sampleTrip();
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
}
function sortedDays() {
  return [...state.days].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
}
function hasCoords(d) { return Number.isFinite(d.lat) && Number.isFinite(d.lng); }

// Aufeinanderfolgende Tage am selben Ort = ein Stopp (ein Marker).
// Tagesausflüge (dayTrip) gehören zum Stopp davor und bekommen keine eigene Nummer.
function buildStops(days) {
  const stops = [];
  for (const d of days) {
    const last = stops[stops.length - 1];
    if (d.dayTrip && last) { last.days.push(d); (last.trips = last.trips || []).push(d); continue; }
    const same = last && (
      (hasCoords(d) && hasCoords(last) && Math.abs(d.lat - last.lat) < 1e-4 && Math.abs(d.lng - last.lng) < 1e-4) ||
      (!hasCoords(d) && !hasCoords(last) && d.place.trim().toLowerCase() === last.place.trim().toLowerCase())
    );
    if (same) last.days.push(d);
    else stops.push({ place: d.place, lat: d.lat, lng: d.lng, days: [d] });
  }
  let n = 0;
  for (const s of stops) {
    s.num = hasCoords(s) ? ++n : null;
    s.pins = s.days.flatMap(d => (d.pins || []).filter(hasCoords).map(p => ({ ...p, day: d })));
  }
  return stops;
}

// ---------- Hilfen ----------

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
const parseDate = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const toIso = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
const dayDiff = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 864e5);
const fmt = (iso, opts) => parseDate(iso).toLocaleDateString('de-DE', opts);
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };

// ---------- Liste ----------

function renderSummary(days, stops) {
  const el = $('#summary');
  if (!days.length) { el.innerHTML = ''; return; }
  const first = days[0].date, last = days[days.length - 1].date;
  const places = new Set(stops.map(s => s.place.trim().toLowerCase())).size;
  const until = Math.max(0, dayDiff(toIso(new Date()), first));
  el.innerHTML = `
    <div class="stat"><b>${dayDiff(first, last) + 1}</b><span>Tage</span></div>
    <div class="stat"><b>${places}</b><span>Orte</span></div>
    <div class="range">${fmt(first, { day: 'numeric', month: 'long' })} – ${fmt(last, { day: 'numeric', month: 'long', year: 'numeric' })}${until ? ` · noch ${until} Tage bis zur Abreise` : ''}</div>`;
}

function dayCard(d, first) {
  const t = TRANSPORT[d.transport] || TRANSPORT.none;
  const acts = (d.activities || '').split('\n').map(s => s.trim()).filter(Boolean);
  const hotelTag = d.hotelStatus === 'booked' ? '<span class="tag booked">gebucht</span>'
                 : d.hotelStatus === 'open' ? '<span class="tag open">offen</span>' : '';
  const li = document.createElement('li');
  li.className = 'day' + (d.id === selectedId ? ' selected' : '');
  li.dataset.id = d.id;
  li.innerHTML = `
    <div class="date-badge">
      <div class="wd">${fmt(d.date, { weekday: 'short' })}</div>
      <div class="dn">${parseDate(d.date).getDate()}</div>
      <div class="mo">${fmt(d.date, { month: 'short' })}</div>
    </div>
    <div>
      <h3>${plc(d.place || 'Ohne Ort')}<small>Tag ${dayDiff(first, d.date) + 1}</small>${d.dayTrip ? '<span class="tag trip">Tagesausflug</span>' : ''}${hasCoords(d) ? '' : '<span class="tag nomap">nicht auf Karte</span>'}</h3>
      ${acts.length ? `<ul>${acts.map(a => `<li>${esc(stripEmoji(a))}</li>`).join('')}</ul>` : ''}
      <div class="meta">
        ${d.transport !== 'none' || d.travel ? `<div><span class="ico">${t.icon || ic('compass')}</span><span>${esc(d.transport !== 'none' ? t.label : '')}${d.transport !== 'none' && d.travel ? ': ' : ''}${linkify(d.travel)}${d.duration ? ` <span class="tag dur">${ic('clock')} ${esc(d.duration)}</span>` : ''}</span></div>` : ''}
        ${d.hotelStatus !== 'none' ? `<div><span class="ico">${ic('bed')}</span><span>${esc(d.hotel || 'Unterkunft')}${hotelTag}${d.hotelNote ? ` · ${linkify(d.hotelNote)}` : ''}</span></div>` : ''}
      </div>
      ${(d.pins || []).length ? `<div class="pins-line">${ic('pin')} Ausflugsziele: ${d.pins.map(p => esc(p.name)).join(' · ')}</div>` : ''}
      ${d.notes ? `<div class="notes">${linkify(d.notes)}</div>` : ''}
    </div>
    <button class="edit-btn" aria-label="Bearbeiten" data-edit="${d.id}">${ic('pencil')}</button>`;
  return li;
}

// Fotostreifen + Highlights zu einem Ort
function placeInfoCard(place) {
  const info = typeof PLACE_INFO !== 'undefined' && PLACE_INFO[place];
  if (!info) return null;
  const li = document.createElement('li');
  li.className = 'stop-info';
  li.innerHTML = `
    ${info.images.length ? `<div class="gallery">${info.images.map((im, i) =>
      `<figure><img src="${esc(im.file)}" alt="${esc(im.caption)}" loading="lazy" data-lb="${esc(place)}" data-i="${i}"><figcaption>${esc(im.caption)}</figcaption></figure>`).join('')}</div>` : ''}
    <p class="info-sum">${esc(info.summary)}</p>
    <ul class="highlights">${info.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>`;
  return li;
}

function renderList() {
  const days = sortedDays();
  const stops = buildStops(days);
  renderSummary(days, stops);
  const list = $('#dayList');
  list.innerHTML = '';
  $('#empty').hidden = days.length > 0;
  const shownPlaces = new Set();
  for (const s of stops) {
    const head = document.createElement('li');
    head.className = 'stop-head';
    const n = s.days.length;
    const nt = (s.trips || []).length;
    head.innerHTML = `${s.num ? `<span class="pin">${s.num}</span>` : ''}<span class="stop-text"><span class="stop-name">${plc(s.place || 'Ohne Ort')}</span><span class="stop-meta">${n} ${n === 1 ? 'Tag' : 'Tage'}${nt ? ` · davon ${nt} ${nt === 1 ? 'Tagesausflug' : 'Tagesausflüge'}` : ''}</span></span>`;
    list.appendChild(head);
    // Fotos und Highlights nur beim ersten Besuch eines Ortes zeigen
    const info = shownPlaces.has(s.place) ? null : placeInfoCard(s.place);
    if (info) { list.appendChild(info); shownPlaces.add(s.place); }
    for (const d of s.days) {
      if (d.dayTrip && !shownPlaces.has(d.place)) {
        const ti = placeInfoCard(d.place);
        if (ti) { list.appendChild(ti); shownPlaces.add(d.place); }
      }
      list.appendChild(dayCard(d, days[0].date));
    }
  }
}

// ---------- Karte ----------

let map, markerLayer, routeLayer, tripLayer, markers = {};

function initMap() {
  map = L.map('map', { zoomControl: false, zoomSnap: 0.25 }).setView([-7.5, 113], 5);
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  // Trackpad-Pinch am Desktop: eigener, direkter Zoom statt Leaflets gedämpftem Mausrad-Zoom.
  // Chrome/Edge senden Pinch als wheel mit ctrlKey, Safari als gesturestart/-change.
  // Touch-Pinch auf dem Handy bleibt unverändert (Leaflet-Standard).
  const WHEEL_ZOOM_PER_PX = 0.06;   // Zoomstufen pro Pixel deltaY (größer = schneller)
  const GESTURE_ZOOM_GAIN = 3;      // Safari: Zoomstufen pro Verdopplung des Fingerabstands
  const mapBox = map.getContainer();
  // Flackerfrei: wie Leaflets eigener Touch-Pinch nur _move mit pinch-Flag (Kacheln bleiben
  // stehen, bis die Geste endet), höchstens einmal pro Frame, am Ende einmal _moveEnd.
  let pz = null, pzTime = 0, pzActive = false, pzEndTimer = null, pzPoint = null, pzRaf = 0;
  const clampZoom = z => Math.min(map.getMaxZoom(), Math.max(map.getMinZoom(), z));
  const applyZoom = () => {
    pzRaf = 0;
    if (pz === null || !pzPoint) return;
    const zoom = pz, point = pzPoint;
    const half = map.getSize().divideBy(2);
    const offset = point.subtract(half).multiplyBy(1 - 1 / map.getZoomScale(zoom, map.getZoom()));
    const center = map.containerPointToLatLng(half.add(offset));
    map._move(center, zoom, { pinch: true });
  };
  const pinchTo = (point, zoom) => {
    if (!pzActive) { pzActive = true; map._stop(); map._moveStart(true, false); }
    pz = clampZoom(zoom); pzPoint = point;
    if (!pzRaf) pzRaf = requestAnimationFrame(applyZoom);
    clearTimeout(pzEndTimer);
    pzEndTimer = setTimeout(() => {
      if (pzRaf) { cancelAnimationFrame(pzRaf); applyZoom(); }
      pzActive = false; pz = null;
      map._moveEnd(true);
    }, 150);
  };
  const pointOf = e => map.mouseEventToContainerPoint(e);
  mapBox.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault(); e.stopPropagation();
    const now = performance.now();
    if (pz === null || now - pzTime > 250) pz = map.getZoom();
    pzTime = now;
    const unit = e.deltaMode === 1 ? 16 : 1;
    pinchTo(pointOf(e), pz - e.deltaY * unit * WHEEL_ZOOM_PER_PX);
  }, { capture: true, passive: false });
  let gStart = 0;
  mapBox.addEventListener('gesturestart', e => { e.preventDefault(); gStart = map.getZoom(); }, { passive: false });
  mapBox.addEventListener('gesturechange', e => {
    e.preventDefault();
    pinchTo(pointOf(e), gStart + Math.log2(e.scale) * GESTURE_ZOOM_GAIN);
  }, { passive: false });
  mapBox.addEventListener('gestureend', e => e.preventDefault(), { passive: false });
  routeLayer = L.layerGroup().addTo(map);
  map.on('popupopen', wirePopup);
  markerLayer = L.layerGroup().addTo(map);
  tripLayer = L.layerGroup().addTo(map);
}

function renderMap(fit) {
  markerLayer.clearLayers();
  routeLayer.clearLayers();
  tripLayer.clearLayers();
  markers = {};
  const days = sortedDays();
  const stops = buildStops(days).filter(hasCoords);
  const used = new Set();

  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1], b = stops[i];
    const t = TRANSPORT[b.days[0].transport] || TRANSPORT.other;
    used.add(b.days[0].transport);
    L.polyline([[a.lat, a.lng], [b.lat, b.lng]], {
      color: t.color, weight: t.dots ? 6 : 4, opacity: .85, dashArray: t.dash || null, lineCap: t.dots ? 'round' : 'butt'
    }).bindTooltip(`${t.icon} ${plc(a.place)} → ${plc(b.place)}${b.days[0].travel ? '<br>' + esc(b.days[0].travel) : ''}${b.days[0].duration ? '<br>' + ic('clock') + ' ' + esc(b.days[0].duration) : ''}`, { sticky: true })
      .addTo(routeLayer);
  }

  for (const s of stops) {
    const active = s.days.some(d => d.id === selectedId && !d.dayTrip);
    const icon = L.divIcon({
      className: '', iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28],
      html: `<div class="marker${active ? ' active' : ''}"><span>${s.num}</span></div>`
    });
    const m = L.marker([s.lat, s.lng], { icon, zIndexOffset: active ? 1000 : 0 })
      .bindPopup(() => stopPopup(s, days[0].date), { maxWidth: 320, minWidth: 240, autoPanPadding: [20, 20] })
      .on('click', () => selectDay(s.days[0].id, { fromMap: true }))
      .addTo(markerLayer);
    m.stop = s;
    for (const d of s.days) markers[d.id] = m;

    // Ausflugsziele ohne eigenen Tag: unnummerierte Pins, gestrichelt mit dem Stopp verbunden
    for (const p of s.pins) {
      L.polyline([[s.lat, s.lng], [p.lat, p.lng]], { color: '#000000', weight: 2, opacity: .7, dashArray: '3 6', interactive: false }).addTo(tripLayer);
      const on = p.day.id === selectedId;
      const pi = L.divIcon({ className: '', iconSize: [24, 24], iconAnchor: [12, 24], popupAnchor: [0, -22],
        html: `<div class="marker trip${on ? ' active' : ''}"><span></span></div>` });
      const pm = L.marker([p.lat, p.lng], { icon: pi, zIndexOffset: on ? 900 : 0 })
        .bindTooltip(esc(p.name))
        .bindPopup(() => pinPopup(p, s, days[0].date), { maxWidth: 280, minWidth: 200, autoPanPadding: [20, 20] })
        .addTo(tripLayer);
      pm.pinDay = p.day;
    }

    // Tagesausflüge: unnummerierte Pins, gestrichelt mit dem Stopp verbunden (mehrtägige Ausflüge an einem Ort = ein Pin)
    const groups = [];
    for (const d of s.trips || []) {
      if (!hasCoords(d)) continue;
      const g = groups.find(x => x[0].place === d.place);
      if (g) g.push(d); else groups.push([d]);
    }
    for (const g of groups) {
      const d = g[0];
      L.polyline([[s.lat, s.lng], [d.lat, d.lng]], { color: '#000000', weight: 2, opacity: .7, dashArray: '3 6', interactive: false }).addTo(tripLayer);
      const on = g.some(x => x.id === selectedId);
      const ti = L.divIcon({ className: '', iconSize: [24, 24], iconAnchor: [12, 24], popupAnchor: [0, -22],
        html: `<div class="marker trip${on ? ' active' : ''}"><span></span></div>` });
      const tm = L.marker([d.lat, d.lng], { icon: ti, zIndexOffset: on ? 900 : 0 })
        .bindTooltip(`Ausflug: ${esc(d.place)}${g.length > 1 ? ` (${g.length} Tage)` : ''}`)
        .bindPopup(() => tripPopup(g, s, days[0].date), { maxWidth: 300, minWidth: 220, autoPanPadding: [20, 20] })
        .on('click', () => selectDay(d.id, { fromMap: true }))
        .addTo(tripLayer);
      tm.tripDay = d; tm.tripDays = g;
      for (const x of g) markers[x.id] = tm;
    }
  }

  const LEGEND_LABEL = { flight: 'Flug', boat: 'Boot', car: 'Auto' };
  $('#legend').innerHTML = Object.keys(LEGEND_LABEL).filter(k => used.has(k)).map(k => {
    const t = TRANSPORT[k];
    return `<span><i style="border-color:${t.color};border-top-style:${t.dots ? 'dotted' : t.dash ? 'dashed' : 'solid'}"></i>${LEGEND_LABEL[k]}</span>`;
  }).join('');
  $('#legend').hidden = !used.size || [...used].every(k => k === 'none');

  if (fit && stops.length) {
    const b = L.latLngBounds(stops.map(s => [s.lat, s.lng]));
    map.fitBounds(b, { padding: [40, 40], maxZoom: 11 });
  }
}

// Popup eines Ausflugsziels
function pinPopup(p, s, first) {
  const nr = dayDiff(first, p.day.date) + 1;
  return `<div class="pop">
    <div class="pop-head"><div><b>${esc(p.name)}</b><small>Ausflug ab ${plc(s.place)} · Tag ${nr} · ${fmt(p.day.date, { weekday: 'short', day: 'numeric', month: 'short' })}</small></div></div>
    <div class="pop-actions"><button type="button" data-pop-list="${p.day.id}">Im Plan zeigen</button></div>
  </div>`;
}

// Popup eines Tagesausflugs
function tripPopup(g, s, first) {
  const days = Array.isArray(g) ? g : [g];
  const d = days[0];
  const info = typeof PLACE_INFO !== 'undefined' && PLACE_INFO[d.place];
  const hero = info && info.images[0];
  const nr = x => dayDiff(first, x.date) + 1;
  const z = days[days.length - 1];
  const range = days.length === 1 ? `Tag ${nr(d)} · ${fmt(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}`
    : `Tag ${nr(d)}–${nr(z)} · ${fmt(d.date, { day: 'numeric', month: 'short' })} – ${fmt(z.date, { day: 'numeric', month: 'short' })}`;
  const dayHtml = x => {
    const acts = (x.activities || '').split('\n').map(y => y.trim()).filter(Boolean);
    return `${days.length > 1 ? `<div class="pop-date">Tag ${nr(x)} · ${fmt(x.date, { weekday: 'short', day: 'numeric', month: 'short' })}</div>` : ''}
      ${x.travel ? `<div class="pop-row">${TRANSPORT[x.transport]?.icon || ic('compass')} <span>${esc(x.travel)}${x.duration ? `<br><small>${ic('clock')} ${esc(x.duration)}</small>` : ''}</span></div>` : ''}
      ${acts.length ? `<div class="pop-day"><ul>${acts.map(y => `<li>${esc(y)}</li>`).join('')}</ul></div>` : ''}`;
  };
  const notes = [...new Set(days.flatMap(x => (x.notes || '').split('\n')).map(x => x.trim()).filter(Boolean))];
  return `<div class="pop">
    ${hero ? `<img class="pop-hero" src="${esc(hero.file)}" alt="${esc(hero.caption)}" data-lb="${esc(d.place)}" data-i="0">` : ''}
    <div class="pop-head"><div><b>${plc(d.place)}</b><small>Ausflug ab ${plc(s.place)} · ${range}</small></div></div>
    ${days.map(dayHtml).join('')}
    ${notes.length ? `<div class="pop-notes">${notes.map(linkify).join('<br>')}</div>` : ''}
    <div class="pop-actions"><button type="button" data-pop-list="${d.id}">Im Plan zeigen</button><button type="button" data-pop-edit="${d.id}">${ic('pencil')} Bearbeiten</button></div>
  </div>`;
}

// Inhalt des Popups: alles, was an diesem Stopp passiert
function stopPopup(s, first) {
  const a = s.days[0], z = s.days[s.days.length - 1];
  const nr = d => dayDiff(first, d.date) + 1;
  const range = s.days.length === 1 ? `Tag ${nr(a)}` : `Tag ${nr(a)}–${nr(z)}`;
  const dates = fmt(a.date, { day: 'numeric', month: 'short' }) + (s.days.length > 1 ? ' – ' + fmt(z.date, { day: 'numeric', month: 'short' }) : '');
  const t = TRANSPORT[a.transport] || TRANSPORT.none;
  const hotels = [...new Map(s.days.filter(d => d.hotelStatus !== 'none' && d.hotel).map(d => [d.hotel, d])).values()];
  const notes = [...new Set(s.days.flatMap(d => (d.notes || '').split('\n')).map(x => x.trim()).filter(Boolean))];
  const info = typeof PLACE_INFO !== 'undefined' && PLACE_INFO[s.place];
  const hero = info && info.images[0];
  return `<div class="pop">
    ${hero ? `<img class="pop-hero" src="${esc(hero.file)}" alt="${esc(hero.caption)}" data-lb="${esc(s.place)}" data-i="0">` : ''}
    <div class="pop-head"><span class="pin">${s.num}</span><div><b>${plc(s.place)}</b><small>${range} · ${dates} · ${s.days.length} ${s.days.length === 1 ? 'Tag' : 'Tage'}</small></div></div>
    ${a.transport !== 'none' || a.travel ? `<div class="pop-row">${t.icon || ic('compass')} <span>${esc(a.travel || t.label)}${a.duration ? `<br><small>${ic('clock')} ${esc(a.duration)}</small>` : ''}</span></div>` : ''}
    ${info ? `<div class="pop-hl"><b>Highlights</b><ul>${info.highlights.slice(0, 4).map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>` : ''}
    ${hotels.map(d => `<div class="pop-row">${ic('bed')} <span>${esc(d.hotel)} <span class="tag ${d.hotelStatus}">${d.hotelStatus === 'booked' ? 'gebucht' : 'offen'}</span></span></div>`).join('')}
    <div class="pop-days">${s.days.map(d => {
      const acts = (d.activities || '').split('\n').map(x => x.trim()).filter(Boolean);
      return `<div class="pop-day"><div class="pop-date">${fmt(d.date, { weekday: 'short', day: 'numeric', month: 'short' })} · Tag ${nr(d)}${d.dayTrip ? ` · Tagesausflug: ${esc(d.place)}` : ''}</div>
        ${acts.length ? `<ul>${acts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<div class="pop-muted">Noch nichts geplant</div>'}
        ${(d.pins || []).length ? `<div class="pop-muted">${ic('pin')} ${d.pins.map(p => esc(p.name)).join(' · ')}</div>` : ''}
        ${d.id !== a.id && d.transport !== 'none' && d.travel ? `<div class="pop-muted">${TRANSPORT[d.transport]?.icon || ''} ${esc(d.travel)}</div>` : ''}</div>`;
    }).join('')}</div>
    ${notes.length ? `<div class="pop-notes">${notes.map(linkify).join('<br>')}</div>` : ''}
    <div class="pop-actions"><button type="button" data-pop-list="${a.id}">Im Plan zeigen</button><button type="button" data-pop-edit="${a.id}">${ic('pencil')} Bearbeiten</button></div>
  </div>`;
}

// Markierung auf der Karte aktualisieren, ohne Marker neu zu bauen (sonst schließt das Popup)
function highlightMarkers() {
  markerLayer.eachLayer(m => {
    const on = m.stop && m.stop.days.some(d => d.id === selectedId && !d.dayTrip);
    m.getElement()?.querySelector('.marker')?.classList.toggle('active', on);
    m.setZIndexOffset(on ? 1000 : 0);
  });
  tripLayer.eachLayer(m => {
    const day = m.tripDay || m.pinDay;
    if (!day) return;
    const on = m.tripDays ? m.tripDays.some(x => x.id === selectedId) : day.id === selectedId;
    m.getElement()?.querySelector('.marker')?.classList.toggle('active', on);
    m.setZIndexOffset(on ? 900 : 0);
  });
}

// Leaflet stoppt Klicks im Popup, daher Knöpfe beim Öffnen direkt verbinden
function wirePopup(e) {
  const el = e.popup.getElement();
  el.querySelector('[data-pop-list]')?.addEventListener('click', ev => {
    const id = ev.currentTarget.dataset.popList;
    if (isMobile()) setView('list');
    setTimeout(() => document.querySelector(`.day[data-id="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  });
  el.querySelector('[data-pop-edit]')?.addEventListener('click', ev => openForm(ev.currentTarget.dataset.popEdit));
  el.querySelector('[data-lb]')?.addEventListener('click', ev => openLightbox(ev.currentTarget.dataset.lb, +ev.currentTarget.dataset.i));
}

// ---------- Großansicht & Bildnachweise ----------

const lb = $('#lightbox');
let lbPlace = null, lbIndex = 0;
function showLb() {
  const imgs = PLACE_INFO[lbPlace].images;
  const im = imgs[lbIndex];
  $('#lbImg').src = im.file;
  $('#lbImg').alt = im.caption;
  $('#lbCap').innerHTML = `<b>${esc(im.caption)}</b> · ${lbPlace.replace(/ \(.*\)/, '')}<br><small>Foto: ${esc(im.artist || 'unbekannt')} · ${esc(im.license)} · <a href="${esc(im.page)}" target="_blank" rel="noopener">Quelle</a></small>`;
  const multi = imgs.length > 1;
  lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = !multi;
}
function openLightbox(place, i) {
  if (!PLACE_INFO[place]) return;
  lbPlace = place; lbIndex = i; showLb();
  if (!lb.open) lb.showModal();
}
function stepLb(n) { const len = PLACE_INFO[lbPlace].images.length; lbIndex = (lbIndex + n + len) % len; showLb(); }
lb.querySelector('.lb-prev').onclick = () => stepLb(-1);
lb.querySelector('.lb-next').onclick = () => stepLb(1);
lb.querySelector('.lb-close').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); });
$('#dayList').addEventListener('click', e => {
  const img = e.target.closest('img[data-lb]');
  if (img) openLightbox(img.dataset.lb, +img.dataset.i);
});

function showCredits() {
  $('#creditsList').innerHTML = Object.entries(PLACE_INFO).flatMap(([place, info]) => info.images.map(im =>
    `<li><a href="${esc(im.page)}" target="_blank" rel="noopener">${esc(im.caption)}</a> (${esc(place.replace(/ \(.*\)| ✈/, ''))}) – ${esc(im.artist || 'unbekannt')}, ${esc(im.license)}</li>`)).join('');
  $('#creditsDialog').showModal();
}
$('#creditsClose').onclick = () => $('#creditsDialog').close();

function selectDay(id, { fromMap = false } = {}) {
  selectedId = id;
  renderList();
  highlightMarkers();
  const card = document.querySelector(`.day[data-id="${id}"]`);
  if (fromMap) {
    if (card && !isMobile()) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    const m = markers[id];
    if (m) {
      if (isMobile()) setView('map');
      map.flyTo(m.getLatLng(), Math.max(map.getZoom(), m.tripDay ? 10 : 9), { duration: .6 });
      setTimeout(() => m.openPopup(), 650);
    }
  }
}

// ---------- Tabellenansicht ----------

const ISLAND_RULES = [
  [/gili/i, 'Gili Air'],
  [/komodo|rinca|padar/i, 'Komodo'],
  [/labuan bajo|flores/i, 'Flores'],
  [/lombok/i, 'Lombok'],
  [/pangkalan|tanjung puting|kumai/i, 'Borneo'],
  [/jakarta|yogya|borobudur|prambanan|bromo|ijen/i, 'Java'],
  [/ubud|sidemen|bali|denpasar|dps/i, 'Bali']
];
const islandOf = d => { const hit = ISLAND_RULES.find(([re]) => re.test(d.place || '')); return hit ? hit[1] : ''; };
const TYPE_LABEL = { none: 'Bleiben', flight: 'Flug', boat: 'Boot', car: 'Auto', train: 'Zug', bus: 'Bus', scooter: 'Roller', other: 'Sonstiges' };
const eur = n => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
const STATUS_LABEL = { none: '–', open: 'offen', booked: 'gebucht' };

function tableTotal() {
  return state.days.reduce((sum, d) => sum + (Number.isFinite(d.cost) ? d.cost : 0), 0);
}
function updateTableTotal() {
  const el = $('#tableTotal');
  if (el) el.textContent = eur(tableTotal());
}

function renderTable() {
  const days = sortedDays();
  const wrap = $('#tableWrap');
  if (!days.length) { wrap.innerHTML = '<p class="empty">Noch keine Tage geplant.</p>'; return; }
  const first = days[0].date;
  const stopOf = {}, spotNr = {};
  buildStops(days).forEach((st, i) => { st.days.forEach(x => { stopOf[x.id] = i; }); if (st.num) spotNr[st.days[0].id] = st.num; });
  const rows = days.map(d => {
    const t = TRANSPORT[d.transport] || TRANSPORT.other;
    const acts = String(d.activities || '').split('\n').map(a => stripEmoji(a).trim()).filter(Boolean);
    const type = d.transport === 'none' || !d.transport
      ? '<span class="type stay">Bleiben</span>'
      : `<span class="type" title="${esc(d.travel || '')}">${t.icon}${esc(TYPE_LABEL[d.transport] || t.label)}</span>`;
    const st = d.hotelStatus || 'none';
    return `<tr data-id="${d.id}"${stopOf[d.id] % 2 ? ' class="zebra"' : ''}>
      <td class="c-nr">${spotNr[d.id] ? `<span class="pin">${spotNr[d.id]}</span>` : ''}</td>
      <td class="c-date">${fmt(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</td>
      <td class="c-type">${type}</td>
      <td class="c-island">${esc(islandOf(d))}</td>
      <td class="c-place">${plc(d.place || '')}${d.dayTrip ? '<span class="tag trip">Ausflug</span>' : ''}</td>
      <td class="c-hotel">${esc(d.hotel || '')}</td>
      <td class="c-acts">${acts.length ? `<ul>${acts.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}</td>
      <td class="c-status"><select class="st st-${st}" data-f="hotelStatus" aria-label="Status">${['none', 'open', 'booked'].map(k => `<option value="${k}"${k === st ? ' selected' : ''}>${STATUS_LABEL[k]}</option>`).join('')}</select></td>
      <td class="c-link"><div class="link-cell"><input type="url" class="cell-in" data-f="link" placeholder="https://…" value="${esc(d.link || '')}" aria-label="Link"><a class="open-link" href="${esc(d.link || '#')}" target="_blank" rel="noopener" aria-label="Link öffnen"${d.link ? '' : ' hidden'}>${ic('external')}</a></div></td>
      <td class="c-cost"><div class="cost-cell"><input type="number" class="cell-in" data-f="cost" inputmode="decimal" min="0" step="any" placeholder="0" value="${Number.isFinite(d.cost) ? d.cost : ''}" aria-label="Kosten in Euro"><span>€</span></div></td>
      <td class="c-edit"><button type="button" class="edit-btn" aria-label="Bearbeiten" data-edit="${d.id}">${ic('pencil')}</button></td>
    </tr>`;
  }).join('');
  wrap.innerHTML = `<table class="data-table">
    <thead><tr><th class="c-nr">Nr.</th><th class="c-date">Datum</th><th>Reise</th><th>Insel</th><th>Ort</th><th>Hotel</th><th>Aktivitäten</th><th>Status</th><th>Link</th><th>Kosten</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr><td colspan="9" class="sum-label">Gesamt</td><td class="sum" id="tableTotal">${eur(tableTotal())}</td><td></td></tr></tfoot>
  </table>`;
}

$('#tableWrap').addEventListener('change', e => {
  const f = e.target.dataset.f;
  const tr = e.target.closest('tr[data-id]');
  if (!f || !tr) return;
  const d = state.days.find(x => x.id === tr.dataset.id);
  if (!d) return;
  if (f === 'cost') {
    const n = num(e.target.value);
    if (n === null) delete d.cost; else d.cost = n;
    updateTableTotal();
  } else if (f === 'link') {
    const v = e.target.value.trim();
    if (v) d.link = v; else delete d.link;
    const a = tr.querySelector('.open-link');
    a.hidden = !v; a.href = v || '#';
  } else if (f === 'hotelStatus') {
    d.hotelStatus = e.target.value;
    e.target.className = 'st st-' + d.hotelStatus;
    renderList(); renderMap(false);
  }
  save();
});
$('#tableWrap').addEventListener('click', e => {
  const edit = e.target.closest('[data-edit]');
  if (edit) openForm(edit.dataset.edit);
});

// ---------- Ansicht (mobil) ----------

const isMobile = () => matchMedia('(max-width: 820px)').matches;
function setView(v) {
  $('.layout').dataset.view = v;
  document.body.dataset.view = v;
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  document.querySelectorAll('.view-toggle button').forEach(b => b.classList.toggle('active', (b.dataset.view === 'table') === (v === 'table')));
  if (v !== 'table') setTimeout(() => map.invalidateSize(), 50);
  if (v === 'map') setTimeout(() => { map.invalidateSize(); if (!selectedId) renderMap(true); }, 50);
}

// ---------- Formular ----------

const dlg = $('#dayDialog');
const form = $('#dayForm');

function fillTransportSelect() {
  form.transport.innerHTML = Object.entries(TRANSPORT)
    .map(([k, t]) => `<option value="${k}">${t.label}</option>`).join('');
}

function updateCoordHint() {
  const ok = num(form.lat.value) !== null && num(form.lng.value) !== null;
  $('#coordHint').textContent = ok ? 'Wird auf der Karte angezeigt.' : 'Ohne Koordinaten erscheint der Tag nicht auf der Karte. Nutze „Suchen“.';
}

function openForm(id) {
  editingId = id;
  const days = sortedDays();
  let d = state.days.find(x => x.id === id);
  if (!d) {
    const last = days[days.length - 1];
    const next = last ? toIso(new Date(parseDate(last.date).getTime() + 864e5)) : toIso(new Date());
    d = { date: next, place: last?.place || '', lat: last?.lat, lng: last?.lng, activities: '', transport: 'none',
          travel: '', hotel: last?.hotelStatus !== 'none' ? last?.hotel || '' : '', hotelStatus: last?.hotelStatus === 'booked' ? 'booked' : 'open', hotelNote: '', notes: '' };
  }
  $('#dlgTitle').textContent = id ? 'Tag bearbeiten' : 'Neuer Tag';
  $('#deleteDay').hidden = !id;
  form.date.value = d.date;
  form.place.value = d.place || '';
  form.lat.value = hasCoords(d) ? d.lat : '';
  form.lng.value = hasCoords(d) ? d.lng : '';
  form.activities.value = d.activities || '';
  form.transport.value = d.transport || 'none';
  form.travel.value = d.travel || '';
  form.duration.value = d.duration || '';
  form.hotel.value = d.hotel || '';
  form.hotelStatus.value = d.hotelStatus || 'open';
  form.hotelNote.value = d.hotelNote || '';
  form.notes.value = d.notes || '';
  form.dayTrip.checked = !!d.dayTrip;
  $('#placeResults').innerHTML = '';
  updateCoordHint();
  dlg.showModal();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = {
    date: form.date.value,
    place: form.place.value.trim(),
    lat: num(form.lat.value), lng: num(form.lng.value),
    activities: form.activities.value.trim(),
    transport: form.transport.value,
    travel: form.travel.value.trim(),
    duration: form.duration.value.trim(),
    hotel: form.hotel.value.trim(),
    hotelStatus: form.hotelStatus.value,
    hotelNote: form.hotelNote.value.trim(),
    notes: form.notes.value.trim()
  };
  if (form.dayTrip.checked) data.dayTrip = true;
  const prev = editingId && state.days.find(x => x.id === editingId);
  if (prev && prev.pins) data.pins = prev.pins;
  if (prev && prev.link) data.link = prev.link;
  if (prev && Number.isFinite(prev.cost)) data.cost = prev.cost;
  if (data.lat === null || data.lng === null) { delete data.lat; delete data.lng; }
  if (editingId) {
    const i = state.days.findIndex(x => x.id === editingId);
    state.days[i] = { id: editingId, ...data };
    selectedId = editingId;
  } else {
    const id = uid();
    state.days.push({ id, ...data });
    selectedId = id;
  }
  save();
  dlg.close();
  renderAll(true);
});

$('#cancelDay').onclick = () => dlg.close();
$('#deleteDay').onclick = () => {
  if (!confirm('Diesen Tag wirklich löschen?')) return;
  state.days = state.days.filter(x => x.id !== editingId);
  save(); dlg.close(); renderAll(true);
};
form.lat.addEventListener('input', updateCoordHint);
form.lng.addEventListener('input', updateCoordHint);
form.place.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); searchPlace(); } });
$('#searchPlace').onclick = searchPlace;

async function searchPlace() {
  const q = form.place.value.trim();
  const out = $('#placeResults');
  if (!q) return;
  out.innerHTML = '<li class="hint">Suche …</li>';
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=6&accept-language=de&countrycodes=id&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    const list = await res.json();
    if (!list.length) { out.innerHTML = '<li class="hint">Nichts gefunden – anders schreiben oder Koordinaten eintragen.</li>'; return; }
    out.innerHTML = '';
    for (const r of list) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = r.display_name;
      b.onclick = () => {
        form.lat.value = (+r.lat).toFixed(5);
        form.lng.value = (+r.lon).toFixed(5);
        if (!form.place.value.includes(',')) form.place.value = r.name || form.place.value;
        out.innerHTML = '';
        updateCoordHint();
      };
      li.appendChild(b);
      out.appendChild(li);
    }
  } catch (e) {
    out.innerHTML = '<li class="hint">Suche nicht möglich (offline?). Koordinaten von Hand eintragen.</li>';
  }
}

// ---------- Menü, Import/Export ----------

$('#menuBtn')?.addEventListener('click', e => { e.stopPropagation(); $('#menu').hidden = !$('#menu').hidden; });
document.addEventListener('click', () => { $('#menu').hidden = true; });

$('#menu').addEventListener('click', e => {
  const act = e.target.dataset.act;
  if (act === 'export') {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `reiseplan-${toIso(new Date())}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  } else if (act === 'shift') {
    const days = sortedDays();
    if (!days.length) return;
    const cur = fmt(days[0].date, { day: '2-digit', month: '2-digit', year: 'numeric' });
    const input = prompt('Neuer erster Reisetag (TT.MM.JJJJ) – alle Tage werden mitverschoben:', cur);
    const m = input && input.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (!input) return;
    if (!m) { alert('Bitte im Format TT.MM.JJJJ eingeben, z. B. 01.07.2027.'); return; }
    const delta = dayDiff(days[0].date, toIso(new Date(+m[3], +m[2] - 1, +m[1])));
    state.days.forEach(d => { const dt = parseDate(d.date); dt.setDate(dt.getDate() + delta); d.date = toIso(dt); });
    save(); renderAll(false);
  } else if (act === 'credits') {
    showCredits();
  } else if (act === 'import') {
    $('#importFile').click();
  } else if (act === 'sample') {
    if (state.days.length && !confirm('Aktuellen Plan durch die Beispielreise ersetzen?')) return;
    state = sampleTrip(); save(); renderAll(true);
  } else if (act === 'clear') {
    if (!confirm('Alle Tage löschen? Tipp: vorher exportieren.')) return;
    state.days = []; save(); renderAll(true);
  }
});

$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!Array.isArray(data.days)) throw new Error();
    data.days.forEach(d => { d.id = d.id || uid(); });
    state = { title: data.title || 'Reise', days: data.days };
    save(); renderAll(true);
  } catch { alert('Die Datei ist kein gültiger Reiseplan.'); }
  e.target.value = '';
});

$('#tripTitle').onclick = () => {
  const t = prompt('Name der Reise', state.title);
  if (t && t.trim()) { state.title = t.trim(); save(); renderTitle(); }
};
function renderTitle() { $('#tripTitle').textContent = state.title || 'Reise'; document.title = state.title || 'Reiseplan'; }

// ---------- Events Liste & Tabs ----------

$('#dayList').addEventListener('click', e => {
  const edit = e.target.closest('[data-edit]');
  if (edit) { e.stopPropagation(); openForm(edit.dataset.edit); return; }
  if (e.target.closest('a')) return;
  const card = e.target.closest('.day');
  if (card) selectDay(card.dataset.id);
});
$('#addDay').onclick = () => openForm(null);
document.querySelectorAll('.tabs button, .view-toggle button').forEach(b => b.onclick = () => setView(b.dataset.view));

function renderAll(fit) { renderTitle(); renderList(); renderTable(); renderMap(fit); }

// ---------- Start ----------

state = load();
fillTransportSelect();
initMap();
renderAll(true);
save();
// Karte erst nach vollständigem Layout ausrichten
window.addEventListener('load', () => { map.invalidateSize(); renderMap(true); });
new ResizeObserver(() => map.invalidateSize()).observe(document.getElementById('map'));

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
