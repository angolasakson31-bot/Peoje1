/* 3B yapı takımı: model yükleme, basit şekiller, ışık, gökyüzü, parçacıklar ve küçük hareketler.
   Odalar (odalar.js) yalnızca bu takımla kurulur. */
import * as T from "../../vendor/three.min.js";
const ROOT = new URL("../../", import.meta.url).href;
const V3 = (x, y, z) => new T.Vector3(x, y, z);
export const rnd = (a, b) => a + Math.random() * (b - a);
/* her açılışta aynı dizilişi veren sayı üreteci: saray hiç değişmemeli */
export const seeded = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

/* ---------- modeller ---------- */
const gltf = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder), cache = new Map();
export function loadModel(n){
  if(!cache.has(n)) cache.set(n, gltf.loadAsync(`${ROOT}models/${n}.glb`).then(g => {
    const root = new T.Group(); root.add(g.scene);
    root.traverse(o => { if(o.isMesh){ o.castShadow = o.receiveShadow = true; o.userData.shared = true; if(o.isSkinnedMesh) o.frustumCulled = false; } });
    if(g.animations[0]){ const m = new T.AnimationMixer(g.scene); m.clipAction(g.animations[0]).play(); m.update(.01); }
    root.updateMatrixWorld(true);
    const b = new T.Box3().setFromObject(root, true); return {root, clips: g.animations, box: b, size: b.getSize(V3()), mid: b.getCenter(V3())};
  }).catch(e => { cache.delete(n); throw e; }));
  return cache.get(n);
}

/* ---------- malzeme ve dokular ---------- */
const mats = new Map(), texs = new Map();
export function mat(c, o = {}){
  const key = c + "|" + JSON.stringify(o); if(mats.has(key)) return mats.get(key);
  const m = o.basic ? new T.MeshBasicMaterial({color: c}) : new T.MeshStandardMaterial({color: c, roughness: o.rough ?? .7, metalness: o.metal ?? 0, flatShading: !o.smooth});
  if(o.e !== undefined){ m.emissive = new T.Color(o.e === 1 ? c : o.e); m.emissiveIntensity = o.ei ?? 1; }
  if(o.op !== undefined){ m.transparent = true; m.opacity = o.op; m.depthWrite = o.op > .85; }
  if(o.both) m.side = T.DoubleSide; if(o.add){ m.blending = T.AdditiveBlending; m.depthWrite = false; } if(o.nofog) m.fog = false;
  mats.set(key, m); return m;
}
/* canvas ile çizilen doku */
export function tex(key, w, h, draw, rep){
  if(texs.has(key)) return texs.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  if(rep){ t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } texs.set(key, t); return t;
}
const softTex = () => tex("soft", 64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(.35, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
const shapeTex = k => k === "soft" ? softTex() : k === "rain" ? tex("rain", 16, 64, x => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "#fff"); x.fillStyle = g; x.fillRect(7, 0, 2, 64); })
  : k === "square" ? tex("sq", 16, 16, x => { x.fillStyle = "#fff"; x.fillRect(2, 4, 12, 8); }) : k === "ring" ? tex("rg", 64, 64, x => { x.strokeStyle = "#fff"; x.lineWidth = 5; x.beginPath(); x.arc(32, 32, 25, 0, 7); x.stroke(); x.beginPath(); x.arc(24, 24, 5, 0, 7); x.fillStyle = "#fff"; x.fill(); })
  : k === "drop" ? tex("dr", 64, 64, x => { x.fillStyle = "#fff"; x.beginPath(); x.moveTo(32, 4); x.quadraticCurveTo(56, 40, 32, 60); x.quadraticCurveTo(8, 40, 32, 4); x.fill(); })
  : tex("em" + k, 96, 96, x => { x.font = "76px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff"; x.fillText(k, 48, 53); });
