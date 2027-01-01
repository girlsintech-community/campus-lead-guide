const $=x=>document.querySelector(x),paths={
home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',check:'M13 4H4V21H21V12M9 11L13 15 22 4',map:'M2 6L9 3 15 6 22 3V18L15 21 9 18 2 21ZM9 3V18M15 6V21',compass:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M16 8L13 13 8 16 11 11Z',users:'M12 8A4 4 0 1 1 4 8A4 4 0 1 1 12 8M1 21Q1 15 8 15T15 21M16 4Q23 8 16 12M18 15Q23 16 23 21',bolt:'M14 2L3 14H11L10 22 21 10H13Z',calendar:'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7',award:'M19 9A7 7 0 1 1 5 9A7 7 0 1 1 19 9M8 15L7 22 12 19 17 22 16 15',file:'M5 2H14L20 8V22H5ZM14 2V8H20M9 12H16M9 16H16',shield:'M12 2L21 6Q21 18 12 22Q3 18 3 6ZM8 12L11 15 16 9',clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',arrow:'M5 12H19M13 6L19 12 13 18',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',link:'M10 13Q13 17 17 13L21 9Q25 1 16 3L13 6M14 11Q11 7 7 11L3 15Q-1 23 8 21L11 18',menu:'M3 6H21M3 12H21M3 18H21',right:'M9 6L15 12 9 18'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden=true><path d="'+paths[k]+'"/></svg>', groups={0:'Getting started',3:'Lead journey',6:'Taking action',9:'Resources'}, link=([id,t,k])=>'<a href="#'+id+'">'+icon(k)+t+'</a>'
$('.search').innerHTML=icon('search')+'Search guide<kbd>/</kbd>'
const dialog=$('dialog'),q=$('dialog input')
function searchGuide(){dialog.showModal();q.value='';q.oninput();q.focus()}
q.oninput=()=>{$('section').innerHTML=pages.filter(x=>x.join(' ').toLowerCase().includes(q.value.toLowerCase().trim())).map(link).join('')||'<p>No matching topics. Try “exams”.</p>'}
dialog.onclick=e=>{if(e.target.closest('a'))dialog.close()}
document.onkeydown=e=>{if(e.key==='Escape')document.body.classList.remove('open');if(e.key==='/'&&!dialog.open){e.preventDefault();searchGuide()}if(dialog.open&&e.key==='Enter')$('section a')?.click()}
async function copy(b,t){let old=b.innerHTML;try{await navigator.clipboard.writeText(t);b.innerText='Copied!';setTimeout(()=>b.innerHTML=old,1400)}catch{prompt('Copy this text',t)}}
function render(){
let i=Math.max(0,pages.findIndex(x=>x[0]===location.hash.slice(1))),[id,title,k,sub,body]=pages[i]
document.title=title+' · GLT Campus Leads Guide'
document.body.classList.remove('open')
$('nav').innerHTML=pages.map((p,j)=>(groups[j]?'<small>'+groups[j]+'</small>':'')+link(p)).join('')
$('nav a[href="#'+id+'"]').className='active'
$('nav').onclick=()=>document.body.classList.remove('open')
$('header').innerHTML='<button class=menu aria-label="Open navigation" onclick="document.body.classList.add(\'open\')">'+icon('menu')+'</button><span>Campus Leads Guide</span>'+icon('right')+'<strong>'+title+'</strong><button class=push aria-label="Copy link" onclick="copy(this,location.href)">'+icon('link')+'<span>Copy link</span></button>'
let tasks=0
let content=i?'<div class=tag>'+sub+'</div><h1>'+title+'</h1>'+body.split('\n').map(x=>x.startsWith('#')?'<h2>'+x.slice(1)+'</h2>':x.startsWith('!')?'<label class=task><input type=checkbox data-id="glt-v1-'+tasks+++'">'+x.slice(1)+'</label>':x.startsWith('>')?'<blockquote><span>'+x.slice(1)+'</span><button onclick="copy(this,this.previousElementSibling.textContent)">Copy text</button></blockquote>':'<p>'+x+'</p>').join(''):
`<div class=hero><canvas width=380 height=112></canvas><div class=tag><i>✦</i> Girls Leading Tech</div><h1>Campus Leads<br><span>Program Guide</span></h1></div>
<h2>Welcome, Campus Lead! 👋</h2><p class=intro>Over the next six months, you’ll help women on your campus find peers, explore tech and build together. Use this guide to plan your first week, choose how to contribute and learn from other leads.</p>
<div class=grid>${[2,3,4].map((j,a)=>'<a class=card href="#'+pages[j][0]+'"><div class=row><div class=tile>'+icon(pages[j][2])+'</div><div class=push></div>'+icon('arrow')+'</div><b>'+pages[j][1]+'</b><p>'+['Get started with a simple onboarding checklist.','Explore each month’s focus and suggested activities.','Find a role that fits your interests and schedule.'][a]+'</p></a>').join('')}</div>
<div class=rule><h2>About the program</h2><div class=row><img src="LOGO (1).webp" alt=""><b>Founding cohort</b><a class=push href="#program">Program overview →</a></div><p>Students from every course and branch can lead. Plan for 2–4 hours in a typical month, with room to pause during exams.</p><p>Draft v0.1 · January 2027 · <a href="#updates">Guide updates</a></p></div>`
$('article').className=i?'page':''
$('article').innerHTML=content+'<div class=bottom>'+(i?'<a href="#'+pages[i-1][0]+'">← '+pages[i-1][1]+'</a>':'')+'<a class=push href="#'+pages[(i+1)%pages.length][0]+'">'+pages[(i+1)%pages.length][1]+' →</a></div>'
if(!i)draw($('canvas'))
document.querySelectorAll('.task input').forEach(el=>{try{el.checked=localStorage[el.dataset.id]==='true';el.onchange=()=>localStorage[el.dataset.id]=el.checked}catch{}})
window.scrollTo(0,0)}
onhashchange=render;render()
