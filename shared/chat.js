
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={minus:'M5 12H19',up:'M12 20V4M5 11L12 4L19 11',chev:'M8 10L12 14L16 10',list:'M13 7H21M13 17H21M9 7A3 3 0 1 1 3 7A3 3 0 1 1 9 7M9 17A3 3 0 1 1 3 17A3 3 0 1 1 9 17',x:'M6 6L18 18M6 18L18 6',plus:'M3 12H21M12 3V21',down:'M12 3V20M4 12L12 20L20 12',mic:'M8 11V6A4 4 0 0 1 16 6V11A4 4 0 0 1 8 11M4 11A8 8 0 0 0 20 11M12 19V22',voice:'M3 10V14M8 4V20M13 7V17M18 5V19M22 11V13',quote:'M10 6H4V12H10Q10 17 5 19M21 6H15V12H21Q21 17 16 19',copy:'M9 9H21V21H9ZM6 15H3V3H15V6',redo:'M20 9A8 8 0 1 0 20 15M20 4V9H15',check:'M4 12L10 18L21 6'}
const nativeIcon=(name,size)=>`<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><use href="#codex-icon-${name}-light-${size}" fill="currentColor"/></svg>`
const icon=k=>k==='sideBubble'?nativeIcon('chat-bubble-plus',20):k==='grow'?nativeIcon('arrow-up-right-arrow-down-left-sm',20):k==='pop'?nativeIcon('pop-out-window',16):k==='titleChevron'?nativeIcon('chevron-down-md',12):k==='share'?nativeIcon('arrow-up-open-base',20):k==='search'?nativeIcon('magnifying-glass-lg',20):k==='panel'?nativeIcon('sidebar',20):k==='chat'?nativeIcon('chat-bubble',16):k==='folder'?nativeIcon('folder',16):k==='book'?nativeIcon('bookmark',16):k==='bookLarge'?nativeIcon('bookmark',20):k==='trash'?nativeIcon('trash',16):'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
all('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
all('.actions').forEach(e=>e.innerHTML=['copy','redo','share'].map(icon).join(''))
for(let [label,rows] of Object.entries({Pinned:['Lisbon weekend','A guide to film cameras','Sunday recipes'],Projects:['Travel journal','Kitchen garden','Book club'],Recents:['How tides work','A short story outline','Making fresh pasta','Indoor plants for shade','Jazz for a rainy day','Weekend cycling routes','A history of postcards','Ceramics for beginners']})){
const group=document.createElement('details')
group.open=true
group.innerHTML='<summary>'+label+icon('chev')+'</summary>'
for(const name of rows){
 const leading=label==='Recents'?'':icon(label==='Projects'?'folder':'chat')
 group.insertAdjacentHTML('beforeend','<div class="row '+(name==='Lisbon weekend'?'current':'')+'">'+leading+name+'</div>')
}
$('#links').append(group)
}
const filter=$('#filter')
function filterChats(){
 const query=filter.value.trim().toLowerCase()
 $('#shortcuts').hidden=!!query
 for(const group of all('#links details')){
   for(const row of group.querySelectorAll('.row'))row.hidden=!row.textContent.toLowerCase().includes(query)
   group.hidden=!group.querySelector('.row:not([hidden])')
   if(query)group.open=true
 }
 $('#noResults').hidden=!!$('#links details:not([hidden])')
}
filter.oninput=filterChats
$('#search').onclick=()=>{
 filter.hidden=!filter.hidden
 $('#search').setAttribute('aria-expanded',!filter.hidden)
 if(filter.hidden){filter.value='';filterChats()}else filter.focus()
}
filter.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();$('#search').click();$('#search').focus()}}
const nav=$('nav'),peek=$('#peek'),scrollbox=$('#scroll'),article=$('article'),menu=$('#menu'),toast=$('#toast'),list=$('#list'),mobile=()=>innerWidth<=790
function sidebar(open){nav.hidden=!open;$('#expand').hidden=open}
sidebar(innerWidth>1110)
const handle=$('#resizeNav'),defaultWidth=260
function setNavWidth(value){
 const width=Math.round(Math.max(220,Math.min(value,420)))
 nav.style.setProperty('--sidebar-width',width+'px')
 handle.setAttribute('aria-valuenow',width)
 bottom()
}
let dragOrigin
handle.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return
 dismiss()
 dragOrigin=e.clientX-nav.offsetWidth
 handle.setPointerCapture(e.pointerId)
 handle.classList.add('dragging')
}
handle.onpointermove=e=>{
 if(handle.hasPointerCapture(e.pointerId))setNavWidth(e.clientX-dragOrigin)
}
handle.onlostpointercapture=()=>handle.classList.remove('dragging')
handle.ondblclick=()=>setNavWidth(defaultWidth)
handle.onkeydown=e=>{
 const step=e.shiftKey?20:4
 const next={ArrowLeft:nav.offsetWidth-step,ArrowRight:nav.offsetWidth+step,Home:220,End:420,Enter:defaultWidth}[e.key]
 if(next!==undefined){e.preventDefault();setNavWidth(next)}
}
$('#expand').onclick=()=>sidebar(true);$('#collapse').onclick=()=>sidebar(false)
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const ink='#182e40',cream='#ffe6b8',rust='#bf4b31',gold='#ffbf38'
function house(x,y,c){return `<g transform="translate(${x} ${y})">${box(0,0,98,300,c)}<path fill="${rust}" d="M-6 2L17 -19H79L102 2Z"/>${box(66,-32,10,19,cream)}${repeat(9,i=>box(9+i%3*30,14+Math.floor(i/3)*49,16,30,ink)+box(7+i%3*30,44+Math.floor(i/3)*49,20,4,cream))}</g>`}
const buildings=repeat(7,i=>house(95*i-30,[48,96,158,125,86,52,29][i],[cream,'#ea9674','#ffc353'][i%3]))
const tram=`${buildings}<path d="M0 291L300 191L600 276V400H0" fill="#806453"/><path d="M0 0L291 101L600 2M48 400L280 209M453 400L320 209" stroke="${ink}" stroke-width="6" fill="none"/><g transform="translate(164 87)">${box(9,10,218,269,ink,32)}${box(0,24,236,216,gold,22)}${box(0,25,236,120,cream,19)}${repeat(3,i=>box(10+75*i,49,66,86,ink,8))}${box(3,216,230,26,ink,9)}${box(79,8,75,34,ink,6)}<circle cx="117" cy="181" r="23" fill="${cream}" stroke="${ink}" stroke-width="7"/></g>`
const bridge=`<circle cx="405" cy="132" r="81" fill="#fff1b7"/><path d="M0 220Q120 122 226 209T600 153V400H0" fill="#70516a"/>${box(0,240,600,160,'#377585')}${repeat(25,i=>box(i*119%590,251+i*53%149,24+i*7%64,4,i%3?'#6eaaa7':'#ffd496'))}<path stroke="#8a3329" stroke-width="7" fill="none" d="M-5 157L610 215M-10 130Q65 99 130 9Q313 258 500 110L610 172M130 8V305M500 105V266"/><path fill="${cream}" d="M310 297L357 203V297ZM300 304H400L385 319H318Z"/>`
const tiles=repeat(24,i=>`<g transform="translate(${i%6*100} ${Math.floor(i/6)*100})">${box(1,1,98,98,'#fff2ce')}<path d="M0 0Q50 10 50 50Q10 50 0 0M100 0Q90 50 50 50Q50 10 100 0M100 100Q50 90 50 50Q90 50 100 100M0 100Q10 50 50 50Q50 90 0 100" fill="#22549b"/><circle cx="50" cy="50" r="13" fill="#eba731"/></g>`)
const roofs=`<circle cx="396" cy="99" r="66" fill="#ffdf94"/><path d="M0 206Q98 72 300 162T600 97V400H0" fill="#777286"/>${box(0,188,600,212,'#468998')}${repeat(7,i=>house(i*96-25,[154,183,214,238,286,215,178][i],[cream,'#e79270','#f3ae53'][i%3]))}${repeat(6,i=>house(i*96,[260,305,340,327,290,253][i],['#719798','#c27151'][i%2]))}`
const pics=[tram,roofs,bridge,tiles].map((scene,i)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><filter id="g"><feTurbulence baseFrequency=".49" numOctaves="3" stitchTiles="stitch"/></filter>${box(0,0,600,400,['#66afbb','#ffac80','#ff976b',ink][i])}${scene}<rect width="600" height="400" filter="url(#g)" opacity=".21"/></svg>`))
const viewer=$('dialog')
all('.gallery').forEach((g,k)=>[ [0,1,2],[1,2,3],[0,3] ][k].forEach(i=>{const btn=document.createElement('button'),img=new Image();img.src=pics[i];img.alt=['Yellow tram in Alfama','Rooftops at sunset','Sailboat on the Tagus','Painted ceramic tiles'][i];btn.append(img);btn.onclick=()=>{viewer.querySelector('img').src=img.src;viewer.querySelector('img').alt=img.alt;viewer.showModal()};g.append(btn)}))
viewer.onclick=()=>viewer.close()
$('.palette').innerHTML=['#2658a2','#75b4ac','#ffc451','#c96547','#253245'].map(c=>'<div><div style="background:'+c+'"></div>'+c.toUpperCase()+'</div>').join('')
$('.checks').innerHTML=['Two light tops and a change of trousers','Socks, underwear and sleepwear','Light rain jacket','Small wash bag and sunscreen','Phone, charger and power bank','Pocket sketchbook and five pencils','Sharpener with a lid','Water bottle and a folded tote','Travel documents and wallet'].map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')
const nodes=[],full=article.textContent,walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT)
let total=0
while(walker.nextNode()){const n=walker.currentNode;nodes.push({n,start:total,end:total+=n.length})}
function rangeOf({a,b}){const r=new Range(),x=nodes.find(t=>t.end>a),y=nodes.find(t=>t.end>=b);r.setStart(x.n,a-x.start);r.setEnd(y.n,b-y.start);return r}
function offset(n,i){const r=new Range();r.selectNodeContents(article);r.setEnd(n,i);return r.toString().length}
function excerpt({a,b}){return full.slice(a,b).trim().replace(/\s+/g,' ')}
const headings=all('h3').map(h=>({a:offset(h,0),b:offset(h,h.childNodes.length)}))
function section(m){const q=rangeOf(m).startContainer.parentElement.closest('.question');return q?headings.find(h=>h.a>m.a):headings.filter(h=>h.a<=m.a).pop()}
function locate(s){let a=full.indexOf(s);return {a,b:a+s.length}}
const demo=document.body.dataset.demo
const features={
  bookmarks: demo==='all'||demo==='bookmarks',
  sideChat: demo==='all'||demo==='side-chat'
}
const key='lisbon-bookmarks-demo-v1'
let marks=['Take the long way down to the waterfront and watch the ferries cross the Tagus.','Walk along the river to MAAT. Even if you skip the galleries, it’s worth walking up to the roof for the view.','The blue and white panorama of Lisbon is a wonderful way to see how the waterfront looked centuries ago.','When you finish a sketch, write down one sound you could hear while you were drawing it.','Queria um café e dois pastéis de nata, por favor.','Frame the street again and wait for something to change.'].map(locate),fresh=true
try{const old=localStorage.getItem(key);if(old){marks=JSON.parse(old);fresh=false}}catch{}
let mode='book',pending,timer,flash
function persist(){try{localStorage.setItem(key,JSON.stringify(marks))}catch{}render()}
function notice(msg,action,fn){clearTimeout(timer);toast.innerHTML=icon('check')+msg;const b=document.createElement('button');b.textContent=action;b.onclick=()=>{toast.hidden=true;fn()};toast.append(b);toast.hidden=false;timer=setTimeout(()=>toast.hidden=true,4200)}
function dismiss(){menu.hidden=true;getSelection().removeAllRanges()}
function panel(next,animate=true){
  if(next==='book'&&!features.bookmarks)return
  dismiss()
  const trigger=$(mode==='book'?'#toggle':'#outline')
  if(!next&&peek.contains(document.activeElement))trigger.focus({preventScroll:true})
  peek.classList.toggle('motion',animate)
  if(next&&innerWidth<=1110)sidebar(false)
  if(next&&next!==mode)list.scrollTop=0
  mode=next||mode
  peek.inert=!next
  if(next)render()
  else for(const btn of [$('#toggle'),$('#outline')])btn.setAttribute('aria-expanded','false')
  requestAnimationFrame(bottom)
}
peek.addEventListener('transitionend',bottom)
function jump(m){
 dismiss()
 if(mobile())panel(null)
 const r=rangeOf(m),rect=r.getBoundingClientRect(),bar=$('main header').offsetHeight
 let target=bar+(scrollbox.clientHeight-bar)*.32
 if(state==='float'){
   const box=side.getBoundingClientRect()
   if(rect.right>box.left&&rect.left<box.right&&target+rect.height>box.top&&target<box.bottom){
     const above=box.top-bar,below=$('#composer').getBoundingClientRect().top-box.bottom
     target=above>=below?Math.max(bar+28,box.top-rect.height-28):box.bottom+16
     // Allow the last passage to scroll above the floating window.
     const extra=target<box.top?scrollbox.clientHeight-target-(article.getBoundingClientRect().bottom-rect.top):0
     if(extra>0)article.style.paddingBottom=(parseFloat(getComputedStyle(article).paddingBottom)+extra)+'px'
   }
 }
 scrollbox.scrollTo({top:scrollbox.scrollTop+rect.top-scrollbox.getBoundingClientRect().top-target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});clearTimeout(flash)
if(CSS.highlights){CSS.highlights.set('target',new Highlight(r));flash=setTimeout(()=>CSS.highlights.delete('target'),2800)}else getSelection().addRange(r)}
function render(){
const bookmarks=mode==='book'
$('#toggle').setAttribute('aria-expanded',!peek.inert&&bookmarks);$('#outline').setAttribute('aria-expanded',!peek.inert&&!bookmarks)
$('#title').textContent=bookmarks?'Bookmarks':'Conversation outline';$('#count').textContent=bookmarks?marks.length:''
list.replaceChildren()
if(bookmarks&&!marks.length)list.innerHTML='<div class="empty">'+icon('bookLarge')+'<b>No bookmarks yet</b><p>Select text in this chat and choose Bookmark to save it here.</p></div>'
for(const m of bookmarks?marks:headings){
const row=document.createElement('div');row.className='item';const btn=document.createElement('button');btn.className='jump'
if(bookmarks){let s=document.createElement('span');s.innerHTML=icon('book');s.append(section(m)?excerpt(section(m)):'Opening message');btn.append(s)}
let text=document.createElement('div');text.textContent=excerpt(m);btn.append(text);btn.onclick=()=>jump(m);row.append(btn)
if(bookmarks){let del=document.createElement('button');del.className='remove';del.innerHTML=icon('trash');del.title='Remove bookmark';del.setAttribute('aria-label','Remove bookmark');del.onclick=()=>{const i=marks.indexOf(m);marks.splice(i,1);persist();notice('Bookmark removed','Undo',()=>{marks.splice(i,0,m);persist()})};row.append(del)}
list.append(row)}}
$('#toggle').onclick=e=>panel(!peek.inert&&mode==='book'?null:'book',e.detail>0)
$('#outline').onclick=e=>panel(!peek.inert&&mode==='outline'?null:'outline',e.detail>0)
$('#close').onclick=e=>panel(null,e.detail>0)
function show(){
menu.classList.remove('transfer');$('#transfer').hidden=true
const s=getSelection();menu.hidden=true
if(!s.rangeCount||s.isCollapsed||!article.contains(s.anchorNode)||!article.contains(s.focusNode)||!s.toString().trim())return
const r=s.getRangeAt(0),rect=[...r.getClientRects()].find(t=>t.width&&t.bottom>60&&t.top<innerHeight-79)
if(!rect)return
let a=offset(r.startContainer,r.startOffset),b=offset(r.endContainer,r.endOffset)
while(a<b&&/\s/.test(full[a]))a++;while(b>a&&/\s/.test(full[b-1]))b--
pending={a,b};const saved=marks.some(m=>m.a===a&&m.b===b)
$('#save').innerHTML=icon(saved?'check':'book')+(saved?'Saved':'Bookmark')
menu.hidden=false;const mid=rect.left+rect.width/2,left=Math.min(innerWidth-menu.offsetWidth-8,Math.max(8,mid-menu.offsetWidth/2)),below=rect.top<120
menu.classList.toggle('below',below);menu.style.left=left+'px';menu.style.top=(below?rect.bottom+10:rect.top-menu.offsetHeight-10)+'px';menu.style.setProperty('--tip',Math.min(menu.offsetWidth-18,Math.max(14,mid-left-4))+'px')}
document.addEventListener('selectionchange',show)
menu.onmousedown=e=>e.preventDefault()
$('#save').onclick=()=>{const m=pending;dismiss();if(marks.some(t=>m.a===t.a&&m.b===t.b)){panel('book');return}
marks.unshift(m);persist();list.scrollTop=0;notice('Bookmark added','View',()=>{panel('book');list.scrollTop=0})}
$('#ask').onclick=()=>{$('#quote span').textContent=excerpt(pending);dismiss();$('#quote').hidden=false;$('#mainDraft').focus()}
$('#quote button').onclick=()=>$('#quote').hidden=true
function bottom(){$('#down').hidden=scrollbox.scrollTop+scrollbox.clientHeight>=scrollbox.scrollHeight-30}
$('#down').onclick=()=>scrollbox.scrollTo({top:scrollbox.scrollHeight,behavior:'smooth'})
scrollbox.onscroll=()=>{bottom();menu.hidden=true}
document.onkeydown=e=>{if(!viewer.open&&e.key==='Escape'){if(!menu.hidden)dismiss();else if(!peek.inert)panel(null,false);else if(innerWidth<=1110)sidebar(false)}}
document.addEventListener('pointerdown',e=>{if(innerWidth<=1110&&!nav.hidden&&!nav.contains(e.target))sidebar(false);if(mobile()&&!peek.inert&&!peek.contains(e.target)&&!$('#toggle').contains(e.target))panel(null)})
window.onresize=()=>{peek.classList.remove('motion');sidebar(innerWidth>1110);if(mobile())panel(null,false);bottom();show()}
const host=$('main'),side=$('#side'),input=$('#prompt'),messages=$('#messages'),stream=$('#sideScroll')
let state='closed',source=null,topic='',replyTimer=null,turn=0
const originalTitle=$('#mainTab'),tab=$('#sideTab')
const followAnimation=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
function anchor(){
 const top=scrollbox.getBoundingClientRect().top+78
 const el=all('article p,article li,article h3,.question,.gallery,article blockquote,article .table').find(n=>article.contains(n)&&n.getBoundingClientRect().bottom>top)
 const y=el?.getBoundingClientRect().top
 return ()=>{if(el)scrollbox.scrollTop+=el.getBoundingClientRect().top-y}
}
function markSource(){
 if(!CSS.highlights)return
 CSS.highlights.delete('source')
 if(source&&state==='float')CSS.highlights.set('source',new Highlight(rangeOf(source)))
}
function switchSide(next,animate=true){
 const prev=state,keep=anchor(),before=side.getBoundingClientRect(),nearEnd=stream.scrollHeight-stream.scrollTop-stream.clientHeight<25
 dismiss()
 if(next==='full'||(next==='float'&&mobile()))panel(null,false)
 host.classList.remove(state)
 state=next;host.classList.add(next)
 tab.hidden=next==='closed'||next==='float'
 $('#popSide').hidden=next!=='full'
 $('#openSide').setAttribute('aria-pressed',next==='full')
 originalTitle.setAttribute('aria-pressed',next!=='full')
 side.hidden=next==='closed'||next==='minimised'
 if(next!=='float'){article.style.paddingBottom='';host.classList.remove('moved');side.style.left='';side.style.top=''}
 keep();markSource();bottom()
 if(!side.hidden){
  sync();if(nearEnd)stream.scrollTop=stream.scrollHeight
  if(animate&&followAnimation()&&prev!==next){
   const rect=side.getBoundingClientRect(),from=before.width?before:tab.getBoundingClientRect()
   const dx=from.width?from.left-rect.left:0,dy=from.width?from.top-rect.top:12
   side.animate([{opacity:.4,transform:'translate('+dx*.12+'px,'+dy*.12+'px) scale(.97)'},{opacity:1,transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.75,.25,1)'})
  }
 }
}
function attach(m){
 source=m
 $('#reference').hidden=!m
 $('#refText').textContent=m?excerpt(m):''
 $('#source').title=m?excerpt(m)+' · Show in main chat':''
 markSource()
}
function launch(m){
 if(!features.sideChat)return
 if(state==='closed'){resetThread();toast.hidden=true}
 attach(m);switchSide('float')
 if(!turn)suggestions()
 revealSelection();input.focus({preventScroll:true})
}
$('#startSide').onclick=()=>launch(pending)
$('#minSide').onclick=()=>switchSide('minimised')
$('#growSide').onclick=$('#openSide').onclick=()=>switchSide('full')
originalTitle.onclick=()=>{if(state==='full')switchSide('minimised')}
$('#popSide').onclick=()=>switchSide('float')
$('#source').onclick=()=>{const m=source;switchSide('minimised');jump(m)}
$('#unquote').onclick=()=>{attach(null);if(!turn)suggestions();input.focus()}
function discard(){
 const prev=state
 switchSide('closed')
 if(turn||input.value.trim())notice('Side chat closed','Undo',()=>switchSide(prev))
 else resetThread()
}
function resetThread(){
 clearTimeout(replyTimer);replyTimer=null;messages.replaceChildren();turn=0;topic='';input.value='';sync();attach(null);$('#welcome').hidden=false
}
$('#dropTab').onclick=$('#endSide').onclick=discard
const grip=$('#grip')
let shift
grip.onpointerdown=e=>{
 if(e.target.closest('button')||mobile()||e.button!==0)return
 const box=side.getBoundingClientRect()
 shift=[e.clientX-box.x,e.clientY-box.y];grip.setPointerCapture(e.pointerId)
}
grip.onpointermove=e=>{
 if(!grip.hasPointerCapture(e.pointerId))return
 const rect=host.getBoundingClientRect()
 side.style.left=Math.max(8,Math.min(e.clientX-rect.x-shift[0],rect.width-side.offsetWidth-8))+'px'
 side.style.top=Math.max(55,Math.min(e.clientY-shift[1],rect.height-side.offsetHeight-8))+'px'
}
new ResizeObserver(()=>{side.style.left='';side.style.top=''}).observe(host)
const samples=[
 [/tasca|grilled fish|lunch/i,'What’s a tasca?','What should I order?','A tasca is a small, casual Portuguese eatery. Think of a neighbourhood lunch spot with a short menu of home-style dishes, often written on a board by the door.','Try asking for the prato do dia, the dish of the day. If it’s grilled fish, a simple side of potatoes and salad makes a lovely lunch.'],
 [/jerónimos|monastery|belém|cloister/i,'Why visit the cloisters?','What should I look for?','The cloisters are a quiet courtyard framed by two levels of carved stone arches. You can follow the shaded walkway and see how the light changes the patterns in the stone.','Look closely at the columns for carvings that resemble twisted ropes. Sketch one small detail, then step back and draw the whole arch.'],
 [/alfama|sunset|viewpoint|tagus|river|santa luzia/i,'Where should I start?','Give me a short walk','Start at Santa Luzia, above the red roofs of Alfama. It gives you a clear view of the river before you wander down the narrow streets.','From the viewpoint, walk downhill towards the cathedral, then continue to the waterfront. Leave a little extra time for the tiled façades along the way.'],
 [/café|galão|nata|queria|pastr|bakery|tart/i,'How do I order?','How do I say it to go?','Try “Queria um café e um pastel de nata, por favor.” That means “I’d like a coffee and a custard tart, please.”','Say “Para levar, por favor” for “To go, please.” For a table in the café, say “Para aqui, por favor.”'],
 [/tile|museum|rain|art|maat/i,'What should I notice?','Give me a rainy day idea','Look for repeated shapes in the tiles. A single corner motif often turns into a complete flower where four tiles meet.','Pick one gallery, then find a nearby café. Try drawing one tile from memory while you wait for your coffee.'],
 [/budget|€|spend|dinner/i,'How is this split?','Where could I save?','The plan puts €130 towards daily expenses and keeps €20 flexible. Saturday has the biggest allowance because of the museum visit.','Pack a picnic for one lunch and keep the savings for a long dinner or a print to take home.'],
 [/sketch|photo|pencil|draw|colour|picture/i,'How do I start?','Give me an exercise','Choose one subject, like a yellow tram. Start with its outline and add only the shadows that make the shape recognisable.','Try three quick studies of the same corner. Use only lines in the first, shadows in the second and two colours in the third.'],
 [/pack|bag|shoes/i,'What can I leave out?','How should I pack?','Wear your walking shoes and leave the spare pair at home. One light layer can work for the flight and cooler evenings.','Keep a little pouch for your pencils and charger, roll soft clothes underneath and leave your rain jacket within reach.'],
 [/./s,'Explain this part','Give me an example','The idea behind this itinerary is to keep one main activity per day and leave the rest flexible. That gives you time to follow something unexpected.','For example, after a morning walk in Alfama, you could linger over lunch instead of rushing to another neighbourhood.']
]
function example(text){return samples.find(row=>row[0].test(text||'Lisbon'))}
function suggestions(){
 const choices=$('#ideas'),row=example(source?excerpt(source):topic)
 choices.replaceChildren();choices.hidden=false
 for(const q of row.slice(1,3)){
  const b=document.createElement('button');b.textContent=q;b.onclick=()=>send(q);choices.append(b)
 }
}
function sync(){
 input.style.height='auto';input.style.height=Math.max(22,Math.min(input.scrollHeight,88))+'px'
 $('#sendSide').disabled=!input.value.trim()||!!replyTimer
}
input.oninput=sync
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#sideForm').requestSubmit()}}
$('#sideForm').onsubmit=e=>{e.preventDefault();send(input.value)}
function addMain(text){
 switchSide('minimised')
 const field=$('#mainDraft')
 field.value+=(field.value?' ':'')+text
 sizeDraft();field.focus({preventScroll:true});field.setSelectionRange(field.value.length,field.value.length)
}
function send(q){
 q=q.trim();if(!q||replyTimer)return
 const selected=source?excerpt(source):''
 const oldTopic=topic
 if(selected)topic=selected
 const row=example(topic||q)
 let response=row[q===row[2]||(/example|recommend|order|how long|suggest|more|exercise|to go/i.test(q)&&q!==row[1])||(turn&&topic===oldTopic&&q!==row[1])?4:3]
 if(/pronoun/i.test(q)&&/tasca/i.test(topic))response='“Tasca” sounds roughly like “TAHSH-kuh” in Lisbon. The first syllable carries the stress.'
 if(!topic)topic=q
 turn++;$('#ideas').hidden=true;$('#welcome').hidden=true
 const bubble=document.createElement('div');bubble.className='question'
 if(selected){const cite=document.createElement('span');cite.className='citation';cite.textContent=selected;bubble.append(cite)}
 bubble.append(q);messages.append(bubble)
 input.value='';attach(null)
 const answer=document.createElement('div');answer.textContent='•••';messages.append(answer)
 stream.scrollTop=stream.scrollHeight
 replyTimer=setTimeout(()=>{
  answer.textContent=response;answer.className='answer'
  const add=document.createElement('button');add.className='add';add.innerHTML=icon('plus')+'Add to main chat'
  add.onclick=()=>addMain(response);messages.append(add)
  replyTimer=null;sync();stream.scrollTop=stream.scrollHeight
 },450)
 sync();input.focus({preventScroll:true})
}
document.addEventListener('selectionchange',()=>{
 const s=getSelection()
 if(!s.rangeCount||s.isCollapsed||!messages.contains(s.anchorNode)||!messages.contains(s.focusNode)||!s.toString().trim())return
 const r=s.getRangeAt(0).getBoundingClientRect(),text=s.toString().trim()
 $('#transfer').hidden=false;menu.classList.add('transfer');menu.hidden=false
 menu.classList.toggle('below',r.top<70)
 menu.style.top=(r.top<70?r.bottom+8:r.top-menu.offsetHeight-8)+'px'
 menu.style.left=Math.max(6,Math.min(innerWidth-menu.offsetWidth-6,r.left+(r.width-menu.offsetWidth)/2))+'px'
 menu.style.setProperty('--tip','50%')
 $('#transfer').onclick=()=>addMain(text)
})
stream.onscroll=()=>{if(menu.classList.contains('transfer'))menu.hidden=true}
document.addEventListener('keydown',e=>{
 if(!peek.inert||e.key!=='Escape'||viewer.open||!menu.hidden||!['float','full'].includes(state))return
 e.stopImmediatePropagation();switchSide('minimised',false)
},true)
function revealSelection(){
 if(!source||state!=='float')return
 const r=rangeOf(source).getBoundingClientRect(),box=side.getBoundingClientRect()
 if(r.right>box.left&&r.bottom>box.top&&r.top<box.bottom&&box.top>115)
   scrollbox.scrollTop+=r.top-Math.round((box.top+54)/2)
}
function sizeDraft(){
 const draft=$('#mainDraft')
 draft.style.height='24px'
 draft.style.height=Math.min(120,draft.scrollHeight)+'px'
 draft.classList.toggle('multiline',draft.scrollHeight>24)
}
$('#mainDraft').oninput=sizeDraft
new ResizeObserver(sizeDraft).observe($('#composer'))
// Each entry point exposes only the actions that belong to that experience.
for(const el of all('#toggle,#save,#bookGap')) el.hidden=!features.bookmarks
for(const el of all('#startSide,#sideGap')) el.hidden=!features.sideChat
panel(demo==='bookmarks'&&!mobile()?'book':null,false)
if(demo==='side-chat'){
 if(innerWidth<1350)sidebar(false)
 attach(locate('tasca'));suggestions();switchSide('float',false)
 revealSelection()
}else if(!mobile()&&(fresh||demo!=='bookmarks')){
 const r=rangeOf(locate('Leave the last hour before sunset completely unplanned.'))
 getSelection().addRange(r.getBoundingClientRect().bottom<innerHeight-130?r:rangeOf(locate('Start at the top of the hill and work your way down to the river.')))
 show()
}
