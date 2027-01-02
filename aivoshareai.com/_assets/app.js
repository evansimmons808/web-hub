const stories = [
  [
    "lake",
    "Reisen",
    "Wochenende am See",
    "Raus aus der Stadt: Zwei Tage am See",
    "Eine kleine Reise mit leichtem Gepäck und viel Zeit am Ufer.",
    "Such zuerst die Rückfahrt am Sonntag heraus. Passt der letzte Bus vom See zum Zug? Markiere den Anleger und eine zweite Haltestelle auf einer Offline-Karte. So kannst du am Samstag am Wasser entlanglaufen, ohne denselben Weg zurückzugehen.",
    "Pack ein Sitzkissen, eine Thermoskanne und trockene Socken ein. Lass den Sonntag bis auf das Frühstück frei. Wenn es regnet, such dir einen Fensterplatz im Café am Bahnhof."
  ],
  [
    "room",
    "Wohnen",
    "Licht und Raum",
    "Wie dein Wohnzimmer ohne neue Möbel gemütlicher wird",
    "Drei Handgriffe für einen ruhigeren Feierabend.",
    "Setz dich abends auf deinen Lieblingsplatz und schalte die Deckenlampe aus. Stell eine kleine Leuchte neben das Sofa, eine zweite vor eine helle Wand. Das reflektierte Licht macht die Ecken weicher.",
    "Rück den Sessel eine Handbreit von der Wand ab und dreh ihn zum Sofa. Nimm alles vom Couchtisch, was du seit einer Woche nicht benutzt hast."
  ],
  [
    "food",
    "Genuss",
    "Aus der Küche",
    "Ein Abendessen aus dem Vorrat für vier Gäste",
    "Mit weißen Bohnen, Zitrone und knusprigem Brot an einen Tisch.",
    "Schneide vier dicke Scheiben Sauerteigbrot in Würfel und röste sie in Olivenöl. Reibe eine Knoblauchzehe in eine große Schüssel. Gib Zitronensaft, Senf und drei Löffel Öl dazu.",
    "Vermenge zwei Dosen abgetropfte weiße Bohnen mit dem Dressing, einer gehackten roten Zwiebel und Petersilie. Heb die Croûtons erst am Tisch unter."
  ],
  [
    "forest",
    "Natur",
    "Waldzeit",
    "Eine Stunde im Wald direkt vor der Haustür",
    "So findest du eine kurze Runde ab der letzten Haltestelle.",
    "Such auf der Karte einen markierten Rundweg von etwa drei Kilometern. Ein Bach oder eine Lichtung auf halber Strecke gibt der Runde ein Ziel. Prüfe vor dem Start die Wegweiser und die nächste Rückfahrt.",
    "Bleib an der Lichtung fünf Minuten stehen. Achte erst auf das entfernteste Geräusch und dann auf das leiseste direkt neben dir. Geh denselben Weg einen Monat später noch einmal."
  ],
  [
    "coffee",
    "Alltag",
    "Morgenritual",
    "Was du in zehn Minuten vor dem ersten Termin tun kannst",
    "Ein ruhiger Start mit Kaffee, Papier und nur einer Frage.",
    "Leg am Vorabend einen Stift und einen Zettel neben die Tasse. Schreib während der Kaffee durchläuft auf, welche eine Sache du vor dem Mittag fertig haben möchtest.",
    "Zerlege die Aufgabe in einen ersten Schritt, der weniger als fünf Minuten dauert. Öffne etwa das Dokument und schreibe die erste Frage auf. Leg den Zettel auf die Tastatur."
  ],
  [
    "city",
    "Kultur",
    "Stadtspaziergang",
    "Die eigene Stadt mit anderen Augen sehen",
    "Ein Fotospaziergang entlang von Linien und Schatten.",
    "Wähle eine Straße, die du sonst nur mit dem Bus durchquerst. Lauf am späten Nachmittag auf der Schattenseite entlang und such nach Formen, die auf der anderen Straßenseite wiederkehren.",
    "Fotografiere eine Treppe, einen Türrahmen und die Kante eines Daches aus demselben Winkel. Ordne die drei Bilder zu Hause nach der Richtung der Linien."
  ],
  [
    "lake",
    "Reisen",
    "Kleine Auszeiten",
    "Was für zwei Nächte wirklich in den Rucksack muss",
    "Eine Packliste für die Bahnreise mit einem einzigen Gepäckstück.",
    "Leg ein Oberteil zum Wechseln, Unterwäsche, Socken, Schlafsachen und eine dünne Regenjacke bereit. Trag die schwereren Schuhe für die Fahrt. Frag die Unterkunft, ob Handtücher vorhanden sind.",
    "Verstau Ausweis, Fahrkarte, Medikamente und Ladekabel in einer kleinen Innentasche. Lass oben Platz für das Frühstück vom Bahnhof."
  ],
  [
    "room",
    "Wohnen",
    "Kleine Räume",
    "Ein Leseplatz auf einem Quadratmeter",
    "Wie ein Fensterbrett den Beistelltisch ersetzt.",
    "Miss neben dem Fenster ein Quadrat von einem Meter ab. Stell einen schmalen Stuhl schräg hinein und teste, ob du das Fenster noch öffnen kannst.",
    "Eine Klemmleuchte am Regal spart Stellfläche. Stell eine flache Schale für Brille und Lesezeichen aufs Fensterbrett und leg nur das gerade gelesene Buch dazu."
  ],
  [
    "coffee",
    "Genuss",
    "Kaffeepause",
    "So gelingt Filterkaffee für zwei",
    "Ein einfaches Verhältnis für die erste Kanne des Tages.",
    "Spüle den Papierfilter mit heißem Wasser aus und leere die Kanne. Gib 30 Gramm mittelfein gemahlenen Kaffee in den Filter. Gieße zunächst 60 Gramm heißes Wasser auf und warte eine halbe Minute.",
    "Gieße in kleinen Kreisen weiter, bis die Waage 500 Gramm Wasser anzeigt. Schmeckt der Kaffee zu dünn, mahle beim nächsten Versuch etwas feiner."
  ],
  [
    "forest",
    "Natur",
    "Unterwegs",
    "Ein Picknick für kühle Tage",
    "Was in die Thermosflasche kommt und wie du einen guten Platz findest.",
    "Füll die Flasche zum Vorwärmen mit heißem Wasser und gieße es vor dem Einfüllen der heißen Suppe ab. Pack Brot und geröstete Kürbiskerne getrennt ein.",
    "Such eine windgeschützte Bank in der Sonne. Ein gefaltetes Wolltuch isoliert die Sitzfläche. Nimm eine Dose für benutztes Besteck und alle Reste mit."
  ]
];
const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  $('#nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});
const dialog = $('dialog');
const query = $('#query');
function filterStories() {
  const results = $('#results');
  results.replaceChildren();
  stories.forEach((row, i) => {
    if (!row.slice(1).join(' ').toLowerCase().includes(query.value.trim().toLowerCase())) return;
    const link = document.createElement('a');
    link.href = 'explore.html#idee-' + i;
    link.textContent = row[1] + ' · ' + row[3];
    link.onclick = () => dialog.close();
    results.append(link);
  });
  if (!results.childElementCount) results.textContent = 'Keine Treffer. Probiere „Reisen“ oder „Küche“.';
}
query.oninput = filterStories;
document.querySelectorAll('#find,#search').forEach(button => {
  button.onclick = () => {
    filterStories();
    dialog.showModal();
    query.focus();
  };
});
$('#close').onclick = () => dialog.close();
function showStory(selector, i) {
  const cover = $(selector + ' .cover');
  const [photo, , label, title] = stories[i];
  cover.href = 'explore.html#idee-' + i;
  cover.querySelector('img').src = './_assets/' + photo + '.svg';
  cover.querySelector('span').textContent = label;
  cover.querySelector('h1,h2').textContent = title;
  cover.querySelector('div').setAttribute('aria-live', 'polite');
}
const slides = [0, 3, 2];
let slide = 0;
document.querySelectorAll('.controls button').forEach((button, index) => {
  button.onclick = () => {
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    showStory('.hero', slides[slide]);
    $('.controls output').textContent = (slide + 1) + ' / ' + slides.length;
  };
});
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(button => {
  button.onclick = () => {
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
    showStory('.choice', Number(button.dataset.i));
  };
});
const fields = [...document.querySelectorAll('.fields input')];
const euros = new Intl.NumberFormat('de-DE', {style:'currency',currency:'EUR'});
function estimate() {
  const output = $('.fields output');
  if (fields.some(field => !field.value || !field.validity.valid)) {
    output.textContent = 'Bitte prüfe die markierten Werte.';
    return;
  }
  const [people, nights, rate, fare] = fields.map(field => field.valueAsNumber);
  const total = nights * rate + people * fare;
  output.textContent = euros.format(total) + ' gesamt · ' + euros.format(total / people) + ' pro Person';
}
fields.forEach((field, i) => {
  field.required = true;
  if (i > 1) field.step = '0.01';
  field.oninput = estimate;
});
document.querySelectorAll('details').forEach(entry => {
  entry.ontoggle = () => {
    if (entry.open) document.querySelectorAll('details[open]').forEach(other => {
      if (other !== entry) other.open = false;
    });
  };
});
