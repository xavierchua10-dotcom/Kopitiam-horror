/* dev.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,$,isLand,scene,ceil,shutter,bulbSet,tapOn,tapOff,torch,pose,CROWD,atuk,HOME,QUEUE,showCrowd,drawBoard,initAudio,setTime,applyLights,lightsOffNow,P,objT,ITS,TFOOD,tableOn,cineLock,cineHome,midnight,D,setClock,CINE,yawFrom,cineAtuk,cineBath,shutBlock,day1Props,SERVED,KC,d1FuseAct,beginDay1,EYE,frame,G,goFull,begin}=ZS;
/* ---- Scenes (testing only: open with ?dev once, ?dev=0 turns it off). Plays one cutscene on its own. ---- */
const QS=new URLSearchParams(location.search);
try{if(QS.get('dev')==='0')localStorage.removeItem('lo_dev');else if(QS.has('dev'))localStorage.lo_dev='1'}catch(_){}
const DEV=(()=>{try{return localStorage.lo_dev==='1'}catch(_){return QS.has('dev')&&QS.get('dev')!=='0'}})();
const SCQ=DEV?QS.get('scene'):null;
function dayBase(time,clock){setTime(time);ZS.lightsOn=true;applyLights(1);objT('');bulbSet(1);tapOff();showCrowd(false);D.crowd=false;QUEUE.forEach(q=>q.visible=false);SERVED.forEach(c=>c.visible=false);
  shutter.position.y=3.6;shutBlock(false);drawBoard(1);day1Props(false);KC.position.set(-3.0,.78,.95);KC.scale.setScalar(1.4);KC.visible=true;
  $('fade').style.transition='opacity .6s';$('fade').style.opacity=0;ZS.busy=false;CINE.noclip=false;atuk.visible=false;atuk.position.set(3.9,0,3.5);atuk.rotation.y=1.0;setClock(clock);P.pitch=0;P.tx=null;EYE.y=1.6}
const SCENES=[
 ['Day 1',[
  ['d1','Start: wake-up, front door',null],
  ['s_intro','Intro cutscene (skippable)',()=>{dayBase('day','6:30 AM');ZS.state='d1_go'}],
  ['s_arrive','Arrive: teasing, lift shutter',()=>{dayBase('day','7:00 AM');shutter.position.y=1.2;shutBlock(true);atuk.visible=true;atuk.position.set(1.9,0,5.0);P.x=.9;P.z=6.6;P.yaw=0;ZS.state='d1_go'}],
  ['s_greet','Atuk greets you',()=>{dayBase('day','7:02 AM');atuk.visible=true;P.x=2.8;P.z=3.05;P.yaw=-2;ZS.state='d1_greet'}],
  ['s_report','Report to Atuk',()=>{dayBase('day','11:30 AM');atuk.visible=true;P.x=2.8;P.z=3.05;P.yaw=-2;ZS.state='d1_report'}],
  ['s_bath','Bathroom light',()=>{dayBase('day','11:40 AM');P.x=-1.2;P.z=2.5;P.yaw=Math.PI/2;ZS.state='d1_bath'}],
  ['s_back','Atuk: "Fixed? Good boy" then evening',()=>{dayBase('day','2:00 PM');atuk.visible=true;P.x=2.8;P.z=3.05;P.yaw=-2;ZS.state='d1_back'}],
  ['s_look','Look outside, vanish, blackout',()=>{dayBase('dusk','5:44 PM');showCrowd(true);atuk.visible=true;P.x=.9;P.z=3.0;P.yaw=0;ZS.state='d1_look'}],
  ['s_evening','Evening talk, lorry passes',()=>{dayBase('dusk','5:40 PM');showCrowd(true);atuk.visible=true;P.x=.6;P.z=2.3;P.yaw=-2.14;ZS.state='d1_rule'}],
  ['s_fuse','Fuse box, crowd wakes, the rules',()=>{dayBase('dusk','5:48 PM');showCrowd(true);atuk.visible=true;lightsOffNow();torch.intensity=12;P.x=-3.0;P.z=.6;P.yaw=yawFrom(-3.0,.6,-4.9,.5);ZS.state='d1_fuse'}],
  ['d1_close','Closing chores (play it, kitchen stare)',null],
  ['s_lock','Lock the shutter',()=>{dayBase('dusk','6:30 PM');if(G.closeInit)G.closeInit();P.x=.3;P.z=5.3;P.yaw=yawFrom(.3,5.3,0,3.9);ZS.state='d1_lock'}],
  ['s_home','Walk home, three knocks',()=>{dayBase('dusk','6:45 PM');shutter.position.y=1.2;shutBlock(true);window.__doorG.rotation.y=0;P.x=6.1;P.z=14.0;P.yaw=0;ZS.state='d1_home'}],
  ['s_midnight','Midnight knock, new hours',()=>{dayBase('day','12:00 AM')}]]],
 ['Day 2 (play it)',[
  ['s2_chores','Chores + restock',null],['s2_bath','Bathroom mirror',null],['s2_rules','Atuk rules, then closing chores',null],['s2_close','Closing chores + lane scare',null],['s2_lock','Lock up, walk home',null]]],
 ['Day 3 (play it)',[
  ['s3_kitchen','Kitchen smoke check',null],['s3_chores','Chores: soot, drinks, gas tank',null],['s3_rules','Atuk rules, then closing chores',null],['s3_wc','Toilet crying + figure',null],['s3_lock','Shutter + figure beside you',null],['s3_close','Closing chores + crying figure',null]]],
 ['Day 4 (play it)',[['s4_find','Search the burning shop',null],['s4_driver','Driver in the hall (end of search)',null]]],
 ['Day 5 (play it)',[['s5_hospital','Waking up in hospital, parents, the news',null]]],
 ['Later days',[['d2','Day 2 start',null],['d3','Day 3 start',null],['d4','Day 4 start',null],['d5','Day 5 start',null],['hall','Hallway (test)',null]]]];
