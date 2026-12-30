/*
  A landscape that paints itself: sky, nipa palms and river at Bang Krachao, made of moving brush strokes.

  Pass 1 works out which colour the scene is at every point (small and cheap).
  Pass 2 lays several thousand strokes on top, back to front. Each stroke takes a single colour from pass 1,
  the way a loaded brush does, and is drawn along its length as the painting grows.
*/
const NOISE = `
float h1(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }`;

const FIELD_VS = `#version 300 es
layout(location=0) in vec2 a; out vec2 v; void main(){ v=a*.5+.5; gl_Position=vec4(a,0.,1.); }`;

const FIELD_FS = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform float uTime,uAspect,uHorizon,uSun; uniform vec4 uDisc; // the sun: x, y, half width, half height
uniform vec3 uSkyTop,uSkyMid,uSkyLow,uGlow,uCloud,uCloudShade,uTreeDark,uTreeMid,uTreeLight,uTreeFar,uWater;
${NOISE}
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
}`;

/* The undercoat: the plain colours of pass 1, seen only through small gaps between strokes. */
const BASE_FS = `#version 300 es
precision mediump float; in vec2 v; out vec4 o; uniform sampler2D uField; void main(){ o=vec4(texture(uField,v).rgb,1.); }`;

const STROKE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 a;            // corner of the stroke, -1 to 1
layout(location=1) in vec4 iPos;         // x, y, half length, half width
layout(location=2) in vec4 iRnd;         // four random numbers
layout(location=3) in vec4 iKind;        // region, moment it is painted, drift speed, looseness
uniform sampler2D uField; uniform float uTime,uAspect,uGrow,uHorizon,uEdge,uSpan; uniform vec4 uDisc; uniform vec4 uTrail[8]; uniform vec2 uTrailPos[8];
out vec2 vL; flat out vec3 vC; flat out vec4 vR; flat out float vG;
${NOISE}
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
}`;

const STROKE_FS = `#version 300 es
precision highp float; in vec2 vL; flat in vec3 vC; flat in vec4 vR; flat in float vG; uniform float uEdge; out vec4 o;
${NOISE}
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
}`;

export const PALETTES = {
  morning: { SkyTop: '#5aa9dc', SkyMid: '#a5d5ee', SkyLow: '#fbe3d6', Glow: '#fff2cf', Cloud: '#ffffff', CloudShade: '#f2bccd', TreeDark: '#17564a', TreeMid: '#35906d', TreeLight: '#b5cf6a', TreeFar: '#98baa2', Water: '#7bbad8' },
  dusk: { SkyTop: '#1f3569', SkyMid: '#7a5b98', SkyLow: '#f59a7a', Glow: '#ffd58a', Cloud: '#f7a9a8', CloudShade: '#6d4480', TreeDark: '#0e2a33', TreeMid: '#1d5150', TreeLight: '#64905a', TreeFar: '#565273', Water: '#3b4c86' },
};

/* spacing, half length, half width, region (0 sky, .5 trees, 1 water), when it is painted, drift, looseness, y range */
const LAYERS = [
  [.150, .215, .082, 0, .00, .0085, .7],
  [.120, .200, .060, 1, .06, -.004, 1],
  [.092, .130, .040, 0, .16, .0095, .9],
  [.070, .135, .024, 1, .24, -.007, 1],
  [.040, .036, .024, .5, .28, 0, 1],
  [.058, .085, .021, 0, .36, .0105, 1.1],
  [.046, .090, .0125, 1, .42, -.010, 1],
  [.026, .024, .0125, .5, .46, 0, 1],
  [.037, .056, .0125, 0, .52, .0115, 1.3],
  [.030, .062, .0065, 1, .60, -.013, 1],
  [.021, .040, .0052, .5, .62, 0, 0],
  [.0155, .013, .0062, .5, .70, 0, 1],
];

const rgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
function seeded(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* Waits until the graphics chip has finished everything it was given so far. */
const settled = (gl) => new Promise((done) => {
  const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  const look = () => { const s = gl.isContextLost() ? gl.WAIT_FAILED : gl.clientWaitSync(f, 0, 0); if (s === gl.TIMEOUT_EXPIRED) setTimeout(look, 8); else { gl.deleteSync(f); done(); } };
  look();
});

export function create({ canvas, palette = 'morning', horizon = .33, sun = .74, edge = 0, maxPixels = 2.2e6, fps = 60, onFail } = {}) {
  const fail = (e) => { onFail && onFail(e); return null; };
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return fail(new Error('WebGL2 is not available'));
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return { p, u: {} };
  };
  /* Everything that lives on the graphics chip. It is made again when a phone has taken the context away and given it back. */
  const FW = 384, FH = 240;
  let field, stroke, base, triVao, vao, inst, tex, fbo, linked = false, broken = false;
  function build() {
    field = program(FIELD_VS, FIELD_FS); stroke = program(STROKE_VS, STROKE_FS); base = program(FIELD_VS, BASE_FS); linked = broken = false;

    triVao = gl.createVertexArray(); gl.bindVertexArray(triVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i + 1, 1); }

    tex = gl.createTexture(); fbo = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, FW, FH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  }
  try { build(); } catch (e) { return fail(e); }
  /* The chip translates the three programs by itself while the page goes on. Whoever asks for the result too early makes
     everything wait, a third of a second on a first visit. So the painting asks whether they are ready before it uses them. */
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const translated = () => linked || !parallel || gl.isContextLost() || [field, stroke, base].every((o) => gl.getProgramParameter(o.p, parallel.COMPLETION_STATUS_KHR));
  function link() {
    for (const { p, u } of [field, stroke, base]) {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { broken = true; throw new Error(gl.getProgramInfoLog(p) || 'The painting could not be prepared'); }
      for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const name = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[name] = gl.getUniformLocation(p, name); }
    }
    linked = true;
  }
  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());         // says: we would like it back
  canvas.addEventListener('webglcontextrestored', () => { build(); if (aspect) { plant(); render(clock); } });

  const state = { grow: 1, disc: null };   // disc: [x, y, half width, half height], x from 0 to 1, the rest in picture heights
  const colours = {}; for (const k in PALETTES[palette]) colours[k] = rgb(PALETTES[palette][k]);
  let aspect = 0, span = 1, count = 0, w = 1, h = 1, quality = 1, cssW = 1, cssH = 1, ratio = 1, clock = 40, due = 0;

  function plant() {
    const rnd = seeded(11), out = []; span = aspect + .44;
    for (const [gap, len, wid, region, when, drift, loose] of LAYERS) {
      const nx = Math.max(1, Math.round(span / gap)), gx = span / nx;
      let y0 = -.03, y1 = 1.04;
      if (region === .5) { y0 = horizon - .012; y1 = loose === 0 ? horizon + .10 : horizon + .24; }
      if (region === 1) y1 = horizon + .01;
      if (region === 0) y0 = horizon;
      const rows = [];
      for (let y = y0; y <= y1; y += gap * (region === 1 ? .55 : .8)) for (let i = 0; i < nx; i++) {
        const r = [rnd(), rnd(), rnd(), rnd()], s = .72 + rnd() * .56;
        rows.push([when + .16 * rnd(), i * gx + (rnd() - .5) * gap * .95, y + (rnd() - .5) * gap * .9, len * s, wid * (.75 + rnd() * .5), r, region, drift, loose]);
      }
      rows.sort((a, b) => a[0] - b[0]);
      for (const [t, x, y, l, wd, r, reg, d, lo] of rows) out.push(x, y, l, wd, ...r, reg, t, d, lo);
    }
    count = out.length / 12;
    gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STATIC_DRAW);
  }
  function resize(cw = cssW, ch = cssH, dpr = Math.min(window.devicePixelRatio || 1, 2)) {
    cssW = cw; cssH = ch; ratio = dpr;
    const fit = Math.min(1, Math.sqrt(maxPixels / (cw * dpr * ch * dpr))) * quality;
    w = Math.max(2, Math.round(cw * dpr * fit)); h = Math.max(2, Math.round(ch * dpr * fit));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; due = 1; }     // that wipes it clean, so it is painted again in this very frame
    const next = cw / ch; if (Math.abs(next - aspect) > .002) { aspect = next; plant(); }
  }

  /* The last few places the pointer passed keep pushing the paint for a moment. */
  const trail = Array.from({ length: 8 }, () => ({ x: -9, y: -9, vx: 0, vy: 0, life: 0 }));
  let slot = 0, lastPoint = null; const tA = new Float32Array(32), tB = new Float32Array(16);

  function render(time, dt = 1 / 60) {
    if (broken || gl.isContextLost()) return;
    if (!linked) link();
    const d = state.disc, disc = d ? [d[0] * aspect, d[1], d[2], d[3]] : [0, 0, 0, 0];
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, FW, FH); gl.useProgram(field.p); gl.bindVertexArray(triVao);
    gl.uniform1f(field.u.uTime, time); gl.uniform1f(field.u.uAspect, aspect); gl.uniform1f(field.u.uHorizon, horizon); gl.uniform1f(field.u.uSun, sun); gl.uniform4fv(field.u.uDisc, disc);
    for (const k in colours) if (field.u['u' + k]) gl.uniform3fv(field.u['u' + k], colours[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    if (d && state.grow > .9) {
      const from = Math.round(h * edge * 1.7);
      gl.enable(gl.SCISSOR_TEST); gl.scissor(0, from, w, h - from); gl.useProgram(base.p); gl.uniform1i(base.u.uField, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST);
    }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(stroke.p); gl.bindVertexArray(vao);
    trail.forEach((t, i) => { t.life *= Math.exp(-dt * 1.5); tA.set([t.vx, t.vy, t.life, 0], i * 4); tB.set([t.x * aspect, t.y], i * 2); });
    gl.uniform4fv(stroke.u.uTrail, tA); gl.uniform2fv(stroke.u.uTrailPos, tB);
    gl.uniform1i(stroke.u.uField, 0); gl.uniform1f(stroke.u.uTime, time); gl.uniform1f(stroke.u.uAspect, aspect);
    gl.uniform1f(stroke.u.uGrow, state.grow * 1.06); gl.uniform1f(stroke.u.uHorizon, horizon); gl.uniform1f(stroke.u.uEdge, edge); gl.uniform1f(stroke.u.uSpan, span); gl.uniform4fv(stroke.u.uDisc, disc);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  }

  /* If the device cannot keep up, draw fewer pixels rather than fewer frames. When that does not help, go back
     and leave it alone: a phone in low power mode shows 30 frames a second whatever we do. And when it was only busy for a
     moment, the painting gets sharp again after a few calm seconds, twice at most, so it never swings to and fro. */
  const pace = { n: 0, slow: 0, sum: 0, before: 0, done: false, calm: 0, back: 0 }, LESS = .78;
  function keepUp(dt) {
    if (dt <= 0 || dt > .25) return;
    pace.n++; pace.sum += dt; if (dt > .026) pace.slow++;
    if (pace.n < 45) return;
    const mean = pace.sum / pace.n, behind = pace.slow > 24; pace.n = pace.sum = pace.slow = 0;
    if (!behind) {
      pace.before = 0;
      if (quality < 1 && pace.back < 2 && ++pace.calm > 5) { pace.back++; pace.calm = 0; pace.done = false; quality = 1; resize(); }
      return;
    }
    pace.calm = 0; if (pace.done) return;
    if (pace.before && mean > pace.before * .93) { quality /= LESS; pace.done = true; resize(); }
    else if (quality > .45) { pace.before = mean; quality *= LESS; resize(); }
  }

  let raf = 0, prev = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (!translated()) return;
    const dt = prev ? (now - prev) / 1000 : 0; prev = now; clock += Math.min(dt, .1);
    keepUp(dt);
    due += dt; if (due + .002 < 1 / fps) return;
    render(clock, Math.min(due, .1)); due = 0;
  };
  /* The chip also gets ready the first time it really draws with a program. So everything is painted once and at once
     painted over, before anything moves. Nobody sees it. */
  async function warm() {
    while (!translated()) await new Promise((next) => setTimeout(next, 8));
    if (broken) throw new Error('The painting could not be prepared');
    const { disc, grow } = state;
    Object.assign(state, { disc: [.5, .5, .1, .1], grow: 1 }); render(clock); Object.assign(state, { disc, grow }); render(clock);
    await settled(gl);
  }
  return {
    state, resize, gl, render, warm, get strokes() { return count; }, get quality() { return quality; },
    start() { if (!raf) { prev = 0; raf = requestAnimationFrame(loop); } },
    stop() { cancelAnimationFrame(raf); raf = 0; },
    get running() { return !!raf; },
    /* x and y from 0 to 1, with y pointing up */
    point(x, y) {
      if (lastPoint) {
        const dx = (x - lastPoint[0]) * aspect, dy = y - lastPoint[1], d = Math.hypot(dx, dy);
        if (d < .012) return;
        if (d < .5) { const t = trail[slot = (slot + 1) % 8], m = Math.min(1, d * 14) / d; Object.assign(t, { x, y, vx: dx * m, vy: dy * m, life: 1 }); }
      }
      lastPoint = [x, y];
    },
    dispose() { cancelAnimationFrame(raf); const l = gl.getExtension('WEBGL_lose_context'); l && l.loseContext(); },
  };
}
