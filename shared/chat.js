
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={minus:'M5 12H19',up:'M12 20V4M5 11L12 4L19 11',chev:'M8 10L12 14L16 10',list:'M13 7H21M13 17H21M9 7A3 3 0 1 1 3 7A3 3 0 1 1 9 7M9 17A3 3 0 1 1 3 17A3 3 0 1 1 9 17',x:'M6 6L18 18M6 18L18 6',plus:'M3 12H21M12 3V21',down:'M12 3V20M4 12L12 20L20 12',mic:'M8 11V6A4 4 0 0 1 16 6V11A4 4 0 0 1 8 11M4 11A8 8 0 0 0 20 11M12 19V22',voice:'M3 10V14M8 4V20M13 7V17M18 5V19M22 11V13',quote:'M10 6H4V12H10Q10 17 5 19M21 6H15V12H21Q21 17 16 19',copy:'M9 9H21V21H9ZM6 15H3V3H15V6',redo:'M20 9A8 8 0 1 0 20 15M20 4V9H15',check:'M4 12L10 18L21 6'}
const nativeIcon=(name,size,weight='light')=>`<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><use href="#codex-icon-${name}-${weight}-${size}" fill="currentColor"/></svg>`
const icon=k=>k==='sideChevron'?nativeIcon('chevron-down-lg',20):
 k==='composerPlus'?nativeIcon('plus-lg',20,'regular'):
 k==='waveform'?nativeIcon('voice',20,'regular'):
 k==='dictate'?nativeIcon('microphone',20):
 k==='sideBubble'?nativeIcon('chat-bubble-plus',20):k==='grow'?nativeIcon('arrow-up-right-arrow-down-left-sm',20):k==='pop'?nativeIcon('pop-out-window',16):k==='titleChevron'?nativeIcon('chevron-down-md',12):k==='share'?nativeIcon('arrow-up-open-base',20):k==='search'?nativeIcon('magnifying-glass-lg',20):k==='panel'?nativeIcon('sidebar',20):k==='chat'?nativeIcon('chat-bubble',16):k==='folder'?nativeIcon('folder',16):k==='book'?nativeIcon('bookmark',16):k==='bookLarge'?nativeIcon('bookmark',20):k==='trash'?nativeIcon('trash',16):'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
