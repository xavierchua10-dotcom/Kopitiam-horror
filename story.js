/* story.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,$,sleep,scene,M,B,ledge,shutter,AABB,seat,radio,fuse,torch,dawn,cup,slip,fig,pose,CROWD,atuk,NAMEOF,NPCS,D_ATUK,D_ME,doorMesh,PHOTO,doorSeen,doorOut,WPS,A,setTime,flicker,lightsOnNow,lightsOffNow}=ZS;
/* ---------- state + story ---------- */
ZS.state='title';ZS.busy=false;ZS.scareDone=false;ZS.lookT=0;ZS.walkT=0;
const P={x:0,z:3,yaw:0,pitch:0,tx:null,tz:null,bob:0,fy:null};
ZS.OBJB='';const objT=s=>{ZS.OBJB=s;$('obj').textContent=s};
const VOW=[[730,1090],[530,1840],[270,2290],[570,840],[300,870]];
function speak(g,dur,f0,vol=1){const u=g.userData,rate=g===atuk?3.4:4.4,n=Math.max(2,Math.round(dur*rate)),seg=dur/n,syl=[];
  for(let k=0;k<n;k++)syl.push([k*seg+Math.random()*seg*.12,seg*(.55+Math.random()*.25),.55+Math.random()*.45]);
  u.talk={t0:performance.now(),syl,end:dur};if(!ZS.ac)return;const t0=ZS.ac.currentTime+.02;
  for(const [st,d,a] of syl){const v=VOW[Math.random()*5|0],f=f0*(1+(Math.random()-.5)*.25)*(1-.1*st/dur);
    const o=ZS.ac.createOscillator(),o2=ZS.ac.createOscillator(),ga=ZS.ac.createGain(),mix=ZS.ac.createGain();o.type=o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f*1.012;mix.gain.value=.5;o.connect(mix);o2.connect(mix);
    [[v[0],1],[v[1],.5]].forEach(([fc,w])=>{const b=ZS.ac.createBiquadFilter();b.type='bandpass';b.frequency.value=fc;b.Q.value=fc/110;const gg=ZS.ac.createGain();gg.gain.value=w;mix.connect(b);b.connect(gg);gg.connect(ga)});
    const T=t0+st,pk=.45*a*vol;ga.gain.setValueAtTime(0,T);ga.gain.linearRampToValueAtTime(pk,T+d*.25);ga.gain.linearRampToValueAtTime(0,T+d);ga.connect(ZS.master);o.start(T);o2.start(T);o.stop(T+d+.05);o2.stop(T+d+.05)}}
function npcTick(dt){for(const g of NPCS){if(!g.visible)continue;const u=g.userData,dx=P.x-g.position.x,dz=P.z-g.position.z,d=Math.hypot(dx,dz);
  let tgt=0;if(d<4.5){let a=Math.atan2(dx,dz)-(g.rotation.y+Math.PI);a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<1.9)tgt=Math.max(-1.05,Math.min(1.05,a))}
  u.head.rotation.y+=(tgt-u.head.rotation.y)*Math.min(1,dt*5);u.head.rotation.x=tgt?.06:0;
  /* idle life: slow breathing + weight-shift sway (additive, so scenes that pose the body still work); the chatting pair nod */
  {const w=u.sw||(u.sw={z:0,x:0,y:0,py:0,ph:NPCS.indexOf(g)*1.7+.4}),b=u.body;
   if(w.z||w.x||w.y||w.py){b.rotation.z-=w.z;b.rotation.x-=w.x;b.rotation.y-=w.y;b.position.y-=w.py;w.z=w.x=w.y=w.py=0}
   if(u.mode!=='walk'&&!u.noSway){const t=performance.now()/1000,s1=Math.sin(t*.9+w.ph),c1=Math.sin(t*1.7+w.ph);
    w.z=s1*.03;w.x=c1*.01;w.y=s1*.04;w.py=Math.abs(c1)*.01;b.rotation.z+=w.z;b.rotation.x+=w.x;b.rotation.y+=w.y;b.position.y+=w.py;
    if((g===CROWD[3]||g===CROWD[1])&&g.position.z>4.3)u.head.rotation.x+=Math.max(0,Math.sin(t*2.2+w.ph))*.1}}
  let m=0;const tk=u.talk;if(tk){const t=(performance.now()-tk.t0)/1000;if(t>tk.end+.2)u.talk=null;else for(const [st,dd,a] of tk.syl){if(t>=st&&t<=st+dd){m=Math.sin((t-st)/dd*Math.PI)*a;break}}}
  u.mouth.visible=m>.08;u.mouth.scale.y=.08+m;u.mouth.scale.x=1.5-m*.3}}
