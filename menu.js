// The menu booklet. Circled dishes are ordered in order.js.
// [minutes, break, dishes, {dish number: scribbled note}]
const MENU=[
 [20,2,['Espresso','Iced lemon tea','Masala chai','Iced coffee','Vietnamese iced coffee','Chocolate chunk cookie','Whipped ricotta toast with honey and figs','Bun maska'],{2:'always a good idea',7:'dunk it in the chai!'}],
 [30,5,['Cranberry coffee','Hot chocolate','Cappuccino','Flat white','Iced matcha latte','Banana bread slice','Fresh butter croissant','Chocolate brownie'],{0:'trust us',6:'crumbs guaranteed'}],
 [45,10,['Chilli cheese toast','Brown butter pancakes with berries and maple','Pesto chicken sourdough sandwich','French toast','Avocado toast on sourdough','Blueberry muffin','Scones with jam','Garlic bread with burrata'],{0:'extra chilli? yes',6:'ask for more jam'}],
 [60,15,['Mushroom pasta','Tomato soup and fresh bread','BBQ chicken pizza','Fish and chips','Chicken pot pie','Mac and cheese','Prawn tempura with wasabi mayo','Cherry tomato risotto'],{1:'for rainy days',6:'careful, wasabi'}],
 [90,20,['Cinnamon rolls','Apple pie','Chicken parmigiana with spaghetti','Molten chocolate cake','Blueberry Basque cheesecake','Pineapple tres leches','Coffee walnut cake','Lemon tart'],{0:'smell them baking',4:'worth the wait'}]]
