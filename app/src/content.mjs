export const events = [
  { id: 'freiraum-sessions', title: 'Freiraum Sessions', day: '12', month: 'FEB', date: '12. Februar 2027', time: '20:00', type: 'Musik', art: 'sessions', description: 'Ein Abend für experimentelle Sounds, Live-Sets und neue Stimmen aus der lokalen Szene.' },
  { id: 'druck-machen', title: 'Druck machen', day: '27', month: 'FEB', date: '27. Februar 2027', time: '14:00', type: 'Workshop', art: 'print', description: 'Gemeinsam mit einfachen Drucktechniken experimentieren und eigene Motive aufs Papier bringen.' },
  { id: 'zwischenraeume', title: 'Zwischenräume', day: '13', month: 'MÄR', date: '13. März 2027', time: '18:00', type: 'Ausstellung', art: 'spaces', description: 'Eine Gruppenausstellung über die Orte, an denen wir zusammenkommen, und das, was dazwischen entsteht.' },
];

export const artists = [
  { id: 'zwischenraum', name: 'Studio Zwischenraum', type: 'Bildende Kunst', description: 'Studio Zwischenraum arbeitet mit Licht, Projektion und Fundstücken. Die Installationen verändern vertraute Räume und lenken den Blick auf Details, die im Alltag untergehen.', work: { title: 'Zwischenräume', category: 'Ausstellung', art: 'spaces' } },
  { id: 'nebenan', name: 'Kollektiv Nebenan', type: 'Musik', description: 'Kollektiv Nebenan verbindet experimentelle Clubmusik mit improvisierten Live-Sets. Die Stücke entstehen aus Samples, verfremdeten Alltagsgeräuschen und Synthesizern.', work: { title: 'Freiraum Sessions', category: 'Live-Set', art: 'sessions' } },
  { id: 'druckwerk', name: 'Druckwerk', type: 'Grafik', description: 'Druckwerk experimentiert mit handgedruckten Plakaten, kleinen Auflagen und Arbeiten auf Papier. In Workshops gibt das Projekt einfache Drucktechniken weiter.', work: { title: 'Druck machen', category: 'Workshop', art: 'print' } },
];

export const team = [
  { id: '1', name: 'Teammitglied 1', width: 1208, height: 1600 },
  { id: '2', name: 'Teammitglied 2', width: 1066, height: 1600 },
  { id: '3', name: 'Teammitglied 3', width: 1066, height: 1600 },
  { id: '4', name: 'Teammitglied 4', width: 1066, height: 1600 },
];

export const products = [
  { id: 'shirt', name: 'Utopia Shirt', edition: 'Textil', price: 2500, description: 'Schwarzes Shirt mit hellem Utopia-Druck.' },
  { id: 'poster', name: 'Freiraum Poster', edition: 'Print', price: 1200, description: 'Kontrastreiches Plakat im A3-Format.' },
  { id: 'tote', name: 'Utopia Tote', edition: 'Textil', price: 1500, description: 'Naturfarbene Stofftasche mit Utopia-Schriftzug.' },
];

export function euros(cents) {
  return new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}