let lastNpc=null,lastNpcT=0;
const NCOL={'YOU':'#bfe3ff','ATUK':'#f2b531','AH SENG':'#7fe0a8','MAK CIK':'#ff9fc0','RAJ':'#ffb26b','PAK HASSAN':'#c4a6ff','MEI LING':'#ff7f7f','DRIVER':'#b8b8b8'};
const TR=[['kopi-o kurang manis, ya?','Black coffee, less sugar, yes?'],['kopi-o kurang manis','Black coffee, less sugar.'],['kopi, roti bakar. kurang butter.','Coffee, toast. Less butter.'],['teh tarik, adik. panas-panas.','Pulled tea, young one. Piping hot.'],['teh-c peng','Iced tea with milk.'],['faham, atuk','Understood, Atuk.'],['faham?','Understood?'],['atuk balik dulu','Atuk is going home first.'],['siapa tu?','Who is it?'],['belum buka lagi ke?','Not open yet?'],['petrol naik lagi, you tau?','Petrol went up again, you know?'],['semalam punya bola, tak tengok ke?',"Last night's football, you didn't watch?"],['roti bakar sini memang best.','The toast here is really the best.'],['dulu satu roti bakar, lima puluh sen je.','Before, one toast was only fifty sen.'],['panas betul hari ni.','So hot today.'],['kopi sini sama macam dulu-dulu.','The coffee here is the same as always.'],['kopi sini sama macam dulu','The coffee here is the same as before.'],['adik, rajin betul. seorang je jaga ke?','Young one, so hardworking. Looking after it alone?'],['boss, cepat sikit boleh? nak pergi kerja.','Boss, can you hurry a bit? I need to go to work.'],['eh, gula habis ke?','Excuse me, is the sugar finished?'],['tidur cepat','Sleep early.'],['jangan buka','Do not open.'],['jangan jawab','Do not answer.'],['dengar ah','Listen.'],['dia datang! lari, cucu! lari!',"He's coming! Run, grandchild! Run!"],['cucu! tolong! tolong!','Grandchild! Help! HELP!'],['cucu... tolong...','Grandchild... help...'],['maaf... tolong... buka pintu...','Sorry... help... open the door...'],['buka! buka pintu!','OPEN! OPEN THE DOOR!'],['sebuah lori hilang kawalan dan melanggar sebuah kedai kopi di jalan','a lorry lost control and crashed into a coffee shop on Jalan'],['balik rumah','Go home.'],['terima kasih','Thank you.'],['maaf','Sorry.'],['bangun','Wake up.'],['masuk','Come in.'],['tutup','closed'],
['eh... dah pukul berapa?','Eh... what time is it?'],['dah lewat... anak saya tunggu.','It is late... my child is waiting.'],['bos... kopi saya belum habis.',"Boss... my coffee isn't finished."],['muka surat tujuh... belum sempat.',"Page seven... haven't got to it yet."],['saya kena balik. hari jadi anak saya.',"I have to go home. It's my child's birthday."],['hati-hati balik, ya.','Take care going home, okay?']].sort((a,b)=>b[0].length-a[0].length);
function transOf(t){let w=t.toLowerCase().replace(/[“”"]/g,'').replace(/\s+/g,' '),full=w.replace(/[^a-z]/g,'').length,out=[],got=0;
  for(const [k,v] of TR){const p=w.indexOf(k);if(p<0)continue;const L=k.replace(/[^a-z]/g,'').length;w=w.slice(0,p)+' '.repeat(k.length)+w.slice(p+k.length);got+=L;out.push([k,v,L])}
  if(!out.length)return '';const whole=got/Math.max(1,full)>.6;
  return out.map(([k,v])=>whole?v:'“'+k+'” = '+v).join(' · ')}
async function say(t,ms=2600,who){const s=$('sub');{const w=t.startsWith('ATUK:')?atuk:who;if(w&&w.visible)speak(w,Math.max(.8,Math.min(ms/1000-.4,t.length*.06)),w.userData.f0,Math.max(.15,Math.min(1,2.2/(1+Math.hypot(P.x-w.position.x,P.z-w.position.z)))))}const mm=/^([A-Z][A-Z ]{1,11})(?:>([A-Z][A-Z ]{0,11}))?: (.*)$/.exec(t),nm=who&&NAMEOF.get(who);let nme=null,body=t,tgt=null;if(mm){nme=mm[1];tgt=mm[2]||null;body=mm[3]}else if(nm)nme=nm;
  if(nme==='ATUK'&&!tgt)tgt='YOU';
  let self=false;if(nme==='YOU'&&!tgt){if(/^\.*Atuk(\.\.\.|\?|,)/.test(body)||/,\s*Atuk[.?!,]/.test(body))tgt='ATUK';else{const cm=/(Mak Cik|Ah Seng|Mei Ling|Raj|Pak Hassan)/.exec(body);if(cm)tgt=cm[1].toUpperCase();else if(/^d(3_look|4_find|5_serve)/.test(ZS.state)&&lastNpc&&performance.now()-lastNpcT<30000)tgt=lastNpc;else if(!/^[^a-z]*[A-Z]{3,}[^a-z]*$/.test(body))self=true}}
  const tr=transOf(body),esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;'),col=nme&&(NCOL[nme]||'var(--acc)'),tl=tgt==='YOU'?'you':tgt==='ALL'?'everyone':tgt?tgt.toLowerCase().replace(/(^|\s)\w/g,m=>m.toUpperCase()):'';
  if(nme&&nme!=='YOU'&&nme!=='ATUK'&&NAMEOF.size&&[...NAMEOF.values()].includes(nme)){lastNpc=nme;lastNpcT=performance.now()}
  s.className='';s.classList.toggle('nar',!nme);s.classList.toggle('self',self);
  const hi=x=>esc(x).replace(/\b(kopi[- ]?[OC]?(?: (?:kurang manis|gao|siew dai|kosong|peng))*|teh[- ]?[OC]?(?: (?:kurang manis|gao|siew dai|kosong|peng))*|milo(?: dinosaur)?)/gi,'<span class="kw">$1</span>'),nmT=nme&&nme.toLowerCase().replace(/(^|\s)\w/g,m=>m.toUpperCase());
  s.innerHTML=(nme&&!self?'<span class="nm">'+nmT+': </span>':'')+(self?'<span class="sf">('+hi(body)+')</span>':hi(body))+(nme?'<span class="ar">\u25BC</span>':'')+(tr?'<i>'+esc(tr)+'</i>':'');s.dataset.k=t;s.classList.add('on');if(tr)ms+=900;await(ZS.CINE.on?ZS.csleep(ms):sleep(ms));if(s.dataset.k===t)s.classList.remove('on')}
const ITS=[];const lab=o=>typeof o.label==='function'?o.label():o.label;
function it(id,pos,label,enabled,act,meshes){const o={id,pos:new THREE.Vector3(...pos),label,enabled,act};for(const m of meshes)m.traverse(n=>{if(n.isMesh)n.userData.it=o});ITS.push(o);return o}
it('radio',[4.15,1.2,-.2],'Turn off the radio',()=>ZS.state==='lit1',radioAct,[radio]);
it('shutter',[0,1.2,3.9],()=>(ZS.state==='d1_open'||ZS.state==='d2_open'||ZS.state==='d3_open'||ZS.state==='d4_popen')?'Lift the shutter':'Lower the shutter',()=>ZS.state==='lit1'||ZS.state==='d1_open'||ZS.state==='d2_open'||ZS.state==='d3_open'||ZS.state==='d4_popen',shutterAct,[shutter]);
it('fuse',[-4.9,1.5,.5],'Check the fuse box',()=>ZS.state==='dark',fuseAct,[fuse]);
it('hatch',[0,1.3,-3.9],'Check the kitchen hatch',()=>ZS.state==='lit2',hatchAct,[cup,slip,ledge]);
async function photoAct(){if(ZS.busy||ZS.CINE.on)return;ZS.busy=true;const po=ITS.find(i=>i.id==='photo');if(po)po.noMark=true;const x0=P.x,z0=P.z,y0=P.yaw;await ZS.cineIn();A.click();
  await ZS.camTo(4.55,21.3,Math.PI,-.02,700);
  await say(ZS.sp('YOU','Atuk and me, in front of the shop.'),2400);
  await say(ZS.sp('YOU','He told me to smile. Then he forgot to smile himself.'),3200);
  await ZS.camTo(x0,z0,y0,0,700);ZS.busy=false;await ZS.cineOut()}
/* manual chores: stand in the ring, then tap the button (nothing starts by itself) */
const MAN=it('man',[0,1.1,0],()=>{const w=WPS[ZS.state];return (w&&w.lab)||ZS.OBJB},()=>{const w=WPS[ZS.state];return !!(w&&w.manual&&!w.auto&&!ZS.busy&&!ZS.CINE.on&&Math.hypot(P.x-w.x,P.z-w.z)<w.r+.55)},()=>{const w=WPS[ZS.state];if(w&&w.fn)w.fn()},[]);
/* the morning table: Mama's breakfast and a note, on Days 2 and 3 (gone on Day 4) */
const TFOOD=new THREE.Group();TFOOD.visible=false;scene.add(TFOOD);
{const pl=new THREE.Mesh(new THREE.CylinderGeometry(.17,.15,.025,18),M(0xf1ece0));pl.position.set(11.1,.795,21.25);TFOOD.add(pl);
 const t1=new THREE.Mesh(new THREE.BoxGeometry(.16,.03,.1),M(0xc98a3c));t1.position.set(11.07,.825,21.25);t1.rotation.y=.2;TFOOD.add(t1);
 const t2=new THREE.Mesh(new THREE.BoxGeometry(.15,.02,.09),M(0xd8a35a));t2.position.set(11.1,.848,21.27);t2.rotation.y=-.15;TFOOD.add(t2);
 const cp=new THREE.Mesh(new THREE.CylinderGeometry(.045,.037,.08,12),M(0xe8e4da));cp.position.set(11.38,.83,21.2);TFOOD.add(cp);
 const cv=document.createElement('canvas');cv.width=128;cv.height=160;const cx=cv.getContext('2d');cx.fillStyle='#f4efe0';cx.fillRect(0,0,128,160);cx.fillStyle='#3a3530';cx.font='bold 15px serif';['Eat first.','Mama & Papa','went out early.','Always busy','lately.'].forEach((t,i)=>cx.fillText(t,12,34+i*24));
 const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const nt=new THREE.Mesh(new THREE.PlaneGeometry(.2,.25),new THREE.MeshBasicMaterial({map:tx}));nt.position.set(10.75,.783,21.35);nt.rotation.set(-Math.PI/2,0,.25);TFOOD.add(nt);}
const tableOn=()=>/^d[23]_go$/.test(ZS.state);
let tnoteSeen={};
async function tnoteAct(){if(ZS.busy||ZS.CINE.on)return;ZS.busy=true;const d=ZS.state[1];tnoteSeen[d]=1;const x0=P.x,z0=P.z,y0=P.yaw;await ZS.cineIn();A.click();
  await ZS.camTo(11.1,19.9,ZS.yawFrom(11.1,19.9,10.9,21.3),-.5,800);
  if(d==='2')await say('A note by the plate: "Eat first. Mama and Papa went out early. Always busy lately."',4200);
  else{await say('The toast is cold. The note is the same.',2800);await say('She never says where they went.',2600)}
  await ZS.camTo(x0,z0,y0,0,700);ZS.busy=false;await ZS.cineOut()}
it('tnote',[10.9,.85,21.3],'Read the note',()=>tableOn()&&!ZS.busy&&!ZS.CINE.on&&Math.hypot(P.x-11.1,P.z-21.3)<2.6,tnoteAct,[]);
it('photo',[4.55,1.2,22.45],'Look at the photo',()=>!ZS.busy&&!ZS.CINE.on&&P.x>3&&P.x<15.5&&P.z>15,photoAct,PHOTO);
const hatchIt=ITS[3];
const DOORBLK=[5.5,6.7,14.85,15.2];
it('housedoor',[6.1,1.2,15.1],()=>/^d[1-5]_go$|^d4_pgo$/.test(ZS.state)?'Open the door':'Go inside',()=>ZS.state==='leave'||(/^d[1-5]_go$|^d4_pgo$/.test(ZS.state)&&!ZS.busy&&!ZS.CINE.on&&P.z>15.3&&P.x>4.3&&P.x<7.9),houseAct,[doorMesh]);
async function radioAct(){ZS.busy=true;A.click();A.static(.12);await say('The radio hisses. Nobody tuned it.',2400);A.static(.2);await say('"...order forty-two..."',2300);A.static(.28);await say('"...still waiting..."',2300);A.static(0);A.sting();lightsOffNow();torch.intensity=26;ZS.state='dark';objT('Find the fuse box');ZS.busy=false;say('Something scrapes, far off in the dark.',2800);setTimeout(()=>A.scrape(),600)}
async function fuseAct(){ZS.busy=true;A.click();await say('The breaker is warm to the touch.',1800);torch.intensity=0;await lightsOnNow();ZS.state='lit2';fig.visible=true;objT('Check the kitchen hatch');ZS.busy=false;say('The lights are back.',1800)}
async function doScare(){ZS.busy=true;lightsOffNow();A.sting();await sleep(800);fig.visible=false;seat.position.set(2.45,.23,-.55);seat.rotation.y=.7;A.scrape();await sleep(500);await lightsOnNow();ZS.scareDone=true;await say('The stool is still swaying.',2300);ZS.busy=false}
async function hatchAct(){ZS.busy=true;A.click();if(!ZS.scareDone){await doScare();ZS.busy=true}
  cup.visible=true;await say('A cold cup of kopi on the ledge.',2400);slip.visible=true;await say('Under it, a paper slip. No. 42.',2600);
  A.static(.25);await say('"...order forty-two. Ready."',2800);A.static(0);
  A.rumble();dawn.intensity=4;await sleep(2000);
  ZS.state='leave';objT('Go home');ZS.busy=false;say('Grey light outside. Your house is across the road.',3200)}
async function cineLock(){if(ZS.busy||ZS.CINE.on||ZS.D.walking)return;ZS.busy=true;if(ZS.G.lockReveal)ZS.G.lockReveal();await ZS.cineIn();
  if(ZS.G.lockStare){ZS.busy=false;await ZS.G.lockStare(true);ZS.busy=true}
  await ZS.camTo(.3,5.2,ZS.yawFrom(.3,5.2,0,3.9),.1,900);
  ZS.handAct('lift',2000);A.scrape();await ZS.tween(k=>{shutter.position.y=3.6-2.4*k;P.pitch=.1-.25*k},1800);ZS.shutBlock(true);
  A.click();ZS.handAct('reach',1200);await say('You pull the padlock through. Click.',2200);
  await ZS.camTo(.3,5.2,ZS.yawFrom(.3,5.2,6.1,14),0,1200);
  ZS.state='d1_home';window.__doorG.rotation.y=0;ZS.setClock('6:45 PM');objT('Go home');ZS.busy=false;await ZS.cineOut()}
async function shutterAct(){A.click();
  if(ZS.state==='d1_open'){ZS.busy=true;A.shutter();ZS.shutBlock(false);atuk.visible=true;await ZS.tween(k=>{shutter.position.y=1.2+2.4*k},1700);ZS.state='d1_greet';ZS.setClock('7:02 AM');objT('Talk to Atuk');ZS.busy=false;ZS.queueIn();say('Warm air. Toast. The queue shuffles in behind you.',2800);return}
  if(ZS.state==='d3_open'||ZS.state==='d4_popen'){const p4=ZS.state==='d4_popen';ZS.busy=true;A.shutter();ZS.shutBlock(false);await ZS.tween(k=>{shutter.position.y=1.2+2.4*k},1700);ZS.state=p4?'d4_pin':'d3_in';ZS.setClock('7:00 AM');objT('Go inside');ZS.busy=false;say(p4?'Cold air. It smells of rain and petrol.':'Warm air. And a thin smell of smoke.',2600);return}
  if(ZS.state==='d2_open'){ZS.busy=true;A.shutter();ZS.shutBlock(false);await ZS.tween(k=>{shutter.position.y=1.2+2.4*k},1700);ZS.state='d2_in';ZS.setClock('7:00 AM');objT('Go inside');ZS.busy=false;say('Warm air. Empty tables. Just you.',2600);return}
  if(ZS.state==='d1_lock'){if(P.z<4.3){say('Lock up from the outside.',2200);return}ZS.busy=true;A.shutter();await ZS.tween(k=>{shutter.position.y=3.6-2.4*k},1700);ZS.shutBlock(true);A.jiggle();await sleep(1200);A.click();await say('You pull the padlock through. Click.',2400);ZS.state='d1_home';window.__doorG.rotation.y=0;ZS.setClock('6:45 PM');objT('Go home');ZS.busy=false;return}
  ZS.busy=true;await say('It will not come down. Like something is holding it from outside.',2800);ZS.busy=false}
/* ---- Day 1 ending cutscene: knock, Atuk opens, step in, the fourth knock ---- */
const FEET=new THREE.Group();FEET.visible=false;scene.add(FEET);
{const st=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.5),B(0xf2d48a,{transparent:true,opacity:.55,fog:false}));st.rotation.x=-Math.PI/2;st.position.set(6.1,.03,15.35);FEET.add(st);
 for(const dx of[-.3,.3]){const f=new THREE.Mesh(new THREE.PlaneGeometry(.2,.3),B(0x050506,{fog:false}));f.rotation.x=-Math.PI/2;f.position.set(6.1+dx,.04,15.2);FEET.add(f)}}