const shade = (hex, f) => "#" + new T.Color(hex).multiplyScalar(f).getHexString();
/* yüzeyler: tuğla, karo, tahta, damalı, çizgili duvar kâğıdı, panel */
export const surf = {
  brick: (c, g, rep) => tex("br" + c + g + rep, 256, 256, (x, w, h) => { x.fillStyle = g; x.fillRect(0, 0, w, h); const r = seeded(7); for(let i = 0; i < 8; i++) for(let j = -1; j < 5; j++){ x.fillStyle = shade(c, .8 + r() * .4); x.fillRect(j * 64 + (i % 2) * 32 + 2, i * 32 + 2, 60, 28); } }, rep),
  tile: (a, b, rep) => tex("ti" + a + b + rep, 256, 256, (x, w) => { const r = seeded(9); for(let i = 0; i < 4; i++) for(let j = 0; j < 4; j++){ x.fillStyle = shade((i + j) % 2 ? a : b, .93 + r() * .14); x.fillRect(j * 64, i * 64, 64, 64); } x.strokeStyle = "rgba(0,0,0,.28)"; x.lineWidth = 2; for(let i = 0; i <= 4; i++){ x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.moveTo(i * 64, 0); x.lineTo(i * 64, w); x.stroke(); } }, rep),
  plank: (c, rep) => tex("pl" + c + rep, 256, 256, (x, w, h) => { const r = seeded(5); for(let i = 0; i < 8; i++){ x.fillStyle = shade(c, .75 + r() * .45); x.fillRect(i * 32, 0, 31, h); x.fillStyle = "rgba(0,0,0,.16)"; for(let j = 0; j < 5; j++) x.fillRect(i * 32 + r() * 28, r() * h, 1.5, 60); x.fillStyle = "rgba(0,0,0,.5)"; x.fillRect(i * 32 + 31, 0, 1.5, h); x.fillRect(i * 32, r() * h, 31, 2); } }, rep),
  stripe: (a, b, rep) => tex("st" + a + b + rep, 128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; x.fillRect(0, 0, 40, h); x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.arc(84, 34, 9, 0, 7); x.arc(84, 98, 9, 0, 7); x.fill(); }, rep),
  panel: (a, line, rep) => tex("pa" + a + line + rep, 256, 256, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.strokeStyle = line; x.lineWidth = 4; x.strokeRect(8, 8, 240, 240); x.lineWidth = 2; x.strokeRect(24, 24, 100, 90); x.strokeRect(134, 134, 100, 90); x.fillStyle = line; for(const [a, b] of [[16, 16], [240, 16], [16, 240], [240, 240]]) x.fillRect(a - 3, b - 3, 6, 6); }, rep),
  grid: (a, line, rep) => tex("gr" + a + line + rep, 128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.strokeStyle = line; x.lineWidth = 3; x.strokeRect(0, 0, w, h); }, rep),
  cobble: (c, g, rep) => tex("co" + c + g + rep, 256, 256, (x, w, h) => { x.fillStyle = g; x.fillRect(0, 0, w, h); const r = seeded(3); for(let i = 0; i < 8; i++) for(let j = -1; j < 9; j++){ x.fillStyle = shade(c, .75 + r() * .5); x.beginPath(); x.ellipse(j * 32 + (i % 2) * 16 + 16, i * 32 + 16, 14, 13, r(), 0, 7); x.fill(); } }, rep),
};
export const texMat = (map, o = {}) => new T.MeshStandardMaterial({map, roughness: o.rough ?? .85, metalness: o.metal ?? 0, side: o.both ? T.DoubleSide : T.FrontSide, ...(o.e ? {emissive: 0xffffff, emissiveMap: map, emissiveIntensity: o.e} : {})});

/* ---------- küçük hareketler: "bob:.2:1.5 sway" ---------- */
const S = Math.sin, ANIM = {
  bob: (o, t, a = .15, s = 2) => { o.position.y += S(t * s) * a; },
  sway: (o, t, a = .12, s = 1.7) => { o.rotation.z += S(t * s) * a; },
  nod: (o, t, a = .15, s = 2) => { o.rotation.x += S(t * s) * a; },
  turn: (o, t, a = .4, s = 1) => { o.rotation.y += S(t * s) * a; },
  spin: (o, t, a = 1) => { o.rotation.y += t * a; }, roll: (o, t, a = 1) => { o.rotation.z += t * a; }, tumble: (o, t, a = 1) => { o.rotation.x += t * a; },
  shake: (o, t, a = .05) => { o.position.x += S(t * 43) * a; o.rotation.z += S(t * 37) * a * .7; },
  pulse: (o, t, a = .08, s = 4) => { o.scale.multiplyScalar(1 + S(t * s) * a); },
  hop: (o, t, a = .5, s = 4) => { const k = Math.abs(S(t * s)); o.position.y += k * a; o.scale.y *= .88 + k * .14; },
  orbit: (o, t, r = 1, s = 1) => { o.position.x += Math.cos(t * s) * r; o.position.z += S(t * s) * r; o.rotation.y += -t * s; },
  slide: (o, t, a = 1, s = 1) => { o.position.x += S(t * s) * a; }, dash: (o, t, a = 1, s = 1) => { o.position.z += S(t * s) * a; },
  blink: (o, t, a = 2) => { o.visible = (t * a) % 1 < .6; },
};

