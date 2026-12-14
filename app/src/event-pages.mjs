import { events } from './content.mjs';

const back = '<a class="back-link" href="ROOTevents/">← Alle Events</a>';
const editions = [
  { id: 'a27', title: 'Utopia Annum 2027', status: 'Open Call' },
  { id: 'a26', title: 'Utopia Annum 2026', status: 'Abgeschlossen' },
  { id: 'a25', title: 'Utopia Annum 2025', status: 'Abgeschlossen' },
];

function editionLink({ id, title, status }) {
  return `<a class="event-edition" id="${id}" href="ROOTevents/${id}/">
    <span>${id.toUpperCase()}</span><strong>${title}</strong><small>${status} <span aria-hidden="true">↗</span></small>
  </a>`;
}

export const eventsIndex = `<div class="events-page"><h1 class="sr-only">Events</h1>
  <div class="events-stack">
    <section aria-labelledby="open-calls"><h2 id="open-calls">Open Calls</h2>${editionLink(editions[0])}</section>
    <section class="event-archive" aria-labelledby="archive-title"><h2 id="archive-title">Archiv</h2>${editions.slice(1).map(editionLink).join('')}</section>
  </div>
</div>`;

function archiveImage(asset, caption) {
  return `<figure><a href="ROOTassets/${asset}.webp"><img src="ROOTassets/${asset}.webp" alt="${caption} in voller Größe öffnen" loading="lazy"></a><figcaption>${caption}</figcaption></figure>`;
}

// Names and group credits are transcribed from the A26 programme leaflet.
const soloArtists = [
  'Marlene Kloud', 'Ronja Eher-Andersen', 'Kilian', 'Sarah Huber', 'Sophia Walder', 'Valentina Mayr',
  'Cornelia Hörack', 'Lea', 'Robert Majoresz', 'Miriam Viehhauser', 'Elena Wallner', 'Franziska Kreuter',
  'Lucia Ellmer', 'Marc Zaglmayr', 'Eleonora Maria Kaiser', 'Maria Schneider', 'Elena Ackerer', 'Louis',
  'Asya Celikkaya', 'Julian Zauner', 'Sadin Abdic', 'Jana Pölzleitner', 'Valentina Brunner', 'Nastasia',
  'VÆiN', 'mia camie', 'YND Davy', 'Luis Mamoser', 'Isabella Reichl', 'LOU.', 'Theo Roider', 'Jonas Ebner',
  'Dennis Reiner',
].map(name => ({ name, credit: name === 'LOU.' ? 'Mit Antonio Moutafis / AntoniBeatz' : '' }));

const artistGroups = [
  { name: 'AKZEPTANZ', credit: 'Lina Husejnovic, Konstantin Müller, Luna Ceschin, Lukas Maislinger' },
  { name: 'FRAKTUR', credit: 'Jannick Tauberer / svensson, Ian Well' },
  { name: 'Wild Riots', credit: 'Danny Ritz, Johnny Dee, Paul Makari' },
  { name: 'Gebrüder Gais', credit: 'Robin Kremser, Clemens Fleckl, David Bräunlich, Florian Krispler' },
  { name: 'BewegtBildMeister', credit: 'Paul R., Philip S., Vincent S., Luca B., Niclas W.' },
  { name: 'zwischenBlicken', credit: 'Emily Victoria Kögl, Konstantin Lohninger' },
];

function archiveArtistCard({ name, credit, workTitle, photos = [] }) {
  const initials = name.split(' ').slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return `<li class="archive-artist">
    <figure class="work-gallery" data-work-gallery aria-label="Werkfotos – ${name}">
      <div class="work-frames">
        ${photos.length ? photos.map(({ file, alt }, index) => `<img src="ROOTassets/${file}" alt="${alt}" loading="lazy" data-work-photo${index ? ' hidden' : ''}>`).join('') : '<span class="work-placeholder">Werkfoto folgt</span>'}
      </div>
      <button class="work-arrow work-prev" type="button" data-work-step="-1" aria-label="Vorheriges Werkfoto" disabled><span aria-hidden="true">‹</span></button>
      <button class="work-arrow work-next" type="button" data-work-step="1" aria-label="Nächstes Werkfoto" disabled><span aria-hidden="true">›</span></button>
      ${photos.length > 1 ? `<figcaption class="work-position" aria-live="polite">1 / ${photos.length}</figcaption>` : ''}
    </figure>
    <div class="archive-artist-profile">
      <span class="artist-initials" aria-hidden="true">${initials}</span>
      <div><h4>${name}</h4>${workTitle ? `<p>${workTitle}</p>` : ''}${credit ? `<p>${credit}</p>` : ''}</div>
    </div>
  </li>`;
}