const edge=(w,h,c,r=0)=>`<svg class="edge" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="M3 4Q${w*.3} 1.5 ${w*.6} 3.6T${w-3} 3Q${w-1.6} ${h*.4} ${w-3.4} ${h*.7}T${w-3} ${h-4}Q${w*.6} ${h-1.6} ${w*.35} ${h-3.6}T3 ${h-3}Q1.6 ${h*.6} 3.6 ${h*.35}T3 4Z" fill="${c}" stroke="#2c2428" stroke-width="1.8"/>${r?`<path d="M18 20Q${w*.5} 17.5 ${w-18} 19Q${w-16.5} ${h*.5} ${w-18} ${h-19}Q${w*.5} ${h-17} 18 ${h-18}Q16.5 ${h*.5} 18 20Z" fill="none" stroke="${r}" stroke-width="1.3"/>`:''}</svg>`
const COVER='#8fb0bf',CREAM='#fffaf0',cover=`${edge(430,600,COVER,'#fffaf0')}<div class="label">${edge(250,120,CREAM)}<b>anika’s<small>menu</small></b></div>`
const page=([m,b,d,n],i)=>`${edge(430,600,CREAM)}<h2>${m} minutes</h2><p class="brk">and a ${b} minute break when it arrives</p><ul>${d.map((x,j)=>`<li><button class="dish" aria-pressed="false" data-d="${i}-${j}"><span>${x}<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M62 4C30 0 3 8 3 21C3 34 30 38 56 37C84 36 98 29 97 18C96 7 72 1 40 5"/></svg></span></button>${n[j]?`<i>${n[j]}</i>`:''}</li>`).join('')}</ul>`
const last=`${edge(430,600,CREAM)}<h2>How it works</h2><ol><li>Circle whatever you like.</li><li>The longest dish suggests your times. Change them on your order slip, and write your to do list.</li><li>Study until it’s ready, or tap done if you finish early.</li><li>Every break brings a dish, and the long break brings the rest.</li></ol>`
const P_=[cover,...MENU.map(page),last]
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&family=Reenie+Beanie&display=swap"><style>
#shut{position:fixed;z-index:3;width:150px;height:186px;padding:0;border:0;border-radius:4px;background:none;transform-origin:50% 0;filter:drop-shadow(-5px 7px 4px #2b120a88);transition:translate .2s}#shut:hover{translate:0 -5px}
#shut>div{position:absolute;left:0;top:0;width:430px;height:600px;transform:scale(.349,.31);transform-origin:0 0}
.edge{position:absolute;inset:0;width:100%;height:100%}.label{position:absolute;left:90px;top:180px;width:250px;height:120px;display:grid;place-items:center}.label b{position:relative;font:500 60px/.9 'EB Garamond',Georgia,serif;color:#2f4a57;text-align:center}.label small{display:block;margin-top:5px;font-size:30px;font-weight:400}
#menu{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;overflow:hidden;color:#33292b}#menu::backdrop{background:#3a1f1699}
#book{position:absolute;left:50%;top:50%;width:860px;height:600px;margin:-300px 0 0 -430px;perspective:2400px;transition:transform .7s}
.leaf,.face{position:absolute;width:430px;height:600px}.leaf{left:430px;top:0;transform-style:preserve-3d;transform-origin:0 50%;transition:transform .9s cubic-bezier(.4,.1,.3,1)}.leaf.turned{transform:rotateY(-180deg)}
.face{inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}.face.bk{transform:rotateY(180deg)}
.face:not(:has(.label))::after{content:'';position:absolute;inset:3px;pointer-events:none;background:linear-gradient(90deg,#6b4a3c33,transparent 9%)}.face.bk::after{transform:scaleX(-1)}
#menu h2{position:relative;margin:42px 0 0;text-align:center;font:500 42px/1.1 'EB Garamond',Georgia,serif;color:#3f6475}
#menu .brk{position:relative;margin:4px 0 20px;text-align:center;font:400 18px/1.3 'EB Garamond',Georgia,serif;color:#6b5a55}
#menu ul{position:relative;list-style:none;margin:0;padding:0 20px 0 46px}#menu li{display:flex;align-items:center;gap:20px;min-height:49px}
#menu i{flex:none;font:400 25px/1 'Reenie Beanie',cursive;color:#32617a;transform:rotate(-4deg)}
#menu .dish{padding:4px 0;border:0;border-radius:4px;background:none;text-align:left;white-space:normal;font:400 21px/1.15 'EB Garamond',Georgia,serif}#menu .dish:hover{color:#32617a}
.dish span{position:relative;display:inline-block}.dish svg{position:absolute;inset:-7px -13px;width:calc(100% + 26px);height:calc(100% + 14px);overflow:visible}.dish path{fill:none;stroke:#32617a;stroke-width:2;opacity:0}.dish path{vector-effect:non-scaling-stroke}.dish[aria-pressed=true]{background:none}.dish[aria-pressed=true] path{opacity:1;transition:opacity .25s}
#menu ol{position:relative;margin:44px 0 0;padding:0 50px 0 76px;font:400 24px/1.35 'EB Garamond',Georgia,serif}#menu ol li{display:list-item;min-height:0;margin-bottom:22px;padding-left:6px}
body:has(#menu[open]) #shut,body:has(#menu[open])>nav{visibility:hidden}.leaf{margin-left:-3px}.leaf.turned{margin-left:3px}
#menu nav{bottom:12px}#menu button:disabled{opacity:.4;cursor:default}
@media(prefers-reduced-motion:reduce){#book,.leaf,.dish path{transition:none!important}}</style>`)
document.body.insertAdjacentHTML('beforeend',`<button id="shut" aria-label="Open the menu"><div>${cover}</div></button><dialog id="menu" aria-label="anika’s menu"><div id="book">${[0,1,2].map(i=>`<div class="leaf"><div class="face">${P_[2*i]}</div><div class="face bk">${P_[2*i+1]}</div></div>`).join('')}<div class="leaf"><div class="face">${P_[6]}</div></div></div><nav><button id="back" aria-label="Previous page">←</button><button id="close">close</button><button id="order" class="go" disabled>done</button><button id="next" aria-label="Next page">→</button></nav></dialog>`)
{const M=$('#menu'),leaves=[...document.querySelectorAll('.leaf')],faces=[...document.querySelectorAll('.face')];let pg=0   // pg: 0 = cover, 1–6 = pages
 const one=()=>innerWidth<760
 const draw=()=>{const sp=Math.ceil(pg/2),w=one()?430:860,k=Math.min((innerWidth-28)/w,(innerHeight-150)/600,1.35)
  const x=pg==0?-215:one()?(pg%2?215:-215):0;$('#book').style.transform=`translateY(4px) scale(${k}) translateX(${x}px)`
  leaves.forEach((l,i)=>{l.classList.toggle('turned',i<sp);l.style.zIndex=i<sp?i+1:9-i});faces.forEach((f,i)=>f.inert=one()?i!=pg:Math.ceil(i/2)!=sp||!pg)
  $('#back').disabled=pg<=1;$('#next').disabled=one()?pg>=6:sp>=3}
 const turn=d=>{const to=one()?pg+d:(Math.ceil(pg/2)+d)*2-1;if(to>=1&&to<=6){pg=to;draw()}}
 $('#shut').onclick=()=>{pg=0;draw();M.showModal();$('#close').focus();setTimeout(()=>{if(pg==0){pg=1;draw()}},calm?0:350)}
 $('#close').onclick=()=>M.close();$('#back').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1)
 M.onkeydown=e=>{if(e.key=='ArrowRight')turn(1);if(e.key=='ArrowLeft')turn(-1)}
 M.onclick=e=>{if(e.target==M)return M.close();const b=e.target.closest('.dish');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true')}
 const place=()=>{const w=innerWidth,s=Math.max(w/1600,innerHeight/1000),b=$('#shut').style,top=parseFloat($('#front').style.top)+FH*s;b.left=Math.max(w/2,325*s)-75+'px';b.top=top+24*s+'px';b.transform=`scale(${s}) rotate(-3deg)`;draw()}
 addEventListener('resize',place);place()}
