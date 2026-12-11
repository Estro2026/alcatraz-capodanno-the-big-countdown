// Genera index.html / en.html / privacy.html / privacy-en.html da un'unica sorgente (testi IT + EN).
// Uso: node scripts/build-pages.js   (nessuna dipendenza)
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const DICE = 'https://link.dice.fm/meta31dicembre';
const MAIL = 'discoteca@alcatrazmilano.it';

const T = {
  it: {
    lang: 'it', file: 'index.html', other: 'en.html', priv: 'privacy.html',
    title: 'The Big Countdown | Capodanno Alcatraz Milano · 31 dicembre 2026',
    desc: 'Il 31 dicembre 2026 all’Alcatraz Milano: cenone a buffet (porte 19:30), discoteca (porte 21:30), sei tappe musicali e un nuovo sound ogni ora. Biglietti e tavoli su DICE.',
    ogDesc: 'Cenone dalle 19:30, discoteca dalle 21:30, sei tappe musicali in una notte. 31 dicembre 2026, Via Valtellina 25, Milano.',
    locale: 'it_IT', nav: ['Countdown e musica', 'Il cenone'], tickets: 'Biglietti ↗', langLabel: 'Lingua',
    heroAlt: 'Pannello metallico con valvole viola, orologi verdi e logo Alcatraz',
    buy: 'Acquista biglietto ↗', table: 'Prenota un tavolo ↗', info: 'Richiedi informazioni ↗',
    doorsLabel: 'ORARI DELLA SERATA', date: '31 DICEMBRE 2026', doorsOpen: 'Apertura porte', dinner: 'Cena', dinnerNote: 'Cenone a buffet', club: 'Discoteca', clubNote: 'Si apre la festa, tre piste', goDinner: 'Scopri il cenone ↓', goClub: 'Scopri countdown e musica ↓',
    photo1: 'Atmosfera di festa tra amici, flash e luci viola sul dancefloor', photo2: 'Dancefloor in controluce sotto una disco ball e fasci luminosi viola e verdi',
    cdH2: 'Il mondo cambia anno.<br><em>Noi cambiamo le regole.</em>', cdHint: 'Seleziona una tappa ↓<br>Scopri quanto manca alla mezzanotte.',
    sub: 'Ogni ora.<br><span class="music-green">Un’altra musica,</span><br>un altro mondo.', midnightIn: 'Mezzanotte a', onFloor: 'In pista alle', onFloorNote: 'ora italiana', menuLabel: 'Il menu a buffet', prev: 'Portata precedente', next: 'Portata successiva', menuHint: 'Scorri il menu →', stopsAria: 'Seleziona una tappa', timerAria: 'Tempo rimanente al Capodanno della città selezionata',
    units: ['GIORNI', 'ORE', 'MINUTI', 'SECONDI'], progFine: 'Gli orari delle tappe sono italiani (Milano). Le tappe sono un viaggio musicale ispirato alle città e non coincidono con le loro mezzanotti reali. One World usa il countdown di Milano. Tre piste: Main floor Urban Hits / Reggaeton / Commercial · 2nd floor Latin Urban · 3rd floor Techno &amp; Electronic.',
    fmtLabel: '02 / UNA NOTTE, TUTTO IL MONDO', fmtH2: 'La distanza<br><span class="gr"><span aria-hidden="true">E</span><span class="sr">È</span></span> solo una<br><em>questione<br>di tempo.</em>', fmtLead: 'Un solo dancefloor.<br>Più mondi da attraversare.',
    fmtP1: 'A Capodanno il mondo non festeggia tutto insieme. Noi lo portiamo nella stessa notte. All’Alcatraz, ogni ora apre un nuovo capitolo: una città, una nuova energia, un altro genere musicale.',
    fmtP2: 'Da Milano a Tokyo, da Mexico City a New York, fino al carnevale di Rio. Un viaggio che annulla le distanze e ci ritrova nello stesso posto: sotto la cassa, dentro il countdown.', fmtLink: 'Prima si cena ↓',
    cenLabel: '03 / IL CENONE', cenHours: 'PORTE 19:30', cenCoverAlt: 'Un tavolo di amici brinda con calici di bollicine davanti a un tagliere di salumi e focaccia',
    cenH2: 'Dal cenone<br><em>alla festa.</em>', cenLead: 'Si cena a buffet dalle 19:30, poi dalle 21:30 si apre la discoteca e la notte non si ferma più. La band MISTER X dà il via alla festa.',
    cenNote: 'Su DICE, dopo il click su «Compra», scegli la formula: cena, tavolo o biglietto.', cenCta: 'Prenota la cena ↗',
    dishes: [
      { img: 'buffet', alt: 'Antipasti del buffet su un tavolo di legno', t: 'Gli antipasti', items: ['Insalata russa con crostoni di pane', 'Cubotti di torta con zucca, patate e bitto', 'Cubotti di quiche lorraine tradizionale'] },
      { img: 'tagliere', alt: 'Tagliere di salumi e formaggi con focaccia', t: 'Salumi e formaggi', items: ['Mortadella Bologna IGP con pistacchi', 'Salame nostrano stagionato tagliato al coltello', 'Veli di tacchino affumicato', 'Casera delle valli Bergamasche', 'Gorgonzola DOP dolce al cucchiaio'], note: 'Con focaccia alla genovese, pani caserecci e grissini di nostra produzione.' },
      { img: 'primi', alt: 'Lasagnette al salmone e tortino di riso alla milanese', t: 'I primi', items: ['Lasagnette, salmone affumicato, zucchine, crema di provola affumicata', 'Tortino di riso alla milanese, fonduta di fontina'] },
      { img: 'secondi', alt: 'Secondi piatti serviti al tavolo', t: 'I secondi', items: ['Il pin romagnolo (polpettone di carni, pane, uovo, prezzemolo e grana) con patate al forno al rosmarino', 'Cotechino e lenticchie'], note: '<strong>Vegetariano:</strong> gnudi di ricotta e cime di rapa, fonduta di pecorino, crumble di noci e Parmigiano.' },
      { img: 'dolci', alt: 'Pandoro e panettone con salse', t: 'Pandoro o panettone?', answer: 'Tutti e due.', note: 'Con salsa al cioccolato e alla crema.' },
      { img: 'party', alt: 'Coriandoli dorati e amici che ballano in pista', t: 'La pista si accende', answer: '21:30 · Inizia la festa.', note: 'Poi 00:00, Gold Explosion.', party: true }
    ],
    cenFine: `Menu a buffet come da pagina evento di Alcatraz Milano; eventuali variazioni sono comunicate dal locale. Allergie e intolleranze: <a href="mailto:${MAIL}">${MAIL}</a>.`,
    finEyebrow: '31 DICEMBRE 2026 → 1 GENNAIO 2027', finH2: 'IL TUO NUOVO ANNO.<br><em>INIZIA QUI.</em>', venue2: 'Porte cena 19:30 · Porte discoteca 21:30', noscript: 'Biglietti, tavoli e cena su DICE',
    fAddr: 'Info e tavoli', fSec: 'Segreteria', fTables: 'Tavoli e feste', fSoc: 'Società', fSede: 'Sede', fLegal: 'Legale', fLegalAria: 'Informazioni legali', fRules: 'Regolamento', fCookie: 'Cookie Policy',
    mTickets: 'Biglietti ↗', mTables: 'Tavoli ↗', mInfo: 'Info ↗', close: 'Ho capito', skip: 'Vai al contenuto'
  },
  en: {
    lang: 'en', file: 'en.html', other: 'index.html', priv: 'privacy-en.html',
    title: 'The Big Countdown | New Year’s Eve at Alcatraz Milano · 31 December 2026',
    desc: 'New Year’s Eve 2026 at Alcatraz Milano: buffet dinner (doors 19:30), nightclub (doors 21:30), six musical stops and a new sound every hour. Tickets and tables on DICE.',
    ogDesc: 'Dinner from 19:30, nightclub from 21:30, six musical stops in one night. 31 December 2026, Via Valtellina 25, Milan.',
    locale: 'en_GB', nav: ['Countdown & music', 'Dinner'], tickets: 'Tickets ↗', langLabel: 'Language',
    heroAlt: 'Metal panel with purple valves, green clocks and the Alcatraz logo',
    buy: 'Buy tickets ↗', table: 'Book a table ↗', info: 'Ask for info ↗',
    doorsLabel: 'THE NIGHT AT A GLANCE', date: '31 DECEMBER 2026', doorsOpen: 'Doors open', dinner: 'Dinner', dinnerNote: 'Buffet dinner', club: 'Nightclub', clubNote: 'The party starts, three floors', goDinner: 'See the dinner ↓', goClub: 'See countdown & music ↓',
    photo1: 'Friends celebrating on the dancefloor under flashes and purple lights', photo2: 'Backlit dancefloor under a disco ball and purple and green light beams',
    cdH2: 'The world changes year.<br><em>We change the rules.</em>', cdHint: 'Pick a stop ↓<br>See how long until midnight.',
    sub: 'Every hour.<br><span class="music-green">A different sound,</span><br>a different world.', midnightIn: 'Midnight in', onFloor: 'On the floor at', onFloorNote: 'Italian time', menuLabel: 'The buffet menu', prev: 'Previous course', next: 'Next course', menuHint: 'Swipe the menu →', stopsAria: 'Select a stop', timerAria: 'Time left until New Year in the selected city',
    units: ['DAYS', 'HOURS', 'MINUTES', 'SECONDS'], progFine: 'Stop times are Italian time (Milan). The stops are a musical journey inspired by the cities and do not match their real midnights. One World uses the Milan countdown. Three floors: Main floor Urban Hits / Reggaeton / Commercial · 2nd floor Latin Urban · 3rd floor Techno &amp; Electronic.',
    fmtLabel: '02 / ONE NIGHT, THE WHOLE WORLD', fmtH2: 'Distance<br>is only a<br><em>matter<br>of time.</em>', fmtLead: 'One dancefloor.<br>Many worlds to cross.',
    fmtP1: 'On New Year’s Eve the world doesn’t celebrate all at once. We bring it into the same night. At Alcatraz every hour opens a new chapter: a city, a new energy, a different music genre.',
    fmtP2: 'From Milan to Tokyo, from Mexico City to New York, all the way to Rio’s carnival. A journey that erases distance and brings us to the same place: under the speakers, inside the countdown.', fmtLink: 'Dinner first ↓',
    cenLabel: '03 / THE DINNER', cenHours: 'DOORS 19:30', cenCoverAlt: 'Friends toasting with sparkling wine in front of a board of cured meats and focaccia',
    cenH2: 'From dinner<br><em>to the party.</em>', cenLead: 'Buffet dinner from 19:30, then the nightclub opens at 21:30 and the night never stops. The MISTER X band kicks off the party.',
    cenNote: 'On DICE, after clicking “Buy”, choose your option: dinner, table or ticket.', cenCta: 'Book dinner ↗',
    dishes: [
      { img: 'buffet', alt: 'Buffet starters on a wooden table', t: 'Starters', items: ['Russian salad with toasted bread', 'Savoury tart bites with pumpkin, potatoes and bitto cheese', 'Traditional quiche lorraine bites'] },
      { img: 'tagliere', alt: 'Board of cured meats and cheeses with focaccia', t: 'Cured meats and cheeses', items: ['Mortadella Bologna IGP with pistachios', 'Aged local salame, sliced by knife', 'Smoked turkey slices', 'Casera cheese from the Bergamo valleys', 'Sweet Gorgonzola DOP, served by the spoon'], note: 'With focaccia genovese, rustic bread and our homemade grissini.' },
      { img: 'primi', alt: 'Salmon lasagnette and Milanese-style rice timbale', t: 'First courses', items: ['Lasagnette, smoked salmon, courgettes, smoked provola cream', 'Milanese-style rice timbale, fontina fondue'] },
      { img: 'secondi', alt: 'Main courses served at the table', t: 'Main courses', items: ['Il pin romagnolo (meatloaf with bread, egg, parsley and grana) with rosemary roast potatoes', 'Cotechino and lentils'], note: '<strong>Vegetarian:</strong> ricotta and turnip greens gnudi, pecorino fondue, walnut crumble and Parmigiano.' },
      { img: 'dolci', alt: 'Pandoro and panettone with sauces', t: 'Pandoro or panettone?', answer: 'Both.', note: 'With chocolate and custard sauce.' },
      { img: 'party', alt: 'Golden confetti and friends dancing on the floor', t: 'The dancefloor lights up', answer: '21:30 · The party begins.', note: 'Then 00:00, Gold Explosion.', party: true }
    ],
    cenFine: `Buffet menu as published on the Alcatraz Milano event page; any changes are communicated by the venue. Allergies and intolerances: <a href="mailto:${MAIL}">${MAIL}</a>.`,
    finEyebrow: '31 DECEMBER 2026 → 1 JANUARY 2027', finH2: 'YOUR NEW YEAR.<br><em>STARTS HERE.</em>', venue2: 'Dinner doors 19:30 · Nightclub doors 21:30', noscript: 'Tickets, tables and dinner on DICE',
    fAddr: 'Info and tables', fSec: 'Office', fTables: 'Tables and parties', fSoc: 'Company', fSede: 'Address', fLegal: 'Legal', fLegalAria: 'Legal information', fRules: 'House rules', fCookie: 'Cookie Policy',
    mTickets: 'Tickets ↗', mTables: 'Tables ↗', mInfo: 'Info ↗', close: 'Got it', skip: 'Skip to content'
  }
};

