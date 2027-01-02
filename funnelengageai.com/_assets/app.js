'use strict'
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const number = n => Math.round(n).toLocaleString('en-US')
const usd = n => '$' + number(n)
const trend = n => `<i class="${n>=0?'up':'down'}">${n>=0?'▲ +':'▼ −'}${Math.abs(n).toFixed(1)}%</i>`
const modal = $('dialog')
const form = $('form')
all('.demo').forEach(button => button.onclick = () => {
  const plan = button.parentElement.querySelector('.price')
  if(plan) form.elements.note.value = 'I’d like to explore the ' + plan.previousElementSibling.textContent + ' plan.'
  modal.showModal()
})
$('.close').onclick = () => modal.close()
form.onsubmit = event => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  const message = `Demo request for ${data.company}\n${data.person} · ${data.email}\n\n${data.note}`
  form.querySelector('[role=status]').textContent = 'Send the draft to hello@funnelengageai.com. If no app opens, email us directly at that address.'
  location.href = 'mailto:hello@funnelengageai.com?subject=Funnel%20Engage%20demo&body=' + encodeURIComponent(message)
}
const menu = $('#menu')
menu.onclick = () => menu.setAttribute('aria-expanded', $('header').classList.toggle('open'))
all('nav a').forEach(a => a.onclick = () => {
  $('header').classList.remove('open')
  menu.setAttribute('aria-expanded','false')
})
const channels = [
  ['All channels',0,0,0,0,'<path fill="#f3a448" d="M1 3h22l-4 6H5zm5 8h12l-3 5H9zm4 7h4l-4 5z"/>'],
  ['Google Ads',86420,5.2,15.4,214,'<path stroke="#fabc04" stroke-width="7" d="M4 19L12 5"/><path stroke="#4285f4" stroke-linecap="round" stroke-width="7" d="M12 5l8 14"/><circle cx="4" cy="19" r="3.6" fill="#34a853"/>'],
  ['Meta Ads',64780,3.8,9.2,189,'<path fill="none" stroke="#498cff" stroke-width="3" d="M12 12C8 3 4 5 2 13S6 22 10 15L14 9C19 1 23 13 22 17S16 21 12 12Z"/>'],
  ['Email',42360,8.4,21.6,272,'<rect x="2" y="5" width="20" height="15" rx="2" fill="#bd91ff"/><path d="M3 7l9 6 9-6" fill="none" stroke="#36224b" stroke-width="2"/>'],
  ['Organic',32840,6.1,7.8,238,'<circle cx="10" cy="10" r="7" fill="none" stroke="#4cd599" stroke-width="3"/><path stroke="#4cd599" stroke-width="3" d="M15 15l7 7"/>'],
  ['TikTok Ads',26450,2.9,-4.2,148,'<path fill="none" stroke="#49e8eb" stroke-width="4" d="M10 12a4 4 0 1 0 3 4V3q1 6 8 6"/><path stroke="#ff5275" stroke-width="2" fill="none" d="M6 20q8 4 9-5V8l6 3"/>'],
  ['LinkedIn',18790,3.2,5.7,196,'<rect width="22" height="22" x="1" y="1" rx="2" fill="#1877bb"/><text x="4" y="18" font-family="Arial" font-size="18" font-weight="bold" fill="white">in</text>'],
  ['Referral',12720,4.7,-2.8,224,'<path stroke="#ffa766" fill="none" stroke-width="3" d="M13 16l-3 3a5 5 0 0 1-7-7l4-4m4 0 3-3a5 5 0 0 1 7 7l-4 4M8 16l8-8"/>']
]
const search = $('.search input'), results = $('#results')
const links = [...all('nav a').map(a=>[a.textContent,a.href]),['Privacy','privacy.html'],['ROAS, CAC and LTV','./#metrics'],...channels.slice(1).map(([name],i)=>[name,'./?channel='+(i+1)+'#overview'])]
search.oninput = search.onfocus = () => {
  results.replaceChildren()
  links.filter(([name])=>name.toLowerCase().includes(search.value.trim().toLowerCase())).forEach(([name,url])=>{
    const a = document.createElement('a')
    a.textContent = name
    a.href = url
    a.onclick = () => { results.hidden = true; if($('header').classList.contains('open')) menu.click() }
    results.append(a)
  })
  if(!results.children.length) results.textContent = 'No matches. Try “Cohorts” or “Pricing”.'
  results.hidden = false
}
document.addEventListener('click',e=>{ if(!e.target.closest('.search')) results.hidden = true })
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') results.hidden=true
  if(e.key==='Enter' && e.target===search && !results.hidden) results.firstElementChild?.click()
  if(e.key==='/' && !modal.open && e.target!==search && search.offsetWidth){e.preventDefault();search.focus()}
})
if($('#overview')) dashboard()

