const main=document.querySelector('main'),I=k=>icons[k],btn=(label,act,cl='')=>`<button class="${cl}" onclick="${act}">${label}</button>`,exit=()=>btn(I('x')+' Exit','home()','compact')
let data={},saved=true
try{data=JSON.parse(localStorage.survey2027||'{}')}catch{saved=false}
let sub=data.sub||0,unitPick=0,level=1,mode=0,queue,current,choices,lane,stage,scene,first,cleared,results,total,typed='',reduced=data.reduced??matchMedia('(prefers-reduced-motion:reduce)').matches
const stats=data.stats??={},modes=['City run','Learn','Written'],levels=['Guided','Standard','Challenge'],colors=['#67dfea','#ffcc42','#ff8765'],escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function save(){try{localStorage.survey2027=JSON.stringify({sub,reduced,stats})}catch{saved=false}}
function show(html,kind=''){scene?.stop();stage='';document.body.className=kind;main.innerHTML=html;scrollTo(0,0)}
function panel(tag,title,html,close=exit()){show(`<section class=panel><div class=between><small>${tag}</small>${close}</div><h2>${title}</h2>${html}</section>`)}
function tabs(fn){return '<div class=subjects>'+subjects.map((name,i)=>`<button style="--tone:${['#78e2ef','#91e5ac','#ffac76','#d5b2ff'][i]}" aria-pressed="${sub===i}" class="${sub===i?'sel':''}" onclick="sub=${i};unitPick=0;save();${fn}()">${I(['flask-conical','dna','briefcase-business','users'][i])}${name}</button>`).join('')+'</div>'}
function home(){
show(`<header><div class=brand>${I('train-front')}IGCSE REVISION</div><div class=row>${btn(I('chart-no-axes-column-increasing')+'Progress','progressPage()')}${btn(I('settings-2')+'<span hidden>Settings</span>','settings()').replace('<button','<button aria-label="Settings"')}</div></header><section class=home><h1>Survey<span>City<i></i></span></h1><div class=tag>Choose your subject</div>${tabs('home')}<div class=row>${btn('Start run '+I('chevrons-right'),'setup()','cta')}${btn(I('map')+' Fieldwork','fieldwork()')}</div>${saved?'':'<p>Storage unavailable. Progress lasts this session.</p>'}</section>`)}
function fieldwork(){panel('Sociology · 0495','Survey district',`<p>Investigate sampling bias. Compare a station survey with a sample drawn from three districts, then explain which result better represents the city.</p><a href="city-map.html">Open city map ${I('map')}</a><a href="classic.html">Play original quota runs ${I('route')}</a><p class=note>These original simulations use fictional populations. Their results are separate from revision mastery.</p>`)}
function settings(){panel('Preferences','Settings',`<label class=mark><input type=checkbox ${reduced?'checked':''} onchange="reduced=this.checked;save()">Reduced motion · still background</label><p>Tap an answer to ride through its gate. Use ← and → to steer, then Enter to confirm. A, B and C choose directly.</p><p class=note>Progress saves in this browser. Written marks are self-assessed. Practice questions are original and independent of Cambridge.</p>${btn('Done','home()','cta')}`)}
const pool=()=>bank.filter(x=>x.subject===sub),topics=()=>[...new Set(pool().map(x=>x.topic))],stat=x=>stats[x.id]||{},due=x=>stat(x).due<=Date.now(),weak=x=>stat(x).n&&!stat(x).step,master=x=>stat(x).step>=3&&!due(x)
function setup(){
let rows=(arr,n,field)=>'<div class=row>'+arr.map((x,i)=>btn(x,field+'='+i+';setup()',i===n?'sel':'')).join('')+'</div>'
panel('Cambridge IGCSE · 2027 · '+codes[sub],subjects[sub],`<label>Topic<select onchange="unitPick=+this.value"><option value=0>Adaptive mix · weak topics first</option>${topics().map((t,i)=>`<option value=${i+1} ${unitPick===i+1?'selected':''}>${i+1}. ${t}</option>`).join('')}</select></label><div class=stack>Mode${rows(modes,mode,'mode')}</div><div class=stack>Difficulty${rows(levels,level,'level')}</div><p>${['Choose an answer lane to clear each gate.','Study a short lesson, then apply it at the gate.','Write a response and compare it with two marking points.'][mode]} ${mode===2?['See a model before writing.','Explain your answer independently.','Also rule out a competing answer.'][level]:['One incorrect option removed.','Three choices, no timer.','Recall before seeing the lanes.'][level]}</p>${btn('Begin route '+I('arrow-right'),'begin()','cta')}`)}
function progressPage(){
const p=pool(),seen=p.filter(x=>stat(x).n),done=new Set(seen.map(x=>x.unit)).size
panel('Revision record · 2027','Progress',`${tabs('progressPage')}<div class=stack><div class=between>Topics attempted <strong>${done} / ${topics().length}</strong></div><progress max=${topics().length} value=${done}></progress><p>${seen.length} / ${p.length} questions attempted · ${p.filter(master).length} retained · ${p.filter(due).length} due</p></div><p class=note>Retained means correct across three scheduled checks. Reviews follow after 1, 3, 7, 14 and 30 days. These are sampled concepts, not a complete objective checklist.</p>${p.some(due)?btn('Review due questions','unitPick=0;mode=0;level=1;begin(true)','cta'):''}<div class=stack>${topics().map((t,i)=>{let list=p.filter(x=>x.unit===i+1),n=list.filter(x=>stat(x).n).length;return btn((i+1)+'. '+t+'<em>'+(list.some(weak)?'Revisit':list.some(due)?'Due':list.every(master)?'Retained':n+' / '+list.length)+'</em>','unitPick='+(i+1)+';setup()','line')}).join('')}</div><a href="https://www.cambridgeinternational.org/Images/${pdfs[sub]}-syllabus.pdf" target=_blank>Official syllabus · ${codes[sub]} ↗</a>`)}
const mix=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function begin(review=false){
let weight=x=>weak(x)?0:due(x)?1:!stat(x).n?2:3+stat(x).step
queue=mix(pool().filter(x=>(!unitPick||x.unit===unitPick)&&(!review||due(x)))).sort((a,b)=>weight(a)-weight(b)).slice(0,mode===2?3:6)
first=new Set();total=queue.length;cleared=0;results=[];next()}
function next(){
 if(!queue.length)return summary()
 current=queue.shift();typed='';lane=1
 let x=current
 choices=mix([x.a,x.b,x.c])
 if(level===0&&mode!==2)choices[choices.indexOf(mix([x.b,x.c])[0])]=null
 if(mode===1&&!first.has(x.id)||mode===2&&level===0&&!first.has(x.id))panel(x.topic,'Briefing',`<h3>${x.q}</h3><p class=good>${x.a}</p><p class=lesson>${x.why}</p>${btn('Ready to practise','promptGate()','cta')}`)
 else promptGate()}