/* ---------- parçacıklar: tüm hesap ekran kartında ---------- */
const VS = `attribute vec4 s; attribute vec3 q; uniform float t,life,s0,s1,px,burst,g,pal; uniform vec3 v,j,b,c0,c1; varying vec4 vc;
vec3 hue(float h){ return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); }
void main(){ float a = burst>=0. ? (t-burst)/life : fract(t/life+s.w); float A = a*life; vec3 p = q*b + (v+(s.xyz-.5)*2.*j)*A; p.y += g*A*A;
 p.x += sin(A*3.+s.x*6.)*.06; vec4 m = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*m; gl_PointSize = mix(s0,s1,clamp(a,0.,1.))*px/max(.1,-m.z);
 float o = smoothstep(0.,.1,a)*(1.-smoothstep(.65,1.,a)); if(a<0.||a>1.) o=0.; vc = vec4(pal>.5 ? hue(s.w*7.3)*.85+.15 : mix(c0,c1,a), o); }`;
const FS = `uniform sampler2D map; uniform float img,al; varying vec4 vc; void main(){ vec4 x = texture2D(map, gl_PointCoord); gl_FragColor = img>.5 ? vec4(x.rgb, x.a*vc.a) : vec4(vc.rgb, x.a*vc.a*al); if(gl_FragColor.a<.01) discard;
 #include <colorspace_fragment>
}`;
const FX = {
  fire: {n: 40, life: .8, v: [0, 2.6, 0], j: [.35, .5, .35], b: [.22, .1, .22], s0: .85, s1: .1, c: ["#ff9d2e", "#e02200"], add: 1, al: .5},
  ember: {n: 30, life: 2.5, v: [0, 1.3, 0], j: [.6, .4, .6], b: [.5, .1, .5], s0: .09, s1: .02, c: ["#ffd45a", "#ff5a1a"], add: 1},
  smoke: {n: 22, life: 2.4, v: [0, 1.3, 0], j: [.25, .2, .25], b: [.15, 0, .15], s0: .4, s1: 1.5, c: ["#8d8794", "#4a4652"], al: .35},
  steam: {n: 16, life: 2, v: [0, 1.1, 0], j: [.2, .2, .2], b: [.3, 0, .3], s0: .3, s1: 1.1, c: ["#ffffff", "#ffffff"], al: .25},
  bubble: {n: 16, life: 2.2, v: [0, 1, 0], j: [.25, .3, .25], b: [.3, .1, .3], s0: .1, s1: .26, c: ["#d9fff0", "#9affc4"], tex: "ring"},
  sparkle: {n: 18, life: 1.6, v: [0, .3, 0], j: [.3, .3, .3], b: [1.2, 1.2, 1.2], s0: .05, s1: .26, c: ["#fff6c4", "#ffd34d"], add: 1},
  drip: {n: 5, life: .9, v: [0, 0, 0], j: [.05, 0, .05], b: [.08, 0, .08], g: -3.2, s0: .3, s1: .26, c: ["#7fd6ff", "#4aaef0"], tex: "drop"},
  confetti: {n: 60, life: 2, v: [0, 4.6, 1], j: [2, 1.2, 1.6], b: [.1, .1, .1], g: -2.6, s0: .22, s1: .2, pal: 1, tex: "square"},
  splash: {n: 40, life: .9, v: [0, 3.2, 0], j: [1.4, .8, 1.4], b: [.15, 0, .15], g: -4, s0: .2, s1: .1, c: ["#ffffff", "#8fd0ff"]},
  dust: {n: 60, life: 9, v: [.1, .15, 0], j: [.2, .15, .2], b: [11, 4, 11], s0: .06, s1: .1, c: ["#ffe9a8", "#ffe9a8"], add: 1},
  rain: {n: 420, life: .8, v: [-3, -17, 0], j: [.3, 1, .3], b: [14, 1, 14], s0: .5, s1: .5, c: ["#bcd3ff", "#bcd3ff"], tex: "rain", al: .55},
};