const SCRUN={s_intro:()=>ZS.d1Intro(),s_look:()=>ZS.d1Look(),s_arrive:async()=>{await ZS.d1Knock();await ZS.d1Open()},s_greet:()=>cineAtuk(),s_report:()=>cineAtuk(),s_bath:()=>cineBath(),s_back:()=>cineAtuk(),s_evening:()=>cineAtuk(),s_fuse:()=>d1FuseAct(),s_lock:()=>cineLock(),s_home:()=>cineHome(),s_midnight:()=>midnight()};
function scEnd(key){let e=$('scEnd');if(!e){e=document.createElement('div');e.id='scEnd';e.style.cssText='position:fixed;right:14px;bottom:14px;z-index:99999;display:flex;gap:8px';
  const mk=(t,f,hl)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='margin:0;padding:10px 16px;border-radius:22px;font-size:14px;font-weight:600;background:rgba(15,15,20,.9);box-shadow:none;border:1px solid '+(hl?'#f2b84b':'#3a3a42')+';color:'+(hl?'#f2b84b':'#eee');b.addEventListener('click',f);return b};
  e.append(mk('⟲ Replay scene',()=>{location.href=location.pathname+'?scene='+key},1),mk('Scenes ☰',()=>{location.href=location.pathname+'?menu=1'}));document.body.appendChild(e)}e.style.display='flex'}
ZS.SCONLY=false;
async function playScene(key){
  if(['d1','d2','d3','d4','d5','hall'].includes(key))return chapter(key);
  if(key==='d1_close')return chapter('d1_close');
  if(key.startsWith('s2_'))return chapter(key);
  if(key.startsWith('s3_'))return chapter(key);
  if(key.startsWith('s4_'))return chapter(key);
  if(key.startsWith('s5_'))return chapter(key);
  goFull();$('title').style.display='none';$('chap').style.display='none';initAudio();if(ZS.ac&&ZS.ac.state==='suspended')ZS.ac.resume();
  const row=SCENES.flatMap(g=>g[1]).find(r=>r[0]===key);if(!row||!row[2])return;
  ZS.SCONLY=true;row[2]();
  try{await SCRUN[key]()}catch(err){console.error(err)}
  ZS.busy=false;ZS.state='scene_end';scEnd(key)}
