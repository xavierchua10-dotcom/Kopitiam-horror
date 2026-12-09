/* fx.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {sleep,scene,tubeMat,L1,L2,LZ,POOLS,amb,SKYT,GLOWS,HCEIL}=ZS;
/* ---------- audio ---------- */
ZS.ac=null;ZS.master;let hum;let humG;let statG;let droneG;
function initAudio(){
  try{ZS.ac=new (window.AudioContext||window.webkitAudioContext)();ZS.master=ZS.ac.createGain();ZS.master.gain.value=.9;ZS.master.connect(ZS.ac.destination);
  const o1=ZS.ac.createOscillator(),o2=ZS.ac.createOscillator(),lp=ZS.ac.createBiquadFilter();droneG=ZS.ac.createGain();droneG.gain.value=.05;o1.frequency.value=55;o2.frequency.value=55.8;o1.type='sine';o2.type='triangle';lp.type='lowpass';lp.frequency.value=220;o1.connect(lp);o2.connect(lp);lp.connect(droneG);droneG.connect(ZS.master);o1.start();o2.start();
  hum=ZS.ac.createOscillator();hum.type='sawtooth';hum.frequency.value=100;const bp=ZS.ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=300;bp.Q.value=2;humG=ZS.ac.createGain();humG.gain.value=0;hum.connect(bp);bp.connect(humG);humG.connect(ZS.master);hum.start();
  const nb=ZS.ac.createBuffer(1,ZS.ac.sampleRate*2,ZS.ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;A.nb=nb;
  const ns=ZS.ac.createBufferSource();ns.buffer=nb;ns.loop=true;const sb=ZS.ac.createBiquadFilter();sb.type='bandpass';sb.frequency.value=1800;sb.Q.value=.7;statG=ZS.ac.createGain();statG.gain.value=0;ns.connect(sb);sb.connect(statG);statG.connect(ZS.master);ns.start();
  try{ambInit()}catch(e){console.warn('amb',e)}
  }catch(e){ZS.ac=null}
}
const A={
  nz(dur,f0,f1,g,type='bandpass',q=1){if(!ZS.ac)return;const s=ZS.ac.createBufferSource();s.buffer=A.nb;const f=ZS.ac.createBiquadFilter();f.type=type;f.Q.value=q;const t=ZS.ac.currentTime;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const ga=ZS.ac.createGain();ga.gain.setValueAtTime(g,t);ga.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(ga);ga.connect(ZS.master);s.start(t,Math.random()*1.5,dur+.05)},
  tone(f0,f1,dur,g,type='sine'){if(!ZS.ac)return;const o=ZS.ac.createOscillator(),ga=ZS.ac.createGain(),t=ZS.ac.currentTime;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);ga.gain.setValueAtTime(g,t);ga.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(ga);ga.connect(ZS.master);o.start(t);o.stop(t+dur+.05)},
  step(){A.nz(.09,500,200,.1,'lowpass',.7)},
  knock(){A.tone(150,60,.14,.5);A.nz(.09,500,150,.35,'lowpass',.8)},
  click(){A.tone(1400,900,.05,.08,'square')},
  sting(){AMB.duck(3200);A.nz(.5,3000,500,.35,'highpass',.5);A.tone(90,30,.9,.5);A.tone(440,466,.35,.07,'sawtooth');A.tone(466,494,.35,.06,'sawtooth')},
  scrape(){A.nz(.9,250,900,.22,'bandpass',3)},
  clink(){A.tone(2600,2000,.07,.05)},door(){A.tone(90,60,.25,.18,'sine')},shutter(){A.scrape()},jiggle(){A.click()},
  rumble(){A.nz(2.6,90,60,.5,'lowpass',.7);A.tone(48,40,2.6,.25)},
  static(v){if(statG)statG.gain.setTargetAtTime(v,ZS.ac.currentTime,.08)},
  humv(v){if(humG)humG.gain.setTargetAtTime(v,ZS.ac.currentTime,.05)},
};

/* ---------- ambience: layered room sound that gets heavier each day ---------- */
ZS.ambG=null;let tenG=null;let roomG=null;let AMBT=0;
const AMBD=[null,
 {lv:.012,gap:[14,26],g:.5,ev:['creak','clink','far']},
 {lv:.03,gap:[11,20],g:.7,ev:['creak','clink','steps','chair','far']},
 {lv:.05,gap:[9,17],g:.9,ev:['creak','steps','chair','murmur','knock','far','clink']},
 {lv:.07,gap:[7,13],g:1.1,ev:['creak','steps','steps','murmur','knock','breath','chair']},
 {lv:.02,gap:[20,34],g:.4,ev:['clink','far','chair']}];
