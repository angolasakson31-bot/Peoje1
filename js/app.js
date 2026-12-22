/* Hafıza Sarayı — tek sayfa uygulama (vanilla JS, veriler telefonda: localStorage) */
(function(){
"use strict";

/* ============ DEPOLAMA ============ */
const KEY = "hafizaSarayi_v1";
const defCfg = () => ({newPerDay:10, ret:0.9, mode:"show", audio:true, intro:true, mix:true, walkAnim:true});
const blank = () => ({palaces:[], lists:[], sessions:[], lessons:{}, plan:{start:null, done:{}}, days:[], quickDone:false, rem:{notify:false, time:"20:00", last:0},
  decks:[], cards:[], revlog:[], newDay:{}, cfg:defCfg(), major:{}});
let S = load();
function load(){
  const raw = localStorage.getItem(KEY);
  try{ return fix(JSON.parse(raw)); }
  catch(e){ try{ localStorage.setItem(KEY+"_bozuk", raw); }catch(_){} load.broken=true; return blank(); }   // bozuk kaydı silme, kenara koy
}
function fix(s){ const o=Object.assign(blank(), s||{}); o.cfg=Object.assign(defCfg(), o.cfg||{}); o.rem=Object.assign({notify:false,time:"20:00",last:0}, o.rem||{}); return o; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast("Kaydedilemedi (depolama dolu olabilir)"); } clearTimeout(save._r); save._r=setTimeout(syncReminders,300); }

/* ============ YARDIMCILAR ============ */
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
const app = $("#app");
const esc = s => String(s??"").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4);
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
const pick = (arr,n) => shuffle(arr).slice(0,n);
const todayKey = (d=new Date()) => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const DAY = 864e5;
const trLower = s => String(s).toLocaleLowerCase("tr-TR");
const norm = s => trLower(s).trim().replace(/\s+/g," ")
  .replace(/ı/g,"i").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ş/g,"s").replace(/ö/g,"o").replace(/ç/g,"c").replace(/[^a-z0-9 ]/g,"");
function lev(a,b){ if(a===b) return 0; const m=a.length,n=b.length; if(!m||!n) return m||n;
  let p=Array.from({length:n+1},(_,i)=>i); for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }
const same = (a,b) => { a=norm(a); b=norm(b); if(!a||!b) return false; return a===b || (b.length>=5 && lev(a,b)<=1); };
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove("show"),2200); }
function fmtDue(ts){
  const d = Math.round((ts - Date.now())/36e5);
  if(d<=0) return "şimdi";
  if(d<24) return d+" saat sonra";
  return Math.round(d/24)+" gün sonra";
}
function markActive(){ const k=todayKey(); if(!S.days.includes(k)){ S.days.push(k); save(); } renderStreak(); }
function streak(){
  const set=new Set(S.days); let n=0; let d=new Date();
  if(!set.has(todayKey(d))) d=new Date(Date.now()-DAY);
  while(set.has(todayKey(d))){ n++; d=new Date(d.getTime()-DAY); }
  return n;
}
function renderStreak(){ const n=streak(); $("#streak").textContent = n ? "🔥 "+n+" gün" : ""; }

/* zamanlayıcılar sayfa değişince temizlenir */
let TIMERS=[];
const later=(fn,ms)=>{ const t=setTimeout(fn,ms); TIMERS.push(t); return t; };
const every=(fn,ms)=>{ const t=setInterval(fn,ms); TIMERS.push(t); return t; };
const clearTimers=()=>{ TIMERS.forEach(t=>{clearTimeout(t);clearInterval(t);}); TIMERS=[]; };

/* tıklama yönetimi */
let ACT = {};
app.addEventListener("click", e=>{
  const b = e.target.closest("[data-act]"); if(!b || !app.contains(b)) return;
  const fn = ACT[b.dataset.act]; if(fn){ e.preventDefault(); fn(b,e); }
});
/* aynı adrese giden linke dokununca sayfayı yeniden çiz */
document.addEventListener("click", e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a || e.defaultPrevented) return;
  if(a.getAttribute("href")===(location.hash||"#/")){ e.preventDefault(); router(); }
});
function view(html, actions={}){ ACT=actions; app.innerHTML=html; window.scrollTo(0,0); }

/* kaydırma (swipe) */
function onSwipe(el, left, right){
  let x0=null,y0=null;
  el.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  el.addEventListener("touchend",e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.3){ dx<0?left():right(); } x0=null; },{passive:true});
}