const archive = `<article class="event-detail wrap">
  ${back}
  <header class="edition-hero">
    <div><p class="eyebrow">A26 / ARCHIV</p><h1>Utopia<br>Annum 2026</h1>
      <p class="event-location">16.–17. Mai 2026 · Künstlerhaus Salzburg</p>
      <p class="event-lede">Beim Museumswochenende zeigte Utopia Kunst aus der Salzburger Jugendszene. Die Open-Call-Ausstellung an der Hellbrunner Straße 3 wurde an beiden Tagen von Live-Acts begleitet.</p>
    </div>
    <a class="edition-cover" href="ROOTassets/annum-poster.webp"><img src="ROOTassets/annum-poster.webp" alt="Ausstellungsplakat in voller Größe öffnen" width="775" height="1050"></a>
  </header>
  <nav class="archive-nav" aria-label="Inhalt des Rückblicks">
    <a href="#werke">Artists &amp; Werke</a><a href="#programm">Programm</a><a href="#plakate">Plakate</a><a href="#fotos">Fotos</a><a href="#rezensionen">Rezensionen</a>
  </nav>
  <section class="archive-section" id="werke">
    <h2>Artists &amp; Werke</h2>
    <p class="archive-note">Mitwirkende laut <a href="ROOTassets/annum-programme.webp">A26-Programmheft ↗</a></p>
    <section class="archive-artist-section" aria-labelledby="archive-solo-title">
      <h3 id="archive-solo-title">Solo-Artists</h3>
      <ul class="archive-artists">${soloArtists.map(archiveArtistCard).join('')}</ul>
    </section>
    <section class="archive-artist-section" aria-labelledby="archive-groups-title">
      <h3 id="archive-groups-title">Gruppen</h3>
      <ul class="archive-artists">${artistGroups.map(archiveArtistCard).join('')}</ul>
    </section>
  </section>
  <section class="archive-section" id="programm">
    <h2>Programm &amp; Live-Acts</h2>
    <div class="programme-grid">
      <div><h3>Samstag, 16. Mai</h3><dl>
        <div><dt>10:00–20:00</dt><dd>Ausstellung</dd></div>
        <div><dt>15:00</dt><dd>Mia Camie</dd></div>
        <div><dt>17:00</dt><dd>YND Davy</dd></div>
      </dl></div>
      <div><h3>Sonntag, 17. Mai</h3><dl>
        <div><dt>10:00–18:00</dt><dd>Ausstellung</dd></div>
        <div><dt>15:00</dt><dd>Wild Riots</dd></div>
      </dl></div>
    </div>
  </section>
  <section class="archive-section" id="plakate">
    <h2>Plakate &amp; Drucksachen</h2>
    <div class="archive-grid">
      ${archiveImage('annum-poster', 'Ausstellungsplakat')}
      ${archiveImage('annum-timetable', 'Timetable der Live-Acts')}
      ${archiveImage('annum-ynd-davy', 'YND Davy')}
      ${archiveImage('annum-open-call', 'Open Call 2026')}
      ${archiveImage('annum-programme', 'Programmheft mit Künstlerliste')}
    </div>
  </section>
  <section class="archive-section" id="fotos">
    <h2>Ausstellungsfotos</h2>
    <figure class="archive-photo">
      <a href="ROOTassets/brand-exhibition.webp"><img src="ROOTassets/brand-exhibition.webp" alt="Schwarz-Weiß-Foto von Besucher:innen im Ausstellungsraum, in voller Größe öffnen" width="940" height="541" loading="lazy"></a>
      <figcaption>Ausstellungsmotiv aus dem Utopia-Bildmaterial</figcaption>
    </figure>
    <p class="archive-note">Die Fotogalerie zu A26 folgt.</p>
  </section>
  <section class="archive-section" id="rezensionen"><h2>Rezensionen &amp; Presse</h2><p class="archive-note">Hier ist Platz für Presseberichte und Besprechungen zu A26.</p></section>
</article>`;

