'use strict';
const $ = selector => document.querySelector(selector);
const canvas = $('canvas');
if (canvas) {
  // Source, ordered turns, receiver. Each pair is a grid coordinate.
  const paths = [
    [[0,3],[2,3],[2,1],[6,1],[6,4],[9,4],[9,2],[11,2]],
    [[0,1],[4,1],[4,4],[8,4],[8,1],[11,1]],
    [[0,4],[3,4],[3,2],[7,2],[7,4],[10,4],[10,0]],
    [[0,2],[2,2],[2,4],[6,4],[6,1],[9,1],[9,3],[11,3]],
    [[0,4],[8,4],[8,1],[3,1],[3,3],[10,3],[10,0]],
    [[0,1],[5,1],[5,4],[2,4],[2,2],[9,2],[9,4],[11,4]],
    [[0,3],[9,3],[9,1],[2,1],[2,4],[6,4],[6,2],[11,2]],
    [[0,1],[3,1],[3,4],[9,4],[9,2],[1,2],[1,3],[7,3],[7,0]],
    [[0,4],[10,4],[10,1],[4,1],[4,3],[8,3],[8,2],[2,2],[2,5]]
  ];
  const ctx=canvas.getContext('2d'), panel=$('.panel'), win=$('#win');
  ctx.scale(2,2);
  const buttons=[...document.querySelectorAll('aside button')];
  const tip=$('#tip'), instruction=tip.textContent;
  let level,moves,path,mirrors,blocks,focus=-1,hint=-1,sound;
  let done=new Set();
  try { done=new Set(JSON.parse(localStorage.getItem('zen-levels')||'[]')); } catch {}
  function update(){
    $('#moves').textContent='Ходы: '+moves;
    $('#progress').textContent='Пройдено '+done.size+' из 9';
    document.querySelectorAll('[data-level]').forEach(button=>{
      const i=Number(button.dataset.level), tab=button.closest('.tabs');
      button.setAttribute('aria-pressed',tab?Math.floor(level/3)===i/3:i===level);
      button.classList.toggle('done',done.has(i));
    });
  }
  function load(i){
    level=i; path=paths[i]; moves=0; hint=focus=-1;
    win.hidden=true; $('#hint').disabled=false;
    tip.textContent=instruction;
    $('#name').textContent=buttons[i].querySelector('span').firstChild.textContent;
    $('#number').textContent='Уровень 0'+(i+1);
    mirrors=path.slice(1,-1).map(([x,y],j)=>{
      const [a,b]=path[j], [c,d]=path[j+2];
      const solution=(c-a)*(d-b)>0;
      const flip=i===0?j===4||j===5:(j+i)%3!==0;
      return {x,y,solution,down:flip?!solution:solution};
    });
    const occupied=([x,y])=>path.slice(1).some(([a,b],j)=>
      (x-a)*(x-path[j][0])<=0 && (y-b)*(y-path[j][1])<=0);
    blocks=[[4,2],[8,1],[4,4],[1,1],[10,3],[6,2],[8,4],[3,3],[5,3],[10,1],[1,4],[7,1]]
      .filter(p=>!occupied(p)).slice(0,3+Math.floor(i/3));
    update();draw();
  }
  function trace(){
    let [x,y]=path[0], dx=1,dy=0;
    const points=[[x,y]], [tx,ty]=path[path.length-1];
    for(let k=0;k<288;k++){
      x+=dx;y+=dy;
      if(x===tx&&y===ty)return {points:[...points,[x,y]],won:true};
      if(x<0||x>=12||y<0||y>=6||blocks.some(([a,b])=>x===a&&y===b)){
        points.push([x,y]);break;
      }
      const m=mirrors.find(m=>m.x===x&&m.y===y);
      if(m){
        points.push([x,y]);
        [dx,dy]=m.down?[dy,dx]:[-dy,-dx];
      }
    }
    return {points,won:false};
  }
  const pos=n=>40+80*n;
  function line(points,color,width,glow=0){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.lineWidth=width;ctx.strokeStyle=color;ctx.shadowColor=color;
    ctx.shadowBlur=glow;ctx.stroke();ctx.shadowBlur=0;
  }
  function dot(x,y,r,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  function box(x,y,w,h,r,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  }
  function halo(x,y,r,color){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');dot(x,y,r,g);
  }
  function draw(){
    const {points,won}=trace();
    const bg=ctx.createLinearGradient(0,0,960,480);
    bg.addColorStop(0,'#101d34');bg.addColorStop(1,'#080f20');
    ctx.fillStyle=bg;ctx.fillRect(0,0,960,480);
    for(let x=0;x<=960;x+=80)line([[x,0],[x,480]],'#22334b',1);
    for(let y=0;y<=480;y+=80){
      line([[0,y],[960,y]],'#22334b',1);
      for(let x=0;x<=960;x+=80)dot(x,y,2,'#40526a');
    }
    const beam=points.map(p=>p.map(pos));
    ctx.lineJoin='round';ctx.lineCap='round';
    line(beam,'#6cff2140',16,40);
    line(beam,'#81ff35',6,28);
    line(beam,'#f1ffbd',2.5);
    for(const [a,b] of blocks){
      const x=pos(a),y=pos(b);
      box(x-28,y-27,56,58,9,'#060d1a');
      box(x-28,y-29,56,55,9,'#536782');
      box(x-27,y-26,54,51,8,'#2b3c54');
      for(let j=-1;j<2;j++)line([[x+j*10-6,y+8],[x+j*10+6,y-8]],'#41526b',4);
    }
    mirrors.forEach(({x,y,down},i)=>{
      ctx.save();ctx.translate(pos(x),pos(y));
      if(i===hint||i===focus)dot(0,0,36,i===hint?'#ffc645':'#77caff');
      dot(0,0,32,'#597494');dot(0,0,30,'#1c2f49');dot(0,0,25,'#101d34');
      ctx.rotate((down?1:-1)*Math.PI/4);
      box(-33,-6,66,14,5,'#486f98');
      box(-33,-6,66,10,4,'#98defe');
      box(-32,-6,64,5,3,'#f5feff');
      if(points.some(([a,b])=>x===a&&y===b)){
        halo(0,0,26,'#aaff62');dot(0,0,5,'#fff');
      }
      ctx.restore();
    });
    const sy=pos(path[0][1]), green='#98ff42';
    halo(40,sy,62,'#78ff3966');
    box(12,sy-22,49,44,9,'#519937');box(15,sy-19,43,38,7,'#162f25');
    box(58,sy-12,9,24,3,green);
    line([[32,sy-8],[41,sy],[32,sy+8]],green,5);
    const [x,y]=path[path.length-1].map(pos), cyan=won?green:'#38e5ff';
    halo(x,y,68,cyan+'77');dot(x,y,30,cyan);dot(x,y,26,'#103048');
    dot(x,y,20,cyan);dot(x,y,18,'#104158');dot(x,y,10,cyan);dot(x,y,5,'white');
    return won;
  }
  function beep(freq){
    if(!sound||$('#sound').getAttribute('aria-pressed')!=='true')return;
    const osc=sound.createOscillator(),gain=sound.createGain();
    osc.frequency.value=freq;gain.gain.value=.08;
    gain.gain.exponentialRampToValueAtTime(.001,sound.currentTime+.18);
    osc.connect(gain).connect(sound.destination);osc.start();osc.stop(sound.currentTime+.2);
  }
  $('#sound').onclick=function(){
    if(!window.AudioContext)return;
    sound??=new AudioContext();sound.resume().catch(()=>{});
    this.setAttribute('aria-pressed',this.getAttribute('aria-pressed')!=='true');beep(440);
  };
  function turn(i){
    if(!win.hidden||!mirrors[i])return;
    mirrors[i].down=!mirrors[i].down;moves++;hint=-1;tip.textContent=instruction;
    if(draw()){
      done.add(level);
      try{localStorage.setItem('zen-levels',JSON.stringify([...done]));}catch{}
      win.hidden=false;$('#hint').disabled=true;
      $('#win p').textContent=$('#name').textContent+' · Ходы: '+moves;
      $('#next').textContent=level===8?'К первому уровню':'Следующий уровень';
      $('#next').focus({preventScroll:true});beep(880);
    }else beep(520);
    update();
  }
  function hit(event){
    const r=canvas.getBoundingClientRect();
    return mirrors.findIndex(({x,y})=>Math.abs(pos(x)-(event.clientX-r.left)*960/r.width)<40&&Math.abs(pos(y)-(event.clientY-r.top)*480/r.height)<40);
  }
  canvas.onpointermove=e=>canvas.style.cursor=hit(e)<0?'default':'pointer';
  canvas.onclick=e=>{focus=-1;turn(hit(e));};
  canvas.onkeydown=e=>{
    if(!win.hidden)return;
    if(e.key.startsWith('Arrow')){
      e.preventDefault();
      focus=focus<0?0:(focus+(/Left|Up/.test(e.key)?-1:1)+mirrors.length)%mirrors.length;
      draw();
    }else if([' ','Enter'].includes(e.key)){e.preventDefault();turn(focus=Math.max(0,focus));}
  };
  $('#hint').onclick=()=>{
    hint=mirrors.findIndex(m=>m.down!==m.solution);focus=hint;
    tip.textContent='Поверните зеркало в золотой рамке';draw();
  };
  $('#reset').onclick=()=>load(level);
  $('#next').onclick=()=>{load((level+1)%9);canvas.focus({preventScroll:true});};
  document.querySelectorAll('[data-level]').forEach(button=>button.onclick=()=>{
    load(+button.dataset.level);
    if(button.closest('.cards'))$('#game').scrollIntoView();
  });
  function expand(value){
    panel.classList.toggle('expanded',value);
    $('#full').title=value?'Свернуть':'На весь экран';
    $('#full').setAttribute('aria-label',$('#full').title);
  }
  $('#full').onclick=async()=>{
    if(document.fullscreenElement){await document.exitFullscreen();return;}
    expand(!panel.classList.contains('expanded'));
    if(panel.classList.contains('expanded'))try{await panel.requestFullscreen?.();}catch{}
  };
  document.onfullscreenchange=()=>expand(!!document.fullscreenElement);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false);});
  load(0);
}