function dish(d, i) {
  const body = (d.items ? `<ul>${d.items.map(x => `<li>${x}</li>`).join('')}</ul>` : '') + (d.answer ? `<p class="answer">${d.answer}</p>` : '') + (d.note ? `<p class="note">${d.note}</p>` : '');
  return `<article class="dish${d.party ? ' dish-party' : ''}" style="--i:${i}"><div class="dish-img"><img src="assets/cenone/${d.img}.jpg" width="960" height="1200" alt="${d.alt}" loading="lazy" decoding="async"></div><div class="dish-body"><span class="n">0${i + 1}</span><h3>${d.t}</h3>${body}</div></article>`;
}

function index(s) {
  const stopsNoscript = '00:00 Milano · Party Anthems / 01:00 Tokyo · Pop Hits / 02:00 Mexico City · Reggaeton / 03:00 New York · Hip Hop / 04:00 Rio · Brazilian Funk / 05:00 One World · Greatest Hits';
  return `<!doctype html>
<html lang="${s.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${s.title}</title>
  <meta name="description" content="${s.desc}">
  <meta name="theme-color" content="#09090a">
  <link rel="alternate" hreflang="it" href="index.html">
  <link rel="alternate" hreflang="en" href="en.html">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${s.title}">
  <meta property="og:description" content="${s.ogDesc}">
  <meta property="og:locale" content="${s.locale}">
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="capodanno.css?v=7">
  <script src="config.js" defer></script>
  <script src="app.js?v=15" defer></script>
</head>
<body>
<a class="skip-link" href="#countdown">${s.skip}</a>
<header><a class="brand" href="#">THE BIG COUNTDOWN<span>ALCATRAZ / MILANO</span></a><nav><a href="#countdown">${s.nav[0]}</a><a href="#cenone">${s.nav[1]}</a><span class="lang-switch" role="group" aria-label="${s.langLabel}"><a href="index.html" lang="it" hreflang="it"${s.lang === 'it' ? ' aria-current="true"' : ''}>IT</a><a href="en.html" lang="en" hreflang="en"${s.lang === 'en' ? ' aria-current="true"' : ''}>EN</a></span><button class="small primary" data-action="biglietti">${s.tickets}</button></nav></header>
<main>
<section class="hero"><div class="eyebrow"><span class="dot"></span> NEW YEAR’S EVE PARTY · 31.12.2026 · ALCATRAZ MILANO</div><h1 class="sr">The Big Countdown — ${s.lang === 'it' ? 'Capodanno' : 'New Year’s Eve'} Alcatraz Milano</h1><div class="machine"><img src="assets/1ed8f31d6a.png" alt="${s.heroAlt}"><div class="neon-light neon-title" aria-hidden="true"></div><div class="neon-light neon-date" aria-hidden="true"></div></div><div class="hero-bottom"><div class="actions"><button class="primary" data-action="biglietti">${s.buy}</button><button data-action="tavoli">${s.table}</button></div></div></section>

<section class="doors" id="orari" aria-labelledby="doors-title"><div class="section-label"><span>${s.doorsLabel}</span><span>${s.date}</span></div><h2 class="sr" id="doors-title">${s.doorsLabel}</h2>
<div class="doors-grid">
<a class="door" href="#cenone"><span class="door-label">${s.doorsOpen}</span><time datetime="19:30">19:30</time><h3>${s.dinner}</h3><p>${s.dinnerNote}</p><span class="door-go">${s.goDinner}</span></a>
<div class="door-link" aria-hidden="true"><i></i><span>→</span><i></i></div>
<a class="door door-club" href="#countdown"><span class="door-label">${s.doorsOpen}</span><time datetime="21:30">21:30</time><h3>${s.club}</h3><p>${s.clubNote}</p><span class="door-go">${s.goClub}</span></a>
</div></section>

<section class="party-opening" aria-label="Party"><figure class="party-photo"><div class="photo-grid"><img src="assets/219e568456.jpg" alt="${s.photo1}" loading="eager"><img src="assets/1db69443be.jpg" alt="${s.photo2}" loading="eager"></div><figcaption>ONE NIGHT. ONE WORLD. </figcaption></figure></section>

<section class="early-manifesto" aria-label="Every second matters"><p class="eyebrow">ONE NIGHT. ONE WORLD.</p><h2>EVERY SECOND <em>MATTERS.</em></h2></section>

<section class="count-section" id="countdown"><div class="section-label"><span>01 / WORLD COUNTDOWN</span><span class="live"><i class="dot"></i> LIVE</span></div><div class="count-top"><h2>${s.cdH2}</h2><p class="console-sub">${s.sub}</p></div>
<div class="console">
<div id="stops" role="group" aria-label="${s.stopsAria}"></div>
<div class="console-body">
<div class="cb-count"><p class="cb-label">${s.midnightIn} <b id="cityName">MILANO</b></p><div class="digits" role="timer" aria-label="${s.timerAria}"><div><b id="days">00</b><span>${s.units[0]}</span></div><i>:</i><div><b id="hours">00</b><span>${s.units[1]}</span></div><i>:</i><div><b id="minutes">00</b><span>${s.units[2]}</span></div><i>:</i><div><b id="seconds">00</b><span>${s.units[3]}</span></div></div><p class="cb-meta"><span id="localTime"></span><span id="zone"></span></p></div>
<div class="cb-now" aria-live="polite" aria-atomic="true"><p class="cb-label">${s.onFloor} <small>(${s.onFloorNote})</small></p><time id="chapter-time">00:00</time><span class="chapter" id="chapter-title">GOLD EXPLOSION</span><p id="chapter-music">Midnight Celebration / Party Anthems</p></div>
</div>
</div>
<noscript><p>${stopsNoscript}</p></noscript>
<p class="fine prog-fine"><span id="midnight"></span> ${s.progFine}</p></section>

<section class="format" id="format"><div class="section-label"><span>${s.fmtLabel}</span></div><div class="format-grid"><h2>${s.fmtH2}</h2><div class="story"><span class="sticker">ONE NIGHT.<br>ONE WORLD. ↗</span><p class="lead">${s.fmtLead}</p><p>${s.fmtP1}</p><p>${s.fmtP2}</p><a class="text-link" href="#cenone">${s.fmtLink}</a></div></div></section>

<section class="cenone" id="cenone" aria-labelledby="cenone-title"><div class="section-label"><span>${s.cenLabel}</span><span>${s.cenHours}</span></div>
<div class="cenone-head">
<div class="cenone-text"><h2 id="cenone-title">${s.cenH2}</h2><p class="lead">${s.cenLead}</p><p class="note">${s.cenNote}</p><div class="actions"><button class="primary" data-action="biglietti">${s.cenCta}</button><button data-action="info">${s.info}</button></div></div>
<figure class="cenone-cover"><div class="cover-frame"><img src="assets/cenone/cover.jpg" width="960" height="1200" alt="${s.cenCoverAlt}" loading="lazy" decoding="async"></div><span class="sticker cover-sticker">${s.cenHours}</span></figure>
</div>
<div class="menu-head"><h3 class="menu-title">${s.menuLabel}</h3><div class="menu-nav"><button class="menu-prev" type="button" aria-label="${s.prev}" disabled>←</button><button class="menu-next" type="button" aria-label="${s.next}">→</button></div></div>
<div class="menu-track" tabindex="0" role="region" aria-label="${s.menuLabel}">
${s.dishes.map(dish).join('\n')}
</div>
<p class="fine">${s.cenFine}</p></section>

<section class="final-section" id="partecipa"><span class="eyebrow">${s.finEyebrow}</span><h2>${s.finH2}</h2><div class="actions"><button class="primary" data-action="biglietti">${s.buy}</button><button data-action="tavoli">${s.table}</button><button class="text-button" data-action="info">${s.info}</button></div><div class="venue"><strong>ALCATRAZ MILANO</strong><span>Via Valtellina, 25 · Milano</span><span>${s.venue2}</span></div><noscript><p><a href="${DICE}">${s.noscript}</a></p></noscript></section>
</main>

<footer class="site-footer"><div class="footer-grid">
<div><p class="f-title">Alcatraz Milano</p><address>Via Valtellina 25, 20159 Milano (MI)<br>${s.fAddr}: <a href="tel:+393807532229">380 753 2229</a> · <a href="https://api.whatsapp.com/send/?phone=393807532229&amp;text&amp;type=phone_number&amp;app_absent=0" target="_blank" rel="noopener">WhatsApp</a><br>${s.fSec}: <a href="tel:+390269016352">02 690 163 52</a> · <a href="mailto:info@alcatrazmilano.it">info@alcatrazmilano.it</a><br>${s.fTables}: <a href="mailto:${MAIL}">${MAIL}</a></address></div>
<div><p class="f-title">${s.fSoc}</p>
<!-- Dati ripresi dal footer ufficiale alcatrazmilano.it e dalla privacy policy ufficiale (iubenda 19546310).
     MANCANO e sono obbligatori (art. 2250 c.c.): sede legale se diversa, numero REA e Registro Imprese, capitale sociale (versato/sottoscritto), codice fiscale, eventuale socio unico / liquidazione. Da fornire a cura di Alcatraz. -->
<p>Alcatraz Srls<br>${s.fSede}: Via Valtellina 25, 20159 Milano (MI)<br>P.IVA 12346600153</p></div>
<nav aria-label="${s.fLegalAria}"><p class="f-title">${s.fLegal}</p><a href="${s.priv}">Privacy Policy</a><a href="https://alcatrazmilano.it/cookie-policy/" target="_blank" rel="noopener">${s.fCookie}</a><a href="https://alcatrazmilano.it/regolamento/" target="_blank" rel="noopener">${s.fRules}</a><a href="https://alcatrazmilano.it/" target="_blank" rel="noopener">alcatrazmilano.it</a></nav></div>
<p class="f-bottom"><span>THE BIG COUNTDOWN © 2026 · Alcatraz Srls</span><span>ONE NIGHT. ONE WORLD.</span></p></footer>

<div class="mobile-cta"><button class="primary" data-action="biglietti">${s.mTickets}</button><button data-action="tavoli">${s.mTables}</button><button data-action="info">${s.mInfo}</button></div>
<dialog id="modal"><button class="close" aria-label="${s.lang === 'it' ? 'Chiudi' : 'Close'}">×</button><span class="eyebrow">THE BIG COUNTDOWN</span><h2 id="modalTitle"></h2><p id="modalCopy"></p><div id="modalLinks"></div><button class="primary close-bottom">${s.close}</button></dialog>
<canvas id="confetti" aria-hidden="true"></canvas>
</body>
</html>
`;
}

