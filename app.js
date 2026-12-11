const $ = id => document.getElementById(id);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DICE = window.EVENT_CONFIG?.ticketUrl || 'https://link.dice.fm/meta31dicembre';
const MAIL = 'discoteca@alcatrazmilano.it';

function setTubes(id, value) {
  const el = $(id), text = String(value).padStart(2, '0');
  if (el.dataset.value === text) return;
  const first = !el.dataset.value;
  el.dataset.value = text;
  el.setAttribute('aria-label', text);
  el.innerHTML = [...text].map(d => `<span class="atomic-tube" aria-hidden="true"><svg class="filament" viewBox="0 0 80 120" focusable="false"><text x="40" y="62" text-anchor="middle" dominant-baseline="central">${d}</text></svg></span>`).join('');
  if (!first && !reduceMotion) el.animate([{transform: 'translateY(-7px)', opacity: .35}, {transform: 'none', opacity: 1}], {duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)'});
}

const EN = document.documentElement.lang === 'en';
const LOCALE = EN ? 'en-GB' : 'it-IT';
const cities = [
  {name: EN ? 'Milan' : 'Milano', zone: 'Europe/Rome', offset: 1},
  {name: 'Tokyo', zone: 'Asia/Tokyo', offset: 9},
  {name: 'Mexico City', zone: 'America/Mexico_City', offset: -6},
  {name: 'New York', zone: 'America/New_York', offset: -5},
  {name: 'Rio de Janeiro', zone: 'America/Sao_Paulo', offset: -3}
];
// Tappe musicali (ora italiana). One World usa il countdown di Milano.
const stops = [
  ['00:00', EN ? 'MILAN' : 'MILANO', 'GOLD EXPLOSION', 'Midnight Celebration / Party Anthems', 0],
  ['01:00', 'TOKYO', 'NEON NIGHTS', 'Pop Hits / White Girl Music', 1],
  ['02:00', 'MEXICO CITY', 'LATIN TAKEOVER', 'Reggaeton / Dembow / Latin Hits', 2],
  ['03:00', 'NEW YORK', 'URBAN EMPIRE', 'Hip Hop / Trap / Urban Hits', 3],
  ['04:00', 'RIO DE JANEIRO', 'CARNIVAL EXPLOSION', 'Brazilian Funk / Latin Party Hits', 4],
  ['05:00', 'ONE WORLD', 'THE LAST DANCE', 'Greatest Hits / Sing Along', 0]
];
let selected = 0, celebrated = false;

function update(now = new Date()) {
  const st = stops[selected], c = cities[st[4]], target = Date.UTC(2027, 0, 1) - c.offset * 3600000, diff = Math.max(0, Math.floor((target - now.getTime()) / 1000));
  setTubes('days', Math.floor(diff / 86400));
  setTubes('hours', Math.floor(diff / 3600) % 24);
  setTubes('minutes', Math.floor(diff / 60) % 60);
  setTubes('seconds', diff % 60);
  const oneWorld = selected === 5;
  $('cityName').textContent = oneWorld ? 'ONE WORLD' : c.name.toUpperCase();
  $('zone').textContent = oneWorld ? (EN ? 'Milan countdown' : 'Countdown di Milano') : c.zone + ' / UTC' + (c.offset >= 0 ? '+' : '') + c.offset;
  $('localTime').textContent = (EN ? 'LOCAL TIME ' : 'ORA LOCALE ') + new Intl.DateTimeFormat(LOCALE, {timeZone: c.zone, hour: '2-digit', minute: '2-digit', second: '2-digit'}).format(now);
  if (diff === 0 && !celebrated && st[4] === 0) { celebrated = true; confetti(); }
  $('midnight').textContent = diff > 0
    ? (EN ? 'Countdown to midnight on 1 January 2027 in ' : 'Countdown alla mezzanotte del 1 gennaio 2027 a ') + c.name + '.'
    : (EN ? 'Happy 2027, ' : 'Buon 2027, ') + c.name + '!';
}

// Un solo pannello: la tappa scelta aggiorna countdown, genere e orario.
function select(i) {
  selected = i;
  document.querySelectorAll('#stops button').forEach((el, j) => el.setAttribute('aria-pressed', i === j));
  const st = stops[i];
  $('chapter-time').textContent = st[0];
  $('chapter-title').textContent = st[2];
  $('chapter-music').textContent = st[3];
  update();
}
stops.forEach((st, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'stop';
  b.innerHTML = `<time>${st[0]}</time><span class="stop-city">${st[1]}</span><span class="stop-genre">${st[2]}</span>`;
  b.setAttribute('aria-pressed', i === selected);
  b.onclick = () => select(i);
  $('stops').append(b);
});
select(0);
setInterval(() => update(), 1000);

// CTA: biglietti → DICE; tavoli e info → finestra con i canali ufficiali.
const messages = EN ? {
  tavoli: ['Your night, at your table.', 'Pick your table on DICE (after clicking “Buy” you will find the options) or write to us.', [['Tables and dinner on DICE ↗', DICE], ['Write to ' + MAIL, 'mailto:' + MAIL + '?subject=Table%2031%20December'], ['Call or WhatsApp: +39 380 753 2229', 'tel:+393807532229']]],
  info: ['Let’s talk.', 'Dinner doors 19:30, nightclub doors 21:30. For information on tickets, tables and the night:', [['Write to ' + MAIL, 'mailto:' + MAIL], ['Office: +39 02 690 163 52', 'tel:+390269016352']]]
} : {
  tavoli: ['La notte, al tuo tavolo.', 'Scegli il tavolo su DICE (dopo il click su «Compra» trovi le opzioni) oppure scrivici.', [['Tavoli e cena su DICE ↗', DICE], ['Scrivi a ' + MAIL, 'mailto:' + MAIL + '?subject=Tavolo%2031%20dicembre'], ['Chiama o scrivi su WhatsApp: 380 753 2229', 'tel:+393807532229']]],
  info: ['Parliamone.', 'Porte cena 19:30, porte discoteca 21:30. Per informazioni su biglietti, tavoli e serata:', [['Scrivi a ' + MAIL, 'mailto:' + MAIL], ['Segreteria: 02 690 163 52', 'tel:+390269016352']]]
};
document.querySelectorAll('[data-action]').forEach(b => b.onclick = () => {
  if (b.dataset.action === 'biglietti') { window.open(DICE, '_blank', 'noopener'); return; }
  const m = messages[b.dataset.action];
  $('modalTitle').textContent = m[0];
  $('modalCopy').textContent = m[1];
  $('modalLinks').replaceChildren(...m[2].map(([label, href]) => Object.assign(document.createElement('a'), {textContent: label, href, target: href.startsWith('http') ? '_blank' : '', rel: 'noopener'})));
  $('modal').showModal();
});
document.querySelectorAll('.close,.close-bottom').forEach(b => b.onclick = () => $('modal').close());
$('modal').addEventListener('click', e => { if (e.target === $('modal')) { const r = $('modal').getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $('modal').close(); } });

const siteHeader = document.querySelector('header');
function syncHeader() { const collapsed = window.scrollY > 90; siteHeader.classList.toggle('is-collapsed', collapsed); siteHeader.inert = collapsed; }
window.addEventListener('scroll', syncHeader, {passive: true}); syncHeader();

// Coriandoli dorati a mezzanotte di Milano (anteprima: #festa).
function confetti() {
  if (reduceMotion) return;
  const c = $('confetti'), ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight; c.classList.add('on');
  const colors = ['#f5c542', '#ffe58a', '#db76ff', '#99ff3c', '#ffffff'];
  const bits = Array.from({length: 220}, () => ({x: Math.random() * c.width, y: -20 - Math.random() * c.height * .6, w: 5 + Math.random() * 7, h: 8 + Math.random() * 10, vy: 2 + Math.random() * 4, vx: -1.5 + Math.random() * 3, r: Math.random() * 6, vr: -.2 + Math.random() * .4, c: colors[Math.floor(Math.random() * colors.length)]}));
  let frames = 0;
  (function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    bits.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); });
    if (++frames < 420) requestAnimationFrame(draw); else { ctx.clearRect(0, 0, c.width, c.height); c.classList.remove('on'); }
  })();
}
if (location.hash === '#festa') setTimeout(confetti, 600);

// Effetti: comparsa a cascata di orari e card, luce che segue il puntatore. Disattivati con prefers-reduced-motion.
if (!reduceMotion) {
  const targets = document.querySelectorAll('.door, .dish, .cenone-cover, .console');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
    targets.forEach(el => io.observe(el));
  }
  document.querySelectorAll('.dish, .door').forEach(el => el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));
}
