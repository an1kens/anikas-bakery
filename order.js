// Ordering and the timer. idle -> (menu, order slip) -> study -> short break -> study ... -> long break -> idle
const PIC=n=>'dishes/'+n.toLowerCase().replace(/[^a-z]+/g,'-')+'.webp',HOT=/^(Espresso|Masala|Hot choc|Capp|Flat|Chilli|Brown butter|French|Garlic|Mushroom|Tomato soup|BBQ|Fish|Chicken|Mac|Prawn|Cherry|Cinnamon|Apple|Molten)/
document.head.insertAdjacentHTML('beforeend',`<style>
body>nav{display:contents}body>nav button{position:fixed;z-index:3}#L,#R{top:42%}#L{left:12px}#R{right:12px}
#wait{position:fixed;z-index:6;left:50%;top:12px;transform:translateX(-50%);min-width:128px;padding:6px 18px 8px;text-align:center;background:#fffaf0;border:1.8px solid #2c2428;border-radius:8px;box-shadow:0 4px 10px #2b120a44;font:400 16px/1.2 'EB Garamond',Georgia,serif;color:#6b5a55}
#wait b{display:block;font-weight:500;font-size:32px;line-height:1;color:#2f4a57;font-variant-numeric:tabular-nums lining-nums}#wait[hidden],#ticket[hidden],#food[hidden],#shut[hidden],#clear[hidden]{display:none}
#menu #wait{padding:3px 18px 5px}#menu #wait b{font-size:26px}
.go{background:#3f6475;border-color:#2c2428;color:#fffaf0}
#slip{width:min(430px,calc(100vw - 28px));max-height:calc(100dvh - 120px);margin:auto;padding:24px 26px;overflow:auto;background:#fffaf0;border:1.8px solid #2c2428;border-radius:3px;color:#33292b;font:400 19px/1.3 'EB Garamond',Georgia,serif}#slip::backdrop{background:#3a1f1699}
#slip h2,#ticket h2{margin:0;font:500 32px/1.1 'EB Garamond',Georgia,serif;color:#3f6475}#slip #lines{margin:8px 0 0;max-height:30vh;overflow:auto}#slip label{display:block;margin:18px 0 0}
#times{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0 0}#slip #times label{margin:0;font-size:15px;line-height:1.15;color:#6b5a55;display:flex;flex-direction:column;justify-content:space-between}#times input{width:100%;margin-top:4px;padding:4px 2px 4px 8px;border:1.5px solid #2c2428;border-radius:7px;background:#fff;color:#2f4a57;font:500 22px/1.1 'EB Garamond',Georgia,serif;font-variant-numeric:lining-nums}#times input:invalid{border-color:#b5432f;background:#fdeeea}#times input:disabled{opacity:.4}
#slip h3{margin:18px 0 2px;font:400 19px/1.3 'EB Garamond',Georgia,serif}#list{max-height:25vh;overflow:auto;padding:0 2px}#list input{display:block;width:100%;padding:2px 0 3px;border:0;border-bottom:1.5px solid #8fb0bf;border-radius:0;background:none;font:400 28px/1.1 'Reenie Beanie',cursive;color:#32617a}#list input::placeholder,#more::placeholder{color:#6b8390;opacity:1}#list input:focus{outline:0;border-bottom:2.5px solid #32617a}
#todo{list-style:none;margin:5px 0 0;padding:0 2px;flex:0 1 auto;min-height:56px;overflow:auto;font:400 28px/1.02 'Reenie Beanie',cursive;color:#32617a}#todo label{display:flex;gap:9px;align-items:center;padding:2px 0;cursor:pointer;overflow-wrap:anywhere}#todo input[type=checkbox]{appearance:none;flex:none;width:17px;height:17px;margin:0;border:1.7px solid #32617a;border-radius:3px;background:none;cursor:pointer}#todo input:checked{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 17 17'%3E%3Cpath d='M3 9l4 4 7-11' fill='none' stroke='%23b5432f' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E")}#todo :focus-visible{outline:2px solid #b5432f;outline-offset:1px}#todo input:checked+span{text-decoration:line-through;opacity:.6}#more{width:100%;padding:1px 0;border:0;border-bottom:1.3px solid #c3d3da;border-radius:0;background:none;font:inherit;color:inherit}#more:focus{outline:0;border-color:#32617a}
#slip p{margin:22px 0 14px;color:#6b5a55}.row{display:flex;gap:10px;flex-wrap:wrap}
#ticket{position:fixed;z-index:4;display:flex;flex-direction:column;padding:13px 18px;background:#fffaf0;border:1.8px solid #2c2428;border-radius:3px;box-shadow:-5px 7px 8px #2b120a77;font:400 17px/1.25 'EB Garamond',Georgia,serif;animation:lay .5s ease-out}
#ticket h2{font-size:23px}#ticket p{margin:0}#ticket .what{margin:0;flex:none;font-size:15px;color:#6b5a55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ticket .row{flex:none;margin-top:9px}#ticket button{padding:6px 12px;font-size:14px}
#food{position:fixed;z-index:4;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;pointer-events:none}#food figure{position:relative;margin:0;text-align:center;animation:lay .7s ease-out both;transition:opacity .5s,translate .5s}#food.gone figure{opacity:0;translate:0 30px}
#food img{display:block;width:100%;filter:drop-shadow(-4px 6px 4px #2b120a88)}#food figcaption{height:20px;padding:0 6px;margin-top:-3px;font:400 16px/20px 'EB Garamond',Georgia,serif;color:#fff6e6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.steam{position:absolute;left:38%;top:-12%;width:24%;overflow:visible;height:auto;inset:auto;left:38%;top:-14%}.steam path{fill:none;stroke:#fff4dc;stroke-width:5;opacity:0;animation:steam 3.4s ease-in-out infinite}.steam path:nth-child(2){animation-delay:.9s}.steam path:nth-child(3){animation-delay:1.7s}
@keyframes steam{0%{opacity:0;transform:translateY(12px)}45%{opacity:.6}100%{opacity:0;transform:translateY(-16px)}}@keyframes lay{from{opacity:0;translate:0 60px}}
#clear{position:fixed;z-index:5;left:50%;bottom:12px;transform:translateX(-50%)}#shut.back{animation:lay .7s ease-out}
@media(max-width:700px){#ticket .what{display:none}}@media(max-width:820px){#clear{bottom:54px}}
@media(prefers-reduced-motion:reduce){#ticket,#food figure,#shut.back,.steam path{animation:none;transition:none}.steam path{opacity:.5}}</style>`)
document.body.insertAdjacentHTML('beforeend',`<div id="wait" hidden><span></span><b></b></div><section id="ticket" aria-label="Your order" hidden><h2></h2><p class="what"></p><ul id="todo" aria-label="To do"></ul><div class="row"><button id="early" class="go">I’m done</button><button id="pause">pause</button><button id="cancel">cancel</button></div></section>
<section id="food" aria-label="Your food" hidden></section><button id="clear" class="go" hidden>end break</button><p id="say" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>
<dialog id="slip" aria-labelledby="sh"><form><h2 id="sh">Your order</h2><div id="lines"></div><div id="times"><label>session, min<input id="t-study" type="number" inputmode="numeric" min="5" max="120" required></label><label>short break, min<input id="t-short" type="number" inputmode="numeric" min="1" max="30" required></label><label>long break, min<input id="t-long" type="number" inputmode="numeric" min="1" max="60" required></label><label>how many sessions<input id="t-rounds" type="number" inputmode="numeric" min="1" max="8" required></label></div><h3 id="lh">To do</h3><div id="list" role="group" aria-labelledby="lh"></div><p></p><div class="row"><button class="go">done</button><button type="button" id="tomenu">back to menu</button></div></form></dialog>`)
{const KEY='bakery-order',M=$('#menu'),D=$('#slip'),box=$('#wait'),say=t=>$('#say').textContent=t,T=Object.fromEntries(['study','short','long','rounds'].map(k=>[k,$('#t-'+k)]))
 const ALL=MENU.flatMap(([m,b,d],i)=>d.map((n,j)=>({n,m,b,id:i+'-'+j}))),picked=()=>[...document.querySelectorAll('.dish[aria-pressed=true]')].map(e=>ALL.find(a=>a.id==e.dataset.d))
 const most=(a,k)=>Math.max(0,...a.map(x=>x[k])),names=a=>a.map(x=>x.n).join(', ')
 let S={at:'idle'};try{S=JSON.parse(localStorage.getItem(KEY))||S}catch{}
 // an order from before there were rounds
 if(S.at!='idle'&&!S.len)S={...S,len:{study:S.left,short:S.brk||5,long:S.brk||5},rounds:1,round:1,long:true,food:S.items,todo:S.task?[{t:S.task}]:[]}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
 const clock=m=>{const s=Math.max(0,Math.ceil(m*60)),h=s/3600|0,p=n=>String(n).padStart(2,'0');return (h?h+':'+p((s%3600)/60|0):(s/60|0))+':'+p(s%60)}
 const show=(label,val,host)=>{if(box.parentNode!=host)host.append(box);box.hidden=false;box.firstChild.textContent=label;if(box.lastChild.textContent!=val)box.lastChild.textContent=val}
 // --- the menu: circle as many as you like, then done
 const tally=()=>{const p=picked();$('#order').disabled=!p.length;show('wait time',most(p,'m')+' min',M)}
 M.addEventListener('click',tally);$('#shut').addEventListener('click',tally);M.addEventListener('close',()=>{if(S.at=='idle')box.hidden=true})
 // --- the order slip: the longest dish suggests the times, anything you change yourself stays changed
 const mine=new Set(),suggest=p=>{const b=most(p,'b'),v={study:most(p,'m'),short:b,long:Math.min(30,Math.max(10,b*3)),rounds:4};for(const k in v)if(!mine.has(k))T[k].value=v[k];total()}
 const total=()=>{const[s,b,l,n]=['study','short','long','rounds'].map(k=>T[k].valueAsNumber);T.short.disabled=n==1
  const m=n*s+(n-1)*(n>1?b:0)+l,h=m/60|0;$('#slip p').textContent=!(m>0)?'':(n==1?'One session, then a long break. ':`${n} sessions with short breaks between, then a long break. `)+`About ${h?h+' h ':''}${m%60?m%60+' min ':''}in all.`}
 $('#times').oninput=e=>{mine.add(e.target.id.slice(2));total()}
 const L=$('#list'),line=(v='')=>{const i=document.createElement('input');i.maxLength=90;i.autocomplete='off';i.value=v;i.setAttribute('aria-label','Something to do');L.append(i);return i},tidy=()=>{if(!L.lastChild||L.lastChild.value.trim()&&L.children.length<20)line();[...L.children].forEach((i,n)=>i.placeholder=n?'and then…':'what will you work on?')}
 const fill=a=>{L.replaceChildren();a.forEach(line);tidy()}
 L.oninput=tidy
 L.onkeydown=e=>{const i=e.target;if(e.isComposing)return;if(e.key=='Enter'){e.preventDefault();(i.nextSibling||i).focus()}else if(e.key=='Backspace'&&!i.value&&i.previousSibling){e.preventDefault();const b=i.previousSibling;if(i.nextSibling)i.remove();b.focus();tidy()}}
 $('#order').onclick=()=>{const p=picked();M.close();$('#lines').textContent=names(p);suggest(p);D.showModal();(L.querySelector('input:placeholder-shown')||L.lastChild).focus()}
 $('#tomenu').onclick=()=>{D.close();M.showModal();tally()}
 $('#slip form').onsubmit=e=>{e.preventDefault();const p=picked(),v=k=>T[k].valueAsNumber,todo=[...L.children].map(i=>i.value.trim()).filter(Boolean).map(t=>({t}));D.close()
  S={at:'study',items:p.map(x=>({n:x.n})),todo,len:{study:v('study'),short:v('short')||5,long:v('long')},rounds:v('rounds'),round:1,left:v('study'),stamp:Date.now(),run:true};say('Order in. Your timer has started.');draw()}
 // --- studying
 const tick=()=>{if(S.at=='idle')return;const t=Date.now();if(S.run){S.left-=(t-S.stamp)/60000}S.stamp=t
  if(S.left<=0)return S.at=='study'?serve():over(true);face()}
 const face=()=>{const b=S.at=='break',l=b?(S.long?'long break':'short break'):S.run?'wait time':S.ready?'ready?':'paused';show(l,clock(S.left),document.body);document.title=clock(S.left)+' · '+(b?l:S.run?'studying':S.ready?'ready?':'paused')}
 // each break brings the next dish (round again if you ordered fewer), the long one brings whatever is left
 const serve=()=>{const a=S.items,r=S.round,long=r>=S.rounds,food=long&&a.length>r?a.slice(r-1):[a[(r-1)%a.length]]
  S={...S,at:'break',long,food,left:long?S.len.long:S.len.short,stamp:Date.now(),run:true,ready:false};say(`Your food is here. Enjoy your ${long?'long':'short'} break.`);draw();bell()}
 // a break that runs out waits for you to start; ending it yourself starts straight away
 const over=late=>{if(late)bell(1);if(S.long)return finish();S={...S,at:'study',round:S.round+1,left:S.len.study,stamp:Date.now(),run:!late,ready:late,food:null};say(late?'Break’s over. Start when you’re ready.':'Your next session has started.');draw()}
 const finish=()=>{const f=$('#food');S={at:'idle',todo:(S.todo||[]).filter(x=>!x.d)};save();say('Your table is clear. The menu is back.');f.classList.add('gone');$('#clear').hidden=true;box.hidden=true;document.title='anika’s'
  setTimeout(()=>{if(S.at!='idle')return;clearPicks();draw();$('#shut').classList.add('back')},calm?0:550)}
 // what you didn't tick off is waiting on your next slip
 const clearPicks=()=>{document.querySelectorAll('.dish').forEach(d=>d.setAttribute('aria-pressed',false));mine.clear();fill((S.todo||[]).map(x=>x.t))}
 $('#early').onclick=()=>serve();$('#clear').onclick=()=>over(false)
 const pauseText=()=>{$('#pause').textContent=S.run?'pause':S.ready?'start':'carry on';$('#pause').classList.toggle('go',!!S.ready);$('#early').hidden=!!S.ready}
 $('#pause').onclick=()=>{tick();if(S.at!='study')return;S.run=!S.run;S.ready=false;save();face();pauseText()}
 let sure;$('#cancel').onclick=e=>{const b=e.target;if(b.textContent=='cancel'){b.textContent='really cancel?';sure=setTimeout(()=>b.textContent='cancel',3500);return}clearTimeout(sure);b.textContent='cancel';finish()}
 const list=()=>{const U=$('#todo');U.replaceChildren(...S.todo.map(x=>{const l=document.createElement('li'),b=document.createElement('label'),c=document.createElement('input'),s=document.createElement('span');c.type='checkbox';c.checked=!!x.d;c.onchange=()=>{x.d=c.checked;save()};s.textContent=x.t;b.append(c,s);l.append(b);return l}))
  if(S.todo.length<20){const l=document.createElement('li'),i=document.createElement('input');i.id='more';i.maxLength=90;i.autocomplete='off';i.placeholder=S.todo.length?'add another…':'add something to do…';i.setAttribute('aria-label','Add something to do');const add=()=>{const t=i.value.trim();if(!t)return false;i.value='';S.todo.push({t});save();list();return true}
   i.onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing&&add()){$('#more')?.focus();U.scrollTop=U.scrollHeight}};i.onchange=add;l.append(i);U.append(l)}}
 function draw(){save();const a=S.at;$('#shut').hidden=a!='idle';$('#shut').classList.remove('back');$('#ticket').hidden=a!='study';const f=$('#food');f.hidden=a!='break';$('#clear').hidden=a!='break';f.classList.remove('gone')
  if(a=='idle'){box.hidden=true;document.title='anika’s'}else face()
  if(a=='study'){pauseText();$('#ticket h2').textContent=S.rounds>1?`Session ${S.round} of ${S.rounds}`:'Your order';$('#ticket .what').textContent=names(S.items);list()}
  if(a=='break')f.replaceChildren(...S.food.map((x,i)=>{const g=document.createElement('figure'),c=document.createElement('figcaption');g.style.animationDelay=i*.15+'s';g.innerHTML=`<img src="${PIC(x.n)}" alt="">${HOT.test(x.n)?'<svg class="steam" viewBox="0 0 90 70" aria-hidden="true"><path d="M15 65q-12-16 0-30t0-30"/><path d="M45 65q12-16 0-30t0-30"/><path d="M75 65q-12-16 0-30t0-30"/></svg>':''}`;c.textContent=x.n;g.append(c);return g}))
  place()}
 function place(){const w=innerWidth,h=innerHeight,s=Math.max(w/1600,h/1000),top=parseFloat($('#front').style.top)+FH*s,t=$('#ticket').style,small=w<760
  const tw=Math.min(460,w-24);t.width=tw+'px';t.left=(w-tw)/2+'px';t.top=top+14*s+'px';t.maxHeight=h-top-14*s-(small?46:12)+'px'
  const f=$('#food'),x0=222*s,W0=Math.min(1262*s,w-8,$('#music').classList.contains('small')?w:$('#music').offsetLeft-8)-x0,y0=top+4*s,H0=h-y0-(w<=820?100:58),n=S.food?.length||1;let best=0
  for(let c=1;c<=n;c++)best=Math.max(best,Math.min(W0/c,(H0/Math.ceil(n/c)-20)/.722))
  best=Math.min(best,300*s);f.style.cssText=`left:${x0}px;top:${y0}px;width:${W0}px;height:${H0}px`;[...f.children].forEach(g=>g.style.width=Math.floor(best)-1+'px')}
 addEventListener('resize',place);addEventListener('pagehide',()=>{tick();save()});document.addEventListener('visibilitychange',tick);setInterval(tick,250);
 // hidden tabs get slowed to one tick a minute, a worker doesn't
 try{new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),1000)']))).onmessage=()=>{if(document.hidden)tick()}}catch{}
 setInterval(()=>S.at!='idle'&&save(),5000)
 fill((S.todo||[]).map(x=>x.t));draw()}
