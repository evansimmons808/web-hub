const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('#menu');
function toggleMenu(open) {
  one('#links').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const rail = one('.rail');
if (rail) {
  const update = () => {
    one('#prev').disabled = rail.scrollLeft <= 1;
    one('#next').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  };
  one('select').onchange = e => {
    const period = e.target.selectedIndex;
    all('.event').forEach(item => {
      const hour = Number(item.dataset.hour);
      item.hidden = period !== 0 && period !== (hour < 12 ? 1 : hour < 18 ? 2 : 3);
    });
    rail.scrollLeft = 0;
    update();
  };
  for (const [id, direction] of [['#prev',-1],['#next',1]]) {
    one(id).onclick = () => rail.scrollBy({left: direction * (one('.event:not([hidden])').offsetWidth + 18)});
  }
  rail.onscroll = update;
  window.addEventListener('resize', update);
  update();

  const slides = all('.slide');
  const dots = all('.dots button');
  dots.forEach((dot,i) => dot.onclick = () => {
    slides.forEach((slide,j) => {
      slide.hidden = i !== j;
      dots[j].setAttribute('aria-pressed', i === j);
    });
  });

  const plans = [
    ['Caminhada curta',3,9,3,'passos rápidos'],
    ['Corrida intercalada',5,20,5,'trote com pausas para andar'],
    ['Volta pelo parque',10,25,10,'corrida contínua em ritmo confortável']
  ];
  const tabs = all('[role=tab]');
  function selectPlan(i) {
    tabs.forEach((tab,j) => {
      tab.setAttribute('aria-selected',i === j);
      tab.tabIndex = i === j ? 0 : -1;
    });
    const [title,a,b,c,activity] = plans[i];
    one('#plan').setAttribute('aria-labelledby',tabs[i].id);
    one('#plan h3').textContent = title;
    one('#plan p').textContent = a+' min de caminhada leve · '+b+' min de '+activity+' · '+c+' min desacelerando';
    let x = 0;
    one('#plan svg').innerHTML = [a,b,c].map((n,j) => {
      const width = 450*n/(a+b+c);
      const bar = '<rect rx="5" x="'+x+'" y="2" width="'+(width-4)+'" height="34" fill="'+['#bdeabb','#007a18','#ffff48'][j]+'"/><text x="'+(x+width/2-2)+'" y="24" fill="'+(j===1?'white':'#18311b')+'" text-anchor="middle">'+n+' min</text>';
      x += width;
      return bar;
    }).join('');
  }
  tabs.forEach((tab,i) => {
    tab.onclick = () => selectPlan(i);
    tab.onkeydown = e => {
      const index = {ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
      if (Number.isInteger(index)) {
        e.preventDefault();
        tabs[index].focus();
        selectPlan(index);
      }
    };
  });
  selectPlan(0);

  const inputs = all('#ritmo input');
  function pace() {
    const [km,m,s] = inputs.map(el => el.valueAsNumber);
    const seconds = Math.round((60*m+s)/km);
    one('output').textContent = !Number.isSafeInteger(seconds) || seconds<1 || inputs.some(el=>!el.validity.valid)
      ? 'Confira a distância, os minutos e os segundos (0 a 59).'
      : Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' min/km';
  }
  inputs.forEach(el => el.oninput = pace);
  pace();
  all('details').forEach(item => item.ontoggle = () => {
    if (item.open) all('details').forEach(other => { if (other !== item) other.open = false; });
  });
}
const search = one('#busca');
if (search) {
  const clean = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const guides = all('.library article').map(el => [el,clean(el.textContent)]);
  search.oninput = () => {
    let count = 0;
    for (const [el,text] of guides) {
      el.hidden = !clean(search.value).split(/\s+/).every(word => text.includes(word));
      if (!el.hidden) count++;
    }
    one('#count').textContent = count ? count+(count===1?' atividade':' atividades') : 'Nenhuma atividade encontrada. Tente “corrida” ou “casa”.';
  };
  search.oninput();
}
