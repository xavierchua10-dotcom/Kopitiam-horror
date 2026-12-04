/* pc.js: PC-only look (desktop with mouse). Renders the scene in HDR with 4x MSAA at 1.5x resolution, then one pass adds bloom on lamps,
   filmic tone mapping, colour grade, vignette and film grain. The phone path is untouched. Off with ?pc=0 (or localStorage.lo_pc='0'), force on with ?pc=1. */
export default function install(G){
const q=location.search;let on=G.PC;try{if(localStorage.lo_pc==='0')on=false;if(localStorage.lo_pc==='1')on=true}catch(_){}
if(/[?&]pc=0\b/.test(q))on=false;if(/[?&]pc=1\b/.test(q))on=true;
if(!on)return;
const T=G.THREE,R=G.renderer,sc=G.scene;
try{
 const sp=R.setPixelRatio.bind(R);R.setPixelRatio=v=>sp(Math.max(v,1.5));window.dispatchEvent(new Event('resize'));
 const mkRT=(w,h,ms)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RGBAFormat,samples:ms||0,depthBuffer:!!ms,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 let W=0,H=0,main,b1,b2,c1,c2;const sz=new T.Vector2();
 const size=()=>{R.getDrawingBufferSize(sz);if(sz.x===W&&sz.y===H&&main)return;W=sz.x;H=sz.y;[main,b1,b2,c1,c2].forEach(t=>t&&t.dispose());
  main=mkRT(W,H,4);b1=mkRT(W>>1,H>>1);b2=mkRT(W>>1,H>>1);c1=mkRT(W>>2,H>>2);c2=mkRT(W>>2,H>>2)};
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2)),ps=new T.Scene();ps.add(quad);
 const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const bright=new T.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:VS,fragmentShader:'uniform sampler2D t;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float k=smoothstep(.62,1.15,l);gl_FragColor=vec4(c*k,1.);}',depthTest:false,depthWrite:false});
 const blur=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector2()}},vertexShader:VS,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 s=texture2D(t,v).rgb*.227;s+=(texture2D(t,v+d*1.38).rgb+texture2D(t,v-d*1.38).rgb)*.316;s+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.070;gl_FragColor=vec4(s,1.);}',depthTest:false,depthWrite:false});
 const comp=new T.ShaderMaterial({uniforms:{t:{value:null},b:{value:null},c:{value:null},tm:{value:0},px:{value:new T.Vector2(1,1)}},vertexShader:VS,depthTest:false,depthWrite:false,fragmentShader:`
 uniform sampler2D t,b,c;uniform float tm;uniform vec2 px;varying vec2 v;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec2 u=v;vec2 o=(u-.5);float ab=dot(o,o)*.0045;
  vec3 col=vec3(texture2D(t,u+o*ab).r,texture2D(t,u).g,texture2D(t,u-o*ab).b);
  col+=texture2D(b,u).rgb*.55+texture2D(c,u).rgb*.55;
  col*=1.12;col=aces(col);
  float L=dot(col,vec3(.3,.59,.11));col=mix(vec3(L),col,.9);
  col+=(1.-smoothstep(0.,.35,L))*vec3(-.002,.004,.006);
  col=pow(col,vec3(1./2.2));
  float d=length(o*vec2(1.,.82));col*=1.-smoothstep(.36,.82,d)*.62;
  col+=(h(u*px)-.5)*.035*(1.2-L);
  gl_FragColor=vec4(col,1.);}`});
 let busy=false,t0=0;const orig=R.render.bind(R);
 R.render=(s,c)=>{if(busy||s!==sc||R.getRenderTarget()!==null)return orig(s,c);
  busy=true;try{size();R.setRenderTarget(main);orig(s,c);
   quad.material=bright;bright.uniforms.t.value=main.texture;R.setRenderTarget(b1);orig(ps,cam);
   quad.material=blur;blur.uniforms.t.value=b1.texture;blur.uniforms.d.value.set(1/(W>>1),0);R.setRenderTarget(b2);orig(ps,cam);
   blur.uniforms.t.value=b2.texture;blur.uniforms.d.value.set(0,1/(H>>1));R.setRenderTarget(b1);orig(ps,cam);
   blur.uniforms.t.value=b1.texture;blur.uniforms.d.value.set(2/(W>>2),0);R.setRenderTarget(c1);orig(ps,cam);
   blur.uniforms.t.value=c1.texture;blur.uniforms.d.value.set(0,2/(H>>2));R.setRenderTarget(c2);orig(ps,cam);
   blur.uniforms.t.value=c2.texture;blur.uniforms.d.value.set(2/(W>>2),0);R.setRenderTarget(c1);orig(ps,cam);
   blur.uniforms.t.value=c1.texture;blur.uniforms.d.value.set(0,2/(H>>2));R.setRenderTarget(c2);orig(ps,cam);
   quad.material=comp;comp.uniforms.t.value=main.texture;comp.uniforms.b.value=b1.texture;comp.uniforms.c.value=c2.texture;comp.uniforms.tm.value=(t0=(t0+.37)%100);comp.uniforms.px.value.set(W,H);
   R.setRenderTarget(null);orig(ps,cam)}
  catch(e){console.warn('pc post off',e);R.render=orig;R.setRenderTarget(null);orig(s,c)}
  finally{busy=false}};
 const st=document.createElement('style');st.textContent='#grade,#grain{display:none!important}';document.head.appendChild(st);
 G.pcOn=true;
}catch(e){console.warn('pc',e)}
}