function ambInit(){
  ZS.ambG=ZS.ac.createGain();ZS.ambG.gain.value=1;ZS.ambG.connect(ZS.master);
  /* tension chord: low fifth-ish drone with a slow wobble */
  tenG=ZS.ac.createGain();tenG.gain.value=0;const tl=ZS.ac.createBiquadFilter();tl.type='lowpass';tl.frequency.value=260;tl.connect(tenG);tenG.connect(ZS.ambG);
  for(const [f,ty] of[[41.2,'sine'],[55.5,'triangle'],[82.8,'sine'],[87.3,'sine']]){const o=ZS.ac.createOscillator();o.type=ty;o.frequency.value=f;const lf=ZS.ac.createOscillator(),lg=ZS.ac.createGain();lf.frequency.value=.05+Math.random()*.08;lg.gain.value=f*.012;lf.connect(lg);lg.connect(o.frequency);const og=ZS.ac.createGain();og.gain.value=f>80?.35:.7;o.connect(og);og.connect(tl);o.start();lf.start()}
  /* room tone + a distant fridge hum */
  const rs=ZS.ac.createBufferSource();rs.buffer=A.nb;rs.loop=true;const rf=ZS.ac.createBiquadFilter();rf.type='lowpass';rf.frequency.value=420;roomG=ZS.ac.createGain();roomG.gain.value=.022;rs.connect(rf);rf.connect(roomG);roomG.connect(ZS.ambG);rs.start();
  const fo=ZS.ac.createOscillator();fo.type='sine';fo.frequency.value=100;const fg=ZS.ac.createGain();fg.gain.value=.006;fo.connect(fg);fg.connect(ZS.ambG);fo.start();
  ambTick()}
const aN=(dur,f0,f1,g,type,q,p,at=0)=>{if(!ZS.ac)return;const s=ZS.ac.createBufferSource();s.buffer=A.nb;const f=ZS.ac.createBiquadFilter();f.type=type;f.Q.value=q;const t=ZS.ac.currentTime+at;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const ga=ZS.ac.createGain();ga.gain.setValueAtTime(g,t);ga.gain.exponentialRampToValueAtTime(.0001,t+dur);let o=ga;if(ZS.ac.createStereoPanner){const pn=ZS.ac.createStereoPanner();pn.pan.value=p;ga.connect(pn);o=pn}s.connect(f);f.connect(ga);o.connect(ZS.ambG);s.start(t,Math.random()*1.5,dur+.05)};
const aT=(f0,f1,dur,g,type,p,lp,at=0)=>{if(!ZS.ac)return;const o=ZS.ac.createOscillator(),ga=ZS.ac.createGain(),t=ZS.ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);ga.gain.setValueAtTime(g,t);ga.gain.exponentialRampToValueAtTime(.0001,t+dur);let n=o;if(lp){const f=ZS.ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);n=f}n.connect(ga);let e=ga;if(ZS.ac.createStereoPanner){const pn=ZS.ac.createStereoPanner();pn.pan.value=p;ga.connect(pn);e=pn}e.connect(ZS.ambG);o.start(t);o.stop(t+dur+.05)};
const AEV={
 creak(g,p){aT(190,105,.9,.07*g,'sawtooth',p,520)},
 clink(g,p){aT(2900,2700,.35,.05*g,'sine',p);aT(4300,4000,.25,.03*g,'sine',p,0,.03)},
 far(g,p){aN(2.8,90,55,.28*g,'lowpass',.7,p)},
 steps(g,p){const n=3+(Math.random()*3|0);for(let i=0;i<n;i++)aN(.11,430,170,.34*g*(1-i*.05),'lowpass',.7,p+(i-n/2)*.05,i*(.55+Math.random()*.15))},
 chair(g,p){aN(.55,280,850,.1*g,'bandpass',3,p)},
 knock(g,p){for(let i=0;i<3;i++){aT(120,55,.16,.22*g,'sine',p,300,i*.5);aN(.09,350,120,.18*g,'lowpass',.8,p,i*.5)}},
 murmur(g,p){const n=5+(Math.random()*4|0);let t=0;for(let i=0;i<n;i++){const f=500+Math.random()*900;aN(.14,f,f*1.15,.07*g,'bandpass',4,p,t);t+=.16+Math.random()*.16}},
 breath(g,p){aN(1.5,700,260,.1*g,'bandpass',.9,p);aN(1.7,260,520,.07*g,'bandpass',.9,p,1.7)}};
function ambTick(){
  const day=(/^d([1-5])_/.exec(ZS.state)||[])[1]|0,cfg=AMBD[day];
  if(ZS.ac&&tenG){const lv=cfg?cfg.lv:0;tenG.gain.setTargetAtTime(lv,ZS.ac.currentTime,2.5);roomG.gain.setTargetAtTime((cfg?(day===5?.015:.022):.012)*(ZS.G.roomMul??1),ZS.ac.currentTime,2)}
  AMBT-=1;if(cfg&&AMBT<=0){AMBT=cfg.gap[0]+Math.random()*(cfg.gap[1]-cfg.gap[0]);
    const k=cfg.ev[Math.random()*cfg.ev.length|0],p=(Math.random()<.5?-1:1)*(.45+Math.random()*.5);try{AEV[k](cfg.g,p)}catch(_){}}
  setTimeout(ambTick,1000)}
