/* bridge.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,$,sleep,cv,isLand,scene,camera,M,B,ctex,box,wall,shutter,AABB,stools,flo,BULB,bulbSet,STREAM,tapOn,tapOff,radio,fan,torch,person,pose,CROWD,atuk,HOME,QUEUE,showCrowd,ZONES,drawBoard,doorLeaf,WPS,A,AMBD,AEV,AMB,setTime,applyLights,flicker,P,objT,say,it,FEET,D,nightClock,setClock,CINE,csleep,cineIn,cineOut,camTo,yawTo,yawFrom,sp,shutBlock,tween,stain,cupsD,day1Props,SERVED,DRINKS,mkDrink,svDrink,stOf,mkSteps,takeOrder,padReset,padAdd,padDone,custArrive,truckSwap,chStock,chRefill,KC,chWipe,chCups,atukLeave,drawClock,ALK,startAlarm,stopAlarm,lids,handAct,HMODE,ICF,EYE}=ZS;
/* ---------- hook for the later days (day2.js ...) ---------- */
/* ---- free doors: tap the door button to open it, tap again to close it (store room only so far) ---- */
const DOORS=[];
function toggleDoor(d){if(d.anim)return;d.anim=true;const from=d.g.rotation.y,isClosed=Math.abs(from-d.closed)<.3,to=isClosed?d.open:d.closed;A.door();
  tween(k=>{d.g.rotation.y=from+(to-from)*(k*k*(3-2*k))},620).then(()=>{d.anim=false})}
function regDoor(g,closed,open,pos,aabb,lock){const d={g,closed,open,aabb,anim:false,inb:false,lock},n=DOORS.length;
  d.it=it('door'+n,[pos[0],1.2,pos[1]],()=>Math.abs(g.rotation.y-closed)<.3?'Open the door':'Close the door',()=>!ZS.busy&&!CINE.on&&!d.anim&&!(lock&&lock()),()=>toggleDoor(d),[g]);
  d.it.noMark=true;HMODE['door'+n]=['reach',700];ICF['door'+n]='knock';DOORS.push(d);return d}
function doorTick(){for(const d of DOORS){const closed=Math.abs(d.g.rotation.y-d.closed)<.3;if(closed&&!d.inb){AABB.push(d.aabb);d.inb=true}else if(!closed&&d.inb){const i=AABB.indexOf(d.aabb);if(i>=0)AABB.splice(i,1);d.inb=false}}}
/* day title cards (horror style); every day calls this */
async function dayCard(n,tm,ms=2600){const T=['','Opening','Again','The Knock','The Fire','Goodbye'],S=['','A NORMAL DAY','SOMETHING IS WRONG','DO NOT ANSWER','FIND WHAT IS LEFT','ONE LAST ORDER'],el=$('dday');
  el.className=n===5?'five':'';el.innerHTML=`<i class="bgi" style="background-image:url(cards/d${n}.jpg)"></i><b class="bar"></b><b class="bar b"></b><div class="ct"><div class="k">DAY</div><div class="n" data-t="${n}">${n}</div><div class="t">${T[n]}</div><div class="s">${S[n]}</div></div><div class="cl">${tm}</div><div class="pg"><div class="lt">LOADING</div><div class="ln"><i></i></div></div>`;
  el.style.opacity=1;
  if(/[?&]notap/.test(location.search)){await sleep(ms);el.style.opacity=0;return}      // test runs skip the tap
  await sleep(500);const bar=el.querySelector('.ln i'),lt=el.querySelector('.lt');bar.style.width='100%';await sleep(2100);
  lt.textContent='TAP TO CONTINUE';lt.classList.add('go');el.querySelector('.ln').style.opacity=0;el.style.pointerEvents='auto';
  await new Promise(res=>{const h=()=>{el.removeEventListener('pointerdown',h);res()};el.addEventListener('pointerdown',h)});
  el.style.pointerEvents='';el.style.opacity=0}
const G={torch,dayCard,KC,flo,wall,doorLeaf,regDoor,tm:nightClock,yawFrom,ZONES,AABB,AMB,person,THREE,scene,camera,P,EYE,A,CINE,D,WPS,atuk,CROWD,HOME,QUEUE,FEET,shutter,radio,BULB,STREAM,ALK,stain,cupsD,tick:[],day2:null,day3:null,day4:null,day5:null,stools,fan,
  $,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,handAct,pose,objT,setClock,setTime,applyLights,bulbSet,flicker,tapOn,tapOff,lids,startAlarm,stopAlarm,drawClock,
  showCrowd,drawBoard,day1Props,shutBlock,chWipe,chCups,chStock,chRefill,DRINKS,SERVED,stOf,mkSteps,takeOrder,padReset,padAdd,padDone,custArrive,truckSwap,mkDrink,svDrink,ctex,isLand,atukLeave,M,B,box,
  DOORS,AEV,AMBD,get ac(){return ZS.ac},get master(){return ZS.master},get ambG(){return ZS.ambG},
  get lightF(){return ZS.lightF},get state(){return ZS.state},set state(v){ZS.state=v},get busy(){return ZS.busy},set busy(v){ZS.busy=v},
  setLights(v){ZS.lightsOn=v},setBlur(v){cv.style.transition='filter 1.4s';cv.style.filter=v?'blur(8px)':''}};G.mkCupG=ZS.mkCupG;
/* customers walk in by themselves: when the current chore is an order (auto), the next regular arrives after a few seconds, with a door chime */
{let t=0,wait=4+Math.random()*6;G.tick.push(dt=>{const w=WPS[ZS.state];if(!w||!w.manual||!w.auto||ZS.busy||CINE.on||D.walking||ZS.arriving){t=0;return}
  t+=dt;if(t>wait){t=0;wait=4+Math.random()*7;try{A.tone(1568,1500,.32,.05,'sine');setTimeout(()=>A.tone(1175,1150,.45,.045,'sine'),160)}catch(_){}
   setTimeout(()=>{const w2=WPS[ZS.state];if(w2&&w2.manual&&w2.auto&&!ZS.busy&&!CINE.on)(w2.arrive?w2.arrive():w2.fn())},900)}})}
ZS.FXM=ZS.QM==='high'?'full':ZS.QM==='low'?'off':'auto';
Object.assign(ZS,{doorTick,dayCard,G});
}
