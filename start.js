/* start.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {$,sleep,resize,isLand,initAudio,A,setTime,applyLights,lightsOnNow,P,objT,NIGHT,beginDay1,G}=ZS;
/* ---------- warm-up: get the phone to prepare every room, light and character before play, so nothing freezes the first time it shows up ---------- */
async function warm(){
  const R=ZS.renderer,sc=ZS.scene,cam=ZS.camera;if(!R||!sc||!cam||ZS.__warmed)return;ZS.__warmed=1;
  const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:99999;background:#05070a;color:#c9a24a;display:flex;align-items:center;justify-content:center;font:600 15px system-ui,sans-serif;letter-spacing:.12em';box.textContent='Preparing the kopitiam...';document.body.appendChild(box);
  try{
    await sleep(80);
    const hid=[];sc.traverse(o=>{if(o.visible===false&&o!==sc){hid.push(o);o.visible=true}});
    const sp=cam.position.clone(),sq=cam.quaternion.clone(),prevFov=cam.fov;
    try{R.compile(sc,cam)}catch(_){}
    sc.traverse(o=>{const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(mm=>{if(!mm)return;for(const k in mm){const v=mm[k];if(v&&v.isTexture)try{R.initTexture(v)}catch(_){}}})});
    await sleep(40);
    const views=[[0,1.6,3,0],[0,1.6,11,0],[2,1.6,-5.5,0],[-3,1.6,-5.5,Math.PI/2],[6,1.6,-8,Math.PI],[5,1.6,11,Math.PI],[5,1.6,15.5,Math.PI],[5,1.6,17,Math.PI/2],[10,1.6,17,Math.PI]];
    for(const v of views){cam.position.set(v[0],v[1],v[2]);cam.rotation.set(0,v[3],0);try{R.render(sc,cam)}catch(_){}await sleep(30)}
    hid.forEach(o=>{o.visible=false});cam.position.copy(sp);cam.quaternion.copy(sq);cam.fov=prevFov;cam.updateProjectionMatrix();
  }catch(e){console.warn('warm-up skipped',e)}
  box.remove();
}
/* ---------- start ---------- */
resize();
async function goFull(){try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch(_){}try{await screen.orientation.lock('landscape')}catch(_){}}
async function begin(){gearOn(false);goFull();$('title').style.display='none';initAudio();await warm();if(ZS.ac&&ZS.ac.state==='suspended')ZS.ac.resume();
  if(/[?&]hall/.test(location.search)&&G.hall)return G.hall();
  if(/[?&]day5/.test(location.search)&&G.day5)return G.day5();
  if(/[?&]day4/.test(location.search)&&G.day4)return G.day4();
  if(/[?&]day3/.test(location.search)&&G.day3)return G.day3();
  if(/[?&]day2/.test(location.search)&&G.day2)return G.day2();
  if(!NIGHT)return beginDay1();setTime('night');
  P.x=0;P.z=3;P.yaw=0;P.pitch=0;P.tx=null;applyLights(0);objT('');
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=1;await sleep(300);
  ZS.state='intro';ZS.lightsOn=true;applyLights(.0);await lightsOnNow();$('fade').style.opacity=0;
  ZS.state='lit1';objT('Close up for the night');$('hint').textContent=ZS.PC?'WASD: move · Mouse: look · E: interact · Esc: free the mouse':isLand()?'Left thumb: move · Right thumb: look':'Tap the floor to walk · drag to look';$('hint').classList.add('on');setTimeout(()=>$('hint').classList.remove('on'),8000);
  A.static(.04);setTimeout(()=>A.static(0),2500)}
const qqs=[...document.querySelectorAll('#qq button')];
const qMark=()=>qqs.forEach(x=>x.classList.toggle('on',x.dataset.q===ZS.QM));
qqs.forEach(x=>x.addEventListener('click',()=>{ZS.QM=x.dataset.q;try{localStorage.lo_q=ZS.QM}catch(_){}
  if(ZS.QM==='high'){ZS.RES=1;ZS.FXM='full'}else if(ZS.QM==='low'){ZS.RES=.6;ZS.FXM='off'}else{ZS.RES=1;ZS.FXM='auto';try{localStorage.removeItem('lo_res')}catch(_){}}
  ZS.AL=0;ZS.AK=1;ZS.okT=0;window.__lite=0;resize();qMark();fxMark()}));