const openCall = `<article class="event-detail wrap open-call">
  ${back}
  <header class="edition-hero">
    <div><p class="eyebrow">A27 / OPEN CALL</p><h1>Utopia<br>Annum 2027</h1>
      <p class="event-lede">Du möchtest dein Werk bei A27 zeigen? Trage deine Angaben ein und lade deine Bewerbung als Entwurf herunter. Frist und Einreichadresse folgen.</p>
    </div>
  </header>
  <section class="application-panel" aria-labelledby="application-title">
    <h2 id="application-title">Bewerbung für A27</h2>
    <p>Mit * markierte Felder sind Pflichtfelder.</p>
    <noscript><p>Zum Herunterladen des Entwurfs muss JavaScript aktiviert sein.</p></noscript>
    <form method="post" id="a27-application">
      <fieldset disabled>
        <legend>Über dich</legend>
        <div class="form-grid">
          <label>Vorname *<input name="Vorname" autocomplete="given-name" required maxlength="100"></label>
          <label>Nachname *<input name="Nachname" autocomplete="family-name" required maxlength="100"></label>
          <label>Künstlername<input name="Künstlername" maxlength="160"></label>
          <label>Alter in Jahren *<input type="number" name="Alter in Jahren" min="1" step="1" required></label>
          <label>E-Mail *<input type="email" name="E-Mail" autocomplete="email" required maxlength="254"></label>
          <label>Wohnort<input name="Wohnort" autocomplete="address-level2" maxlength="120"></label>
        </div>
      </fieldset>
      <fieldset disabled>
        <legend>Dein Werk</legend>
        <div class="form-grid">
          <label>Werkname *<input name="Werkname" required maxlength="160"></label>
          <label>Entstehungsdatum oder Jahr *<input name="Entstehungsdatum oder Jahr" placeholder="z. B. 2026" required maxlength="60"></label>
          <label>Sparte oder Medium *<input name="Sparte oder Medium" placeholder="z. B. Fotografie" required maxlength="120"></label>
          <label>Maße oder Dauer<input name="Maße oder Dauer" placeholder="z. B. 50 × 70 cm" maxlength="120"></label>
          <label class="form-wide">Beschreibung *<textarea name="Beschreibung" rows="5" required maxlength="3000"></textarea></label>
          <label class="form-wide">Link zu Werkfotos, Video oder Hörprobe<input type="url" name="Werkdokumentation" placeholder="https://…" maxlength="2048"></label>
          <label>Portfolio oder Website<input type="url" name="Portfolio" placeholder="https://…" maxlength="2048"></label>
          <label>Technikbedarf oder Hinweise<input name="Technikbedarf oder Hinweise" maxlength="400"></label>
        </div>
      </fieldset>
      <p id="application-note">Die Website überträgt deine Angaben beim Download nicht.</p>
      <button class="button primary" type="submit" aria-describedby="application-note" disabled>Entwurf herunterladen ↓</button>
      <p role="status" data-application-status></p>
    </form>
  </section>
</article>`;

export const eventPages = [
  { ...editions[0], body: openCall },
  { ...editions[1], body: archive },
  { ...editions[2], body: `<article class="event-detail wrap">${back}
    <header class="edition-hero"><div><p class="eyebrow">A25 / ARCHIV</p><h1>Utopia<br>Annum 2025</h1><p class="event-lede">Im Mai 2025 veranstaltete Utopia seine erste Ausstellung für junge Kunst. Material zur Ausgabe folgt.</p></div></header>
  </article>` },
  ...events.map(event => ({ id: event.id, title: event.title, body: `<article class="event-detail wrap">${back}
    <header class="edition-hero"><div><p class="eyebrow">${event.type} / BEISPIELPROGRAMM</p><h1>${event.title}</h1>
      <p class="event-location">${event.date} · ${event.time} Uhr</p><p class="event-lede">${event.description}</p></div>
      <div class="art ${event.art}" aria-hidden="true"><div class="art-form"></div><span class="print-word">${event.title}</span></div>
    </header>
  </article>` })),
];
