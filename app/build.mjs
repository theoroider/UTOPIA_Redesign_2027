import { cp, mkdir, writeFile } from 'node:fs/promises';
import { artists, events, products, team, euros } from './src/content.mjs';
import { eventPages, eventsIndex } from './src/event-pages.mjs';

const pages = { home: 'Home', artists: 'Artists', events: 'Events', shop: 'Shop', about: 'About', info: 'Service & Rechtliches' };
const routes = Object.keys(pages);
const navOrder = ['artists', 'events', 'home', 'shop', 'about'];
const star = '<span class="star" aria-hidden="true">✱</span>';
const wordmark = '<img src="ROOTassets/brand-wordmark.png" alt="UTOPIA" width="95" height="31">';
const bag = '<span class="bag-icon" aria-hidden="true"></span>';

function link(route, label, style = '') {
  return `<a class="${style}" href="${route === 'home' ? 'ROOT' : `ROOT${route}/`}">${label}</a>`;
}

function nav(current, isDetail) {
  return navOrder.map(route => {
    const showLogo = route === 'home';
    const label = showLogo ? wordmark : pages[route];
    const style = showLogo ? 'nav-link nav-home' : 'nav-link';
    const attributes = `${current === route ? ` aria-current="${isDetail ? 'location' : 'page'}"` : ''}${showLogo ? ' aria-label="Utopia – Startseite"' : ''}`;
    return link(route, label, style).replace('<a ', `<a${attributes} `);
  }).join('');
}

function eventCard(event, index) {
  return `<article class="card event-card" data-category="${event.type}">
    <a href="ROOTevents/${event.id}/">
    <div class="art ${event.art}" aria-hidden="true"><div class="art-form"></div><span class="print-word">${['FREI<br>RAUM', 'DRUCK<br>MACHEN', 'ZWISCHEN<br>RÄUME'][index]}</span></div>
    <div class="event-info"><div class="date"><strong>${event.day}</strong><span>${event.month}</span></div>
      <div><p class="meta">${event.type}</p><h3>${event.title}</h3></div><span class="event-arrow" aria-hidden="true">↗</span></div>
    </a>
  </article>`;
}

const eventCards = events.map(eventCard).join('');

function intro(label, title, copy) {
  return `<section class="page-intro wrap"><p class="eyebrow">${star} ${label}</p><h1>${title}</h1><p class="intro-copy">${copy}</p></section>`;
}

function profileImage(person, group, eager) {
  const artist = group === 'artists';
  const picture = artist ? `artist-${person.id}.webp` : `team-${person.id}.jpg`;
  const alt = artist ? 'Beispielporträt' : 'Schwarz-Weiß-Porträt';
  return `<img src="ROOTassets/${picture}" alt="${alt}" width="${person.width ?? 420}" height="${person.height ?? 500}"${eager ? '' : ' loading="lazy"'}>`;
}

function profileCard(person, group, { eager = false, inDirectory = false } = {}) {
  return `<article class="profile-card"${inDirectory ? ' data-artist' : ''}>
    <a href="ROOT${group}/${person.id}/">
      ${profileImage(person, group, eager)}
      <div class="profile-caption"><div><h3>${person.name}</h3>${person.type ? `<p>${person.type}</p>` : ''}</div><span aria-hidden="true">↗</span></div>
    </a>
  </article>`;
}

function profilePage(person, group) {
  const artist = group === 'artists';
  return `<article class="wrap profile-detail">
    <a class="back-link" href="ROOT${group}/${artist ? '#verzeichnis' : '#team'}">← ${artist ? 'Alle Artists' : 'Zum Team'}</a>
    <div class="profile-bio">
      ${profileImage(person, group, true)}
      <div>${artist ? `<p class="eyebrow">${person.type}</p>` : ''}<h1>${person.name}</h1>${artist ? `<p class="intro-copy">${person.description}</p><p class="sample">Fiktives Beispielprofil</p>` : ''}</div>
    </div>
    ${artist ? `<section class="profile-works"><h2>Werke &amp; Ausstellungen</h2><article class="card">
      <div class="art ${person.work.art}" aria-hidden="true"><div class="art-form"></div><span class="print-word">${person.work.title}</span></div>
      <div class="card-copy"><p class="meta">${person.work.category}</p><h3>${person.work.title}</h3></div>
    </article></section>` : ''}
  </article>`;
}