async function chapter(key){
  goFull();$('title').style.display='none';$('chap').style.display='none';initAudio();if(ZS.ac&&ZS.ac.state==='suspended')ZS.ac.resume();
  if(key==='d1')return beginDay1();
  if(key==='d2'&&G.day2)return G.day2();if(key==='d3'&&G.day3)return G.day3();if(key==='d4'&&G.day4)return G.day4();if(key==='d5'&&G.day5)return G.day5();if(key==='hall'&&G.hall)return G.hall();
  if(key==='s5_hospital'){dayBase('day','7:00 AM');showCrowd(false);D.crowd=false;atuk.visible=false;ZS.state='d5_scene';G.d5hospital();return}
  if(key.startsWith('s4_')){dayBase('night','3:40 AM');showCrowd(true);D.crowd=true;atuk.visible=false;ZS.state='d4_find';G.d4wreck&&G.d4wreck();P.x=.6;P.z=2.9;P.yaw=yawFrom(.6,2.9,-2,-.5);if(key==='s4_find')G.d4find();else G.d4driver();return}
  if(key.startsWith('s3_')){const d3b=(t,c)=>{ZS.state='d3_scene';dayBase(t,c);drawBoard(3);day1Props(true);SERVED.forEach(x=>x.visible=false);showCrowd(true);D.crowd=true;CROWD.forEach((c,i)=>{c.position.set(HOME[i][0],0,HOME[i][1]);c.rotation.y=HOME[i][2];pose(c,0,'sit')});atuk.visible=true;pose(atuk,0,'stand')};
    if(key==='s3_kitchen'){d3b('day','6:58 AM');P.x=2.95;P.z=3.05;P.yaw=-2;ZS.state='d3_kitchen';objT('Check the kitchen')}
    else if(key==='s3_chores'){d3b('day','7:20 AM');P.x=2.95;P.z=3.05;P.yaw=-2;ZS.state='d3_chores';objT('Wipe the table')}
    else if(key==='s3_rules'){d3b('dusk','5:40 PM');showCrowd(false);D.crowd=false;P.x=.6;P.z=2.3;P.yaw=-2.14;ZS.state='d3_rule';objT('Talk to Atuk')}
    else if(key==='s3_lock'){d3b('dusk','6:30 PM');showCrowd(false);D.crowd=false;atuk.visible=false;if(G.closeInit)G.closeInit(3);P.x=.3;P.z=5.3;P.yaw=yawFrom(.3,5.3,0,3.9);ZS.state='d3_lock';objT('Lock up')}
    else if(key==='s3_wc'){d3b('dusk','6:12 PM');showCrowd(false);D.crowd=false;atuk.visible=false;P.x=-1.5;P.z=.9;P.yaw=Math.PI/2;ZS.state='d3_close';if(G.closeInit)G.closeInit(3);G.wcTest&&G.wcTest()}
    else if(key==='s3_close'){d3b('dusk','6:05 PM');showCrowd(false);D.crowd=false;atuk.visible=false;P.x=.6;P.z=1.0;P.yaw=.8;ZS.state='d3_close';if(G.closeInit)G.closeInit(3)}
    return}
  if(key.startsWith('s2_')){const d2b=(t,c)=>{ZS.state='d2_scene';dayBase(t,c);drawBoard(2);day1Props(true);SERVED.forEach(x=>x.visible=false)};
    if(key==='s2_chores'){d2b('day','7:10 AM');showCrowd(true);D.crowd=true;CROWD.forEach((c,i)=>{c.position.set(HOME[i][0],0,HOME[i][1]);c.rotation.y=HOME[i][2];pose(c,0,'sit')});atuk.visible=true;pose(atuk,0,'stand');P.x=2.95;P.z=3.05;P.yaw=-2;ZS.state='d2_chores';objT('Wipe the table')}
    else if(key==='s2_bath'){d2b('day','10:15 AM');atuk.visible=true;pose(atuk,0,'stand');tapOn();P.x=-1.2;P.z=2.5;P.yaw=Math.PI/2;ZS.state='d2_bath';objT('The tap is running again')}
    else if(key==='s2_rules'){d2b('dusk','5:40 PM');atuk.visible=true;P.x=.6;P.z=2.3;P.yaw=-2.14;ZS.state='d2_rule';objT('Talk to Atuk')}
    else if(key==='s2_close'){d2b('dusk','6:05 PM');P.x=.6;P.z=1.0;P.yaw=.8;ZS.state='d2_close';if(G.closeInit)G.closeInit(2)}
    else if(key==='s2_lock'){d2b('dusk','6:30 PM');if(G.closeInit)G.closeInit(2);P.x=.3;P.z=5.3;P.yaw=yawFrom(.3,5.3,0,3.9);ZS.state='d2_lock';objT('Lock up')}
    return}
  if(key==='d1_evening'){dayBase('dusk','5:40 PM');showCrowd(true);atuk.visible=true;P.x=.6;P.z=2.3;P.yaw=-2.14;ZS.state='d1_rule';objT('Talk to Atuk');return}
  if(key==='d1_close'){dayBase('dusk','6:05 PM');P.x=.6;P.z=1.0;P.yaw=.8;ZS.state='d1_close';if(G.closeInit)G.closeInit();return}
  if(key==='d1_midnight'){dayBase('day','12:00 AM');await midnight();if(G.day2){ZS.busy=false;ZS.state='d2_intro';G.day2();return}}
}
if(DEV){const ov=document.createElement('div');ov.id='chap';ov.className='card';ov.style.display='none';
 ov.innerHTML='<h1 style="font-size:22px;letter-spacing:4px;margin:0 0 6px">SCENES <span style="font-size:11px;letter-spacing:1px;color:#f2b84b">TEST ONLY</span></h1><div id="chl" style="max-width:640px"></div><button id="chb" style="background:transparent;color:#b9b2d6;box-shadow:none;border:1px solid #4a4566;font-weight:500">Back</button>';
 document.body.appendChild(ov);
 const l=ov.querySelector('#chl');for(const [g,rows] of SCENES){const h=document.createElement('div');h.textContent=g;h.style.cssText='font-size:11px;letter-spacing:2px;color:#f2b84b;margin:8px 0 4px';l.appendChild(h);
  const w=document.createElement('div');w.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:center';l.appendChild(w);
  rows.forEach(([k,t],n)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='margin:0;padding:8px 12px;font-size:12px;font-weight:600;border-radius:10px';b.addEventListener('click',()=>playScene(k));w.appendChild(b)})}
 ov.querySelector('#chb').addEventListener('click',()=>{ov.style.display='none';$('title').style.display='flex'});
 const lk=document.createElement('button');lk.id='chapBtn';lk.textContent='Scenes (test)';lk.style.cssText='margin:6px 0 0;padding:6px 14px;background:transparent;border:0;color:#f2b84b;box-shadow:none;font-size:12px;font-weight:500;letter-spacing:.4px;text-decoration:underline';
 $('begin').after(lk);lk.addEventListener('click',()=>{$('title').style.display='none';ov.style.display='flex'});
 {/* dev-only: stop the random standing figure (Days 2-3) so you can test calmly */
  try{window.__noAmb=localStorage.lo_noamb==='1'}catch(_){}
  const ab=document.createElement('button');ab.style.cssText=lk.style.cssText;const lab=()=>ab.textContent='Random figure: '+(window.__noAmb?'OFF (test)':'ON');lab();
  ab.addEventListener('click',()=>{window.__noAmb=!window.__noAmb;try{localStorage.lo_noamb=window.__noAmb?'1':'0'}catch(_){}lab()});lk.after(ab)}
 if(QS.get('menu')==='1'){$('title').style.display='none';ov.style.display='flex'}
 if(SCQ){$('begin').textContent='Tap to play scene';const r=SCENES.flatMap(g=>g[1]).find(x=>x[0]===SCQ);if(r){const p=document.createElement('p');p.style.cssText='color:#f2b84b;font-size:12px;margin:0 0 8px';p.textContent='Scene: '+r[1];$('begin').before(p)}}}
