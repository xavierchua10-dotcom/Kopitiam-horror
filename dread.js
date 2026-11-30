/* dread.js: quiet "look away, look back" moments on the night shifts (Days 2 and 3).
   Each one happens while you are looking the other way: the TV is on, a stool has been pulled out, a customer has turned to watch you. Only a few per night, never the same thing twice, and never during a cutscene. */
export default function install(G){
const {P,CINE,CROWD,stools}=G;
const FAST=/[?&]dreadfast/.test(location.search)?.06:1;   /* testing only: ?dreadfast shortens every wait */
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* how far (radians) a spot is from the middle of your view */
const off=(x,z)=>Math.abs(wrap(P.yaw-G.yawFrom(P.x,P.z,x,z)));
const dist=(x,z)=>Math.hypot(P.x-x,P.z-z);
const inShop=()=>P.x>-4.6&&P.x<4.6&&P.z>-3.5&&P.z<3.5;
const QUIET=/^d[23]_(chores|bath|radio|rule|blk|back|kitchen|wc|close)$/;
const SCHEDULE={2:[['tv',32],['echo',75],['stool',115]],3:[['hum',22],['turn',28],['stool',105]]};
let day=0,t=0,gap=0,done=new Set(),seen=0,turned=null,tvOn=false,stoolMoved=[],orig=null,humL=null,humT=0,humWho=null;
const SX=()=>G.SFX&&G.SFX.has&&G.SFX;

function reset(){done=new Set();t=0;gap=0;seen=0;releaseAll()}
function releaseAll(){
  if(humL){humL.stop(.3);humL=null;humWho=null}
  if(tvOn){G.tvSet&&G.tvSet('off');tvOn=false}
  if(turned){turned=null}
  if(orig){stools.forEach((s,i)=>{const o=orig[i];if(o){s.position.copy(o.p);s.rotation.y=o.r}});orig=null;stoolMoved=[]}
}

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
  echo(){   /* far away, the crash plays again: a lorry, metal, glass. The 5:48 PM that never ended */
    const S=SX();if(!S||!S.has('truck_pass')||!S.has('metal_resonance'))return false;
    S.play('truck_pass',{g:.32,lp:650,wet:.7,rate:.9});
    S.play('metal_resonance',{g:.34,lp:800,rate:.6,wet:.6,at:1.1});
    if(S.has('clink'))S.play('clink',{g:.22,lp:1500,wet:.7,rate:.8,at:1.5});
    return true},
  hum(){   /* a customer hums, low and tuneless, until you look at them */
    const S=SX();if(!S||!S.has('harmonized_tone_pleasant_but_spooky'))return false;
    const c=CROWD.filter(x=>x.visible&&x.userData&&x.userData.head&&dist(x.position.x,x.position.z)>2.5&&dist(x.position.x,x.position.z)<8&&off(x.position.x,x.position.z)>1.2);
    if(!c.length)return false;
    humWho=c[Math.floor(Math.random()*c.length)];humT=0;seen=0;
    humL=S.loop('harmonized_tone_pleasant_but_spooky',{g:.2,lp:1400,rate:.82,fade:1.5,amb:true});return true},
  turn(){   /* a customer who was facing the table now has their head turned to you */
    const c=CROWD.filter(x=>x.visible&&x.userData&&x.userData.head&&dist(x.position.x,x.position.z)>3&&dist(x.position.x,x.position.z)<8&&off(x.position.x,x.position.z)>1.45);
    if(!c.length)return false;
    turned=c[Math.floor(Math.random()*c.length)];seen=0;return true}
};

G.tick.push(dt=>{
  const m=/^d([23])_/.exec(G.state);const d=m?+m[1]:0;
  if(d!==day){day=d;reset();return}
  if(!d){return}
  if(G.busy||CINE.on||!QUIET.test(G.state)||!inShop()){
    return}
  t+=dt;gap-=dt;
  /* the head you cannot see stays turned; a head you are watching turns back after a moment */
  if(turned){const u=turned.userData.head;
    if(turned.visible){const want=Math.max(-1.6,Math.min(1.6,wrap(G.yawFrom(turned.position.x,turned.position.z,P.x,P.z)-turned.rotation.y)));u.rotation.y+=(want-u.rotation.y)*Math.min(1,dt*3)}
    if(off(turned.position.x,turned.position.z)<.5){seen+=dt;if(seen>2.4)turned=null}else seen=Math.max(0,seen-dt)}
  if(humL&&humWho){humT+=dt;
    if(off(humWho.position.x,humWho.position.z)<.55&&dist(humWho.position.x,humWho.position.z)<8){humL.stop(.12);humL=null;humWho=null}   /* it stops the moment you look */
    else if(humT>26){humL.stop(2.5);humL=null;humWho=null}}
  if(tvOn){if(off(4.93,.5)<.55&&dist(4.93,.5)<7){seen+=dt;if(seen>1.3){G.tvSet('off');tvOn=false}}else seen=Math.max(0,seen-dt*.5)}
  /* the next moment of the night */
  const plan=SCHEDULE[d];if(!plan||gap>0)return;
  for(const [id,at] of plan){if(done.has(id)||t<at*FAST)continue;
    if(EV[id]()){done.add(id);gap=38*FAST;(G.dreadLog||(G.dreadLog=[])).push(d+':'+id);
      if(G.flicker&&typeof G.lightF==='number'&&id!=='stool'&&id!=='echo'&&id!=='hum'){const lf=G.lightF;G.flicker([lf*.35,lf*.8,lf*.25,lf],90)}
      break}}
});
}
