'use strict';
// Each board lists source row, receiver row, mirrors (1 = backslash), blocks.
const boards = [
 [4,3,[[2,4,0],[2,1,0],[7,1,1],[7,3,0],[5,3,0],[9,1,1]],[[4,2],[8,4],[5,5],[1,2]]],
 [2,1,[[3,2,0],[3,4,1],[8,4,0],[8,1,1],[6,2,1],[1,5,0]],[[1,1],[5,3],[7,2],[9,5]]],
 [1,3,[[2,1,1],[2,4,0],[5,4,0],[5,0,1],[8,0,1],[8,3,1],[3,2,0],[7,5,0]],[[1,3],[4,1],[6,3],[9,2]]],
 [3,4,[[1,3,1],[1,1,0],[4,1,0],[4,5,1],[7,5,1],[7,2,0],[9,2,1],[9,4,0],[2,4,1]],[[3,3],[6,1],[8,4],[5,2]]],
 [4,2,[[1,4,0],[1,0,1],[4,0,0],[4,3,1],[6,3,0],[6,1,1],[9,1,0],[9,2,1],[3,5,1],[8,4,0]],[[2,2],[5,1],[7,4],[9,5]]],
 [2,1,[[1,2,0],[1,5,0],[4,5,1],[4,1,1],[6,1,0],[6,4,1],[8,4,0],[8,0,1],[9,0,0],[9,1,0],[2,0,0],[3,3,1]],[[2,4],[5,2],[7,3],[9,5]]]
];
function trace([start,end,mirrors,blocks],mask=0){
 let x=0,y=start,dx=1,dy=0;
 const path=[[x,y]],hits=[];
 for(let step=0;step<264;step++){
  x+=dx;y+=dy;
  if(x<0||x>10||y<0||y>5){
   path.push([x-dx*.5,y-dy*.5]);break;
  }
  if(x===10&&y===end){path.push([x,y]);return {path,hits,won:true}}
  if(blocks.some(([a,b])=>x===a&&y===b)){path.push([x,y]);break}
  const i=mirrors.findIndex(([a,b])=>a===x&&b===y);
  if(i<0)continue;
  path.push([x,y]);hits.push(i);
  const sign=(mirrors[i][2]^((mask>>i)&1))?1:-1;
  [dx,dy]=[sign*dy,sign*dx];
 }
 return {path,hits,won:false};
}
function suggestion(board){
 const active=trace(board).hits;
 let cost=Infinity,pick=-1;
 for(let mask=1;mask<2**board[2].length;mask++){
  const n=mask.toString(2).split('1').length-1;
  if(n<cost&&trace(board,mask).won){
   cost=n;pick=active.find(i=>mask&(1<<i));
  }
 }
 return pick;
}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const read=key=>{try{return localStorage.getItem('quest.'+key)}catch{return null}};
function save(key,value){try{localStorage.setItem('quest.'+key,value)}catch{}}
let sound=read('sound')==='true',audioContext;
function tone(high=false){
 if(!sound||!window.AudioContext)return;
 audioContext??=new AudioContext();
 const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();
 const now=audioContext.currentTime;
 oscillator.frequency.value=high?880:430;
 gain.gain.setValueAtTime(.055,now);gain.gain.exponentialRampToValueAtTime(.001,now+.15);
 oscillator.connect(gain).connect(audioContext.destination);
 oscillator.start();oscillator.stop(now+.16);
}
function soundLabel(){
 $('#audio span').textContent=sound?'Sound on':'Sound off';
 $('#audio').setAttribute('aria-pressed',sound);
}
soundLabel();
$('#audio').onclick=()=>{sound=!sound;save('sound',sound);soundLabel();tone()};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('#help').onclick=()=>$('dialog').showModal();
$('#close').onclick=()=>$('dialog').close();
const scores=boards.map((_,i)=>Number(read(i))||0);
function progress(){
 $('#solved').textContent=scores.filter(Boolean).length+' / 6 solved';
 all('[data-level]').forEach((el,i)=>el.querySelector('.badge').textContent='LEVEL 0'+(i+1)+(scores[i]?'  ✓':''));
}
progress();
if($('canvas')) play();
function play(){
 const canvas=$('canvas'),c=canvas.getContext('2d');
 let level,board,moves,won,selected,hint,hover=-1;
 const point=a=>40+a*80;
 function circle(x,y,r,fill,stroke,width=1){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
 }
 function box(x,y,w,h,r,fill,stroke){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
  if(stroke){c.lineWidth=1.5;c.strokeStyle=stroke;c.stroke()}
 }
 function metal(a,b){
  const g=c.createLinearGradient(0,-24,0,24);
  g.addColorStop(0,a);g.addColorStop(1,b);return g;
 }
 function draw(){
  const [start,end,mirrors,blocks]=board;
  const {path}=trace(board);
  const ratio=Math.max(1,Math.min(3,window.devicePixelRatio*canvas.clientWidth/880));
  canvas.width=Math.round(880*ratio);canvas.height=Math.round(480*ratio);
  c.scale(canvas.width/880,canvas.height/480);
  const sky=c.createRadialGradient(420,220,15,440,230,530);
  sky.addColorStop(0,'#142846');sky.addColorStop(1,'#060e20');
  c.fillStyle=sky;c.fillRect(0,0,880,480);
  c.fillStyle='#24344e';
  for(let i=1;i<11;i++)c.fillRect(i*80,0,1,480);
  for(let i=1;i<6;i++)c.fillRect(0,i*80,880,1);
  for(let x=80;x<880;x+=80)for(let y=80;y<480;y+=80)circle(x,y,1.8,'#465b78');
  for(let i=0;i<190;i++)circle((i*9137)%877,(i*i*197)%479,i%5===0?1:.6,'#acccff55');
  c.lineJoin='round';c.lineCap='round';
  c.beginPath();path.forEach(([x,y])=>c.lineTo(point(x),point(y)));
  c.shadowColor='#ff092f';
  for(const [w,color,blur] of [[15,'#ff00283d',24],[7,'#ff1736',14],[3,'#fff6ea',5]]){
   c.shadowBlur=blur*ratio;c.lineWidth=w;c.strokeStyle=color;c.stroke();
  }
  c.shadowBlur=0;
  blocks.forEach(([x,y])=>{
   c.save();c.translate(point(x),point(y));
   box(-26,-23,52,52,8,'#030916');
   box(-26,-26,52,50,8,metal('#435473','#233351'),'#526783');
   box(-20,-20,40,38,5,'#23334e','#344763');
   for(let j=-1;j<=1;j++)box(-12,j*8-3,24,4,2,'#101d33');
   c.restore();
  });
  mirrors.forEach(([x,y,slope],i)=>{
   c.save();c.translate(point(x),point(y));
   if(hint===i||selected===i||hover===i)circle(0,0,hint===i?36:33,null,hint===i?'#ffe75c':'#80ddff',3);
   circle(0,3,28,'#030b1b');
   circle(0,0,27,metal('#344e70','#132039'),'#537393',1.5);
   circle(0,0,21,'#0b172b','#243856',2);
   c.rotate(slope?Math.PI/4:-Math.PI/4);
   c.shadowColor='#42bcff';c.shadowBlur=10*ratio;
   box(-32,-6,64,13,4,'#5380ac','#85daff');
   c.shadowBlur=0;
   box(-31,-6,62,7,3,'#a4e7ff');
   box(-29,-6,58,3,1,'#f5ffff');
   for(const a of [-30,30])box(a-3,-7,6,15,2,'#d7eaff','#7fa1c1');
   c.restore();
  });
  c.save();c.translate(40,point(start));
  box(-25,-22,40,44,7,metal('#fa4962','#870720'),'#ff7587');
  box(11,-14,15,28,4,'#b00d2c','#ff5172');
  c.shadowColor='#ff1038';c.shadowBlur=18*ratio;
  box(21,-12,6,24,3,'#fff1ec');
  c.fillStyle='white';c.beginPath();c.moveTo(-11,-9);c.lineTo(3,0);c.lineTo(-11,9);c.fill();
  c.restore();
  const y=point(end),gold=won?'#46ffc3':'#ffb314';
  c.shadowColor=gold;c.shadowBlur=17*ratio;
  circle(840,y,28,'#432616',gold,4);
  circle(840,y,18,'#211b25',gold,3);
  circle(840,y,9,'#fff8c4',gold,3);
  c.shadowBlur=0;
  if(won){
   box(318,197,244,86,16,'#071728f5','#46ffc3');
   c.fillStyle='#68ffd3';c.font='bold 26px system-ui';c.textAlign='center';c.fillText('Level solved!',440,234);
   c.fillStyle='white';c.font='18px system-ui';c.fillText(moves+' move'+(moves===1?'':'s'),440,263);
  }
 }
 const hintButton=$('#hint'),initial=hintButton.innerHTML;
 function loadLevel(i){
  level=i;board=JSON.parse(JSON.stringify(boards[i]));
  moves=0;won=false;selected=hint=hover=-1;
  $('#status').textContent='';hintButton.innerHTML=initial;
  $('#number').textContent='0'+(level+1);
  $('#name').textContent=all('.caption')[i].firstChild.textContent;
  $('#best').textContent=scores[i]||'—';$('#moves').textContent=0;
  all('[data-mode]').forEach((b,j)=>b.setAttribute('aria-pressed',j===Math.floor(i/2)));
  all('[data-level]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  all('.steps i').forEach((el,j)=>el.className=j===i?'here':scores[j]?'done':'');
  draw();
 }
 function turn(i){
  if(won||i<0)return;
  board[2][i][2]^=1;hint=-1;
  $('#moves').textContent=++moves;
  won=trace(board).won;
  $('#status').textContent=won?'Solved in '+moves+(moves===1?' move!':' moves!'):'';
  if(won){
   scores[level]=Math.min(scores[level]||Infinity,moves);
   save(level,scores[level]);progress();$('#best').textContent=scores[level];
   hintButton.textContent=level===5?'Play again':'Next level →';
  }
  draw();tone(won);
 }
 function locate(e){
  const r=canvas.getBoundingClientRect();
  const x=(e.clientX-r.left)*11/r.width-.5,y=(e.clientY-r.top)*6/r.height-.5;
  return board[2].findIndex(([a,b])=>Math.hypot(x-a,y-b)<.56);
 }
 canvas.onclick=e=>{selected=-1;turn(locate(e))};
 canvas.onpointermove=e=>{const i=locate(e);if(hover!==i){hover=i;draw()}};
 canvas.onpointerleave=()=>{hover=-1;draw()};
 canvas.onkeydown=e=>{
  if(e.key.startsWith('Arrow')){
   e.preventDefault();
   const n=board[2].length;
   selected=selected<0?0:(selected+n+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))%n;
   const [x,y,s]=board[2][selected];
   $('#status').textContent='Mirror at column '+(x+1)+', row '+(y+1)+(s?', falling':', rising');
   draw();
  }else if([' ','Enter'].includes(e.key)){e.preventDefault();turn(selected<0?0:selected)}
 };
 hintButton.onclick=()=>{
  if(won)return loadLevel((level+1)%6);
  hint=suggestion(board);
  const [x,y]=board[2][hint];
  $('#status').textContent='Turn the gold-outlined mirror in row '+(y+1)+', column '+(x+1)+'.';
  draw();
 };
 $('#reset').onclick=()=>loadLevel(level);
 $('#expand').onclick=()=>{
  document.body.classList.toggle('full');
  for(const el of all('header,footer,.heading,#levels,.learn,.skip'))el.inert=document.body.classList.contains('full');
  draw();
 };
 document.addEventListener('keydown',e=>{
  if($('dialog').open||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='Escape'&&document.body.classList.contains('full'))$('#expand').click();
  if(e.key.toLowerCase()==='r')loadLevel(level);
  if(e.key.toLowerCase()==='h')hintButton.click();
 });
 all('[data-mode]').forEach((b,i)=>b.onclick=()=>loadLevel(i*2));
 all('[data-level]').forEach((b,i)=>b.onclick=()=>{
  loadLevel(i);window.scrollTo(0,0);canvas.focus({preventScroll:true});
 });
 loadLevel(0);window.addEventListener('resize',draw);
}