const content = {
  home: `<section class="video-hero" aria-label="Utopia Videosequenz">
    <video class="hero-video" muted loop playsinline preload="none" poster="ROOTassets/utopia-live.jpg" data-src="ROOTassets/utopia-intro.webm" aria-hidden="true"></video>
    <h1 class="hero-brand">${wordmark}</h1>
    <a class="hero-more" href="#utopia">Mehr Infos <span aria-hidden="true">↓</span></a>
    <button class="video-toggle" type="button" aria-label="Video pausieren" hidden><span aria-hidden="true">Ⅱ</span></button>
  </section>
  <div class="home-paper">
    <section class="home-intro wrap" id="utopia">
      <div><h2>Was zum F*ck ist Utopia?</h2>
      <p>Wir sind ein Salzburger Kunst- und Jugendverein. Mit Ausstellungen, Live-Sets und Workshops schaffen wir Platz für junge Kunst und neue Ideen.</p></div>
      <img src="ROOTassets/brand-exhibition.webp" alt="Schwarz-Weiß-Foto von Besucher:innen im Ausstellungsraum" width="940" height="541" loading="lazy">
    </section>
    <section class="section wrap home-program"><div class="section-head"><div><p class="eyebrow">${star} BEISPIELPROGRAMM</p><h2>Was geht?</h2></div>${link('events', 'Alle Events', 'button outline')}</div>
      <div class="grid">${eventCards}</div>
    </section>
    <section class="home-cta wrap"><h2>Werde Teil von Utopia.</h2>${link('about', 'Utopia kennenlernen', 'button primary')}<a class="button outline" href="ROOTevents/a27/">Zum Open Call</a></section>
  </div>`,
  events: eventsIndex,
  artists: `<div class="paper-page">
    <section class="directory-hero wrap" aria-labelledby="artists-title">
      <div class="directory-head"><h1 id="artists-title">Artists</h1><search class="artist-search" hidden><label for="artist-query">Im A–Z-Verzeichnis suchen</label><input id="artist-query" type="search" placeholder="Name oder Sparte" aria-controls="artist-directory"></search></div>
      <div class="portrait-heading" data-featured><h2>Artists of the Week</h2><p class="sample">Fiktive Beispielprofile</p></div>
      <div class="portrait-grid featured-grid" data-featured>${artists.map(artist => profileCard(artist, 'artists', { eager: true })).join('')}</div>
    </section>
    <section class="directory-list wrap" id="verzeichnis" aria-labelledby="az-title">
      <h2 id="az-title">Artists von A bis Z</h2>
      <p class="sr-only" data-result-count role="status"></p><p class="directory-empty" hidden>Keine Artists gefunden.</p>
      <div class="portrait-grid" id="artist-directory">${[...artists].sort((a, b) => a.name.localeCompare(b.name, 'de-AT')).map(artist => profileCard(artist, 'artists', { inDirectory: true })).join('')}</div>
    </section>
  </div>`,
  shop: `${intro('EDITIONEN & MERCH', 'Shop', 'Entwürfe für Prints und Textilien aus dem Utopia-Umfeld.')}
    <section class="section section-body wrap" aria-label="Shopartikel"><div class="shop-bar"><p class="sample">Demo-Shop</p><button class="button outline" type="button" data-open-cart>${bag} Warenkorb (<span data-cart-count>0</span>)</button></div>
      <div class="grid">${products.map(product => `<article class="card"><div class="product-art ${product.id}" aria-hidden="true"><span><img src="ROOTassets/brand-wordmark.png" alt="" width="95" height="31"></span></div><div class="card-copy"><p class="meta">${product.edition}</p><h2>${product.name}</h2><p>${product.description}</p><div class="product-actions"><strong>${euros(product.price)}</strong><button class="button primary" type="button" data-add="${product.id}">In den Warenkorb</button></div></div></article>`).join('')}</div>
    </section>
    <dialog aria-labelledby="cart-title" class="cart"><div class="cart-head"><h2 id="cart-title">Warenkorb</h2><form method="dialog"><button class="close" aria-label="Warenkorb schließen">×</button></form></div><div data-cart-items></div><p class="cart-note">Demo-Shop. Die Auswahl bleibt in diesem Browser.</p></dialog>
    <p class="sr-only" role="status" data-cart-status></p>`,
  about: `<div class="paper-page">
    <section class="about-intro wrap"><h1>About Utopia</h1><p class="intro-copy">Utopia ist ein Salzburger Kunst- und Jugendverein. Mit Ausstellungen, Musik und Workshops geben wir jungen Menschen Raum, eigene Arbeiten zu zeigen und Kultur gemeinsam zu gestalten.</p></section>
    <section class="team-section wrap" id="team" aria-labelledby="team-title">
      <figure class="team-banner"><img src="ROOTassets/team-banner.jpg" alt="Schwarz-Weiß-Gruppenfoto des vierköpfigen Utopia-Teams" width="1600" height="745"></figure>
      <div class="portrait-heading"><h2 id="team-title">Das Team</h2></div>
      <div class="portrait-grid">${team.map(member => profileCard(member, 'about')).join('')}</div>
    </section>
  </div>`,
  info: `${intro('UTOPIA SALZBURG', 'Service &amp; Rechtliches', 'Infos zum Verein, zur Bewerbung und zum Shop.')}
    <div class="info-sections wrap">
      <section id="hilfe"><h2>Hilfe &amp; Kontakt</h2><p>Die offizielle Kontaktadresse des Vereins folgt.</p><p>Im <a href="ROOTevents/a27/">A27-Formular</a> kannst du deine Bewerbung vorbereiten und als Textdatei herunterladen. Dort werden auch die Frist und die Einreichadresse ergänzt.</p></section>
      <section id="services"><h2>Services</h2><p>Aktuelle Open Calls und Rückblicke findest du unter <a href="ROOTevents/">Events</a>. Infos zu Ausstellungen, Musik und Workshops findest du auch auf der <a href="ROOTabout/">Vereinsseite</a>.</p><p>Der <a href="ROOTshop/">Shop</a> ist eine Vorschau mit lokalem Warenkorb.</p></section>
      <section id="impressum"><h2>Impressum</h2><p>Utopia, Kunst- und Jugendverein in Salzburg. Die vollständigen Vereins- und Kontaktdaten werden ergänzt.</p></section>
      <section id="datenschutz"><h2>Datenschutz</h2><p>Die A27-Angaben werden für den Download in deinem Browser verarbeitet. Der Warenkorb speichert deine Produktauswahl lokal im Browser. Weitere Angaben zum Datenschutz folgen.</p></section>
    </div>`,
};

