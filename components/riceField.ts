import * as THREE from "three";

/**
 * A paddy rendered in front of the resort's own photograph of guests walking the field.
 * season: 0 = flooded and newly planted, 1 = growing, 2 = harvest.
 */
export type RiceField = {
  setSeason(v: number): void;
  setScroll(v: number): void;
  setActive(on: boolean): void;
  pointer(x: number, y: number, on: boolean): void;
  dispose(): void;
};

const H = 0.44; // horizon height in the frame
const CAM_Y = 1.16;
const F = 1 / Math.tan((20 * Math.PI) / 180);

const WIND = /* glsl */ `
uniform float uTime; uniform vec3 uPtr; uniform float uSeason;
vec2 wind(vec2 p, float ph){
  float gust = sin(p.x*.55 + p.y*.32 - uTime*1.05) * .5 + sin(p.x*.21 - p.y*.6 - uTime*.63) * .5;
  float flut = sin(uTime*2.7 + ph*6.28 + p.x*3.) * .18;
  return vec2(.17*gust + .07 + .12*flut, .05*gust);
}
vec2 part(vec2 p){
  vec2 d = p - uPtr.xy; float l = length(d);
  return normalize(d + 1e-4) * smoothstep(1.15, 0., l) * .55 * uPtr.z;
}
float grow(float s){ return s < 1. ? mix(.2, .84, smoothstep(0.,1.,s)) : mix(.84, .9, s-1.); }
`;

