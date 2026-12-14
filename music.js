// The record player: shows what you are playing on Spotify. Sign-in happens on Spotify's own page (PKCE, no secret),
// and the only thing asked for is "what is playing now". Spotify's artwork rules: the cover stays whole, still and uncovered.
// Clicking the cover opens the song.
document.head.insertAdjacentHTML('beforeend',`<style>
#music{position:fixed;z-index:2;right:12px;width:calc(328*var(--u));height:calc(325*var(--u));font:400 max(12px,calc(17*var(--u)))/1.15 'EB Garamond',Georgia,serif}
#music>*{position:absolute}#sleeve{left:calc(6*var(--u));top:0;width:calc(152*var(--u));aspect-ratio:1;border-radius:4px;background:#e8c3bd;box-shadow:-4px 5px 8px #2b120a77;overflow:hidden}#sleeve img{display:block;width:100%;height:100%;object-fit:contain}#sleeve:not([href]){border:1.8px solid #2c2428}
#note{left:calc(168*var(--u));bottom:calc(172*var(--u));width:calc(156*var(--u));padding:calc(7*var(--u)) calc(10*var(--u)) calc(8*var(--u));background:#fffaf0;border:1.8px solid #2c2428;border-radius:3px;box-shadow:-3px 4px 6px #2b120a66;color:#6b5a55}
#note p{margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#note p:empty{display:none}#tune{font-size:1.12em;color:#2f4a57;font-weight:500}
#music:not(.linked) #sleeve,#music:not(.linked) #note{display:none}   /* visitors just see a resting player; click it to connect */
#deck{left:calc(14*var(--u));bottom:0;width:calc(300*var(--u));height:calc(158*var(--u));padding:0;border:0;background:url(player.webp) 0 0/100% 100%;filter:drop-shadow(-5px 7px 5px #2b120a88)}body #deck{border-radius:12px}
#spin{animation:spin 1.8s linear infinite;animation-play-state:paused}.playing #spin{animation-play-state:running}@keyframes spin{to{transform:rotate(360deg)}}
#arm{transform-origin:482px 66px;transform:rotate(-50deg);transition:transform 1.1s ease-in-out}.playing #arm{transform:none}
#music.small{width:auto;height:auto;right:8px;display:flex;align-items:flex-end;gap:6px}#music.small>*{position:relative;left:auto;top:auto;bottom:auto}.small #deck{order:-1;width:112px;height:59px;flex:none}.small #sleeve{width:64px}.small #note{width:auto;padding:4px}.small #note p,.small.linked #note{display:none}.small #sleeve:not([href]){display:none}
#player{width:min(480px,calc(100vw - 28px));max-height:calc(100dvh - 40px);margin:auto;padding:24px 26px;overflow:auto;background:#fffaf0;border:1.8px solid #2c2428;border-radius:3px;color:#33292b;font:400 18px/1.35 'EB Garamond',Georgia,serif}#player::backdrop{background:#3a1f1699}
#player h2{margin:0 0 8px;font:500 32px/1.1 'EB Garamond',Georgia,serif;color:#3f6475}#player p{margin:8px 0}#player ol{margin:10px 0;padding-left:22px}#player li{margin:7px 0}#player a{color:#2f5f78}#player code{padding:1px 5px;background:#efe4cf;border-radius:4px;font:14px ui-monospace,monospace;user-select:all;overflow-wrap:anywhere}
#player input{display:block;width:100%;margin-top:4px;padding:8px 10px;border:1.5px solid #33292b;border-radius:8px;background:#fff;color:inherit;font:15px ui-monospace,monospace}#player .row{margin-top:16px}#oops{color:#9c2f20}#oops:empty{display:none}#player [hidden]{display:none}
@media(prefers-reduced-motion:reduce){#spin{animation:none}#arm{transition:none}}</style>`)
$('#front').insertAdjacentHTML('afterend',`<section id="music" aria-label="Record player"><a id="sleeve" target="_blank" rel="noopener"></a>
<div id="note"><p id="tune"></p><p id="who"></p></div>
<button id="deck" aria-label="Record player settings"><svg viewBox="0 0 600 316" aria-hidden="true"><g transform="translate(252 127) scale(1 .473)"><g id="spin"><circle r="62" fill="#e7a7a0" stroke="#2c2428" stroke-width="4"/><path d="M-60 0A60 60 0 0 1 60 0Z" fill="#f3d9a8"/><path d="M-60 0H60" stroke="#2c2428" stroke-width="2.5"/><circle r="7" fill="#2c2428"/><path d="M-98-30A102 102 0 0 1-30-98M98 30A102 102 0 0 1 30 98M-142-50A150 150 0 0 1-96-115M142 50A150 150 0 0 1 96 115" fill="none" stroke="#a6959d" stroke-width="4" opacity=".6"/></g></g>
<g id="arm" fill="none" stroke-linecap="round"><path d="M500 52 478 70 400 140 372 156" stroke="#2c2428" stroke-width="13"/><path d="M500 52 478 70 400 140 372 156" stroke="#f3ead6" stroke-width="6.5"/><path d="M376 151 358 163" stroke="#2c2428" stroke-width="19"/><path d="M376 151 358 163" stroke="#c9754a" stroke-width="12"/><circle cx="502" cy="50" r="11" fill="#6b5a55" stroke="#2c2428" stroke-width="4"/><circle cx="482" cy="66" r="9" fill="#f0b85a" stroke="#2c2428" stroke-width="3.5"/></g></svg></button></section>
<dialog id="player" aria-labelledby="ph"><form><h2 id="ph">Your record player</h2><p id="oops" role="alert"></p>
<div id="setup"><p>It plays along with your Spotify. You only set it up once.</p><ol><li>Open <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">Spotify’s dashboard</a>, log in, and choose <b>Create app</b>.</li><li>Give it any name and description. For the <b>Redirect URI</b>, add exactly this:<br><code id="back"></code></li><li>Tick <b>Web API</b> and save.</li><li>Copy the <b>Client ID</b> from the app’s settings and paste it here.</li></ol><label>Client ID<input id="cid" autocomplete="off" spellcheck="false" maxlength="64"></label></div>
<p id="linked">Connected to Spotify. It can only see what you’re playing, and that stays in this browser.</p>
<div class="row"><button class="go" id="link">connect</button><button type="button" id="unlink">disconnect</button><button type="button" id="shutp">close</button></div></form></dialog>`)
{const M=$('#music'),D=$('#player'),HOME=new URL('.',location.href).href.split(/[?#]/)[0],get=k=>{try{return localStorage.getItem('bakery-music-'+k)}catch{}},put=(k,v)=>{try{v==null?localStorage.removeItem('bakery-music-'+k):localStorage.setItem('bakery-music-'+k,v)}catch{}}
 let timer,art=null,busy=false,tok=null;try{tok=JSON.parse(get('token'))}catch{}
 // Spotify only signs in to 127.0.0.1, not "localhost"
 if(location.hostname=='localhost')location.replace(location.href.replace('//localhost','//127.0.0.1'))
 const open=(msg='')=>{$('#oops').textContent=msg;$('#setup').hidden=!!tok;$('#linked').hidden=!tok;$('#link').hidden=!!tok;$('#unlink').hidden=!tok;$('#back').textContent=HOME;$('#cid').value=get('id')||'';if(!D.open)D.showModal()}
 const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),rand=()=>b64(crypto.getRandomValues(new Uint8Array(48)))
 $('#deck').onclick=()=>open();$('#shutp').onclick=()=>D.close()
 $('#unlink').onclick=()=>{forget();D.close()}
 $('#player form').onsubmit=async e=>{e.preventDefault();const id=$('#cid').value.trim();if(!/^[0-9a-f]{32}$/i.test(id))return open('That doesn’t look like a Client ID. It’s 32 letters and numbers.')
  put('id',id);const v=rand(),st=rand();put('check',JSON.stringify([v,st]))
  const c=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))
  location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:id,response_type:'code',redirect_uri:HOME,scope:'user-read-currently-playing',state:st,code_challenge_method:'S256',code_challenge:c})}
 const forget=()=>{tok=null;put('token');clearTimeout(timer);draw(null)}
 const token=async body=>{const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:get('id'),...body})})
  if(!r.ok){const e=new Error('token');e.no=r.status>=400&&r.status<500&&r.status!=429;throw e}
  const j=await r.json();tok={a:j.access_token,r:j.refresh_token||tok?.r,until:Date.now()+(j.expires_in-60)*1000};put('token',JSON.stringify(tok))}
 const safe=u=>/^https:\/\/open\.spotify\.com\//.test(u||'')?u:null
 // t: null = not connected, {} = connected but quiet
 function draw(t){const on=!!(t&&t.playing),s=$('#sleeve'),url=safe(t?.url);M.classList.toggle('linked',!!t);M.classList.toggle('playing',on)
  $('#tune').textContent=$('#tune').title=t?t.name||'nothing playing':'';$('#who').textContent=$('#who').title=t?.by||''
  if(url){s.href=url;s.setAttribute('aria-label',`${t.name}, on Spotify`)}else{s.removeAttribute('href');s.removeAttribute('aria-label')}
  if(!t?.art){art=null;s.replaceChildren()}else if(art!=t.art){const u=art=t.art,i=new Image(),put=()=>{if(art==u)s.replaceChildren(i)};i.alt=`Cover of ${t.album||t.name}`;i.onload=put;i.onerror=()=>{if(art==u){art=null;s.replaceChildren()}};i.src=u}}
 async function poll(){clearTimeout(timer);if(!tok||document.hidden||busy)return;busy=true;let wait=3000
  try{if(Date.now()>tok.until)await token({grant_type:'refresh_token',refresh_token:tok.r})
   const r=await fetch('https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode',{headers:{Authorization:'Bearer '+tok.a}})
   if(!tok)return
   if(r.status==204){draw({});wait=6000}
   else if(r.status==401)tok.until=0,wait=2000
   else if(r.status==429)wait=Math.max(60,+r.headers.get('Retry-After')||0)*1000
   else if(r.status==403){forget();open('Spotify didn’t allow this account. In your app on Spotify’s dashboard, add yourself under User Management, and check the account has Premium.')}
   else if(r.ok){const j=await r.json(),x=j.item;if(!x)draw({playing:j.is_playing});else{const pics=x.album?.images||x.images||x.show?.images||[]
     draw({playing:j.is_playing,name:x.name,by:(x.artists||[]).map(a=>a.name).join(', ')||x.show?.name,album:x.album?.name,url:x.external_urls?.spotify,art:([...pics].sort((a,b)=>a.width-b.width).find(p=>p.width>=300)||pics[0])?.url})
     // look again just after the song ends, or in three seconds, whichever is sooner
     if(j.is_playing)wait=Math.min(wait,Math.max(1000,x.duration_ms-j.progress_ms+400))}}
   else wait=30000}
  catch(e){if(e.no){forget();open('Spotify signed you out. Connect again to bring the music back.')}else wait=30000}
  finally{busy=false;clearTimeout(timer);if(tok)timer=setTimeout(poll,Math.min(wait,2**31-1))}}
 document.addEventListener('visibilitychange',poll);addEventListener('focus',poll)
 const size=()=>{const w=innerWidth,h=innerHeight,s=Math.max(w/1600,h/1000),top=parseFloat($('#front').style.top)+FH*s,small=w/2+245>w-328*s-12
  M.classList.toggle('small',small);if(small){M.style.top='auto';M.style.bottom=h-top-8*s+'px';return}
  const y=top-62*s;M.style.bottom='auto';M.style.top=y+'px';M.style.setProperty('--u',s*Math.min(1,(h-46-y)/(325*s))+'px')}
 addEventListener('resize',size);size();draw(tok?{}:null)
 // back from Spotify's sign-in page
 const q=new URLSearchParams(location.search);if(q.has('state')&&(q.has('code')||q.has('error'))){let c;try{c=JSON.parse(get('check'))}catch{}put('check');history.replaceState(null,'',HOME)
  if(q.has('error')||!c||c[1]!=q.get('state'))open(q.get('error')=='access_denied'?'No problem, nothing was connected.':'That sign-in didn’t finish. Try once more.')
  else token({grant_type:'authorization_code',code:q.get('code'),redirect_uri:HOME,code_verifier:c[0]}).then(()=>{draw({});poll()},()=>open('Spotify didn’t accept that sign-in. Check the Client ID and the Redirect URI match exactly.'))}
 else poll()}
