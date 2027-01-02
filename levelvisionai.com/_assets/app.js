const stories = [
  [
    "Travel",
    "A slow weekend in the Italian lakes of the Dolomites",
    "Take the first bus to the water, follow the shoreline and leave the afternoon open for a long mountain lunch."
  ],
  [
    "Food",
    "How to find your neighborhood\u2019s best morning coffee",
    "Turn a familiar walk into a tasting route with two small stops."
  ],
  [
    "Home",
    "The small furniture shift that makes a living room feel bigger",
    "A room can feel more generous with the same chairs and a clearer path."
  ],
  [
    "Outdoors",
    "What to pack for a half-day hike with friends",
    "A short trail calls for a little coordination before you meet at the trailhead."
  ],
  [
    "Travel",
    "Why a single lakeside stop beats a packed road trip itinerary",
    "Trade a string of viewpoints for a full day to explore one stretch of water."
  ],
  [
    "Food",
    "The silky pasta dinner you can make with a handful of greens",
    "A bright green sauce brings tired herbs back to the center of the table."
  ],
  [
    "Culture",
    "Pick up a paintbrush again with a three-color sketchbook",
    "A tiny palette makes it easier to start a page and finish it before lunch."
  ],
  [
    "Outdoors",
    "A quieter way to spend the last hour of daylight at the beach",
    "Bring a blanket and follow the changing colors along the shore."
  ],
  [
    "Food",
    "The art of choosing a restaurant for a table of six",
    "A good group dinner begins with a little attention to sound, seating and the menu."
  ],
  [
    "Home",
    "A desk that disappears when the workday ends",
    "Use one portable tray to give the dining table back its evening role."
  ],
  [
    "Outdoors",
    "An evening under the stars, close to home",
    "Start with a patch of open sky and a warm layer for the walk back."
  ],
  [
    "Culture",
    "How to start a reading club for people with busy calendars",
    "Keep the first gathering small and give everyone something short to read."
  ]
];
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
function menu(open) {
  $('#drawer').hidden = !open;
  $('#menu').setAttribute('aria-expanded', open);
}
$('#menu').onclick = () => menu($('#drawer').hidden);
document.addEventListener('click', e => {
  if (!e.target.closest('#menu')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') menu(false);
});
const finder = $('#finder'), query = $('#query');
function search() {
  const terms = query.value.toLowerCase().trim().split(/\s+/);
  const results = $('#results');
  results.replaceChildren();
  stories.forEach((story,i) => {
    if (!terms.every(term => story.join(' ').toLowerCase().includes(term))) return;
    const link = document.createElement('a');
    link.href = 'explore.html#story-' + i;
    link.textContent = story[0] + '  »  ' + story[1];
    results.append(link);
  });
  const n = results.children.length;
  $('#finder p').textContent = n ? n + (n === 1 ? ' story' : ' stories') : 'No matches. Try coffee or travel.';
}
$('#search').onclick = () => {
  search();
  finder.showModal();
  query.focus();
};
query.oninput = search;
finder.onclose = () => {query.value = '';};
$('#results').onclick = () => finder.close();

const tabs = all('[role=tab]');
let current = 0;
function selectTab(index,focus=false) {
  current = (index + tabs.length) % tabs.length;
  const active = tabs[current];
  tabs.forEach(tab => {
    tab.setAttribute('aria-selected', tab === active);
    tab.tabIndex = tab === active ? 0 : -1;
  });
  if (focus) active.focus();
  const i = active.dataset.index;
  const [category,title,summary] = stories[i];
  const lead = $('#lead');
  lead.href = 'explore.html#story-' + i;
  lead.setAttribute('aria-labelledby',active.id);
  $('#lead img').src = './_assets/field-' + i + '.svg';
  $('#lead b').textContent = category + '  »';
  $('#lead h1').textContent = title;
  $('#lead p').textContent = summary;
  $('.pager span').textContent = (current+1) + ' / ' + tabs.length;
}
tabs.forEach((tab,i) => {
  tab.onclick = () => selectTab(i);
  tab.onkeydown = e => {
    const next = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[e.key];
    if (Number.isInteger(next)) {
      e.preventDefault();
      selectTab(next,true);
    }
  };
});
all('.pager button').forEach((btn,i) => btn.onclick = () => selectTab(current + (i ? 1 : -1)));
const inputs = all('#budget input');
function estimate() {
  const [people,days,shared,daily] = inputs.map(el => el.valueAsNumber);
  const total = shared + daily * days * people;
  const valid = inputs.every(el => el.validity.valid) && Number.isSafeInteger(total);
  const usd = n => n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0});
  $('output').textContent = valid ? usd(total/people) : '—';
  $('.total p').textContent = valid ? usd(total)+' group total · '+usd(shared)+' shared' : 'Use whole amounts and at least one person and day.';
  $('.total rect').setAttribute('width',valid && total ? 300*shared/total : 0);
}
if (inputs.length) {
  inputs.forEach(el => el.oninput = estimate);
  estimate();
}
all('details').forEach(item => item.ontoggle = () => {
  if (item.open) all('details').forEach(other => {if(other !== item) other.open = false;});
});
function filter() {
  const key = location.hash.slice(1);
  const articles = all('.library article');
  const topic = articles.some(a => a.dataset.topic === key) ? key : 'all';
  articles.forEach(a => a.hidden = topic !== 'all' && a.dataset.topic !== topic);
  all('.filters a').forEach(a => a.setAttribute('aria-current',a.hash === '#'+topic));
  const target = articles.find(a => a.id === key);
  if (target) target.scrollIntoView();
  else window.scrollTo(0,0);
}
if ($('.library')) {
  window.addEventListener('hashchange',filter);
  filter();
}
