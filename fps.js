/* fps.js: a small frame-rate counter for finding which scenes lag. Off by default.
   Turn it on by opening the game with ?fps at the end of the link (stays on until you open it once with ?fps=0).
   Top-left shows the live fps and the scene name. Tap it to see average and lowest fps for every scene you have played. */
export default function install(G){
if(/[?&]fps=0/.test(location.search)){try{localStorage.removeItem('lo_fps')}catch(_){}return}
if(/[?&]fps/.test(location.search)){try{localStorage.setItem('lo_fps','1')}catch(_){}}
let on=false;try{on=localStorage.getItem('lo_fps')==='1'}catch(_){}
if(!on)return;
const box=document.createElement('div');
box.style.cssText='position:fixed;left:6px;top:6px;z-index:99998;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#9be28c;background:rgba(0,0,0,.55);padding:4px 7px;border-radius:7px;pointer-events:auto;white-space:pre;max-height:80vh;overflow:auto';
document.body.appendChild(box);
const stats={};let open=false,last=performance.now(),acc=0,n=0,wMin=1e9,cur=0;
box.addEventListener('click',e=>{open=!open;e.stopPropagation()});
box.addEventListener('pointerdown',e=>e.stopPropagation());box.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
function show(){
  const st=G.state||'-';
  let t=cur+' fps  '+st;
  if(open){
    const rows=Object.keys(stats).map(k=>{const s=stats[k];return [k,s.n/s.t,s.min]}).sort((a,b)=>a[2]-b[2]);
    t+='\n(tap to close)\nscene            avg  low';
    rows.forEach(r=>{t+='\n'+(r[0]+'                ').slice(0,16)+' '+String(Math.round(r[1])).padStart(3)+'  '+(r[2]>900?'-':String(Math.round(r[2]))).padStart(3)});
  }
  box.textContent=t;box.style.color=cur>=50?'#9be28c':cur>=30?'#f0d060':'#ff7a6a';
}
function loop(now){
  const dt=now-last;last=now;
  if(dt<500){acc+=dt;n++;if(dt<wMin)wMin=dt;
    const st=G.state||'-',s=stats[st]||(stats[st]={n:0,t:0,min:999});s.n++;s.t+=dt/1000;
    if(acc>=1000){cur=Math.round(n*1000/acc);const worstSec=cur;if(worstSec<s.min&&s.n>30)s.min=worstSec;acc=0;n=0;wMin=1e9;show()}}
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);show();
}
