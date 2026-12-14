// What's behind your table: the café, plain paper for focusing, or a café window with a real view.
const VIEWS={paris:'paris',night:'paris at night',venice:'venice',harbour:'italian harbour'}
document.head.insertAdjacentHTML('beforeend',`<style>
#view{background:#f8f1e3 url(paper.webp) 50% 0/cover}#size{transition:opacity .6s,visibility .6s}
.plain #size{opacity:0;visibility:hidden}.plain #view{overflow:hidden;cursor:default}.plain #L,.plain #R{display:none}
#scene{position:fixed;z-index:3;left:12px;bottom:12px;display:flex;opacity:.9}body>nav #scene button{position:static;font-size:12px;padding:6px 10px;border-radius:0}body>nav #scene button+button{border-left:0}body>nav #scene button:first-child{border-radius:10px 0 0 10px}body>nav #scene button:nth-child(3){border-radius:0 10px 10px 0}
#scene select{margin-left:8px;font:inherit;font-size:12px;padding:5px 6px;border:1.5px solid #33292b;border-radius:10px;background:#fffaf0;color:inherit;cursor:pointer}#scene select:focus-visible{outline:3px solid #b5432f;outline-offset:2px}body:not(.window) #scene select{display:none}
#win{position:fixed;left:0;right:0;top:0;overflow:hidden;opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s}.window #win{opacity:1;visibility:visible}
#glass,#glass video{position:absolute}#glass{overflow:hidden;background:#cfd9d8}#glass video{inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s}#glass video.on{opacity:1}
#glass i{position:absolute;filter:drop-shadow(0 2px 3px #1d141266)}#glass .shine{inset:0;filter:none;box-shadow:inset 0 5px 16px #1d141266;background:linear-gradient(112deg,transparent 12%,#fff2 13%,#ffffff12 24%,transparent 25%,transparent 29%,#ffffff18 30%,transparent 35%)}
#frame{position:absolute;inset:0;border-style:solid;border-image:url(window.webp) 78 stretch}
@media(prefers-reduced-motion:reduce){#size,#win,#glass video{transition:none}}</style>`)
V.insertAdjacentHTML('afterend','<div id="win" aria-hidden="true"><div id="glass"></div><div id="frame"></div></div>')
$('body>nav').insertAdjacentHTML('beforeend',`<div id="scene" role="group" aria-label="Background"><button data-s="cafe">café</button><button data-s="focus">focus</button><button data-s="window">window</button><select aria-label="View from the window">${Object.entries(VIEWS).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></div>`)
{const G=$('#glass'),pick=$('#scene select'),keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},kept=k=>{try{return localStorage.getItem(k)}catch{}}
 const vids={};let open=false
 // a view is only fetched the first time you look at it
 const look=n=>{if(!vids[n]){const v=vids[n]=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.poster=`views/${n}.webp`;v.preload=calm?'none':'auto';v.src=`views/${n}.mp4`;G.prepend(v);v.offsetWidth}
  for(const k in vids){const v=vids[k],on=k==n;v.classList.toggle('on',on);if(on&&open&&!calm)v.play().catch(()=>{});else v.pause()}}
 // glazing bars: one across near the top, short ones above it
 const size=()=>{const w=innerWidth,h=innerHeight,s=Math.max(w/1600,h/1000),b=78*s,H=parseFloat($('#front').style.top)+FH*s+13*s,g=w-2*b,t=38*s,y=(H-2*b)*.2,n=Math.max(2,Math.round(g/(330*s)))
  $('#win').style.height=H+'px';$('#frame').style.borderWidth=b+'px';G.style.cssText=`left:${b-1}px;right:${b-1}px;top:${b-1}px;bottom:${b-1}px`
  G.querySelectorAll('i').forEach(i=>i.remove());let o='<i class="shine"></i>'
  for(let i=1;i<n;i++)o+=`<i style="left:${g*i/n-t/2}px;top:0;width:${t}px;height:${y}px;background:url(bar-v.webp) 0 0/${t}px auto"></i>`
  G.insertAdjacentHTML('beforeend',o+`<i style="left:0;right:0;top:${y-t/2}px;height:${t}px;background:url(bar-h.webp) 0 0/auto ${t}px"></i>`)}
 addEventListener('resize',size);size()
 const set=s=>{open=s=='window';document.body.classList.toggle('plain',s!='cafe');document.body.classList.toggle('window',open);V.tabIndex=s=='cafe'?0:-1;V.setAttribute('aria-hidden',s!='cafe')
  document.querySelectorAll('#scene [data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==s));keep('bakery-scene',s);if(open)look(pick.value);else for(const k in vids)vids[k].pause()}
 const v=kept('bakery-view');if(v in VIEWS)pick.value=v
 pick.onchange=()=>{keep('bakery-view',pick.value);look(pick.value)}
 document.addEventListener('visibilitychange',()=>{if(open&&!document.hidden)look(pick.value)})
 const s=kept('bakery-scene');set(s=='focus'||s=='window'?s:'cafe');$('#scene').onclick=e=>{const b=e.target.closest('[data-s]');if(b)set(b.dataset.s)}}