function page(route, detail) {
  const title = detail?.title ?? pages[route];
  const body = detail?.body ?? content[route];
  return `<!doctype html>
<html lang="de-AT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Utopia, Kunst- und Jugendverein in Salzburg. Events, Artists, Shop und Infos zum Verein.">
  <meta name="theme-color" content="#111110">
  <title>${route === 'home' ? 'Utopia · Kunst- & Jugendverein Salzburg' : `${title} · Utopia Salzburg`}</title>
  <link rel="stylesheet" href="ROOTstyles.css">
  <link rel="icon" type="image/png" href="ROOTassets/favicon.png">
  <script type="module" src="ROOTsite.mjs"></script>
</head>
<body class="route-${route}">
  <a class="skip" href="#main">Zum Inhalt</a>
  <header class="header"><div class="header-inner">
    <nav id="main-nav" class="navigation" aria-label="Hauptnavigation">${nav(route, Boolean(detail))}</nav>
    <a class="header-shop" href="ROOTshop/#warenkorb" aria-label="Zum Warenkorb">${bag}<span data-cart-count>0</span></a>
  </div></header>
  <main id="main">${body}</main>
  <footer class="footer"><div class="wrap footer-inner"><div>${link('home', wordmark, 'wordmark')}<p>Kunst- &amp; Jugendverein · Salzburg</p></div>
    <nav aria-label="Fußnavigation">
      <a class="nav-link" href="ROOTinfo/#hilfe">Hilfe &amp; Kontakt</a><a class="nav-link" href="ROOTinfo/#services">Services</a>
      <a class="nav-link" href="ROOTinfo/#impressum">Impressum</a><a class="nav-link" href="ROOTinfo/#datenschutz">Datenschutz</a>
    </nav>
  </div></footer>
</body></html>`.replaceAll('ROOT', route === 'home' ? './' : detail ? '../../' : '../');
}

const detailPages = [
  ...eventPages.map(detail => ({ route: 'events', detail })),
  ...[['artists', artists], ['about', team]].flatMap(([route, people]) => people.map(person => ({
    route,
    detail: { id: person.id, title: person.name, body: `<div class="paper-page">${profilePage(person, route)}</div>` },
  }))),
];

await mkdir('dist', { recursive: true });
await Promise.all([
  ...['styles.css', 'site.mjs', 'content.mjs', 'assets'].map(file => cp(`src/${file}`, `dist/${file}`, { recursive: true })),
  ...([...routes.map(route => ({ route })), ...detailPages]).map(async ({ route, detail }) => {
    const base = route === 'home' ? 'dist' : `dist/${route}`;
    const directory = detail ? `${base}/${detail.id}` : base;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, page(route, detail));
  }),
]);