all('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
// Action buttons have no text nodes, keeping the bookmarked article offsets stable.
const responseIcons={
 'Copy':nativeIcon('reply-copy',20),
 'Feedback':nativeIcon('thumb-up-thumb-down',20),
 'Read aloud':nativeIcon('reply-audio',20),
 'Share':icon('share'),
 'More actions':nativeIcon('ellipsis-horizontal',16)
}
function responseActions(row=document.createElement('div')){
 row.className='actions'
 row.setAttribute('role','group')
 row.setAttribute('aria-label','Response actions')
 for(const [label,svg] of Object.entries(responseIcons)){
  const button=document.createElement('button')
  button.type='button';button.title=label;button.dataset.action=label
  button.setAttribute('aria-label',label)
  button.innerHTML=svg
  if(label==='Read aloud')button.setAttribute('aria-pressed','false')
  if(label==='Feedback'||label==='More actions')button.setAttribute('aria-haspopup','true')
  row.append(button)
 }
 return row
}
all('.actions').forEach(responseActions)
function responseText(row){
 const blocks=[]
 for(let n=row.previousElementSibling;n&&!n.matches('.question,.actions');n=n.previousElementSibling){
  const text=n.innerText.trim()
  if(text)blocks.unshift(text)
  if(n.classList.contains('answer'))break
 }
 return blocks.join('\n\n')
}
const actionPopup=document.createElement('div')
actionPopup.id='responseOptions'
actionPopup.popover='auto'
document.body.append(actionPopup)
let invoker,reading
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&actionPopup.matches(':popover-open')){
  e.preventDefault();e.stopImmediatePropagation();actionPopup.hidePopover();invoker.focus({preventScroll:true})
 }
},true)
actionPopup.addEventListener('toggle',()=>{
 if(!actionPopup.matches(':popover-open'))invoker?.setAttribute('aria-expanded','false')
})
function responseOptions(button,choices){
 invoker=button
 button.setAttribute('aria-expanded','true')
 actionPopup.replaceChildren()
 for(const [label,svg,run] of choices){
  const option=document.createElement('button')
  option.type='button';option.innerHTML=svg;option.append(label)
  option.onclick=()=>{actionPopup.hidePopover();button.focus({preventScroll:true});run()}
  actionPopup.append(option)
 }
 actionPopup.showPopover()
 const r=button.getBoundingClientRect(),h=actionPopup.offsetHeight
 actionPopup.style.left=Math.max(6,Math.min(innerWidth-actionPopup.offsetWidth-6,r.left))+'px'
 actionPopup.style.top=(r.bottom+h+8<innerHeight?r.bottom+4:r.top-h-4)+'px'
 actionPopup.firstChild.focus({preventScroll:true})
}
document.addEventListener('scroll',()=>{if(actionPopup.matches(':popover-open'))actionPopup.hidePopover()},true)
async function copyResponse(button,text){
 try{
  await navigator.clipboard.writeText(text)
  button.innerHTML=icon('check')
  setTimeout(()=>button.innerHTML=responseIcons.Copy,1400)
 }catch{responseOptions(button,[['Select response',icon('copy'),()=>{
  const row=button.parentElement,range=new Range()
  let start=row.previousElementSibling
  while(start.previousElementSibling&&!start.previousElementSibling.matches('.question,.actions'))start=start.previousElementSibling
  range.setStartBefore(start);range.setEndBefore(row)
  getSelection().removeAllRanges();getSelection().addRange(range)
 }]])}
}
function readResponse(button,text){
 if(reading){
  const old=reading
  speechSynthesis.cancel();old.setAttribute('aria-pressed','false');old.title='Read aloud';reading=null
  if(old===button)return
 }
 const speech=new SpeechSynthesisUtterance(text)
 reading=button;button.title='Stop reading';button.setAttribute('aria-pressed','true')
 speech.onend=speech.onerror=()=>{
  if(reading===button){reading=null;button.title='Read aloud';button.setAttribute('aria-pressed','false')}
 }
 speechSynthesis.speak(speech)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('.actions [data-action]')
 if(!button)return
 const row=button.parentElement,text=responseText(row)
 const copy=()=>copyResponse(row.querySelector('[data-action="Copy"]'),text)
 switch(button.dataset.action){
  case 'Copy':copy();break
  case 'Feedback':
   responseOptions(button,['Good response','Bad response'].map((label,i)=>{
    const svg=nativeIcon(i?'thumb-down':'thumb-up',20)
    return [label,svg,()=>{
     const clear=button.dataset.rating===label
     button.dataset.rating=clear?'':label
     button.innerHTML=clear?responseIcons.Feedback:svg
     button.title=clear?'Feedback':label+' · Change feedback'
    }]
   }));break
  case 'Read aloud':
   if('speechSynthesis' in window)readResponse(button,text)
   else responseOptions(button,[['Copy response',icon('copy'),copy]])
   break
  case 'Share':
   if(navigator.share)navigator.share({text}).catch(err=>{if(err.name!=='AbortError')responseOptions(button,[['Copy response',icon('copy'),copy]])})
   else responseOptions(button,[['Copy response',icon('copy'),copy]])
   break
  case 'More actions':
   responseOptions(button,[['Download as text',nativeIcon('arrow-down-open-base',20),()=>{
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
    link.download='Response.txt';link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
   }]])
 }
})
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
// Reuse one small texture while gallery images resize with the conversation.
function galleryGrain(){
 const tile=document.createElement('canvas')
 tile.width=tile.height=128
 const ctx=tile.getContext('2d'),pixels=ctx.createImageData(128,128)
 let seed=12345
 for(let i=0;i<pixels.data.length;i+=4){
  seed=(1664525*seed+1013904223)>>>0
  pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed>>>24
  pixels.data[i+3]=20
 }
 ctx.putImageData(pixels,0,0)
 return tile.toDataURL()
}
document.body.style.setProperty('--gallery-grain','url('+galleryGrain()+')')
const pics=[tram,roofs,bridge,tiles].map((scene,i)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">${box(0,0,600,400,['#66afbb','#ffac80','#ff976b',ink][i])}${scene}</svg>`))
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
function notice(msg,action,fn){clearTimeout(timer);toast.innerHTML=icon('check')+msg;const b=document.createElement('button');b.textContent=action;b.onclick=()=>{toast.hidden=true;fn()};toast.append(b);toast.hidden=false;timer=setTimeout(()=>{toast.hidden=true;toast.replaceChildren()},4200)}
function dismiss(){menu.hidden=true;getSelection().removeAllRanges()}
function panel(next,animate=true){
  if(next==='book'&&!features.bookmarks)return
  dismiss()
  if(next!=='document'){
   if(peek.classList.contains('wide'))$('#wideText').click()
   peek.classList.remove('document')
  }
  const trigger=mode==='document'?docTrigger:$(mode==='book'?'#toggle':'#outline')
  if(!next&&peek.contains(document.activeElement))trigger?.focus({preventScroll:true})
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
function jump(m,quote=false){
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
 scrollbox.scrollTo({top:scrollbox.scrollTop+rect.top-scrollbox.getBoundingClientRect().top-target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 if(quote){flashQuote(r);return}
 clearTimeout(flash)
 if(CSS.highlights){CSS.highlights.set('target',new Highlight(r));flash=setTimeout(()=>CSS.highlights.delete('target'),2800)}else getSelection().addRange(r)
}
function render(){
const isDoc=mode==='document'
peek.classList.toggle('document',isDoc)
for(const el of all('#docIcon,#downloadText,#wideText'))el.hidden=!isDoc
if(isDoc){
 $('#toggle').setAttribute('aria-expanded','false')
 $('#outline').setAttribute('aria-expanded','false')
 $('#title').textContent=docItem.name
 $('#count').textContent=''
 list.textContent=docItem.text;list.scrollTop=0
 return
}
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
pending={a,b,selectionText:s.toString().trim()};const saved=marks.some(m=>m.a===a&&m.b===b)
$('#save').innerHTML=icon(saved?'check':'book')+(saved?'Saved':'Bookmark')
menu.hidden=false;const mid=rect.left+rect.width/2,left=Math.min(innerWidth-menu.offsetWidth-8,Math.max(8,mid-menu.offsetWidth/2)),below=rect.top<120
menu.classList.toggle('below',below);menu.style.left=left+'px';menu.style.top=(below?rect.bottom+10:rect.top-menu.offsetHeight-10)+'px';menu.style.setProperty('--tip',Math.min(menu.offsetWidth-18,Math.max(14,mid-left-4))+'px')}
// Never cover an in-progress drag, including when the pointer pauses.
let selecting=false,selectionTimer
function cancelActions(){
 clearTimeout(selectionTimer)
 menu.hidden=true
}
function scheduleActions(){
 cancelActions()
 if(selecting||getSelection().isCollapsed)return
 selectionTimer=setTimeout(()=>{
  show()
  if(menu.hidden)showTransfer()
 },160)
}
document.addEventListener('selectionchange',scheduleActions)
document.addEventListener('pointerdown',e=>{
 if(e.button!==0||menu.contains(e.target))return
 cancelActions()
 selecting=article.contains(e.target)||messages.contains(e.target)
},true)
window.addEventListener('pointerup',()=>{
 if(!selecting)return
 selecting=false
 scheduleActions()
})
function abortSelection(){selecting=false;cancelActions();hideQuote()}
window.addEventListener('pointercancel',abortSelection)
window.addEventListener('blur',abortSelection)
menu.onmousedown=e=>e.preventDefault()
$('#save').onclick=()=>{const m=pending;dismiss();if(marks.some(t=>m.a===t.a&&m.b===t.b)){panel('book');return}
marks.unshift(m);persist();list.scrollTop=0;notice('Bookmark added','View',()=>{panel('book');list.scrollTop=0})}
$('#ask').onclick=()=>{setAttachment(false,pending);dismiss();$('#mainDraft').focus()}
function bottom(){$('#down').hidden=scrollbox.scrollTop+scrollbox.clientHeight>=scrollbox.scrollHeight-30}
$('#down').onclick=()=>scrollbox.scrollTo({top:scrollbox.scrollHeight,behavior:'smooth'})
scrollbox.onscroll=()=>{bottom();cancelActions()}
document.onkeydown=e=>{if(!viewer.open&&e.key==='Escape'){if(!menu.hidden)dismiss();else if(!peek.inert)panel(null,false);else if(innerWidth<=1110)sidebar(false)}}
document.addEventListener('pointerdown',e=>{if(innerWidth<=1110&&!nav.hidden&&!nav.contains(e.target))sidebar(false);if(mobile()&&!peek.inert&&!peek.contains(e.target)&&!$('#toggle').contains(e.target))panel(null)})
window.onresize=()=>{peek.classList.remove('motion');sidebar(innerWidth>1110);if(mobile())panel(null,false);bottom();scheduleActions()}
const host=$('main'),side=$('#side'),input=$('#prompt'),messages=$('#messages'),stream=$('#sideScroll')
let state='closed',source=null,topic='',turn=0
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
 if(source&&!source.text&&state==='float')CSS.highlights.set('source',new Highlight(rangeOf(source)))
}
const motionTiming={duration:280,fill:'both',easing:'cubic-bezier(.22,.75,.25,1)'}
const miniHeaders=new WeakMap()
let windowMotion,headerMotion
function finishMotion(){
 windowMotion?.cancel();headerMotion?.cancel()
 windowMotion=headerMotion=null
 side.classList.remove('collapsing')
 side.inert=false
}
function animateWindow(origin,destination,closing,header){
 // Slide the header along its real path and reveal the body without scaling text.
 const box=side.getBoundingClientRect()
 const frame=r=>({
  transform:'translate('+(r.left-box.left)+'px,'+(r.top-box.top)+'px)',
  clipPath:'inset(0 0 '+Math.max(0,box.height-r.height)+'px 0 round 21px)'
 })
 windowMotion=side.animate([frame(origin),frame(destination)],motionTiming)
 if(closing)headerMotion=header.animate([{opacity:0},{opacity:0,offset:.88},{opacity:1}],motionTiming)
 windowMotion.onfinish=finishMotion
}
function switchSide(next,animate=true){
 finishMotion()
 const moving=animate&&followAnimation()
 const oldHeader=active&&miniHeaders.get(active)
 const fromHeader=oldHeader?.isConnected?oldHeader.getBoundingClientRect():null
 const shrinking=moving&&state==='float'&&next==='minimised'&&active
 if(next==='minimised'&&active&&!side.hidden){
  active.scroll=stream.scrollTop
  active.collapsed=state==='float'
 }
 if(active&&(next==='float'||next==='full'))active.collapsed=false
 const prev=state,keep=anchor(),before=side.getBoundingClientRect(),nearEnd=stream.scrollHeight-stream.scrollTop-stream.clientHeight<25
 dismiss()
 if(next==='full'||(next==='float'&&mobile()))panel(null,false)
 host.classList.remove(state)
 state=next;host.classList.add(next)
 renderTabs()
 $('#popSide').hidden=next!=='full'
 originalTitle.setAttribute('aria-pressed',next!=='full')
 if(shrinking){
  side.classList.add('collapsing')
  side.inert=true
 }
 side.hidden=next==='closed'||next==='minimised'
 if(next!=='float'){article.style.paddingBottom='';host.classList.remove('moved');side.style.left='';side.style.top=''}
 keep();markSource();bottom()
 if(shrinking){
  const header=miniHeaders.get(active)
  animateWindow(before,header.getBoundingClientRect(),true,header)
 }else if(!side.hidden){
  sync();if(nearEnd)stream.scrollTop=stream.scrollHeight
  if(moving&&next==='float'&&fromHeader?.width){
   animateWindow(fromHeader,side.getBoundingClientRect(),false)
  }else if(moving&&prev!==next){
   windowMotion=side.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{...motionTiming,fill:'none'})
  }
 }
}
const attachmentText=m=>m?.selectionText||m?.text|| (m?full.slice(m.a,m.b).trim():'')
let mainAttachment=null,docItem,docTrigger,documentNumber=0,quoteTimer
const attachments=new WeakMap(),tip=$('#quoteTip')
$('#docIcon').innerHTML=nativeIcon('document-text',20)
$('#downloadText').innerHTML=nativeIcon('arrow-down-open-base',20)
$('#downloadText').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([docItem.text],{type:'text/plain;charset=utf-8'}))
 link.download=docItem.name+'.txt';link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
$('#wideText').onclick=()=>{
 const wide=peek.classList.toggle('wide')
 const b=$('#wideText')
 b.title=wide?'Restore document':'Expand document'
 b.setAttribute('aria-label',b.title)
 b.innerHTML=icon(wide?'pop':'grow')
}
function flashQuote(range){
 clearTimeout(quoteTimer)
 if(!CSS.highlights)return
 const highlight=new Highlight(range)
 highlight.priority=5
 CSS.highlights.set('quoted',highlight)
 quoteTimer=setTimeout(()=>CSS.highlights.delete('quoted'),1550)
}
function showQuote(button){
 const m=attachments.get(button)
 if(!m||m.name)return
 clearTimeout(tipTimer)
 const r=button.getBoundingClientRect()
 tip.querySelector(':scope > div > div').textContent=attachmentText(m)
 tip.hidden=false;tip.scrollTop=0
 tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.right-tip.offsetWidth))+'px'
 tip.style.top=(r.top>tip.offsetHeight+12?r.top-tip.offsetHeight-5:Math.min(innerHeight-tip.offsetHeight-8,r.bottom+5))+'px'
}
let tipTimer,hoverTimer
function hideQuote(){
 clearTimeout(hoverTimer);clearTimeout(tipTimer);tip.hidden=true
}
function queueQuote(button){
 hideQuote()
 if(selecting)return
 hoverTimer=setTimeout(()=>{
  if(button.isConnected&&!selecting&&button.matches(':hover,:focus-visible'))showQuote(button)
 },360)
}
tip.onmouseenter=()=>clearTimeout(tipTimer)
tip.onmouseleave=hideQuote
document.addEventListener('keydown',e=>{if(e.key==='Escape'){clearTimeout(selectionTimer);hideQuote()}},true)
window.addEventListener('scroll',e=>{if(e.target!==tip)hideQuote()},true)
window.addEventListener('resize',hideQuote)
function bindAttachment(button,m){
 attachments.set(button,m)
 button.onmouseenter=()=>queueQuote(button)
 button.onfocus=()=>{if(button.matches(':focus-visible'))queueQuote(button)}
 button.onmouseleave=()=>{
  clearTimeout(hoverTimer)
  tipTimer=setTimeout(hideQuote,120)
 }
 button.onblur=hideQuote
 button.onclick=()=>{
  hideQuote()
  if(m.name){
   if(peek.classList.contains('wide'))$('#wideText').click()
   docItem=m;docTrigger=button
   panel('document');$('#close').focus({preventScroll:true})
  }else if(m.sideQuote){
   if(!sessions.has(m.chat)){showQuote(button);return}
   activate(m.chat)
   const range=new Range()
   range.setStart(m.start,m.from);range.setEnd(m.end,m.to)
   range.startContainer.parentElement.scrollIntoView({block:'center'})
   flashQuote(range)
  }else{
   if(state==='full'||(mobile()&&state==='float'))switchSide('minimised')
   CSS.highlights?.delete('source')
   jump(m,true)
  }
 }
}
function paintAttachment(button,m,sent){
 const doc=!!m.name
 button.parentElement.classList.toggle('large',doc)
 button.dataset.annotationAttachment=String(!doc)
 button.dataset.composerAttachmentPill=String(!doc)
 button.innerHTML=(doc?(sent?nativeIcon('document-text',20):nativeIcon('scan-document',16)):nativeIcon('text-bubble',20))+'<span class="label"><strong></strong></span>'
 button.querySelector('strong').textContent=doc&&sent?m.name+'.txt':attachmentText(m).replace(/\s+/g,' ')
 if(doc){
  const sub=document.createElement('small')
  sub.textContent=sent?'Document':'Pasted text'
  button.lastChild.append(sub)
 }
 bindAttachment(button,m)
}
function sentAttachment(m){
 const wrap=document.createElement('div'),button=document.createElement('button')
 wrap.className='attachment sent';button.type='button';wrap.append(button)
 paintAttachment(button,m,true)
 return wrap
}
function copyTurn(node){
 if(node.matches('.actions'))return responseActions()
 if(node.matches('.attachment'))return sentAttachment(attachments.get(node.firstElementChild))
 return node.cloneNode(true)
}
function setAttachment(isSide,m){
 const wrap=$(isSide?'#reference':'#quote'),button=wrap.firstElementChild
 if(isSide){source=m;markSource()}else mainAttachment=m
 wrap.hidden=!m
 hideQuote()
 if(!m){button.replaceChildren();button.onclick=null;attachments.delete(button);return}
 if(m.text&&!m.sideQuote&&!m.name){
  documentNumber++
  m.name='Pasted text'+(documentNumber>1?' ('+documentNumber+')':'')
 }
 paintAttachment(button,m,false)
}
function attach(m){setAttachment(true,m)}
const launchButton=$('#openBlank')
launchButton.hidden=!features.sideChat
for(const box of all('.compose')){
 const field=box.querySelector('textarea'),isSide=box.id==='sideForm'
 box.querySelector('.clear').onclick=()=>{
  setAttachment(isSide,null);if(isSide&&!turn)suggestions();field.focus()
 }
 field.addEventListener('paste',e=>{
  const text=e.clipboardData.getData('text/plain')
  if(text.length<240||(isSide?source:mainAttachment))return
  e.preventDefault();setAttachment(isSide,{text})
  if(isSide&&!turn)suggestions()
 })
}
// Each open session owns its transcript, including any reply still in flight.
const sessions=new Set()
let active=null,serial=0
function createSession(selection=null){
 const chat={nodes:document.createDocumentFragment(),draft:'',selection,topic:'',turn:0,
  card:null,waiting:false,scroll:Infinity,label:'Side chat '+(++serial)}
 sessions.add(chat)
 return chat
}
const miniStack=$('#miniStack')
let miniLayer=0
function draggableHeader(bar,chat){
 const handle=bar.querySelector('.restoreChat')
 let start=null,dragged=false
 function place(x,y){
  const bounds=host.getBoundingClientRect()
  chat.position={x:Math.max(8,Math.min(x,bounds.width-bar.offsetWidth-8)),
                 y:Math.max(56,Math.min(y,bounds.height-bar.offsetHeight-8))}
  bar.classList.add('placed')
  bar.style.setProperty('--x',chat.position.x+'px')
  bar.style.setProperty('--y',chat.position.y+'px')
  bar.style.zIndex=chat.layer
 }
 if(chat.position){
  bar.classList.add('placed')
  bar.style.setProperty('--x',chat.position.x+'px')
  bar.style.setProperty('--y',chat.position.y+'px')
  bar.style.zIndex=chat.layer
 }
 handle.title='Drag to move · Click to restore'
 handle.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  const rect=bar.getBoundingClientRect()
  dragged=false
  start={x:e.clientX,y:e.clientY,dx:e.clientX-rect.left,dy:e.clientY-rect.top}
  handle.setPointerCapture(e.pointerId)
 }
 handle.onpointermove=e=>{
  if(!start||!handle.hasPointerCapture(e.pointerId))return
  if(!dragged){
   if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<5)return
   dragged=true
   chat.layer=++miniLayer
   bar.classList.add('dragging')
  }
  const bounds=host.getBoundingClientRect()
  place(e.clientX-start.dx-bounds.left,e.clientY-start.dy-bounds.top)
 }
 handle.onlostpointercapture=()=>{start=null;bar.classList.remove('dragging')}
 handle.onclick=e=>{if(!dragged||e.detail===0)activate(chat)}
 handle.onkeydown=e=>{
  const direction={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!direction)return
  e.preventDefault()
  const rect=bar.getBoundingClientRect(),bounds=host.getBoundingClientRect()
  chat.layer=++miniLayer
  place(rect.left-bounds.left+direction[0]*24,rect.top-bounds.top+direction[1]*24)
 }
}
function collapsedHeader(chat){
 const bar=document.createElement('div')
 bar.className='miniChat'
 bar.innerHTML='<button class="restoreChat">'+icon('sideBubble')+'<span></span></button>'+
  '<button class="restoreIcon">'+icon('sideChevron')+'</button>'+
  '<button class="expandChat">'+icon('grow')+'</button>'+
  '<button class="closeChat">'+icon('x')+'</button>'
 const [restore,up,expand,close]=bar.children
 restore.querySelector('span').textContent=sessions.size===1?'Side chat':chat.label
 const label=chat.label
 for(const [button,action,handler] of [
  [restore,'Restore',()=>activate(chat)],
  [up,'Restore',()=>activate(chat)],
  [expand,'Expand',()=>activate(chat,'full')],
  [close,'Close',()=>discard(chat)]
 ]){
  button.type='button'
  button.title=action+' side chat'
  button.setAttribute('aria-label',action+' '+label)
  button.onclick=handler
 }
 miniHeaders.set(chat,bar)
 draggableHeader(bar,chat)
 return bar
}
function renderTabs(){
 tab.replaceChildren()
 miniStack.replaceChildren()
 for(const chat of sessions){
  if(chat.collapsed){
   miniStack.append(collapsedHeader(chat))
   continue
  }
  if(chat===active&&state==='float')continue
  const item=document.createElement('div')
  item.className='sideTab'
  item.innerHTML='<button class="openSide">'+icon('sideBubble')+'<span></span></button><button class="dropTab">'+icon('x')+'</button>'
  const [open,close]=item.children
  open.querySelector('span').textContent=chat.label
  open.title=chat.label
  open.setAttribute('aria-pressed',chat===active&&state==='full')
  open.onclick=()=>activate(chat,'full')
  close.setAttribute('aria-label','Close '+chat.label)
  close.title='Close side chat'
  close.onclick=()=>discard(chat)
  tab.append(item)
 }
 $('#floatingChats').hidden=!miniStack.childElementCount||state==='full'
 tab.hidden=!tab.childElementCount
 const focusedTab=tab.querySelector('[aria-pressed=true]')||(state==='minimised'&&!active?.collapsed&&tab.children[[...sessions].filter(c=>!c.collapsed).indexOf(active)])
 if(focusedTab)focusedTab.scrollIntoView({block:'nearest',inline:'nearest'})
}
function park(){
 if(!active)return
 Object.assign(active,{draft:input.value,selection:source,topic,turn})
 if(!side.hidden)active.scroll=stream.scrollTop
 active.nodes.append(...messages.childNodes)
 active=null
}
function activate(chat,view='float'){
 if(chat!==active){
  park()
  active=chat
  messages.replaceChildren(chat.nodes)
  input.value=chat.draft;topic=chat.topic;turn=chat.turn
  attach(chat.selection)
  $('#welcome').hidden=$('#ideas').hidden=!!turn
  if(!turn)suggestions()
 }
 switchSide(view)
 stream.scrollTop=Math.min(chat.scroll,stream.scrollHeight)
 revealSelection()
 if(!side.hidden)input.focus({preventScroll:true})
}
function launch(m){
 if(features.sideChat)activate(createSession(m))
}
launchButton.onclick=()=>launch(null)
$('#startSide').onclick=()=>launch(pending)
$('#minSide').onclick=()=>{
 switchSide('minimised')
 const index=[...sessions].filter(chat=>chat.collapsed).indexOf(active)
 miniStack.children[index]?.firstElementChild.focus({preventScroll:true})
}
$('#growSide').onclick=()=>switchSide('full')
originalTitle.onclick=()=>{if(state==='full')switchSide('minimised')}
$('#popSide').onclick=()=>switchSide('float')
function removeSession(chat){
 sessions.delete(chat)
 if(chat!==active){renderTabs();return}
 park()
 input.value='';topic='';turn=0;attach(null)
 switchSide(sessions.size?'minimised':'closed')
}
function discard(chat){
 const view=chat===active?state:'minimised'
 const savedAction=chat.card?.querySelector(':scope > button').onclick
 removeSession(chat)
 notice('Side chat closed','Undo',()=>{
  if(chat.card&&(savedAction!==chat.card.querySelector(':scope > button').onclick||[...sessions].some(c=>c.card===chat.card)))chat.card=null
  sessions.add(chat)
  if(view==='minimised'&&active)renderTabs()
  else activate(chat,view)
 })
}
$('#endSide').onclick=()=>discard(active)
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
 const choices=$('#ideas'),row=example(attachmentText(source)||topic)
 choices.replaceChildren();choices.hidden=false
 for(const q of source?row.slice(1,3):[samples[0][1],"Why visit the cloisters in Belém?"]){
  const b=document.createElement('button');b.textContent=q;b.onclick=()=>send(q);choices.append(b)
 }
}
function sync(){
 const filled=!!input.value.trim()
 $('#sendSide').hidden=!filled
 $('#sideForm .voice').hidden=filled
 $('#sendSide').disabled=!filled||!!active?.waiting
 fitDraft(input)
}
input.oninput=sync
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#sideForm').requestSubmit()}}
$('#sideForm').onsubmit=e=>{e.preventDefault();send(input.value)}
function addMain(){
 const card=active.card||document.createElement('section')
 if(!active.card){
  card.className='thread'
  card.innerHTML='<details><summary>'+icon('sideBubble')+'<span><small></small><span></span></span>'+icon('chev')+'</summary><div class="transcript"></div></details><button>'+icon('sideBubble')+'Continue as a side chat</button>'
  $('#threads').append(card)
 }
 const transcript=card.querySelector('.transcript'),savedTopic=topic,count=turn
 transcript.replaceChildren(...all('#messages > .attachment,#messages > .question,#messages > .answer,#messages > .actions').map(copyTurn))
 card.querySelector('small').textContent='Side chat · '+count*2+' messages'
 card.querySelector('summary span span').textContent=transcript.querySelector('.question').textContent
 const details=card.querySelector('details')
 details.open=false
 details.ontoggle=()=>{
  bottom()
  if(details.open&&card.getBoundingClientRect().top>innerHeight*.45)
   card.scrollIntoView({block:'start',behavior:followAnimation()?'smooth':'instant'})
 }
 card.querySelector(':scope > button').onclick=()=>{
  let chat=[...sessions].find(c=>c.card===card)
  if(!chat){
   chat=createSession()
   Object.assign(chat,{card,topic:savedTopic,turn:count,label:card.querySelector('summary span span').textContent})
   chat.nodes.append(...[...transcript.children].map(copyTurn))
  }
  activate(chat)
 }
 removeSession(active)
 requestAnimationFrame(()=>card.scrollIntoView({block:'center',behavior:followAnimation()?'smooth':'instant'}))
}