async function cineHome(){if(ZS.busy||ZS.CINE.on)return;ZS.busy=true;await ZS.cineIn();const dg=window.__doorG;dg.rotation.y=0;
  await ZS.camTo(6.3,12.6,ZS.yawFrom(6.3,12.6,6.1,15),0,900);
  await say('The door is locked. Atuk is already home.',2200);
  ZS.handAct('knock',2300);for(let i=0;i<3;i++){A.knock();await ZS.csleep(650)}
  await ZS.csleep(700);A.tone(170,110,.7,.05,'sawtooth');
  atuk.visible=true;atuk.position.set(6.1,0,15.85);atuk.rotation.y=0;pose(atuk,0,'stand');
  await ZS.tween(k=>{dg.rotation.y=-1.25*k},900);
  await ZS.camTo(6.4,12.4,ZS.yawFrom(6.4,12.4,6.1,15.8),-.03,900);
  await say(ZS.sp('ATUK','Three knocks. Okay. Come in.'),2400);
  await ZS.camTo(6.1,15.4,Math.PI,0,900);
  {let cx=6.1,cz=15.85;for(const [tx,tz] of [[6.1,17.0],[6.5,20.5],[7.2,20.5],[9.1,20.4],[9.1,19.4],[9.1,18.3]]){const dx=tx-cx,dz=tz-cz,L=Math.hypot(dx,dz),x0=cx,z0=cz,ry=atuk.rotation.y,ty=Math.atan2(-dx,-dz),dyy=((ty-ry+Math.PI*3)%(Math.PI*2))-Math.PI;
    await ZS.tween(k=>{atuk.position.set(x0+dx*k,0,z0+dz*k);atuk.rotation.y=ry+dyy*Math.min(1,k*6);pose(atuk,performance.now()/170,'walk');
      if(atuk.position.x<7.3){const dy=Math.atan2(Math.sin(ZS.yawTo(atuk.position.x,atuk.position.z)-P.yaw),Math.cos(ZS.yawTo(atuk.position.x,atuk.position.z)-P.yaw));P.yaw+=dy*.08}},L/2.0*1000);cx=tx;cz=tz}}
  atuk.visible=false;pose(atuk,0,'stand');
  await ZS.camTo(6.1,16.3,Math.PI,0,700);
  await ZS.tween(k=>{dg.rotation.y=-1.25*(1-k)},700);A.tone(90,60,.25,.18,'sine');A.click();
  await ZS.camTo(6.1,17.3,0,-.42,1100);
  flicker([.45,1,.3,.8],90);await ZS.csleep(900);
  FEET.visible=true;await ZS.csleep(2000);
  A.knock();await ZS.tween(k=>{P.pitch=-.42+Math.sin(k*18)*.012*(1-k)},320);await ZS.csleep(1500);
  await say(ZS.sp('ATUK','Do not open it. Go to sleep.'),2600);await ZS.csleep(600);
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=1;await sleep(1800);
  FEET.visible=false;await ZS.cineOut();
  if(ZS.SCONLY){ZS.busy=false;return}
  await midnight();
  if(ZS.G.day2){ZS.busy=false;ZS.state='d2_intro';ZS.G.day2();return}
  $('endh').textContent='END OF DAY 1';$('endp').textContent='Nothing strange happened today. Remember the rule: three knocks.';$('endl').textContent='Kopitiam Horror · Day 2 is coming';
  $('end').style.display='flex';ZS.busy=false;ZS.state='end'}