const BACK_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex; uniform float uAspect, uTime, uSeason, uShift; varying vec2 vUv;
const float H = ${H};
float n(vec2 p){ return sin(p.x)*sin(p.y); }
vec3 photo(float u, float v){
  float ih = max((1.-H)/.72, uAspect/1.5*1.04);
  vec2 t = vec2(.49 + uShift*.012 + (u-.5)*uAspect/(1.5*ih), .272 + (v-H)/ih);
  return texture2D(uTex, clamp(t, .002, .998)).rgb;
}
void main(){
  vec3 c;
  if (vUv.y > H) { c = photo(vUv.x, vUv.y); }
  else {
    float d = (H - vUv.y)*2.;
    float z = ${CAM_Y}*${F.toFixed(3)}/max(d,.002);
    vec2 w = vec2((vUv.x-.5)*2.*uAspect*z/${F.toFixed(3)}, z);
    float r = n(w*vec2(2.1,5.)+uTime*vec2(.5,1.1)) + .5*n(w*vec2(5.3,11.)-uTime*vec2(.9,.6));
    float amp = .010*smoothstep(0.,.35,d);
    vec3 refl = photo(vUv.x + r*amp, H + .06 + (H-vUv.y)*1.02 + r*amp*1.6);
    float fres = mix(.9,.46, smoothstep(.0,.8,d));
    vec3 mud = vec3(.23,.20,.13) + .02*n(w*9.);
    vec3 water = mix(mud, refl*vec3(.93,.97,.95), fres) + pow(max(r,0.),6.)*.02;
    vec3 soil = mix(vec3(.50,.50,.22), vec3(.10,.15,.05), smoothstep(0.,.42,d));
    soil = mix(soil, soil*vec3(1.5,1.15,.7), clamp(uSeason-1.,0.,1.));
    c = mix(water, soil, smoothstep(.35,.95,uSeason));
    c = mix(photo(vUv.x, vUv.y), c, smoothstep(.012,.085,d));
  }
  gl_FragColor = vec4(c,1.);
}`;

const BLADE_VERT = /* glsl */ `
attribute vec3 aPos; attribute vec4 aRnd; varying float vT, vX, vDepth, vR, vLit;
${WIND}
void main(){
  float t = position.y; float depth = -aPos.z;
  float g = grow(uSeason);
  float h = g*(.78 + .42*aRnd.x);
  float a = aRnd.y*6.2831; vec2 dir = vec2(cos(a), sin(a));
  float bend = (.16 + .42*aRnd.z) * (.55 + .5*uSeason);
  vec2 base = aPos.xy*0. + vec2(aPos.x, aPos.z) + dir*.035*aRnd.w*(.5+g);
  vec2 wd = wind(base, aRnd.w) * g + part(base);
  vec2 off = dir*bend*h*t*t + wd*t*t;
  float y = h*(t - .30*bend*t*t) - dot(wd,wd)*.35*t*t;
  float wide = (.0052 + .0056*aRnd.z) * max(1., depth*.17) * (.6 + .5*min(uSeason,1.));
  float taper = (1. - pow(t, 2.4)) * (.55 + .45*smoothstep(0.,.18,t));
  vec3 p = vec3(base.x + off.x + position.x*wide*taper*2., y, base.y + off.y);
  vT = t; vX = position.x*2.; vDepth = depth; vR = aRnd.x*.6 + aRnd.z*.4;
  vLit = .5 + .5*dot(normalize(vec2(-.6,-.8)), dir);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
}`;
const BLADE_FRAG = /* glsl */ `
precision highp float;
varying float vT, vX, vDepth, vR, vLit; uniform float uSeason;
void main(){
  vec3 b0=vec3(.17,.25,.08), t0=vec3(.56,.66,.28);
  vec3 b1=vec3(.045,.085,.03), t1=mix(vec3(.44,.60,.20), vec3(.66,.68,.29), smoothstep(.62,.95,vR));
  vec3 b2=vec3(.13,.11,.045), t2=mix(vec3(.74,.63,.34), vec3(.56,.57,.25), smoothstep(.45,.1,vR));
  float s1=clamp(uSeason,0.,1.), s2=clamp(uSeason-1. + (vR-.5)*.5*step(1.02,uSeason),0.,1.);
  vec3 b=mix(mix(b0,b1,s1),b2,s2), tp=mix(mix(t0,t1,s1),t2,s2);
  float k = mix(smoothstep(.0,.9,vT), smoothstep(.28,1.,vT), min(uSeason,1.));
  vec3 c = mix(b,tp,k*(.62+.5*vR));
  c *= .62 + .62*vLit*k;                       // back light through the leaf
  c *= 1. - .16*smoothstep(.35,0.,abs(vX));   // mid rib
  c += vec3(.24,.22,.14)*pow(k,4.)*vLit*vLit*.8;   // low sun on the tips
  c = mix(c, mix(vec3(.47,.50,.20), vec3(.60,.52,.24), s2), smoothstep(3.,24.,vDepth)*.86);
  gl_FragColor = vec4(c,1.);
}`;

const GRAIN_VERT = /* glsl */ `
attribute vec3 aPos; attribute vec4 aRnd; varying vec3 vN; varying float vDepth, vR;
${WIND}
void main(){
  float ripe = smoothstep(1.05,1.9,uSeason);
  float g = grow(uSeason);
  float a = aRnd.y*6.2831; float ca=cos(a), sa=sin(a);
  mat3 R = mat3(ca,0.,-sa, 0.,1.,0., sa,0.,ca);
  vec2 base = aPos.xz; float h = g*(.86+.34*aRnd.x);
  vec2 wd = wind(base,aRnd.w)*g + part(base);
  vec3 q = position; float up = clamp((q.y+1.)/1.,0.,1.);
  float isStem = step(q.y,-.0001)*step(length(q.xz),.02);
  q *= vec3(ripe);
  vec3 p = R*q*(.8+.5*aRnd.z);
  p += vec3(base.x+wd.x, h - dot(wd,wd)*.35, base.y+wd.y);
  p.x += wd.x*length(position)*1.6*ripe;
  vN = R*normal; vDepth=-aPos.z; vR=aRnd.w;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const GRAIN_FRAG = /* glsl */ `
precision highp float; varying vec3 vN; varying float vDepth, vR;
void main(){
  vec3 n=normalize(vN); float l=.5+.5*dot(n,normalize(vec3(-.45,.7,-.45)));
  vec3 c=mix(vec3(.42,.33,.15),vec3(.93,.82,.54),l)*(.82+.3*vR);
  c=mix(c,vec3(.62,.54,.27),smoothstep(3.,14.,vDepth)*.8);
  gl_FragColor=vec4(c,1.);
}`;

const LENS_FRAG = /* glsl */ `
precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx; uniform float uTime;
void main(){
  float near = smoothstep(.26,.0,vUv.y); float far = smoothstep(.06,.0,abs(vUv.y-(${H}-.045)));
  float rad = (near*near*9. + far*2.2) / (900.*uPx.y);
  vec3 c = texture2D(uTex,vUv).rgb; float w = 1.;
  if (rad > .35) for (int i=0;i<18;i++){
    float f = float(i)+.5, r = sqrt(f/18.)*rad, a = f*2.39996;
    vec3 s = texture2D(uTex, vUv + vec2(cos(a),sin(a))*r*uPx).rgb;
    float b = 1. + dot(s,vec3(.6)); c += s*b; w += b;
  }
  c /= w;
  float g = fract(sin(dot(gl_FragCoord.xy + fract(uTime)*61., vec2(12.9898,78.233)))*43758.5453);
  gl_FragColor = vec4(c + (g-.5)*.022*smoothstep(${H}+.02,${H}-.1,vUv.y), 1.);
}`;

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function panicleGeometry() {
  // A drooping rice head: grains strung along an arching curve.
  const grain = new THREE.SphereGeometry(1, 6, 5);
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  const r = rng(7);
  const gp = grain.attributes.position, gn = grain.attributes.normal, gi = grain.index!;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3();
  const N = 64;
  for (let i = 0; i < N; i++) {
    const t = (i + 0.5) / N;
    const x = 0.17 * Math.sin(t * 1.9), y = 0.06 * Math.sin(t * 2.4) - 0.19 * t * t;
    const ang = -1.3 * t - 0.4, side = (i % 3) - 1;
    q.setFromEuler(new THREE.Euler(side * 0.5, r() * 2, -Math.PI / 2 + ang * 0.9 + 0.5));
    m.compose(new THREE.Vector3(x + (r() - 0.5) * 0.02, y + (r() - 0.5) * 0.018, side * 0.008 + (r() - 0.5) * 0.008), q, new THREE.Vector3(0.0031, 0.0074, 0.0031));
    const o = pos.length / 3;
    for (let j = 0; j < gp.count; j++) {
      v.fromBufferAttribute(gp, j).applyMatrix4(m); pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(gn, j).applyQuaternion(q); nor.push(v.x, v.y, v.z);
    }
    for (let j = 0; j < gi.count; j++) idx.push(gi.getX(j) + o);
  }
  grain.dispose();
  return { pos, nor, idx };
}

export function createRiceField(canvas: HTMLCanvasElement, textureUrl: string, opts: { small: boolean; still: boolean; onReady(): void }): RiceField {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // shaders work directly in display space
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  camera.position.y = CAM_Y;

  const u = { uTime: { value: 3 }, uSeason: { value: 0 }, uPtr: { value: new THREE.Vector3(0, -50, 0) } };
  const back = { ...u, uTex: { value: null as THREE.Texture | null }, uAspect: { value: 1 }, uShift: { value: 0 } };

  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ uniforms: back, depthTest: false, depthWrite: false, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: BACK_FRAG }),
  );
  bg.frustumCulled = false; bg.renderOrder = -1; scene.add(bg);

  const r = rng(41);
  const hills = opts.small ? 700 : 1500, per = opts.small ? 12 : 17;
  const aPos = new Float32Array(hills * per * 3), aRnd = new Float32Array(hills * per * 4);
  for (let i = 0; i < hills; i++) {
    const far = i / hills;
    const z = 1 / (1 / 1.25 + (1 / 34 - 1 / 1.25) * Math.pow(far, 0.62));
    const step = 0.2 + z * 0.012;
    const half = (z * 1.85) / F + 0.6;
    const x = Math.round(((r() * 2 - 1) * half) / step) * step + (r() - 0.5) * 0.05;
    const zz = Math.round(z / 0.24) * 0.24 + (r() - 0.5) * 0.05;
    for (let j = 0; j < per; j++) {
      const k = i * per + j;
      aPos.set([x, 0, -Math.max(1.1, zz)], k * 3); aRnd.set([r(), r(), r(), r()], k * 4);
    }
  }
  const blade = new THREE.InstancedBufferGeometry();
  const SEG = 6, bp: number[] = [], bi: number[] = [];
  for (let i = 0; i <= SEG; i++) bp.push(-0.5, i / SEG, 0, 0.5, i / SEG, 0);
  for (let i = 0; i < SEG; i++) { const a = i * 2; bi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  blade.setAttribute("position", new THREE.Float32BufferAttribute(bp, 3)); blade.setIndex(bi);
  blade.setAttribute("aPos", new THREE.InstancedBufferAttribute(aPos, 3));
  blade.setAttribute("aRnd", new THREE.InstancedBufferAttribute(aRnd, 4));
  blade.instanceCount = hills * per;
  const blades = new THREE.Mesh(blade, new THREE.ShaderMaterial({ uniforms: u, vertexShader: BLADE_VERT, fragmentShader: BLADE_FRAG, side: THREE.DoubleSide }));
  blades.frustumCulled = false; scene.add(blades);

  const heads = opts.small ? 170 : 460, p = panicleGeometry();
  const hp = new Float32Array(heads * 3), hr = new Float32Array(heads * 4);
  for (let i = 0; i < heads; i++) {
    const z = 1 / (1 / 1.5 + (1 / 11 - 1 / 1.5) * Math.pow(r(), 0.7));
    hp.set([(r() * 2 - 1) * ((z * 1.8) / F + 0.3), 0, -z], i * 3); hr.set([r(), r(), r(), r()], i * 4);
  }
  const pg = new THREE.InstancedBufferGeometry();
  pg.setAttribute("position", new THREE.Float32BufferAttribute(p.pos, 3)); pg.setAttribute("normal", new THREE.Float32BufferAttribute(p.nor, 3)); pg.setIndex(p.idx);
  pg.setAttribute("aPos", new THREE.InstancedBufferAttribute(hp, 3)); pg.setAttribute("aRnd", new THREE.InstancedBufferAttribute(hr, 4));
  pg.instanceCount = heads;
  const grains = new THREE.Mesh(pg, new THREE.ShaderMaterial({ uniforms: u, vertexShader: GRAIN_VERT, fragmentShader: GRAIN_FRAG }));
  grains.frustumCulled = false; scene.add(grains);

  // Camera-style depth of field: the nearest leaves and the far edge fall out of focus, as in the photograph.
  const target = new THREE.WebGLRenderTarget(4, 4, { samples: opts.small ? 2 : 4, colorSpace: THREE.NoColorSpace });
  const lens = { uTex: { value: target.texture }, uPx: { value: new THREE.Vector2() }, uTime: u.uTime };
  const post = new THREE.Scene();
  post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: lens, depthTest: false, depthWrite: false, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: LENS_FRAG })));

  let season = 0, scroll = 0, active = true, raf = 0, last = 0, ready = false, dead = false;
  const ptr = { x: 0, y: -50, tx: 0, ty: -50, on: 0, ton: 0, nx: 0, tnx: 0 };

  const buf = new THREE.Vector2();
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, opts.small ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
    renderer.getDrawingBufferSize(buf); target.setSize(buf.x, buf.y); lens.uPx.value.set(1 / buf.x, 1 / buf.y);
    camera.aspect = w / h; back.uAspect.value = w / h;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] = -(2 * H - 1); // move the vanishing line onto the photo's horizon
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    draw();
  }
  function draw() {
    if (!ready || dead) return;
    const s = Math.min(2, season + scroll);
    u.uSeason.value = s; grains.visible = s > 1.04;
    camera.position.x = ptr.nx * 0.16; back.uShift.value = ptr.nx;
    u.uPtr.value.set(ptr.x, ptr.y, ptr.on);
    renderer.setRenderTarget(target); renderer.render(scene, camera);
    renderer.setRenderTarget(null); renderer.render(post, camera);
  }
  function loop(now: number) {
    raf = 0;
    if (!active || dead) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    u.uTime.value += dt;
    const e = 1 - Math.exp(-dt * 7);
    ptr.x += (ptr.tx - ptr.x) * e; ptr.y += (ptr.ty - ptr.y) * e; ptr.on += (ptr.ton - ptr.on) * e; ptr.nx += (ptr.tnx - ptr.nx) * e * 0.4;
    draw(); raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!raf && active && ready && !opts.still) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  const ro = new ResizeObserver(size); ro.observe(canvas);
  new THREE.TextureLoader().load(textureUrl, (t) => {
    if (dead) return t.dispose();
    t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    back.uTex.value = t; ready = true; size(); draw(); start(); opts.onReady();
  });

  return {
    setSeason(v) { season = v; if (opts.still) draw(); },
    setScroll(v) { scroll = v; if (opts.still) draw(); },
    setActive(on) { active = on; if (on) start(); },
    pointer(x, y, on) {
      ptr.ton = on ? 1 : 0; ptr.tnx = on ? x * 2 - 1 : 0;
      if (!on) return;
      const d = Math.max(0.1, (H - (1 - y)) * 2 + 0.28);
      const z = Math.min(12, (CAM_Y * F) / d);
      ptr.tx = ((x * 2 - 1) * camera.aspect * z) / F; ptr.ty = -z;
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect();
      scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material)?.dispose?.(); });
      back.uTex.value?.dispose(); target.dispose(); post.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material)?.dispose?.(); }); renderer.dispose();
    },
  };
}
