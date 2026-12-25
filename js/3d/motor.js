/* 3B sahne motoru: tek tuval, kamera uçuşları, 3B kelime kartı, etiketler.
   walk() → WalkAnim ile aynı arayüz; Stage → öğrenme turu ve hatırlama oyunu doğrudan kullanır. */
import {T, V3, World, Kit, loadModel, mat} from "./kit.js";
import {ENV, STOPS, SPOTS, homeRoom, modelsOf} from "./odalar.js";

let R = null, cv = null, live = null, raf = 0, last = 0, ratio = 1, slow = 0;
const calm = matchMedia("(prefers-reduced-motion: reduce)"), ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, back = x => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2);
const wait = ms => new Promise(r => setTimeout(r, ms));
function renderer(){
  if(R) return R; cv = document.createElement("canvas"); cv.className = "g3"; R = new T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: "high-performance"});
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; ratio = Math.min(2, devicePixelRatio || 1);
  cv.addEventListener("webglcontextlost", e => e.preventDefault());
  /* sürükleyerek etrafa bak; dikey kaydırma sayfada kalsın */
  let d = null; cv.addEventListener("pointerdown", e => { d = {x: e.clientX, y: e.clientY}; });
  addEventListener("pointermove", e => { if(!d || !live) return; live.yaw = Math.max(-.7, Math.min(.7, live.yaw - (e.clientX - d.x) * .005)); live.pitch = Math.max(-.12, Math.min(.4, live.pitch + (e.clientY - d.y) * .003)); live.held = 1; d = {x: e.clientX, y: e.clientY}; });
  const up = () => { d = null; if(live) live.held = 0; }; addEventListener("pointerup", up); addEventListener("pointercancel", up);
  for(const k of ["touchstart", "touchmove", "touchend"]) cv.addEventListener(k, e => e.stopPropagation(), {passive: true});
  return R;
}
function loop(now){
  if(!live || !cv.isConnected){ raf = 0; last = 0; if(live) live.close(); return; }
  raf = requestAnimationFrame(loop); const raw = last ? (now - last) / 1000 : .016, dt = Math.min(.05, raw); last = now;
  /* telefon yetişemiyorsa önce çözünürlük, sonra gölge düşer */
  if(raw < 1 && live.lit){ slow = slow * .95 + (raw > .03 ? 1 : 0) * .05; if(slow > .85){ slow = 0; if(ratio > .8){ ratio = Math.max(.75, ratio * .75); live.size(true); } else if(R.shadowMap.enabled && live.w.sun){ live.w.sun.castShadow = false; } } }
  live.frame(dt, Math.min(.25, raw));
}

