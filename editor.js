/* editor.js — the cutscene editor. Opens only with ?edit=1 in the link. Not part of the normal game.
   You build a cutscene from blocks (say, look, wait, flicker, go to, sound, scare), press Play to run it in the real game.
   Saved in this phone's browser (localStorage lo_cuts). "Copy" gives the text to send to Claude. */
export default function install(ZS){
const {$,P}=ZS;
const GG=()=>ZS.G||(window.__lo&&window.__lo.G)||{};
const SFXo=()=>ZS.SFX||GG().SFX,FIGo=()=>ZS.FIG||GG().FIG;
const SOUNDS=['piano_stinger_dissonent','piano_stinger_dissonent_2','slow_stinger','ghost_scream_3','scream','child_laugh','creepy_3','creepy_5','house_creak','door_squeak','knock_1','knock_2','gasp','breath_slow','breath_fast','monster_breath','metal_scrape','scratch_high_pitch','screech_drag','drone_doom'];
const WHO=['ATUK','YOU','MAK CIK','RAJ','PAK HASSAN','AH SENG','MEI LING','DRIVER',''];
const PATS={flicker:[1,.2,1,.1,.6,1],stutter:[1,0,1,0,1,0,.4,1],out:[0],on:[1]};
const PATN={flicker:'Lights flicker',stutter:'Fast stutter',out:'Lights out',on:'Lights on'};
const TYPES={say:'Say a line',look:'Camera look',wait:'Wait',flicker:'Lights',goto:'Go to place',sound:'Sound',scare:'Shadow figure scare'};
const NEW={say:()=>({t:'say',who:'ATUK',text:'',sec:0}),look:()=>({t:'look',x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch,sec:1.5}),wait:()=>({t:'wait',sec:1}),flicker:()=>({t:'flicker',p:'flicker'}),
  goto:()=>({t:'goto',x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch}),sound:()=>({t:'sound',name:SOUNDS[0],vol:1}),scare:()=>({t:'scare',name:SOUNDS[0],sec:.9,dist:3})};
const r1=n=>Math.round(n*100)/100;
let cuts={};try{cuts=JSON.parse(localStorage.lo_cuts||'{}')}catch(_){cuts={}}
if(!Object.keys(cuts).length)cuts['Cutscene 1']=[];
let cur=Object.keys(cuts)[0],sel=-1,playing=false,stop=false,collapsed=false,tab='cuts',step_=.2;
const save=()=>{try{localStorage.lo_cuts=JSON.stringify(cuts)}catch(_){}};

/* ---------- running a cutscene in the real game ---------- */
async function step(b){
  if(b.t==='say'){const who=b.who?b.who+': ':'';const txt=b.text||'...';await ZS.say(who+txt,b.sec>0?b.sec*1000:Math.max(2200,txt.length*70))}
  else if(b.t==='look')await ZS.camTo(b.x,b.z,b.yaw,b.pitch,Math.max(100,(b.sec||1.5)*1000));
  else if(b.t==='wait')await ZS.csleep(Math.max(50,(b.sec||1)*1000));
  else if(b.t==='flicker')await ZS.flicker(PATS[b.p]||PATS.flicker,b.p==='stutter'?60:90);
  else if(b.t==='goto'){const f=$('fade');f.style.transition='opacity .8s';f.style.opacity=1;await ZS.sleep(900);P.x=b.x;P.z=b.z;P.yaw=b.yaw;P.pitch=b.pitch;await ZS.sleep(300);f.style.opacity=0;await ZS.sleep(900)}
  else if(b.t==='sound'){if(SFXo())SFXo().play(b.name,{g:b.vol||1})}
  else if(b.t==='scare'){const F=FIGo();if(!F)return;const d=b.dist||3,fx=P.x-Math.sin(P.yaw)*d,fz=P.z-Math.cos(P.yaw)*d;
    F.userData.hunch=0;F.userData.up=0;F.userData.sit=0;F.rotation.order='YXZ';F.position.set(fx,0,fz);F.rotation.y=Math.atan2(P.x-fx,P.z-fz);F.visible=true;
    if(SFXo())SFXo().play(b.name,{g:1});await ZS.csleep(Math.max(200,(b.sec||.9)*1000));F.visible=false}
}
function toast(t){let e=document.getElementById('edtoast');if(!e){e=document.createElement('div');e.id='edtoast';e.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:1003;background:#F2B531;color:#111;font:700 13px system-ui;padding:8px 14px;border-radius:999px';document.body.appendChild(e)}e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>{e.style.display='none'},2600)}
async function play(){
  if(playing)return;if(ZS.busy||ZS.CINE.on){toast('Wait for the scene to finish, then press Play');return}const blocks=cuts[cur];if(!blocks.length){toast('Add a block first');return}
  playing=true;stop=false;ZS.busy=true;const keep={x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch},lf=ZS.lightF;
  panel.style.display='none';stopBtn.style.display='block';
  await ZS.cineIn();
  try{for(const b of blocks){if(stop)break;await step(b)}}catch(e){console.error('editor play',e)}
  if(FIGo())FIGo().visible=false;try{ZS.applyLights(typeof lf==='number'?lf:1)}catch(_){}
  await ZS.cineOut();P.x=keep.x;P.z=keep.z;P.yaw=keep.yaw;P.pitch=keep.pitch;$('fade').style.opacity=0;
  ZS.busy=false;playing=false;stopBtn.style.display='none';panel.style.display='flex';render();
}

/* ---------- screen ---------- */
const css=document.createElement('style');css.textContent=`
#ed{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;flex-direction:column;background:rgba(18,15,26,.96);border-top:1px solid #3a3552;color:#efeaff;font:13px/1.35 system-ui,sans-serif;max-height:44vh}
#ed button,#ed select,#ed input,#ed textarea{font:inherit;color:#efeaff;background:#2a2540;border:1px solid #3a3552;border-radius:10px;padding:5px 9px;margin:0}
#ed button{cursor:pointer;box-shadow:none}
#ed .sq{min-width:40px;font-size:15px}
#ed .gold{background:#F2B531;color:#111;font-weight:700;border-color:#F2B531}
#ed .bar{display:flex;gap:6px;align-items:center;padding:6px 8px;flex-wrap:wrap;border-bottom:1px solid #2a2540}
#ed .body{display:flex;gap:8px;padding:8px;overflow:hidden;min-height:0;flex:1}
#ed .list{flex:1.4;overflow:auto;display:flex;flex-direction:column;gap:6px;min-width:0}
#ed .add{flex:1;overflow:auto;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;min-width:0}
#ed .blk{background:#1d1830;border-left:5px solid #F2B531;border-radius:10px;padding:4px 8px}
#ed .blk.sel{outline:2px solid #F2B531}
#ed .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px}
#ed .sum{display:flex;gap:6px;align-items:center}#ed .sum b{white-space:nowrap}#ed .sum span{opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
#ed textarea{width:100%;min-height:54px;box-sizing:border-box}
#ed input[type=number]{width:64px}
#ed small{opacity:.65}
#edtog,#edstop{position:fixed;z-index:1001;border-radius:999px;border:1px solid #F2B531;background:#120f1a;color:#F2B531;font:700 13px system-ui;padding:8px 14px}
#edtog{left:8px;top:8px}#edstop{right:12px;top:8px;display:none}
#edtxt{position:fixed;inset:10% 6%;z-index:1002;display:none;background:#120f1a;border:1px solid #F2B531;border-radius:14px;padding:10px;flex-direction:column;gap:8px}
#edtxt textarea{flex:1;font:11px monospace}
#edhelp{position:fixed;inset:8% 8%;z-index:1003;display:none;background:#120f1a;border:1px solid #F2B531;border-radius:14px;padding:14px;color:#efeaff;font:14px/1.4 system-ui,sans-serif;overflow:auto}
#edhelp button{font:inherit;border-radius:10px;padding:8px 18px;border:1px solid #F2B531;background:#F2B531;color:#111;font-weight:700}`;
document.head.appendChild(css);
const panel=document.createElement('div');panel.id='ed';document.body.appendChild(panel);
const stopBtn=document.createElement('button');stopBtn.id='edstop';stopBtn.textContent='■ Stop';document.body.appendChild(stopBtn);
stopBtn.onclick=()=>{stop=true;ZS.CINE.skip()};
const tog=document.createElement('button');tog.id='edtog';tog.textContent='EDITOR ▾';document.body.appendChild(tog);
tog.onclick=()=>{collapsed=!collapsed;panel.style.display=collapsed?'none':'flex';tog.textContent=collapsed?'EDITOR ▸':'EDITOR ▾'};
const txtBox=document.createElement('div');txtBox.id='edtxt';txtBox.innerHTML='<div style="display:flex;gap:8px;align-items:center"><b style="color:#F2B531">Copy this text and send it to Claude</b><button id="edtxtx" style="margin-left:auto;background:#2a2540;color:#efeaff;border:1px solid #3a3552;border-radius:10px;padding:6px 12px">Close</button></div><textarea readonly></textarea>';document.body.appendChild(txtBox);
txtBox.querySelector('#edtxtx').onclick=()=>{txtBox.style.display='none'};
const helpBox=document.createElement('div');helpBox.id='edhelp';document.body.appendChild(helpBox);
const HELP={place:['Move furniture','Tap a table or stool in the game. A yellow box shows it is picked.','Press Left, Forward, Back, Right to move it. "Forward" means away from you, where you are looking.','Press "Step" to change how far it moves each press.','Press "Bring to me" to put it 2 metres in front of you.','Press Turn to rotate a stool. Press Undo if you make a mistake.','Your changes are saved on this phone automatically.','When you are happy: press "Copy for game" and send me the text.','You can still walk and look around while this is open.'],
 cuts:['Make a cutscene','Press New. Then press the "＋" buttons on the right to add blocks. Each block is one thing that happens.','Say = a caption. Lights = flicker. Shadow figure = a scare. Sound = a sound.','For Camera look and Go to place: walk and look where you want, open the block, press "Record view".','Use ▲ ▼ to change the order. ✕ deletes a block.','Press ▶ Play to watch it. Wait first until the opening scene has finished.','When you like it: press Copy and send me the text.']};
const showHelp=k=>{const h=HELP[k];helpBox.innerHTML='<b style="color:#F2B531;font-size:16px">'+h[0]+'</b><ol style="margin:8px 0 12px;padding-left:20px;line-height:1.5">'+h.slice(1).map(x=>'<li>'+x+'</li>').join('')+'</ol>';const b=document.createElement('button');b.textContent='Got it';b.className='gold';b.onclick=()=>{helpBox.style.display='none'};helpBox.append(b);helpBox.style.display='block'};

const el=(tag,props,...kids)=>{const e=document.createElement(tag);if(props)Object.assign(e,props);for(const k of kids)e.append(k);return e};
const btn=(label,fn,cls)=>{const b=el('button',{textContent:label,className:cls||''});b.onclick=ev=>{ev.stopPropagation();fn()};return b};
const num=(v,fn)=>{const i=el('input',{type:'number',value:v,step:'0.1',min:'0'});i.onchange=()=>{fn(parseFloat(i.value)||0);save()};return i};
const sel_=(opts,v,fn)=>{const s=el('select');for(const [k,l] of opts)s.append(el('option',{value:k,textContent:l,selected:k===v}));s.onchange=()=>{fn(s.value);save();render()};return s};
const rec=b=>({x:r1(P.x),z:r1(P.z),yaw:r1(P.yaw),pitch:r1(P.pitch)});

function summary(b){
  if(b.t==='say')return (b.who?b.who+': ':'')+(b.text||'(empty)');
  if(b.t==='look')return 'to x '+r1(b.x)+', z '+r1(b.z)+' · '+(b.sec||1.5)+'s';
  if(b.t==='wait')return (b.sec||1)+' sec';
  if(b.t==='flicker')return PATN[b.p];
  if(b.t==='goto')return 'x '+r1(b.x)+', z '+r1(b.z);
  if(b.t==='sound')return b.name;
  if(b.t==='scare')return b.name+' · '+b.sec+'s';return ''}
function fields(b,i){
  const w=el('div',{className:'row'});
  if(b.t==='say'){
    const ta=el('textarea',{value:b.text,placeholder:'What is said...'});ta.oninput=()=>{b.text=ta.value;save()};
    w.append(sel_(WHO.map(x=>[x,x||'(narration)']),b.who,v=>{b.who=v}),el('small',{textContent:'seconds (0 = auto)'}),num(b.sec||0,v=>{b.sec=v}),ta)}
  if(b.t==='look'||b.t==='goto'){
    if(b.t==='look')w.append(el('small',{textContent:'seconds'}),num(b.sec||1.5,v=>{b.sec=v}));
    w.append(btn('Record view',()=>{Object.assign(b,rec(b));save();render()},'gold'),el('small',{textContent:'Move the game view where you want it, then press this.'}))}
  if(b.t==='wait')w.append(el('small',{textContent:'seconds'}),num(b.sec||1,v=>{b.sec=v}));
  if(b.t==='flicker')w.append(sel_(Object.entries(PATN),b.p,v=>{b.p=v}));
  if(b.t==='sound'||b.t==='scare'){
    w.append(sel_(SOUNDS.map(x=>[x,x]),b.name,v=>{b.name=v}),btn('Hear it',()=>{if(SFXo())SFXo().play(b.name,{g:1})}));
    if(b.t==='scare')w.append(el('small',{textContent:'stays seconds'}),num(b.sec||.9,v=>{b.sec=v}),el('small',{textContent:'metres in front'}),num(b.dist||3,v=>{b.dist=v}),el('small',{textContent:'It appears in front of where you look.'}))}
  return w}

const tabs=()=>{const w=el('span',{style:'display:flex;gap:4px'});
  for(const [k,l] of [['cuts','Cutscenes'],['place','Place']]){const b=btn(l,()=>{tab=k;if(ZS.mover)ZS.mover.setMode(k==='place');render();try{if(!localStorage['lo_help_'+k]){localStorage['lo_help_'+k]=1;showHelp(k)}}catch(_){}},k===tab?'gold':'');w.append(b)}w.append(btn('? Help',()=>showHelp(tab),''));return w};
function renderPlace(){
  const pl=ZS.mover;panel.innerHTML='';
  if(!pl){panel.append(el('div',{className:'bar'},el('b',{textContent:'EDITOR',style:'color:#F2B531'}),tabs(),el('small',{textContent:'Place tool is not loaded.'})));return}
  const th=pl.sel();
  const bar=el('div',{className:'bar'});
  bar.append(el('b',{textContent:'EDITOR',style:'color:#F2B531;letter-spacing:2px'}),tabs(),
    btn('Undo',()=>{pl.undo()}),
    btn('Copy for game',()=>{const t=pl.text();txtBox.querySelector('textarea').value=t;txtBox.style.display='flex';try{navigator.clipboard.writeText(t)}catch(_){}},'gold'));
  const hint=el('div',{style:'padding:2px 10px 0;font-size:14px;font-weight:700;color:#F2B531'});
  hint.textContent=th?('Picked: '+th.label+'. Now press the buttons to move it.'):'Step 1: tap a table or a stool in the game.';
  const mv=(l,dx,dz)=>btn(l,()=>pl.nudge(dx*step_,dz*step_));
  const r2_=el('div',{className:'bar',style:'border:0;gap:5px'});
  const SN={.05:'Small',.2:'Medium',.6:'Big'};
  r2_.append(mv('◀ Left',-1,0),mv('▲ Forward',0,1),mv('▼ Back',0,-1),mv('Right ▶',1,0),
    btn('Bring to me',()=>pl.bring(2)),btn('Turn ↺',()=>pl.turn(.26)),btn('Turn ↻',()=>pl.turn(-.26)),
    btn('Step: '+SN[step_],()=>{step_=step_===.05?.2:step_===.2?.6:.05;render()}),btn('Reset this',()=>pl.reset()));
  panel.append(bar,hint,r2_);
  if(!th){r2_.style.opacity=.4}
}
function render(){
  if(tab==='place')return renderPlace();
  panel.innerHTML='';
  const names=Object.keys(cuts);
  const bar=el('div',{className:'bar'});
  const ss=el('select');for(const n of names)ss.append(el('option',{value:n,textContent:n,selected:n===cur}));ss.onchange=()=>{cur=ss.value;sel=-1;render()};
  bar.append(el('b',{textContent:'EDITOR',style:'color:#F2B531;letter-spacing:2px'}),tabs(),ss,
    btn('New',()=>{let n=1;while(cuts['Cutscene '+n])n++;cuts['Cutscene '+n]=[];cur='Cutscene '+n;sel=-1;save();render()}),
    btn('Rename',()=>{const v=prompt('Name',cur);if(v&&!cuts[v]){cuts[v]=cuts[cur];delete cuts[cur];cur=v;save();render()}}),
    btn('Delete',()=>{if(confirm('Delete '+cur+'?')){delete cuts[cur];if(!Object.keys(cuts).length)cuts['Cutscene 1']=[];cur=Object.keys(cuts)[0];sel=-1;save();render()}}),
    btn('▶ Play',play,'gold'),
    btn('Copy',()=>{const t=JSON.stringify({[cur]:cuts[cur]},null,1);txtBox.querySelector('textarea').value=t;txtBox.style.display='flex';try{navigator.clipboard.writeText(t)}catch(_){}}));
  const list=el('div',{className:'list'});
  const bl=cuts[cur];
  if(!bl.length)list.append(el('small',{textContent:'No blocks yet. Add one from the right.'}));
  bl.forEach((b,i)=>{
    const d=el('div',{className:'blk'+(i===sel?' sel':'')});
    const s=el('div',{className:'sum'});
    s.append(el('b',{textContent:(i+1)+' · '+TYPES[b.t]}),el('span',{textContent:summary(b)}),
      btn('▲',()=>{if(i>0){[bl[i-1],bl[i]]=[bl[i],bl[i-1]];sel=i-1;save();render()}}),btn('▼',()=>{if(i<bl.length-1){[bl[i+1],bl[i]]=[bl[i],bl[i+1]];sel=i+1;save();render()}}),btn('✕',()=>{bl.splice(i,1);sel=-1;save();render()}));
    s.onclick=()=>{sel=i===sel?-1:i;render()};d.append(s);
    if(i===sel)d.append(fields(b,i));list.append(d)});
  const add=el('div',{className:'add'});add.append(el('small',{textContent:'Add a block:',style:'width:100%'}));
  for(const k of Object.keys(TYPES))add.append(btn('＋ '+TYPES[k],()=>{bl.push(NEW[k]());sel=bl.length-1;save();render();setTimeout(()=>{list.scrollTop=list.scrollHeight},0)}));
  panel.append(bar,el('div',{className:'body'},list,add));
}
render();
try{if(!localStorage.lo_help_cuts){localStorage.lo_help_cuts=1;showHelp('cuts')}}catch(_){}
if(ZS.mover)ZS.mover.onChange=()=>{if(tab==='place')render()};
window.__ed={cuts:()=>cuts,play,step,tab:t=>{tab=t;if(ZS.mover)ZS.mover.setMode(t==='place');render()}};
}
