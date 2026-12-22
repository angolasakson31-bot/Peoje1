/* İngilizce merkezi: seviye testi, seviye desteleri, dinle-yaz (dikte), cümlede boşluk, eşleştirme, telaffuz.
   app.js tarafından installEnglish(H) ile kurulur; kart yardımcıları H.cards üzerinden gelir. */
window.installEnglish = function(H){
"use strict";
const {$, $$, esc, toast, shuffle} = H;
const S = () => H.S();
const save = () => H.save();
const view = (h,a) => H.view(h,a);
const C = () => H.cards;

const LEVELS = [["A1","en-core"],["A2","en-a2"],["B1","en-b1"],["B2","en-b2"]];
const EXTRA = ["en-phrases","en-irregular"];
const preset = id => DATA.presets.find(p=>p.id===id);
const deckOf = id => S().decks.find(d=>d.preset===id);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const say = (t,rate) => C().speak(t,"en",rate);
const enS = () => (S().en = S().en || {});

/* ---- kelime havuzu: önce çalıştığın İngilizce kartlar, yetmezse A1 ---- */
function pool(opts={}){
  const out=[], seen=new Set();
  const push=(o)=>{ const k=o.f.toLowerCase(); if(!o.f||!o.b||seen.has(k)) return; seen.add(k); out.push(o); };
  const decks=S().decks.filter(d=>d.fl==="en" && d.bl!=="en");
  const cards=S().cards.filter(c=>!c.t && decks.some(d=>d.id===c.dk));
  const studied=cards.filter(c=>c.r && c.r[0]), fresh=cards.filter(c=>!(c.r && c.r[0]));
  for(const c of shuffle(studied)) push({f:c.f,b:c.b,x:c.x||"",cid:c.id});
  if(out.length<(opts.min||12)) for(const c of shuffle(fresh).slice(0,30)) push({f:c.f,b:c.b,x:c.x||""});
  if(out.length<(opts.min||12)) for(const c of shuffle(preset("en-core").cards.slice(0,150))) push({f:c.f,b:c.b,x:c.x||""});
  return out.filter(o=>!opts.filter || opts.filter(o));
}
/* yanlış yapılan, kartı olan kelimeleri bugünkü tekrara çek */
function bringForward(missed){
  enS().last=Date.now(); save();   // öğrenme koçu: bugün İngilizce pratik yapıldı
  let n=0; for(const it of missed){ if(!it.cid) continue; const c=S().cards.find(x=>x.id===it.cid); if(c && c.r && c.r[0] && c.r[0].due>Date.now()){ c.r[0].due=Date.now(); n++; } }
  if(n) save(); return n;
}

/* ================= MERKEZ ================= */
function hub(){
  const lv=enS().level;
  const learned = id => { const d=deckOf(id); if(!d) return null; const cs=C().deckCards(d.id); return {d, n:cs.length, k:cs.filter(c=>c.r && c.r[0] && !c.r[0].lf && c.r[0].s>=1).length}; };
  const rec = lv ? LEVELS[recIdx(lv.level)] : null;
  const row = (id, lab) => { const p=preset(id); if(!p) return ""; const L=learned(id); const isRec=rec && rec[1]===id;
    return `<div class="card en-lv ${isRec?"rec":""}"><div class="spread"><h3 style="margin:0">${lab?`<span class="lvl">${lab}</span> `:esc(p.icon)+" "}${esc(p.name.replace(/^İngilizce:?\s*(A1|A2|B1|B2)?:?\s*/,""))}</h3>${isRec?`<span class="tag" style="color:var(--gold)">Önerilen</span>`:""}</div>
      ${L?`<div class="progress" style="margin:10px 0 6px"><i style="width:${L.n?Math.round(L.k/L.n*100):0}%"></i></div><small class="muted">${L.k}/${L.n} kelime öğrenildi</small>
        <div class="row" style="margin-top:8px"><a class="btn small primary" style="flex:1" href="#/calis/${L.d.id}">▶ Çalış</a><a class="btn small" style="flex:1" href="#/deste/${L.d.id}">Deste</a></div>`
      :`<p class="muted" style="margin:.4em 0 8px;font-size:.9rem">${p.cards.length} kart · ${esc(p.desc)}</p><button class="btn small block ${isRec?"primary":""}" data-act="add" data-id="${id}">+ Ekle</button>`}</div>`; };
  view(`<a href="#/kartlar" class="muted">← Kartlar</a><h1>🇬🇧 İngilizce</h1>
    <section class="card hero"><div class="kicker">${lv?"Seviyen":"Nereden başlamalı?"}</div>
      ${lv?`<h2 style="margin:.2em 0">${lv.level==="0"?"Başlangıç":"≈ "+lv.level}</h2><p class="muted" style="margin-top:0">${new Date(lv.at).toLocaleDateString("tr-TR")} tarihli test · ${LEVELS.map(([L])=>lv.sc&&lv.sc[L]!=null?`${L}: %${lv.sc[L]}`:"").filter(Boolean).join(" · ")}</p>
        <a class="btn block" href="#/ingilizce/test">Testi tekrarla</a>`
      :`<h2 style="margin:.2em 0">3 dakikalık seviye testi</h2><p class="muted" style="margin-top:0">A1'den B2'ye kelime bilgini ölçer, sana uygun desteyi önerir ve bildiğin kelimeleri atlar.</p>
        <a class="btn primary block" href="#/ingilizce/test">▶ Seviyemi ölç</a>`}</section>
    <h2>Pratik</h2>
    <div class="grid2 en-modes">
      <a class="card tap" href="#/ingilizce/dikte"><div class="big-ico">🎧</div><b>Dinle-yaz</b><small>Duyduğunu yaz (dikte)</small></a>
      <a class="card tap" href="#/ingilizce/bosluk"><div class="big-ico">✍️</div><b>Cümlede boşluk</b><small>Kelimeyi bağlamda üret</small></a>
      <a class="card tap" href="#/ingilizce/eslestir"><div class="big-ico">🔗</div><b>Eşleştir</b><small>Hızlı kelime–anlam</small></a>
      ${SR?`<a class="card tap" href="#/ingilizce/telaffuz"><div class="big-ico">🎤</div><b>Telaffuz</b><small>Söyle, tanısın</small></a>`
        :`<a class="card tap" href="#/ingilizce/dikte/cumle"><div class="big-ico">🗣️</div><b>Cümle dikte</b><small>Tüm cümleyi yaz</small></a>`}
    </div>
    <p class="muted" style="font-size:.88rem">Pratikler önce senin çalıştığın kelimeleri kullanır. Yanlış yaptığın kelimeler bugünkü kart tekrarına eklenir.</p>
    <h2>Seviye desteleri</h2>
    ${LEVELS.map(([L,id])=>row(id,L)).join("")}
    ${EXTRA.map(id=>row(id)).join("")}
    <div class="card"><h3>Bilimsel olarak en verimli yol</h3><ul class="muted" style="margin:.3em 0 0;padding-left:1.2em;font-size:.92rem">
      <li>Her gün 10–15 yeni kelime + tekrarlar (aralıklı tekrar). Az ama her gün.</li>
      <li>Kelimeyi hem İngilizce→Türkçe hem Türkçe→İngilizce çalış: üretmek, tanımaktan daha kalıcıdır.</li>
      <li>Zor kelimelerde <a href="#/ders/14">anahtar kelime yöntemi</a> kullan.</li>
      <li>Haftada birkaç kez dinle-yaz ve cümlede boşluk yap: kelimeyi seste ve bağlamda tanırsın.</li>
      <li>Kalıp cümleleri sesli tekrarla (gölgeleme): hazır kalıplar konuşurken cümle kurma yükünü azaltır.</li></ul></div>`,
  { add(b){ const {d,n}=C().addPreset(preset(b.dataset.id)); markKnown(d); toast(n+" kart eklendi"); hub(); } });
}
const recIdx = level => level==="0" ? 0 : Math.min(3, LEVELS.findIndex(x=>x[0]===level)+1);
/* seviye testinde bilinen kelimeleri yeni eklenen destede "biliniyor" işaretle */
function markKnown(d){
  const known=new Set((enS().known||[]).map(x=>x.toLowerCase())); if(!known.size) return 0; let n=0;
  for(const c of C().deckCards(d.id)) if(!(c.r&&c.r[0]) && known.has(c.f.toLowerCase())){ c.r=c.r||[]; c.r[0]=FSRS.next(null,4,Date.now(),C().cfg().ret).st; n++; }
  if(n){ save(); toast(n+" bildiğin kelime atlandı"); } return n;
}

/* ================= SEVİYE TESTİ ================= */
function levelTest(){
  const PER=8; let li=0, qi=0, qs=[], sc={}, right=[], wrongN=0;
  function build(){ const p=preset(LEVELS[li][1]); const cs=shuffle(p.cards.filter(c=>c.f.split(" ").length<=2)).slice(0,PER);
    qs=cs.map(c=>{ const others=shuffle(p.cards.filter(o=>o.b!==c.b)).slice(0,3).map(o=>o.b); return {c, opts:shuffle([c.b,...others])}; }); qi=0; wrongN=0; }
  function q(){
    const {c,opts}=qs[qi]; const total=LEVELS.length*PER, done=li*PER+qi;
    view(`<a href="#/ingilizce" class="muted">← İngilizce</a>
      <div class="spread" style="margin-top:8px"><span class="tag">${LEVELS[li][0]}</span><small class="muted">${qi+1}/${PER}</small></div>
      <div class="progress" style="margin:10px 0 14px"><i style="width:${done/total*100}%"></i></div>
      <div class="flash"><div class="q-text">${esc(c.f)}</div>${C().canSpeak?`<button class="btn icon-btn ghost" data-act="sp" aria-label="Sesli oku">🔊</button>`:""}</div>
      <div class="opts">${opts.map((o,i)=>`<button class="btn block opt" data-act="a" data-i="${i}">${esc(o)}</button>`).join("")}
      <button class="btn ghost block" data-act="a" data-i="-1">Bilmiyorum</button></div>
      <p class="muted center" style="font-size:.85rem">Tahmin etme — bilmiyorsan "Bilmiyorum" de. Sonuç daha doğru çıkar.</p>`,
    { sp(){ say(c.f); }, a(b){ const i=+b.dataset.i; const ok=i>=0 && opts[i]===c.b;
        if(ok) right.push(c.f); else wrongN++;
        $$(".opt").forEach((el,k)=>{ el.disabled=true; if(opts[k]===c.b) el.classList.add("ok"); else if(k===i) el.classList.add("no"); });
        setTimeout(next, ok?350:900); } });
    if(C().cfg().audio) say(c.f);
  }
  function next(){
    qi++;
    if(wrongN>PER/2 || qi>=PER){ sc[LEVELS[li][0]]=Math.round((qi-wrongN)/PER*100);   // erken biten seviyede cevaplanmayanlar yanlış sayılır
      if(sc[LEVELS[li][0]]<50 || li===LEVELS.length-1) return result(); li++; build(); }
    q();
  }
  function result(){
    let level="0"; for(const [L] of LEVELS){ if(sc[L]!=null && sc[L]>=70) level=L; else break; }
    const e=enS(); e.level={level, at:Date.now(), sc}; e.known=Array.from(new Set([...(e.known||[]), ...right])).slice(-400);
    let marked=0; for(const [,id] of LEVELS){ const d=deckOf(id); if(d) marked+=markKnown(d)||0; } save();
    const idx=recIdx(level), rec=LEVELS[idx], rp=preset(rec[1]), have=deckOf(rec[1]);
    view(`<div class="stage" style="min-height:auto"><div class="big">🎯</div><h2>${level==="0"?"Başlangıç seviyesi":"Kelime seviyen ≈ "+level}</h2>
      <p class="muted">${LEVELS.map(([L])=>sc[L]!=null?`${L}: %${sc[L]}`:"").filter(Boolean).join(" · ")}</p></div>
      <div class="card"><b>Önerim:</b> <span>${esc(rp.name)}</span><p class="muted" style="margin:.4em 0 10px">${idx===3&&level==="B2"?"B2'yi de iyi biliyorsun: kalıp cümleler ve kendi okuduğun metinlerden kart yapmaya geç.":"Bu seviye, bilmediğin ama en sık karşılaşacağın kelimeleri içerir."} Testte bildiğin ${right.length} kelime, desteyi eklediğinde otomatik atlanır.</p>
      ${have?`<a class="btn primary block" href="#/calis/${have.id}">▶ Çalışmaya başla</a>`:`<button class="btn primary block" data-act="add">+ Desteyi ekle ve başla</button>`}</div>
      <p class="muted" style="font-size:.85rem">Not: Bu hızlı bir kelime bilgisi tahminidir (dinleme, konuşma ve dilbilgisini ölçmez).</p>
      <a class="btn block" href="#/ingilizce">İngilizce merkezine dön</a>`,
    { add(){ const {d}=C().addPreset(rp); markKnown(d); location.hash="#/calis/"+d.id; } });
  }
  build(); q();
}

/* ================= DİNLE-YAZ (DİKTE) ================= */
function dictation(kind){
  if(!C().canSpeak){ view(`<a href="#/ingilizce" class="muted">← İngilizce</a><h1>Dinle-yaz</h1><p>Bu tarayıcı sesli okumayı desteklemiyor. Chrome veya Safari'de dene.</p>`); return; }
  const sent = kind==="cumle";
  const items=shuffle(pool({filter:o=>sent?o.x && o.x.split(" ").length<=12:true})).slice(0,10);
  run({ title: sent?"Cümle dikte":"Dinle-yaz", items,
    target: it=>sent?it.x:it.f,
    prompt: (it)=>`<p class="muted">Dinle ve ${sent?"cümlenin tamamını":"kelimeyi"} yaz.</p>
      <div class="row" style="justify-content:center"><button class="btn primary" data-act="play">🔊 Dinle</button><button class="btn" data-act="slow">🐢 Yavaş</button></div>`,
    onShow: it=>say(sent?it.x:it.f),
    acts: it=>({ play(){ say(sent?it.x:it.f); }, slow(){ say(sent?it.x:it.f,.55); } }),
    reveal: it=>`<div class="a-text">${esc(sent?it.x:it.f)}</div><p class="muted">${esc(it.b)}</p>`,
    check: (v,it)=> sent ? sentOk(v,it.x) : C().answerOk(v,it.f),
  });
}
function sentOk(v,x){ const a=C().aNorm(v).split(" ").filter(Boolean), b=C().aNorm(x).split(" ").filter(Boolean);
  if(!a.length) return false; let hit=0; const bb=b.slice(); for(const w of a){ const k=bb.findIndex(z=>z===w || (z.length>4 && H.lev(z,w)<=1)); if(k>=0){ hit++; bb.splice(k,1); } }
  return hit/Math.max(a.length,b.length) >= .85; }

/* ================= CÜMLEDE BOŞLUK ================= */
function blankOf(it){
  if(!it.x || it.f.includes(" ")) return null;
  const w=it.f.toLowerCase(), stem=w.length>4 ? w.replace(/(e|y)$/,"") : w;
  const toks=it.x.match(/[A-Za-z']+/g)||[];
  const tok=toks.find(t=>t.toLowerCase()===w) || toks.find(t=>t.toLowerCase().startsWith(stem) && t.length<=w.length+4);
  if(!tok) return null;
  return {ans:tok, html:esc(it.x).replace(new RegExp("\\b"+tok+"\\b"), `<span class="cloze">${tok[0]}${"_".repeat(Math.max(2,tok.length-1))}</span>`)};
}
function sentenceCloze(){
  const items=shuffle(pool({min:25, filter:o=>!!blankOf(o)})).slice(0,10).map(o=>Object.assign(o,{bl:blankOf(o)}));
  run({ title:"Cümlede boşluk", items,
    target: it=>it.bl.ans,
    prompt: it=>`<div class="cz" style="font-size:1.2rem">${it.bl.html}</div><p class="muted">İpucu: <b>${esc(it.b)}</b> (${esc(it.f)} kelimesinin uygun hâli)</p>`,
    reveal: it=>`<div class="cz" style="font-size:1.1rem">${esc(it.x).replace(new RegExp("\\b"+it.bl.ans+"\\b"),`<span class="cloze on">${esc(it.bl.ans)}</span>`)}</div>`,
    onReveal: it=>say(it.x),
    check: (v,it)=> C().aNorm(v)===C().aNorm(it.bl.ans) || (it.bl.ans.length>5 && H.lev(C().aNorm(v),C().aNorm(it.bl.ans))<=1),
  });
}

/* ================= TELAFFUZ ================= */
function pronounce(){
  if(!SR){ view(`<a href="#/ingilizce" class="muted">← İngilizce</a><h1>Telaffuz</h1><p>Bu tarayıcı konuşma tanımayı desteklemiyor (Chrome'da çalışır).</p>`); return; }
  const items=shuffle(pool()).slice(0,10); let i=0, ok=0, rec=null; const missed=[];
  function q(msg){
    const it=items[i]; if(!it) return done();
    view(`<a href="#/ingilizce" class="muted">← İngilizce</a><div class="spread" style="margin-top:8px"><h1 style="margin:0">Telaffuz</h1><small class="muted">${i+1}/${items.length}</small></div>
      <div class="flash"><div class="q-text">${esc(it.f)}</div><p class="muted">${esc(it.b)}</p></div>
      <div class="row"><button class="btn" data-act="hear">🔊 Önce dinle</button><button class="btn primary" style="flex:1" data-act="talk">🎤 Söyle</button></div>
      <p id="pr" class="center" style="min-height:2em">${msg||""}</p><button class="btn ghost block" data-act="skip">Geç →</button>`,
    { hear(){ say(it.f); }, skip(){ missed.push(it); i++; q(); },
      talk(){ try{ if(rec) rec.abort(); rec=new SR(); rec.lang="en-US"; rec.maxAlternatives=5; rec.interimResults=false;
        $("#pr").textContent="Dinliyorum…";
        rec.onresult=e=>{ const alts=Array.from(e.results[0]).map(a=>a.transcript); const hit=alts.some(a=>C().aNorm(a).includes(C().aNorm(it.f)));
          if(hit){ ok++; i++; toast("✓ Harika"); q(); } else { $("#pr").innerHTML=`Duyduğum: <b>${esc(alts[0]||"—")}</b> · tekrar dene`; } };
        rec.onerror=e=>{ $("#pr").textContent = e.error==="not-allowed"?"Mikrofon izni gerekli.":"Duyamadım, tekrar dene."; };
        rec.start(); }catch(e){ $("#pr").textContent="Mikrofon başlatılamadı."; } } });
  }
  function done(){ const n=bringForward(missed); view(`<div class="stage" style="min-height:auto"><div class="big">🎤</div><h2>${ok}/${items.length} doğru telaffuz</h2>${n?`<p class="muted">${n} kelime bugünkü tekrara eklendi.</p>`:""}</div>
    <button class="btn primary block" data-act="again">Yeniden</button><a class="btn block" style="margin-top:10px" href="#/ingilizce">İngilizce merkezi</a>`,{ again(){ pronounce(); } }); }
  q();
}

/* ================= EŞLEŞTİR ================= */
function match(){
  const all=shuffle(pool({min:15})).slice(0,15); let round=0, t0=Date.now(), errs=0; const missed=new Set();
  function draw(){
    const set=all.slice(round*5, round*5+5); if(set.length<2) return done();
    const L=shuffle(set.map((o,i)=>({i,t:o.f}))), R=shuffle(set.map((o,i)=>({i,t:o.b}))); let sel=null, left=set.length;
    view(`<a href="#/ingilizce" class="muted">← İngilizce</a><div class="spread" style="margin-top:8px"><h1 style="margin:0">Eşleştir</h1><small class="muted">Tur ${round+1}/${Math.ceil(all.length/5)} · hata ${errs}</small></div>
      <p class="muted">Bir İngilizce kelimeye, sonra anlamına dokun.</p>
      <div class="match"><div>${L.map(x=>`<button class="btn block mt" data-act="pick" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div>
      <div>${R.map(x=>`<button class="btn block mt" data-act="pick" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div></div>`,
    { pick(b){ if(b.disabled) return;
        if(!sel || sel.dataset.s===b.dataset.s){ if(sel) sel.classList.remove("sel"); sel=b; b.classList.add("sel"); if(b.dataset.s==="L" && C().cfg().audio) say(b.textContent); return; }
        if(sel.dataset.i===b.dataset.i){ [sel,b].forEach(x=>{ x.classList.remove("sel"); x.classList.add("ok"); x.disabled=true; }); sel=null; if(--left===0){ round++; setTimeout(draw,350); } }
        else { errs++; missed.add(set[+sel.dataset.i]); missed.add(set[+b.dataset.i]); const a=sel; [a,b].forEach(x=>x.classList.add("no")); setTimeout(()=>[a,b].forEach(x=>x.classList.remove("no","sel")),450); sel=null; } } });
  }
  function done(){ const sec=Math.round((Date.now()-t0)/1000), n=bringForward([...missed]); const best=enS().matchBest;
    const nb = !errs && (!best || sec<best); if(nb){ enS().matchBest=sec; save(); }
    view(`<div class="stage" style="min-height:auto"><div class="big">🔗</div><h2>${sec} sn · ${errs} hata</h2><p class="muted">${nb?"🏆 Yeni rekor (hatasız)!":best?`Hatasız rekorun: ${best} sn`:""}</p>${n?`<p class="muted">${n} kelime bugünkü tekrara eklendi.</p>`:""}</div>
      <button class="btn primary block" data-act="again">Yeniden</button><a class="btn block" style="margin-top:10px" href="#/ingilizce">İngilizce merkezi</a>`,{ again(){ match(); } }); }
  draw();
}

/* ================= ORTAK YAZMA OTURUMU ================= */
function run(o){
  const {items}=o; let i=0, ok=0, shown=false, last=null; const missed=[];
  if(!items.length){ view(`<a href="#/ingilizce" class="muted">← İngilizce</a><h1>${o.title}</h1><p class="muted">Yeterli kelime bulunamadı. Önce bir İngilizce deste ekle.</p><a class="btn primary block" href="#/ingilizce">İngilizce merkezi</a>`); return; }
  function draw(){
    const it=items[i]; if(!it) return done();
    view(`<a href="#/ingilizce" class="muted">← İngilizce</a><div class="spread" style="margin-top:8px"><h1 style="margin:0">${o.title}</h1><small class="muted">${i+1}/${items.length}</small></div>
      <div class="progress" style="margin:10px 0 14px"><i style="width:${i/items.length*100}%"></i></div>
      <div class="flash">${o.prompt(it)}
        ${shown?`<div class="flash-line"></div>${o.reveal(it)}<p class="typed ${last.ok?"ok":"no"}">${last.ok?"✓ Doğru":"✗ Senin cevabın"}: <b>${esc(last.v||"(boş)")}</b></p>`
          :`<input type="text" id="ans" placeholder="Yaz…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" style="margin-top:14px">`}</div>
      ${shown?`<button class="btn primary block" data-act="next">Devam →</button>`:`<button class="btn primary block" data-act="check">Kontrol et</button>`}`,
    Object.assign({ check(){ const v=$("#ans").value; last={v, ok:o.check(v,it)}; if(last.ok) ok++; else missed.push(it); shown=true; draw(); if(o.onReveal) o.onReveal(it); },
      next(){ i++; shown=false; draw(); } }, o.acts?o.acts(it):{}));
    const inp=$("#ans"); if(inp){ inp.focus(); inp.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); document.querySelector('[data-act="check"]').click(); } }); if(o.onShow) setTimeout(()=>o.onShow(it),250); }
    else { const nb=document.querySelector('[data-act="next"]'); if(nb) nb.focus(); }
  }
  function done(){ const n=bringForward(missed);
    view(`<div class="stage" style="min-height:auto"><div class="big">${ok===items.length?"🌟":"✓"}</div><h2>${ok}/${items.length} doğru</h2>${n?`<p class="muted">${n} kelime bugünkü kart tekrarına eklendi.</p>`:""}</div>
      ${missed.length?`<div class="card"><b>Tekrar bak:</b><ul style="margin:.4em 0 0;padding-left:1.2em">${missed.map(m=>`<li><b>${esc(o.target(m))}</b> — ${esc(m.b)}</li>`).join("")}</ul></div>`:""}
      <button class="btn primary block" data-act="again">Yeni tur</button><a class="btn block" style="margin-top:10px" href="#/ingilizce">İngilizce merkezi</a>`,
    { again(){ H.router(); } });
  }
  draw();
}

return [
  [/^#\/ingilizce$/, hub],
  [/^#\/ingilizce\/test$/, levelTest],
  [/^#\/ingilizce\/dikte$/, ()=>dictation("kelime")],
  [/^#\/ingilizce\/dikte\/cumle$/, ()=>dictation("cumle")],
  [/^#\/ingilizce\/bosluk$/, sentenceCloze],
  [/^#\/ingilizce\/eslestir$/, match],
  [/^#\/ingilizce\/telaffuz$/, pronounce],
];
};
