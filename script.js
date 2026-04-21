/* ============================================
   Tims Rümpel-Team — Vanilla JS
   ============================================ */

// SVG icon helper
const icon = (path, size = 24) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

const ICONS = {
  boxes: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  hammer: '<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
  recycle: '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
  arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  userCheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="12" cy="16" r="2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.96c.91 7.93 1.13 15.13-7.86 17.05A4.86 4.86 0 0 1 11 20"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>',
  sparkles: '<path d="M12 3l1.91 5.36L19 10l-5.09 1.64L12 17l-1.91-5.36L5 10l5.09-1.64L12 3z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
};

// ===== Mobile menu =====
document.getElementById('navToggle').addEventListener('click', () => {
  const menu = document.getElementById('mobileMenu');
  const open = menu.classList.toggle('open');
  document.getElementById('iconMenu').style.display = open ? 'none' : '';
  document.getElementById('iconClose').style.display = open ? '' : 'none';
});
document.querySelectorAll('#mobileMenu a').forEach(a =>
  a.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
    document.getElementById('iconMenu').style.display = '';
    document.getElementById('iconClose').style.display = 'none';
  })
);

// ===== Services =====
const services = [
  { i: 'boxes', t: 'Entrümpelung', d: 'Unsere Entrümpelungsdienste helfen Ihnen, unerwünschte Dinge loszuwerden. Wir machen den Prozess so einfach wie möglich – wir planen und organisieren alles nach Ihren Wünschen.' },
  { i: 'home', t: 'Haushaltsauflösung', d: 'Unser Team übernimmt alle Aufgaben bei der Haushaltsauflösung – Sortieren, Verpacken und Entsorgen. Wertvolle Dinge können verkauft oder gespendet werden.' },
  { i: 'building', t: 'Wohnungsauflösung', d: 'Eine Wohnungsauflösung kann emotional und organisatorisch fordernd sein. Egal ob nach Umzug, Todesfall oder Wohnraumwechsel – wir übernehmen das für Sie.' },
  { i: 'briefcase', t: 'Firmenauflösung', d: 'Unsere Firmenauflösungen helfen Unternehmen beim einfachen Übergang. Lösungen, die genau auf die Bedürfnisse Ihrer Firma zugeschnitten sind.' },
  { i: 'truck', t: 'Transporte', d: 'Ob privat, gewerblich oder mit besonderen Anforderungen – wir bieten passende Lösungen. Sicher verpackt und zuverlässig transportiert.' },
  { i: 'coins', t: 'Wertanrechnung', d: 'Transparente und faire Wertanrechnung für alle Gegenstände, die wir während der Entrümpelung übernehmen können. Direkte Begutachtung vor Ort.' },
  { i: 'heart', t: 'Todesfall Entrümpelung', d: 'Ein Todesfall bringt viele Aufgaben mit sich. Wir übernehmen einfühlsam und diskret – stets mit Respekt vor persönlichen Erinnerungen.' },
  { i: 'hammer', t: 'Abbrucharbeiten', d: 'Ob Teilabriss oder kompletter Rückbau – wir arbeiten nach aktuellen Sicherheitsstandards und sorgen für fachgerechte Entsorgung aller Materialien.' },
  { i: 'recycle', t: 'Messie Wohnung', d: 'Messie-Wohnungen erfordern besondere Sorgfalt. Wir entrümpeln gründlich, diskret und ohne Vorurteile – Schritt für Schritt zur bewohnbaren Wohnung.' },
];
document.getElementById('servicesGrid').innerHTML = services.map(s => `
  <article class="service-card">
    <div class="service-icon">${icon(ICONS[s.i])}</div>
    <h3>${s.t}</h3>
    <p>${s.d}</p>
    <a href="#kontakt" class="service-link">Mehr erfahren ${icon(ICONS.arrow, 16)}</a>
  </article>
`).join('');

