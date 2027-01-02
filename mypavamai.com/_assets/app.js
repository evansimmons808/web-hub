'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const stories = [...$('#data').content.children].map((node,id) => ({
  id, node, title:node.querySelector('h2').textContent,
  topic:node.querySelector('b').textContent, text:node.textContent.toLowerCase()
}));
const now = new Date();
$('time').textContent = [now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>String(n).padStart(2,'0')).join('.')+' ('+'일월화수목금토'[now.getDay()]+')';
const params = new URLSearchParams(location.search);
const library = $('.library');
const dialog = $('dialog');
const reader = $('#reader');
const key = 'mypavam-saved';
let saved = new Set();
try {
  const values = JSON.parse(localStorage.getItem(key));
  if(Array.isArray(values)) saved = new Set(values.filter(i=>Number.isInteger(i) && stories[i]));
} catch {}
function show(content){
  reader.innerHTML=content;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function article(i){
  const story=stories[i];
  if(!story) return;
  show(story.node.outerHTML+'<button class="action"></button>');
  $('#reader h2').insertAdjacentHTML('afterend','<img alt="" src="./_assets/story-'+i+'.svg">');
  const action=$('.action');
  function label(){
    action.textContent=saved.has(i)?'보관함에서 삭제':'보관함에 저장';
    action.setAttribute('aria-pressed',String(saved.has(i)));
  }
  label();
  action.onclick=()=>{
    if(saved.has(i)) saved.delete(i);
    else saved.add(i);
    label();
    try {localStorage.setItem(key,JSON.stringify([...saved]));}
    catch {action.textContent+=' · 이 페이지에서만 유지';}
  };
}
function item({id,title}){
  return '<a data-id="'+id+'" href="explore.html?story='+id+'">'+title+'</a>';
}
$('.saved').onclick=()=>show('<h2>보관함</h2><div class="savedlist">'+(saved.size?[...saved].reverse().map(i=>item(stories[i])).join(''):'<p>아직 저장한 글이 없습니다. 글을 열어 보관함에 저장해 보세요.</p>')+'</div>');
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
const drawer=$('.drawer');
const menu=$('#menu');
function toggleMenu(open){
  drawer.hidden=!open;
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggleMenu(drawer.hidden);
const search=$('.search input');
const results=$('.results');
const matches=(s,q)=>s.text.includes(q.trim().toLowerCase());
function suggest(){
  const found=stories.filter(s=>matches(s,search.value));
  results.innerHTML=found.map(item).join('') || '<p>검색 결과가 없습니다. 다른 단어를 입력해 보세요.</p>';
  results.hidden=false;
}
search.oninput=suggest;
search.onfocus=suggest;
$('.search button').onclick=()=>{search.focus();suggest();};
search.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){suggest();results.querySelector('a')?.focus();}
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){toggleMenu(false);results.hidden=true;}
});
document.addEventListener('click',e=>{
  const link=e.target.closest('[data-id]');
  if(!e.target.closest('.search')||link) results.hidden=true;
  if(!e.target.closest('#menu')) toggleMenu(false);
  if(link&&!e.ctrlKey&&!e.metaKey){
    e.preventDefault();
    article(Number(link.dataset.id));
  }
});
function select(buttons,chosen){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===chosen)));
}
if($('.hero')){
  $('.bar a').setAttribute('aria-current','page');
  let current=0;
  const slides=all('.slide');
  all('.controls button').forEach((btn,i)=>btn.onclick=()=>{
    current=(current+(i?1:-1)+slides.length)%slides.length;
    slides.forEach((s,j)=>s.hidden=j!==current);
    $('.controls span').textContent=(current+1)+' / '+slides.length;
  });
  const tabs=all('.tabs button');
  const orders=[[9,7,2,5,8],[3,0,10,6,4],[1,11,8,2,9]];
  tabs.forEach((btn,i)=>btn.onclick=()=>{
    select(tabs,btn);
    $('.ranking ol').innerHTML=orders[i].map(n=>'<li>'+item(stories[n])+'</li>').join('');
    $('.ranking path').setAttribute('d',['M2 18l7-8 5 4 8-10m-7 0h7v7','M4 20v-6h3v6ZM11 20V9h3v11ZM18 20V4h3v16Z','M12 2v10h10A10 10 0 1 1 12 2ZM16 2v6h6Q21 3 16 2Z'][i]);
  });
  tabs[0].click();
  const inputs=all('.fields input');
  function estimate(){
    const valid=inputs.every(el=>el.value!=='' && el.validity.valid);
    $('output').textContent=valid ? budgetTotal(inputs.map(el=>el.valueAsNumber)) : '인원과 일수는 1~99, 비용은 0~1억 사이의 정수로 입력하세요.';
  }
  $('.fields').oninput=estimate;
  estimate();
}
function budgetTotal([people,days,...costs]){
  const daily=costs.reduce((sum,n)=>sum+n,0);
  return '총 '+(daily*days*people).toLocaleString('ko-KR')+'원';
}
if(library){
  const buttons=all('.filters button');
  const input=$('.library input');
  let selected=buttons.find(b=>b.textContent===params.get('topic'))||buttons[0];
  function filter(){
    select(buttons,selected);
    let count=0;
    all('.library .card').forEach((card,i)=>{
      const s=stories[i];
      card.hidden=!(matches(s,input.value)&&(selected===buttons[0]||selected.textContent===s.topic));
      if(!card.hidden) count++;
    });
    $('#count').textContent=count?count+'개의 글':'검색 결과가 없습니다. 다른 주제나 단어를 선택하세요.';
    all('.bar a').forEach(a=>{
      if(a.textContent===(selected===buttons[0]?'전체보기':selected.textContent)) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
  }
  buttons.forEach(btn=>btn.onclick=()=>{selected=btn;filter();});
  input.oninput=filter;
  filter();
  if(params.has('story')) article(Number(params.get('story')));
}
const questions=all('#faq details');
questions.forEach(question=>question.addEventListener('toggle',()=>{
  if(question.open) questions.forEach(other=>{if(other!==question) other.open=false;});
}));
