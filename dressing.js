/* dressing.js: small spooky touches in the shop from Day 2 on (yellow talismans, cobwebs in the corners, joss paper on the floor).
   Day 1 stays a clean working kopitiam. They dim with the shop's power, so a blackout does not leave them glowing. Off with ?nodress. */
export default function install(G){
if(/[?&]nodress\b/.test(location.search))return;
const T=G.THREE,S=G.scene;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const tal=cv(64,160,(x,w,h)=>{x.fillStyle='#e3c04f';x.fillRect(0,0,w,h);x.fillStyle='#b8902a';x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5);x.strokeStyle='#b0221a';x.lineWidth=5;x.lineCap='round';
 x.beginPath();x.moveTo(32,12);x.lineTo(32,148);x.stroke();for(const y of[34,64,94,124]){x.beginPath();x.moveTo(14,y);x.bezierCurveTo(26,y-14,40,y+14,50,y-6);x.stroke()}x.fillStyle='#b0221a';x.fillRect(22,20,20,10)});
const joss=cv(32,32,(x,w,h)=>{x.fillStyle='#d8b640';x.fillRect(0,0,w,h);x.fillStyle='#f4e08a';x.fillRect(3,3,26,26);x.fillStyle='#b8902a';x.fillRect(12,12,8,8)});
const web=cv(128,128,(x)=>{x.strokeStyle='rgba(235,235,235,.85)';x.lineWidth=1.2;for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*128,Math.sin(a)*128);x.stroke()}
 for(let r=14;r<128;r+=15){x.beginPath();for(let i=0;i<=6;i++){const a=i/6*Math.PI/2,rr=r*(.85+((i*7+r)%5)*.04),px=Math.cos(a)*rr,py=Math.sin(a)*rr;if(i)x.quadraticCurveTo(Math.cos(a-.13)*rr*.8,Math.sin(a-.13)*rr*.8,px,py);else x.moveTo(px,py)}x.stroke()}});
const mats=[],mk=(t,o)=>{const m=new T.MeshBasicMaterial(Object.assign({map:t,transparent:true,alphaTest:.05,side:T.DoubleSide},o||{}));mats.push(m);return m};
const grp=new T.Group();grp.visible=false;S.add(grp);
const add=(m,x,y,z,ry)=>{m.position.set(x,y,z);m.rotation.y=ry||0;grp.add(m);return m};
const tm=mk(tal),gm=geo=>geo;
for(const [x,y,z,ry] of[[-4.2,2.0,-3.97,0],[-3.9,2.05,-3.97,0],[4.4,1.9,-3.97,0],[-4.97,1.9,.5,Math.PI/2],[-4.97,2.0,1.2,Math.PI/2],[4.97,2.0,-1.0,-Math.PI/2],[4.97,1.9,-.3,-Math.PI/2]])add(new T.Mesh(new T.PlaneGeometry(.13,.33),tm),x,y,z,ry);
const wm=mk(web,{opacity:.8});
for(const [x,y,z,ry,s] of[[-4.97,2.35,-3.97,0,.9],[4.97,2.35,-3.97,-Math.PI/2,.9],[-4.97,2.4,3.97,Math.PI/2,.8],[4.97,2.4,3.97,Math.PI,.8],[-2.5,2.4,-3.97,0,.6]]){const g=new T.PlaneGeometry(.6*s,.6*s);g.translate(.3*s,-.3*s,0);add(new T.Mesh(g,wm),x,y+.6*s,z,ry)}
const jm=mk(joss),jg=new T.PlaneGeometry(.1,.12);let s=7;const rr=()=>(s=(s*16807)%2147483647)/2147483647;
for(let i=0;i<22;i++){const m=new T.Mesh(jg,jm);m.rotation.x=-Math.PI/2;m.rotation.z=rr()*6;m.position.set(-4+rr()*8,.012,-3+rr()*6.5);grp.add(m)}
let k=-1;G.tick.push(()=>{const d=/^d[2-5]_/.test(G.state)||G.state==='close'||/^close/.test(G.state);if(grp.visible!==d)grp.visible=d;if(!d)return;
 const f=Math.min(1,Math.max(0,G.lightF==null?1:G.lightF)),v=.22+.78*f;if(Math.abs(v-k)>.01){k=v;mats.forEach(m=>m.color.setScalar(v))}});
}
