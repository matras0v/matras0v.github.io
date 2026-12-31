const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q)
const paths={
 arrow:"M4 12h16m-7-7 7 7-7 7",up:"M5 19 19 5M6 5h13v13",down:"M12 2v20m-6-6 6 6 6-6",
 calendar:"M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2",
 menu:"M2 6h20M2 12h20M2 18h20",phone:"M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 3-5 2Q5 18 3 7q-1-4 2-4Z",
 email:"M2 5h20v14H2zM2 5l10 8L22 5",address:"M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
 hours:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
 social:"M3 8q0-5 5-5h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 7h.2",
 front:"M2 6q10-4 20 0l-2.5 13q-7.5-2-15 0ZM6 16l6-5m0 5 5-4",
 repair:"M2 6q10-4 20 0l-2.5 13q-7.5-2-15 0ZM14 4l-3 5 3 2-3 2 1 5m2-7 4-2m-7 4-4-2",
 side:"M2 18v-4L10 6h11v12ZM15 9l-5 5m8-4-4 4",
 rear:"M2 17 5 6q7-2 14 0l3 11q-10 3-20 0ZM7 9h10M6 12h12M6 15h12",
 adas:"M2 8V3h5m10 0h5v5M2 16v5h5m10 0h5v-5M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 5v4m0 6v4M5 12h4m6 0h4",
 mobile:"M1 7V5h13v12H9m-4 0H2v-3m12-6h5l4 5v4h-2m-4 0h-3m3-9v5h6M9 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M1 10h7m-6 2h3"
}
function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${site.services.some(s=>s.id===name)?1.15:1.75}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`}
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const services=site.services, byId=id=>services.find(s=>s.id===id)
document.title=site.brand+' | '+document.title
const portfolioLanguage = new URLSearchParams(location.search).get('lang')
if (portfolioLanguage === 'en' || portfolioLanguage === 'ru') {
 const portfolioReturn = $('.portfolio-return')
 const portfolioURL = new URL(portfolioReturn.href)
 portfolioURL.searchParams.set('lang', portfolioLanguage)
 portfolioReturn.href = portfolioURL.href
}
all('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
all('[data-info]').forEach(i=>i.textContent=site[i.dataset.info])
all('.brand').forEach(a=>a.innerHTML=site.logo?`<img src="${safe(site.logo)}" alt="${safe(site.brand)}">`:`<svg viewBox="0 0 50 32" aria-hidden="true"><path fill="currentColor" d="M0 29 9 5Q28 0 50 5L44 29Q23 25 0 29Z"/><path fill="var(--background)" d="M6 25 12 8Q28 4 45 8L41 25Q24 22 6 25Z"/><path fill="currentColor" d="M17 7h6L12 25H6Zm10 0h3L19 25h-3Z"/></svg>${safe(site.brand)}`)
const tel=/^\+?[\d ().-]+$/.test(site.phone)?'tel:'+site.phone:''
if(tel)$('.phone').href=tel
Object.entries({phone:tel,email:site.email.includes('@')?'mailto:'+site.email:'',address:'',hours:'',social:site.socialURL}).forEach(([k,url])=>{
 const row=document.createElement('div'), item=document.createElement(url?'a':'span')
 if(url)item.href=url
 item.textContent=site[k]
 row.innerHTML=icon(k)
 row.append(item)
 $('#contacts').append(row)
})
const menu=$('#menu')
function toggle(open){$('#links').classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>toggle(menu.contains(e.target)&&!$('#links').classList.contains('open')))
$('#area').style.setProperty('--van','url("'+byId('mobile').image+'")')
const modal=$('dialog'),content=$('#content')
function show(html,light=false){
 modal.classList.toggle('light',light)
 content.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('#modalTitle').tabIndex=-1
 $('#modalTitle').focus({preventScroll:true})
}
modal.onclick=e=>{if(e.target===modal||e.target.closest('.close'))modal.close()}
modal.onclose=()=>{content.replaceChildren();content.onchange=null;data={}}
let active=0,slide=0,photo=0
const slides=[['assets/hero.webp','Graphite sports coupe','front'],['assets/compare1.webp','New windshield','repair'],[byId('mobile').image,'Mobile workshop','mobile']]
function change(n){
 slide=(slide+n+slides.length)%slides.length
 const [src,alt,id]=slides[slide]
 $('.scene').classList.toggle('alt',!!slide)
 $('picture').innerHTML=(slide?'':'<source media="(max-width:760px)" srcset="assets/mobile.webp">')+`<img src="${src}" alt="${alt}">`
 $('#slideNum').textContent='0'+(slide+1)
 $('.track').style.setProperty('--progress',(slide+1)*100/3+'%')
 $('.spot span').textContent=slide?byId(id).title:'Windshield'
 $('.spot').ariaLabel='Explore '+byId(id).title
}
$('.prev').onclick=()=>change(-1)
$('.next').onclick=()=>change(1)
$('.spot').onclick=()=>selectService(services.indexOf(byId(slides[slide][2])))
function swipe(node,fn){
 let start
 node.ontouchstart=e=>start=e.touches[0]
 node.ontouchend=e=>{const dx=start.clientX-e.changedTouches[0].clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY))fn(Math.sign(dx))}
}
swipe($('.scene'),change)
function selectService(i,scroll=true){
 active=i
 const s=services[i]
 all('#rail button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#servicePhoto').innerHTML=`<img loading="lazy" width="618" height="408" style="height:auto" src="${s.image}" alt="${safe(s.title)}">`
 $('#serviceTitle').textContent=s.title
 $('#serviceNumber').textContent='Services / 0'+(i+1)
 $('#description').textContent=s.description
 if(scroll)$('#services').scrollIntoView()
 try{if(localStorage.glassPrefs==='yes')localStorage.glassService=s.id}catch{}
}
services.forEach((s,i)=>{
 const b=document.createElement('button')
 b.innerHTML=icon(s.id)+'<span>'+safe(s.title)+'</span>'
 b.onclick=()=>selectService(i)
 $('#rail').append(b)
 const tile=document.createElement('button')
 tile.className='tile'
 tile.innerHTML=`<img loading="lazy" src="${s.image}" alt=""><span>${safe(s.title)}${icon('up')}</span>`
 tile.onclick=()=>gallery(i)
 $('#gallery').append(tile)
})
let initial=0
try{if(localStorage.glassPrefs==='yes')initial=Math.max(0,services.indexOf(byId(localStorage.glassService)))}catch{}
selectService(initial,false)
function gallery(i){
 photo=(i+services.length)%services.length
 const s=services[photo]
 show(`<img src="${s.image}" alt="${safe(s.title)}"><div class="row"><button class="prev circle" aria-label="Previous image">${icon('arrow')}</button><h2 id="modalTitle">${safe(s.title)}</h2><button class="next circle" aria-label="Next image">${icon('arrow')}</button></div>`,true)
 $('.light .prev').onclick=()=>gallery(photo-1)
 $('.light .next').onclick=()=>gallery(photo+1)
 swipe($('.light img'),n=>gallery(photo+n))
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false)
 if(modal.open&&modal.classList.contains('light')&&['ArrowLeft','ArrowRight'].includes(e.key))gallery(photo+(e.key==='ArrowRight'?1:-1))
})
$('.compare input').oninput=e=>$('.compare').style.setProperty('--pos',e.target.value+'%')
const heading=(title,tag='Design concept')=>`<div class="eyebrow">${tag}</div><h2 id="modalTitle">${title}</h2>`
$('#privacy').onclick=()=>show(heading('Privacy policy')+'<p>This portfolio demo has no personal information fields. Vehicle and appointment selections stay in page memory during the demo. Closing the dialog clears them. No estimate or booking is transmitted.</p><p>There are no tracking cookies, analytics or advertising scripts. Saving preferences stores your choice in this browser. You can optionally remember the last service viewed. Disable that option to remove the saved service.</p><p>Your hosting provider may process standard web requests, including IP addresses. Its own privacy terms apply.</p><button class="outline" id="manage">Cookie preferences</button>')
content.addEventListener('click',e=>{if(e.target.id==='manage')$('#cookies').click()})
$('#cookies').onclick=()=>{
 let remember=false
 try{remember=localStorage.glassPrefs==='yes'}catch{}
 show(heading('Cookie preferences')+`<p>This site uses no tracking cookies. Your preference is saved locally in this browser.</p><label><input id="remember" type="checkbox" ${remember?'checked':''}> Remember the last service I viewed</label><p>Optional browser storage. Turning it off deletes the saved service.</p><button id="save" class="primary">Save preferences</button>`)
 $('#save').onclick=()=>{
  try{
   localStorage.glassPrefs=$('#remember').checked?'yes':'no'
   if($('#remember').checked)localStorage.glassService=services[active].id
   else localStorage.removeItem('glassService')
   modal.close()
  }catch{show(heading('Storage unavailable')+'<p>Enable browser storage to save preferences.</p>')}
 }
}
let data={},booking=false
const glass=['Windshield','Driver side','Passenger side','Rear window']
const damage=['Small chip','Short crack','Long crack','Shattered','Calibration only','Not sure']
const locations=['In shop','Mobile']
function start(book,id){
 booking=book
 data={location:locations[+(id==='mobile')]}
 if(id&&id!=='mobile'){
  data.glass=glass[id==='side'?1:id==='rear'?3:0]
  data.damage=damage[{front:2,side:3,rear:3,repair:0,adas:4}[id]]
 }
 step(0)
}
all('[data-book]').forEach(b=>b.onclick=()=>start(true))
all('[data-quote]').forEach(b=>b.onclick=()=>start(false))
$('#serviceQuote').onclick=()=>start(false,services[active].id)
$('#visit').onclick=()=>start(true,'mobile')
function field(key,title,items){
 return `<label>${title}<select required id="${key}"><option value="">Select ${title.toLowerCase()}</option>${items.map(v=>`<option ${v==data[key]?'selected':''}>${safe(v)}</option>`).join('')}</select></label>`
}
const models=()=>field('model','Model',[...(site.vehicles[data.make]||[]),'Other model'])
function match(){
 if(data.glass===glass[3])return byId('rear')
 if(glass.slice(1,3).includes(data.glass))return byId('side')
 return byId(data.damage===damage[4]?'adas':damage.slice(0,2).includes(data.damage)?'repair':'front')
}
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:site.currency,maximumFractionDigits:0}).format(n)
function step(n){
 const year=new Date().getFullYear()
 const s=match(),mobile=data.location===locations[1]
 const summary=`<p>${safe([data.year,data.make,data.model].join(' '))}<br>${data.glass} · ${data.damage} · ${data.location}</p>`
 let html=''
 if(n===0)html=field('year','Year',[...Array.from({length:year-1978},(_,i)=>year+1-i),'Earlier'])+field('make','Make',Object.keys(site.vehicles))+'<div id="models">'+models()+'</div>'
 if(n===1)html=`<img class="preview" alt="" src="${s.image}">`+field('glass','Glass type',glass)+field('damage','Damage',damage)+field('location','Service location',locations)
 if(n===2)html=`<img class="preview" alt="" src="${s.image}">${summary}<strong>${safe(s.title)} · ${money(s.price)}</strong>${mobile?'<br>Mobile visit · '+money(byId('mobile').price):''}<p>Illustrative pricing only. Inspection may change the service. Additional calibration and taxes are excluded.</p>`
 if(n===3)html=summary+field('date','Date',Array.from({length:14},(_,i)=>{const d=new Date();d.setDate(d.getDate()+1+i);return d.toLocaleDateString('en-US',{weekday:'short',day:'numeric',month:'short'})}))+field('time','Time',site.times)
 if(n===4)html=`<h3>${data.date} · ${data.time}</h3>${summary}<p>${safe(s.title)}</p><p>No appointment was made. This is a preview only.</p>`
 const title=['Your vehicle','Glass & damage','Sample quote · '+money(s.price+(mobile?byId('mobile').price:0)),'Choose a time','Booking preview'][n]
 show(heading(title,(booking?'Booking':'Quote')+' demo / 0'+(n+1))+html+`<div class="actions">${n?'<button class="outline" id="back">Back</button>':''}<button id="next" class="primary">${['Continue','See estimate','Book Service','Preview booking','Done'][n]} ${icon('arrow')}</button></div><p class="small">Demo only. Nothing is sent or reserved.</p>`)
 function refresh(){
  if(n===0)$('#model').disabled=!data.make
  if(n===1){
   const wind=data.glass===glass[0],cal=data.damage===damage[4]
   $('#damage').options[5].disabled=!wind
   if(!wind&&cal)$('#damage').value=data.damage=''
   $('#location').options[2].disabled=wind&&cal
   if(wind&&cal)$('#location').value=data.location=locations[0]
   $('.preview').src=match().image
  }
 }
 refresh()
 content.onchange=e=>{
  if(e.target.tagName!=='SELECT')return
  data[e.target.id]=e.target.value
  if(e.target.id==='make'){data.model='';$('#models').innerHTML=models()}
  refresh()
 }
 if(n)$('#back').onclick=()=>step(n-1)
 $('#next').onclick=()=>{
  for(const input of all('dialog select'))if(!input.reportValidity())return
  if(n===4)modal.close()
  else step(n+1)
 }
}
