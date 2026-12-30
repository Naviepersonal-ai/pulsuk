var Painting=(()=>{var X=Object.defineProperty;var ke=Object.getOwnPropertyDescriptor;var _e=Object.getOwnPropertyNames;var De=Object.prototype.hasOwnProperty;var Le=(t,i)=>{for(var u in i)X(t,u,{get:i[u],enumerable:!0})},Me=(t,i,u,v)=>{if(i&&typeof i=="object"||typeof i=="function")for(let d of _e(i))!De.call(t,d)&&d!==u&&X(t,d,{get:()=>i[d],enumerable:!(v=ke(i,d))||v.enumerable});return t};var Pe=t=>Me(X({},"__esModule",{value:!0}),t);var We={};Le(We,{PALETTES:()=>Y,create:()=>Ne});var j=`
float h1(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }`,pe=`#version 300 es
layout(location=0) in vec2 a; out vec2 v; void main(){ v=a*.5+.5; gl_Position=vec4(a,0.,1.); }`,Ce=`#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform float uTime,uAspect,uHorizon,uSun; uniform vec4 uDisc; // the sun: x, y, half width, half height
uniform vec3 uSkyTop,uSkyMid,uSkyLow,uGlow,uCloud,uCloudShade,uTreeDark,uTreeMid,uTreeLight,uTreeFar,uWater;
${j}
float ridge(float x){ return uHorizon+.055+.055*vn(vec2(x*2.3,4.))+.04*vn(vec2(x*6.1,9.))+.10*max(0.,vn(vec2(x*3.4,21.))-.45); }
// The near bank opens where the sun is. At dusk the gap is narrower on a tall screen, so there are still trees on both sides.
float bankGap(float x){ return smoothstep(.10,.34,abs(x-uAspect*uSun)/(uDisc.z>0.?min(1.,uAspect*1.2):1.)); }
vec3 sky(vec2 p){
  float y=clamp((p.y-uHorizon)/(1.-uHorizon),0.,1.);
  vec3 c=mix(uSkyLow,uSkyMid,smoothstep(.02,.46,y)); c=mix(c,uSkyTop,smoothstep(.42,1.05,y));
  float sun=uDisc.z>0. ? exp(-pow(length((p-uDisc.xy)*vec2(.8,1.1)),2.)*9.) : exp(-pow(length((p-vec2(uAspect*uSun,uHorizon+.10))*vec2(.62,1.25)),2.)*7.);
  c=mix(c,uGlow,sun*(uDisc.z>0.?.62:.8));
  vec2 q=vec2(p.x*1.05-uTime*.0105,p.y*2.5);
  float n=fbm(q+vec2(fbm(q*1.7+2.)*.9,0.));
  float bank=smoothstep(.45,.68,n)*smoothstep(.04,.26,y)*(1.-smoothstep(.78,1.1,y)*.5);
  vec3 cl=mix(uCloudShade,uCloud,smoothstep(.34,.60,fbm(q*1.9+vec2(5.,-.35)))+.25*sun);
  c=mix(c,cl,bank*.9);
  if(uDisc.z>0.){ float r=length((p-uDisc.xy)/uDisc.zw); c=mix(c,mix(uGlow,vec3(1.,.95,.80),smoothstep(1.,.1,r)),smoothstep(1.06,.98,r)); }
  return c;
}
void main(){
  vec2 p=vec2(v.x*uAspect,v.y); vec3 c; float kind=0.;
  if(p.y>uHorizon){
    c=sky(p);
    float far=uHorizon+.03+.024*vn(vec2(p.x*4.,2.));
    if(p.y<far){ c=uTreeFar; kind=.5; }
    float top=mix(uHorizon-.01,ridge(p.x),bankGap(p.x));
    if(p.y<top){ float k=clamp((p.y-uHorizon)/(top-uHorizon+.001),0.,1.), t=vn(vec2(p.x*15.,p.y*24.));
      c=mix(uTreeDark,uTreeMid,k*.6+t*.45); c=mix(c,uTreeLight,smoothstep(.62,1.,k*.62+t*.55)); kind=.5; }
  } else {
    float d=(uHorizon-p.y)/uHorizon;
    vec2 m=vec2(p.x+.02*sin(p.y*90.+uTime*.7)*d,uHorizon+(uHorizon-p.y)*1.25);
    c=sky(m); float top=mix(uHorizon-.01,ridge(m.x),bankGap(m.x));
    c=mix(c,mix(uTreeDark,uTreeMid,.4),smoothstep(top+.06,top-.05,m.y)*.66);
    c=mix(c,uWater,.30+.20*d);
    c=mix(c,uGlow,smoothstep(.64,.86,vn(vec2(p.x*3.-uTime*.05,p.y*46.)))*.5*(1.-d*.4));
    if(uDisc.z>0.){ float w=uDisc.z*(.5+.75*d), lane=exp(-pow((p.x-uDisc.x)/w,2.)); c=mix(c,uGlow,lane*smoothstep(.36,.66,vn(vec2(p.x*5.+uTime*.2,p.y*58.-uTime*.35)))*.85); }
    kind=1.;
  }
  o=vec4(c,kind);
}`,Ge=`#version 300 es
precision mediump float; in vec2 v; out vec4 o; uniform sampler2D uField; void main(){ o=vec4(texture(uField,v).rgb,1.); }`,Ue=`#version 300 es
precision highp float;
layout(location=0) in vec2 a;            // corner of the stroke, -1 to 1
layout(location=1) in vec4 iPos;         // x, y, half length, half width
layout(location=2) in vec4 iRnd;         // four random numbers
layout(location=3) in vec4 iKind;        // region, moment it is painted, drift speed, looseness
uniform sampler2D uField; uniform float uTime,uAspect,uGrow,uHorizon,uEdge,uSpan; uniform vec4 uDisc; uniform vec4 uTrail[8]; uniform vec2 uTrailPos[8];
out vec2 vL; flat out vec3 vC; flat out vec4 vR; flat out float vG;
${j}
void main(){
  float margin=.22; vec2 c=iPos.xy;
  c.x=mod(c.x+iKind.z*uTime+margin,uSpan)-margin;
  vec4 f=texture(uField,clamp(vec2(c.x/uAspect,c.y),.002,.998));
  float reg=iKind.x; bool ok=reg<.25? f.a<.25||c.y>uHorizon+.02 : reg<.75? abs(f.a-.5)<.2 : f.a>.75;
  if(reg<.25&&f.a>.25) f=texture(uField,clamp(vec2(c.x/uAspect,c.y+.12),.002,.998));
  float g=clamp((uGrow-iKind.y-.09*clamp(c.x/uAspect,0.,1.))/.085,0.,1.);
  if(uEdge>0.&&c.y<uEdge*(.45+1.0*vn(vec2(c.x*3.3,3.)))) ok=false;
  if(!ok||g<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
  g=1.-pow(1.-g,3.);
  float ang, len=iPos.z;
  if(reg<.25) ang=.10+.30*sin(c.x*1.15-c.y*2.6+1.9)+.55*(vn(c*1.35+7.)-.5)+.75*(vn(c*2.6+iRnd.z)-.5)*iKind.w;
  else if(reg<.75){
    // Low strokes fan out from the middle of each clump, like nipa fronds. High ones are loose dabs of leaves.
    float clump=.17, cx=(floor(c.x/clump)+.5)*clump, lean=(c.x-cx)/clump;
    float frond=1.5708-lean*1.9+(iRnd.x-.5)*.55+.05*sin(uTime*.8+c.x*7.);
    ang=mix(frond,iRnd.x*6.283,step(.5,iKind.w));
  }
  else ang=(iRnd.x-.5)*.14;
  if(uDisc.z>0.&&reg<.25){ // strokes near the sun bend round it and get shorter, so it stays round
    vec2 d=(c-uDisc.xy)/uDisc.zw; float r=length(d), n=smoothstep(iKind.y<.3?3.2:1.9,1.05,r);
    float round=atan(d.x*uDisc.w,-d.y*uDisc.z); round-=3.14159*floor(round/3.14159+.5);
    ang=mix(ang,round,n); len*=mix(1.,iKind.y<.3?.62:.30,n);
  }
  for(int i=0;i<8;i++){ vec2 d=c-uTrailPos[i]; float n=exp(-dot(d,d)*34.)*uTrail[i].z; if(n>.004){ ang=mix(ang,atan(uTrail[i].y,uTrail[i].x),min(.9,n)); c+=uTrail[i].xy*n*.03; } }
  float cs=cos(ang),sn=sin(ang);
  // A stroke that the pointer turns downwards ends above the lower edge, each at its own height. Longer ones would all be cut off there in one straight line.
  if(uEdge>0.) len=min(len,max(.012,(c.y-.01-.07*iRnd.x)/max(abs(sn)*1.06,.02)));
  vec2 q=a*vec2(len*1.06,iPos.w*1.25);
  vec2 p=c+vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y);
  vL=a*vec2(1.06,1.25); vR=iRnd; vG=g;
  vec3 k=f.rgb*(1.+(iRnd.w-.5)*.13); k+=vec3(.030,-.004,-.026)*(iRnd.y-.5)*2.2; vC=k;
  gl_Position=vec4(p.x/uAspect*2.-1.,p.y*2.-1.,0.,1.);
}`,Ie=`#version 300 es
precision highp float; in vec2 vL; flat in vec3 vC; flat in vec4 vR; flat in float vG; uniform float uEdge; out vec4 o;
${j}
void main(){
  float along=vL.x*.5+.5, across=vL.y+.16*sin(vL.x*1.9+vR.x*6.28);
  float br=vn(vec2(across*6.+vR.x*40.,along*1.6+vR.y*9.)), fine=vn(vec2(across*19.+vR.y*70.,along*3.));
  float a=smoothstep(0.,.06,along-.03*fine)*smoothstep(vG+.02,vG-.05-.22*br,along+.10*(1.-vG));
  a*=smoothstep(1.02,.74,abs(across)+.24*(br-.5));
  a*=mix(1.,smoothstep(.14,.50,fine+.6*(1.-along)),.7*along);
  if(uEdge>0.) a*=smoothstep(0.,24.,gl_FragCoord.y);
  if(a<.004) discard;
  vec3 k=vC*(1.+(br-.5)*.15+(fine-.5)*.08);
  k+=smoothstep(.35,.95,across)*.05-smoothstep(-.35,-.95,across)*.05;
  o=vec4(clamp(k,0.,1.)*a,a);
}`,Y={morning:{SkyTop:"#5aa9dc",SkyMid:"#a5d5ee",SkyLow:"#fbe3d6",Glow:"#fff2cf",Cloud:"#ffffff",CloudShade:"#f2bccd",TreeDark:"#17564a",TreeMid:"#35906d",TreeLight:"#b5cf6a",TreeFar:"#98baa2",Water:"#7bbad8"},dusk:{SkyTop:"#1f3569",SkyMid:"#7a5b98",SkyLow:"#f59a7a",Glow:"#ffd58a",Cloud:"#f7a9a8",CloudShade:"#6d4480",TreeDark:"#0e2a33",TreeMid:"#1d5150",TreeLight:"#64905a",TreeFar:"#565273",Water:"#3b4c86"}},Be=[[.15,.215,.082,0,0,.0085,.7],[.12,.2,.06,1,.06,-.004,1],[.092,.13,.04,0,.16,.0095,.9],[.07,.135,.024,1,.24,-.007,1],[.04,.036,.024,.5,.28,0,1],[.058,.085,.021,0,.36,.0105,1.1],[.046,.09,.0125,1,.42,-.01,1],[.026,.024,.0125,.5,.46,0,1],[.037,.056,.0125,0,.52,.0115,1.3],[.03,.062,.0065,1,.6,-.013,1],[.021,.04,.0052,.5,.62,0,0],[.0155,.013,.0062,.5,.7,0,1]],ze=t=>[1,3,5].map(i=>parseInt(t.slice(i,i+2),16)/255);function He(t){return()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}var Oe=t=>new Promise(i=>{let u=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let v=()=>{(t.isContextLost()?t.WAIT_FAILED:t.clientWaitSync(u,0,0))===t.TIMEOUT_EXPIRED?setTimeout(v,8):(t.deleteSync(u),i())};v()});function Ne({canvas:t,palette:i="morning",horizon:u=.33,sun:v=.74,edge:d=0,maxPixels:ve=22e5,fps:xe=60,onFail:$}={}){let J=o=>($&&$(o),null),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return J(new Error("WebGL2 is not available"));let G=(o,n)=>{let r=e.createProgram();for(let[c,a]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(c);e.shaderSource(l,a),e.compileShader(l),e.attachShader(r,l)}return e.linkProgram(r),{p:r,u:{}}},Q=384,Z=240,m,f,E,U,I,B,F,z,k=!1,_=!1;function ee(){m=G(pe,Ce),f=G(Ue,Ie),E=G(pe,Ge),k=_=!1,U=e.createVertexArray(),e.bindVertexArray(U),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),I=e.createVertexArray(),e.bindVertexArray(I),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),B=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,B);for(let o=0;o<3;o++)e.enableVertexAttribArray(o+1),e.vertexAttribPointer(o+1,4,e.FLOAT,!1,48,o*16),e.vertexAttribDivisor(o+1,1);F=e.createTexture(),z=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,F),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,Q,Z,0,e.RGBA,e.UNSIGNED_BYTE,null);for(let[o,n]of[[e.TEXTURE_MIN_FILTER,e.NEAREST],[e.TEXTURE_MAG_FILTER,e.NEAREST],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,o,n);e.bindFramebuffer(e.FRAMEBUFFER,z),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F,0)}try{ee()}catch(o){return J(o)}let oe=e.getExtension("KHR_parallel_shader_compile"),te=()=>k||!oe||e.isContextLost()||[m,f,E].every(o=>e.getProgramParameter(o.p,oe.COMPLETION_STATUS_KHR));function Te(){for(let{p:o,u:n}of[m,f,E]){if(!e.getProgramParameter(o,e.LINK_STATUS))throw _=!0,new Error(e.getProgramInfoLog(o)||"The painting could not be prepared");for(let r=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);r--;){let c=e.getActiveUniform(o,r).name.replace("[0]","");n[c]=e.getUniformLocation(o,c)}}k=!0}t.addEventListener("webglcontextlost",o=>o.preventDefault()),t.addEventListener("webglcontextrestored",()=>{ee(),p&&(ie(),S(R))});let x={grow:1,disc:null},H={};for(let o in Y[i])H[o]=ze(Y[i][o]);let p=0,D=1,O=0,b=1,A=1,T=1,re=1,ne=1,he=1,R=40,w=0;function ie(){let o=He(11),n=[];D=p+.44;for(let[r,c,a,l,C,Ae,me]of Be){let de=Math.max(1,Math.round(D/r)),Ee=D/de,N=-.03,W=1.04;l===.5&&(N=u-.012,W=me===0?u+.1:u+.24),l===1&&(W=u+.01),l===0&&(N=u);let q=[];for(let g=N;g<=W;g+=r*(l===1?.55:.8))for(let y=0;y<de;y++){let V=[o(),o(),o(),o()],K=.72+o()*.56;q.push([C+.16*o(),y*Ee+(o()-.5)*r*.95,g+(o()-.5)*r*.9,c*K,a*(.75+o()*.5),V,l,Ae,me])}q.sort((g,y)=>g[0]-y[0]);for(let[g,y,V,K,be,Re,we,Se,Fe]of q)n.push(y,V,K,be,...Re,we,g,Se,Fe)}O=n.length/12,e.bindBuffer(e.ARRAY_BUFFER,B),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW)}function L(o=re,n=ne,r=Math.min(window.devicePixelRatio||1,2)){re=o,ne=n,he=r;let c=Math.min(1,Math.sqrt(ve/(o*r*n*r)))*T;b=Math.max(2,Math.round(o*r*c)),A=Math.max(2,Math.round(n*r*c)),(t.width!==b||t.height!==A)&&(t.width=b,t.height=A,w=1);let a=o/n;Math.abs(a-p)>.002&&(p=a,ie())}let ae=Array.from({length:8},()=>({x:-9,y:-9,vx:0,vy:0,life:0})),se=0,M=null,ue=new Float32Array(32),ce=new Float32Array(16);function S(o,n=1/60){if(_||e.isContextLost())return;k||Te();let r=x.disc,c=r?[r[0]*p,r[1],r[2],r[3]]:[0,0,0,0];e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,z),e.viewport(0,0,Q,Z),e.useProgram(m.p),e.bindVertexArray(U),e.uniform1f(m.u.uTime,o),e.uniform1f(m.u.uAspect,p),e.uniform1f(m.u.uHorizon,u),e.uniform1f(m.u.uSun,v),e.uniform4fv(m.u.uDisc,c);for(let a in H)m.u["u"+a]&&e.uniform3fv(m.u["u"+a],H[a]);if(e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,b,A),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,F),r&&x.grow>.9){let a=Math.round(A*d*1.7);e.enable(e.SCISSOR_TEST),e.scissor(0,a,b,A-a),e.useProgram(E.p),e.uniform1i(E.u.uField,0),e.drawArrays(e.TRIANGLES,0,3),e.disable(e.SCISSOR_TEST)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(f.p),e.bindVertexArray(I),ae.forEach((a,l)=>{a.life*=Math.exp(-n*1.5),ue.set([a.vx,a.vy,a.life,0],l*4),ce.set([a.x*p,a.y],l*2)}),e.uniform4fv(f.u.uTrail,ue),e.uniform2fv(f.u.uTrailPos,ce),e.uniform1i(f.u.uField,0),e.uniform1f(f.u.uTime,o),e.uniform1f(f.u.uAspect,p),e.uniform1f(f.u.uGrow,x.grow*1.06),e.uniform1f(f.u.uHorizon,u),e.uniform1f(f.u.uEdge,d),e.uniform1f(f.u.uSpan,D),e.uniform4fv(f.u.uDisc,c),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,O)}let s={n:0,slow:0,sum:0,before:0,done:!1,calm:0,back:0},fe=.78;function ge(o){if(o<=0||o>.25||(s.n++,s.sum+=o,o>.026&&s.slow++,s.n<45))return;let n=s.sum/s.n,r=s.slow>24;if(s.n=s.sum=s.slow=0,!r){s.before=0,T<1&&s.back<2&&++s.calm>5&&(s.back++,s.calm=0,s.done=!1,T=1,L());return}s.calm=0,!s.done&&(s.before&&n>s.before*.93?(T/=fe,s.done=!0,L()):T>.45&&(s.before=n,T*=fe,L()))}let h=0,P=0,le=o=>{if(h=requestAnimationFrame(le),!te())return;let n=P?(o-P)/1e3:0;P=o,R+=Math.min(n,.1),ge(n),w+=n,!(w+.002<1/xe)&&(S(R,Math.min(w,.1)),w=0)};async function ye(){for(;!te();)await new Promise(r=>setTimeout(r,8));if(_)throw new Error("The painting could not be prepared");let{disc:o,grow:n}=x;Object.assign(x,{disc:[.5,.5,.1,.1],grow:1}),S(R),Object.assign(x,{disc:o,grow:n}),S(R),await Oe(e)}return{state:x,resize:L,gl:e,render:S,warm:ye,get strokes(){return O},get quality(){return T},start(){h||(P=0,h=requestAnimationFrame(le))},stop(){cancelAnimationFrame(h),h=0},get running(){return!!h},point(o,n){if(M){let r=(o-M[0])*p,c=n-M[1],a=Math.hypot(r,c);if(a<.012)return;if(a<.5){let l=ae[se=(se+1)%8],C=Math.min(1,a*14)/a;Object.assign(l,{x:o,y:n,vx:r*C,vy:c*C,life:1})}}M=[o,n]},dispose(){cancelAnimationFrame(h);let o=e.getExtension("WEBGL_lose_context");o&&o.loseContext()}}}return Pe(We);})();
