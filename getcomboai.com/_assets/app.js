const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const dialog = $('dialog');
const menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => {
  $('nav').classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
};
$('#theme').onclick = event => {
  event.currentTarget.setAttribute('aria-pressed', document.body.classList.toggle('dark'));
};
$('#search').onclick = () => {
  dialog.showModal();
  $('input').focus();
};
$('dialog button').onclick = () => dialog.close();
$('input').oninput = event => {
  const keyword = event.target.value.trim().replace(/^0+/, '');
  const links = all('#results a');
  links.forEach(a => a.hidden = !a.textContent.includes(keyword));
  $('dialog p').hidden = links.some(a => !a.hidden);
};

if ($('canvas')) runGame();

function runGame() {
  const canvas = $('canvas');
  const ctx = canvas.getContext('2d');
  const game = $('#game');
  const fox = new Image();
  fox.src = './_assets/fox.svg';
  ctx.imageSmoothingEnabled = false;
  const keys = new Set();
  const names = all('#results a').map(a => a.textContent.split(' · ')[1]);
  const heights = [[196,142,192],[188,124,170],[181,155,116],[194,140,175],
    [185,127,185],[200,166,110],[185,117,166],[196,135,186],[183,128,112]];
  const requested = Number(new URLSearchParams(location.search).get('level')) - 1;
  let level = heights[requested] ? requested : 0;
  let mode = 0, player, platforms, coins, won, score, last = 0;
  function reset() {
    release();
    won = false;
    $('.win').hidden = true;
    player = {x:30,y:252,vy:0,face:1,landed:true};
    platforms = heights[level].map((y,i) => ({
      x:120 + 124*i + Math.round(12*Math.sin(level*(i+1))), y, w:100-22*mode
    }));
    coins = [{x:72,y:230},...platforms.map(p => ({x:p.x,y:p.y-27}))];
    score = 0;
    $('#score').textContent = '0 / 4';
    $('#level').textContent = 'LV. 0' + (level+1);
    $('#name').textContent = 'ด่านที่ 0' + (level+1) + ' • ' + names[level];
    canvas.style.backgroundImage = 'url("./_assets/'+(level ? 'scene'+level : 'world0')+'.svg")';
    all('[data-mode]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.mode === mode));
    all('[data-level]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.level === level));
    draw(0);
  }
  function select(index) {
    level = index;
    if (document.body.classList.contains('play') && location.protocol !== 'file:') {
      history.replaceState(null,'','?level='+(index+1));
    }
    reset();
    if (!game.classList.contains('expanded')) game.scrollIntoView({block:'nearest'});
    canvas.focus({preventScroll:true});
  }
  all('[data-level]').forEach(b => b.onclick = () => select(+b.dataset.level));
  all('[data-mode]').forEach(b => b.onclick = () => {
    mode = +b.dataset.mode;
    reset();
    canvas.focus({preventScroll:true});
  });
  $('#reset').onclick = () => { reset(); canvas.focus({preventScroll:true}); };
  $('#next').onclick = () => select((level+1)%9);
  $('#full').onclick = () => {
    const expanded = game.classList.toggle('expanded');
    $('#full').setAttribute('aria-label', expanded ? 'ย่อเกม' : 'ขยายเกม');
    $('#full').title = $('#full').getAttribute('aria-label');
    canvas.focus({preventScroll:true});
  };
  function jump() {
    if (player.landed && !won) {
      player.vy = -480;
      player.landed = false;
    }
  }
  function press(key) {
    keys.add(key);
    if (key === 'Space') jump();
  }
  function release() { keys.clear(); }
  for (const b of all('[data-key]')) {
    b.onpointerdown = event => {
      event.preventDefault();
      b.setPointerCapture(event.pointerId);
      press(b.dataset.key);
    };
    b.onlostpointercapture = () => keys.delete(b.dataset.key);
    b.onclick = e => { if (!e.detail && b.dataset.key === 'Space') jump(); };
  }
  window.addEventListener('keydown', e => {
    if (dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.code === 'Escape' && game.classList.contains('expanded')) $('#full').click();
    if (!['ArrowLeft','ArrowRight','ArrowUp','Space'].includes(e.code)) return;
    if (e.code === 'Space' && e.target.closest('button,a')) return;
    if (canvas.getBoundingClientRect().bottom < 60 || canvas.getBoundingClientRect().top > innerHeight) return;
    e.preventDefault();
    if (!e.repeat) press(e.code === 'ArrowUp' ? 'Space' : e.code);
  });
  window.addEventListener('keyup', e => keys.delete(e.code === 'ArrowUp' ? 'Space' : e.code));
  window.addEventListener('blur',release);
  canvas.onpointerdown = () => { canvas.focus({preventScroll:true}); jump(); };
  function update(dt) {
    const p = player;
    const dir = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
    if (dir) p.face = dir;
    p.x = Math.min(496,Math.max(16,p.x+dir*235*dt));
    const old = p.y;
    p.vy += 1200*dt;
    p.y += p.vy*dt;
    if (p.y < 44) { p.y = 44; p.vy = 0; }
    p.landed = false;
    let landed = p.y >= 252;
    for (const ledge of platforms) {
      if (old <= ledge.y && p.y >= ledge.y && Math.abs(ledge.x-p.x) <= ledge.w/2+8) {
        landed = true;
        p.y = ledge.y;
      }
    }
    p.y = Math.min(252,p.y);
    if (landed) {
      p.landed = true;
      p.vy = 0;
    }
    coins.forEach(c => {
      if (!c.taken && Math.abs(c.x-p.x)<23 && Math.abs(c.y-p.y+18)<27) {
        c.taken = true;
        $('#score').textContent = ++score+' / 4';
      }
    });
    if (score === 4 && p.x >= 465 && p.y > 200) {
      won = true;
      release();
      $('.win').hidden = false;
      $('#next').focus({preventScroll:true});
    }
  }
  function box(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  }
  function tile(x,y,w,h) {
    box(x,y,w,h,'#372337');
    box(x+3,y+4,w-6,h-7,'#884330');
    for(let i=4;i<w-9;i+=12){
      box(x+i,y+10,7,5,'#c6753b');
      box(x+i+4,y+16,6,4,'#532c31');
      if(h>26) box(x+i,y+25,8,7,'#ac5934');
      box(x+i,y+5,6,i%5+5,'#4e9a29');
    }
    box(x,y,w,7,'#55bc32');
    box(x,y,w,3,'#daff53');
  }
  function draw(time) {
    ctx.clearRect(0,0,512,288);
    tile(0,252,512,36);
    platforms.forEach(t => tile(t.x-t.w/2,t.y,t.w,23));
    box(477,173,6,79,'#32304d');
    box(478,173,2,79,'#fff9de');
    box(475,169,10,9,'#ffcb13');
    for(let j=0;j<7;j++) box(445-Math.abs(3-j)*3,181+j*4,32+Math.abs(3-j)*3,4,score===4?'#24db71':'#ff2745');
    box(456,193,12,4,'white');box(460,189,4,12,'white');
    coins.forEach((c,i) => {
      if (c.taken) return;
      const x=c.x,y=c.y+Math.sin(time/300+i)*3;
      box(x-8,y-10,16,20,'#9b4802');box(x-11,y-6,22,12,'#9b4802');
      box(x-6,y-9,12,17,'#ffff74');box(x-9,y-6,18,12,'#ffdc19');
      box(x-5,y-6,10,12,'#ff9700');box(x-2,y-5,4,10,'#fff654');
      box(x-7,y-7,5,4,'white');
      if(Math.sin(time/230+i)>0) {box(x+11,y-14,8,2,'white');box(x+14,y-17,2,8,'white');}
    });
    ctx.save();
    ctx.translate(Math.round(player.x),Math.round(player.y));
    ctx.scale(player.face,1);
    const bounce = player.landed && keys.size ? Math.round(Math.sin(time/45)*2) : 0;
    if (fox.naturalWidth) ctx.drawImage(fox,-22,-44+bounce,44,44);
    ctx.restore();
  }
  function frame(time) {
    let elapsed = Math.min((time-last)/1000,.05);
    last=time;
    if (!dialog.open && !won && !document.hidden) {
      while(elapsed>0 && !won) {
        const step=Math.min(elapsed,1/120);
        update(step);
        elapsed-=step;
      }
      draw(time);
    } else release();
    requestAnimationFrame(frame);
  }
  reset();
  requestAnimationFrame(frame);
}