$('again').addEventListener('click',()=>location.reload());
if('serviceWorker' in navigator){const rg=()=>navigator.serviceWorker.register('sw.js').catch(()=>{});document.readyState==='complete'?rg():addEventListener('load',rg)}
requestAnimationFrame(t=>{ZS.last=t;frame(t)});
G.tick.push(()=>{const on=tableOn();if(TFOOD.visible!==on)TFOOD.visible=on});
G.rnd=ZS.renderer;
window.__lo={rnd:ZS.renderer,chapter,G,day5:()=>G.day5&&G.day5(),day4:()=>G.day4&&G.day4(),day2:()=>G.day2&&G.day2(),day3:()=>G.day3&&G.day3(),hand:()=>[ZS.hV,ZS.hMode],D:()=>D,setState:v=>{ZS.state=v},setTime,shut:()=>shutter.position.y,board:drawBoard,crowd:showCrowd,land:isLand,st:()=>({state:ZS.state,busy:ZS.busy,scareDone:ZS.scareDone,x:P.x,z:P.z,yaw:P.yaw,lights:ZS.lightsOn,cur:ZS.cur&&ZS.cur.id}),goto:(x,z)=>{P.tx=x;P.tz=z},tp:(x,z,y)=>{P.x=x;P.z=z;P.yaw=y||0;P.tx=null},look:(y,p)=>{P.yaw=y;P.pitch=p||0},act:id=>{const o=ITS.find(i=>i.id===id);o.act()},begin};
/* shop ceiling: same grimy plaster as the upper walls + a thin dark rail (single-sided, so top-down shots still see in) */
{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#8d8672';x.fillRect(0,0,32,32);
 let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<26;i++){x.fillStyle='rgba(70,62,46,'+(.06+r()*.1)+')';x.fillRect(r()*32|0,r()*32|0,2+r()*5|0,2+r()*4|0)}
 for(let i=0;i<10;i++){x.fillStyle='rgba(150,140,115,'+(.08+r()*.08)+')';x.fillRect(r()*32|0,r()*32|0,2+r()*4|0,1)}
 x.fillStyle='rgba(55,48,36,.22)';x.fillRect(5,9,5,4);x.fillRect(6,8,3,1);x.fillRect(21,20,6,4);x.fillRect(22,24,3,1);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,3.2);t.magFilter=t.minFilter=THREE.NearestFilter;
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(10,8),new THREE.MeshLambertMaterial({map:t,color:0xbcbcbc,flatShading:true}));
 ce.rotation.x=Math.PI/2;ce.position.set(0,3.0,0);ceil.visible=false;ce.userData.noSoot=1;ce.name='ceiling';scene.add(ce);if(ZS.ceilApply)ZS.ceilApply(ce);
 const rm=new THREE.MeshLambertMaterial({color:0x6b6553,flatShading:true}),rl=[];
 const rb=(w,h,d,px,py,pz)=>{const b=new THREE.BoxGeometry(w,h,d);b.translate(px,py,pz);rl.push(b)};
 rb(9.94,.1,.1,0,2.95,3.91);rb(9.94,.1,.1,0,2.95,-3.91);rb(.1,.1,7.94,-4.91,2.95,0);rb(.1,.1,7.94,4.91,2.95,0);
 const pos=[],nor=[],idx=[];let o=0;rl.forEach(b=>{const p=b.attributes.position,n=b.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}b.index.array.forEach(i=>idx.push(i+o));o+=p.count});
 const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));mg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));mg.setIndex(idx);
 const rail=new THREE.Mesh(mg,rm);rail.userData.noSoot=1;rail.name='ceilrail';scene.add(rail)}
/* sign glow only while the shutter is down: raised, it washed red over the doorway and sky */
G.tick.push(()=>{if(window.__sg)window.__sg.visible=shutter.position.y<2.6});
/* free explore (explore.html): the shop, the street and the house, no story, no objectives */
ZS.FREE=!!window.__FREE;
function freeStart(){goFull();$('title').style.display='none';initAudio();if(ZS.ac&&ZS.ac.state==='suspended')ZS.ac.resume();
  document.body.classList.add('free');dayBase('dusk','6:30 PM');ZS.state='free';objT('');
  window.__doorG.rotation.y=-1.25;P.x=.3;P.z=5.6;P.yaw=yawFrom(.3,5.6,0,3.9);P.pitch=0;
  $('hint').textContent=ZS.PC?'WASD: move · Mouse: look · Esc: free the mouse':isLand()?'Left thumb: move · Right thumb: look':'Tap the floor to walk · drag to look';$('hint').classList.add('on');setTimeout(()=>$('hint').classList.remove('on'),8000)}
Object.assign(ZS,{SCQ,playScene,freeStart});
}