/* ---------- dünya ---------- */
export class World {
  constructor(){ this.scene = new T.Scene(); this.ups = []; this.waits = []; this.t = 0; this.px = {value: 500}; this.clock = {value: 0}; this.own = []; this.spots = null; }
  up(f){ this.ups.push(f); return f; }
  tick(dt){ this.t += dt; this.clock.value = this.t; for(const f of this.ups) f(this.t, dt); }
  ready(){ return Promise.allSettled(this.waits); }
  dispose(){ this.scene.traverse(o => { if((o.isMesh || o.isPoints) && !o.userData.shared) o.geometry.dispose(); if(o.isPoints) o.material.dispose(); if(o.isSkinnedMesh && o.skeleton) o.skeleton.dispose(); if(o.isLight && o.shadow && o.shadow.map) o.shadow.dispose(); }); this.own.forEach(x => x.dispose()); this.ups = []; }
}
const setR = (o, r) => { if(r === undefined) return; if(typeof r === "number") o.rotation.y = r; else o.rotation.set(...r); };

export class Kit {
  constructor(world, parent){ this.w = world; this.g = parent || world.scene; }
  /* yerleştir + hareket ver. Dış grup yeri, iç grup hareketi tutar */
  add(obj, o = {}){
    const out = new T.Group(); if(o.p) out.position.set(...o.p); setR(out, o.r); if(o.s) typeof o.s === "number" ? out.scale.setScalar(o.s) : out.scale.set(...o.s);
    let inn = out; if(o.a){ inn = new T.Group(); out.add(inn); const ph = o.ph ?? (this.w.ph = ((this.w.ph || 0) + 1.7) % 6.28), L = o.a.trim().split(" ").map(x => { const [n, ...a] = x.split(":"); return [ANIM[n], a.map(Number)]; });
      this.w.up(t => { inn.position.set(0, 0, 0); inn.rotation.set(0, 0, 0); inn.scale.setScalar(1); for(const [f, a] of L) f(inn, t + ph, ...a); }); }
    inn.add(obj); this.g.add(out); out.userData.obj = obj; return out;
  }
  kit(o = {}){ const g = new T.Group(), out = this.add(g, o), k = new Kit(this.w, g); k.out = out; return k; }
  /* model: h = istenen yükseklik, len = istenen en uzun kenar */
  m(name, o = {}){
    const hold = new T.Group(), out = this.add(hold, o);
    out.ready = loadModel(name).then(M => { const s = T.cloneSkinned(M.root), k = o.h ? o.h / M.size.y : (o.len || 1) / Math.max(M.size.x, M.size.y, M.size.z);
      s.position.set(-M.mid.x * k, -(o.mid ? M.mid.y : M.box.min.y) * k, -M.mid.z * k); s.scale.setScalar(k); hold.add(s); out.model = s;
      if(o.paint) s.traverse(x => { if(x.isMesh){ x.material = x.material.clone(); this.w.own.push(x.material); o.paint(x.material, x); } });
      if(o.still) s.traverse(x => { if(x.isMesh) x.castShadow = false; });
      if(M.clips[0] && !o.freeze){ const mx = new T.AnimationMixer(s.children[0]); mx.clipAction(M.clips[0]).play(); mx.timeScale = o.sp || 1; mx.update(o.t0 || 0); this.w.up((t, dt) => mx.update(dt)); } });
    this.w.waits.push(out.ready); return out;
  }
  /* bir iskelet kemiğine bağla (taç başta, papağan omuzda) */
  follow(host, bone, child, off = [0, 0, 0], rot){
    this.w.waits.push(host.ready.then(() => { let b = null; host.traverse(o => { if(!b && o.isBone && o.name === bone) b = o; }); if(!b) return; const v = V3(), q = new T.Quaternion(), q0 = new T.Quaternion(), par = child.parent; let first = null;
      this.w.up(() => { b.getWorldPosition(v); par.worldToLocal(v); child.position.set(v.x + off[0], v.y + off[1], v.z + off[2]);
        if(rot){ b.getWorldQuaternion(q); if(!first){ first = q.clone().invert(); q0.copy(child.quaternion); } par.getWorldQuaternion(q2); child.quaternion.copy(q2.clone().invert()).multiply(q).multiply(first).multiply(q2).multiply(q0); } }); }).catch(() => {}));
    return child;
  }
  mesh(geo, c, o = {}){ const m = new T.Mesh(geo, c && c.isMaterial ? c : mat(c, o.m || {})); m.castShadow = !(o.m && (o.m.basic || o.m.op)) && !o.nosh; m.receiveShadow = !o.nosh && !o.flat; return this.add(m, o); }
  box(w, h, d, c, o){ return this.mesh(new T.BoxGeometry(w, h, d), c, o); }
  sph(r, c, o = {}){ return this.mesh(new T.SphereGeometry(r, o.seg || 16, o.seg2 || 12), c, o); }
  cyl(a, b, h, c, o = {}){ return this.mesh(new T.CylinderGeometry(a, b, h, o.seg || 16, 1, !!o.open, 0, o.arc || Math.PI * 2), c, o); }
  cone(r, h, c, o = {}){ return this.mesh(new T.ConeGeometry(r, h, o.seg || 16), c, o); }
  tor(R, r, c, o = {}){ return this.mesh(new T.TorusGeometry(R, r, 10, o.seg || 28, o.arc || Math.PI * 2), c, o); }
  lathe(pts, c, o = {}){ return this.mesh(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), o.seg || 20), c, {...o, m: {both: 1, ...(o.m || {})}, flat: 1}); }
  tube(pts, r, c, o = {}){ return this.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V3(...p)), !!o.closed), o.seg || 40, r, o.rs || 8, !!o.closed), c, o); }
  plane(w, h, c, o){ return this.mesh(new T.PlaneGeometry(w, h), c, o); }
  disc(r, c, o = {}){ return this.mesh(new T.CircleGeometry(r, o.seg || 32), c, o); }
  glow(c, size, o = {}){ const s = new T.Sprite(new T.SpriteMaterial({map: softTex(), color: c, transparent: true, opacity: o.op ?? .6, blending: T.AdditiveBlending, depthWrite: false, fog: false})); s.scale.setScalar(size); this.w.own.push(s.material); return this.add(s, o); }
  emoji(e, size, o = {}){ const s = new T.Sprite(new T.SpriteMaterial({map: shapeTex(e), transparent: true, depthWrite: false, fog: false})); s.scale.setScalar(size); this.w.own.push(s.material); return this.add(s, o); }
  light(c, i, o = {}){ const l = new T.PointLight(c, i, o.far || 14, 1.6), out = this.add(l, o); if(o.flick) this.w.up(t => { l.intensity = i * (.8 + .14 * S(t * 11) + .1 * S(t * 23.7)); }); return out; }
  fx(kind, o = {}){
    const f = {al: 1, g: 0, tex: "soft", v: [0, 0, 0], j: [0, 0, 0], b: [0, 0, 0], c: ["#fff", "#fff"], ...(FX[kind] || {}), ...o}, G = new T.BufferGeometry(), a = [], q = [], r = seeded(11 + f.n);
    for(let i = 0; i < f.n; i++){ a.push(r(), r(), r(), i / f.n); q.push(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); }
    G.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(f.n * 3), 3)); G.setAttribute("s", new T.Float32BufferAttribute(a, 4)); G.setAttribute("q", new T.Float32BufferAttribute(q, 3));
    const img = !["soft", "ring", "square", "drop", "rain"].includes(f.tex), M = new T.ShaderMaterial({vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: f.add ? T.AdditiveBlending : T.NormalBlending,
      uniforms: {t: this.w.clock, px: this.w.px, life: {value: f.life}, s0: {value: f.s0}, s1: {value: f.s1}, g: {value: f.g}, burst: {value: o.burst ? 1e9 : -1}, pal: {value: f.pal ? 1 : 0}, img: {value: img ? 1 : 0}, al: {value: f.al},
        v: {value: V3(...f.v)}, j: {value: V3(...f.j)}, b: {value: V3(...f.b)}, c0: {value: new T.Color(f.c[0])}, c1: {value: new T.Color(f.c[1])}, map: {value: shapeTex(f.tex)}}});
    const P = new T.Points(G, M); P.frustumCulled = false; const out = this.add(P, {p: o.p, r: o.r}); out.fire = () => { M.uniforms.burst.value = this.w.t; }; return out;
  }
  /* yüz: iki göz + ağız; nesneleri canlandırır */
  eyes(r, o = {}){ const k = this.kit(o), gap = o.gap || r * 1.25; for(const s of [-1, 1]){ k.sph(r, "#fff", {p: [s * gap, 0, 0], m: {rough: .25, smooth: 1}}); k.sph(r * .5, "#14101c", {p: [s * gap * .96, 0, r * .68], m: {rough: .1, smooth: 1}, a: `slide:${r * .12}:1.3`, ph: 0}); k.sph(r * .14, "#fff", {p: [s * gap + r * .16, r * .2, r * 1.1], m: {basic: 1}}); if(o.brow) k.box(r * 1.7, r * .35, r * .4, o.brow, {p: [s * gap, r * 1.15, r * .4], r: [0, 0, s * (o.mad ? .4 : -.3)]}); }
    if(o.mouth === "smile") k.tor(r * 1.1, r * .2, "#5a1020", {arc: Math.PI, r: [0, 0, Math.PI], p: [0, -r * 1.2, r * .3]}); if(o.mouth === "sad") k.tor(r, r * .2, "#5a1020", {arc: Math.PI, p: [0, -r * 2.6, r * .3]});
    if(o.mouth === "scream") k.sph(r, "#3a0614", {s: [.9, 1.35, .5], p: [0, -r * 2.5, r * .1], a: "pulse:.18:9"}); return k.out; }
  /* kıvrılan yılan */
  snake(o = {}){ const n = o.n || 18, r = o.r || .17, k = this.kit(o), L = []; for(let i = 0; i < n; i++) L.push(k.sph(r * (i ? 1 - i / n * (o.taper || .7) : 1.35), i % 3 ? (o.c || "#3fae4a") : (o.c2 || "#f2d34d"), {seg: 10, seg2: 8}));
    const e = new Kit(this.w, L[0]); e.eyes(r * .42, {p: [0, r * .6, r * .8], gap: r * .6}); e.box(.03, .02, r * 2.2, "#ff2f4d", {p: [0, -r * .2, r * 2]});
    const path = o.path || ((u, t) => [S(u * 9 - t * 3) * .3, .9 * (1 - u) * (1 - u) + r, -u * 2.4]); this.w.up(t => L.forEach((s, i) => s.position.set(...path(i / n, t)))); return k.out; }
  /* dalgalı su */
  water(w, d, c, o = {}){ const g = new T.PlaneGeometry(w, d, 26, 26); g.rotateX(-Math.PI / 2); const m = this.mesh(g, mat(c, {rough: .18, metal: .25, op: o.op ?? .95, ...(o.m || {})}), {...o, nosh: 1}), P = g.attributes.position, base = P.array.slice(), A = o.amp ?? .16, s = o.sp || 1;
    m.userData.obj.receiveShadow = true; this.w.up(t => { t *= s; for(let i = 0; i < P.count; i++){ const x = base[i * 3], z = base[i * 3 + 2]; P.array[i * 3 + 1] = (S(x * .7 + t * 1.6) + S(z * .9 - t * 1.2) + S((x + z) * .45 + t)) * A; } P.needsUpdate = true; }); return m; }
  /* engebeli zemin; r içi düz kalır */
  ground(a, b, o = {}){ const g = new T.PlaneGeometry(o.size || 110, o.size || 110, 64, 64); g.rotateX(-Math.PI / 2); const P = g.attributes.position, col = [], A = new T.Color(a), B = new T.Color(b), C = new T.Color(), R = o.flat ?? 11, r = seeded(o.seed || 4);
    for(let i = 0; i < P.count; i++){ const x = P.getX(i), z = P.getZ(i), d = Math.hypot(x, z), n = S(x * .21 + 1.3) * S(z * .17) + S(x * .07 - z * .09) * .8 + r() * .25; P.setY(i, d < R ? r() * .05 : Math.min(1, (d - R) / 9) * (n * .5 + .5) * (o.amp ?? 2)); C.copy(A).lerp(B, Math.min(1, Math.max(0, n * .5 + .5 + (r() - .5) * .3))); col.push(C.r, C.g, C.b); }
    g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); const m = new T.MeshStandardMaterial({vertexColors: true, roughness: .95, flatShading: true}); this.w.own.push(m); return this.mesh(g, m, {p: o.p || [0, -.03, 0]}); }
  /* kapalı oda: duvarlar tek yönlü, dışarıdaki kamera içeriyi görür */
  hall(o){ const {w = 22, h = 10, z0 = -13, z1 = 15} = o, d = z1 - z0, cz = (z0 + z1) / 2, pi = Math.PI; this.plane(w, d, o.floor, {r: [-pi / 2, 0, 0], p: [0, 0, cz]});
    this.plane(w, h, o.wall, {p: [0, h / 2, z0]}); this.plane(d, h, o.side || o.wall, {p: [-w / 2, h / 2, cz], r: pi / 2}); this.plane(d, h, o.side || o.wall, {p: [w / 2, h / 2, cz], r: -pi / 2}); this.plane(w, h, o.front || o.wall, {p: [0, h / 2, z1], r: pi}); if(o.ceil) this.plane(w, d, o.ceil, {r: [pi / 2, 0, 0], p: [0, h, cz]}); }
  /* gökyüzü: geçişli renk, güneş/ay ışıması, yıldızlar */
  sky(top, mid, bot, o = {}){ const s = o.sun || [0, .2, -1, "#ffffff", 0]; const M = new T.ShaderMaterial({side: T.BackSide, depthWrite: false, fog: false, uniforms: {a: {value: new T.Color(top)}, b: {value: new T.Color(mid)}, c: {value: new T.Color(bot)}, d: {value: V3(s[0], s[1], s[2]).normalize()}, e: {value: new T.Color(s[3])}, k: {value: s[4]}},
      vertexShader: "varying vec3 n; void main(){ n = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `varying vec3 n; uniform vec3 a,b,c,d,e; uniform float k; void main(){ float y = normalize(n).y; vec3 q = y>.16 ? mix(b,a,smoothstep(.16,.8,y)) : mix(c,b,smoothstep(-.08,.16,y)); float s = max(0.,dot(normalize(n),d)); q += e*k*(pow(s,10.)*.2+pow(s,70.)*.35); gl_FragColor = vec4(q,1.);
#include <colorspace_fragment>
}`}); this.w.own.push(M); const m = new T.Mesh(new T.SphereGeometry(95, 32, 24), M); m.renderOrder = -5; this.g.add(m);
    if(o.stars){ const r = seeded(21), p = []; for(let i = 0; i < o.stars; i++){ const th = r() * 6.28, y = .06 + r() * .94, q = Math.sqrt(1 - y * y); p.push(Math.cos(th) * q * 90, y * 90, S(th) * q * 90); } const G = new T.BufferGeometry(); G.setAttribute("position", new T.Float32BufferAttribute(p, 3)); const pm = new T.PointsMaterial({color: "#fff", size: 2.2, sizeAttenuation: false, fog: false, transparent: true, map: softTex(), depthWrite: false}); const pt = new T.Points(G, pm); this.g.add(pt); this.w.up(t => { pm.opacity = .8 + .2 * S(t * 2); pt.rotation.y = t * .004; }); } }
  /* ana ışıklar */
  lit(sky, gr, hi, sun, si, p){ this.g.add(new T.HemisphereLight(sky, gr, hi)); const l = new T.DirectionalLight(sun, si); l.position.set(...p); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); const c = l.shadow.camera; c.left = c.bottom = -12; c.right = c.top = 12; c.near = 1; c.far = 50; l.shadow.bias = -.0006; l.shadow.normalBias = .04; this.g.add(l); this.g.add(l.target); this.w.sun = l; return l; }
  fog(c, a, b){ this.w.scene.fog = new T.Fog(c, a, b); this.w.scene.background = new T.Color(c); }
}
const q2 = new T.Quaternion();
export {T, V3};