/* ---- midnight: three knocks, Atuk at your bedroom door ---- */
const HALLGLOW=new THREE.PointLight(0xffb36b,0,7);HALLGLOW.position.set(13.1,2.1,21.2);scene.add(HALLGLOW);
let midDone=null;
WPS.d1_midnight={x:13.1,z:18.35,r:.6,tx:13.1,tz:19.4,lab:'Open the door',manual:true,go:1,fn:()=>midnightDoor()};
async function midnight(){
  ZS.busy=true;setTime('night');lightsOffNow();ZS.setClock('12:00 AM');atuk.visible=false;D_ME.rotation.y=0;
  ZS.CINE.noclip=true;ZS.EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=Math.PI;P.pitch=.9;P.tx=null;P.fy=null;
  await ZS.cineIn();
  const dc=$('dcard');dc.innerHTML='MIDNIGHT<small>12:00 AM</small>';dc.style.opacity=1;$('fade').style.transition='opacity 1.2s';$('fade').style.opacity=0;await sleep(2200);dc.style.opacity=0;
  await sleep(900);for(let i=0;i<3;i++){A.knock();await sleep(700)}
  await say(ZS.sp('ATUK>YOU','Cucu. Bangun.'),1800);
  /* you get up: eyes up from the pillow, stand, control returns */
  await Promise.all([ZS.camTo(13.7,17.8,ZS.yawFrom(13.7,17.8,13.1,19.4),.02,1400),ZS.tween(k=>{ZS.EYE.y=.62+(1.6-.62)*k},1400)]);
  ZS.EYE.y=1.6;ZS.CINE.noclip=false;P.pitch=0;
  await say(ZS.sp('YOU','...Somebody is knocking.'),1800);
  ZS.state='d1_midnight';objT('Open the door');await ZS.cineOut();ZS.busy=false;
  await new Promise(r=>{midDone=r})}