// ===== Benefits =====
const benefits = [
  { i: 'userCheck', t: 'Direkter Service vom Profi', d: 'Wir übernehmen jede Aufgabe selbst – vom Erstkontakt bis zur Umsetzung. Kurze Wege, klare Kommunikation und ein eingespieltes Team mit Erfahrung.' },
  { i: 'users', t: 'Persönlicher Ansprechpartner', d: 'Bei uns haben Sie von Anfang an eine feste Kontaktperson. So bleibt alles übersichtlich und Sie wissen jederzeit, an wen Sie sich wenden können.' },
  { i: 'calc', t: 'Transparent & fair kalkuliert', d: 'Keine versteckten Kosten: Unsere Angebote sind klar nachvollziehbar und individuell auf Ihre Bedürfnisse abgestimmt.' },
  { i: 'calendar', t: 'Flexible Terminvergabe', d: 'Wir richten uns nach Ihnen – auch kurzfristige Termine oder Wochenend-Einsätze sind möglich, damit alles reibungslos verläuft.' },
  { i: 'leaf', t: 'Umweltgerechte Entsorgung', d: 'Was wir entsorgen, wird nach aktuellen Umweltstandards sortiert und zugeführt. Verantwortungsvoll – gegenüber Ihnen und der Umwelt.' },
  { i: 'sparkles', t: 'Rundum-sorglos-Service', d: 'Von der Planung über die Durchführung bis zur besenreinen Übergabe: Wir übernehmen alles. Damit Sie den Kopf frei haben.' },
];
document.getElementById('benefitsGrid').innerHTML = benefits.map(b => `
  <div class="benefit-card">
    <div class="benefit-icon">${icon(ICONS[b.i])}</div>
    <h3>${b.t}</h3>
    <p>${b.d}</p>
  </div>
`).join('');

// ===== Testimonials =====
const reviews = [
  { name: 'Martina Scholz', type: 'Privat', text: 'Die Entrümpelung meiner alten Wohnung verlief absolut reibungslos. Das Team von Tim war pünktlich, freundlich und hat extrem sorgfältig gearbeitet.' },
  { name: 'Thomas Krüger', type: 'Privat', text: 'Nach dem Todesfall in der Familie stand eine komplette Haushaltsauflösung an. Tim hat uns mit viel Einfühlungsvermögen und Professionalität unterstützt.' },
  { name: 'Leonie Hartmann', type: 'Privat', text: 'Ich habe Tim für eine Entrümpelung meines Kellers und Dachbodens beauftragt. Innerhalb weniger Stunden war alles besenrein. Absolut respektvoll.' },
  { name: 'Markus Heller', type: 'Privat', text: 'Für die Haushaltsauflösung meiner Großmutter habe ich verschiedene Anbieter verglichen. Tim war am sympathischsten und am transparentesten. Klare Empfehlung!' },
  { name: 'Sabine Albrecht', type: 'Privat', text: 'Ich musste kurzfristig eine Wohnungsauflösung organisieren und war begeistert, wie schnell Tim reagieren konnte. Das Ergebnis hat meine Erwartungen übertroffen.' },
  { name: 'Andreas Vogt', type: 'Privat', text: 'Die Entrümpelung unseres Hauses war in kürzester Zeit erledigt. Sauber, schnell und absolut zuverlässig. Ich empfehle das Team gerne weiter!' },
  { name: 'Claudia Neumann', type: 'Privat', text: 'Die Haushaltsauflösung meiner Eltern war emotional belastend. Das Team hat mit viel Respekt und Feingefühl gearbeitet – das war nicht selbstverständlich.' },
  { name: 'Jens Bauer', type: 'Privat', text: 'Vom ersten Gespräch bis zur Übergabe lief alles absolut professionell. Freundlicher Service, pünktliches Erscheinen und ein starkes Team!' },
  { name: 'Katharina Seidel', type: 'Gewerbe', text: 'Die Entrümpelung eines alten Gewerbeobjekts war kein leichtes Projekt, aber Tim hat es mit Leichtigkeit gemeistert. Alles lief reibungslos.' },
];
const starSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
document.getElementById('tmGrid').innerHTML = reviews.map(r => `
  <figure class="tm-card">
    <div class="tm-quote-icon">${icon(ICONS.quote, 32)}</div>
    <div class="tm-stars">${starSvg.repeat(5)}</div>
    <blockquote class="tm-text">„${r.text}"</blockquote>
    <figcaption class="tm-foot">
      <div class="tm-avatar">${r.name.split(' ').map(n => n[0]).join('')}</div>
      <div>
        <div class="tm-name">${r.name}</div>
        <div class="tm-meta">${r.type} · Google Bewertung</div>
      </div>
    </figcaption>
  </figure>
`).join('');

