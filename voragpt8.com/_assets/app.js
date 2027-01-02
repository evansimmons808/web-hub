'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const articles = all('article', $('#library').content);
const title = i => $('h2', articles[i]).textContent;
const hero = $('.hero');
const dialog = $('dialog');
const body = $('#body');
const finder = $('main input[type=search]');
const tabs = all('[data-tab]');
const channels = tabs.map(b => b.dataset.tab);
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const matches = (i, q) => normalize(articles[i].dataset.topic + ' ' + articles[i].textContent).includes(normalize(q));
let saved = new Set();
try {
  const values = JSON.parse(localStorage.getItem('voragpt.saved') || '[]');
  saved = new Set(values.filter(i => Number.isInteger(i) && articles[i]));
} catch {}
function syncSaved(){
  all('[data-save]').forEach(b => {
    const marked = saved.has(+b.dataset.save);
    b.setAttribute('aria-pressed', marked);
    b.setAttribute('aria-label', marked ? 'Quitar de guardados' : 'Guardar artículo');
  });
}
function openPanel(name){
  body.replaceChildren();
  $('#modalTitle').textContent = name;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#close').focus();
}
function panel(name){
  openPanel(name);
  if(name === 'Menú'){
    body.append($('#links').content.cloneNode(true));
    return;
  }
  const input = document.createElement('input');
  const list = document.createElement('div');
  list.className = 'results';
  list.setAttribute('aria-live','polite');
  function render(){
    list.replaceChildren();
    articles.forEach((a,i) => {
      if(name === 'Guardados' ? !saved.has(i) : !matches(i,input.value)) return;
      const b = document.createElement('button');
      b.dataset.read = i;
      b.textContent = title(i);
      list.append(b);
    });
    if(!list.childElementCount) list.textContent = name === 'Guardados' ? 'Usa el marcador para guardar tu primera lectura.' : 'Sin resultados. Prueba otra palabra.';
  }
  if(name === 'Buscar'){
    input.type = 'search';
    input.placeholder = 'Buscar en la revista';
    input.setAttribute('aria-label',input.placeholder);
    input.addEventListener('input',render);
    body.append(input);
    input.focus();
  }
  body.append(list);
  render();
}
function read(i, note = ''){
  openPanel(title(i));
  const copy = articles[i].cloneNode(true);
  $('h2',copy).remove();
  if(note) body.append(note);
  body.append(copy);
  const actions = document.createElement('div');
  actions.className = 'actions';
  actions.innerHTML = '<button data-play="'+i+'"></button><button data-save="'+i+'"><svg class="i save" aria-hidden="true"><use href="#i-save"/></svg></button>';
  if(note) $('[data-play]',actions).remove();
  body.append(actions);
  syncSaved();
  syncAudio();
}
dialog.addEventListener('click', e => {
  if(e.target === dialog){
    const box = dialog.getBoundingClientRect();
    if(e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  }
  if(e.target.closest('#close,a')) dialog.close();
});
let channel = new URLSearchParams(location.search).get('canal');
if(!channels.includes(channel)) channel = channels[0];
let slides, position;
function changeSlide(step){
  position = (position + slides.length + step) % slides.length;
  const i = slides[position];
  $('img',hero).src = $('img',articles[i]).src;
  $('small',hero).textContent = articles[i].dataset.topic;
  $('[data-read]',hero).textContent = title(i);
  $('p',hero).textContent = $('p',articles[i]).textContent;
  ['read','play','save'].forEach(key => $('[data-'+key+']',hero).dataset[key] = i);
  $('.slide b').textContent = '0'+(position+1)+' / 0'+slides.length;
  syncAudio();
  syncSaved();
}
function filter(){
  const home = channel === channels[0];
  const ids = articles.map((_,i)=>i).filter(i => home || articles[i].dataset.topic === channel);
  tabs.forEach(b => b.setAttribute('aria-pressed',b.dataset.tab === channel));
  if(hero){
    slides = home ? ids.slice(0,4) : ids;
    position = 0;
    changeSlide(0);
    $('#hoy h2').textContent = 'Hoy en '+channel;
  }
  let count = 0;
  all('.card').forEach(card => {
    const i = +card.dataset.id;
    card.hidden = !ids.includes(i) || (finder && !matches(i,finder.value));
    if(!card.hidden) count++;
  });
  if(finder) $('#count').textContent = count ? count+' '+(count===1?'artículo':'artículos')+' · '+channel : 'No hay coincidencias en '+channel+'. Prueba otra búsqueda.';
}
finder?.addEventListener('input',filter);
const synth = window.speechSynthesis;
let track = 0, current = null, speed = 1, paused = false;
function syncAudio(){
  const playing = current && !paused;
  $('.bars').classList.toggle('on',!!playing);
  all('[data-play]').forEach(b => {
    const active = +b.dataset.play === track && playing;
    const icon = active ? 'pause' : b.closest('nav') ? 'wave' : 'play';
    const label = active ? 'Pausar' : b.closest('.actions') ? 'Escuchar artículo' : 'Escuchar';
    b.setAttribute('aria-label', label+' · '+title(+b.dataset.play));
    b.innerHTML = '<svg aria-hidden="true" class="i '+icon+'"><use href="#i-'+icon+'"/></svg>'+(b.closest('.player') ? '' : label);
  });
}
function play(i, restart = false){
  if(!synth || !window.SpeechSynthesisUtterance) return fallback(i);
  if(!restart && current && i === track){
    paused = !paused;
    if(paused) synth.pause(); else synth.resume();
    syncAudio();
    return;
  }
  current = null;
  synth.cancel();
  if(synth.paused) synth.resume();
  paused = false;
  track = i;
  $('.track button').textContent = title(i);
  $('.player img').src = $('img',articles[i]).src;
  $('.track button').dataset.read = $('.player [data-save]').dataset.save = $('.controls [data-play]').dataset.play = $('nav button').dataset.play = i;
  syncSaved();
  const text = all('h2,p',articles[i]).map(p=>p.textContent).join('. ');
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = 'es-ES';
  voice.rate = speed;
  voice.onend = () => { if(current === voice){ current = null; syncAudio(); } };
  voice.onerror = () => { if(current === voice) fallback(i); };
  current = voice;
  syncAudio();
  try { synth.speak(voice); } catch { fallback(i); }
}
function fallback(i){
  current = null;
  syncAudio();
  read(i,'No se ha podido iniciar la voz del dispositivo. Puedes leer el artículo aquí.');
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if(!b) return;
  const d = b.dataset;
  if(d.panel) panel(d.panel);
  if(d.read) read(+d.read);
  if(d.save){
    const i = +d.save;
    if(saved.has(i)) saved.delete(i); else saved.add(i);
    try { localStorage.setItem('voragpt.saved',JSON.stringify([...saved])); } catch {}
    syncSaved();
  }
  if(d.slide) changeSlide(+d.slide);
  if(d.tab){
    channel = d.tab;
    if(!hero && !finder){ location.href = 'explore.html?canal='+encodeURIComponent(channel); return; }
    if(finder) finder.value = '';
    filter();
  }
  if(d.play){
    dialog.close();
    play(+d.play);
  }
  if(d.step) play((track + +d.step + articles.length) % articles.length);
  if(b.id === 'speed'){
    speed = ({1:1.25,1.25:1.5,1.5:0.75,0.75:1})[speed];
    b.textContent = String(speed).replace('.',',')+'×';
    if(current) play(track,true);
  }
});
const form = $('form');
if(form){
  const euros = new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
  function calculate(){
    const [people,nights,room,travel,daily] = all('input',form).map(el=>el.valueAsNumber);
    const total = nights*room+travel+(nights+1)*daily*people;
    $('output').textContent = form.checkValidity() ? euros.format(total)+' en total · '+euros.format(total/people)+' por persona' : 'Revisa las cantidades introducidas.';
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',calculate);
  calculate();
}
all('nav a').forEach(a=>a.classList.toggle('active',a.href === location.href));
filter();
syncAudio();
syncSaved();