async function midnightDoor(){
  if(ZS.busy||ZS.CINE.on)return;ZS.busy=true;A.click();await ZS.cineIn();
  await ZS.camTo(13.1,18.4,ZS.yawFrom(13.1,18.4,13.1,19.6),.02,800);
  atuk.visible=true;atuk.position.set(13.1,0,19.7);atuk.rotation.y=0;pose(atuk,0,'stand');A.door();await ZS.tween(k=>{const e=k*k*(3-2*k);D_ME.rotation.y=1.45*e;HALLGLOW.intensity=1.3*Math.min(1,e*1.6)},800);HALLGLOW.intensity=1.3;await ZS.csleep(500);
  await say(ZS.sp('YOU>ATUK','Atuk...? What time is it?'),2200);
  await say(ZS.sp('ATUK','Listen. From tomorrow, the shop opens at eight in the evening and closes at two in the morning.'),3600);
  await say(ZS.sp('YOU>ATUK','Eight in the evening? But we always open seven to five...'),2600);
  await say(ZS.sp('ATUK','The day customers have all finished, cucu.'),2600);
  await say(ZS.sp('ATUK','The ones who come now only come at night. Someone must open the shop for them.'),3800);
  await say(ZS.sp('YOU>ATUK','Who...?'),1600);
  await say(ZS.sp('ATUK','Just open the shutter, the same as always. Tomorrow, at eight in the evening. Do not be late.'),3800);
  /* he does not vanish: he turns and walks back to his own room */
  {let cx=13.1,cz=19.7;for(const [tx,tz] of [[13.1,20.0],[9.1,20.0],[9.1,19.4],[9.1,18.3]]){const dx=tx-cx,dz=tz-cz,L=Math.hypot(dx,dz),x0=cx,z0=cz,ry=atuk.rotation.y,ty=Math.atan2(-dx,-dz),dyy=((ty-ry+Math.PI*3)%(Math.PI*2))-Math.PI;
    await ZS.tween(k=>{atuk.position.set(x0+dx*k,0,z0+dz*k);atuk.rotation.y=ry+dyy*Math.min(1,k*6);pose(atuk,performance.now()/170,'walk');
      if(atuk.position.x>11.4){const w=ZS.yawTo(atuk.position.x,atuk.position.z),dy=Math.atan2(Math.sin(w-P.yaw),Math.cos(w-P.yaw));P.yaw+=dy*.08}},L/1.6*1000);cx=tx;cz=tz}}
  atuk.visible=false;pose(atuk,0,'stand');ZS.camTo(P.x,P.z,ZS.yawFrom(P.x,P.z,8.6,19.6),-.02,900);A.door();ZS.tween(k=>{HALLGLOW.intensity=1.3*(1-k);D_ATUK.rotation.y=1.45*(1-Math.min(1,k*1.4))},900);await ZS.csleep(1000);D_ATUK.rotation.y=0;
  await say("Atuk's door closes. The hall goes quiet.",2400);
  await say(ZS.sp('YOU','Eight to two...? That is not how Atuk runs the shop.'),2800);
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=1;await sleep(1800);
  ZS.EYE.y=1.6;ZS.CINE.noclip=false;P.pitch=0;await ZS.cineOut();ZS.busy=false;const r=midDone;midDone=null;if(r)r()}
async function houseAct(){
  if(/^d[1-5]_go$|^d4_pgo$/.test(ZS.state)){const i=AABB.indexOf(DOORBLK);if(i>=0)AABB.splice(i,1);doorSeen[ZS.state]=1;return doorOut()}
  ZS.busy=true;A.click();
  if(ZS.state==='d1_home'){await say('The door is locked. Atuk is already home.',2200);ZS.handAct('knock',2300);for(let i=0;i<3;i++){A.knock();await sleep(650)}await say(ZS.sp('ATUK','Three knocks. Okay. Come in.'),2400);$('endh').textContent='END OF DAY 1';$('endp').textContent='Nothing strange happened today. Remember the rule: three knocks.';$('endl').textContent='Kopitiam Horror · Day 2 is coming'}
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=1;await sleep(1800);$('end').style.display='flex';ZS.busy=false;ZS.state='end'}
Object.assign(ZS,{P,objT,npcTick,say,ITS,lab,it,MAN,TFOOD,tableOn,DOORBLK,doScare,cineLock,FEET,cineHome,midnight});
}
