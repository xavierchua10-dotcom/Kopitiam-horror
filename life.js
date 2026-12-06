/* life.js: an alive shop in Free Explore.
   Two or three customers sit inside at a time. Every so often one stands up, walks out of the front and leaves,
   and another walks in from the street and sits down. Atuk stands behind the counter.
   It only runs in Free Explore (state "free"). The story days place the customers themselves, so nothing here touches them. */
export default function install(ZS){
const {CROWD,atuk,HOME,QROUTE,QI,pose,G}=ZS;
const yawFrom=(fx,fz,tx,tz)=>Math.atan2(-(tx-fx),-(tz-fz));
const ROUTE={};QI.forEach((ci,k)=>{ROUTE[ci]=(QROUTE[k]||[]).slice()});
if(!ROUTE[4].length)ROUTE[4]=[[.2,1.2],[-.4,1.0]];
const DOOR=[[.2,8.6],[.2,4.8],[.2,3.2]];       /* from the street, through the open front, into the shop */
const MAX=3,SPEED=1.15;
const rnd=(a,b)=>a+Math.random()*(b-a);
const A=CROWD.map((c,i)=>({c,i,st:'out',path:[],k:0,t:0,timer:0}));
let on=false,cool=0;
const hide=a=>{a.st='out';a.c.visible=false;pose(a.c,0,'stand')};
function seat(a){const h=HOME[a.i];a.c.visible=true;a.c.position.set(h[0],0,h[1]);a.c.rotation.y=h[2];pose(a.c,0,'sit');a.st='sit';a.timer=rnd(35,70)}
function enter(a){a.c.visible=true;a.c.position.set(DOOR[0][0]+rnd(-.3,.3),0,DOOR[0][1]);a.path=DOOR.slice(1).concat(ROUTE[a.i]);a.k=0;a.st='in';a.t=0;pose(a.c,0,'walk')}
function leave(a){const h=HOME[a.i];pose(a.c,0,'stand');a.c.position.set(h[0],0,h[1]);
  a.path=ROUTE[a.i].slice().reverse().concat([[.2,3.2],[.2,4.8],[.2+rnd(-1,2.5),9.4]]);a.k=0;a.st='out_walk';a.t=0}
function walk(a,dt){
  const p=a.path[a.k];if(!p){return true}
  const c=a.c,dx=p[0]-c.position.x,dz=p[1]-c.position.z,d=Math.hypot(dx,dz);
  c.rotation.y=yawFrom(c.position.x,c.position.z,p[0],p[1]);
  const s=Math.min(d,SPEED*dt);if(d>.001){c.position.x+=dx/d*s;c.position.z+=dz/d*s}
  a.t+=dt*7;pose(c,a.t,'walk');
  if(d<=SPEED*dt+.001){a.k++;if(a.k>=a.path.length)return true}
  return false}
function start(){
  on=true;cool=rnd(5,9);atuk.visible=true;atuk.position.set(3.9,0,3.5);atuk.rotation.y=1.0;pose(atuk,0,'stand');
  const pick=A.slice().sort(()=>Math.random()-.5).slice(0,2);pick.forEach(seat)}
function stop(){on=false;for(const a of A)hide(a)}
G.tick.push(dt=>{
  const free=ZS.state==='free';
  if(!free){if(on)stop();return}
  if(!on)start();
  dt=Math.min(dt,.1);
  let n=0;
  for(const a of A){
    if(a.st==='sit'){a.timer-=dt;if(a.timer<=0&&A.filter(x=>x.st==='sit').length>1)leave(a)}
    else if(a.st==='in'){if(walk(a,dt)){seat(a)}}
    else if(a.st==='out_walk'){if(walk(a,dt))hide(a)}
    if(a.st==='sit'||a.st==='in')n++}
  cool-=dt;
  if(n<MAX&&cool<=0){const free2=A.filter(a=>a.st==='out');if(free2.length){enter(free2[Math.floor(Math.random()*free2.length)]);cool=rnd(7,14)}}});
}