function promptGate(){
 if(mode===2||level===2){
 panel(current.topic,mode===2?'Explain · 2 marks':'Recall first',`<h3>${current.q}</h3><p>${mode===2?'Give your answer and justify it using the context.'+(level===2?' Explain why “'+current.b+'” does not fit.':''):'Think of your answer before revealing the lanes. Only the lane choice is scored.'}</p><textarea rows=4 aria-label="Your response" placeholder="Your answer…"></textarea>${btn(mode===2?'Compare answer':'Reveal lanes','readText()','cta')}${btn('I need help','record(false,0)')}`)
 }else gate()}
function readText(){const el=main.querySelector('textarea');typed=el.value.trim();if(!typed){el.focus();el.placeholder='Write a response or choose I need help';return}mode===2?rubric():gate()}
function rubric(){
panel(current.topic,'Self-mark',`<h3>${current.q}</h3><p class=lesson>${escapeText(typed)}</p><small>Tick only what you included</small><label class=mark><input type=checkbox>1 · Correct answer or equivalent — ${current.a}</label><label class=mark><input type=checkbox>1 · Valid reasoning${level===2?' and rejection of the alternative':''} — ${current.why}</label>${btn('Save marks','markWritten()','cta')}`)}
function markWritten(){let n=main.querySelectorAll('input:checked').length;record(n===2,n)}
function gate(){
show(`<header class=hud>${exit()}<span>${subjects[sub]} · ${cleared}/${total} cleared</span>${btn(I('book-open')+' Help','record(false,0)','compact')}</header><div class=question><small>${first.has(current.id)?'Retry · ':''}${current.topic}</small><h3>${current.q}</h3></div><div class=bottom><div class=hint>${typed?'Your recall · '+escapeText(typed.slice(0,65)):'Tap a lane or use ← → and Enter'}</div><div class=choices>${choices.map((a,i)=>a?`<button style="--tone:${colors[i]}" onclick="choose(${i})" onpointerenter="steer(${i})"><b>${'ABC'[i]}</b>${a}</button>`:'<div></div>').join('')}</div></div>`,'run')
stage='gate'
if(!reduced){try{scene??=buildScene();scene.start()}catch(e){console.warn(e);reduced=true}}
if(reduced)document.body.classList.add('flat')
steer(choices[lane]?lane:0)}
function steer(i){if(stage!=='gate'||!choices[i])return;lane=i;scene?.move(i);main.querySelectorAll('.choices>*').forEach((el,j)=>el.classList.toggle('sel',i===j))}
function choose(i){if(stage!=='gate'||!choices[i])return;steer(i);stage='moving'
main.querySelectorAll('button').forEach(b=>b.disabled=true)
let ok=choices[i]===current.a
let cb=()=>record(ok,+ok,choices[i]);if(reduced)cb();else scene.dash(cb)}
function record(ok,marks,answer){
let x=current,retry=first.has(x.id),d=stat(x),now=Date.now()
if(!retry){
 results.push({x,marks});first.add(x.id)
 d.n=(d.n||0)+1
 if(!ok){d.step=0;d.due=now}
 else if(!d.step||due(x)){d.step=level===0||mode===1?1:Math.min(5,(d.step||0)+1);d.due=now+[0,1,3,7,14,30][d.step]*86400000}
 stats[x.id]=d;save()}
if(ok)cleared++;else queue.splice(2,0,x)
panel(x.topic,ok?(retry?'Corrected':'Gate cleared'):'Try this again',`<h3>${x.q}</h3>${!ok&&answer?'<p class=out>Your choice · '+answer+'</p>':''}<h3 class=good>${x.a}</h3><p class=lesson>${x.why}</p><p class=note>${mode===2?marks+' / 2 self-marked · ':''}${!ok?'This question returns on your route.':retry?'Corrected in practice. Still due for review.':'Next review in '+Math.ceil((d.due-now)/86400000)+' days.'}</p>${btn((queue.length?'Continue':'View results')+I('arrow-right'),'next()','cta')}`)
stage='feedback'}
function summary(){let missed=results.filter(t=>t.marks<(mode===2?2:1))
panel(subjects[sub]+' · '+modes[mode],'Route complete',`<h3>${results.reduce((a,b)=>a+b.marks,0)} / ${total*(mode===2?2:1)} first-attempt ${mode===2?'marks · self-assessed':'correct'}</h3><p>${missed.length?'Corrected on retry · '+[...new Set(missed.map(t=>t.x.topic))].join(', '):'All gates cleared on your first attempt.'}</p>${btn('View progress','progressPage()','cta')}${btn('Another route','setup()')}`)}
document.addEventListener('keydown',e=>{
if(e.repeat||e.target.tagName==='TEXTAREA'||e.target.tagName==='SELECT')return
if(stage==='feedback'&&e.key==='Enter'&&e.target===document.body){e.preventDefault();next();return}
if(stage!=='gate')return
let k=e.key.toLowerCase()
if(['arrowleft','arrowright'].includes(k)){e.preventDefault();let i=lane;do{i=(i+(k==='arrowleft'?2:1))%3}while(!choices[i]);steer(i)}
if(['a','b','c'].includes(k))choose('abc'.indexOf(k))
if(k==='enter'&&e.target===document.body){e.preventDefault();choose(lane)}})
home()
