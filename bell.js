// A small table bell: twice when the food arrives, once when a break runs out. It is made on the spot so there is no sound file to load.
const strike=(c,t,once)=>{const out=c.createGain();out.gain.value=.22;out.connect(c.destination)
 for(const at of once?[0]:[0,.42])for(const[f,g,d]of[[1568,1,1.9],[1574,.5,1.6],[4328,.35,.7],[8467,.12,.25]]){const o=c.createOscillator(),e=c.createGain();o.frequency.value=f
  e.gain.setValueAtTime(0,t+at);e.gain.linearRampToValueAtTime(g*(at?.7:1),t+at+.004);e.gain.exponentialRampToValueAtTime(.0001,t+at+d);o.connect(e).connect(out);o.start(t+at);o.stop(t+at+d+.05)}}
let bell=()=>{}
document.head.insertAdjacentHTML('beforeend',`<style>body>nav #scene #bell{margin-left:8px;padding:0;width:32px;border-left:1.5px solid #33292b;border-radius:10px;display:grid;place-items:center}#bell svg{position:static;width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8}#bell[aria-pressed=true] .off{display:none}</style>`)
$('#scene').insertAdjacentHTML('beforeend','<button id="bell" aria-label="Bell for food and breaks" title="bell for food and breaks"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17Q4 8 12 8T20 17ZM2.5 20H21.5M12 8V5M10 5H14"/><path class="off" d="M3 3 21 22" stroke="#b5432f" stroke-width="2.4"/></svg></button>')
{const b=$('#bell');let on=true,c;try{on=localStorage.getItem('bakery-bell')!='off'}catch{}
 // browsers only allow sound after a click or key press, so get it ready on the first one
 const ready=()=>{if(!on)return;try{c=c||new(window.AudioContext||webkitAudioContext)();if(c.state!='running')c.resume().catch(()=>{})}catch{}}
 addEventListener('pointerdown',ready);addEventListener('keydown',ready)
 bell=once=>{if(!on||!c)return;const asked=Date.now(),go=()=>{if(on&&Date.now()-asked<1500)strike(c,c.currentTime+.03,once)};c.state=='running'?go():c.resume().then(go,()=>{})}
 const show=()=>b.setAttribute('aria-pressed',on);show()
 b.onclick=()=>{on=!on;try{localStorage.setItem('bakery-bell',on?'on':'off')}catch{}show();if(on){ready();bell()}}}