const P = {
  it: {
    lang: 'it', file: 'privacy.html', home: 'index.html', title: 'Privacy Policy | The Big Countdown · Alcatraz Milano', desc: 'Informativa sul trattamento dei dati personali della pagina The Big Countdown, Capodanno Alcatraz Milano.', back: '← Torna alla pagina',
    h1: 'Privacy Policy', intro: 'Informativa ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR) per gli utenti della pagina «The Big Countdown» (Capodanno, 31 dicembre 2026).',
    owner: 'Titolare del trattamento', ownerBody: `Alcatraz Srls, Via Valtellina 25, 20159 Milano (MI) · P.IVA 12346600153<br>Email: <a href="mailto:info@alcatrazmilano.it">info@alcatrazmilano.it</a> · Tel. <a href="tel:+390269016352">02 690 163 52</a>`,
    data: 'Quali dati tratta questa pagina', dataBody: `<ul><li><b>Dati di navigazione.</b> Come ogni sito, il server su cui la pagina è ospitata può registrare dati tecnici (indirizzo IP, data e ora, pagina richiesta, browser) per sicurezza e corretto funzionamento. Non sono usati per profilare gli utenti.</li><li><b>Comunicazioni volontarie.</b> Se scrivi a <a href="mailto:${MAIL}">${MAIL}</a> o ai numeri indicati (telefono, WhatsApp), trattiamo i dati che ci fornisci (nome, recapiti, contenuto della richiesta) per rispondere e gestire la richiesta di informazioni o di prenotazione. Base giuridica: misure precontrattuali richieste dall’interessato (art. 6.1.b GDPR) e legittimo interesse a rispondere (art. 6.1.f).</li></ul>`,
    cookies: 'Cookie e strumenti di tracciamento', cookiesBody: `<p>Questa pagina <b>non installa cookie di profilazione o di marketing</b>, non usa strumenti di analisi o pixel pubblicitari e non contiene moduli di raccolta dati. Font, immagini e video sono serviti dalla pagina stessa. Per questo motivo non è mostrato un banner cookie. Se in futuro saranno introdotti strumenti di tracciamento, la pagina sarà aggiornata e mostrerà la richiesta di consenso prima di attivarli.</p><p>La Cookie Policy del sito ufficiale è consultabile su <a href="https://alcatrazmilano.it/cookie-policy/" target="_blank" rel="noopener">alcatrazmilano.it/cookie-policy</a>.</p>`,
    third: 'Servizi e link di terze parti', thirdBody: '<p>I pulsanti per biglietti, tavoli e cena portano a <b>DICE</b> (link.dice.fm), dove avviene l’acquisto. Da quel momento i dati sono trattati da DICE secondo la propria informativa. Gli altri link (Google Maps, WhatsApp, sito alcatrazmilano.it) aprono servizi esterni con le rispettive informative: Alcatraz non ne controlla i trattamenti.</p>',
    keep: 'Conservazione e destinatari', keepBody: '<p>I dati delle comunicazioni sono conservati per il tempo necessario a gestire la richiesta e, successivamente, per gli obblighi di legge. Possono essere trattati da personale autorizzato di Alcatraz e da fornitori che erogano servizi tecnici (hosting, posta elettronica) in qualità di responsabili del trattamento. I dati non sono diffusi.</p>',
    rights: 'I tuoi diritti', rightsBody: '<p>Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opposizione (artt. 15-22 GDPR) scrivendo a <a href="mailto:info@alcatrazmilano.it">info@alcatrazmilano.it</a>. Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).</p>',
    full: 'Informativa completa', fullBody: '<p>L’informativa generale del sito ufficiale è disponibile su <a href="https://alcatrazmilano.it/privacy-policy/" target="_blank" rel="noopener">alcatrazmilano.it/privacy-policy</a>.</p><p class="fine">Ultimo aggiornamento: dicembre 2026.</p>'
  },
  en: {
    lang: 'en', file: 'privacy-en.html', home: 'en.html', title: 'Privacy Policy | The Big Countdown · Alcatraz Milano', desc: 'Notice on the processing of personal data for The Big Countdown page, New Year’s Eve at Alcatraz Milano.', back: '← Back to the page',
    h1: 'Privacy Policy', intro: 'Notice pursuant to Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR) for users of the “The Big Countdown” page (New Year’s Eve, 31 December 2026). Courtesy translation: the Italian version prevails.',
    owner: 'Data controller', ownerBody: `Alcatraz Srls, Via Valtellina 25, 20159 Milano (MI), Italy · VAT no. 12346600153<br>Email: <a href="mailto:info@alcatrazmilano.it">info@alcatrazmilano.it</a> · Tel. <a href="tel:+390269016352">+39 02 690 163 52</a>`,
    data: 'What data this page processes', dataBody: `<ul><li><b>Browsing data.</b> Like any website, the server hosting this page may log technical data (IP address, date and time, requested page, browser) for security and proper operation. It is not used to profile users.</li><li><b>Voluntary communications.</b> If you write to <a href="mailto:${MAIL}">${MAIL}</a> or call/message the numbers listed (phone, WhatsApp), we process the data you provide (name, contact details, content of the request) to reply and handle your information or booking request. Legal basis: pre-contractual measures requested by the data subject (Art. 6.1.b GDPR) and legitimate interest in replying (Art. 6.1.f).</li></ul>`,
    cookies: 'Cookies and tracking tools', cookiesBody: `<p>This page <b>does not install profiling or marketing cookies</b>, does not use analytics tools or advertising pixels and contains no data-collection forms. Fonts, images and video are served by the page itself. For this reason no cookie banner is shown. If tracking tools are introduced in the future, the page will be updated and will ask for consent before activating them.</p><p>The official website’s Cookie Policy is available at <a href="https://alcatrazmilano.it/cookie-policy/" target="_blank" rel="noopener">alcatrazmilano.it/cookie-policy</a>.</p>`,
    third: 'Third-party services and links', thirdBody: '<p>The buttons for tickets, tables and dinner lead to <b>DICE</b> (link.dice.fm), where the purchase takes place. From that point your data is processed by DICE under its own notice. The other links (Google Maps, WhatsApp, alcatrazmilano.it) open external services with their own notices: Alcatraz does not control their processing.</p>',
    keep: 'Retention and recipients', keepBody: '<p>Communication data is kept for as long as needed to handle the request and, afterwards, for legal obligations. It may be processed by authorised Alcatraz staff and by providers of technical services (hosting, email) acting as data processors. Data is not disseminated.</p>',
    rights: 'Your rights', rightsBody: '<p>You may request access, rectification, erasure, restriction, portability and object to processing (Arts. 15-22 GDPR) by writing to <a href="mailto:info@alcatrazmilano.it">info@alcatrazmilano.it</a>. You also have the right to lodge a complaint with the Italian Data Protection Authority (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).</p>',
    full: 'Full notice', fullBody: '<p>The general notice of the official website is available at <a href="https://alcatrazmilano.it/privacy-policy/" target="_blank" rel="noopener">alcatrazmilano.it/privacy-policy</a>.</p><p class="fine">Last updated: December 2026.</p>'
  }
};