const AMB={duck(ms){if(!ZS.ac||!ZS.ambG)return;const t=ZS.ac.currentTime;ZS.ambG.gain.cancelScheduledValues(t);ZS.ambG.gain.setTargetAtTime(.08,t,.05);ZS.ambG.gain.setTargetAtTime(1,t+ms/1000,1.2)},
  ev(k){if(AEV[k])AEV[k](1,Math.random()<.5?-.6:.6)}};

/* ---------- lights ---------- */
/* night is never pure black: cold moonlight and orange street-lamp light come in from the street (the dark story scenes dim them down) */
const MOONL=new ZS.THREE.DirectionalLight(0x6d86c8,0),STL=new ZS.THREE.PointLight(0xffa24a,0,9.5,1.7);MOONL.position.set(0,9,15);MOONL.target.position.set(0,0,-3);STL.position.set(1.8,2.7,5.8);scene.add(MOONL,MOONL.target,STL);
ZS.MOONL=MOONL;ZS.FIN=1;ZS.HV=0;ZS.DIM=1;ZS.ZD=1;ZS.AD=1;ZS.SD=1;ZS.lightF=0;ZS.lightsOn=false;ZS.TIME='night';let AB=.02;let AK=.4;ZS.SK=26;let HK=16;let LK=8;
const SKY={day:{bg:0x9ea29f,fd:.022,amb:0xc4c8c6,ab:.95,ak:.1,sk:0,hk:2,lk:2,lamp:0,star:0,drone:.012},
 dusk:{bg:0xb38d73,fd:.026,amb:0xe6c5ab,ab:.8,ak:.2,sk:10,hk:8,lk:4,lamp:.6,star:0,drone:.03},
 night:{bg:0x05070a,fd:.075,amb:0x4d62a0,ab:.34,ak:.4,sk:26,hk:16,lk:8,lamp:1,star:1,drone:.05}};
function setTime(t,raw){{const d=(/^d([1-5])_/.exec(ZS.state)||[])[1]|0;if(ZS.NS&&!raw&&d>=2&&d<=4&&(t==='day'||t==='dusk'))t='night'}ZS.TIME=t;const k=SKY[t];ZS.LAMPK=k.lamp;scene.background.setHex(k.bg);scene.fog.density=k.fd;if(t!=='night')scene.fog.color.setHex(k.bg);amb.color.setHex(k.amb);AB=k.ab;AK=k.ak;ZS.SK=k.sk;HK=k.hk;LK=k.lk;
 GLOWS.forEach(g=>{g.visible=k.lamp>0;g.material.opacity=k.lamp});if(ZS.DOME){ZS.DOME.visible=t!=='night';if(SKYT[t]){ZS.DOME.material.map=SKYT[t];ZS.DOME.material.needsUpdate=true}}ZS.STARS.visible=ZS.MOON.visible=k.star>0;if(droneG)droneG.gain.value=k.drone;applyLights(ZS.lightF)}
function applyLights(f){if(f<=1.05&&/^d4_/.test(ZS.state))f=/^d4_(find|atuk|driver)$/.test(ZS.state)?Math.min(f,.02):Math.min(f,.7);ZS.lightF=f;const fs=ZS.TIME==='day'?0:f;POOLS.forEach(p=>{p.m.material.opacity=p.b*(p.st?ZS.LAMPK:Math.min(1,fs)*({day:.22,dusk:.7,night:1})[ZS.TIME])});{const k=(.16+.3*Math.min(1,fs))*({day:1,dusk:.6,night:.2})[ZS.TIME];HCEIL.color.setRGB(1.7*k,1.62*k,1.5*k)}L1.intensity=fs*LK*ZS.DIM*ZS.SD;L2.intensity=fs*LK*ZS.DIM*ZS.SD;LZ.intensity=f*ZS.ZK*ZS.DIM*ZS.ZD;{const kk=Math.min(1,(1-ZS.ZD)/.78);LZ.color.setRGB(.875+.125*kk,.933-.273*kk,.878-.568*kk)}amb.intensity=(AB+fs*AK+(f>0&&ZS.TIME==='day'?.12:0))*ZS.AD;tubeMat.forEach(m=>m.color.setRGB(.2+.8*fs,.22+.8*fs,.25+.8*fs));if(ZS.TIME==='night')scene.fog.color.setRGB(.02+.01*f,.027+.01*f,.04+.01*f);{const dk=/^d4_(find|atuk|driver)$/.test(ZS.state)?.3:1,nt=ZS.TIME==='night';STL.intensity=nt?3*dk:0}A.humv&&ZS.ac&&A.humv(f*.014)}
async function flicker(pat,gap=70){for(const v of pat){applyLights(v);await sleep(gap+Math.random()*50)}}
async function lightsOnNow(){await flicker([.3,0,.8,0,0,.6,1,.2,1]);ZS.lightsOn=true}
function lightsOffNow(){ZS.lightsOn=false;applyLights(0)}
Object.assign(ZS,{initAudio,A,AMBD,AEV,AMB,setTime,applyLights,flicker,lightsOnNow,lightsOffNow});
}
