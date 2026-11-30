/* dread.js: quiet "look away, look back" moments on the night shifts (Days 2 and 3).
   Each one happens while you are looking the other way: the TV is on, a stool has been pulled out, a customer has turned to watch you,
   someone stands in the street. Only a few per night, never the same thing twice, and never during a cutscene. */
export default function install(G){
const {P,CINE,CROWD,stools,shutter}=G;
const FAST=/[?&]dreadfast/.test(location.search)?.06:1;   /* testing only: ?dreadfast shortens every wait */
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* how far (radians) a spot is from the middle of your view */
const off=(x,z)=>Math.abs(wrap(P.yaw-G.yawFrom(P.x,P.z,x,z)));
const dist=(x,z)=>Math.hypot(P.x-x,P.z-z);
const inShop=()=>P.x>-4.6&&P.x<4.6&&P.z>-3.5&&P.z<3.5;
const QUIET=/^d[23]_(chores|bath|radio|rule|blk|back|kitchen|wc|close)$/;
const SCHEDULE={2:[['tv',32],['stool',95]],3:[['turn',28],['street',80],['stool',150]]};
let day=0,t=0,gap=0,done=new Set(),seen=0,turned=null,tvOn=false,stoolMoved=[],figOn=false,orig=null;

function reset(){done=new Set();t=0;gap=0;seen=0;releaseAll()}
function releaseAll(){
  if(tvOn){G.tvSet&&G.tvSet('off');tvOn=false}
  if(figOn){hideFig()}
  if(turned){turned=null}
  if(orig){stools.forEach((s,i)=>{const o=orig[i];if(o){s.position.copy(o.p);s.rotation.y=o.r}});orig=null;stoolMoved=[]}
}
function hideFig(){const F=G.FIG;if(F&&Math.abs(F.position.x-1.2)<.05&&Math.abs(F.position.z-6.6)<.05)F.visible=false;figOn=false}

const EV={
  tv(){   /* the TV switches itself on, behind you */
    if(!G.tvSet||tvOn)return false;
    if(off(4.93,.5)<1.45||dist(4.93,.5)<2.4)return false;
    G.tvSet('static');tvOn=true;seen=0;return true},
  stool(){   /* a stool has been pulled out from a table, as if someone sat down */
    if(!orig)orig=stools.map(s=>({p:s.position.clone(),r:s.rotation.y}));
    const c=stools.map((s,i)=>({s,i})).filter(o=>!stoolMoved.includes(o.i)&&dist(o.s.position.x,o.s.position.z)>3&&off(o.s.position.x,o.s.position.z)>1.45);
    if(!c.length)return false;
    const o=c[Math.floor(Math.random()*c.length)];
    const a=Math.random()*6.28;o.s.position.x+=Math.cos(a)*.5;o.s.position.z+=Math.sin(a)*.5;o.s.rotation.y+=.8+Math.random()*.6;stoolMoved.push(o.i);return true},
  turn(){   /* a customer who was facing the table now has their head turned to you */
    const c=CROWD.filter(x=>x.visible&&x.userData&&x.userData.head&&dist(x.position.x,x.position.z)>3&&dist(x.position.x,x.position.z)<8&&off(x.position.x,x.position.z)>1.45);
    if(!c.length)return false;
    turned=c[Math.floor(Math.random()*c.length)];seen=0;return true},
  street(){   /* a dark figure stands in the street, facing the shop, for as long as you do not look at it */
    const F=G.FIG;if(!F||F.visible||shutter.position.y<3)return false;
    if(off(0,5)<1.45)return false;
    F.position.set(1.2,0,6.6);F.rotation.y=Math.PI;F.visible=true;figOn=true;seen=0;return true}
};

G.tick.push(dt=>{
  const m=/^d([23])_/.exec(G.state);const d=m?+m[1]:0;
  if(d!==day){day=d;reset();return}
  if(!d){return}
  if(G.busy||CINE.on||!QUIET.test(G.state)||!inShop()){
    if(figOn&&G.busy)hideFig();
    return}
  t+=dt;gap-=dt;
  /* the head you cannot see stays turned; a head you are watching turns back after a moment */
  if(turned){const u=turned.userData.head;
    if(turned.visible){const want=Math.max(-1.6,Math.min(1.6,wrap(G.yawFrom(turned.position.x,turned.position.z,P.x,P.z)-turned.rotation.y)));u.rotation.y+=(want-u.rotation.y)*Math.min(1,dt*3)}
    if(off(turned.position.x,turned.position.z)<.5){seen+=dt;if(seen>2.4)turned=null}else seen=Math.max(0,seen-dt)}
  if(tvOn){if(off(4.93,.5)<.55&&dist(4.93,.5)<7){seen+=dt;if(seen>1.3){G.tvSet('off');tvOn=false}}else seen=Math.max(0,seen-dt*.5)}
  if(figOn){if(off(0,5)<.5){seen+=dt;if(seen>1.1)hideFig()}else seen=Math.max(0,seen-dt*.5)}
  /* the next moment of the night */
  const plan=SCHEDULE[d];if(!plan||gap>0)return;
  for(const [id,at] of plan){if(done.has(id)||t<at*FAST)continue;
    if(EV[id]()){done.add(id);gap=38*FAST;(G.dreadLog||(G.dreadLog=[])).push(d+':'+id);
      if(G.flicker&&typeof G.lightF==='number'&&id!=='stool'){const lf=G.lightF;G.flicker([lf*.35,lf*.8,lf*.25,lf],90)}
      break}}
});
}