function privacy(p) {
  return `<!doctype html>
<html lang="${p.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.title}</title>
  <meta name="description" content="${p.desc}">
  <meta name="robots" content="index,follow">
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="capodanno.css?v=7">
</head>
<body>
  <header><a class="brand" href="${p.home}">THE BIG COUNTDOWN<span>ALCATRAZ / MILANO</span></a><nav><a href="${p.home}">${p.back}</a></nav></header>
  <!-- Testo redatto sulla base di ciò che la pagina fa realmente (nessun cookie, nessun tracker, nessun form). Da far validare al Titolare/DPO prima del go-live. -->
  <main class="doc">
    <h1>${p.h1}</h1>
    <p>${p.intro}</p>
    <h2>${p.owner}</h2><p>${p.ownerBody}</p>
    <h2>${p.data}</h2>${p.dataBody}
    <h2>${p.cookies}</h2>${p.cookiesBody}
    <h2>${p.third}</h2>${p.thirdBody}
    <h2>${p.keep}</h2>${p.keepBody}
    <h2>${p.rights}</h2>${p.rightsBody}
    <h2>${p.full}</h2>${p.fullBody}
  </main>
</body>
</html>
`;
}

for (const lang of ['it', 'en']) {
  fs.writeFileSync(path.join(ROOT, T[lang].file), index(T[lang]));
  fs.writeFileSync(path.join(ROOT, P[lang].file), privacy(P[lang]));
}
console.log('Pagine generate: index.html, en.html, privacy.html, privacy-en.html');