function send(q){
 q=q.trim();if(!q||!active||active.waiting)return
 const selected=attachmentText(source)
 messages.querySelector('.add')?.remove()
 const oldTopic=topic
 if(selected)topic=selected
 const row=example(topic||q)
 let response=row[q===row[2]||(/example|recommend|order|how long|suggest|more|exercise|to go/i.test(q)&&q!==row[1])||(turn&&topic===oldTopic&&q!==row[1])?4:3]
 if(/pronoun/i.test(q)&&/tasca/i.test(topic))response='“Tasca” sounds roughly like “TAHSH-kuh” in Lisbon. The first syllable carries the stress.'
 if(!topic)topic=q
 turn++;$('#ideas').hidden=true;$('#welcome').hidden=true
 const bubble=document.createElement('div');bubble.className='question'
 if(source)messages.append(sentAttachment(source))
 bubble.append(q);messages.append(bubble)
 input.value='';attach(null)
 const answer=document.createElement('div');answer.textContent='•••';messages.append(answer)
 stream.scrollTop=stream.scrollHeight
 const chat=active
 if(turn===1){chat.label=q;renderTabs()}
 chat.waiting=true
 setTimeout(()=>{
  answer.textContent=response;answer.className='answer'
  const add=document.createElement('button');add.className='add';add.innerHTML=icon('plus')+'Add to main chat'
  const actions=responseActions()
  add.onclick=addMain;actions.append(add);answer.after(actions)
  chat.waiting=false;chat.scroll=Infinity
  if(active===chat){sync();stream.scrollTop=stream.scrollHeight}
 },450)
 sync();input.focus({preventScroll:true})
}
function showTransfer(){
 const s=getSelection()
 if(!s.rangeCount||s.isCollapsed||!messages.contains(s.anchorNode)||!messages.contains(s.focusNode)||!s.toString().trim())return
 const r=s.getRangeAt(0).getBoundingClientRect(),text=s.toString().trim()
 $('#transfer').hidden=false;menu.classList.add('transfer');menu.hidden=false
 menu.classList.toggle('below',r.top<70)
 menu.style.top=(r.top<70?r.bottom+8:r.top-menu.offsetHeight-8)+'px'
 menu.style.left=Math.max(6,Math.min(innerWidth-menu.offsetWidth-6,r.left+(r.width-menu.offsetWidth)/2))+'px'
 menu.style.setProperty('--tip','50%')
 const selection=s.getRangeAt(0)
 const origin={text,sideQuote:true,chat:active,start:selection.startContainer,from:selection.startOffset,end:selection.endContainer,to:selection.endOffset}
 $('#transfer').onclick=()=>{dismiss();switchSide('minimised');setAttachment(false,origin);$('#mainDraft').focus()}
}
stream.onscroll=()=>{if(messages.contains(getSelection().anchorNode))cancelActions()}
document.addEventListener('keydown',e=>{
 if(!peek.inert||e.key!=='Escape'||viewer.open||!menu.hidden||!['float','full'].includes(state))return
 e.stopImmediatePropagation();switchSide('minimised')
},true)
function revealSelection(){
 if(!source||source.text||state!=='float')return
 const r=rangeOf(source).getBoundingClientRect(),box=side.getBoundingClientRect()
 if(r.right>box.left&&r.bottom>box.top&&r.top<box.bottom&&box.top>115)
   scrollbox.scrollTop+=r.top-Math.round((box.top+54)/2)
}
function fitDraft(draft){
 if(!CSS.supports('field-sizing','content')){
  draft.style.height='26px'
  draft.style.height=Math.max(26,draft.scrollHeight)+'px'
 }
}
const mainDraft=$('#mainDraft')
mainDraft.oninput=()=>{
 fitDraft(mainDraft)
 $('#composer .voice').hidden=!!mainDraft.value.trim()
 $('#sendMain').hidden=!mainDraft.value.trim()
}
mainDraft.onkeydown=e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#sendMain').click()}
}
$('#sendMain').onclick=()=>{
 const q=mainDraft.value.trim()
 if(!q)return
 const exchange=document.createElement('section')
 exchange.className='exchange'
 if(mainAttachment)exchange.append(sentAttachment(mainAttachment))
 const question=document.createElement('div'),answer=document.createElement('div')
 question.className='question';question.textContent=q
 answer.textContent=example(attachmentText(mainAttachment)||q)[3]
 exchange.append(question,answer,responseActions());$('#threads').append(exchange)
 setAttachment(false,null);mainDraft.value='';mainDraft.oninput()
 mainDraft.focus({preventScroll:true})
 requestAnimationFrame(()=>scrollbox.scrollTo({top:scrollbox.scrollHeight,behavior:followAnimation()?'smooth':'instant'}))
}
new ResizeObserver(()=>{
 fitDraft(mainDraft)
 host.style.setProperty('--composer-height',$('#composer').offsetHeight+'px')
 scrollbox.style.setProperty('--clearance',($('#composer').offsetHeight+84)+'px')
}).observe($('#composer'))
new ResizeObserver(()=>fitDraft(input)).observe($('#sideForm'))
// Each entry point exposes only the actions that belong to that experience.
for(const el of all('#toggle,#save')) el.hidden=!features.bookmarks
$('#startSide').hidden=!features.sideChat
panel(demo==='bookmarks'&&!mobile()?'book':null,false)
if(demo==='side-chat'){
 if(innerWidth<1350)sidebar(false)
}else if(!mobile()&&(fresh||demo!=='bookmarks')){
 const r=rangeOf(locate('Leave the last hour before sunset completely unplanned.'))
 getSelection().addRange(r.getBoundingClientRect().bottom<innerHeight-130?r:rangeOf(locate('Start at the top of the hill and work your way down to the river.')))
 show()
}