// ===== FAQ =====
const faqs = [
  { q: 'Was kostet eine Entrümpelung bei Tims Rümpel-Team?', a: 'Die Kosten hängen vom Aufwand, der Menge des zu entsorgenden Materials und dem Arbeitsaufwand ab. Wir bieten dir nach einer kostenlosen Besichtigung ein transparentes Festpreisangebot – ohne versteckte Kosten.' },
  { q: 'Wie schnell kann eine Entrümpelung durchgeführt werden?', a: 'Wir sind flexibel und reagieren schnell: Oft können wir innerhalb von 24 bis 72 Stunden mit der Entrümpelung beginnen. Bei dringenden Fällen sind kurzfristige Termine möglich.' },
  { q: 'Muss ich bei der Entrümpelung persönlich anwesend sein?', a: 'Nein, du musst nicht vor Ort sein. Nach einer Schlüsselübergabe oder in Absprache per Telefon oder E-Mail übernehmen wir die komplette Entrümpelung zuverlässig und diskret.' },
  { q: 'Wie entsorgt ihr den anfallenden Müll?', a: 'Als professionelles Entrümpelungsunternehmen achten wir auf Nachhaltigkeit. Alle Abfälle werden fachgerecht getrennt und an zertifizierte Entsorgungsstellen übergeben.' },
  { q: 'Welche Bereiche entrümpelt ihr?', a: 'Wir entrümpeln Wohnungen, Häuser, Keller, Dachböden, Garagen, Schuppen, Lagerhallen und sogar ganze Firmengebäude. Egal ob klein oder groß – wir übernehmen das.' },
  { q: 'Wie läuft eine Entrümpelung ab?', a: 'Du kontaktierst uns, wir besichtigen die Räumlichkeiten kostenlos, erstellen ein Festpreisangebot und erledigen anschließend die komplette Entrümpelung – schnell, sauber und zuverlässig.' },
  { q: 'Gibt es bei euch versteckte Kosten?', a: 'Nein, bei uns gibt es keine versteckten Kosten. Du erhältst ein faires Festpreisangebot – klar kalkuliert, ohne böse Überraschungen am Ende.' },
  { q: 'Seid ihr versichert, falls etwas beschädigt wird?', a: 'Ja, selbstverständlich sind wir haftpflichtversichert. Sollte während der Entrümpelung doch einmal ein Schaden entstehen, übernehmen wir die Verantwortung.' },
];
const faqList = document.getElementById('faqList');
faqList.innerHTML = faqs.map((f, i) => `
  <div class="faq-item${i === 0 ? ' open' : ''}" data-idx="${i}">
    <button class="faq-q" type="button">
      <span>${f.q}</span>
      <span class="faq-toggle">${icon(ICONS.plus, 16)}</span>
    </button>
    <div class="faq-a">${f.a}</div>
  </div>
`).join('');
faqList.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-q');
  if (!btn) return;
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  faqList.querySelectorAll('.faq-item').forEach(it => {
    it.classList.remove('open');
    it.querySelector('.faq-toggle').innerHTML = icon(ICONS.plus, 16);
  });
  if (!isOpen) {
    item.classList.add('open');
    item.querySelector('.faq-toggle').innerHTML = icon(ICONS.minus, 16);
  }
});

// ===== Toast =====
function toast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = message;
  container.appendChild(t);
  setTimeout(() => {
    t.style.transition = 'opacity 0.3s, transform 0.3s';
    t.style.opacity = '0';
    t.style.transform = 'translateX(120%)';
    setTimeout(() => t.remove(), 300);
  }, 4000);
}

// ===== Contact form =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const agree = document.getElementById('agree').checked;
  if (!agree) { toast('Bitte stimmen Sie der Datenschutzrichtlinie zu.', 'error'); return; }
  const form = e.target;
  if (!form.checkValidity()) { toast('Bitte alle Pflichtfelder ausfüllen.', 'error'); return; }
  const btn = document.getElementById('submitBtn');
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = 'Bitte warten…';
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = original;
    form.reset();
    document.getElementById('agree').checked = false;
    toast('Vielen Dank! Wir melden uns innerhalb von 24 Stunden.', 'success');
  }, 900);
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