function dashboard(){
  const source = $('#source'), period = $('#period')
  channels.forEach(([name])=> source.add(new Option(name,name)))
  const initial = Number(new URLSearchParams(location.search).get('channel'))
  if(channels[initial]) source.selectedIndex = initial
  const state = {}
  all('.tabs').forEach(group=>{
    state[group.id]=0
    const buttons = [...group.children]
    buttons.forEach((b,i)=>b.onclick=()=>{
      state[group.id]=i
      buttons.forEach(other=>other.setAttribute('aria-pressed',other===b))
      render()
    })
  })
  const sum = values => values.reduce((a,b)=>a+b,0)
  function data(index,days){
    const records = channels.slice(1).map(([,revenue,roas,growth,ltv],i)=>{
      const factor = days===30?1:days===7?1.13-i*.018:.91+i*.013
      const rev = Math.round(revenue*days/30*factor)
      const spend = Math.round(revenue/roas*days/30)
      const orders = Math.round(rev/(83+i*3))
      const buyers = Math.round(orders*(.72-i*.018))
      const visits = Math.round(orders*(28+i*2))
      const old = rev/(1+(growth+(factor-1)*50)/100)
      return {rev,spend,orders,buyers,visits,old,value:buyers*ltv}
    })
    const group = index ? [records[index-1]] : records
    const total = key => sum(group.map(r=>r[key]))
    const rev=total('rev'), spend=total('spend'), buyers=total('buyers'), visits=total('visits'), orders=total('orders')
    const growth = (rev/total('old')-1)*100
    return {rev,spend,orders,buyers,visits,growth,roas:rev/spend,cac:spend/buyers,ltv:total('value')/buyers,cvr:orders/visits*100}
  }
  function render(){
    const index = source.selectedIndex, days = +period.value
    const d = data(index,days)
    const {rev,spend,orders,buyers,visits,growth,roas,cac,ltv,cvr}=d
    const name=channels[index][0]
    const date = days===7?'Dec 25':days===30?'Dec 2':'Oct 3'
    $('#dates').textContent = date+' – Dec 31, 2026  ·  USD'
    $('#scope').textContent=name
    $('#total').textContent=usd(rev)
    $('#change').innerHTML=trend(growth)+'<small>vs. prior '+days+' days</small>'
    $('#stats').innerHTML=[['Spend',usd(spend)],['Orders',number(orders)],['New buyers',number(buyers)]].map(([label,v])=>`<div><small>${label}</small><b>${v}</b></div>`).join('')
    $('#ticker').innerHTML=channels.slice(1).map(([label],i)=>{
      const item=data(i+1,days)
      return `<span>${label}<b>${usd(item.rev)}</b>${trend(item.growth)}</span>`
    }).join('')
    $('#list').innerHTML=channels.map(([label,,,,,icon],i)=>{
      const r=data(i,days)
      const rates=[r.growth,r.growth,(1/(1+r.growth/100)-1)*100]
      return `<button class="watch" aria-pressed="${index===i}"><svg aria-hidden="true" viewBox="0 0 24 24">${icon}</svg><span>${label}<small>${number(r.orders)} orders</small></span><span>${[usd(r.rev),r.roas.toFixed(2)+'×',usd(r.cac)][state.watch]}<small>${trend(rates[state.watch])}</small></span></button>`
    }).join('')
    all('.watch').forEach((b,i)=>b.onclick=()=>{
      source.selectedIndex=i
      render()
      if(window.innerWidth<=960) $('#overview').scrollIntoView()
      else all('.watch')[i].focus({preventScroll:true})
    })
    $('#channels .badge').textContent=days+'D'
    const scores=[roas*18,100-cac,ltv/2.7].map(x=>Math.max(0,Math.min(100,x)))
    const score=Math.round([sum(scores)/3,...scores][state.score])
    const color=score>=70?'var(--green)':score>=50?'var(--gold)':'var(--red)'
    $('.dial i').style.transform='rotate('+(score*1.8-90)+'deg)'
    $('#progress').style.cssText=`width:${score}%;background:${color}`
    $('#rating').innerHTML=`<b style="color:${color}">● ${score>=70?'Strong':score>=50?'Fair':'Weak'}</b><div>${score}<small> / 100</small></div><small>${['Blended efficiency','Return on spend','Acquisition cost','Lifetime value'][state.score]}</small>`
    const costChange=-100*growth/(100+growth)
    const cards=[
      [['ROAS',roas.toFixed(2)+'×',growth],['CAC',usd(cac),costChange],['Est. LTV',usd(ltv),growth*.32],['Conversion',cvr.toFixed(2)+'%',growth*.6]],
      [['Sessions',number(visits),growth*.4],['New buyers',number(buyers),growth],['Cost / visit','$'+(spend/visits).toFixed(2),costChange*.4],['Orders',number(orders),growth]],
      [['Avg. order',usd(rev/orders),'Per order'],['LTV / CAC',(ltv/cac).toFixed(2)+'×','12 months'],['Cost / order',usd(spend/orders),'Marketing'],['Gross profit',usd(rev*.65),'65% margin']]
    ]
    $('#cards').innerHTML=cards[state.key].map(([label,n,delta])=>`<div><small>${label}</small><b>${n}</b>${typeof delta==='number'?trend(delta):'<small>'+delta+'</small>'}</div>`).join('')
    $('#fperiod').textContent=days+' days'
    $('#steps').innerHTML=[['Sessions',visits,'#ffb65c'],['Add to cart',Math.round(visits*.134),'#ed983e'],['Checkout',Math.round(orders*1.85),'#cd7627'],['Purchases',orders,'#a9591c']].map(([label,n,c])=>`<div class="row"><span style="--c:${c}">${label}</span><b>${number(n)}<small>${+(n/visits*100).toFixed(1)}%</small></b></div>`).join('')
    $('#caption').textContent=name+' · Repeat purchase rates for mature cohorts in 2026'
    $('tbody').innerHTML=['Sep','Aug','Jul','Jun','May'].map((m,i)=>{
      const base=14+(index*7+i*3)%11
      return `<tr><td>${m}</td><td>${number(data(index,30).buyers*(.95-i*.045))}</td>`+[base,base+8+i,base+15+i].map(p=>`<td style="background:rgba(45,180,125,${p/100})">${p}%</td>`).join('')+'</tr>'
    }).join('')
    draw(days,index,d)
    all('.price').forEach(el=>{
      const price=+el.dataset.price
      el.innerHTML=`<b>$${state.billing?(price*.8).toFixed(2):price}</b> / mo<small>${state.billing?'$'+(price*9.6).toFixed(2)+' billed yearly':'Billed monthly'}</small>`
    })
  }
  function draw(days,index,d){
    const compact=window.innerWidth<650
    const w=compact?345:780,h=compact?202:290,left=compact?44:62,end=w-9
    const series=(offset,total,metric=state.metric)=>{
      const points=Array.from({length:days},(_,i)=>{
        const x=i+index*8+offset*21+metric*4
        return .72+.56*i/days+.14*Math.sin(x*1.24)+.12*Math.cos(x*.52)+.08*Math.sin(x*13.9)+.09*Math.cos(x*2.7)
      })
      return points.map(v=>v*total/sum(points))
    }
    const current=[d.rev,d.spend,d.orders][state.metric]
    const now=series(0,current),before=series(1,state.metric===1?current:current/(1+d.growth/100))
    const max=Math.ceil(Math.max(...now,...before)/5)*5
    const step=(end-left)/days
    const x=i=>left+step*(i+.5), y=n=>h-((h-24)*n/max)
    const path=arr=>arr.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(n).toFixed(1)).join(' ')
    const line=path(now),area=line+` L${x(days-1)} ${h} H${x(0)}Z`
    const fill=`<linearGradient id="shade" x2="0" y2="1"><stop stop-color="#43d498" stop-opacity=".36"/><stop offset="1" stop-color="#43d498" stop-opacity=".01"/></linearGradient>`
    let svg=`<svg role="img" aria-label="Daily ${['revenue','spend','orders'][state.metric]} for ${channels[index][0]}" viewBox="0 0 ${w} ${h+32}" fill="#bbb" font-size="${compact?10:12}">${fill}`
    for(let i=0;i<=5;i++){
      const n=max*i/5
      svg+=`<path d="M${left} ${y(n)}H${end}" stroke="#363636"/><text x="${left-7}" y="${y(n)+4}" text-anchor="end">${state.metric===2?'':'$'}${n>=1000?+(n/1000).toFixed(1)+'k':number(n)}</text>`
    }
    const labels=compact?3:6
    for(let i=0;i<=labels;i++){
      const day=Math.round((days-1)*i/labels)
      const label=new Date(Date.UTC(2026,11,32-days+day)).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
      svg+=`<text x="${x(day)}" y="${h+22}" text-anchor="${i===0?'start':i===labels?'end':'middle'}">${label}</text>`
    }
    if(!state.style) svg+=`<path d="${area}" fill="url(#shade)"/><path d="${path(before)}" stroke="#e69a45" stroke-width="2" stroke-dasharray="6 5" fill="none"/><path d="${line}" stroke="#48d6a0" fill="none" stroke-width="2.6" stroke-linejoin="round"/>`
    now.forEach((n,i)=>{
      if(state.style) svg+=[before[i],n].map((v,j)=>`<rect x="${x(i)+(j-.99)*step*.39}" y="${y(v)}" width="${step*.35}" height="${h-y(v)}" fill="${j?'#49cd98':'#d18a3d'}"/>`).join('')
      else if(days<40) svg+=`<circle cx="${x(i)}" cy="${y(n)}" r="3" fill="#55dba7" stroke="#162a22"/>`
      const format=state.metric===2?number:usd
      svg+=`<rect x="${x(i)-step/2}" y="0" width="${step}" height="${h}" fill="transparent"><title>Day ${i+1} · ${format(n)} vs ${format(before[i])}</title></rect>`
    })
    $('#plot').innerHTML=svg+'</svg>'
    $('.legend').innerHTML='<span>Current period</span><span>Previous period</span>'
    const spark=series(0,d.rev,0)
    const scale=max/Math.max(...spark)
    const sparkPath=path(spark.map(n=>n*scale))
    $('#spark').innerHTML=`<svg aria-hidden="true" viewBox="${left} 0 ${end-left} ${h}" height="86" preserveAspectRatio="none"><path d="${sparkPath} L${x(days-1)} ${h} H${x(0)}Z" fill="#42cc901e"/><path d="${sparkPath}" fill="none" stroke="#42bf8e" stroke-width="6"/></svg>`
  }
  function calculate(){
    const [budget,roas,margin]=all('#budget input').map((input,i)=>{
      const n=+input.value
      input.previousElementSibling.value=[usd(n),n.toFixed(1)+'×',n+'%'][i]
      return n
    })
    const profit=budget*(roas*margin/100-1)
    $('#estimate').innerHTML=`<div class="row">Revenue<b>${usd(budget*roas)}</b></div><div class="row">After spend<b>${usd(profit)}</b></div><div class="row">Marketing ROI<b class="${profit>=0?'up':'down'}">${Math.round(profit/budget*100)}%</b></div>`
  }
  all('#budget input').forEach(input=>input.oninput=calculate)
  period.onchange=source.onchange=render
  window.matchMedia('(max-width:649px)').addEventListener('change',render)
  calculate()
  render()
}
