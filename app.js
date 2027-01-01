const $=x=>document.querySelector(x),paths={
home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',check:'M13 4H4V21H21V12M9 11L13 15 22 4',map:'M2 6L9 3 15 6 22 3V18L15 21 9 18 2 21ZM9 3V18M15 6V21',compass:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M16 8L13 13 8 16 11 11Z',users:'M12 8A4 4 0 1 1 4 8A4 4 0 1 1 12 8M1 21Q1 15 8 15T15 21M16 4Q23 8 16 12M18 15Q23 16 23 21',bolt:'M14 2L3 14H11L10 22 21 10H13Z',calendar:'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7',award:'M19 9A7 7 0 1 1 5 9A7 7 0 1 1 19 9M8 15L7 22 12 19 17 22 16 15',file:'M5 2H14L20 8V22H5ZM14 2V8H20M9 12H16M9 16H16',shield:'M12 2L21 6Q21 18 12 22Q3 18 3 6ZM8 12L11 15 16 9',clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',arrow:'M5 12H19M13 6L19 12 13 18',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',link:'M10 13Q13 17 17 13L21 9Q25 1 16 3L13 6M14 11Q11 7 7 11L3 15Q-1 23 8 21L11 18',menu:'M3 6H21M3 12H21M3 18H21',right:'M9 6L15 12 9 18'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden=true><path d="'+paths[k]+'"/></svg>'

const pages = handbook.trim().split(/^@@/m).filter(Boolean).map(chunk => {
  const [top, ...lines] = chunk.trim().split('\n')
  const [id, title, symbol, group] = top.split('|')
  const sections = [{id: '', title, lines: []}]
  for (const line of lines) {
    if (line.startsWith('#')) {
      const [anchor, heading] = line.slice(1).split('|')
      sections.push({id: anchor, title: heading, lines: []})
    } else if (line) sections.at(-1).lines.push(line)
  }
  return {id, title, symbol, group, sections}
})
const byId = Object.fromEntries(pages.map(p => [p.id,p]))
const sessions = {
  rewrite:[10,true], match:[20,true], clinic:[30,true], writing:[35,true],
  exchange:[45,false], github:[45,false], portfolio:[40,true], thread:[15,true]
}
const dialog = $('dialog'), q = $('dialog input'), article = $('article')
const pageLink = (p, extra='') => '<a href="#'+p.id+'">'+icon(p.symbol)+p.title+extra+'</a>'
const textLink = s => s.replace(/\[([^\]]+)\]\(#([a-z0-9/-]+)\)/g, '<a href="#$2">$1</a>')
const sourceLink = key => {
  const [publisher, title, url] = sources[key]
  return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+publisher+' · '+title+' ↗</a>'
}
const checklistKey = (page, key) => page==='first-week' ? 'glt-v1-'+key : 'glt-'+page+'-'+key

function blocks(lines, page) {
  let html = ''
  for (let i=0; i<lines.length; i++) {
    const line = lines[i], body = line.slice(1)
    switch(line[0]) {
      case '#': break
      case '|': {
        html+='<div class="tablewrap"><table>'
        const row=(raw, tag)=>'<tr>'+raw.slice(1).split('|').map(t=>'<'+tag+'>'+textLink(t)+'</'+tag+'>').join('')+'</tr>'
        html+='<thead>'+row(line,'th')+'</thead><tbody>'
        while(lines[i+1]?.startsWith('|')) html+=row(lines[++i],'td')
        html+='</tbody></table></div>'
        break
      }
      case '-':
        html+='<ul>'
        do {html+='<li>'+textLink(lines[i].slice(2))+'</li>'}
        while(lines[i+1]?.startsWith('-') && ++i)
        html+='</ul>'
        break
      case '@': {
        const [key, note]=body.split('|')
        html+='<div class="source"><div>'+icon('book')+sourceLink(key)+'</div><p>'+note+'</p></div>'
        break
      }
      case '>':
        html+='<blockquote><span>'+body+'</span><button class="copyText">Copy text</button></blockquote>'
        break
      case '!': {
        const [key,label]=body.split('|')
        html+='<label class="task"><input type="checkbox" data-id="'+checklistKey(page,key)+'">'+label+'</label>'
        break
      }
      case '%':
        if (body==='reading') html+='<ul class="reading">'+Object.keys(sources).map(key=>'<li>'+sourceLink(key)+'</li>').join('')+'</ul>'
        if (body==='finder') html+='<div class="filters"><label>Time available<select id="duration"><option value="60">Any duration</option><option value="15">Up to 15 minutes</option><option value="30">Up to 30 minutes</option><option value="45">Up to 45 minutes</option></select></label><label>Format<select id="format"><option value="all">All formats</option><option value="phone">Phone friendly</option><option value="async">Asynchronous</option><option value="live">Live session</option></select></label><button id="resetFilters">Reset</button></div><p class="count" role="status" id="found"></p>'
        break
      default: html+='<p>'+textLink(line)+'</p>'
    }
  }
  return html
}
function topic(p) {
  const sections=p.sections.slice(1)
  const toc=sections.map(s=>'<a data-section="'+s.id+'" href="#'+p.id+'/'+s.id+'">'+s.title+'</a>').join('')
  const minutes=Math.ceil(p.sections.flatMap(s=>s.lines).join(' ').split(/\s+/).length/190)
  const tasks=p.sections.some(s=>s.lines.some(l=>l.startsWith('!')))
  return '<div class="tag">Campus Leads Guide · '+minutes+' min read</div><h1>'+p.title+'</h1>'+
    '<div class="lede">'+blocks(p.sections[0].lines,p.id)+'</div>'+
    (tasks?'<div class="progress"><b id="progress" role="status"></b><span id="saveNote">Checklist saved in this browser</span></div>':'')+
    '<div class="toc"><b>'+(p.id==='activities'?'Choose an activity':'On this page')+'</b>'+toc+'</div>'+
    sections.map(s=>'<section data-topic="'+s.id+'" tabindex="-1"><h2>'+s.title+
      '<button class="anchor" aria-label="Copy link to '+s.title+'" title="Copy section link" data-path="'+p.id+'/'+s.id+'">'+icon('link')+'</button></h2>'+
      blocks(s.lines,p.id)+'</section>').join('')
}
function welcome() {
  const cards=[
    ['first-week','Meet your circle and plan your first contribution.'],
    ['roadmap','Follow one campus lead’s journey from idea to handover.'],
    ['paths','Pick a role that fits your interests and schedule.']
  ]
  const tasks=[
    ['activities','bolt','Find a 10–45 minute activity'],
    ['templates','file','Copy a message or permission request'],
    ['events/agenda','calendar','Run a beginner session'],
    ['troubleshooting','compass','Handle a change of plans'],
    ['opportunities/check','search','Check an opportunity'],
    ['conduct/respond','shield','Respond to a private concern']
  ]
  return '<div class="hero"><canvas width="380" height="112" aria-hidden="true"></canvas><div class="tag"><i>✦</i> Girls Leading Tech</div><h1>Campus Leads<br><span>Program Guide</span></h1></div>'+
    '<h2>Welcome, Campus Lead! 👋</h2><p class="intro">Over the next six months, you’ll help women at your college find peers, explore tech and build together. Start with one student, one question and one small action you can take this week.</p>'+
    '<div class="grid">'+cards.map(([id,description])=>'<a class="card" href="#'+id+'"><div class="row"><div class="tile">'+icon(byId[id].symbol)+'</div><div class="push"></div>'+icon('arrow')+'</div><b>'+byId[id].title+'</b><p>'+description+'</p></a>').join('')+'</div>'+
    '<div class="rule"><h2>What do you need today?</h2><div class="shortcuts">'+tasks.map(([id,symbol,title])=>'<a href="#'+id+'">'+icon(symbol)+title+icon('right')+'</a>').join('')+'</div></div>'+
    '<div class="rule"><div class="row"><img src="LOGO (1).webp" alt=""><b>Founding cohort</b><a class="push" href="#program">Program overview →</a></div><p>Students from every course and branch can lead. The proposed commitment is 2–4 hours in a typical month, with room to pause during exams.</p><p>Draft v0.2 · January 2027 · <a href="#updates">Guide updates</a> · <a href="#research">Research and examples</a></p></div>'
}


function filterActivities() {
  const mode=$('#format').value
  let found=0
  for(const [key,[time,phone]] of Object.entries(sessions)) {
    const match=time<=Number($('#duration').value) && (mode==='all' ||
      (mode==='phone' && phone) || (mode==='live' && key!=='thread') ||
      (mode==='async' && key==='thread'))
    if(match) found++
    $('[data-section="'+key+'"]').hidden=!match
    $('[data-topic="'+key+'"]').hidden=!match
  }
  $('#found').textContent=found+' of 8 activities · The three-day thread takes five minutes per day.'
}
function checklist() {
  const boxes=[...article.querySelectorAll('.task input')]
  if(!boxes.length) return
  function update(){ $('#progress').textContent=boxes.filter(box=>box.checked).length+' of '+boxes.length+' complete' }
  function unavailable(){ $('#saveNote').textContent='Browser storage unavailable. Changes last until you leave this page.' }
  for(const box of boxes) {
    try { box.checked=localStorage.getItem(box.dataset.id)==='true' } catch { unavailable() }
    box.onchange=()=>{
      try { localStorage.setItem(box.dataset.id,box.checked) } catch { unavailable() }
      update()
    }
  }
  update()
}
function menu(open) {
  document.body.classList.toggle('open',open)
  $('.menuToggle')?.setAttribute('aria-expanded',String(open))
  $('main').inert=open
  if(open) {
    $('.closeNav').focus()
    $('nav a.active')?.scrollIntoView({block:'nearest'})
  }
}
function openSearch() {
  dialog.showModal()
  q.value=''
  q.oninput()
  q.focus()
}
const normalise = str=>str.toLowerCase().replace(/[–—-]/g,' ').replace(/[^\p{L}\p{M}\d]+/gu,' ').trim()
const results=pages.flatMap(p=>p.sections.map(s=>{
  const raw=s.lines.map(l=>l.startsWith('@')?sources[l.slice(1).split('|')[0]].slice(0,2).join(' ')+' '+l.split('|')[1]:l).join(' ')
  return {p,s,words:normalise(p.title+' '+s.title+' '+raw.replace(/<[^>]+>/g,'')), title:normalise(s.title)}
}))
q.oninput=()=>{
  const phrase=normalise(q.value)
  const list=phrase?results.filter(x=>phrase.split(' ').every(w=>x.words.includes(w)))
    .sort((a,b)=>Number(b.title.includes(phrase))-Number(a.title.includes(phrase))):results.filter(x=>!x.s.id)
  $('dialog .count').textContent=phrase?list.length+' matching sections':'Browse all topics'
  $('dialog section').innerHTML=list.map(({p,s})=>'<a href="#'+p.id+(s.id?'/'+s.id:'')+'">'+icon(p.symbol)+'<span>'+(s.id?'<em>'+p.title+'</em>':'')+s.title+'</span></a>').join('')||'<p>No matching topics. Try “invite”, “project” or “exams”.</p>'
  $('dialog section').scrollTop=0
}
$('dialog .dismiss').onclick=()=>dialog.close()
q.onkeydown=e=>{if(e.key==='Enter' && !e.isComposing){e.preventDefault();$('dialog section a')?.click()}}
document.onkeydown=e=>{
  if(e.key==='Escape'&&!dialog.open&&document.body.classList.contains('open')) {menu(false);$('.menuToggle').focus()}
  if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();openSearch()}
}
async function copy(button, value){
  if(button.disabled)return
  const old=button.innerHTML
  button.disabled=true
  try {
    await navigator.clipboard.writeText(value)
    button.textContent='Copied!'
    setTimeout(()=>{button.innerHTML=old;button.disabled=false},1400)
  } catch {button.disabled=false;prompt('Copy this text',value)}
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(a?.classList.contains('skip')){e.preventDefault();article.focus();return}
  if(a?.getAttribute('href')?.startsWith('#')){
    if(dialog.open)dialog.close()
    menu(false)
    if(location.hash===a.hash){e.preventDefault();render()}
  }
  const b=e.target.closest('button')
  if(!b)return
  if(b.classList.contains('search')||b.classList.contains('find'))openSearch()
  if(b.classList.contains('menuToggle'))menu(true)
  if(b.classList.contains('closeNav')){menu(false);$('.menuToggle').focus()}
  if(b.classList.contains('copyText')) copy(b,b.previousElementSibling.textContent)
  if(b.dataset.path)copy(b,location.href.split('#')[0]+'#'+b.dataset.path)
})
$('#shade').onclick=()=>menu(false)
matchMedia('(max-width:950px)').onchange=()=>menu(false)
$('.search').innerHTML=icon('search')+'Search guide<kbd>/</kbd>'
$('nav').innerHTML=pages.map(p=>(p.group?'<small>'+p.group+'</small>':'')+pageLink(p)).join('')
let current=''
function render(){
  let [id, anchor]=location.hash.slice(1).split('/')
  const p=pages.find(page=>page.id===id)||pages[0]
  const index=pages.indexOf(p)
  if(!p.sections.some(s=>s.id===anchor))anchor=''
  const active=$('nav a[href="#'+p.id+'"]')
  $('nav a.active')?.removeAttribute('aria-current')
  $('nav a.active')?.classList.remove('active')
  active.classList.add('active')
  active.setAttribute('aria-current','page')
  const side=$('aside'), rect=active.getBoundingClientRect()
  if(rect.top<$('.top').offsetHeight||rect.bottom>innerHeight)side.scrollTop+=rect.top-innerHeight/2
  document.title=p.title+' · GLT Campus Leads Guide'
  $('header').innerHTML='<button class="menu menuToggle" aria-controls="sidebar" aria-expanded="false" aria-label="Open navigation">'+icon('menu')+'</button><a href="#welcome">Campus Leads Guide</a>'+icon('right')+'<strong>'+p.title+'</strong><button class="find push" aria-label="Search this handbook">'+icon('search')+'</button><button data-path="'+p.id+(anchor?'/'+anchor:'')+'" aria-label="Copy link">'+icon('link')+'<span>Copy link</span></button>'
  if(current!==p.id) {
    article.className=index?'page':''
    article.innerHTML=(index?topic(p):welcome())+'<div class="bottom">'+(index?'<a href="#'+pages[index-1].id+'">← '+pages[index-1].title+'</a>':'')+'<a class="push" href="#'+pages[(index+1)%pages.length].id+'">'+pages[(index+1)%pages.length].title+' →</a></div>'
    if(!index)draw($('canvas'))
    checklist()
    if($('#duration')){
      $('#duration').onchange=$('#format').onchange=filterActivities
      $('#resetFilters').onclick=()=>{$('#duration').value='60';$('#format').value='all';filterActivities()}
      filterActivities()
    }
    current=p.id
  }
  const dest=anchor?$('[data-topic="'+anchor+'"]'):null
  if(dest?.hidden)$('#resetFilters').click()
  if(dest){dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'})}
  else {window.scrollTo(0,0);if(location.hash)article.focus({preventScroll:true})}
}
onhashchange=render
render()