class Stage {
  constructor(host){
    if(live) live.close(); renderer(); live = this; this.host = host; this.yaw = this.pitch = 0; this.held = 0; this.cam = new T.PerspectiveCamera(50, 1, .1, 220); this.pos = V3(0, 8, 18); this.look = V3(0, 1, -1); this.tw = null; this.cur = -1; this.marks = {}; this.hide = null; this.rows = [];
    host.classList.add("s3"); host.innerHTML = `<div class="g3w"><div class="g3l"></div><div class="g3f"></div><div class="g3s"><i></i>Saray kuruluyor…</div></div>`; this.box = host.firstChild; this.lab = host.querySelector(".g3l"); this.fade = host.querySelector(".g3f"); this.spin = host.querySelector(".g3s"); this.box.prepend(cv); this.size(true); this.gen = 0;
  }
  close(){ if(this.w){ this.w.dispose(); this.w = null; } this.dead = true; if(live === this) live = null; }
  size(force){ const w = this.box.clientWidth, h = this.box.clientHeight; if(!w || (!force && w === this.W && h === this.H)) return; this.W = w; this.H = h; R.setPixelRatio(ratio); R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  /* oda kur: kararmış perdenin arkasında yükle, sonra aç */
  async room(r){
    const gen = ++this.gen; this.lit = false; this.fade.classList.add("on"); this.hide = null; this.ask = -1; const t = setTimeout(() => this.spin.classList.add("on"), 500); if(this.w) await wait(calm.matches ? 0 : 320); if(this.dead || gen !== this.gen) return false;
    if(this.w) this.w.dispose(); const w = this.w = new World(), k = new Kit(w); this.r = r; this.cur = -1; this.card = null; this.marks = {}; this.lab.innerHTML = ""; this.rows = [];
    const spec = r.custom ? homeRoom(r) : {env: ENV[r.bg], stops: STOPS[r.bg], spots: SPOTS[r.bg] || SPOTS.def}; spec.env(k, w); this.spots = spec.spots; const g = this.spots;
    this.vg = r.items.map((it, i) => { const s = g[i], out = k.kit(s.pose ? {} : {p: [s.p[0], s.y || 0, s.p[1]], r: s.r ?? Math.atan2((s.to ? s.to[0] : 0) - s.p[0], (s.to ? s.to[1] : 1.5) - s.p[1])}); spec.stops[i](out, w);
      if(!s.pose){ out.ring = k.tor(1.9, .05, mat("#ffd986", {basic: 1}), {p: [s.p[0], (s.y || 0) + .06, s.p[1]], r: [-Math.PI / 2, 0, 0], nosh: 1}); out.ring.userData.obj.material = out.ring.userData.obj.material.clone(); w.own.push(out.ring.userData.obj.material); out.ring.visible = false; }
      return out; });
    this.k = k; if(!raf){ last = 0; raf = requestAnimationFrame(loop); }
    const got = await Promise.race([w.ready(), wait(15000)]); if(this.dead || gen !== this.gen) return false;
    if(got && got.filter(x => x.status === "rejected").length > got.length / 2) throw new Error("modeller inmedi"); clearTimeout(t); this.spin.classList.remove("on");
    this.snap(this.over(true)); w.tick(.016); try { R.compile(w.scene, this.cam); } catch(e){} this.lit = true; slow = 0; this.fade.classList.remove("on"); return true;
  }
  over(far){ const o = this.r.over || (this.r.bg === "body" ? {pos: [0, 5.4, 15.5], look: [0, 4.6, 0]} : {pos: [0, 7.2, 17.5], look: [0, 2, -1.6]}), a = this.cam.aspect, z = Math.max(1, .98 / a); return {pos: V3(...o.pos).sub(V3(...o.look)).multiplyScalar(z * (far ? 1.25 : 1)).add(V3(...o.look)), look: V3(...o.look)}; }
  pose(i){ const s = this.spots[i]; if(s.pose) return {pos: V3(...s.pose[0]), look: V3(...s.pose[1])};
    const h = s.h || 3.4, z = Math.max(1, .95 / this.cam.aspect), d = (s.d || h * 1.75) * z, a = this.vg[i].out.rotation.y, y = s.y || 0; return {pos: V3(s.p[0] + Math.sin(a) * d, y + h * .62, s.p[1] + Math.cos(a) * d), look: V3(s.p[0], y + h * .44, s.p[1])}; }
  snap(p){ this.tw = null; this.pos.copy(p.pos); this.look.copy(p.look); this.yaw = this.pitch = 0; }
  fly(p, ms){ if(this.tw && this.tw.res) this.tw.res(); if(calm.matches || !ms){ this.snap(p); return Promise.resolve(); }
    return new Promise(res => { this.tw = {a: this.pos.clone(), b: p.pos, c: this.look.clone(), d: p.look, y: this.yaw, z: this.pitch, t: 0, ms, res, lift: Math.min(1.6, this.pos.distanceTo(p.pos) * .12)}; }); }
  go(i, ms = 1500){ this.cur = i; this.rings(); this.drop(); this.labels(false); const p = this.pose(i); if(this.side){ /* kelime kartına yer aç */ const f = p.look.clone().sub(p.pos), m = V3(-f.z, 0, f.x).normalize().multiplyScalar(f.length() * this.side); p.pos.add(m); p.look.add(m); } return this.fly(p, ms); }
  overview(ms = 1500){ this.cur = -1; this.rings(); this.drop(); return this.fly(this.over(), ms); }
  rings(){ this.vg.forEach((v, i) => { /* yüzdeki canlandırmalar birbirini örtmesin */ if(this.r.bg === "body" && i > 1 && i < 5) v.out.visible = !(this.hide && this.hide.has(i)) && (this.cur < 0 || this.cur === i); if(!v.ring) return; const m = this.marks[i], M = v.ring.userData.obj.material; v.ring.visible = m !== undefined || i === this.cur || !!this.hide; M.color.set(m === true ? "#5dff9c" : m === false ? "#ff5a5a" : i === this.cur || i === this.ask ? "#ffd34d" : "#8f86c9"); }); }
  mark(i, ok){ this.marks[i] = ok; this.rings(); }
  /* hatırlama oyunu: gizle / geri getir */
  veil(set, ask){ const first = !this.hide; this.hide = set.size ? set : null; this.ask = ask; this.vg.forEach((v, i) => { const h = set.has(i); if(!first && !h && !v.out.visible && !calm.matches){ v.born = this.w.t; this.puff(i); } v.out.visible = !h;
      if(!v.q && !this.spots[i].pose){ const s = this.spots[i]; v.q = this.k.emoji("❔", 1.5, {p: [s.p[0], (s.y || 0) + 1.5, s.p[1]], a: "bob:.12:2"}); v.beam = this.k.cyl(1.5, 1.9, 3, "#8f86ff", {p: [s.p[0], (s.y || 0) + 1.5, s.p[1]], open: 1, m: {basic: 1, op: .14, add: 1, both: 1}}); } if(v.q){ v.q.visible = v.beam.visible = h; v.q.scale.setScalar(i === ask ? 1.5 : 1); } }); this.rings(); this.labels(true); }
  puff(i){ const s = this.spots[i]; const f = this.k.fx("confetti", {p: s.pose ? [0, s.pose[1][1], 1.2] : [s.p[0], (s.y || 0) + 1.2, s.p[1]], burst: 1, n: 50, life: 1.5}); f.fire(); }
  labels(on){ this.lab.innerHTML = ""; this.rows = []; if(!on) return; const body = this.r.bg === "body"; this.r.items.forEach((it, i) => { const e = document.createElement("div"), h = this.hide && this.hide.has(i); e.className = "g3t" + (h ? " q" : "") + (i === this.ask && this.hide ? " cur" : ""); e.textContent = h ? i + 1 : `${i + 1}. ${it.n}`; this.lab.append(e); const s = this.spots[i]; this.rows.push({e, v: s.pose ? V3(...(s.tag || s.pose[1])) : V3(s.p[0], (s.y || 0) - .1, s.p[1] + .6), side: body ? (i % 2 ? 1 : -1) : 0}); }); }
  /* ---------- 3B kelime kartı ---------- */
  drop(){ if(this.card){ this.card.out = this.w.t; this.old = this.card; this.card = null; } }
  show(state, text, em){
    if(state === "none" || this.cur < 0){ this.drop(); return; }
    if(this.card && this.card.text === text){ if(state === "shown" && this.card.q){ this.card.q = false; this.card.flip = this.w.t; this.card.fx.fire(); } return; }
    this.drop(); const p = this.tw ? {pos: this.tw.b, look: this.tw.d} : {pos: this.pos, look: this.look}, f = p.look.clone().sub(p.pos), dist = f.length(); f.normalize(); const rt = V3(0, 1, 0).cross(f).negate().normalize(), up = rt.clone().cross(f), hh = Math.tan(.436) * dist * .52, c = p.pos.clone().addScaledVector(f, dist * .52).addScaledVector(rt, (hh * this.cam.aspect - hh * .46)).addScaledVector(up, hh * .08);
    const S = hh * .74, mk = q => { const cn = document.createElement("canvas"); cn.width = cn.height = 384; const x = cn.getContext("2d"), g = x.createLinearGradient(0, 0, 384, 384); q ? (g.addColorStop(0, "#5a4cc0"), g.addColorStop(1, "#2a1f66")) : (g.addColorStop(0, "#fffdf6"), g.addColorStop(1, "#ffe9bd")); x.fillStyle = g; x.fillRect(0, 0, 384, 384); x.strokeStyle = "#e9b23c"; x.lineWidth = 18; x.strokeRect(9, 9, 366, 366); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = q ? "#ffd986" : "#1b1630";
        if(q){ x.font = "800 250px sans-serif"; x.fillText("?", 192, 206); } else { x.font = "170px sans-serif"; x.fillText(em || "✨", 192, 150); let z = 64; do { x.font = `800 ${z}px sans-serif`; z -= 4; } while(x.measureText(text).width > 340 && z > 22); x.fillText(text, 192, 312, 344); }
        const t = new T.CanvasTexture(cn); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.MeshStandardMaterial({map: t, roughness: .55, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .6}); this.w.own.push(t, m); return m; };
    const gold = mat("#e9b23c", {metal: .6, rough: .35}), m = new T.Mesh(new T.BoxGeometry(S, S, S * .07), [gold, gold, gold, gold, mk(false), mk(true)]); m.castShadow = true; const gr = new T.Group(); gr.position.copy(c); gr.lookAt(p.pos); gr.add(m); this.w.scene.add(gr);
    const fx = this.k.fx("sparkle", {p: c.toArray(), burst: 1, n: 34, life: 1.1, b: [S * .4, S * .4, S * .2], v: [0, .6, 0], j: [1.6, 1.6, 1], s1: .3 * S}); this.card = {g: gr, m, text, q: state === "hidden", born: this.w.t, flip: -9, fx}; if(state === "shown") fx.fire();
  }
  cards(){ const t = this.w.t, C = this.card; if(C){ const a = Math.min(1, (t - C.born) / .6); C.g.scale.setScalar(calm.matches ? 1 : Math.max(.001, back(a))); const f = Math.min(1, (t - C.flip) / .7); C.m.rotation.y = C.q ? Math.PI + Math.sin(t * 1.5) * .22 : (C.flip > 0 ? Math.PI * (1 - ease(f)) : (1 - a) * 6) + Math.sin(t * 1.3) * .16; C.m.position.y = Math.sin(t * 1.8) * .05; }
    if(this.old){ const a = (t - this.old.out) / .25; if(a >= 1){ this.w.scene.remove(this.old.g); this.old.m.geometry.dispose(); this.old = null; } else this.old.g.scale.setScalar(1 - a); } }
  frame(dt, raw){
    if(!this.w || !this.lit) return; this.size(); const w = this.w; w.tick(dt);
    if(this.tw){ const k = this.tw; k.t += raw * 1000; const x = Math.min(1, k.t / k.ms), e = ease(x); this.pos.lerpVectors(k.a, k.b, e); this.pos.y += Math.sin(Math.PI * e) * k.lift; this.look.lerpVectors(k.c, k.d, e); this.yaw = k.y * (1 - e); this.pitch = k.z * (1 - e); if(x >= 1){ this.tw = null; k.res(); } }
    this.vg.forEach(v => { if(v.born !== undefined){ const a = Math.min(1, (w.t - v.born) / .6); v.out.scale.setScalar(Math.max(.01, back(a))); if(a >= 1) delete v.born; } }); this.cards();
    const c = this.cam, o = this.pos.clone().sub(this.look), t = w.t, z = calm.matches ? 0 : 1; o.applyAxisAngle(V3(0, 1, 0), this.yaw + Math.sin(t * .32) * .055 * z); o.y += this.pitch * o.length() + Math.sin(t * .47) * .06 * z; c.position.copy(this.look).add(o); c.position.y = Math.max(.35, c.position.y); c.lookAt(this.look); if(w.rock) w.rock(c, t);
    w.px.value = this.H * ratio / (2 * Math.tan(c.fov * Math.PI / 360)); if(w.drive) w.drive(t); R.render(w.scene, c);
    if(this.rows.length){ const put = []; for(const r of this.rows){ const v = r.v.clone().project(c); r.w = r.w || r.e.offsetWidth; let x = r.side ? this.W * (r.side < 0 ? .16 : .84) : (v.x * .5 + .5) * this.W, y = Math.min(this.H - 22, (-v.y * .5 + .5) * this.H); x = Math.max(r.w / 2 + 3, Math.min(this.W - r.w / 2 - 3, x));
      for(const q of put) if(Math.abs(q.x - x) < (q.w + r.w) / 2 + 3 && Math.abs(q.y - y) < 23) y = q.y + 23; put.push({x, y, w: r.w}); r.e.style.transform = `translate(-50%,0) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } }
  }
}

/* liste yürüyüşü */
export function walk(host, stops, ks, tpl, emojiOf, fail){
  const F = tpl.rooms.flatMap((r, ri) => r.items.map((it, i) => ({r, ri, i, it}))), st = new Stage(host); st.side = .11; let room = -1, seq = 0, at = Promise.resolve(); const marks = {};
  const head = document.createElement("div"), deed = document.createElement("p"); head.className = "rm-head"; deed.className = "rm-deed"; host.prepend(head); st.box.append(deed);
  async function enter(f){ if(f.ri === room) return true; room = f.ri; head.innerHTML = `${tpl.icon} <span></span><small>${f.ri + 1}/${tpl.rooms.length}</small>`; head.querySelector("span").textContent = f.r.name; deed.textContent = ""; const ok = await st.room(f.r); if(!ok) return false;
    stops.forEach((_, j) => { const q = F[ks[j]]; if(marks[j] !== undefined && q.ri === room) st.mark(q.i, marks[j]); }); return true; }
  async function move(i, done, fast){ const me = ++seq, f = F[ks[i]], fresh = f.ri !== room; if(!await enter(f) || me !== seq) return; if(fresh && !fast && !calm.matches){ await st.fly(st.over(), 1500); await wait(150); } if(me !== seq || st.dead) return;
    deed.textContent = f.it.d ? f.it.d + "." : ""; const p = st.go(f.i, fast ? 0 : fresh ? 1700 : 1500); if(!fast) await p; if(me === seq && !st.dead && done) done();
    const nx = tpl.rooms[room + 1]; if(nx && f.i >= f.r.items.length - 2) warm(nx); }
  const run = (...a) => { at = move(...a).catch(e => { if(!st.dead) fail(e); }); };
  return {moveTo: (i, d) => run(i, d), jump: i => run(i, null, true), async bubble(i, state, text){ const me = seq; await at; if(me === seq && !st.dead && st.lit) st.show(state, String(text || ""), emojiOf(String(text || ""))); },
    mark(i, ok){ marks[i] = ok; const f = F[ks[i]]; if(f.ri === room && st.lit) st.mark(f.i, ok); }, destroy(){ st.close(); }, stage: st};
}
/* bir sonraki odanın modellerini önden indir */
export const warm = r => modelsOf(r).forEach(n => loadModel(n).catch(() => {}));
export const names = t => [...new Set(t.rooms.flatMap(modelsOf))];
export {homeRoom, Stage};
