/* start.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {$,sleep,resize,isLand,initAudio,A,setTime,applyLights,lightsOnNow,P,objT,NIGHT,beginDay1,G}=ZS;
/* ---------- start ---------- */
resize();
async function goFull(){try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch(_){}try{await screen.orientation.lock('landscape')}catch(_){}}
async function begin(){goFull();$('title').style.display='none';initAudio();if(ZS.ac&&ZS.ac.state==='suspended')ZS.ac.resume();
  if(/[?&]day5/.test(location.search)&&G.day5)return G.day5();
  if(/[?&]day4/.test(location.search)&&G.day4)return G.day4();
  if(/[?&]day3/.test(location.search)&&G.day3)return G.day3();
  if(/[?&]day2/.test(location.search)&&G.day2)return G.day2();
  if(!NIGHT)return beginDay1();setTime('night');
  P.x=0;P.z=3;P.yaw=0;P.pitch=0;P.tx=null;applyLights(0);objT('');
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=1;await sleep(300);
  ZS.state='intro';ZS.lightsOn=true;applyLights(.0);await lightsOnNow();$('fade').style.opacity=0;
  ZS.state='lit1';objT('Close up for the night');$('hint').textContent=isLand()?'Left thumb: move · Right thumb: look':'Tap the floor to walk · drag to look';$('hint').classList.add('on');setTimeout(()=>$('hint').classList.remove('on'),8000);
  A.static(.04);setTimeout(()=>A.static(0),2500)}
const qqs=[...document.querySelectorAll('#qq button')];
const qMark=()=>qqs.forEach(x=>x.classList.toggle('on',x.dataset.q===ZS.QM));
qqs.forEach(x=>x.addEventListener('click',()=>{ZS.QM=x.dataset.q;try{localStorage.lo_q=ZS.QM}catch(_){}
  if(ZS.QM==='high'){ZS.RES=1;ZS.FXM='full'}else if(ZS.QM==='low'){ZS.RES=.6;ZS.FXM='off'}else{ZS.RES=1;ZS.FXM='auto';try{localStorage.removeItem('lo_res')}catch(_){}}
  window.__lite=0;resize();qMark();fxMark()}));
const gqs=[...document.querySelectorAll('#gq button')];
const gqMark=()=>gqs.forEach(x=>x.classList.toggle('on',Math.abs(parseFloat(x.dataset.r)-ZS.RES)<.16));gqMark();
gqs.forEach(x=>x.addEventListener('click',()=>{ZS.RES=parseFloat(x.dataset.r);try{localStorage.lo_res=ZS.RES}catch(_){}resize();gqMark()}));
document.documentElement.classList.toggle('sm',ZS.SMOOTH);
const fxMark=()=>{document.querySelectorAll('#fq button').forEach(x=>x.classList.toggle('on',x.dataset.f===ZS.FXM));const g=document.getElementById('grade'),n=document.getElementById('grain');if(g)g.style.display=ZS.FXM==='off'?'none':'';if(n)n.style.display=ZS.FXM==='off'?'none':''};
fxMark();qMark();
document.querySelectorAll('#cq button').forEach(x=>{x.classList.toggle('on',(x.dataset.s==='1')===ZS.SMOOTH);x.addEventListener('click',()=>{if((x.dataset.s==='1')===ZS.SMOOTH)return;try{localStorage.lo_smooth=x.dataset.s}catch(_){}location.reload()})});
$('begin').addEventListener('click',()=>{if(ZS.SCQ)ZS.playScene(ZS.SCQ);else begin()});
Object.assign(ZS,{goFull,begin});
}