/* ============ YÖNLENDİRME ============ */
const routes = [
  [/^#?\/?$/, home],
  [/^#\/dersler$/, lessons],
  [/^#\/ders\/(\d+)$/, m=>lesson(+m[1])],
  [/^#\/hizli$/, quick],
  [/^#\/saray$/, palaces],
  [/^#\/saray\/([\w-]+)$/, m=>palace(m[1])],
  [/^#\/liste\/yeni\/([\w-]+)$/, m=>listNew(m[1])],
  [/^#\/yuru\/(p|l)\/([\w-]+)(?:\/(test))?$/, m=>walk(m[1],m[2],!!m[3])],
  [/^#\/antrenman$/, train],
  [/^#\/antrenman\/kelime$/, ()=>drill("kelime")],
  [/^#\/antrenman\/sayi$/, ()=>drill("sayi")],
  [/^#\/antrenman\/isim$/, nameDrill],
  [/^#\/antrenman\/major$/, major],
  [/^#\/bilim$/, science],
  [/^#\/plan$/, plan],
];
function router(){
  clearTimers(); window.__keys=null; if("speechSynthesis" in window) try{ speechSynthesis.cancel(); }catch(e){}
  const h = location.hash || "#/";
  app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");   // yalnızca sayfa değişince yumuşak geçiş
  for(const [re,fn] of routes){ const m=h.match(re); if(m){ fn(m); setTab(h); return; } }
  home(); setTab("#/");
}
function setTab(h){
  const tab = /ders|hizli|bilim/.test(h)?"dersler": /saray|liste|yuru|ogren/.test(h)?"saray": /antrenman|plan|bos-sayfa/.test(h)?"antrenman": /kart|deste|calis|ingilizce/.test(h)?"kartlar": h==="#/"||h===""||h==="#"||/rapor/.test(h)?"bugun":"";
  $$(".bottomnav a").forEach(a=>a.classList.toggle("active", a.dataset.tab===tab));
}
window.addEventListener("hashchange", router);

/* ============ ORTAK HESAPLAR ============ */
const INTERVALS = [8*36e5, 1*DAY, 3*DAY, 7*DAY, 14*DAY, 30*DAY, 60*DAY];
/* başka sekmede/uygulamada yapılan değişikliği al; yoksa eski kopya yenisinin üstüne yazar */
window.addEventListener("storage", e=>{ if(e.key!==KEY || !e.newValue) return; try{ S=fix(JSON.parse(e.newValue)); }catch(_){ return; }
  renderStreak(); if(/^(#\/?|#\/(saray(\/.*)?|kartlar|deste\/[\w-]+|rapor|antrenman|dersler))?$/.test(location.hash)) router(); });
const dueLists = () => S.lists.filter(l => l.due <= Date.now());
const lessonsDone = () => DATA.lessons.filter(l=>S.lessons[l.id]).length;
const getPalace = id => S.palaces.find(p=>p.id===id);

/* ============ ANA SAYFA (BUGÜN) ============ */
function home(){
  const done = lessonsDone(), total = DATA.lessons.length;
  const due = dueLists(), ct = H.cardsToday();
  const nextLesson = COURSES.map(c=>c.ids.map(id=>DATA.lessons.find(l=>l.id===id))).flat().find(l=>l && !S.lessons[l.id]);
  const pd = planDayInfo();
  const fresh = !S.quickDone && !ct.decks && !done;
  const work = ct.due + ct.nw;
  const hr = new Date().getHours(), greet = hr<6?"İyi geceler":hr<12?"Günaydın":hr<18?"İyi günler":"İyi akşamlar";
  view(`
  ${fresh?`<section class="card hero">
    <div class="kicker">Bilimsel · Kolay · Telefonunda</div>
    <h1>Unutmadan öğren.</h1>
    <p>Bu site, öğrenme araştırmalarının en güçlü bulduğu yöntemleri tek yerde toplar: <b>kendini test etmek</b>, <b>aralıklı tekrar</b> ve <b>hafıza sarayı</b>. Ne öğrenmek istediğini seç, gerisini zamanlayıcı halleder.</p>
    <a class="btn primary block" href="#/hizli">🏛️ 5 dakikada ilk hafıza sarayını kur</a>
    <a class="btn block" style="margin-top:10px" href="#/ingilizce/test">🇬🇧 İngilizce: seviyeni ölç, kelime öğren</a>
    <a class="btn ghost block" style="margin-top:10px" href="#/ders/10">📖 Önce nasıl öğrendiğimizi anlat (6 dk)</a>
  </section>`:H.coach.planHTML()
    || `<section class="card hero"><div class="kicker">${greet}</div><h1>Bugünlük tamam 🎉</h1>
      <div class="row"><a class="btn" style="flex:1" href="#/kartlar">+ Kart ekle</a><a class="btn" style="flex:1" href="#/antrenman">🎯 Antrenman</a></div></section>`}

  ${nextLesson && !fresh?`<a class="card tap" href="#/ders/${nextLesson.id}"><div class="kicker">Sıradaki ders · ${nextLesson.mins} dk</div><h3 style="margin:0">${esc(nextLesson.title)}</h3></a>`:""}

  ${fresh?`<div class="grid2">
    <a class="card tap" href="#/kartlar"><h3>🗂️ Kartlar</h3><small>${ct.total} kart · ${ct.decks} deste</small></a>
    <a class="card tap" href="#/saray"><h3>🏛️ Sarayım</h3><small>${S.palaces.length} saray · ${S.lists.length} liste</small></a>
    <a class="card tap" href="#/dersler"><h3>📖 Dersler</h3><small>${done}/${total} tamamlandı</small></a>
    <a class="card tap" href="#/antrenman"><h3>🎯 Antrenman</h3><small>Kelime, sayı, isim, Major</small></a>
  </div>`:""}
  <a class="card tap" href="#/ingilizce" style="margin-top:12px"><h3>🇬🇧 İngilizce</h3><small>Seviye testi · A1–B2 desteler · dinle-yaz · cümlede boşluk · eşleştir</small></a>

  ${fresh?`<div class="card" style="margin-top:14px">
    <h3>Bu site neden işe yarıyor?</h3>
    <ul style="padding-left:1.2em;margin:0">
      <li><b>Hatırlamaya zorlar:</b> Okumak yerine test — en güçlü öğrenme tekniği.</li>
      <li><b>Tam zamanında sorar:</b> FSRS algoritması, unutmak üzereyken tekrar getirir.</li>
      <li><b>Görüntüye çevirir:</b> Hafıza sarayı ve anahtar kelime yöntemi, beynin mekân ve görüntü hafızasını kullanır.</li>
    </ul>
    <p style="margin:.6em 0 0"><a href="#/bilim">🔬 Araştırmalar ve kaynaklar →</a></p>
  </div>`:""}`, H.coach.planActs());
}

/* ============ DERSLER ============ */
const COURSES = [
  {id:"bilim", title:"Nasıl öğrenilir?", sub:"Öğrenme biliminin temelleri: test, aralık, karıştırma, uyku", ids:[10,11,12,13]},
  {id:"saray", title:"Hafıza sarayı kursu", sub:"Loci yöntemini sıfırdan ustalığa", ids:[1,2,3,4,5,6,7,8,9]},
  {id:"teknik", title:"İleri hafıza teknikleri", sub:"Yabancı kelime, Major sistem, PAO, metin ve tarih", ids:[14,15,16,17]}
];
const courseOf = id => COURSES.find(c=>c.ids.includes(id));
function lessons(){
  view(`<h1>Dersler</h1><p class="muted">Her ders 4–8 dakika; sonundaki mini testi geçince tamamlanır. Mini testler de bir hatırlama pratiğidir.</p>
  <a class="card tap" href="#/hizli" style="border-color:var(--gold)"><div class="kicker" style="color:var(--gold)">Uygulamalı · 5 dk</div><h3 style="margin-bottom:0">⚡ Hızlı başlangıç: ilk sarayın</h3></a>
  ${COURSES.map(c=>{ const ls=c.ids.map(id=>DATA.lessons.find(l=>l.id===id)).filter(Boolean); const dn=ls.filter(l=>S.lessons[l.id]).length;
    return `<h2 style="margin:22px 0 2px">${esc(c.title)}</h2><div class="spread"><small class="muted">${esc(c.sub)}</small><small class="muted">${dn}/${ls.length}</small></div>
    <div class="progress" style="margin:8px 0 12px"><i style="width:${dn/ls.length*100}%"></i></div>
    <div class="lesson-list">${ls.map((l,i)=>`
    <a class="card tap" href="#/ders/${l.id}"><div class="num ${S.lessons[l.id]?"done":""}">${S.lessons[l.id]?"✓":i+1}</div>
    <div><h3 style="margin:0">${esc(l.title)}</h3><small>${l.mins} dk</small></div></a>`).join("")}</div>`; }).join("")}
  <a class="card tap" href="#/bilim"><h3 style="margin:0">🔬 Bilim: araştırmalar ve kaynaklar</h3><small>Her önerinin arkasındaki çalışmalar</small></a>
  <a class="card tap" href="#/plan"><h3 style="margin:0">📅 6 haftalık antrenman planı</h3><small>Dresler ve ark. (2017) çalışmasındaki süreye göre</small></a>`);
}

function lesson(id){
  const L = DATA.lessons.find(l=>l.id===id); if(!L) return lessons();
  const C = courseOf(id), ci = C.ids.indexOf(id), prevId = C.ids[ci-1], nextId = C.ids[ci+1];
  const answers = {};
  view(`<article class="lesson">
    <a href="#/dersler" class="muted">← Dersler</a>
    <div class="kicker" style="margin-top:10px">${esc(C.title)} · ${ci+1}/${C.ids.length} · ${L.mins} dk</div>
    <h2>${esc(L.title)}</h2>
    ${L.body}
    <div class="divider"></div>
    <section class="quiz"><h3>Mini test</h3>
      ${L.quiz.map((q,qi)=>`<div class="card"><p><b>${qi+1}. ${esc(q.q)}</b></p>
        ${q.o.map((o,oi)=>`<button class="btn opt" data-act="ans" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}
        <p class="muted fb" id="fb${qi}"></p></div>`).join("")}
    </section>
    <div id="done-box"></div>
    <div class="spread" style="margin-top:16px">
      ${prevId?`<a class="btn ghost" href="#/ders/${prevId}">← Önceki</a>`:"<span></span>"}
      ${nextId?`<a class="btn" href="#/ders/${nextId}">Sonraki →</a>`:`<a class="btn" href="#/dersler">Derslere dön →</a>`}
    </div>
  </article>`, {
    ans(b){
      const qi=+b.dataset.q, oi=+b.dataset.o, q=L.quiz[qi];
      if(answers[qi]===true) return;
      const ok = oi===q.a;
      $$(`[data-q="${qi}"]`).forEach(x=>x.classList.remove("wrong"));
      b.classList.add(ok?"right":"wrong");
      $("#fb"+qi).textContent = ok ? "Doğru! 👏" : "Tekrar dene — metne bir göz at.";
      if(ok) answers[qi]=true;
      if(L.quiz.every((_,i)=>answers[i])){
        const first = !S.lessons[id];
        S.lessons[id]=Date.now(); save(); markActive();
        $("#done-box").innerHTML = `<div class="card" style="border-color:var(--green)"><h3>✅ Ders tamamlandı</h3>
          <p class="muted">${nextId?"Bir sonraki derse geçebilirsin.":"Bu kursu bitirdin! Şimdi asıl iş: düzenli pratik."}</p></div>`;
        if(first) toast("Ders tamamlandı!");
      }
    }
  });
  if(id===6){ const t=$("#shape-table"); if(t) t.innerHTML = shapeGrid(); }
}
const shapeGrid = () => `<div class="shape-grid">${DATA.shapes.map(s=>`<div><b>${s.d}</b><span>${s.e}</span><br>${esc(s.w)}</div>`).join("")}</div>`;

/* ============ HIZLI BAŞLANGIÇ ============ */
function quick(){
  const Q = {step:0, spots:[], words:pick(DATA.words.filter(w=>w.length<=9),5), i:0, answers:[]};
  const steps = [qIntro, qSpots, qWalk, qPlace, qDistract, qRecall, qResult];
  const go = n => { clearTimers(); Q.step=n; steps[n](); };

  function shell(inner, actions){ view(`<div class="spread"><a href="#/dersler" class="muted">← Çık</a><small class="muted">Adım ${Q.step+1}/7</small></div>
    <div class="progress" style="margin:10px 0 18px"><i style="width:${(Q.step+1)/7*100}%"></i></div>${inner}`, actions); }

  function qIntro(){ shell(`<h1>İlk sarayın</h1>
    <p>5 dakika içinde: evinde 5 durak seçeceksin, 5 rastgele kelimeyi bu duraklara yerleştireceksin ve sonra <b>sırasıyla</b> hatırlayacaksın.</p>
    <div class="card"><b>Neden 5?</b><p class="muted" style="margin-bottom:0">Başlangıçta amaç hissi yakalamak. Çoğu kişi ilk denemede 5/5 yapar — bu, yöntemin sana da işlediğini gösterir.</p></div>
    <button class="btn primary block" data-act="next">Başla</button>`, {next:()=>go(1)}); }

  function qSpots(){
    shell(`<h2>1. Evinde 5 durak seç</h2>
      <p class="muted">Evine kapıdan girdiğini düşün. Karşılaştığın sırayla <b>5 farklı</b> noktaya dokun. (Sıra = dokunma sırası.)</p>
      <div class="chips" id="spots">${DATA.homeSpots.map(s=>`<button class="chip" data-act="spot" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>
      <label for="own">Ya da kendin yaz</label>
      <div class="row"><input id="own" type="text" placeholder="Örn. Akvaryum" style="flex:1"><button class="btn" data-act="own">Ekle</button></div>
      <div class="card" style="margin-top:14px"><b>Seçilen sıra:</b> <span id="sel" class="muted">—</span></div>
      <div class="row"><button class="btn ghost" data-act="reset">Sıfırla</button><button class="btn primary" style="flex:1" data-act="next" id="nx" disabled>Devam</button></div>`,
    { spot(b){ const s=b.dataset.s; if(Q.spots.includes(s)||Q.spots.length>=5) return; Q.spots.push(s); b.classList.add("on"); upd(); },
      own(){ const v=$("#own").value.trim(); if(!v||Q.spots.length>=5||Q.spots.includes(v)) return; Q.spots.push(v); $("#own").value=""; upd(); },
      reset(){ Q.spots=[]; $$("#spots .chip").forEach(c=>c.classList.remove("on")); upd(); },
      next(){ go(2); } });
    function upd(){ $("#sel").textContent = Q.spots.length? Q.spots.map((s,i)=>(i+1)+". "+s).join("  →  ") : "—"; $("#nx").disabled = Q.spots.length<5; }
    upd();
  }

  function qWalk(){ shell(`<h2>2. Sarayında bir tur at</h2>
    <p>Gözlerini kapat ve bu 5 durağı <b>sırayla</b> zihninde dolaş. Her durakta bir saniye dur, ayrıntılara bak (renk, ışık, doku).</p>
    ${Q.spots.map((s,i)=>`<div class="locus"><span class="n">${i+1}</span><span class="t">${esc(s)}</span></div>`).join("")}
    <p class="muted">Bir kez de geriye doğru yürü: 5 → 1. Bu, yolu sağlamlaştırır.</p>
    <button class="btn primary block" data-act="next">Turu yaptım</button>`, {next:()=>go(3)}); }

  function qPlace(){
    const i=Q.i, w=Q.words[i], s=Q.spots[i];
    shell(`<div class="stage">
      <div class="counter">${i+1} / 5</div>
      <div class="where">📍 ${esc(s)}</div>
      <div class="big">${esc(w)}</div>
      <p class="hint">Gözünü kapat. <b>${esc(w)}</b>, <b>${esc(s)}</b> durağında dev boyutta ve <b>bir şey yapıyor</b>: çarpıyor, eziyor, ses çıkarıyor, kokuyor… Sahneyi 5 saniye izle.</p>
      <div class="timer-ring" id="tm">5</div>
    </div>
    <button class="btn primary block" data-act="next" id="nx" disabled>Canlandırdım →</button>`,
    { next(){ if(Q.i<4){ Q.i++; qPlace(); } else go(4); } });
    let t=5; every(()=>{ t--; const el=$("#tm"); if(!el) return; if(t>0) el.textContent=t; else { el.textContent="✓"; $("#nx").disabled=false; } },1000);
  }

  function qDistract(){
    let t=30, n=100;
    shell(`<h2>3. Kısa bir ara</h2>
      <p>Bilgi kısa süreli bellekten çıksın diye 30 saniye başka bir şey yapalım. Gerçek hatırlamayı ancak böyle ölçeriz.</p>
      <div class="stage" style="min-height:30dvh"><div class="muted">100'den 7'şer geri say:</div><div class="big" id="dn">100</div>
      <button class="btn" data-act="minus">−7</button><p class="timer-ring" id="tm">30</p></div>
      <button class="btn ghost block" data-act="skip">Atla</button>`,
    { minus(){ n-=7; $("#dn").textContent=n; }, skip(){ go(5); } });
    every(()=>{ t--; const el=$("#tm"); if(el) el.textContent=t; if(t<=0) go(5); },1000);
  }

  function qRecall(){
    shell(`<h2>4. Şimdi yürü ve hatırla</h2>
      <p class="muted">Kelimeleri "bulmaya" çalışma. Kapıdan gir, her durağa bak — orada ne oluyordu?</p>
      ${Q.spots.map((s,i)=>`<div class="recall-row"><span class="lbl">${esc(s)}</span><input type="text" id="r${i}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next"></div>`).join("")}
      <button class="btn primary block" data-act="check" style="margin-top:12px">Kontrol et</button>`,
    { check(){ Q.answers=Q.spots.map((_,i)=>$("#r"+i).value); go(6); } });
    enterToNext();
    $("#r0").focus();
  }

  function qResult(){
    const res=Q.words.map((w,i)=>same(Q.answers[i],w));
    const k=res.filter(Boolean).length;
    S.quickDone=true; S.sessions.push({type:"kelime",mode:"saray",n:5,ord:k,any:k,date:Date.now(),quick:true}); save(); markActive();
    shell(`<div class="stage" style="min-height:auto"><div class="score">${k}/5</div>
      <p>${k===5?"Mükemmel! Yöntemin gücünü hissettin.":k>=3?"Çok iyi bir başlangıç. Zayıf kalan görüntüleri daha abartılı yapmayı dene.":"Sorun yok — ilk denemede görüntüler genelde fazla sönük olur. Ders 3'e göz at."}</p></div>
      ${Q.words.map((w,i)=>`<div class="res-item ${res[i]?"ok":"no"}"><span>${esc(Q.spots[i])}</span><span><b>${esc(w)}</b>${res[i]?"":` <small class="muted">(${esc(Q.answers[i]||"boş")})</small>`}</span></div>`).join("")}
      <div class="card" style="margin-top:14px"><h3>Bu sarayı sakla</h3><p class="muted">Bu 5 durağı kaydet, sonra 10'a tamamla. Antrenmanlarda kullanacaksın.</p>
      <button class="btn primary block" data-act="savep">Sarayımı kaydet</button></div>
      <a class="btn block" href="#/ders/1">Derslere başla</a>`,
    { savep(){ const p={id:uid(),name:"Evim",loci:Q.spots.map(n=>({id:uid(),name:n}))}; S.palaces.push(p); save(); toast("Saray kaydedildi"); location.hash="#/saray/"+p.id; } });
  }
  go(0);
}
function enterToNext(){
  const ins=$$("main input[type=text]");
  ins.forEach((el,i)=>el.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); if(ins[i+1]) ins[i+1].focus(); else el.blur(); } }));
}

/* ============ SARAYLAR ============ */
function palaces(){
  view(`<div class="spread"><h1>Sarayım</h1><button class="btn small primary" data-act="add">+ Yeni saray</button></div>
    ${S.palaces.length?S.palaces.map(p=>{ const ls=S.lists.filter(l=>l.palaceId===p.id); const d=ls.filter(l=>l.due<=Date.now()).length;
      return `<a class="card tap" href="#/saray/${p.id}"><div class="spread"><h3 style="margin:0">🏛️ ${esc(p.name)}</h3>${d?`<span class="tag" style="color:var(--gold)">${d} tekrar</span>`:""}</div>
      <small>${p.loci.length} durak · ${ls.length} liste${p.tpl&&!p.learned?" · henüz öğrenilmedi":""}</small></a>`;}).join("")
    : `<div class="card empty"><p>Henüz sarayın yok.</p><a class="btn" href="#/hizli">5 dakikada ilk sarayını kur</a><p><button class="btn ghost small" data-act="add">ya da boş saray oluştur</button></p></div>`}
    <a class="card tap" href="#/saray/hazir" style="border-color:var(--gold)"><h3>🏰 Hazır saraylar</h3><small>Kraliyet Sarayı, Korsan Adası, Uzay Üssü, İstanbul Turu, Bedenim · çizimli, öğrenme oyunlu</small></a>
    <div class="divider"></div>
    <h3>Yedekle (tüm veriler)</h3>
    <p class="muted">Saraylar, kartlar, fotoğraflar ve ilerlemen sadece bu telefonun tarayıcısında duruyor. Telefon değiştireceksen ya da tarayıcı verilerini sileceksen önce yedek al.</p>
    <div class="row"><button class="btn" data-act="exp">⬇ Yedeği indir</button><label class="btn" style="margin:0">⬆ Yedeği yükle<input type="file" id="imp" accept="application/json" hidden></label></div>
    <p class="muted" style="font-size:.88rem">Son indirilen yedek: <b>${S.lastBackup?new Date(S.lastBackup).toLocaleDateString("tr-TR"):"hiç"}</b></p><div id="snaps"></div>
    ${reminderCard()}`,
  { ...reminderActions(),
    add(){ const name=prompt("Sarayın adı (örn. Evim, İş yolu, Kahvehane):","Evim"); if(!name) return;
      const p={id:uid(),name:name.trim().slice(0,40),loci:[]}; S.palaces.push(p); save(); location.hash="#/saray/"+p.id; },
    exp(){ exportBackup().then(palaces); },
    async snap(b){ const k=b.dataset.k; if(!confirm(k+" sabahındaki hâline dönülsün mü? O günden sonraki ilerleme silinir.")) return;
      try{ const d=JSON.parse(await SAFE.get(k)); await SAFE.put(todayKey()+" (geri dönüş öncesi)", JSON.stringify(S)); S=fix(d); save(); toast("Geri yüklendi"); router(); }catch(e){ toast("Kopya okunamadı"); } } });
  SAFE.keys().then(ks=>{ const el=$("#snaps"); if(el && ks.length) el.innerHTML=`<details><summary>Otomatik günlük kopyalar (${ks.length})</summary><p class="muted" style="font-size:.88rem">Yanlışlıkla bir şey silersen buradan dön. Kopyalar bu telefonda durur, fotoğrafları içermez; asıl güvence indirdiğin yedektir.</p><div class="chips">${ks.map(k=>`<button class="chip" data-act="snap" data-k="${esc(k)}">↩ ${esc(k)}</button>`).join("")}</div></details>`; }).catch(()=>{});
  $("#imp").addEventListener("change", e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
    r.onload=async()=>{ try{ const d=JSON.parse(r.result); if(!Array.isArray(d.palaces)) throw 0; if(!confirm("Mevcut verilerin yedektekilerle değiştirilsin mi?")) return;
      const images=d.images||{}; delete d.images; await SAFE.put(todayKey()+" (yükleme öncesi)", JSON.stringify(S)).catch(()=>{}); S=fix(d); H.coach.migrate(); save();
      try{ await IMG.clear(); for(const [k,v] of Object.entries(images)) await IMG.put(k, await IMG.fromDataURL(v)); }catch(e){}
      toast("Yedek yüklendi"); router(); }catch(err){ toast("Geçersiz yedek dosyası"); } }; r.readAsText(f); });
}

async function exportBackup(){
  toast("Yedek hazırlanıyor…"); const images={};
  try{ for(const k of await IMG.keys()){ const b=await IMG.get(k); if(b) images[k]=await IMG.toDataURL(b); } }catch(e){}
  S.lastBackup=Date.now(); save();
  const blob=new Blob([JSON.stringify(Object.assign({}, S, {images}))],{type:"application/json"}), a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download="hafiza-sarayi-yedek-"+todayKey()+".json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}

function palace(id){
  const p=getPalace(id); if(!p){ location.hash="#/saray"; return; }
  const ls=S.lists.filter(l=>l.palaceId===id).sort((a,b)=>a.due-b.due);
  const used=new Set(p.loci.map(l=>l.name));
  view(`<a href="#/saray" class="muted">← Saraylar</a>
    <div class="spread" style="margin-top:8px"><h1 style="margin:0;overflow-wrap:anywhere">${esc(p.name)}</h1><button class="btn small ghost" data-act="rename">✏️</button></div>
    <p class="muted">${p.loci.length} durak${p.loci.length<10?" · İlk hedef: 10 durak":""}</p>
    ${H.roomsHTML(p)}
    <div class="row" style="margin-bottom:10px">
      <a class="btn ${p.loci.length?"":"disabled"}" href="#/yuru/p/${p.id}" style="flex:1">🚶 Sarayı yürü</a>
      <a class="btn primary ${p.loci.length<3?"disabled":""}" href="#/liste/yeni/${p.id}" style="flex:1">+ Liste ezberle</a>
    </div>

    ${ls.length?`<h3>Listeler</h3>${ls.map(l=>`<div class="card" style="padding:14px">
      <div class="spread"><b style="overflow-wrap:anywhere">${esc(l.title)}</b><small class="${l.due<=Date.now()?"":"muted"}" style="${l.due<=Date.now()?"color:var(--gold)":""}">Tekrar: ${fmtDue(l.due)}</small></div>
      <small class="muted">${l.items.length} öğe · ${l.reviews.length} tekrar yapıldı</small>
      <div class="row" style="margin-top:10px"><a class="btn small primary" href="#/yuru/l/${l.id}/test">🧠 Test et</a><a class="btn small" href="#/yuru/l/${l.id}">👀 Gözden geçir</a><button class="btn small ghost" style="margin-left:auto;width:40px;padding:0" data-act="dell" data-id="${l.id}" aria-label="Listeyi sil" title="Listeyi sil">🗑️</button></div>
    </div>`).join("")}`:""}

    <h3 style="margin-top:18px">Duraklar <small class="muted">(yürüyüş sırası)</small></h3>
    <div id="loci">${p.loci.map((l,i)=>`<div class="locus"><span class="n">${i+1}</span><span class="t">${esc(l.name)}</span>
      <span class="acts"><button class="btn icon-btn" data-act="up" data-i="${i}" aria-label="Yukarı" ${i?"":"disabled"}>↑</button><button class="btn icon-btn" data-act="down" data-i="${i}" aria-label="Aşağı" ${i<p.loci.length-1?"":"disabled"}>↓</button><button class="btn icon-btn" data-act="del" data-i="${i}" aria-label="Sil">✕</button></span></div>`).join("")||`<p class="muted">Henüz durak yok.</p>`}</div>
    <div class="row" style="margin-top:10px"><input id="nl" type="text" placeholder="Yeni durak (örn. Buzdolabı)" style="flex:1" enterkeyhint="done"><button class="btn primary" data-act="addl">Ekle</button></div>
    <details><summary>Öneriler (ev)</summary><div class="chips" style="margin-top:8px">${DATA.homeSpots.filter(s=>!used.has(s)).map(s=>`<button class="chip" data-act="sug" data-s="${esc(s)}">+ ${esc(s)}</button>`).join("")}</div></details>
    <div class="card" style="margin-top:14px"><b>İpucu:</b> <span class="muted">Durakları gerçekten dolaşırken karşılaştığın sırayla ekle. Benzer iki durak (iki sandalye) yerine farklı nesneler seç.</span></div>
    <button class="btn danger block" data-act="delp" style="margin-top:20px">Sarayı sil</button>`,
  { rename(){ const n=prompt("Yeni ad:",p.name); if(n){ p.name=n.trim().slice(0,40); save(); palace(id);} },
    addl(){ const v=$("#nl").value.trim(); if(!v) return; p.loci.push({id:uid(),name:v.slice(0,60)}); save(); palace(id); setTimeout(()=>$("#nl").focus(),0); },
    sug(b){ p.loci.push({id:uid(),name:b.dataset.s}); save(); palace(id); },
    up(b){ const i=+b.dataset.i; [p.loci[i-1],p.loci[i]]=[p.loci[i],p.loci[i-1]]; save(); palace(id); },
    down(b){ const i=+b.dataset.i; [p.loci[i+1],p.loci[i]]=[p.loci[i],p.loci[i+1]]; save(); palace(id); },
    del(b){ const i=+b.dataset.i; if(confirm(`"${p.loci[i].name}" durağı silinsin mi?`)){ p.loci.splice(i,1); save(); palace(id);} },
    dell(b){ if(confirm("Liste silinsin mi?")){ S.lists=S.lists.filter(l=>l.id!==b.dataset.id); save(); palace(id);} },
    delp(){ if(confirm("Saray ve tüm listeleri silinsin mi? Bu geri alınamaz.")){ S.palaces=S.palaces.filter(x=>x.id!==id); S.lists=S.lists.filter(l=>l.palaceId!==id); save(); location.hash="#/saray"; } } });
  $("#nl").addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); ACT.addl(); } });
}

/* ============ LİSTE OLUŞTUR ============ */
function listNew(pid){
  const p=getPalace(pid); if(!p){ location.hash="#/saray"; return; }
  view(`<a href="#/saray/${pid}" class="muted">← ${esc(p.name)}</a>
    <h1>Liste ezberle</h1>
    <p class="muted">Her durağa bir öğe yaz. Altındaki kutuya istersen o öğeyi durakta nasıl canlandırdığını yaz (örn. <i>buzdolabından süt şelalesi akıyor</i>) — yazmak, görüntüyü netleştirir. Boş bıraktığın duraklar atlanır.</p>
    <label for="tt">Liste adı</label><input id="tt" type="text" placeholder="Örn. Pazar alışverişi" value="Liste ${todayKey()}">
    <div class="row" style="margin:12px 0"><button class="btn small" data-act="rnd">🎲 Rastgele kelimelerle doldur</button><button class="btn small" data-act="bulk">📋 Toplu yapıştır</button></div>
    <div id="rows">${p.loci.map((l,i)=>`<div class="card" style="padding:12px;margin-bottom:10px">
      <div class="kicker">${i+1}. ${esc(l.name)}</div>
      <input type="text" class="it" data-i="${i}" placeholder="Öğe" style="margin-top:6px" autocomplete="off">
      <textarea class="im" data-i="${i}" rows="2" placeholder="Görüntün (isteğe bağlı) — örn. buzdolabından süt şelalesi akıyor" style="margin-top:6px;font-size:.92rem;min-height:0"></textarea>
    </div>`).join("")}</div>
    <button class="btn primary block" data-act="save">Kaydet ve yürü →</button>`,
  { rnd(){ const w=pick(DATA.words,p.loci.length); $$(".it").forEach((el,i)=>el.value=w[i]); },
    bulk(){ const t=prompt("Her satıra bir öğe olacak şekilde yapıştır (ya da virgülle ayır):"); if(!t) return;
      const arr=t.split(/\n|,/).map(s=>s.trim()).filter(Boolean); $$(".it").forEach((el,i)=>{ if(arr[i]!==undefined) el.value=arr[i]; });
      if(arr.length>p.loci.length) toast(`Sarayında ${p.loci.length} durak var; ${arr.length-p.loci.length} öğe sığmadı.`); },
    save(){
      const items=[]; $$(".it").forEach((el,i)=>{ const v=el.value.trim(); if(v) items.push({locusId:p.loci[i].id, locus:p.loci[i].name, text:v.slice(0,80), img:($(`.im[data-i="${i}"]`).value||"").trim().slice(0,200)}); });
      if(items.length<2){ toast("En az 2 öğe gir"); return; }
      const l={id:uid(),palaceId:pid,title:($("#tt").value.trim()||"Liste").slice(0,50),items,created:Date.now(),stage:0,due:Date.now()+INTERVALS[0],reviews:[]};
      S.lists.push(l); save(); markActive(); location.hash="#/yuru/l/"+l.id;
    } });
}

/* ============ YÜRÜYÜŞ / TEST ============ */
function walk(kind,id,test){
  let stops, title, back, list=null;
  if(kind==="p"){ const p=getPalace(id); if(!p) return palaces(); stops=p.loci.map(l=>({locus:l.name})); title=p.name; back="#/saray/"+id; test=false; }
  else { list=S.lists.find(l=>l.id===id); if(!list) return palaces(); stops=list.items; title=list.title; back="#/saray/"+list.palaceId; }
  if(!stops.length){ location.hash=back; return; }
  let i=0, shown=!test, marks=new Array(stops.length).fill(null);
  const anim = S.cfg.walkAnim!==false && window.WalkAnim;
  const head = () => `<div class="spread"><a href="${back}" class="muted">← Çık</a><small class="muted" style="overflow-wrap:anywhere">${esc(title)}</small>
      <button class="btn small ghost" data-act="tog" title="Görünümü değiştir">${anim?"📄 Sade":"🎬 Animasyon"}</button></div>`;
  const tog = () => { S.cfg.walkAnim = !anim; save(); walk(kind,id,test); };

  function draw(){
    const s=stops[i];
    view(`${head()}
      <div class="progress" style="margin:10px 0"><i style="width:${(i+1)/stops.length*100}%"></i></div>
      <div class="stage" id="stg">
        <div class="counter">${i+1} / ${stops.length}${test?" · Test modu":""}</div>
        <div class="where">📍 ${esc(s.locus)}</div>
        ${kind==="p" ? `<p class="hint" style="margin-top:16px">Bu durağı zihninde net gör: rengi, ışığı, yanında ne var? Sonra bir sonrakine yürü.</p>`
          : shown ? `<div class="big">${esc(s.text)}</div>${s.img?`<p class="hint">🎬 ${esc(s.img)}</p>`:`<p class="hint">Sahneyi canlandır: ${esc(s.text)} bu durakta ne yapıyor?</p>`}`
          : `<div class="reveal" data-act="show" style="margin-top:16px">Burada ne vardı?<br><b>Önce hatırlamaya çalış</b>, sonra görmek için dokun</div>`}
      </div>
      ${test && shown ? `<div class="row"><button class="btn danger" style="flex:1" data-act="mark" data-v="0">✗ Hatırlamadım</button><button class="btn primary" style="flex:1" data-act="mark" data-v="1">✓ Hatırladım</button></div>`
        : test ? "" : `<div class="row"><button class="btn" style="flex:1" data-act="prev" ${i?"":"disabled"}>← Önceki</button><button class="btn primary" style="flex:1" data-act="next">${i<stops.length-1?"Sonraki →":"Bitir"}</button></div>
          <p class="muted" style="text-align:center;font-size:.85rem">İpucu: sağa-sola kaydırabilirsin</p>`}`,
    { tog, show(){ shown=true; draw(); },
      mark(b){ marks[i]=b.dataset.v==="1"; if(i<stops.length-1){ i++; shown=false; draw(); } else finish(); },
      prev(){ if(i>0){ i--; draw(); } },
      next(){ if(i<stops.length-1){ i++; draw(); } else finish(); } });
    if(!test) onSwipe($("#stg"), ()=>ACT.next(), ()=>ACT.prev());
  }

  /* --- animasyonlu yürüyüş --- */
  function animated(){
    let busy=true, auto=false, arrived=false;
    view(`${head()}
      <div class="progress" style="margin:10px 0"><i id="wprog" style="width:0%"></i></div>
      <div class="scene" id="scene"></div>
      <div id="wpanel" class="wpanel"></div>`, {});
    const sc = ROOMS.scene($("#scene"), stops, getPalace(kind==="p"?id:list.palaceId), kind==="p"?getPalace(id).loci.map(l=>l.id):stops.map(s=>s.locusId));
    const panel = () => {
      const s=stops[i], last=i===stops.length-1; $("#wprog").style.width=((i+(arrived?1:0))/stops.length*100)+"%";
      let h = `<div class="counter muted">${i+1} / ${stops.length}${test?" · Test modu":""}</div><div class="where">📍 ${esc(s.locus)}</div>`;
      if(!arrived) h += `<p class="hint muted">Yürüyorsun…</p>`;
      else if(kind==="p") h += `<p class="hint">Bu durağı zihninde net gör: rengi, ışığı, yanında ne var?</p>`;
      else if(shown) h += `<div class="big wbig">${esc(s.text)}</div>${s.img?`<p class="hint">🎬 ${esc(s.img)}</p>`:`<p class="hint">Sahneyi canlandır: ${esc(s.text)} bu durakta ne yapıyor? Abart, hareket ettir, ses ver.</p>`}`;
      else h += `<div class="reveal" data-act="show">Burada ne vardı? <b>Önce hatırla</b>, sonra dokun</div>`;
      if(arrived){
        if(test && shown) h += `<div class="row"><button class="btn danger" style="flex:1" data-act="mark" data-v="0">✗ Hatırlamadım</button><button class="btn primary" style="flex:1" data-act="mark" data-v="1">✓ Hatırladım</button></div>`;
        else if(!test) h += `<div class="row"><button class="btn" data-act="prev" ${i?"":"disabled"} aria-label="Önceki">←</button>
          <button class="btn ${auto?"primary":""}" data-act="auto">${auto?"⏸ Durdur":"▶ Otomatik"}</button>
          <button class="btn primary" style="flex:1" data-act="next">${last?"Bitir ✓":"Yürü →"}</button></div>`;
      }
      $("#wpanel").innerHTML = h;
    };
    const arrive = () => { busy=false; arrived=true; sc.bubble(i, kind==="p"?"none":shown?"shown":"hidden", stops[i].text); panel();
      if(auto && !test) later(()=>{ if(auto && arrived && $("#scene")) go(i+1); }, kind==="p"?2600:4200); };
    const go = j => { if(busy) return; if(j>=stops.length){ auto=false; return finish(); }
      busy=true; arrived=false; i=j; shown=!test; panel(); sc.moveTo(j, arrive); };
    ACT = { tog,
      show(){ shown=true; sc.bubble(i,"shown",stops[i].text); panel(); },
      mark(b){ const ok=b.dataset.v==="1"; marks[i]=ok; sc.mark(i,ok); sc.bubble(i,"shown",stops[i].text,ok); go(i+1); },
      prev(){ if(busy||!i) return; i--; sc.jump(i); arrive(); },
      next(){ go(i+1); },
      auto(){ auto=!auto; panel(); if(auto) later(()=>{ if(auto && arrived) go(i+1); }, 600); } };
    onSwipe($("#scene"), ()=>ACT.next(), ()=>ACT.prev());
    i=0; shown=!test; panel(); later(()=>sc.moveTo(0, arrive), 350);
  }

  function finish(){
    markActive();
    if(!test){
      view(`<div class="stage" style="min-height:40dvh"><div class="big">✓</div><h2>Yürüyüş bitti</h2>
        <p class="muted">${kind==="p"?"Şimdi gözünü kapatıp tersten (sondan başa) yürümeyi dene.":"Şimdi bakmadan bir kez yürü. Sonra test modunu kullan."}</p></div>
        ${list?`<a class="btn primary block" href="#/yuru/l/${list.id}/test">🧠 Test modunda yürü</a>`:""}
        <a class="btn block" style="margin-top:10px" href="${back}">Saraya dön</a>`);
      return;
    }
    const k=marks.filter(Boolean).length, pct=k/stops.length;
    let early=false;
    if(list){
      list = S.lists.find(l=>l.id===id) || list;
      early = Date.now() < list.due;      // vaktinden önce test: iyi pratik ama aralığı uzatmaz
      list.reviews.push({date:Date.now(),score:k,n:stops.length});
      if(pct>=0.8 && !early) list.stage=Math.min(list.stage+1, INTERVALS.length-1);
      else if(pct<0.5) list.stage=Math.max(0,list.stage-1);
      list.due=Date.now()+INTERVALS[list.stage]; save();
    }
    const miss=stops.filter((_,j)=>!marks[j]);
    view(`<div class="stage" style="min-height:auto"><div class="score">${k}/${stops.length}</div>
      <p>${pct>=0.8?(early?"Harika. Vaktinden önce tekrar ettiğin için aralık aynı kaldı.":"Harika — bir sonraki tekrar aralığı uzadı."):pct>=0.5?"İyi. Zayıf görüntüleri güçlendir; aralık aynı kaldı.":"Bu liste biraz daha sık tekrar istiyor."}</p>
      <p class="muted">Sonraki tekrar: <b>${fmtDue(list.due)}</b></p></div>
      ${miss.length?`<div class="card"><h3>Güçlendir</h3><p class="muted">Bu duraklardaki görüntüleri daha abartılı, hareketli ve duyusal yap:</p>${miss.map(s=>`<div class="res-item no"><span>${esc(s.locus)}</span><b>${esc(s.text)}</b></div>`).join("")}</div>`:""}
      ${H.coach.nextHTML()}<a class="btn block" style="margin-top:10px" href="${back}">Saraya dön</a>`);
  }
  anim ? animated() : draw();
}

/* ============ ANTRENMAN ============ */
function train(){
  const w=S.sessions.filter(s=>s.type==="kelime"&&!s.quick), d=S.sessions.filter(s=>s.type==="sayi"), nm=S.sessions.filter(s=>s.type==="isim");
  const avg=(arr)=>arr.length?Math.round(arr.reduce((a,s)=>a+s.ord/s.n,0)/arr.length*100):null;
  const base=w.filter(s=>s.mode==="yok"), pal=w.filter(s=>s.mode==="saray");
  view(`<h1>Antrenman</h1>
    <p class="muted">Bilimsel bir karşılaştırma için önce <b>yöntemsiz</b> bir ölçüm yap, sonra aynı testi <b>sarayınla</b> tekrarla. Farkı kendin gör.</p>
    <a class="card tap" href="#/antrenman/kelime"><h3>🔤 Kelime listesi</h3><small>Rastgele somut kelimeleri sırasıyla ezberle</small></a>
    <a class="card tap" href="#/antrenman/sayi"><h3>🔢 Sayı dizisi</h3><small>Şekil sistemiyle rakamları ezberle</small></a>
    <a class="card tap" href="#/antrenman/isim"><h3>🙂 İsim–yüz</h3><small>Yüzlere isim bağla, sonra karışık sırada hatırla</small></a>
    <a class="card tap" href="#/bos-sayfa"><h3>📝 Boş sayfa</h3><small>Bir konuyu bakmadan yaz, eksiklerini gör, karta çevir</small></a>
    <a class="card tap" href="#/ingilizce"><h3>🇬🇧 İngilizce pratik</h3><small>Dinle-yaz, cümlede boşluk, eşleştirme, telaffuz, seviye testi</small></a>
    <a class="card tap" href="#/antrenman/major"><h3>🔣 Major sistem</h3><small>Kendi 00–99 tablonu kur, sayı↔kelime çevirme pratiği</small></a>
    <a class="card tap" href="#/plan"><h3>📅 6 haftalık plan</h3><small>${S.plan.start?"Devam ediyor":"Henüz başlamadın"}</small></a>
    <h2 style="margin-top:22px">İstatistiklerin</h2>
    <div class="grid2">
      <div class="card stat"><b>${avg(base)??"–"}${base.length?"%":""}</b><small>Yöntemsiz ort. (kelime, sıralı)</small></div>
      <div class="card stat"><b>${avg(pal)??"–"}${pal.length?"%":""}</b><small>Sarayla ort. (kelime, sıralı)</small></div>
      <div class="card stat"><b>${w.length?Math.max(...w.map(s=>s.ord)):"–"}</b><small>En iyi kelime (sıralı)</small></div>
      <div class="card stat"><b>${d.length?Math.max(...d.map(s=>s.ord)):"–"}</b><small>En iyi rakam (sıralı)</small></div>
      <div class="card stat"><b>${nm.length?Math.max(...nm.map(s=>s.ord)):"–"}</b><small>En iyi isim–yüz</small></div>
      <div class="card stat"><b>${S.sessions.filter(s=>!s.quick).length}</b><small>Toplam deneme</small></div>
    </div>
    <div class="card" style="margin-top:14px"><h3>Son denemeler</h3>${chart(S.sessions.filter(s=>!s.quick).slice(-20))}
      <p class="muted" style="font-size:.85rem;margin-bottom:0"><span style="color:var(--muted)">●</span> yöntemsiz &nbsp; <span style="color:var(--gold)">●</span> sarayla · kelime &nbsp; <span style="color:var(--teal)">●</span> sayı &nbsp; <span style="color:var(--green)">●</span> isim · % doğru</p></div>`);
}
function chart(ss){
  if(ss.length<2) return `<p class="muted">Grafik için en az 2 deneme yap.</p>`;
  const W=320,H=150,pad=24, x=i=>pad+i*(W-2*pad)/(ss.length-1), y=v=>H-pad-v*(H-2*pad);
  const col=s=>s.type==="sayi"?"var(--teal)":s.type==="isim"?"var(--green)":s.mode==="yok"?"#a8a3c7":"var(--gold)";
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Son denemelerin doğru oranı">
    ${[0,.5,1].map(v=>`<line x1="${pad}" x2="${W-pad}" y1="${y(v)}" y2="${y(v)}" stroke="#3a3770" stroke-dasharray="3 4"/><text x="2" y="${y(v)+4}" fill="#a8a3c7" font-size="10">${v*100}</text>`).join("")}
    <polyline fill="none" stroke="#3a3770" stroke-width="1.5" points="${ss.map((s,i)=>x(i)+","+y(s.ord/s.n)).join(" ")}"/>
    ${ss.map((s,i)=>`<circle cx="${x(i)}" cy="${y(s.ord/s.n)}" r="5" fill="${col(s)}"><title>${s.ord}/${s.n}</title></circle>`).join("")}
  </svg>`;
}

/* Kelime & sayı testi */
function drill(type){
  const isNum=type==="sayi";
  const D={code:"sekil", n:isNum?20:10, mode:S.palaces.some(p=>p.loci.length>=5)?"saray":"yok", pid:(S.palaces.slice().sort((a,b)=>b.loci.length-a.loci.length)[0]||{}).id, pace:isNum?10:5, distract:true, items:[], stops:[], i:0};

  function cfg(){
    const ps=S.palaces.filter(p=>p.loci.length>=3);
    const counts=isNum?[10,20,30,40]:[5,10,15,20,30];
    view(`<a href="#/antrenman" class="muted">← Antrenman</a>
      <h1>${isNum?"Sayı dizisi":"Kelime listesi"}</h1>
      <label>${isNum?"Kaç rakam?":"Kaç kelime?"}</label>
      <div class="chips">${counts.map(c=>`<button class="chip ${D.n===c?"on":""}" data-act="n" data-v="${c}">${c}</button>`).join("")}</div>
      <label>Yöntem</label>
      <div class="chips"><button class="chip ${D.mode==="yok"?"on":""}" data-act="mode" data-v="yok">Yöntemsiz (ölçüm)</button><button class="chip ${D.mode==="saray"?"on":""}" data-act="mode" data-v="saray">Sarayla</button></div>
      ${D.mode==="saray"?(ps.length?`<label for="ps">Saray</label><select id="ps">${ps.map(p=>`<option value="${p.id}" ${p.id===D.pid?"selected":""}>${esc(p.name)} (${p.loci.length} durak)</option>`).join("")}</select>
        <p class="muted" style="font-size:.9rem">${isNum?"Her durağa 2 rakam (iki şekil) konur.":"Her durağa 1 kelime konur."} Durak yetmezse önerilen ev durakları eklenir.</p>`
        :`<p class="muted">Sarayla çalışmak için en az 3 duraklı bir saray gerek. <a href="#/saray">Saray oluştur</a> — şimdilik önerilen ev durakları kullanılacak.</p>`):""}
      <label>Her öğe için süre</label>
      <div class="chips">${(isNum?[6,10,15,0]:[3,5,8,0]).map(v=>`<button class="chip ${D.pace===v?"on":""}" data-act="pace" data-v="${v}">${v?v+" sn":"Kendi hızım"}</button>`).join("")}</div>
      <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" id="dis" ${D.distract?"checked":""} style="width:22px;height:22px"> 30 sn dikkat dağıtıcı ara (gerçek ölçüm için önerilir)</label>
      ${isNum?`<label>Kodlama</label><div class="chips"><button class="chip ${D.code==="sekil"?"on":""}" data-act="code" data-v="sekil">Şekil sistemi (0–9)</button><button class="chip ${D.code==="major"?"on":""}" data-act="code" data-v="major">Major (tablom: ${Object.keys(S.major).filter(k=>k.length===2&&S.major[k]).length}/100)</button></div>
        ${D.code==="sekil"?`<details><summary>Şekil sistemi tablosu</summary>${shapeGrid()}</details>`:`<p class="muted" style="font-size:.9rem">Her iki rakam, Major tablondaki kelimeyle gösterilir. Tablon eksikse <a href="#/antrenman/major">tamamla</a>.</p>`}`:""}
      <button class="btn primary block" data-act="start" style="margin-top:16px">Başla</button>`,
    { code(b){ keep(); D.code=b.dataset.v; cfg(); }, n(b){ D.n=+b.dataset.v; keep(); cfg(); }, mode(b){ D.mode=b.dataset.v; keep(); cfg(); }, pace(b){ D.pace=+b.dataset.v; keep(); cfg(); },
      start(){ keep(); begin(); } });
    function keep(){ const s=$("#ps"); if(s) D.pid=s.value; const c=$("#dis"); if(c) D.distract=c.checked; }
  }

  function begin(){
    if(isNum){ D.items=Array.from({length:D.n},()=>String(Math.floor(Math.random()*10))); }
    else D.items=pick(DATA.words,D.n);
    const units = isNum ? Math.ceil(D.n/2) : D.n;
    D.stops=[];
    if(D.mode==="saray"){
      const p=getPalace(D.pid); const names=(p&&p.loci.length>=3?p.loci.map(l=>l.name):[]);
      for(const s of DATA.homeSpots){ if(names.length>=units) break; if(!names.includes(s)) names.push(s); }
      D.stops=names.slice(0,units);
    }
    D.i=0; study();
  }
  const unitText = u => isNum ? D.items.slice(u*2,u*2+2).join("") : D.items[u];
  const units = () => isNum ? Math.ceil(D.n/2) : D.n;

  function study(){
    const u=D.i, txt=unitText(u);
    view(`<div class="spread"><a href="#/antrenman" class="muted">← Çık</a><small class="muted">Ezberleme</small></div>
      <div class="progress" style="margin:10px 0"><i style="width:${(u+1)/units()*100}%"></i></div>
      <div class="stage">
        <div class="counter">${u+1} / ${units()}</div>
        ${D.mode==="saray"?`<div class="where">📍 ${esc(D.stops[u])}</div>`:""}
        <div class="big" style="letter-spacing:${isNum?".15em":"0"}">${esc(txt)}</div>
        ${isNum&&D.mode==="saray"?(D.code==="major"?`<p class="hint">🔣 <b>${esc(S.major[txt]||"(tablonda yok: "+majorLetters(txt)+")")}</b></p>`:`<p class="hint">${txt.split("").map(c=>DATA.shapes[+c].e+" "+DATA.shapes[+c].w).join("  +  ")}</p>`):""}
        ${D.mode==="saray"?`<p class="hint">Durakla etkileşime sok: abart, hareket ettir, ses ekle.</p>`:`<p class="hint">Kendi bildiğin şekilde ezberle.</p>`}
        ${D.pace?`<div class="timer-ring" id="tm">${D.pace}</div>`:""}
      </div>
      <button class="btn ${D.pace?"ghost":"primary"} block" data-act="next">${u<units()-1?"Sonraki →":"Bitti"}</button>`,
    { next(){ advance(); } });
    if(D.pace){ let t=D.pace; every(()=>{ t--; const el=$("#tm"); if(el) el.textContent=t; if(t<=0) advance(); },1000); }
  }
  function advance(){ clearTimers(); if(D.i<units()-1){ D.i++; study(); } else (D.distract?distract():recall()); }

  function distract(){
    let t=30; const a=7+Math.floor(Math.random()*5);
    let n=100+Math.floor(Math.random()*50);
    view(`<h2>Kısa ara</h2><p class="muted">Kısa süreli belleği temizlemek için ${a}'şer geri say.</p>
      <div class="stage" style="min-height:30dvh"><div class="big" id="dn">${n}</div><button class="btn" data-act="m">−${a}</button><p class="timer-ring" id="tm">30</p></div>
      <button class="btn ghost block" data-act="skip">Atla</button>`,
    { m(){ n-=a; $("#dn").textContent=n; }, skip(){ clearTimers(); recall(); } });
    every(()=>{ t--; const el=$("#tm"); if(el) el.textContent=t; if(t<=0){ clearTimers(); recall(); } },1000);
  }

  function recall(){
    if(isNum){
      view(`<h2>Hatırla</h2><p class="muted">${D.mode==="saray"?"Sarayında yürü; her duraktaki iki şekli rakama çevir.":"Rakamları sırasıyla yaz."}</p>
        ${D.mode==="saray"?D.stops.map((s,i)=>`<div class="recall-row"><span class="lbl">${esc(s)}</span><input type="text" inputmode="numeric" maxlength="2" id="r${i}" autocomplete="off"></div>`).join("")
          :`<input type="text" inputmode="numeric" id="rall" autocomplete="off" placeholder="Örn. 4719..." style="letter-spacing:.15em;font-size:1.2rem">`}
        <button class="btn primary block" data-act="check" style="margin-top:12px">Kontrol et</button>`,
      { check(){ const ans = D.mode==="saray" ? D.stops.map((_,i)=>($("#r"+i).value.replace(/\D/g,"")+"  ").slice(0,2)).join("") : $("#rall").value.replace(/\D/g,""); result(ans.split("")); } });
      if(D.mode==="saray") enterToNext();
    } else {
      view(`<h2>Hatırla</h2><p class="muted">${D.mode==="saray"?"Sarayında yürü ve her durağa bak.":"Kelimeleri sırasıyla yaz. Bilmediğini boş bırak."}</p>
        ${Array.from({length:D.n},(_,i)=>`<div class="recall-row"><span class="lbl ${D.mode==="saray"?"":"n"}">${D.mode==="saray"?esc(D.stops[i]):i+1}</span><input type="text" id="r${i}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next"></div>`).join("")}
        <button class="btn primary block" data-act="check" style="margin-top:12px">Kontrol et</button>`,
      { check(){ result(Array.from({length:D.n},(_,i)=>$("#r"+i).value)); } });
      enterToNext();
    }
    const f=$("main input"); if(f) f.focus();
  }

  function result(ans){
    let ord=0, any=0; const rows=[];
    if(isNum){
      D.items.forEach((d,i)=>{ const ok=ans[i]===d; if(ok) ord++; rows.push({ok,half:false,want:d,got:ans[i]||""}); }); any=ord;
    } else {
      const used=new Set();
      D.items.forEach((w,i)=>{ const ok=same(ans[i],w); if(ok){ ord++; used.add(i); } rows.push({ok,want:w,got:ans[i]}); });
      D.items.forEach((w,i)=>{ if(rows[i].ok){ any++; return; } const j=ans.findIndex((a,k)=>!used.has(k)&&same(a,w)); if(j>=0){ used.add(j); any++; rows[i].half=true; } });
    }
    S.sessions.push({type,mode:D.mode,n:D.n,ord,any,date:Date.now()}); save(); markActive();
    const prev=S.sessions.filter(s=>s.type===type&&s.mode==="yok"&&!s.quick);
    const tip = D.mode==="yok" ? `<div class="card" style="border-color:var(--gold)"><b>Şimdi karşılaştır:</b> <span class="muted">Aynı testi "Sarayla" modunda yap. Çoğu kişi ilk denemede bile belirgin bir artış görür.</span></div>`
      : prev.length ? `<div class="card"><b>Yöntemsiz ortalaman:</b> ${Math.round(prev.reduce((a,s)=>a+s.ord/s.n,0)/prev.length*100)}% · <b>Bu deneme:</b> ${Math.round(ord/D.n*100)}%</div>` : "";
    view(`<div class="stage" style="min-height:auto"><div class="score">${ord}/${D.n}</div><p>doğru sırada${!isNum&&any>ord?` · ${any} toplam doğru`:""}</p></div>
      ${tip}
      <div class="card">${isNum
        ? `<p style="font-size:1.2rem;letter-spacing:.12em;overflow-wrap:anywhere">${rows.map(r=>`<span style="color:${r.ok?"var(--green)":"var(--red)"}">${r.want}</span>`).join("")}</p><p class="muted" style="font-size:.85rem;margin:0">Yeşil: doğru · Kırmızı: hatalı</p>`
        : rows.map((r,i)=>`<div class="res-item ${r.ok?"ok":r.half?"half":"no"}"><span>${D.mode==="saray"?esc(D.stops[i]):i+1}</span><span><b>${esc(r.want)}</b>${r.ok?"":` <small class="muted">(${esc(r.got||"boş")})</small>`}</span></div>`).join("")}</div>
      <div class="row"><button class="btn primary" style="flex:1" data-act="again">Tekrar</button><a class="btn" style="flex:1" href="#/antrenman">İstatistikler</a></div>`,
    { again(){ cfg(); } });
  }
  cfg();
}

/* ============ 6 HAFTALIK PLAN ============ */
const PLAN_WEEKS = [
  ["Ders 1–2'yi oku, ilk sarayına 10 durak ekle", "Kelime testi: 10 kelime, sarayla", "Ders 3–4: görüntüler ve yerleştirme", "Kelime testi: 10 kelime + sarayı tersten yürü", "Yöntemsiz ölçüm: 10 kelime (karşılaştırma için)", "Gerçek bir alışveriş listesini sarayına koy", "Serbest: dünkü listeyi test modunda tekrar et"],
  ["Ders 5: test ve tekrar", "Kelime testi: 15 kelime", "İkinci bir saray kur (iş yolu, kahvehane…)", "Kelime testi: 15 kelime, ikinci sarayla", "Ders 6: sayılar — şekil tablosunu ezberle", "Sayı testi: 10 rakam", "Bekleyen tekrarlarını yap"],
  ["Sayı testi: 20 rakam", "Kelime testi: 20 kelime", "Sarayını 20 durağa çıkar", "Sayı testi: 20 rakam, 6 sn hızla", "Kelime testi: 20 kelime, 5 sn hızla", "Ders 7–8: gerçek hayat ve isimler", "Bir konuşmanın/konunun ana fikirlerini saraya koy"],
  ["Kelime testi: 20 kelime, 3 sn hızla", "Sayı testi: 30 rakam", "Soyut kelimeleri sembollere çevirme pratiği (5 kelime)", "Kelime testi: 30 kelime", "Sayı testi: 30 rakam", "Ders 9: konuşma ve sınav + bekleyen tekrarlar", "Serbest gün: sarayını tersten yürü"],
  ["Kelime testi: 30 kelime", "Sayı testi: 40 rakam", "Üçüncü saray kur", "Kelime testi: 30 kelime, 3 sn", "İsim–yüz testi: 8 kişi + bir telefon numarası ezberle", "Sayı testi: 40 rakam, 6 sn", "Bekleyen tekrarlarını yap"],
  ["Kelime testi: 30 kelime", "Sayı testi: 40 rakam", "Kalıcı bir bilgi listesi kur (sınav/iş)", "Kelime testi: 30 kelime, 3 sn", "Sayı testi: 40 rakam", "Yöntemsiz ölçümü tekrarla — farkı gör", "🎉 Final: tüm listelerini test et"]
];
function planDayInfo(){
  if(!S.plan.start) return null;
  const day=Math.floor((new Date(todayKey()) - new Date(S.plan.start))/DAY)+1;
  if(day<1||day>42) return null;
  return {day, task:PLAN_WEEKS[Math.floor((day-1)/7)][(day-1)%7], doneToday:!!S.plan.done[day]};
}
function plan(){
  const info=planDayInfo();
  const today = S.plan.start ? Math.floor((new Date(todayKey()) - new Date(S.plan.start))/DAY)+1 : 0;
  view(`<a href="#/antrenman" class="muted">← Antrenman</a><h1>6 haftalık plan</h1>
    <p class="muted">Dresler ve ark. (2017) çalışmasında katılımcılar yaklaşık 6 hafta boyunca günde ~30 dakika çalıştı. Bu plan aynı süreyi günlük kısa görevlere böler. Her gün 15–30 dakika yeterli.</p>
    ${!S.plan.start?`<button class="btn primary block" data-act="start">Bugün başla</button>`:`
      ${info?`<div class="card" style="border-color:var(--gold)"><div class="kicker" style="color:var(--gold)">${info.day}. gün · ${Math.floor((info.day-1)/7)+1}. hafta</div><h3>${esc(info.task)}</h3>
      <button class="btn ${info.doneToday?"":"primary"} block" data-act="tog" data-d="${info.day}">${info.doneToday?"✓ Tamamlandı (geri al)":"Bugünü tamamla"}</button></div>`
      : today>42?`<div class="card"><h3>🎉 Planı bitirdin!</h3><p class="muted">Artık sarayların kalıcı birer araç. Haftada birkaç test ile formunu koru.</p></div>`:""}
      ${PLAN_WEEKS.map((w,wi)=>`<h3 style="margin-top:16px">${wi+1}. hafta</h3><div class="plan-grid">${w.map((t,di)=>{ const d=wi*7+di+1;
        return `<button class="${S.plan.done[d]?"done":""} ${d===today?"today":""}" data-act="info" data-d="${d}" aria-label="${d}. gün">${d}</button>`; }).join("")}</div>`).join("")}
      <div id="dinfo" class="card" style="margin-top:14px"><p class="muted" style="margin:0">Görevi görmek için bir güne dokun.</p></div>
      <button class="btn ghost small" data-act="reset" style="margin-top:10px">Planı sıfırla</button>`}`,
  { start(){ S.plan={start:todayKey(),done:{}}; save(); plan(); },
    tog(b){ const d=+b.dataset.d; S.plan.done[d]=!S.plan.done[d]; if(S.plan.done[d]) markActive(); save(); plan(); },
    info(b){ const d=+b.dataset.d; const t=PLAN_WEEKS[Math.floor((d-1)/7)][(d-1)%7];
      $("#dinfo").innerHTML=`<div class="kicker">${d}. gün</div><p><b>${esc(t)}</b></p>${d<=today?`<button class="btn small ${S.plan.done[d]?"":"primary"}" data-act="tog" data-d="${d}">${S.plan.done[d]?"Geri al":"Tamamlandı işaretle"}</button>`:`<small class="muted">Henüz gelmedi</small>`}`; },
    reset(){ if(confirm("Plan sıfırlansın mı?")){ S.plan={start:null,done:{}}; save(); plan(); } } });
}

/* ============ BİLİM ============ */
function science(){
  view(`<h1>Bilim ne diyor?</h1>
    <p>Loci yöntemi en çok araştırılmış hafıza tekniklerinden biri. Aşağıda temel bulguların özeti ve orijinal kaynaklar var — hem güçlü yönler hem de sınırlar.</p>
    <div class="card"><h3>Kısa özet</h3><ul style="padding-left:1.2em;margin:0">
      <li>Yöntem <b>işe yarıyor</b>: meta-analizlerde orta–büyük etki.</li>
      <li><b>Öğrenilebilir</b>: Süper hafıza doğuştan değil, strateji ve pratik.</li>
      <li><b>Kalıcı</b>: Kazanımlar saatler, hatta aylar sonra da görülüyor.</li>
      <li><b>Sınırlar</b>: En güçlü olduğu alan sıralı listeler; araştırmaların kalitesi hâlâ geliştirilmeli.</li>
    </ul></div>
    ${DATA.science.map(c=>{ const s=DATA.sources[c.src]; return `<div class="card"><span class="tag">${esc(c.tag)}</span><h3 style="margin-top:8px">${esc(c.title)}</h3><p>${esc(c.text)}</p>
      <p class="src">Kaynak: <a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a></p></div>`; }).join("")}
    <h2 style="margin-top:22px">Beyinde ne oluyor?</h2>
    <div class="card"><p>Loci yöntemini kullanırken <b>hipokampus</b> (yeni anıların oluşumu ve mekânsal hafıza), <b>parahipokampal korteks</b> (yer/sahne tanıma) ve <b>retrosplenial korteks</b> (bakış açısını haritaya çevirme, yön bulma) devreye giriyor. Yani yöntem, beynin "nerede olduğumu bilme" sistemini, "ne olduğunu hatırlama" işine ödünç veriyor.</p>
    <p style="margin-bottom:0">Eğitimden sonra beyin, ezberleme sırasında bazı bölgeleri <b>daha az</b> aktive ederek aynı işi yapabiliyor — daha verimli bir kodlama. Ardından gelen dinlenme döneminde ise bilginin pekişmesi güçleniyor.</p></div>
    <h2 style="margin-top:22px">Yaygın yanlış inanışlar</h2>
    ${DATA.myths.map(m=>`<details><summary>❌ ${esc(m.m)}</summary><p style="margin:.6em 0 .3em">✅ ${esc(m.f)}</p></details>`).join("")}
    <h2 style="margin-top:22px">Tüm kaynaklar</h2>
    <ul class="src" style="padding-left:1.2em">${Object.values(DATA.sources).map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join("")}</ul>
    <p class="muted" style="font-size:.85rem">Bu site eğitim amaçlıdır. Bulgular çoğunlukla sağlıklı yetişkinlerle, laboratuvar koşullarında elde edilmiştir.</p>`);
}

/* ============ İSİM–YÜZ ============ */
/* Basit, çizimle üretilen yüzler: her yüz birkaç belirgin özellik taşır */
const FACE = {
  skin:["#f6d3b3","#e8b48f","#c98e64","#9b6542","#6b4428"],
  hair:[["#1d1a1a","siyah"],["#4a2e1c","kahverengi"],["#8a5a2b","kestane"],["#e0bb5c","sarı"],["#c2502f","kızıl"],["#a7a7a7","gri"]],
  style:["kısa","uzun","kıvırcık","kel","topuz","kâkül"],
  bg:["#3b2f7a","#24506b","#5b2c55","#2f5d45","#6b4a1f","#463a8a","#1f4f5f"],
  shirt:["#4fd1c5","#e9b949","#ff7a7a","#6ee7a0","#8f86ff","#f0f0f0","#ff9f43"],
  hat:[["#ff7a7a","kırmızı bere"],["#4fd1c5","turkuaz kasket"],["#e9b949","sarı bere"]]
};
const rndOf = a => a[Math.floor(Math.random()*a.length)];
function makeFace(){
  const f={ skin:rndOf(FACE.skin), hair:rndOf(FACE.hair), style:rndOf(FACE.style), bg:rndOf(FACE.bg), shirt:rndOf(FACE.shirt),
    glasses: Math.random()<.35 ? rndOf(["yuvarlak","kare"]) : "",
    fhair: Math.random()<.35 ? rndOf(["bıyık","sakal"]) : "",
    hat: Math.random()<.2 ? rndOf(FACE.hat) : null,
    brows: Math.random()<.3 ? "gür" : "",
    extra: Math.random()<.4 ? rndOf(["çil","ben","küpe"]) : "" };
  if(f.hat && (f.style==="topuz"||f.style==="kıvırcık")) f.style="kısa";
  const feats=[];
  if(f.hat) feats.push(f.hat[1]);
  if(f.glasses) feats.push(f.glasses+" gözlük");
  if(f.fhair) feats.push(f.hair[1]+" "+f.fhair);
  if(f.style==="kel") feats.push("kel kafa");
  else if(!f.hat) feats.push(({kısa:"kısa",uzun:"uzun",kıvırcık:"kıvırcık",topuz:"topuzlu",kâkül:"kâküllü"})[f.style]+" "+f.hair[1]+" saç");
  if(f.brows) feats.push("gür kaşlar");
  if(f.extra) feats.push(({çil:"yanaklarda çiller",ben:"yanakta ben",küpe:"altın küpe"})[f.extra]);
  f.feats=feats; f.sig=[f.hat&&f.hat[1],f.glasses,f.fhair,f.style,f.hair[1],f.brows,f.extra].join("|");
  return f;
}
function faceSVG(f, size=180){
  const H=f.hair[0], sk=f.skin, ink="#2a1d1d";
  const top = {
    kısa:`<path d="M32 56 Q30 24 60 24 Q90 24 88 56 Q84 38 60 38 Q36 38 32 56Z" fill="${H}"/>`,
    uzun:`<path d="M32 56 Q30 24 60 24 Q90 24 88 56 Q84 38 60 38 Q36 38 32 56Z" fill="${H}"/>`,
    kâkül:`<path d="M32 58 Q28 22 60 22 Q92 22 88 58 L86 48 Q74 50 60 46 Q46 50 34 48Z" fill="${H}"/>`,
    topuz:`<circle cx="60" cy="18" r="11" fill="${H}"/><path d="M32 56 Q30 26 60 26 Q90 26 88 56 Q84 40 60 40 Q36 40 32 56Z" fill="${H}"/>`,
    kıvırcık:[[36,40],[44,30],[54,25],[66,25],[76,30],[84,40],[32,52],[88,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${H}"/>`).join(""),
    kel:`<path d="M31 58 Q31 48 35 46 L36 60Z M89 58 Q89 48 85 46 L84 60Z" fill="${H}"/>`
  }[f.style];
  const back = f.style==="uzun" ? `<path d="M30 52 Q26 104 38 110 L82 110 Q94 104 90 52Z" fill="${H}"/>` : "";
  const hat = !f.hat ? "" : f.hat[1].includes("kasket")
    ? `<path d="M30 50 Q30 20 60 20 Q90 20 90 50Z" fill="${f.hat[0]}"/><path d="M58 46 Q84 42 102 50 Q84 54 58 50Z" fill="${f.hat[0]}" stroke="#0003"/>`
    : `<path d="M30 52 Q30 16 60 16 Q90 16 90 52Z" fill="${f.hat[0]}"/><rect x="29" y="44" width="62" height="9" rx="4" fill="${f.hat[0]}" stroke="#0003"/><circle cx="60" cy="14" r="5" fill="${f.hat[0]}"/>`;
  const bw = f.brows ? 5 : 2.4;
  const glasses = f.glasses==="yuvarlak"
    ? `<g fill="none" stroke="${ink}" stroke-width="2.2"><circle cx="49" cy="61" r="8"/><circle cx="71" cy="61" r="8"/><path d="M57 61h6"/></g>`
    : f.glasses==="kare" ? `<g fill="none" stroke="${ink}" stroke-width="2.6"><rect x="40" y="54" width="17" height="13" rx="2"/><rect x="63" y="54" width="17" height="13" rx="2"/><path d="M57 60h6"/></g>` : "";
  const fh = f.fhair==="sakal" ? `<path d="M33 64 Q34 100 60 100 Q86 100 87 64 Q82 90 60 90 Q38 90 33 64Z" fill="${H}"/><path d="M50 78 Q60 73 70 78 Q60 81 50 78Z" fill="${H}"/>`
    : f.fhair==="bıyık" ? `<path d="M48 78 Q60 71 72 78 Q60 82 48 78Z" fill="${H}"/>` : "";
  const extra = f.extra==="çil" ? [[44,72],[48,75],[41,76],[76,72],[72,75],[79,76]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#8a4b2a"/>`).join("")
    : f.extra==="ben" ? `<circle cx="75" cy="76" r="2" fill="#3a2318"/>`
    : f.extra==="küpe" ? `<circle cx="33" cy="74" r="3.5" fill="#e9b949"/><circle cx="87" cy="74" r="3.5" fill="#e9b949"/>` : "";
  return `<svg viewBox="0 0 120 130" width="${size}" height="${size*130/120}" role="img" aria-label="Çizim yüz: ${esc(f.feats.join(", "))}" style="display:block;margin:0 auto">
    <rect width="120" height="130" rx="18" fill="${f.bg}"/>${back}
    <path d="M14 130 Q60 92 106 130Z" fill="${f.shirt}"/><rect x="52" y="86" width="16" height="16" fill="${sk}"/>
    <circle cx="33" cy="64" r="7" fill="${sk}"/><circle cx="87" cy="64" r="7" fill="${sk}"/>
    <ellipse cx="60" cy="62" rx="27" ry="32" fill="${sk}"/>${top}${hat}
    <path d="M42 51 L55 50 M65 50 L78 51" stroke="${f.style==="kel"||f.hair[1]==="gri"?ink:H}" stroke-width="${bw}" stroke-linecap="round"/>
    <circle cx="49" cy="61" r="3" fill="${ink}"/><circle cx="71" cy="61" r="3" fill="${ink}"/>${glasses}
    <path d="M60 63 Q56 72 61 73" fill="none" stroke="#0005" stroke-width="2" stroke-linecap="round"/>
    <path d="M51 82 Q60 88 69 82" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>${fh}${extra}
  </svg>`;
}

function nameDrill(){
  const D={n:5, pace:8, hint:true, distract:true, people:[], i:0, order:[]};
  function cfg(){
    view(`<a href="#/antrenman" class="muted">← Antrenman</a>
      <h1>İsim–yüz</h1>
      <p class="muted">Her kişide: <b>1)</b> yüzde dikkat çeken özelliği bul, <b>2)</b> ismi bir görüntüye çevir, <b>3)</b> ikisini bir sahnede birleştir. Hatırlarken yüzler <b>karışık sırada</b> gelir. <a href="#/ders/8">Ders 8</a></p>
      <label>Kaç kişi?</label>
      <div class="chips">${[5,8,10,15].map(c=>`<button class="chip ${D.n===c?"on":""}" data-act="n" data-v="${c}">${c}</button>`).join("")}</div>
      <label>Her kişi için süre</label>
      <div class="chips">${[5,8,12,0].map(v=>`<button class="chip ${D.pace===v?"on":""}" data-act="pace" data-v="${v}">${v?v+" sn":"Kendi hızım"}</button>`).join("")}</div>
      <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" id="hn" ${D.hint?"checked":""} style="width:22px;height:22px"> İpuçlarını göster (özellik + isim görüntüsü)</label>
      <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" id="dis" ${D.distract?"checked":""} style="width:22px;height:22px"> 30 sn dikkat dağıtıcı ara</label>
      <button class="btn primary block" data-act="start" style="margin-top:16px">Başla</button>`,
    { n(b){ keep(); D.n=+b.dataset.v; cfg(); }, pace(b){ keep(); D.pace=+b.dataset.v; cfg(); }, start(){ keep(); begin(); } });
    function keep(){ const h=$("#hn"); if(h) D.hint=h.checked; const c=$("#dis"); if(c) D.distract=c.checked; }
  }
  function begin(){
    const names=pick(DATA.names,D.n), seen=new Set(); D.people=[];
    for(const nm of names){ let f, guard=0; do{ f=makeFace(); }while(seen.has(f.sig) && guard++<30); seen.add(f.sig); D.people.push({...nm, face:f}); }
    D.i=0; study();
  }
  function study(){
    const p=D.people[D.i], feat=rndOf(p.face.feats);
    view(`<div class="spread"><a href="#/antrenman" class="muted">← Çık</a><small class="muted">Tanışma</small></div>
      <div class="progress" style="margin:10px 0"><i style="width:${(D.i+1)/D.n*100}%"></i></div>
      <div class="stage" style="min-height:auto;padding-top:8px">
        <div class="counter">${D.i+1} / ${D.n}</div>
        ${faceSVG(p.face,190)}
        <div class="big" style="margin-top:.3em">${esc(p.n)}</div>
        ${D.hint?`<p class="hint">👀 Dikkat çeken: <b>${esc(feat)}</b><br>🖼️ İsim görüntüsü: <b>${esc(p.i)}</b><br><small>Sahne kur: ${esc(p.i)} ile ${esc(feat)} etkileşsin — abart, hareket ettir.</small></p>`
          :`<p class="hint">Özelliği bul, ismi görüntüye çevir, ikisini birleştir.</p>`}
        ${D.pace?`<div class="timer-ring" id="tm">${D.pace}</div>`:""}
      </div>
      <button class="btn ${D.pace?"ghost":"primary"} block" data-act="next">${D.i<D.n-1?"Sonraki kişi →":"Bitti"}</button>`,
    { next(){ advance(); } });
    if(D.pace){ let t=D.pace; every(()=>{ t--; const el=$("#tm"); if(el) el.textContent=t; if(t<=0) advance(); },1000); }
  }
  function advance(){ clearTimers(); if(D.i<D.n-1){ D.i++; study(); } else (D.distract?distract():recall()); }
  function distract(){
    let t=30, n=200+Math.floor(Math.random()*50);
    view(`<h2>Kısa ara</h2><p class="muted">Kısa süreli belleği temizlemek için 6'şar geri say.</p>
      <div class="stage" style="min-height:30dvh"><div class="big" id="dn">${n}</div><button class="btn" data-act="m">−6</button><p class="timer-ring" id="tm">30</p></div>
      <button class="btn ghost block" data-act="skip">Atla</button>`,
    { m(){ n-=6; $("#dn").textContent=n; }, skip(){ clearTimers(); recall(); } });
    every(()=>{ t--; const el=$("#tm"); if(el) el.textContent=t; if(t<=0){ clearTimers(); recall(); } },1000);
  }
  function recall(){
    D.order=shuffle(D.people.map((_,i)=>i));
    view(`<h2>Kim kimdi?</h2><p class="muted">Yüzler karışık sırada. Önce özelliğe bak — orada hangi görüntü vardı?</p>
      <div class="face-grid">${D.order.map((pi,k)=>`<div class="face-cell">${faceSVG(D.people[pi].face,110)}
        <input type="text" id="r${k}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="next" placeholder="İsim" aria-label="${k+1}. yüzün ismi"></div>`).join("")}</div>
      <button class="btn primary block" data-act="check" style="margin-top:12px">Kontrol et</button>`,
    { check(){ result(D.order.map((_,k)=>$("#r"+k).value)); } });
    enterToNext();
  }
  function result(ans){
    const rows=D.order.map((pi,k)=>({p:D.people[pi], got:ans[k], ok:same(ans[k],D.people[pi].n)}));
    const k=rows.filter(r=>r.ok).length;
    S.sessions.push({type:"isim",mode:"saray",n:D.n,ord:k,any:k,date:Date.now()}); save(); markActive();
    view(`<div class="stage" style="min-height:auto"><div class="score">${k}/${D.n}</div>
      <p>${k===D.n?"Kusursuz! Herkesi tanıdın.":k>=D.n*.6?"Güzel. Kaçırdıkların için daha abartılı bir sahne kur.":"İsimler en zor türdür. İpuçlarını açık tutup tekrar dene."}</p></div>
      <div class="face-grid">${rows.map(r=>`<div class="face-cell res-item ${r.ok?"ok":"no"}" style="display:block">${faceSVG(r.p.face,90)}
        <b>${esc(r.p.n)}</b>${r.ok?"":`<br><small class="muted">(${esc(r.got||"boş")})</small><br><small>${esc(r.p.i)} + ${esc(r.p.face.feats[0])}</small>`}</div>`).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="btn primary" style="flex:1" data-act="again">Tekrar</button><a class="btn" style="flex:1" href="#/antrenman">İstatistikler</a></div>`,
    { again(){ cfg(); } });
  }
  cfg();
}

/* ============ HATIRLATMALAR ============ */
const canNotify = () => "Notification" in window && "serviceWorker" in navigator;
const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone===true;
function reminderCard(){
  const due=dueLists().length, next=S.lists.length?Math.min(...S.lists.map(l=>l.due)):null;
  const perm = canNotify() ? Notification.permission : "yok";
  const notifyOn = S.rem.notify && perm==="granted";
  return `<div class="divider"></div>
    <h3 id="hatirlatma">🔔 Hatırlatma</h3>
    <p class="muted">${due?`<b style="color:var(--gold)">${due} liste şimdi tekrar bekliyor.</b>`:next?`Sıradaki tekrar: <b>${fmtDue(next)}</b>.`:"Henüz liste yok; liste ezberlediğinde tekrar zamanları burada görünür."}</p>
    <div class="card">
      <b>Günlük takvim hatırlatması</b> <span class="tag">her telefonda çalışır</span>
      <p class="muted" style="font-size:.92rem">Takvimine her gün aynı saatte bir hatırlatma eklenir. Bildirime dokununca site açılır; tekrarı bekleyen listeler ana sayfada seni bekler.</p>
      <div class="row"><input type="time" id="rt" value="${esc(S.rem.time)}" style="flex:0 0 150px;width:150px" aria-label="Hatırlatma saati"><button class="btn primary" style="flex:1" data-act="ics">📅 Takvimime ekle</button></div>
    </div>
    <div class="card">
      <b>Uygulama bildirimi</b> <span class="tag">deneysel</span>
      <p class="muted" style="font-size:.92rem">Tekrar zamanı gelince bildirim ve uygulama simgesinde sayı gösterir. Tarayıcılar arka planda çalışmayı sınırladığı için her zaman zamanında gelmeyebilir — takvim hatırlatması daha güvenilirdir.
      ${isIOS()&&!isStandalone()?"<br><b>iPhone:</b> Bildirimler için önce Paylaş → <b>Ana Ekrana Ekle</b> ile siteyi uygulama gibi kur, sonra oradan aç.":""}</p>
      ${perm==="yok"?`<p class="muted" style="margin:0">Bu tarayıcı bildirimleri desteklemiyor.</p>`
        : perm==="denied"?`<p class="muted" style="margin:0">Bildirim izni reddedilmiş. Tarayıcı ayarlarından bu site için izni açabilirsin.</p>`
        : notifyOn?`<div class="row"><span style="flex:1;color:var(--green)">✓ Bildirimler açık</span><button class="btn small" data-act="ntest">Dene</button><button class="btn small ghost" data-act="noff">Kapat</button></div>`
        : `<button class="btn block" data-act="non">🔔 Bildirimleri aç</button>`}
    </div>`;
}
function reminderActions(){
  const rerender = ()=>{ router(); setTimeout(()=>{ const h=$("#hatirlatma"); if(h) h.scrollIntoView(); },0); };
  return {
    ics(){ const t=($("#rt").value||"20:00"); S.rem.time=t; save(); downloadICS(t); },
    async non(){
      try{ const p=await Notification.requestPermission(); if(p!=="granted"){ toast("İzin verilmedi"); rerender(); return; }
        S.rem.notify=true; save(); await registerPeriodic(); toast("Bildirimler açıldı"); rerender();
      }catch(e){ toast("Bildirim açılamadı"); }
    },
    noff(){ S.rem.notify=false; save(); rerender(); },
    async ntest(){ const ok=await notify("Hafıza Sarayı","Bildirimler çalışıyor. Tekrar zamanı gelince böyle haber vereceğim."); if(!ok) toast("Bildirim gösterilemedi"); }
  };
}
function downloadICS(time){
  const [hh,mm]=time.split(":").map(n=>String(+n||0).padStart(2,"0"));
  const d=new Date(), ymd=d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
  const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  const url=location.href.split("#")[0];
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Hafiza Sarayi//TR","CALSCALE:GREGORIAN","BEGIN:VEVENT",
    "UID:hafiza-sarayi-gunluk-"+uid()+"@hafiza-sarayi","DTSTAMP:"+stamp,`DTSTART:${ymd}T${hh}${mm}00`,"DURATION:PT15M","RRULE:FREQ=DAILY",
    "SUMMARY:🏛️ Hafıza Sarayı: 15 dakika antrenman","DESCRIPTION:Tekrar zamanı gelen listelerini test et ve günün görevini yap. "+url,"URL:"+url,
    "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Hafıza Sarayı zamanı","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
  a.download="hafiza-sarayi-hatirlatma.ics"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast("Dosyayı aç ve takvime ekle");
}
async function notify(title, body){
  if(!canNotify() || Notification.permission!=="granted") return false;
  try{ const reg=await navigator.serviceWorker.getRegistration(); if(reg){ await reg.showNotification(title,{body, icon:"icons/icon-192.png", badge:"icons/icon-192.png", tag:"hs-due", data:{url:"./#/"}}); return true; }
    new Notification(title,{body, icon:"icons/icon-192.png"}); return true; }catch(e){ return false; }
}
async function registerPeriodic(){
  try{ const reg=await navigator.serviceWorker.ready; if(!("periodicSync" in reg)) return;
    const st=await navigator.permissions.query({name:"periodic-background-sync"}); if(st.state!=="granted") return;
    await reg.periodicSync.register("hs-due",{minInterval:6*36e5}); }catch(e){}
}
/* Tekrar durumunu dışarıya yansıt: uygulama simgesi sayısı, SW için özet, sayfa açıkken zamanlayıcı */
let remTimer=null;
function allDues(){ const t=[...S.lists.map(l=>l.due)]; for(const c of S.cards) for(const r of c.r||[]) if(r) t.push(r.due);
  if(H.coach) for(const b of H.coach.blurtTopics()) t.push(b.due); return t; }
function syncReminders(){
  const dues=allDues(), due=dues.filter(t=>t<=Date.now()).length;
  try{ if("setAppBadge" in navigator){ due ? navigator.setAppBadge(due).catch(()=>{}) : navigator.clearAppBadge().catch(()=>{}); } }catch(e){}
  try{ if("caches" in window) caches.open("hs-meta").then(c=>c.put("meta.json", new Response(JSON.stringify({dues, notify:!!S.rem.notify}),{headers:{"Content-Type":"application/json"}}))).catch(()=>{}); }catch(e){}
  clearTimeout(remTimer);
  if(!S.rem.notify) return;
  const next=dues.reduce((m,t)=>t>Date.now()&&t<m?t:m, Infinity), wait=next-Date.now();
  if(wait>0 && wait<2*DAY) remTimer=setTimeout(()=>{ if(document.hidden) notify("Tekrar zamanı 🏛️", allDues().filter(t=>t<=Date.now()).length+" tekrar seni bekliyor. Hatırlamak için dokun."); syncReminders(); }, Math.min(wait+1000, 2147483000));
}
document.addEventListener("visibilitychange", ()=>{ if(!document.hidden){ renderStreak(); syncReminders(); } });

/* ============ MAJOR SİSTEM ============ */
const MAJOR = {s:"0",z:"0",t:"1",d:"1",n:"2",m:"3",r:"4",l:"5",c:"6","ç":"6",j:"6","ş":"6",k:"7",g:"7",f:"8",v:"8",p:"9",b:"9"};
const MAJOR_L = ["s z","t d","n","m","r","l","c ç ş j","k g","f v","p b"];
function majorCode(w){ const t=trLower(w).replace(/[^a-zçğıöşü]/g,""); let o="", prev=""; for(const ch of t){ if(ch!==prev && MAJOR[ch]) o+=MAJOR[ch]; prev=ch; } return o; }
const majorLetters = num => String(num).split("").map(d=>MAJOR_L[+d].split(" ")[0]).join(" + ");
let MAJ_IDX=null;
function majorIndex(){ if(MAJ_IDX) return MAJ_IDX; MAJ_IDX={};
  for(const w of [...new Set([...(DATA.nouns||[]), ...DATA.words])]){ const c=majorCode(w); if(c.length>=1 && c.length<=3) (MAJ_IDX[c]=MAJ_IDX[c]||[]).push(w); }
  return MAJ_IDX; }
const pairs = () => Array.from({length:100},(_,i)=>String(i).padStart(2,"0"));
function major(){
  const idx=majorIndex(); let tab="pratik";
  const P={kind:"n2w", target:"", streak:0, best:0, last:null};
  function newQ(){ if(P.kind==="n2w"){ P.target=String(Math.floor(Math.random()*100)).padStart(2,"0"); }
    else { const ws=(DATA.nouns||[]).filter(w=>{ const c=majorCode(w); return c.length>=2 && c.length<=3; }); P.target=ws[Math.floor(Math.random()*ws.length)]; } P.last=null; }
  newQ();
  function draw(){
    const done=pairs().filter(k=>S.major[k] && majorCode(S.major[k])===k).length;
    view(`<a href="#/antrenman" class="muted">← Antrenman</a><h1>Major sistem</h1>
      <p class="muted">Her rakam bir ünsüz ses: ünlüler ve h, y, ğ serbest. Ayrıntılar: <a href="#/ders/15">Ders: Major sistem</a></p>
      <div class="major-map">${MAJOR_L.map((l,i)=>`<div><b>${i}</b><span>${l.replace(/ /g,", ")}</span></div>`).join("")}</div>
      <div class="chips" style="margin:14px 0"><button class="chip ${tab==="pratik"?"on":""}" data-act="tab" data-v="pratik">🎯 Çevirme pratiği</button><button class="chip ${tab==="tablo"?"on":""}" data-act="tab" data-v="tablo">📋 Tablom (${done}/100)</button></div>
      ${tab==="pratik"?`
        <div class="chips"><button class="chip ${P.kind==="n2w"?"on":""}" data-act="kind" data-v="n2w">Sayı → kelime</button><button class="chip ${P.kind==="w2n"?"on":""}" data-act="kind" data-v="w2n">Kelime → sayı</button></div>
        <div class="stage" style="min-height:auto;padding:18px 0">
          <div class="counter">Seri: ${P.streak} · En iyi: ${P.best}</div>
          <div class="big">${esc(P.target)}</div>
          <p class="hint">${P.kind==="n2w"?`Bu sayıya karşılık gelen bir kelime yaz (${majorLetters(P.target)}).`:"Bu kelime hangi sayı? Sadece ünsüzleri çevir."}</p>
          <input type="text" id="mi" ${P.kind==="w2n"?'inputmode="numeric"':""} autocomplete="off" autocapitalize="off" spellcheck="false" style="max-width:320px;text-align:center" placeholder="${P.kind==="n2w"?"kelime":"sayı"}">
          ${P.last?`<p class="typed ${P.last.ok?"ok":"no"}" style="margin-top:12px">${P.last.ok?"✓ Doğru":"✗ "+esc(P.last.msg)}</p>`:""}
        </div>
        <div class="row"><button class="btn ghost" data-act="skip">Atla</button><button class="btn primary" style="flex:1" data-act="check">Kontrol et</button></div>
        ${P.kind==="n2w"&&idx[P.target]?`<details><summary>Öneriler</summary><div class="chips" style="margin-top:8px">${idx[P.target].slice(0,8).map(w=>`<span class="chip">${esc(w)}</span>`).join("")}</div></details>`:""}`
      :`<p class="muted">Her sayı için <b>kalıcı</b> bir kelime seç: somut, canlandırması kolay, birbirine benzemeyen. Uygulama kelimenin doğru sayıya denk gelip gelmediğini kontrol eder.</p>
        <div class="progress" style="margin:8px 0 12px"><i style="width:${done}%"></i></div>
        <button class="btn primary block" data-act="todeck" ${done?"":"disabled"}>🗂️ Tablomu karta çevir (${done} kelime)</button>
        <div id="mt" style="margin-top:12px">${pairs().map(k=>{ const v=S.major[k]||"", ok=v&&majorCode(v)===k; const sug=(idx[k]||[]).slice(0,4);
          return `<div class="mrow"><b>${k}</b><input type="text" data-k="${k}" value="${esc(v)}" placeholder="${majorLetters(k)}" autocomplete="off" autocapitalize="off" spellcheck="false">
            <span class="mok ${v?(ok?"ok":"no"):""}">${v?(ok?"✓":"✗ "+esc(majorCode(v)||"–")):""}</span>
            ${!ok&&sug.length?`<div class="chips msug">${sug.map(w=>`<button class="chip" data-act="sug" data-k="${k}" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>`:""}</div>`; }).join("")}</div>`}`,
    { tab(b){ tab=b.dataset.v; draw(); }, kind(b){ P.kind=b.dataset.v; P.streak=0; newQ(); draw(); },
      skip(){ P.streak=0; newQ(); draw(); },
      check(){ const v=$("#mi").value.trim(); if(!v) return;
        if(P.kind==="n2w"){ const c=majorCode(v); P.last = c===P.target ? {ok:true} : {ok:false, msg:`"${v}" = ${c||"(ünsüz yok)"}, istenen ${P.target}`}; }
        else { const c=majorCode(P.target); const g=v.replace(/\D/g,""); P.last = g===c ? {ok:true} : {ok:false, msg:`"${P.target}" = ${c}`}; }
        if(P.last.ok){ P.streak++; P.best=Math.max(P.best,P.streak); markActive(); const keep=P.last; newQ(); P.last=keep; } else P.streak=0;
        draw(); },
      sug(b){ S.major[b.dataset.k]=b.dataset.w; save(); draw(); const el=$(`[data-k="${b.dataset.k}"]`); if(el) el.scrollIntoView({block:"center"}); },
      todeck(){ let d=S.decks.find(x=>x.preset==="major-mine");
        if(!d){ d={id:uid(), name:"Major tablom (00–99)", fl:"", bl:"tr", reverse:true, created:Date.now(), icon:"🔣", preset:"major-mine"}; S.decks.push(d); }
        let n=0; for(const k of pairs()){ const v=S.major[k]; if(!v || majorCode(v)!==k) continue;
          const c=S.cards.find(x=>x.dk===d.id && x.f===k); if(c){ if(c.b!==v){ c.b=v; } } else { S.cards.push({id:uid(), dk:d.id, f:k, b:v, h:"", x:"", img:"", side:"f", r:[null,null], created:Date.now()+n}); n++; } }
        save(); toast(n+" yeni kart"); location.hash="#/deste/"+d.id; } });
    const mi=$("#mi"); if(mi){ mi.focus(); mi.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); ACT.check(); } }); }
    $$("#mt input").forEach(el=>el.addEventListener("change",()=>{ const k=el.dataset.k, v=el.value.trim(); if(v) S.major[k]=v.slice(0,40); else delete S.major[k]; save();
      const ok=v&&majorCode(v)===k, m=el.nextElementSibling; m.className="mok "+(v?(ok?"ok":"no"):""); m.textContent=v?(ok?"✓":"✗ "+(majorCode(v)||"–")):""; }));
  }
  draw();
}

/* ============ KARTLAR MODÜLÜ ============ */
const H = {S:()=>S, save:()=>save(), view:(h,a)=>view(h,a), $, $$, esc, toast, uid, shuffle, todayKey, norm, lev, DAY, router:()=>router(), markActive:()=>markActive(), exportBackup:()=>exportBackup(),
  planTask:()=>{ const pd=planDayInfo(); return pd?{icon:"📅", title:"6 haftalık plan · "+pd.day+". gün", sub:pd.task, mins:pd.doneToday?0:10, href:"#/plan", done:!!pd.doneToday}:null; }};
routes.unshift(...installCards(H), ...installEnglish(H), ...installBlurt(H), ...installCoach(H), ...installRooms(H));

/* ============ BAŞLAT ============ */
renderStreak();
router();
(async()=>{
  try{
    if(load.broken){ const k=(await SAFE.keys())[0]; if(k){ S=fix(JSON.parse(await SAFE.get(k))); save(); renderStreak(); router(); alert("Kayıt dosyası bozulmuştu. "+k+" tarihli otomatik kopyan geri yüklendi."); } else alert("Kayıt dosyası okunamadı. Varsa Saray sayfasından yedeğini yükle."); }
    if(S.cards.length || S.palaces.length || S.revlog.length){ SAFE.persist(); await SAFE.daily(todayKey(), JSON.stringify(S)); }
  }catch(e){}
})();
if("serviceWorker" in navigator && (location.protocol==="https:" || location.hostname==="localhost")){
  navigator.serviceWorker.register("sw.js").then(()=>{ if(S.rem.notify) registerPeriodic(); }).catch(()=>{});
}
syncReminders();
})();