const gqs=[...document.querySelectorAll('#gq button')];
const gqMark=()=>gqs.forEach(x=>x.classList.toggle('on',Math.abs(parseFloat(x.dataset.r)-ZS.RES)<.16));gqMark();
gqs.forEach(x=>x.addEventListener('click',()=>{ZS.RES=parseFloat(x.dataset.r);try{localStorage.lo_res=ZS.RES}catch(_){}resize();gqMark()}));
document.documentElement.classList.toggle('sm',ZS.SMOOTH);
const fxMark=()=>{document.querySelectorAll('#fq button').forEach(x=>x.classList.toggle('on',x.dataset.f===ZS.FXM));const g=document.getElementById('grade'),n=document.getElementById('grain');if(g)g.style.display=ZS.FXM==='off'?'none':'';if(n)n.style.display=ZS.FXM==='off'?'none':''};
fxMark();qMark();
document.querySelectorAll('#cq button').forEach(x=>{x.classList.toggle('on',(x.dataset.s==='1')===ZS.SMOOTH);x.addEventListener('click',()=>{if((x.dataset.s==='1')===ZS.SMOOTH)return;try{localStorage.lo_smooth=x.dataset.s}catch(_){}location.reload()})});
/* the landscape title: the first tap turns the phone sideways and shows this screen with the title theme; the next tap starts the game */
/* settings: a gear on the title screens opens one Quality choice (it reuses the Auto / High / Low buttons) */
/* graphics rows: Sharpness (pixel ratio), Shadows, Smooth edges (restarts) */
const sqs=[...document.querySelectorAll('#sq button')],hqs=[...document.querySelectorAll('#hq button')],aqs=[...document.querySelectorAll('#aq button')];
const gMark=()=>{sqs.forEach(x=>x.classList.toggle('on',Math.abs(parseFloat(x.dataset.p)-ZS.PIX)<.01));hqs.forEach(x=>x.classList.toggle('on',(x.dataset.h==='1')===ZS.SHAD));aqs.forEach(x=>x.classList.toggle('on',(x.dataset.a==='1')===ZS.AA))};
sqs.forEach(x=>x.addEventListener('click',()=>{ZS.PIX=parseFloat(x.dataset.p);try{localStorage.lo_pix=ZS.PIX}catch(_){}resize();gMark()}));
hqs.forEach(x=>x.addEventListener('click',()=>{ZS.SHAD=x.dataset.h==='1';try{localStorage.lo_shadow=ZS.SHAD?'1':'0'}catch(_){}gMark()}));
aqs.forEach(x=>x.addEventListener('click',()=>{const on=x.dataset.a==='1';if(on===ZS.AA)return;try{localStorage.lo_aa=on?'1':'0'}catch(_){}location.reload()}));
gMark();
const GEAR=$('gear'),SET=$('settings');
const nowTxt=()=>{const f=ZS.FXM;$('snow').textContent='Now: '+Math.round(ZS.RES*100)+'% resolution \u00b7 effects '+(f==='off'?'off':f==='full'?'on':'auto')};
GEAR.addEventListener('click',e=>{e.stopPropagation();nowTxt();SET.classList.add('on')});
const closeSet=()=>SET.classList.remove('on');
SET.addEventListener('click',e=>{if(e.target===SET)closeSet()});SET.querySelector('.sx').addEventListener('click',closeSet);
$('how').addEventListener('click',()=>$('howtxt').classList.toggle('on'));
$('qq').addEventListener('click',()=>setTimeout(nowTxt,0));
const gearOn=v=>GEAR.classList.toggle('on',v);gearOn(false);   /* the gear lives on the landscape title only */
const LT=$('ltitle');let theme=null,ltAt=0,ltBusy=false,thT=0;
function themeTo(v,ms,done){clearInterval(thT);if(!theme)return;const v0=__aud.get(theme),t0=performance.now();thT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);try{__aud.set(theme,v0+(v-v0)*k)}catch(_){}if(k>=1){clearInterval(thT);if(done)done()}},60)}
function showLT(){gearOn(true);goFull();$('title').style.display='none';LT.style.display='block';requestAnimationFrame(()=>requestAnimationFrame(()=>{LT.style.opacity=1}));ltAt=performance.now();
  try{theme=new Audio('./sfx/title_theme.mp3');theme.loop=true;if(!__aud.can()){theme=null;return}__aud.set(theme,0);const p=theme.play();if(p&&p.catch)p.catch(()=>{});themeTo(.55,3500)}catch(_){theme=null}}
LT.addEventListener('click',()=>{if(ltBusy||performance.now()-ltAt<900)return;ltBusy=true;gearOn(false);themeTo(0,1400,()=>{try{theme.pause()}catch(_){}theme=null});LT.style.opacity=0;setTimeout(()=>{LT.style.display='none'},800);begin()});
$('begin').addEventListener('click',()=>{if(ZS.FREE){gearOn(false);ZS.freeStart()}else if(ZS.SCQ){gearOn(false);ZS.playScene(ZS.SCQ)}else if(/[?&](day[2-5]|skiptitle)/.test(location.search)){gearOn(false);begin()}else showLT()});
Object.assign(ZS,{goFull,begin});
}
