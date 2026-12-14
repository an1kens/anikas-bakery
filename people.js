// The café crowd: twelve original people, drawn as fine-line fashion sketches with arms and heads that move.
// Each person = body (behind the table) + front (things on the table, arms) + walk. (0,0) is the table's edge in front of them.
const INK='#2c2428', R=Math.PI/180
let css='', uid=0
const P=(d,c,w=1.7,x='')=>`<path d="${d}" fill="#fffdf8"/><path d="${d}" fill="${c}" transform="translate(-.9 .9)"/><path d="${d}" fill="url(#marker)"/>${x}<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}"/>`
const L=(d,w=1.4,c=INK,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`
const F=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`
const at=(x,y,s,a=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`
const anim=(frames,dur,ease='ease-in-out',delay=0)=>{const n='k'+uid++;css+=`@keyframes ${n}{${frames}}`;return `animation:${n} ${dur}s ${ease} ${delay}s infinite`}
// ---- arms: give the hand's path, the shoulder and elbow work themselves out
const limb=(len,a,b,c)=>{const d=`M0 ${-a}Q${len*.5} ${-a-1} ${len} ${-b}A${b} ${b} 0 0 1 ${len} ${b}Q${len*.45} ${a+.6} 0 ${a}A${a} ${a} 0 0 1 0 ${-a}Z`;const e=`M0 ${-a}Q${len*.5} ${-a-1} ${len} ${-b}A${b} ${b} 0 0 1 ${len} ${b}Q${len*.45} ${a+.6} 0 ${a}`
  return `<path d="${d}" fill="${c}"/>`+L(`M${len*.2} ${a*.42}Q${len*.55} ${a*.6} ${len*.9} ${b*.45}`,a*.55,'#2c2428',.07)+L(e,1.6)}
const HAND=c=>P('M-3-4.2C4-5.6 9-5.4 14-4C19-3.2 24-1.6 25 .2C24.6 2 20 2 15 2.8C9 5 3 5.2-3 4.2Z',c,1.4)+L('M13-1L23 .2M12 1.2L19 1.6',1)+L('M4-4.4C7-9 11-9.4 13-7.4C11-6 9-5.4 8-4.6',1.3)
function arm(side,keys,dur,o){
  const l1=o.l1||71,l2=o.l2||65,sx=side*(o.sh||35),sy=o.sy||-124; let sg=0,p1=null,p2=null
  const K=keys.map(([t,x,y,w=0])=>{let dx=x-sx,dy=y-sy,d=Math.min(Math.hypot(dx,dy),l1+l2-1);const a=Math.atan2(dy,dx),b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d))
    if(!sg)sg=Math.cos(a+b)*side>Math.cos(a-b)*side?1:-1
    let u=(a+sg*b)/R;const ex=l1*Math.cos(u*R),ey=l1*Math.sin(u*R);let f=Math.atan2(dy-ey,dx-ex)/R-u
    while(p1!=null&&u-p1>180)u-=360;while(p1!=null&&u-p1<-180)u+=360;f=((f+540)%360)-180;while(p2!=null&&f-p2>180)f-=360;while(p2!=null&&f-p2<-180)f+=360;p1=u;p2=f;return[t,u,f,w-u-f]})
  const j=i=>dur&&K.length>1?anim(K.map(k=>`${k[0]}%{transform:rotate(${k[i].toFixed(1)}deg)}`).join(''),dur,'ease-in-out',o.delay||0):''
  const st=i=>`style="transform:rotate(${K[0][i].toFixed(1)}deg);${j(i)}"`
  const up=o.up||o.skin,fo=o.fore||o.skin,w=o.up?2:0,v=o.fore?1.8:0
  const hand=(o.under||'')+at(0,0,HAND(o.skin),o.ha||0,o.hf?1:1)+(o.prop||'')
  return `<g transform="translate(${sx} ${sy})"><g ${st(1)}>${limb(l1,7.4+w,6+w,up)}<circle cx="-1" r="${6.7+w}" fill="${up}"/>${o.cap?P('M-9-10C4-13 14-11 '+(o.cap)+'-9L'+(o.cap+2)+' 9C14 11 2 11-8 9Z',o.capc,1.4)+`<circle cx="-4" r="9.4" fill="${o.capc}"/>`:''}<g transform="translate(${l1} 0)"><g ${st(2)}>${limb(l2,5.8+v,4.2+v,fo)}<circle r="${5.1+v}" fill="${fo}"/>${o.fore?L(`M${l2-2} ${-5.6-v}L${l2} ${5.6+v}`,1.4):''}<g transform="translate(${l2} 0)"><g ${st(3)}>${hand}</g></g></g></g></g></g>`}
// ---- faces
function face(o){const k=o.look??1,s=o.skin,bl=o.blush||'#ee8b83',y=o.dy||0
  let h=P('M-26-8C-27-40 27-40 26-8C26.5 10 18 26 6 33C2 35-2 35-6 33C-18 26-26.5 10-26-8Z',s)
  h+=`<ellipse cx="${-14+k*3}" cy="${10+y}" rx="8" ry="5.4" fill="${bl}" opacity=".42"/><ellipse cx="${15+k*3}" cy="${10+y}" rx="7.4" ry="5.2" fill="${bl}" opacity=".42"/>`
  const eye=(x,w)=>o.eyes=='down'?L(`M${x-6*w} ${y}Q${x} ${5+y} ${x+6*w} ${y}`,1.9)+L(`M${x-5*w} ${2+y}l-2.4 2.6M${x-1} ${4+y}l-.8 3.2M${x+4*w} ${3+y}l1.6 3`,1):
    o.eyes=='happy'?L(`M${x-6*w} ${2+y}Q${x} ${-5+y} ${x+6*w} ${2+y}`,2)+L(`M${x+6*w} ${2+y}l2.6-1.6`,1.2):
    `<g class="blink" style="transform-origin:${x}px ${y}px;animation-delay:-${(uid++*1.37)%5}s">${F(`M${x-6*w} ${1+y}Q${x} ${-7.4+y} ${x+6.4*w} ${y}Q${x} ${6+y} ${x-6*w} ${1+y}Z`,'#fffefb')}<ellipse cx="${x+k*1.1}" cy="${y-.2}" rx="3" ry="3.9" fill="${o.iris||'#4a3026'}"/><circle cx="${x+k*1.1+.8}" cy="${y-1.3}" r=".8" fill="#fff"/>${L(`M${x-6.4*w} ${1.4+y}Q${x-1} ${-8+y} ${x+6.6*w} ${-.4+y}`,2)+(o.man?'':L(`M${x+(k>0?6.4:6.4)*w} ${-.4+y}l3-2.6M${x-6*w} ${1+y}l-2.4-1.8`,1.2))}</g>`
  const a=-9.5+k*3.6,b=10+k*3.6,br=o.br||0
  h+=eye(a,k>0?.94:1)+eye(b,k>0?1:.94)
  h+=L(`M${a-7} ${-9+y+br}Q${a-1} ${-13.5+y} ${a+6} ${-10.5+y-br}`,o.man?2.3:1.6,o.bc||'#4a332c')+L(`M${b-6} ${-10.5+y-br}Q${b+1} ${-13.5+y} ${b+7} ${-9+y+br}`,o.man?2.3:1.6,o.bc||'#4a332c')
  h+=L(`M${k*5} ${4+y}q${k*3.6} 5.4 ${k*.4} 6.4`,1.2); const m=k*3.4,my=19+y*.7,lc=o.lip||'#c9505c'
  h+=o.mouth=='laugh'?F(`M${m-8} ${my-2}Q${m} ${my+.6} ${m+8} ${my-2}Q${m+6} ${my+8} ${m} ${my+8}Q${m-6} ${my+8} ${m-8} ${my-2}Z`,'#7e2630')+F(`M${m-6.6} ${my-1.2}Q${m} ${my+1} ${m+6.6} ${my-1.2}L${m+5} ${my+2}Q${m} ${my+3.2} ${m-5} ${my+2}Z`,'#fffdf8')+L(`M${m-8.4} ${my-2.2}Q${m} ${my+.6} ${m+8.4} ${my-2.2}Q${m+6} ${my+8.4} ${m} ${my+8.4}Q${m-6} ${my+8.4} ${m-8.4} ${my-2.2}Z`,1.5,lc)
   :o.man?L(`M${m-6.5} ${my}Q${m} ${my+(o.mouth=='sad'?-2:3)} ${m+7} ${my-1}`,1.6,'#8c4a42')
   :F(`M${m-6.6} ${my}Q${m-3} ${my-3.4} ${m} ${my-1.6}Q${m+3} ${my-3.4} ${m+6.6} ${my}Q${m} ${my+6.6} ${m-6.6} ${my}Z`,lc)+L(o.mouth=='sad'?`M${m-7.4} ${my+1}Q${m} ${my-1.6} ${m+7.4} ${my+1}`:`M${m-8} ${my-1}Q${m} ${my+2.2} ${m+8} ${my-1}`,1.1,'#7e2630')
  if(o.bindi)h+=`<circle cx="${k*3}" cy="-15" r="2" fill="#b3202c"/>`
  if(o.glasses)h+=`<g fill="rgba(255,255,255,.1)" stroke="${o.glasses}" stroke-width="1.7"><ellipse cx="${a}" cy="${y}" rx="9.6" ry="8.6"/><ellipse cx="${b}" cy="${y}" rx="9.6" ry="8.6"/><path fill="none" d="M${a+9.4} ${y-1}q${(b-a-19)/2}-2.6 ${b-a-18.8} 0"/></g>`
  return h}
const HX=-203
function head(o){const g=(o.back||'')+(o.ears===0?'':'')+face(o)+o.front+(o.over||'');const t=o.tilt||0
  const a=o.nod?anim(o.nod.map(([p,r,x=0,y=0])=>`${p}%{transform:translate(${x}px,${y}px) rotate(${t+r}deg)}`).join(''),o.nodt||6):''
  return `<g transform="translate(${o.hx||0} ${HX+(o.hy||0)})"><g style="transform-origin:0 34px;transform:rotate(${t}deg);${a}">${g}</g></g>`}
// ---- bodies
const neck=(s,hx=0)=>P(`M${-7+hx*.8}-180C-7.6-166-8-156-13-148C-8-132 8-132 13-148C8-156 7.6-166 ${7+hx*.8}-180Z`,s,1.6)+L('M-12-139q6 5 10 4M12-139q-6 5-10 4',1,INK,.55)
const TORSO='M-11-149C-18-142-30-139-39-131C-43-112-34-84-28-58C-25-36-30-8-34 42L34 42C30-8 25-36 28-58C34-84 43-112 39-131C30-139 18-142 11-149'
const tee=(c,n='Q0-140-11-149Z',x='')=>P(TORSO+n,c,1.7,x)
const bust=L('M-20-92q8 9 17 5M20-92q-8 9-17 5',1,INK,.4)
const folds=L('M-27-52q10 5 18 3M26-44q-8 6-16 5M-29-22q7 4 13 3',1,INK,.45)
// ---- legs for walking (they swing from the hip)
const THIGH=anim('0%{transform:rotate(66deg)}50%{transform:rotate(112deg)}100%{transform:rotate(66deg)}',1.04),SHIN=anim('0%{transform:rotate(6deg)}25%{transform:rotate(4deg)}50%{transform:rotate(14deg)}75%{transform:rotate(54deg)}100%{transform:rotate(6deg)}',1.04)
const leg=(c,skin,shoe,late,hem=1)=>{const d=late?';animation-delay:-.52s':'';return `<g transform="translate(${late?-7:8} 34)"><g style="${THIGH}${d}">${limb(78,12.5,8,c)}<g transform="translate(78 0)"><g style="${SHIN}${d}">${limb(76,7.6,4.6,hem<1?skin:c)}${hem<1?P(`M-4-9Q${76*hem*.5}-9 ${76*hem}-7L${76*hem} 7Q${76*hem*.5} 8-4 8Z`,c,1.5):''}<circle r="6.6" fill="${c}"/>${at(78,0,shoe,-90)}</g></g></g></g>`}
const FLAT=c=>P('M-7-5C-3-1 3-2 7-5C12 0 20 3 25 6C25 9 20 9.5 14 9.5L-7 9C-9 4-9-1-7-5Z',c,1.5), HEEL=c=>P('M-7-5C-3 0 3-1 7-4C12 1 19 6 25 8C25 10.5 18 10.5 13 9.5C7 8 1 5-4 5L-6 11L-8 11C-9 5-9 0-7-5Z',c,1.5)
const swing=(side,o)=>arm(side,[[0,side*46-16,-4,80],[50,side*46+20,-6,40],[100,side*46-16,-4,80]],1.04,{...o,ha:side<0?20:20,delay:side<0?0:-.52})
// ---- things
const cupUp=(c='#fffaf2',d='#7a4a2c')=>at(13,-4,P('M-11-11C-11 4-6 10 0 10C6 10 11 4 11-11Z',c,1.5)+`<ellipse cy="-11" rx="11" ry="3.2" fill="${d}" stroke="${INK}" stroke-width="1.3"/>`+L('M11-7q8 0 6 7q-2 4-8 3',1.5))
const saucer=(x,y)=>at(x,y,P('M-19 0A19 5 0 1 0 19 0A19 5 0 1 0-19 0Z','#e7eef0',1.4)),cup=(x,y,c,d)=>saucer(x,y+9)+at(x-13,y+1,cupUp(c,d))
const glass=(c,foam)=>P('M-11-36L11-36L8 8C4 10-4 10-8 8Z','#f3f7ef',1.5)+F('M-9.4-25L9.4-25L7.4 6C4 8-4 8-7.4 6Z',c)+(foam?F('M-9.4-25L9.4-25L9-17Q0-13-9-17Z',foam):'')+L('M-5-22l6-1l1 6l-6 1zM1-13l5-1l1 5l-5 1z',1,'#fffdf8',.9)
const plate=(x,y,s,w=27)=>at(x,y,P(`M${-w} 0A${w} ${w*.24} 0 1 0 ${w} 0A${w} ${w*.24} 0 1 0 ${-w} 0Z`,'#eef2f2',1.4)+s)
const paper=(x,y,c='#fffdf8',w=52)=>at(x,y,P(`M${-w/2}-8L${w/2-3}-11L${w/2+6} 8L${-w/2+7} 11Z`,c,1.4)), book=(x,y,c)=>at(x,y,P('M-32-5Q-16-13 0-6Q16-13 32-5L36 10Q18 3 1 10Q-18 3-36 10Z','#fffdf8',1.5)+L('M0-6L1 10M-25-3Q-14-7-6-3M-27 3Q-15-1-6 3M8-4Q17-8 25-4M8 2Q18-2 27 2',1,INK,.55)+L('M-36 11.5Q-18 5 1 12Q18 5 36 11.5',2.4,c))
const pen=(c,l=26)=>at(14,0,L(`M-5 6L${9} ${-l}`,4,INK)+L(`M-4.6 5L8.6 ${-l+1}`,2.2,c))
const gold='#cf9a35',hoop=(x,y,r=6)=>`<ellipse cx="${x}" cy="${y}" rx="${r*.75}" ry="${r}" fill="none" stroke="${gold}" stroke-width="2"/>`,stud=(x,y,c=gold)=>`<circle cx="${x}" cy="${y}" r="2.7" fill="${c}" stroke="${INK}" stroke-width=".8"/>`
const strands=(d,c='#fff',o=.28)=>L(d,1.5,c,o)
const CROWN='M-27-2C-33-38-12-46 2-45C22-44 32-28 27-2C25-17 15-27 1-29C-13-27-24-17-27-2Z'
const write=(x,y,n=6)=>[...Array(n+1)].map((_,i)=>[i*100/n|0,x+(i%n)*4-8,y+(i%2?-2.5:1.5),0])
// ---- the twelve
const WHO={
 med(){const s='#d9a27e',h='#4b2f27',c='#f5ead6',t='#9dbfa6';return{
  torso:neck(s)+tee(t,'L0-120L-11-149Z')+P('M-11-149L0-120L11-149L8-150L0-132L-8-150Z','#b9d3bd',1.3)+P('M-13-147C-20-142-32-139-41-131C-46-100-36-60-36 42L-13 42C-12-20-10-80-13-147ZM13-147C20-142 32-139 41-131C46-100 36-60 36 42L13 42C12-20 10-80 13-147Z',c)+folds,
  head:p=>head({skin:s,look:1,dy:p?0:5,eyes:p?'open':'down',tilt:p?2:-4,lip:'#c8676a',nod:p?null:[[0,0],[42,2],[62,13,2,5],[74,15,2,7],[77,-5],[84,0],[100,0]],nodt:9,
   back:P('M4-40C-12-52-8-74 10-72C28-72 32-50 16-40Z',h)+strands('M-1-54q10-14 20-2M2-46q10 6 16-4')+L('M-16-66L32-48',4,INK)+L('M-15-65.6L31-48.4',2.2,'#e0a63c'),front:P(CROWN,h)+L('M-24-8q-6 14-3 26M25-8q6 12 3 24M-4-70q-8-6-6-12M22-64q8-4 8-10',1.4,h)+strands('M-18-24q12-14 30-12'),over:stud(-25,14)}),
  acts:arm(-1,[[0,-25,-176,-60]],0,{skin:s,up:c,fore:c,l1:66,l2:66}).replace(/$/,'')+arm(1,write(22,2),1.6,{skin:s,up:c,fore:c,ha:170,prop:at(-26,0,pen('#e0a63c'))}),
  things:paper(4,8)+at(-58,12,[0,1,2].map(i=>at(i*3,-i*3,P('M-17-5L14-7L18 5L-13 7Z',['#f7dfa0','#f3c2c0','#cfe3ea'][i],1.3))).join(''))+cup(78,6)+L('M-12 4l20-1.4M-10 8l26-1.6',1,'#5d7f93'),
  zzz:1,walk:[c,s,t],legs:p=>leg(t,s,FLAT('#fffaf2'),1)+leg(t,s,FLAT('#fffaf2'),0)}},
 pilates(){const s='#efc3a3',h='#5a382a',c='#f6b7c8';return{
  torso:neck(s)+tee(s)+P('M-25-143C-28-118-38-112-35-92C-31-78-28-64-27-40L27-40C28-64 31-78 35-92C38-112 28-118 25-143L19-142C18-122 10-114 0-113C-10-114-18-122-19-142Z',c)+P('M-27-34C-30-8-32 10-34 42L34 42C32 10 30-8 27-34Z',c)+bust+L('M-4-34q4 3 8 0',1),
  head:p=>head({skin:s,look:-1,eyes:p?'open':'happy',tilt:3,lip:'#d9607a',nod:p?null:[[0,0],[30,-2],[46,4,-3,2],[66,4,-3,2],[82,-3],[100,0]],nodt:8,
   back:P('M16-36C34-58 60-44 60-14C60 14 46 34 56 62C38 54 30 30 36 8C40-10 34-24 18-26Z',h)+strands('M30-40q22 8 20 40q-6 26-2 44M26-34q18 10 16 36'),front:P(CROWN,h)+strands('M-20-20q14-18 38-16M-12-32q14-8 30 0')+P('M17-40q8-2 9 8q-5 5-11 0Z',c,1.3),over:hoop(-26,15)}),
  acts:arm(-1,[[0,-46,-2],[28,-46,-2],[46,-14,-158],[66,-14,-158],[84,-46,-2],[100,-46,-2]],8,{skin:s,ha:-8,under:at(14,-4,L('M2-30L10-62',3.6,INK)+L('M2-30L10-62',2,'#fff0f3')+glass('#9cbf6a','#f3f1df'))})+arm(1,[[0,20,4,10]],0,{skin:s,ha:165}),
  things:at(12,10,P('M-28-8L24-12L32 8L-21 12Z','#f3a9bd',1.4)+L('M-18-9l7 20',1)+F('M4-3c2-4 7-2 5 2l-5 4l-5-3c-2-4 3-6 5-3z','#fffdf8'))+at(74,8,P('M-15-6L12-8L16 4L-11 6Z','#fffaf2',1.3)),
  walk:[null,s,null],bag:at(-30,-60,P('M-9-58C-3-62 5-62 9-58L9 62C4 66-4 66-9 62Z','#cdb0dc')+`<ellipse cy="-58" rx="9" ry="4" fill="#e3cfee" stroke="${INK}" stroke-width="1.4"/>`+L('M-9-26L9-26M-9 28L9 28',1.6,'#8d6aa3'),14),legs:()=>leg(c,s,FLAT('#fffaf2'),1)+leg(c,s,FLAT('#fffaf2'),0)}},
 heart(){const s='#f6d3ba',h='#b07a45',c='#cdbfe3';return{
  torso:P('M-24-36C-30 6-30 18-34 42L34 42C30 18 30 6 24-36Z','#8ea3c4')+neck(s)+tee(s)+P('M-41-122C-30-114-10-108 12-114C24-118 33-128 41-133C50-110 40-70 38-24C36-8 30-2 0-2C-30-2-38-8-40-26C-42-70-48-100-41-122Z',c)+L('M-38-12Q0-2 37-13M-30-8l1 6M-18-5v5M-6-4v5M6-4v5M18-5v5M29-8l-1 6',1,INK,.5)+L('M-24-70q10 6 20 2M14-60q8 4 16 0',1,INK,.4)+L('M-36-124Q0-104 38-130',1.2,INK,.35),
  head:p=>head({skin:s,look:1,dy:p?0:5,eyes:p?'open':'down',mouth:'sad',tilt:7,lip:'#cf7d80',iris:'#5f7f8f',br:-1.6,bc:'#8a5c34',nod:p?null:[[0,0],[50,0],[62,-9,0,-3],[76,-9,0,-3],[88,2],[100,0]],nodt:11,
   back:P('M-22-30C-46-10-36 24-48 48C-54 70-44 92-34 98C-30 78-22 56-12 26L12 26C24 56 38 74 40 96C52 78 46 60 44 44C36 18 46-12 22-30Z',h),front:P('M-27 6C-34-28-22-46 0-46C24-46 34-26 28 8C30-8 22-24 3-34C-10-28-25-16-27 6Z',h)+strands('M3-34q16 8 20 24M1-40q-18 4-22 24M-34 20q-8 24-6 48M38 22q6 20 4 42','#fff',.35)}),
  acts:arm(-1,[[0,-12,-6,8]],0,{skin:s,up:c,fore:c,ha:-60,prop:at(16,-20,P('M-10-17L9-19L12 14L-7 16Z','#3c3742',1.4)+F('M-7.4-14L7-15.6L9.4 11L-5 12.4Z','#cfe7ee')+`<g style="${anim('0%,100%{opacity:1}50%{opacity:.15}',1.2)}"><circle cx="-2" cy="-1" r="1.5" fill="#7d8b95"/><circle cx="2" cy="-1.4" r="1.5" fill="#7d8b95"/><circle cx="6" cy="-1.8" r="1.5" fill="#7d8b95"/></g>`)})
   +arm(1,[[0,22,-12],[20,20,-26],[26,22,-10],[45,20,-26],[51,22,-10],[100,22,-12]],4,{skin:s,up:c,fore:c,ha:200}),
  things:plate(74,10,P('M-18-2C-18-8 18-8 18-2C18 3-18 3-18-2Z','#e8b068',1.3)+P('M-17-8C-17-14 17-14 17-8C17-3-17-3-17-8Z','#f0c27c',1.3)+P('M-16-14C-16-20 16-20 16-14C16-9-16-9-16-14Z','#e8b068',1.3)+F('M-5-17l9-1l1 4l-9 1z','#fff3b8')+`<circle cx="9" cy="-19" r="3.4" fill="#c94f63" stroke="${INK}"/>`)+at(-66,8,P('M-11-3q5-9 11-2q6-7 11 1q-3 9-11 8q-9 1-11-7z','#fffdf8',1.2)),
  walk:[c,s,c],legs:()=>leg('#8ea3c4',s,FLAT('#f2efe9'),1)+leg('#8ea3c4',s,FLAT('#f2efe9'),0)}},
 curly(){const s='#8d5638',h='#34211d',c='#f5d27a';const curl=(rx,ry,cy,n,a=0)=>{let d='';for(let i=0;i<=n;i++){const t=i/n*6.283+a,x=rx*Math.cos(t),y=cy+ry*Math.sin(t);d+=i?`A${rx*.3} ${ry*.3} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`:`M${x.toFixed(1)} ${y.toFixed(1)}`}return d+'Z'};return{
  torso:neck(s)+tee(s)+P('M-8-150C-16-130-38-112-36-92C-33-74-28-60-27-46C-30-12-31 10-35 42L35 42C31 10 30-12 27-46C28-60 33-74 36-92C38-112 16-130 8-150C4-140-4-140-8-150Z',c)+L('M-27-46Q0-40 27-46M-5-136q4 14 2 24M6-136q-2 12 0 22M-14-36q-6 34-8 74M10-36q4 34 8 74',1,INK,.45),
  head:p=>head({skin:s,look:1,eyes:p?'open':'happy',mouth:'laugh',lip:'#c43f4b',blush:'#d8604f',tilt:-5,bc:'#22130f',nod:p?null:[[0,0],[12,-7],[18,-3],[24,-8],[30,-3],[36,-7],[50,2],[100,0]],nodt:6,
   back:P(curl(52,46,-17,13),h)+L('M-40-26q4-10 12-8M38-30q-6-8-13-4M-42 4q8-4 12 4M40 6q-9-4-11 5M-18-48q8-6 15 1M14-50q8 0 10 7',1.6,'#7d5244',.8),front:P('M-27-2C-34-20-28-38-12-38C-4-46 12-44 16-38C30-36 33-18 27-2C25-12 20-16 15-18C10-26 3-24 0-20C-6-26-13-22-15-17C-21-15-25-10-27-2Z',h)+L('M-16-30q6-5 11 0M6-33q8-2 12 5',1.5,'#7d5244',.8),over:hoop(-25,20,9)+hoop(28,20,9)}),
  acts:arm(-1,[[0,-34,0,10]],0,{skin:s,ha:8})+arm(1,[[0,78,-128,-20],[16,90,-146,-35],[32,70,-122,-5],[48,88,-142,-35],[66,56,-92,10],[82,76,-124,-20],[100,78,-128,-20]],5,{skin:s,ha:-45}),
  things:cup(-72,4,'#f7d9d0')+plate(30,10,P('M-18 0C-20-12-10-17 0-17C11-17 20-11 18 0C8 3-8 3-18 0Z','#e6b168',1.4)+L('M-8-11l3 3M2-12l1 4M9-9l-2 3',1.2,'#fff6dd')),
  walk:[null,s,null],legs:()=>leg(s,s,HEEL('#c4503c'),1)+leg(s,s,HEEL('#c4503c'),0)+`<g style="transform-origin:0 30px;${anim('0%,100%{transform:skewX(4deg)}50%{transform:skewX(-4deg)}',1.04)}">${P('M-34 28C-40 70-48 104-54 138Q-27 148 0 140Q27 148 54 138C48 104 40 70 34 28Z',c)}${L('M-16 36q-6 50-14 100M4 36q2 50 2 100M20 36q8 50 18 98',1,INK,.4)}</g>`}},
 law(){const s='#f3cdb0',h='#2a2128',c='#42527e';return{
  torso:neck(s)+tee('#fffaf2','L0-112L-11-149Z')+P('M-12-149C-20-142-32-140-42-131C-46-100-34-64-30-44C-32-10-34 10-37 42L-2 42L-2-66ZM12-149C20-142 32-140 42-131C46-100 34-64 30-44C32-10 34 10 37 42L2 42L-2-66Z',c)+P('M-12-149L-20-128L-12-122L-16-116L-2-66L-2-84C-5-110-10-130-10-146ZM12-149L20-128L12-122L16-116L-2-66L2-90C6-110 10-130 10-146Z','#5d6e9e',1.4)+`<circle cx="4" cy="-46" r="2.2" fill="${gold}"/><circle cx="4" cy="-28" r="2.2" fill="${gold}"/>`+L('M14-22l14-3',1.3),
  head:p=>head({skin:s,look:-1,dy:p?0:5,eyes:p?'open':'down',tilt:-3,lip:'#b93a48',glasses:'#8a3b3b',nod:p?null:[[0,0],[55,3],[66,-8,2,-3],[80,-8,2,-3],[90,0],[100,0]],nodt:10,
   back:P('M-24-30C-42-10-38 14-35 27C-20 34-14 22-10 16L12 16C15 24 20 34 36 27C39 12 42-10 24-30Z',h),front:P('M-30 22C-38-16-28-47 2-47C32-47 38-16 30 22C26 24 23 16 23-4C14-10 4-16-4-17C-12-15-19-10-23-5C-23 14-26 24-30 22Z',h)+strands('M-26 8q-5-26 8-40M27 8q5-26-8-40M-8-38q10-5 20 0'),over:stud(-24,18,'#fffaf0')}),
  acts:arm(-1,[[0,-28,4,5]],0,{skin:s,up:c,fore:c})+arm(1,[[0,4,0],[40,42,-3],[50,4,6],[90,42,3],[100,4,0]],3.6,{skin:s,up:c,fore:c,ha:175,prop:at(-28,0,at(14,0,L('M-5 6L8-20',8,INK)+L('M-4.6 5L7.6-19',5.4,'#f08fb0')+L('M-5 6l-1 3',3,'#f3dc55')))}),
  things:at(8,9,P('M-40-9L40-13L48 9L-32 13Z','#fffdf8',1.4)+L('M-31-6l62-3.4M-28 0l62-3.4M-26 6l62-3.4',4.4,'#f6e36c',.95)+L('M-31-6l62-3.4M-28 0l62-3.4M-26 6l62-3.4',.9,INK,.5))+at(76,8,['#9ccf8a','#f3ae62','#8fc9e0'].map((q,i)=>L(`M${i*7-8} ${-9+i}l3 19`,6.4,INK)+L(`M${i*7-8} ${-9+i}l3 19`,4,q)).join('')),
  walk:[c,s,c],legs:()=>leg(c,s,HEEL('#2c2428'),1)+leg(c,s,HEEL('#2c2428'),0)}},
 asha(){const s='#c08a62',h='#c9c4c8',c='#4f9a80',b='#b9435f';return{
  torso:neck(s)+tee(b,'C6-128-6-128-11-149Z')+P('M-12-148C-24-142-34-139-41-130C-42-104-35-80-30-58C-28-30-32 0-36 42L36 42C31 8 28-20 27-46C16-66-2-100-12-148Z',c)+L('M-12-148C-2-100 16-66 27-46',4,gold)+L('M-12-148C-2-100 16-66 27-46',1,INK,.6)+L('M-30-126C-22-90-4-60 24-30M-36-112C-28-76-12-44 26-10',1,INK,.4),
  head:p=>head({skin:s,look:-1,dy:p?0:5,eyes:p?'open':'down',tilt:2,lip:'#a63a45',blush:'#d9705c',glasses:gold,bindi:1,bc:'#8a8086',nod:p?null:[[0,0],[40,2],[50,-11,4,-4],[70,-11,4,-4],[82,2],[100,0]],nodt:12,
   back:P('M14-8C30-22 50-12 48 6C46 22 26 24 16 14Z',h)+[[26,-14],[37,-15],[46,-7],[49,4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fffaf2" stroke="${INK}" stroke-width="1.1"/><circle cx="${x}" cy="${y}" r="1.4" fill="${gold}"/>`).join(''),front:P(CROWN,h)+strands('M-21-18q12-20 36-16M-10-34q14-8 30 4','#fff',.7),over:stud(-25,16)}),
  acts:arm(-1,[[0,-28,4,5]],0,{skin:s,cap:34,capc:b})+arm(1,write(20,2,8),2.6,{skin:s,cap:34,capc:b,ha:172,prop:at(-27,0,pen('#3f6fb0'))+''}),
  things:at(2,9,P('M-34-9L32-13L40 9L-27 13Z','#fffdf8',1.4)+[0,1,2,3,4,5,6,7,8].map(i=>F(`M${-24+(i%5)*11+(i>4?5:0)} ${-7+(i>4?8:0)-(i%5)*.6}l8-.5l1.4 5l-8 .5z`,i%3?'#2c2428':'#fff',i%3?.85:0)).join(''))+cup(-70,4,'#f6dfc8','#b9814f'),
  sari:c,trim:gold,walk:[null,s,null,b]}},
 meera(){const s='#a06a47',h='#8d8489',c='#e79a4f',b='#8c3560';return{
  torso:neck(s,3)+tee(b,'C6-128-6-128-11-149Z')+P('M12-148C24-142 34-139 41-130C42-104 35-80 30-58C28-30 32 0 36 42L-36 42C-31 8-28-20-27-46C-16-66 2-100 12-148Z',c)+L('M12-148C2-100-16-66-27-46',4.4,b)+L('M30-126C22-90 4-60-24-30M36-112C28-76 12-44-26-10',1,INK,.4)+[[18,-96],[26,-70],[6,-50],[22,-36],[-6,-20],[14,-8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff0c8"/>`).join('')+[...Array(9)].map((_,i)=>`<circle cx="${-12+i*3}" cy="${-143+Math.sin(i/8*Math.PI)*9}" r="2.3" fill="#fffaf2" stroke="${INK}" stroke-width=".7"/>`).join(''),
  head:p=>head({hx:3,skin:s,look:1,eyes:p?'open':'open',mouth:'smile',tilt:4,lip:'#b23650',blush:'#c95f4c',bindi:1,bc:'#4a3f43',nod:p?null:[[0,0],[34,0],[48,-3,0,1],[64,-3,0,1],[78,7,-2,0],[92,7,-2,0],[100,0]],nodt:9,
   back:P('M-20-30C-42-16-42 12-30 20L30 20C40 8 42-18 20-32Z',h),front:P('M-28 14C-38-20-24-48 4-47C32-46 38-16 29 14C26 10 27-6 20-16C10-22 4-30 2-34C-6-24-20-18-23-6C-24 4-24 12-28 14Z',h)+strands('M2-40q-18 6-24 24M4-41q18 4 24 26M-30 2q-2-14 6-24','#fff',.5),over:stud(-26,17,'#fffaf2')+stud(28,17,'#fffaf2')}),
  acts:arm(1,[[0,36,0],[34,36,0],[48,18,-160],[64,18,-160],[78,36,0],[100,36,0]],9,{skin:s,cap:34,capc:b,ha:176,under:at(-27,0,cupUp('#f6dfc8','#b9814f'))})+arm(-1,[[0,-24,4,5]],0,{skin:s,cap:34,capc:b}),
  things:saucer(26,12)+plate(-58,10,P('M-19 0C-20-11-10-15 0-15C10-15 20-11 19 0C8 3-8 3-19 0Z','#dd9a4c',1.4)+L('M-19-3Q0 1 19-3',3.4,'#fff0b8')+L('M-10-10q8-3 14-1',1.4,'#fff',.6)),
  sari:c,trim:b,walk:[null,s,null,b]}},
 fin(){const s='#efc4a0',h='#6a432a',c='#3d4c72',M={sh:43,sy:-128,l1:74,l2:67};return{
  torso:`<g transform="scale(1.17 1)">${neck(s)}</g>`+P('M-12-150L0-112L12-150L22-144L20 42L-20 42L-22-144Z','#f3f7fa',1.5)+P('M-3.6-128L3.6-128L6.4-70L0-60L-6.4-70Z','#b4515f',1.4)+P('M-14-150C-24-143-38-143-49-133C-54-104-42-66-39-44C-38-10-39 10-41 42L-3 42L-4-58ZM14-150C24-143 38-143 49-133C54-104 42-66 39-44C38-10 39 10 41 42L3 42L-4-58Z',c)+P('M-14-150L-25-124L-16-118L-20-112L-4-58L-5-80ZM14-150L25-124L16-118L20-112L-4-58L4-82Z','#54658f',1.4)+P('M19-96l12-2l0 5l-12 1z','#fffaf2',1.1),
  head:p=>head({man:1,skin:s,look:-1,eyes:'open',mouth:p?'smile':'laugh',lip:'#a8584e',iris:'#4d6b7c',bc:'#4d2f1d',tilt:-2,nod:p?null:[[0,0],[15,4],[25,-2],[40,4],[55,-3],[70,3],[100,0]],nodt:5,
   back:'',front:P('M-27-4C-32-22-30-36-20-42C-12-56 18-58 27-40C33-30 31-14 27-2C25-8 25-16 22-22C10-20-6-26-14-30C-20-24-25-16-27-4Z',h)+strands('M-16-38q16-10 36 2M-10-32q14-12 34-2','#fff',.3)}),
  acts:arm(1,[[0,32,-190,-100]],0,{...M,skin:s,up:c,fore:c,ha:0,under:at(8,-2,P('M-16-7L18-7L18 3L-16 3Z','#33303a',1.3))})+arm(-1,[[0,-74,-74,180],[14,-84,-50,160],[28,-72,-78,185],[42,-84,-48,160],[60,-60,-40,170],[80,-78,-70,180],[100,-74,-74,180]],4.6,{...M,skin:s,up:c,fore:c,ha:20}),
  things:cup(44,4,'#fffaf2','#b98255')+at(-22,8,P('M-18-6L14-8L18 5L-14 7Z','#33303a',1.3)),
  man:1,M,walk:[c,s,c],legs:()=>leg(c,s,FLAT('#7a4a30'),1)+leg(c,s,FLAT('#7a4a30'),0)}},
 founder(){const s='#e3b08a',h='#1f1b20',c='#3a363f';return{
  torso:neck(s)+tee(c,'C8-160 9-168 8-172C4-168-4-168-8-172C-9-168-8-160-11-149Z')+L('M-9-160Q0-155 9-160',1.1,'#8a8590')+L('M-20-92q8 9 17 5M20-92q-8 9-17 5M-27-52q10 5 18 3M26-40q-8 6-16 5',1.1,'#8a8590')+L('M-9-148Q0-118 9-148',1.6,gold)+`<circle cy="-125" r="3" fill="${gold}"/>`,
  head:p=>head({skin:s,look:1,dy:p?0:4,eyes:p?'open':'open',tilt:-1,lip:'#b5485a',bc:'#1f1b20',nod:p?null:[[0,0],[60,2],[70,-6,2,-2],[84,-6,2,-2],[92,0],[100,0]],nodt:8,
   back:P('M-20-36C-40-14-36 30-40 78C-28 84-22 56-12 26L12 26C22 56 28 84 40 78C36 30 40-14 20-36Z',h),front:P('M-28 10C-34-24-24-47 1-47C26-47 34-24 28 10C28-10 18-26 1-36C-16-26-28-10-28 10Z',h)+strands('M1-42q-18 8-24 30M3-42q18 8 24 30M-33 10q-3 28-2 54M33 10q3 28 2 54','#fff',.3),over:stud(-24,18)}),
  acts:arm(-1,[[0,-22,-4],[25,-18,-9],[50,-24,-4],[75,-20,-9],[100,-22,-4]],.9,{skin:s,up:c,fore:c,ha:-8})+arm(1,[[0,22,-9],[25,18,-4],[50,24,-9],[75,19,-4],[100,22,-9]],.8,{skin:s,up:c,fore:c,ha:188})
   +at(0,6,P('M-37-34L37-34L41 8L-41 8Z','#d5dade',1.6)+P('M-47 8L47 8L43 14L-43 14Z','#bcc4ca',1.5)+`<circle cx="-20" cy="-18" r="7" fill="#f29cb5" stroke="${INK}" stroke-width="1.2"/>`+P('M6-28l14 3l-3 12l-14-3z','#f5d27a',1.2)+P('M-4-8l5-8l6 8z','#8cc0b2',1.2)+`<circle cx="26" cy="-5" r="6" fill="#a9b8e6" stroke="${INK}" stroke-width="1.2"/>`),
  things:'',walk:[c,s,c],legs:()=>leg('#f0e6d6',s,HEEL('#2c2428'),1)+leg('#f0e6d6',s,HEEL('#2c2428'),0)}},
 investor(){const s='#f1c9ab',h='#d9c79f',c='#cfa172';return{
  torso:neck(s)+tee('#fffaf2','Q0-128-11-149Z')+P('M-12-150C-22-142-34-141-44-131C-48-100-38-60-36-40C-38-10-39 12-41 42L-9 42C-8-20-10-90-12-150ZM12-150C22-142 34-141 44-131C48-100 38-60 36-40C38-10 39 12 41 42L9 42C8-20 10-90 12-150Z',c)+P('M-12-150C-26-136-24-110-10-70C-9-100-10-130-12-150ZM12-150C26-136 24-110 10-70C9-100 10-130 12-150Z','#dfb98f',1.4)+[0,1,2,3,4,5,6].map(i=>`<circle cx="${-10+i*3.3}" cy="${-139+Math.sin(i/6*Math.PI)*9}" r="2.6" fill="${gold}" stroke="${INK}" stroke-width=".7"/>`).join(''),
  head:p=>head({skin:s,look:-1,eyes:'open',tilt:-4,lip:'#b8323f',iris:'#59747e',br:-1.8,bc:'#a08b62',nod:p?null:[[0,0],[35,0],[45,9],[75,9],[85,-2],[100,0]],nodt:10,
   back:P('M6-40C14-58 40-54 40-34C42-18 28-12 18-18Z',h)+strands('M18-46q16 0 16 14M16-38q10 0 12 10','#fff',.6),front:P('M-27 0C-34-30-18-47 3-46C24-45 32-28 27-2C25-18 18-27 6-32C-6-26-22-20-27 0Z',h)+strands('M6-38q-20 4-27 24M8-40q12 6 16 20','#fff',.6),over:P('M-27 12l4 3l-2 8l-5-3z',gold,1)}),
  acts:arm(-1,[[0,-48,0,5]],0,{skin:s,up:c,fore:c})+arm(1,[[0,44,-20],[25,50,-17],[50,44,-14],[75,38,-17],[100,44,-20]],1.8,{skin:s,up:c,fore:c,ha:165,under:at(-25,6,L('M0-6L0 14',2.6,INK)+L('M0-6L0 14',1.4,'#dfe5e8'))}),
  things:cup(18,4,'#fffaf2','#a8714a')+plate(-74,10,P('M-18 0C-17-9-9-14 0-13C10-14 18-8 19 1C12-3 8-2 0-2C-8-2-12-2-18 0Z','#e0a052',1.4)+L('M-9-11l2 8M1-13v10M10-10l-2 7',1.1)),
  walk:[c,s,c],legs:()=>leg('#fffaf2',s,HEEL('#8a5638'),1)+leg('#fffaf2',s,HEEL('#8a5638'),0)}},
 writer(){const s='#e9bd98',h='#3f2a24',c='#d8c39a',M={sh:42,sy:-128,l1:74,l2:67};return{
  torso:`<g transform="scale(1.15 1)">${neck(s)}</g>`+P('M-16-146L-20 42L20 42L16-146C10-138-10-138-16-146Z','#5b7486',1.5)+P('M-13-151C-24-143-37-143-48-133C-53-104-42-66-39-44C-39-10-41 10-44 42L-8 42C-9-20-14-90-13-151ZM13-151C24-143 37-143 48-133C53-104 42-66 39-44C39-10 41 10 44 42L8 42C9-20 14-90 13-151Z',c)+P('M-13-152L-33-130L-22-116L-12-96ZM13-152L33-130L22-116L12-96Z','#e4d3b0',1.4)+L('M-38-40L-9-36M38-40L9-36',1.2)+`<circle cx="-18" cy="-70" r="2.4" fill="#6a4a34"/><circle cx="18" cy="-70" r="2.4" fill="#6a4a34"/>`,
  head:p=>head({man:1,skin:s,look:-1,dy:p?0:4,eyes:'open',tilt:3,bc:'#33211c',nod:p?null:[[0,2],[48,3],[58,-5],[84,-6],[94,2],[100,2]],nodt:9,
   back:P('M-24-26C-38-8-34 14-30 22L30 22C35 12 38-10 24-28Z',h),front:P('M-27 10C-38-8-34-32-20-38C-14-52 14-54 24-42C38-34 37-8 28 10C27-4 27-12 20-20C14-16 4-20 0-27C-4-18-18-18-23-8C-24 0-25 6-27 10Z',h)+strands('M-22-28q8-14 22-12M6-42q18 2 22 20M-30-8q0-12 6-18','#fff',.28)+L('M-8 28q8 5 15 0',1,'#6b4a3c',.5)}),
  acts:arm(1,[[0,26,0],[50,26,0],[60,14,-166,20],[84,14,-166,20],[94,26,0],[100,26,0]],9,{...M,skin:s,up:c,fore:c,ha:200})+arm(-1,write(-12,2,6),1.9,{...M,skin:s,up:c,fore:c,ha:6,prop:at(4,0,pen('#5b7486'))}),
  things:paper(10,8)+L('M-8 4l26-1.6M-6 8l12-1',1,'#5d7f93')+at(80,14,glass('#c9475c','#e58a96')),
  man:1,M,walk:[c,s,c],legs:()=>leg('#4a4650',s,FLAT('#5a3a2c'),1)+leg('#4a4650',s,FLAT('#5a3a2c'),0)+P('M-42 30C-46 64-48 92-50 116L-12 118L-6 30ZM42 30C46 64 48 92 50 116L14 118L6 30Z',c)}},
 poet(){const s='#744630',h='#241817',c='#8f3448';return{
  torso:neck(s)+tee(c,'C14-132 10-118 0-116C-10-118-14-132-11-149Z')+bust+L('M-28-54Q0-47 28-54',1.2,INK,.6)+L('M-14-44q-5 40-7 82M12-44q4 40 8 82',1,INK,.35)+[...Array(11)].map((_,i)=>L(`M${-13+i*2.6} ${-146+Math.sin(i/10*Math.PI)*30}l0 3`,1.6,gold)).join(''),
  head:p=>head({skin:s,look:1,dy:p?0:5,eyes:p?'open':'down',tilt:4,lip:'#a83246',blush:'#b8503f',bc:'#1a0f0e',nod:p?null:[[0,0],[60,1],[72,-10,0,-4],[86,-10,0,-4],[96,0],[100,0]],nodt:12,
   back:'',front:P(CROWN,h)+[-30,-20,-9,3,15,25,32].map((x,i)=>`<ellipse cx="${x*.92}" cy="${[-20,-36,-45,-48,-45,-36,-20][i]}" rx="10" ry="8" transform="rotate(${x*1.6} ${x*.92} ${[-20,-36,-45,-48,-45,-36,-20][i]})" fill="${h}" stroke="#6a4a40" stroke-width="1.3"/>`).join('')+strands('M-16-22q10-9 16-9M14-22q-8-8-12-9','#b98f7c',.6),over:L('M-25 16l-1 13M28 16l1 13',2.2,gold)+stud(-26,31)+stud(29,31)}),
  acts:arm(-1,[[0,-32,0,-20]],0,{skin:s,cap:30,capc:c,ha:10})+arm(1,[[0,34,-2],[62,34,-2],[72,36,-12],[82,-8,-22],[90,-12,-4],[100,34,-2]],7,{skin:s,cap:30,capc:c,ha:185}),
  things:book(2,4,c)+`<g style="transform-origin:2px 2px;${anim('0%,70%{transform:scaleX(1);opacity:0}72%{opacity:1}82%{transform:scaleX(.1)}90%{transform:scaleX(-1);opacity:1}92%,100%{transform:scaleX(-1);opacity:0}',7)}">${P('M2-2Q16-20 32-9L35 5Q18-5 3 12Z','#fffdf8',1.3)}</g>`+cup(-74,4,'#fffaf2','#8e2f42')+plate(76,10,P('M-13-3L9-7L14 1L-8 5ZM-13-3L-13-12L9-16L9-7M9-16L14-8L14 1','#6b3f2a',1.3)),
  walk:[null,s,null,c],legs:()=>leg(s,s,HEEL('#2c2428'),1)+leg(s,s,HEEL('#2c2428'),0)+`<g style="transform-origin:0 30px;${anim('0%,100%{transform:skewX(4deg)}50%{transform:skewX(-4deg)}',1.04)}">${P('M-34 28C-38 80-42 120-46 152Q0 162 46 152C42 120 38 80 34 28Z',c)}${L('M-12 36q-4 56-10 112M12 36q4 56 12 112',1,INK,.4)}</g>`}}
}
const ART={}
for(const n in WHO){const w=WHO[n](),sv=(s,c='')=>`<svg viewBox="-200 -300 400 520" class="${c}" aria-hidden="true">${s}</svg>`,[u,sk,f,cap]=w.walk
  const z=w.zzz?`<g class="zzz">${[[40,-232,7],[54,-250,9],[72,-272,12]].map(([x,y,k],i)=>`<g style="${anim('0%,52%{opacity:0;transform:translate(0,8px)}62%,74%{opacity:1;transform:none}79%,100%{opacity:0;transform:translate(3px,-6px)}',9,'ease-in-out',i*.25)}">${L(`M${x} ${y}h${k}l${-k} ${k}h${k}`,2,'#7d97a8')}</g>`).join('')}</g>`:''
  const A={skin:sk,...(u?{up:u,fore:f}:{}),...(cap?{cap:34,capc:cap}:{}),...(w.M||{})}
  const sari=w.sari?`<g style="transform-origin:0 30px;${anim('0%,100%{transform:skewX(3deg)}50%{transform:skewX(-3deg)}',1.04)}">${P('M-35 28C-38 80-40 130-42 186Q0 196 44 186C42 130 38 80 35 28Z',w.sari)}${L('M-42 180Q0 190 44 180',5,w.trim)}${L('M-8 34q-4 76-10 148M2 34q0 76 0 150M12 34q4 76 10 148',1,INK,.4)}</g>`:''
  ART[n]={body:sv(w.torso+w.head(0)+z),front:sv(w.things+w.acts),walk:sv((w.bag||'')+swing(-1,A)+(w.sari?leg(sk,sk,FLAT(gold),1)+leg(sk,sk,FLAT(gold),0)+sari:w.legs())+w.torso+w.head(1)+swing(1,A))}}
const st=document.createElement('style');st.textContent=css;document.head.append(st)
if(document.body)document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><linearGradient id="marker" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a2d3a" stop-opacity=".16"/></linearGradient></svg>')
// ---- five tables, same fine line
const fold=(hw,n)=>[...Array(n)].map((_,i)=>{const x=-hw+hw*2*(i+.5)/n;return L(`M${x*.97} ${24-Math.abs(x/hw)**2*18}Q${x} 80 ${x*1.06} ${140+(i%2?5:0)}`,1.1,INK,.4)}).join('')
const cloth=(hw,c,e)=>{let b=`M${-hw} 2C${-hw-4} 50 ${-hw-10} 100 ${-hw-12} 140`;const n=Math.round(hw/22);for(let i=0;i<n;i++){const x=-hw-12+(2*hw+24)*(i+1)/n,m=x-(hw+12)/n;b+=`Q${m} ${158} ${x} 142`}b+=`C${hw+10} 100 ${hw+4} 50 ${hw} 2Z`
  return P(b,c)+fold(hw,n)+L(b.slice(b.indexOf('Q')-0).replace(/^Q/,`M${-hw-12} 136Q`).replace(/C.*/,''),3,e,.8)+P(`M${-hw} 2A${hw} 24 0 1 0 ${hw} 2A${hw} 24 0 1 0 ${-hw} 2Z`,c,1.8)}
const wood=hw=>P(`M${-hw+12} 14L${hw-12} 14L${hw-18} 148L${-hw+18} 148Z`,'#b9825a')+[...Array(Math.round(hw/24))].map((_,i,a)=>{const x=-hw+14+(2*hw-28)*(i+.5)/a.length;return L(`M${x} 18L${x*.985} 146`,1,INK,.35)}).join('')+P(`M${-hw+20}-20L${hw-20}-20L${hw} 18L${hw} 25L${-hw} 25L${-hw} 18Z`,'#dcae7d',1.8)+L(`M${-hw} 18L${hw} 18`,1.2)+L(`M${-hw*.8}-8Q0-3 ${hw*.4}-9M${-hw*.3} 8Q${hw*.3} 4 ${hw*.8} 9`,1,'#8d5c38',.6)
const TABLE=[cloth(112,'#fbf3e3','#d9a0a8'),wood(325),cloth(182,'#f4f6f2','#8fb4c4'),wood(255),cloth(182,'#f7e0d9','#b5606c')].map(s=>`<svg viewBox="-400 -60 800 230" aria-hidden="true">${s}</svg>`)
