/* Kartlar: desteler, kart düzenleme, fotoğraflı kartlar, FSRS ile çalışma, istatistik.
   app.js tarafından installCards(H) ile kurulur; H ortak yardımcıları taşır. */
window.installCards = function(H){
"use strict";
const {$, $$, esc, toast, uid, shuffle, todayKey, norm, lev, DAY} = H;
const S = () => H.S();
const save = () => H.save();
const view = (h,a) => H.view(h,a);

/* ---------- veri yardımcıları ---------- */
const deckById = id => S().decks.find(d=>d.id===id);
const cardById = id => S().cards.find(c=>c.id===id);
const deckCards = id => S().cards.filter(c=>c.dk===id);
const cfg = () => S().cfg;
const LANGS = {"":"—", tr:"Türkçe", en:"İngilizce"};
const now = () => Date.now();
const todayStart = () => FSRS.startOfDay(now());
const newDoneToday = () => S().newDay[todayKey()] || 0;

/* kart türleri: temel (ön/arka), boşluk doldurma ({{...}}), fotoğrafta gizleme (bölgeler) */
const CLZ = /\{\{(.+?)\}\}/g;
const isMulti = c => c.t==="cloze" || c.t==="occ";
function clozeList(t){ const out=[]; String(t||"").replace(CLZ,(m,inner)=>{ const [a,h]=inner.split("::"); out.push({a:a.trim(), h:(h||"").trim()}); return m; }); return out; }
const clozePlain = t => String(t||"").replace(CLZ,(m,inner)=>inner.split("::")[0]);
function clozeHTML(t, k, reveal){ let i=-1; return esc(t).replace(CLZ,(m,inner)=>{ i++; const [a,h]=inner.split("::");
  if(i!==k) return a; return reveal ? `<span class="cloze on">${a}</span>` : `<span class="cloze">[${h||"…"}]</span>`; }); }
function dirsOf(c, d){
  if(c.t==="cloze") return clozeList(c.f).map((_,i)=>i);
  if(c.t==="occ") return (c.m||[]).map((_,i)=>i);
  return d && d.reverse ? [0,1] : [0];
}
const firstSt = c => (c.r||[]).find(Boolean) || null;
function eligibleNew(c, dir, deck){
  if(isMulti(c)) return !c.r[dir];
  if(dir===0) return !c.r[0];
  return deck && deck.reverse && c.r[0] && c.r[0].reps>0 && !c.r[1] && c.r[0].last < todayStart();
}
function stats(ids){
  const t=now(); let due=0, nw=0, learning=0, young=0, mature=0, total=0;
  for(const c of S().cards){ if(ids && !ids.includes(c.dk)) continue; const d=deckById(c.dk); if(!d) continue;
    for(const dir of dirsOf(c,d)){ const st=c.r[dir]; total++;
      if(!st){ if(eligibleNew(c,dir,d)) nw++; continue; }
      if(st.due<=t) due++;
      if(st.lf || st.s<1) learning++; else if(st.s>=21) mature++; else young++;
    } }
  const left=Math.max(0,cfg().newPerDay-newDoneToday());
  return {due, nw, newToday:Math.min(nw,left), learning, young, mature, total};
}
H.cardsToday = () => { const s=stats(null); return {due:s.due, nw:s.newToday, total:S().cards.length, decks:S().decks.length}; };

/* ---------- ses (tarayıcının kendi sesi) ---------- */
const canSpeak = "speechSynthesis" in window;
function speak(text, lang, rate){
  if(!canSpeak || !text || !lang || lang==="tr" && !cfg().audioTr) return;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(String(text).replace(/\(.*?\)/g,"").replace(/·/g,",")); u.lang = lang==="en"?"en-US":"tr-TR"; u.rate=rate||.92;
    const v=speechSynthesis.getVoices().find(v=>v.lang && v.lang.toLowerCase().startsWith(lang)); if(v) u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){}
}
if(canSpeak){ try{ speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged=()=>{}; }catch(e){} }

/* ---------- fotoğraflar ---------- */
const imgTag = (key, cls="card-img") => key ? `<img class="${cls}" data-img="${esc(key)}" alt="Kart fotoğrafı">` : "";
function hydrate(){ $$("img[data-img]").forEach(async el=>{ const u=await IMG.url(el.dataset.img); if(u) el.src=u; else el.remove(); }); }

/* ---------- cevap kontrolü ---------- */
const aNorm = s => norm(String(s||"").replace(/[^\p{L}\p{N}]+/gu," "));
function answerOk(given, expected){
  const g=aNorm(given); if(!g) return false;
  const base=String(expected||"");
  const alts=new Set([base, base.replace(/\(.*?\)/g,""), ...base.split(/[,;/]|\bveya\b|\bor\b/).map(x=>x.replace(/\(.*?\)/g,""))].map(aNorm).filter(Boolean));
  for(const a of alts){ const tol=a.length>=12?2:a.length>=5?1:0; if(g===a || lev(g,a)<=tol) return true; }
  return false;
}

/* ---------- ayrıştırma (toplu ekleme) ---------- */
function parseBulk(text){
  const lines=String(text).split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  return lines.map(l=>{
    let p = l.includes("\t") ? l.split("\t") : l.includes(";") ? l.split(";") : l.includes("|") ? l.split("|")
      : / [-–=] /.test(l) ? l.split(/ [-–=] /) : l.includes(",") ? [l.slice(0,l.indexOf(",")), l.slice(l.indexOf(",")+1)] : [l];
    p=p.map(x=>x.trim());
    if(/\{\{.+?\}\}/.test(l)) return {t:"cloze", f:(l.includes("\t")?l.split("\t")[0]:l).trim(), b:(l.includes("\t")?l.split("\t")[1]||"":"").trim()};
    return {f:p[0]||"", b:p[1]||"", h:p[2]||"", x:p[3]||""};
  }).filter(r=>r.f && (r.b || r.t==="cloze"));
}

/* ---------- deste işlemleri ---------- */
function newDeck(o){ const d=Object.assign({id:uid(), name:"Yeni deste", fl:"", bl:"", reverse:false, created:now(), icon:"🗂️"}, o); S().decks.push(d); return d; }
function addCard(dk, o){ const c={id:uid(), dk, f:o.f||"", b:o.b||"", h:o.h||"", x:o.x||"", img:o.img||"", side:o.side||"f", r:[], created:now()+S().cards.length};
  if(o.t==="cloze"||o.t==="occ") c.t=o.t; if(o.t==="occ" && Array.isArray(o.m)) c.m=o.m; S().cards.push(c); return c; }
async function deleteCard(c){ if(c.img) await IMG.del(c.img).catch(()=>{}); S().cards=S().cards.filter(x=>x.id!==c.id); }
function addPreset(p){
  let d=S().decks.find(x=>x.preset===p.id);
  if(!d) d=newDeck({name:p.name, fl:p.fl, bl:p.bl, reverse:p.reverse, preset:p.id, icon:p.icon});
  const have=new Set(deckCards(d.id).map(c=>c.f.toLowerCase()));
  let n=0; for(const c of p.cards){ if(have.has(c.f.toLowerCase())) continue; addCard(d.id,c); n++; }
  save(); return {d,n};
}

/* ================= KARTLAR ANA SAYFA ================= */
function home(){
  const st=stats(null), decks=S().decks;
  const forecast=Array.from({length:7},(_,i)=>{ const a=todayStart()+i*DAY, b=a+DAY; let n=0;
    for(const c of S().cards) for(const r of c.r) if(r && (i===0 ? r.due<b : r.due>=a && r.due<b)) n++; return n; });
  const log=S().revlog, t0=todayStart();
  const perDay=Array.from({length:14},(_,i)=>{ const a=t0-(13-i)*DAY; return log.filter(l=>l.t>=a && l.t<a+DAY).length; });
  const rev30=log.filter(l=>l.k===1 && l.t>=t0-30*DAY), ret=rev30.length?Math.round(rev30.filter(l=>l.g>1).length/rev30.length*100):null;
  view(`<div class="spread"><h1>Kartlar</h1><div class="row" style="margin:0"><a class="btn small" href="#/ingilizce">🇬🇧 İngilizce</a><a class="btn small" href="#/kartlar/hazir">📚 Hazır</a></div></div>
    ${decks.length?`<section class="card hero">
      <div class="kicker">Bugün</div>
      <h2 style="margin:.2em 0">${st.due} tekrar · ${st.newToday} yeni</h2>
      <p class="muted" style="margin-top:0">${st.due+st.newToday?`Tahmini süre: ~${Math.max(1,Math.round((st.due*8+st.newToday*25)/60))} dk. Tüm destelerin karışık sorulur.`:"Bugünlük her şey bitti 🎉 Yarın yeni tekrarlar gelecek."}</p>
      <a class="btn primary block ${st.due+st.newToday?"":"disabled"}" href="#/calis">▶ Tümünü çalış</a>
    </section>`:`<section class="card hero"><div class="kicker">Kartlarla öğren</div><h2>Ne öğrenmek istiyorsun?</h2>
      <p>Kartlar, <b>kendini test etme</b> ve <b>aralıklı tekrar</b> ile çalışır: Uygulama her kartı tam unutmak üzereyken sorar. Hazır bir desteyle başla ya da kendi desteni kur.</p>
      <a class="btn primary block" href="#/kartlar/hazir">📚 Hazır destelere göz at</a>
      <button class="btn block" style="margin-top:10px" data-act="nd">+ Kendi desteni oluştur</button>
      <p class="muted" style="font-size:.9rem;margin-bottom:0">Nasıl çalışır? <a href="#/ders/11">Ders: Kartlar ve akıllı tekrar</a></p></section>`}

    ${decks.map(d=>{ const s=stats([d.id]); return `<a class="card tap deck-row" href="#/deste/${d.id}">
      <div class="deck-ico">${esc(d.icon||"🗂️")}</div>
      <div style="flex:1;min-width:0"><h3 style="margin:0;overflow-wrap:anywhere">${esc(d.name)}</h3><small>${deckCards(d.id).length} kart</small></div>
      <div class="deck-counts"><span class="c-due" title="Tekrar">${s.due}</span><span class="c-new" title="Yeni">${Math.min(s.nw, Math.max(0,cfg().newPerDay-newDoneToday()))}</span></div></a>`; }).join("")}

    ${decks.length?`<div class="row" style="margin:4px 0 18px"><button class="btn" style="flex:1" data-act="nd">+ Yeni deste</button>
      <label class="btn" style="margin:0;flex:1">⬆ İçe aktar<input type="file" id="impdeck" accept=".json,.txt,.csv,.tsv,application/json,text/plain" hidden></label></div>

    <h2>İstatistik</h2>
    <div class="grid2">
      <div class="card stat"><b>${st.total}</b><small>Toplam kart yüzü</small></div>
      <div class="card stat"><b>${st.mature}</b><small>Olgun (≥21 gün kararlı)</small></div>
      <div class="card stat"><b>${ret??"–"}${ret!==null?"%":""}</b><small>Gerçek hatırlama (30 gün)</small></div>
      <div class="card stat"><b>${log.filter(l=>l.t>=t0).length}</b><small>Bugünkü tekrar</small></div>
    </div>
    <div class="card" style="margin-top:12px"><h3>Önümüzdeki 7 gün</h3>${bars(forecast,["Bugün","Yarın","+2","+3","+4","+5","+6"],"var(--gold)")}</div>
    <div class="card"><h3>Son 14 gün</h3>${bars(perDay,perDay.map((_,i)=>i===13?"Bugün":""),"var(--teal)")}</div>
    ${settingsBox()}`:settingsBox()}`,
  { nd(){ const n=prompt("Destenin adı (örn. İngilizce kelimeler, Anatomi, Profil kataloğu):"); if(!n) return; const d=newDeck({name:n.trim().slice(0,60)}); save(); location.hash="#/deste/"+d.id; },
    ...settingsActs() });
  const imp=$("#impdeck"); if(imp) imp.addEventListener("change", e=>importDeckFile(e.target.files[0]));
}
function bars(vals, labels, color){
  const W=320,H=120,pad=18,mx=Math.max(1,...vals),bw=(W-pad*2)/vals.length;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Çubuk grafik">${vals.map((v,i)=>{ const h=(H-pad*2)*v/mx, x=pad+i*bw+3, y=H-pad-h;
    return `<rect x="${x}" y="${y}" width="${bw-6}" height="${Math.max(h,v?2:0)}" rx="3" fill="${color}"><title>${v}</title></rect>${v?`<text x="${x+(bw-6)/2}" y="${y-3}" text-anchor="middle" font-size="9" fill="#efeaf9">${v}</text>`:""}<text x="${x+(bw-6)/2}" y="${H-4}" text-anchor="middle" font-size="8" fill="#a8a3c7">${esc(labels[i]||"")}</text>`; }).join("")}</svg>`;
}
function settingsBox(){
  const c=cfg();
  const chips=(act,vals,cur,fmt)=>`<div class="chips">${vals.map(v=>`<button class="chip ${cur===v?"on":""}" data-act="${act}" data-v="${v}">${fmt?fmt(v):v}</button>`).join("")}</div>`;
  return `<details style="margin-top:14px"><summary>⚙️ Çalışma ayarları</summary>
    <label>Günde en fazla yeni kart</label>${chips("snew",[5,10,15,20,30,50],c.newPerDay)}
    <p class="muted" style="font-size:.85rem">Her yeni kart önümüzdeki haftalarda ~5–10 tekrar getirir. Az ama her gün.</p>
    <label>Hedef hatırlama oranı</label>${chips("sret",[0.85,0.9,0.95],c.ret,v=>"%"+Math.round(v*100))}
    <p class="muted" style="font-size:.85rem">%90 önerilir. %95 daha az unutma ama ~2 kat daha fazla tekrar demek.</p>
    <label>Cevap verme</label>${chips("smode",["show","type"],c.mode,v=>v==="show"?"Göster ve değerlendir":"Yazarak cevapla")}
    <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" data-set="audio" ${c.audio?"checked":""} style="width:22px;height:22px"> İngilizceyi sesli oku</label>
    <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" data-set="intro" ${c.intro?"checked":""} style="width:22px;height:22px"> Yeni kartı önce tanıt, sonra sor</label>
    <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" data-set="mix" ${c.mix?"checked":""} style="width:22px;height:22px"> Desteleri karıştır (önerilir)</label>
  </details>`;
}
function settingsActs(){
  setTimeout(()=>$$("[data-set]").forEach(el=>el.addEventListener("change",()=>{ cfg()[el.dataset.set]=el.checked; save(); })),0);
  const set=(k,v)=>{ cfg()[k]=v; save(); const open=$("details[open]")!=null; H.router(); if(open){ const d=$$("details").pop(); if(d){ d.open=true; } } };
  return { snew(b){ set("newPerDay",+b.dataset.v); }, sret(b){ set("ret",+b.dataset.v); }, smode(b){ set("mode",b.dataset.v); } };
}

/* ================= HAZIR DESTELER ================= */
function presets(){
  view(`<a href="#/kartlar" class="muted">← Kartlar</a><h1>Hazır desteler</h1>
    <p class="muted">Eklediğin deste senin olur: kart ekleyip çıkarabilir, ipucu ve fotoğraf ekleyebilirsin.</p>
    ${DATA.presets.map(p=>{ const d=S().decks.find(x=>x.preset===p.id); return `<div class="card">
      <div class="spread"><h3 style="margin:0">${esc(p.icon)} ${esc(p.name)}</h3><span class="tag">${p.cards.length} kart</span></div>
      <p class="muted" style="margin-bottom:10px">${esc(p.desc)}</p>
      ${d?`<a class="btn block" href="#/deste/${d.id}">✓ Eklendi — aç</a>`:`<button class="btn primary block" data-act="add" data-id="${p.id}">+ Desteme ekle</button>`}
    </div>`; }).join("")}
    <div class="card"><h3>Kendi kartlarını yapmak daha etkili</h3><p class="muted" style="margin:0">Kendi seçtiğin, kendi cümlenle yazdığın kartlar daha iyi hatırlanır (üretme etkisi). Excel'den iki sütunu kopyalayıp <b>Toplu ekle</b>'ye yapıştırarak saniyeler içinde deste kurabilirsin.</p></div>`,
  { add(b){ const p=DATA.presets.find(x=>x.id===b.dataset.id); const {d,n}=addPreset(p); toast(n+" kart eklendi"); location.hash="#/deste/"+d.id; } });
}

/* ================= DESTE ================= */
function deck(id){
  const d=deckById(id); if(!d){ location.hash="#/kartlar"; return; }
  const cs=deckCards(id), s=stats([id]); let q="", limit=100;
  const row=c=>{ const st=firstSt(c); const due=c.r.filter(Boolean).reduce((m,r)=>Math.min(m,r.due),Infinity);
    const fD = c.t==="cloze" ? "🧩 "+clozeHTML(c.f,-1) : c.t==="occ" ? `🖼️ ${esc(c.f)||"Fotoğrafta gizleme"}` : (esc(c.f)||"<i class='muted'>(fotoğraf)</i>");
    const bD = c.t==="cloze" ? `${clozeList(c.f).length} boşluk` : c.t==="occ" ? `${(c.m||[]).length} bölge` : esc(c.b);
    return `<a class="card-row" href="#/kart/${c.id}">${c.img?`<span class="thumb">${imgTag(c.img,"thumb-img")}</span>`:""}
    <span class="cr-f">${fD}</span><span class="cr-b">${bD}</span>
    <small class="cr-d">${!st?"yeni":due<=now()?"bugün":Math.max(1,Math.round((due-now())/DAY))+" g"}</small></a>`; };
  const list=()=>{ const f=aNorm(q); const arr=f?cs.filter(c=>aNorm(c.f+" "+c.b+" "+c.h).includes(f)):cs;
    $("#clist").innerHTML = arr.slice(0,limit).map(row).join("") + (arr.length>limit?`<button class="btn block" data-act="more">Daha fazla göster (${arr.length-limit})</button>`:"") + (arr.length?"":`<p class="muted">Kart yok.</p>`); hydrate(); };
  view(`<a href="#/kartlar" class="muted">← Kartlar</a>
    <div class="spread" style="margin-top:8px"><h1 style="margin:0;overflow-wrap:anywhere">${esc(d.icon||"")} ${esc(d.name)}</h1></div>
    <div class="grid4" style="margin:12px 0">
      <div class="mini"><b class="c-due">${s.due}</b><small>tekrar</small></div><div class="mini"><b class="c-new">${s.nw}</b><small>yeni</small></div>
      <div class="mini"><b>${s.young+s.learning}</b><small>öğreniliyor</small></div><div class="mini"><b>${s.mature}</b><small>olgun</small></div></div>
    ${(()=>{ const m=H.coach?H.coach.mastery([id]):null; return m&&m.total-m.nw?`<div style="margin:-4px 0 12px"><div class="spread"><small class="muted">Kalıcı öğrenildi</small><small><b>${m.kalici}</b>/${m.total}</small></div>${H.coach.masteryBar(m)}</div>`:""; })()}
    <a class="btn primary block ${s.due+Math.min(s.nw,Math.max(0,cfg().newPerDay-newDoneToday()))?"":"disabled"}" href="#/calis/${id}">▶ Bu desteyi çalış</a>
    <div class="row" style="margin:10px 0"><a class="btn small" style="flex:1" href="#/kart/yeni/${id}">+ Kart</a><a class="btn small" style="flex:1" href="#/deste/${id}/toplu">📋 Toplu</a><a class="btn small" style="flex:1" href="#/deste/${id}/foto">🖼️ Foto</a></div>
    ${s.due+s.nw===0 && cs.length?`<button class="btn ghost block small" data-act="cram">🔁 Ekstra pratik (zamanlamayı bozmadan)</button>`:""}
    <input type="text" id="q" placeholder="Kartlarda ara…" style="margin-top:12px" autocomplete="off">
    <div id="clist" style="margin-top:8px"></div>
    <details><summary>⚙️ Deste ayarları</summary>
      <label for="dn">Ad</label><input id="dn" type="text" value="${esc(d.name)}">
      <label for="di">Simge (emoji)</label><input id="di" type="text" value="${esc(d.icon||"")}" maxlength="4">
      <div class="grid2" style="gap:10px"><div><label for="dfl">Ön yüz dili</label><select id="dfl">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${d.fl===k?"selected":""}>${v}</option>`).join("")}</select></div>
      <div><label for="dbl">Arka yüz dili</label><select id="dbl">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${d.bl===k?"selected":""}>${v}</option>`).join("")}</select></div></div>
      <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" id="drev" ${d.reverse?"checked":""} style="width:22px;height:22px"> İki yönlü çalış (ön → arka öğrenildikten sonra arka → ön de sorulur)</label>
      <button class="btn primary block" data-act="dsave" style="margin-top:10px">Kaydet</button>
      <div class="row" style="margin-top:10px"><button class="btn small" data-act="exp">⬇ Dışa aktar</button><button class="btn small" data-act="reset">İlerlemeyi sıfırla</button><button class="btn small danger" data-act="ddel">Desteyi sil</button></div>
    </details>`,
  { more(){ limit+=200; list(); },
    cram(){ location.hash="#/calis/"+id+"/ekstra"; },
    dsave(){ d.name=($("#dn").value.trim()||d.name).slice(0,60); d.icon=$("#di").value.trim().slice(0,4); d.fl=$("#dfl").value; d.bl=$("#dbl").value; d.reverse=$("#drev").checked; save(); toast("Kaydedildi"); deck(id); },
    exp(){ exportDeck(d); },
    reset(){ if(confirm("Bu destedeki tüm kartların ilerlemesi silinsin mi? Kartlar kalır.")){ cs.forEach(c=>c.r=[]); save(); deck(id); } },
    async ddel(){ if(!confirm(`"${d.name}" ve içindeki ${cs.length} kart silinsin mi? Bu geri alınamaz.`)) return;
      for(const c of cs) if(c.img) await IMG.del(c.img).catch(()=>{});
      S().cards=S().cards.filter(c=>c.dk!==id); S().decks=S().decks.filter(x=>x.id!==id); save(); location.hash="#/kartlar"; } });
  $("#q").addEventListener("input",e=>{ q=e.target.value; limit=100; list(); });
  list();
}

/* ================= KART DÜZENLE ================= */
const TYPES = [["basic","🃏 Temel"],["cloze","🧩 Boşluk"],["occ","🖼️ Fotoğrafta gizle"]];
function editCard(cid, dkNew, tNew){
  const c = cid ? cardById(cid) : null; const dk = c ? c.dk : dkNew; const d=deckById(dk);
  if(!d || (cid && !c)){ location.hash="#/kartlar"; return; }
  let img = c ? c.img : "", newBlob=null, newUrl="", removed=false;
  const isEn = d.fl==="en" || d.bl==="en";
  const F = { t: c ? (c.t||"basic") : (tNew||"basic"), f:c?c.f:"", b:c?c.b:"", h:c?c.h:"", x:c?c.x:"", side:c?c.side:"f" };
  let masks = c && c.m ? c.m.map((m,i)=>Object.assign({},m,{ri:i})) : [];
  const grab = () => { for(const k of ["f","b","h","x"]){ const el=$("#e"+k); if(el) F[k]=el.value; } const sd=$("#eside"); if(sd) F.side=sd.value;
    $$("#mlist input[data-mi]").forEach(el=>{ const m=masks[+el.dataset.mi]; if(m) m.l=el.value; }); };
  const hasImg = () => !!(newBlob || (img && !removed));
  const prevImg = cls => newBlob ? `<img class="${cls}" src="${newUrl}" alt="Önizleme">` : (img && !removed ? imgTag(img,cls) : "");
  const st0 = c && firstSt(c);
  function render(){
    const t=F.t;
    const typeBar = c ? `<p class="muted">Tür: <b>${TYPES.find(x=>x[0]===t)[1]}</b></p>`
      : `<div class="seg">${TYPES.map(([k,l])=>`<button class="btn small ${k===t?"primary":""}" data-act="type" data-t="${k}">${l}</button>`).join("")}</div>`;
    const photoRow = `<div class="row"><label class="btn" style="margin:0;flex:1">📷 ${hasImg()?"Değiştir":"Fotoğraf ekle"}<input type="file" id="efile" accept="image/*" hidden></label>
      ${hasImg() && t!=="occ"?`<button class="btn ghost" data-act="rmimg">Kaldır</button>`:""}
      ${t==="occ"?"":`<select id="eside" style="flex:1;width:auto"><option value="f" ${F.side!=="b"?"selected":""}>${t==="cloze"?"Soruda göster":"Ön yüzde"}</option><option value="b" ${F.side==="b"?"selected":""}>${t==="cloze"?"Cevapta göster":"Arka yüzde"}</option></select>`}</div>`;
    let body="";
    if(t==="basic") body=`
      <label for="ef">Ön yüz (soru)</label><textarea id="ef" rows="2" placeholder="${isEn?"örn. remember":"örn. Mitokondri ne üretir?"}">${esc(F.f)}</textarea>
      <label for="eb">Arka yüz (cevap)</label><textarea id="eb" rows="2" placeholder="${isEn?"örn. hatırlamak":"örn. ATP (hücrenin enerjisi)"}">${esc(F.b)}</textarea>
      <label for="eh">İpucu / akılda tutma görüntüsü <small class="muted">(isteğe bağlı)</small></label>
      <textarea id="eh" rows="2" placeholder="${isEn?"Anahtar kelime: remember → 'rimel': Rimel sürerken eski günleri hatırlıyor.":"Kendi görüntün ya da bağlantın"}">${esc(F.h)}</textarea>
      <label for="ex">Örnek cümle / not <small class="muted">(isteğe bağlı)</small></label>
      <textarea id="ex" rows="2">${esc(F.x)}</textarea>
      <label>Fotoğraf <small class="muted">(isteğe bağlı)</small></label><div id="eimg">${prevImg("card-img")}</div>${photoRow}`;
    else if(t==="cloze") body=`
      <p class="muted" style="font-size:.9rem">Bir cümle ya da paragraf yaz, gizlenecek kısmı seçip <b>Seçimi gizle</b>'ye bas. Her boşluk ayrı bir soru olur; diğer boşluklar açık görünür. İpucu için <code>{{cevap::ipucu}}</code>.</p>
      <label for="ef">Metin</label><textarea id="ef" rows="4" placeholder="${isEn?"I {{have been}} living here {{since::zaman noktası}} 2019.":"Mitokondri hücrede {{ATP::enerji molekülü}} üretir."}">${esc(F.f)}</textarea>
      <div class="row"><button class="btn small" style="flex:1" data-act="wrap">🧩 Seçimi gizle</button><button class="btn small ghost" style="flex:1" data-act="unwrap">Gizlemeleri kaldır</button></div>
      <p id="cprev" class="muted"></p>
      <label for="eb">Ek not <small class="muted">(cevapla birlikte görünür, isteğe bağlı)</small></label><textarea id="eb" rows="2">${esc(F.b)}</textarea>
      <label>Fotoğraf <small class="muted">(isteğe bağlı)</small></label><div id="eimg">${prevImg("card-img")}</div>${photoRow}`;
    else body=`
      <p class="muted" style="font-size:.9rem">Bir fotoğraf seç (harita, anatomi şeması, tablo, profil çizimi…), sonra gizlemek istediğin yerlerin üzerinde <b>parmağınla/fareyle kutu çiz</b>. Her kutu ayrı bir soru olur. Kutulara ad yazarsan "yazarak cevapla" modunda da çalışır.</p>
      ${photoRow}
      <div id="oc" class="occ-wrap occ-edit" ${hasImg()?"":"hidden"}>${prevImg("occ-img")}${masks.map((m,i)=>`<div class="occ-m" style="left:${m.x}%;top:${m.y}%;width:${m.w}%;height:${m.h}%">${i+1}</div>`).join("")}</div>
      <div id="mlist">${masks.length?masks.map((m,i)=>`<div class="row mrow2"><b>${i+1}</b><input type="text" data-mi="${i}" value="${esc(m.l||"")}" placeholder="Ad (örn. Ankara)"><button class="btn small ghost" data-act="mdel" data-i="${i}" aria-label="Sil">✕</button></div>`).join("")
        : (hasImg()?`<p class="muted">Henüz kutu yok — fotoğrafın üzerinde sürükle.</p>`:"")}</div>
      <label for="ef">Soru / başlık <small class="muted">(isteğe bağlı)</small></label><input type="text" id="ef" value="${esc(F.f)}" placeholder="örn. Bu bölge hangi organ?">
      <label for="eb">Not <small class="muted">(isteğe bağlı)</small></label><textarea id="eb" rows="2">${esc(F.b)}</textarea>`;
    view(`<a href="#/deste/${dk}" class="muted">← ${esc(d.name)}</a><h1>${c?"Kartı düzenle":"Yeni kart"}</h1>${typeBar}${body}
    <div class="row" style="margin-top:18px">
      ${c?"":`<button class="btn" style="flex:1" data-act="savenew">Kaydet + yeni</button>`}
      <button class="btn primary" style="flex:1" data-act="save">Kaydet</button></div>
    ${c?`<button class="btn danger block" data-act="del" style="margin-top:14px">Kartı sil</button>
      <p class="muted" style="font-size:.85rem">${st0?`Tekrar: ${st0.reps} · Unutma: ${st0.lapses} · Kararlılık: ${st0.s.toFixed(1)} gün · Zorluk: ${st0.d.toFixed(1)}/10`:"Henüz çalışılmadı."}</p>`:""}
    ${t==="basic"?`<div class="card" style="margin-top:12px"><b>İyi kart kuralları</b><ul class="muted" style="margin:.4em 0 0;padding-left:1.2em;font-size:.92rem">
      <li>Bir kart = tek bir bilgi. Uzun cevapları böl.</li><li>Soruyu net sor; cevap tek olsun.</li><li>Önce anla, sonra karta yaz.</li><li>Fotoğraf ve kendi görüntün hatırlamayı güçlendirir.</li></ul></div>`:""}`,
    { type(b){ grab(); F.t=b.dataset.t; render(); },
      rmimg(){ grab(); removed=true; newBlob=null; render(); },
      wrap(){ const ta=$("#ef"), a=ta.selectionStart, b=ta.selectionEnd; if(a===b){ toast("Önce gizlenecek kelimeyi seç"); return; }
        ta.value=ta.value.slice(0,a)+"{{"+ta.value.slice(a,b).trim()+"}}"+ta.value.slice(b); ta.focus(); cprev(); },
      unwrap(){ const ta=$("#ef"); ta.value=clozePlain(ta.value); cprev(); },
      mdel(b){ grab(); masks.splice(+b.dataset.i,1); render(); },
      save(){ commit(false); }, savenew(){ commit(true); },
      async del(){ if(confirm("Kart silinsin mi?")){ await deleteCard(c); save(); location.hash="#/deste/"+dk; } } });
    hydrate();
    $("#efile").addEventListener("change", async e=>{ const f=e.target.files[0]; if(!f) return; toast("Fotoğraf hazırlanıyor…");
      try{ grab(); newBlob=await IMG.resize(f); newUrl=URL.createObjectURL(newBlob); removed=false; if(F.t==="occ" && !c) masks=[]; render(); }catch(err){ toast("Fotoğraf okunamadı"); } });
    if(t==="cloze"){ $("#ef").addEventListener("input",cprev); cprev(); }
    if(t==="occ") drawer();
  }
  function cprev(){ const el=$("#cprev"); if(!el) return; const l=clozeList($("#ef").value);
    el.innerHTML = l.length ? `${l.length} boşluk → ${l.length} soru: ${l.map(x=>`<span class="cloze on">${esc(x.a)}</span>`).join(" ")}` : "Henüz boşluk yok."; }
  function drawer(){
    const box=$("#oc"); if(!box) return; let s=null, tmp=null;
    const pt=e=>{ const r=box.getBoundingClientRect(); return {x:Math.min(100,Math.max(0,(e.clientX-r.left)/r.width*100)), y:Math.min(100,Math.max(0,(e.clientY-r.top)/r.height*100))}; };
    box.addEventListener("pointerdown",e=>{ e.preventDefault(); s=pt(e); tmp=document.createElement("div"); tmp.className="occ-m drawing"; box.appendChild(tmp); try{ box.setPointerCapture(e.pointerId); }catch(_){} });
    box.addEventListener("pointermove",e=>{ if(!s) return; const p=pt(e); Object.assign(tmp.style,{left:Math.min(s.x,p.x)+"%",top:Math.min(s.y,p.y)+"%",width:Math.abs(p.x-s.x)+"%",height:Math.abs(p.y-s.y)+"%"}); });
    const end=e=>{ if(!s) return; const p=pt(e); const m={x:+Math.min(s.x,p.x).toFixed(2), y:+Math.min(s.y,p.y).toFixed(2), w:+Math.abs(p.x-s.x).toFixed(2), h:+Math.abs(p.y-s.y).toFixed(2), l:""}; s=null;
      if(m.w>1.5 && m.h>1.5){ grab(); masks.push(m); render(); setTimeout(()=>{ const ins=$$("#mlist input"); if(ins.length) ins[ins.length-1].focus({preventScroll:true}); },0); } else tmp.remove(); };
    box.addEventListener("pointerup",end); box.addEventListener("pointercancel",()=>{ s=null; if(tmp) tmp.remove(); });
  }
  async function commit(again){
    grab(); const t=F.t; const f=F.f.trim(), b=F.b.trim();
    if(t==="basic" && (!b || (!f && !hasImg()))){ toast("Ön yüz (veya fotoğraf) ve arka yüz gerekli"); return; }
    if(t==="cloze" && !clozeList(f).length){ toast("En az bir {{boşluk}} gerekli — kelimeyi seçip “Seçimi gizle”"); return; }
    if(t==="occ" && (!hasImg() || !masks.length)){ toast(hasImg()?"Fotoğrafta en az bir kutu çiz":"Önce fotoğraf seç"); return; }
    const card = c || addCard(dk,{});
    Object.assign(card,{f:f.slice(0,t==="cloze"?2000:500), b:b.slice(0,1000), h:t==="basic"?F.h.trim().slice(0,500):"", x:t==="basic"?F.x.trim().slice(0,500):"", side:t==="occ"?"f":(F.side||"f")});
    if(t==="basic") delete card.t; else card.t=t;
    if(t==="occ"){ const old=card.r||[]; card.r=masks.map(m=>m.ri!=null?old[m.ri]||null:null); card.m=masks.map(m=>({x:m.x,y:m.y,w:m.w,h:m.h,l:(m.l||"").trim().slice(0,80)})); } else delete card.m;
    if(t==="cloze") card.r=(card.r||[]).slice(0,clozeList(f).length);
    if(newBlob){ if(card.img) await IMG.del(card.img).catch(()=>{}); card.img="i_"+card.id+"_"+Date.now().toString(36); await IMG.put(card.img,newBlob); }
    else if(removed && card.img){ await IMG.del(card.img).catch(()=>{}); card.img=""; }
    save(); toast("Kaydedildi");
    if(again){ editCard(null,dk,t); setTimeout(()=>{ const e=$("#ef"); if(e) e.focus(); },0); } else location.hash="#/deste/"+dk;
  }
  render();
}

/* ================= TOPLU EKLE ================= */
function bulk(id){
  const d=deckById(id); if(!d){ location.hash="#/kartlar"; return; }
  view(`<a href="#/deste/${id}" class="muted">← ${esc(d.name)}</a><h1>Toplu ekle</h1>
    <p class="muted">Her satıra bir kart. Ön ve arka yüzü <b>sekme</b> (Excel'den iki sütun kopyala-yapıştır), <b>;</b> , <b>|</b> ya da <b> - </b> ile ayır. İsteğe bağlı 3. sütun ipucu, 4. sütun örnek cümle olur. İçinde <code>{{…}}</code> olan satır <b>boşluk doldurma</b> kartı olur: <i>Su {{100}} derecede kaynar.</i></p>
    <textarea id="bt" rows="10" placeholder="apple;elma\nbook;kitap\nH2O;su"></textarea>
    <p id="bp" class="muted">0 kart algılandı</p>
    <button class="btn primary block" data-act="go">Ekle</button>`,
  { go(){ const rows=parseBulk($("#bt").value); if(!rows.length){ toast("Kart bulunamadı"); return; } rows.forEach(r=>addCard(id,r)); save(); toast(rows.length+" kart eklendi"); location.hash="#/deste/"+id; } });
  $("#bt").addEventListener("input",e=>{ const r=parseBulk(e.target.value); $("#bp").innerHTML=r.length+" kart algılandı"+(r[0]?` · ilk: <b>${esc(r[0].f)}</b> → ${esc(r[0].b)}`:""); });
}

/* ================= TOPLU FOTOĞRAF ================= */
function photos(id){
  const d=deckById(id); if(!d){ location.hash="#/kartlar"; return; }
  view(`<a href="#/deste/${id}" class="muted">← ${esc(d.name)}</a><h1>Fotoğraflardan kart</h1>
    <p class="muted">Birden fazla fotoğraf seç. Her fotoğraf bir kart olur: <b>fotoğraf ön yüzde</b>, <b>dosya adı arka yüzde</b> (uzantısız). Örneğin <i>14920.jpg</i> → cevap "14920". Profil kataloğu, bitki, tablo, yüz–isim gibi görsel bilgiler için idealdir.</p>
    <label class="btn primary block" style="margin:0">🖼️ Fotoğrafları seç<input type="file" id="pf" accept="image/*" multiple hidden></label>
    <label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" id="pn" checked style="width:22px;height:22px"> Dosya adını cevap olarak kullan</label>
    <div id="pp" class="muted" style="margin-top:10px"></div>`, {});
  $("#pf").addEventListener("change", async e=>{
    const files=Array.from(e.target.files||[]); if(!files.length) return; const useName=$("#pn").checked; let n=0;
    for(const f of files){
      $("#pp").textContent=`İşleniyor: ${++n}/${files.length}`;
      try{ const blob=await IMG.resize(f); const c=addCard(id,{f:"", b:useName?f.name.replace(/\.[^.]+$/,"").replace(/[_]+/g," "):"?"});
        c.img="i_"+c.id+"_"+Date.now().toString(36); await IMG.put(c.img,blob); }catch(err){}
    }
    save(); toast(files.length+" fotoğraf kart oldu"); location.hash="#/deste/"+id;
  });
}

/* ================= DIŞA / İÇE AKTAR ================= */
async function exportDeck(d){
  toast("Hazırlanıyor…");
  const cards=[]; for(const c of deckCards(d.id)){ const o={f:c.f,b:c.b,h:c.h,x:c.x,side:c.side}; if(c.t){ o.t=c.t; if(c.m) o.m=c.m; } if(c.img){ const b=await IMG.get(c.img); if(b) o.img=await IMG.toDataURL(b); } cards.push(o); }
  const blob=new Blob([JSON.stringify({format:"hafiza-sarayi-deste",v:1,name:d.name,icon:d.icon,fl:d.fl,bl:d.bl,reverse:d.reverse,cards})],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=(d.name.replace(/[^\p{L}\p{N}]+/gu,"-")||"deste")+".json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
async function importDeckFile(file){
  if(!file) return; const text=await file.text();
  try{
    if(/\.json$/i.test(file.name) || text.trim().startsWith("{")){
      const j=JSON.parse(text); if(!Array.isArray(j.cards)) throw 0;
      const d=newDeck({name:(j.name||"İçe aktarılan").slice(0,60), icon:j.icon||"🗂️", fl:j.fl||"", bl:j.bl||"", reverse:!!j.reverse});
      for(const o of j.cards){ const c=addCard(d.id,o); if(o.img){ try{ c.img="i_"+c.id; await IMG.put(c.img, await IMG.fromDataURL(o.img)); }catch(e){ c.img=""; } } }
      save(); toast(j.cards.length+" kart içe aktarıldı"); location.hash="#/deste/"+d.id;
    } else {
      const rows=parseBulk(text); if(!rows.length) throw 0;
      const d=newDeck({name:file.name.replace(/\.[^.]+$/,"").slice(0,60)}); rows.forEach(r=>addCard(d.id,r)); save(); toast(rows.length+" kart içe aktarıldı"); location.hash="#/deste/"+d.id;
    }
  }catch(e){ toast("Dosya okunamadı"); }
}

/* ================= ÇALIŞMA OTURUMU ================= */
function study(deckId, extra){
  const ids = deckId ? [deckId] : S().decks.map(d=>d.id);
  const t=now(); let items=[];
  if(extra){
    items=shuffle(deckCards(deckId).flatMap(c=>c.r.map((r,i)=>r?{cid:c.id,dir:i,ph:"test",cram:true}:null).filter(Boolean))).slice(0,30);
  } else {
    const rev=[], nw=[];
    for(const c of S().cards){ if(!ids.includes(c.dk)) continue; const d=deckById(c.dk); if(!d) continue;
      let buried = c.t==="cloze" && c.r.some(r=>r && r.last>=todayStart());
      for(const dir of dirsOf(c,d)){ const st=c.r[dir];
        if(st && st.due<=t) rev.push({cid:c.id,dir,ph:"test",due:st.due,dk:c.dk});
        else if(eligibleNew(c,dir,d)){
          if(c.t==="cloze"){ if(buried) continue; buried=true; }   // aynı cümlenin diğer boşlukları cevabı ele vermesin
          nw.push({cid:c.id,dir:dir,ph:(!c.t&&dir===0&&cfg().intro)?"intro":"test",isNew:true,ord:c.created+(!c.t&&dir?1e13:dir*1e-3),rv:!c.t&&dir===1}); } } }
    const revs = cfg().mix ? shuffle(rev) : rev.sort((a,b)=>a.dk===b.dk?a.due-b.due:String(a.dk).localeCompare(b.dk));
    // önce ileri yön (tanıma), sonra ters yön (üretme) — ikisi dönüşümlü ilerler
    const f0=nw.filter(x=>!x.rv).sort((a,b)=>a.ord-b.ord), f1=nw.filter(x=>x.rv).sort((a,b)=>a.ord-b.ord), mixd=[];
    while(f0.length||f1.length){ if(f0.length) mixd.push(f0.shift()); if(f1.length) mixd.push(f1.shift()); }
    const news = mixd.slice(0, Math.max(0, cfg().newPerDay-newDoneToday()));
    // yeni kartları tekrarların arasına yay
    const gap = news.length ? Math.max(1, Math.floor(revs.length/(news.length+1))) : 0;
    let ri=0; for(const n of news){ for(let k=0;k<gap && ri<revs.length;k++) items.push(revs[ri++]); items.push(n); }
    while(ri<revs.length) items.push(revs[ri++]);
  }
  if(!items.length){ view(`<div class="stage"><div class="big">🎉</div><h2>Şimdilik çalışılacak kart yok</h2><p class="muted">Tekrarı gelen kartlar ve günlük yeni kart hakkın bitti. Yarın görüşürüz.</p>
    <a class="btn primary" href="${deckId?"#/deste/"+deckId:"#/kartlar"}">Geri dön</a></div>`); return; }

  let pos=0, shown=false, typed=null, hinted=false; const hist=[]; const sess={start:now(), n:0, ok:0};
  const total0=items.length;
  window.__keys = e=>{
    const it=items[pos]; if(!it) return;
    if(it.ph==="intro" && (e.key===" "||e.key==="Enter")){ e.preventDefault(); ACT().ok(); }
    else if(!shown && (e.key===" "||e.key==="Enter")){ e.preventDefault(); ACT().show(); }
    else if(shown && /^[1-4]$/.test(e.key)){ e.preventDefault(); rate(+e.key); }
    else if(shown && e.key===" "){ e.preventDefault(); rate(3); }
    else if((e.key==="z"||e.key==="u") && hist.length){ ACT().undo(); }
  };
  let acts={}; const ACT=()=>acts;

  const occHTML=(c,k,reveal)=>`<div class="occ-wrap">${imgTag(c.img,"occ-img")}${(c.m||[]).map((m,i)=>(reveal&&i===k)?`<div class="occ-m open" style="left:${m.x}%;top:${m.y}%;width:${m.w}%;height:${m.h}%"></div>`
      :`<div class="occ-m ${i===k?"tgt":""}" style="left:${m.x}%;top:${m.y}%;width:${m.w}%;height:${m.h}%">${i===k?"?":""}</div>`).join("")}</div>`;
  function sideHTML(c, which){ // which: "q" soru, "a" cevap
    const d=deckById(c.dk), it=items[pos], k=it.dir;
    if(c.t==="cloze"){ const cl=clozeList(c.f)[k]||{a:""}; const im=c.img?imgTag(c.img):"";
      return which==="q" ? {html:`${c.side==="f"?im:""}<div class="cz">${clozeHTML(c.f,k,false)}</div>`, text:"", lang:""}
        : {html:`${c.side!=="f"?im:""}<div class="cz">${clozeHTML(c.f,k,true)}</div>${c.b?`<div class="a-note">${esc(c.b)}</div>`:""}`, text:clozePlain(c.f), lang:d.fl, check:cl.a}; }
    if(c.t==="occ"){ const m=(c.m||[])[k]||{};
      return which==="q" ? {html:`${c.f?`<div class="q-small">${esc(c.f)}</div>`:""}${occHTML(c,k,false)}`, text:"", lang:""}
        : {html:`${occHTML(c,k,true)}${m.l?`<div class="a-text" style="margin-top:8px">${esc(m.l)}</div>`:""}${c.b?`<div class="a-note">${esc(c.b)}</div>`:""}`, text:m.l||"", lang:d.bl, check:m.l||""}; }
    const rev=k===1;
    const qText = rev ? c.b : c.f, aText = rev ? c.f : c.b;
    const qLang = rev ? d.bl : d.fl, aLang = rev ? d.fl : d.bl;
    const imgOnQ = c.img && ((c.side==="f") !== rev), imgOnA = c.img && !imgOnQ;
    return which==="q" ? {html:`${imgOnQ?imgTag(c.img):""}${qText?`<div class="q-text">${esc(qText)}</div>`:""}`, text:qText, lang:qLang}
      : {html:`${imgOnA?imgTag(c.img):""}<div class="a-text">${esc(aText)}</div>`, text:aText, lang:aLang, check:aText};
  }
  const spk = (text,lang) => `${canSpeak && lang==="en"?`<button class="btn icon-btn ghost spk" data-act="say" data-t="${esc(text)}" data-l="${lang}" aria-label="Sesli oku">🔊</button>`:""}`;

  function draw(){
    const it=items[pos]; if(!it) return finish();
    const c=cardById(it.cid); if(!c){ items.splice(pos,1); return draw(); }
    const d=deckById(c.dk), q=sideHTML(c,"q"), a=sideHTML(c,"a"), st=c.r[it.dir];
    const left=items.length-pos;
    const head=`<div class="spread"><a href="${deckId?"#/deste/"+deckId:"#/kartlar"}" class="muted">← Bitir</a>
      <small class="muted">${esc(d.icon||"")} ${esc(d.name)} · kalan ${left}</small>
      ${hist.length?`<button class="btn small ghost" data-act="undo" aria-label="Geri al">↶</button>`:"<span></span>"}</div>
      <div class="progress" style="margin:10px 0 14px"><i style="width:${Math.min(100,pos/Math.max(items.length,1)*100)}%"></i></div>`;
    const tag = it.ph==="intro" ? `<span class="tag" style="color:var(--gold)">Yeni kart</span>` : !st ? `<span class="tag" style="color:var(--gold)">İlk test</span>` : st.lf ? `<span class="tag" style="color:var(--red)">Yeniden öğreniliyor</span>` : "";
    if(it.ph==="intro"){
      view(`${head}<div class="flash">${tag}
        <div class="side q">${q.html}${spk(q.text,q.lang)}</div><div class="flash-line"></div>
        <div class="side a">${a.html}${spk(a.text,a.lang)}</div>
        ${c.x?`<p class="ex">“${esc(c.x)}” ${d.fl==="en"?spk(c.x,"en"):""}</p>`:""}
        <label for="ih" style="text-align:left">${d.fl==="en"||d.bl==="en"?"🧠 Anahtar kelime: Hangi Türkçe kelimeye benziyor? Anlamla bir sahne kur:":"🧠 Akılda tutma görüntün (bağlantı, sahne, örnek):"}</label>
        <textarea id="ih" rows="2" placeholder="İsteğe bağlı — kendi kurduğun görüntü en iyi tutulur">${esc(c.h)}</textarea>
      </div><button class="btn primary block" data-act="ok">Tamam, birazdan sor →</button>
      <p class="muted center" style="font-size:.85rem">Bu kart birkaç kart sonra sorulacak.</p>`,
      acts={ say, undo, ok(){ const h=$("#ih"); if(h && h.value.trim()!==c.h){ c.h=h.value.trim().slice(0,500); save(); }
        hist.push({pos,items:items.slice(),intro:true});
        items.splice(Math.min(items.length,pos+4),0,{cid:it.cid,dir:it.dir,ph:"test",isNew:true});
        items.splice(pos,1); shown=false; draw(); } });
      hydrate(); if(cfg().audio) speak(q.lang==="en"?q.text:a.lang==="en"?a.text:"", "en");
      return;
    }
    const mode = cfg().mode==="type" && a.check ? "type" : "show";
    view(`${head}<div class="flash ${c.t==="occ"?"flash-occ":""}">${tag}
      ${shown&&c.t?"":`<div class="side q">${q.html}${spk(q.text,q.lang)}</div>`}
      ${shown?`${c.t?"":`<div class="flash-line"></div>`}<div class="side a">${a.html}${spk(a.text,a.lang)}</div>
        ${typed!==null?`<p class="typed ${typed.ok?"ok":"no"}">${typed.ok?"✓ Doğru":"✗ Senin cevabın"}: <b>${esc(typed.v||"(boş)")}</b></p>`:""}
        ${c.h?`<p class="hintline">🧠 ${esc(c.h)}</p>`:""}
        ${c.x?`<p class="ex">“${esc(c.x)}” ${d.fl==="en"?spk(c.x,"en"):""}</p>`:""}`
      : `${hinted&&c.h?`<p class="hintline">🧠 ${esc(c.h)}</p>`:""}
        ${mode==="type"?`<input type="text" id="ans" placeholder="Cevabını yaz" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" style="margin-top:14px">`:""}`}
    </div>
    ${shown ? `<div class="rate">${[1,2,3,4].map(g=>`<button class="btn r${g} ${typed&&((typed.ok&&g===3)||(!typed.ok&&g===1))?"sug":""}" data-act="r" data-g="${g}"><b>${["Tekrar","Zor","İyi","Kolay"][g-1]}</b><small>${FSRS.label(it.cram?null:st,g,now(),cfg().ret)}</small></button>`).join("")}</div>
        <div class="row" style="justify-content:space-between;margin-top:6px"><a class="muted" style="font-size:.85rem" href="#/kart/${c.id}">✏️ Kartı düzenle</a><small class="muted">${it.cram?"Ekstra pratik: zamanlama değişmez":"Dürüst ol: zorlandıysan Zor"}</small></div>`
      : `<div class="row">${c.h&&!hinted?`<button class="btn ghost" data-act="hint">💡 İpucu</button>`:""}<button class="btn primary" style="flex:1" data-act="show">${mode==="type"?"Kontrol et":"Cevabı göster"}</button></div>
         <p class="muted center" style="font-size:.85rem">${mode==="type"?"Bilmiyorsan boş bırakıp kontrol et.":"Önce cevabı zihninde söyle, sonra çevir."}</p>`}`,
    acts={ say, undo,
      hint(){ hinted=true; draw(); },
      show(){ if(mode==="type"){ const v=$("#ans").value; typed={v, ok:answerOk(v,a.check)}; } shown=true; draw(); if(cfg().audio && a.lang==="en") speak(a.text,"en"); },
      r(b){ rate(+b.dataset.g); } });
    hydrate();
    if(!shown){ if(cfg().audio && q.lang==="en") speak(q.text,"en"); const i=$("#ans"); if(i){ i.focus(); i.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); e.stopPropagation(); acts.show(); } }); } }
  }
  function say(b){ speak(b.dataset.t, b.dataset.l); }
  function undo(){ const h=hist.pop(); if(!h) return; items=h.items; pos=h.pos;
    if(!h.intro){ const c=cardById(h.cid); if(c){ c.r[h.dir]=h.prev; } if(h.newInc) S().newDay[todayKey()]=Math.max(0,newDoneToday()-1); if(h.logged) S().revlog.pop(); sess.n--; if(h.ok) sess.ok--; save(); }
    shown=false; typed=null; hinted=false; draw(); }
  function rate(g){
    const it=items[pos]; const c=cardById(it.cid); if(!c) return;
    const prev=c.r[it.dir]; const t=now();
    hist.push({pos, items:items.slice(), cid:c.id, dir:it.dir, prev: prev?Object.assign({},prev):null, newInc:!prev && !it.cram, logged:!it.cram, ok:g>1});
    if(!it.cram){
      const {st,kind}=FSRS.next(prev,g,t,cfg().ret); H.coach.credit(st,g,t); c.r[it.dir]=st;
      if(!prev) S().newDay[todayKey()]=newDoneToday()+1;
      S().revlog.push({t, c:c.id, d:it.dir, g, k:kind});
      if(S().revlog.length>8000) S().revlog.splice(0,S().revlog.length-8000);
      const days=Object.keys(S().newDay); if(days.length>60) days.sort().slice(0,days.length-60).forEach(k=>delete S().newDay[k]);
    }
    sess.n++; if(g>1) sess.ok++;
    if(g===1) items.splice(Math.min(items.length,pos+4),0,{cid:it.cid,dir:it.dir,ph:"test",cram:it.cram});
    save(); H.markActive();
    pos++; shown=false; typed=null; hinted=false; draw();
  }
  function finish(){
    window.__keys=null;
    const mins=Math.max(1,Math.round((now()-sess.start)/60000)), st=stats(deckId?[deckId]:null);
    const tomorrow=S().cards.reduce((n,c)=>n+c.r.filter(r=>r && r.due<todayStart()+2*DAY && r.due>=todayStart()+DAY).length,0);
    view(`<div class="stage" style="min-height:auto"><div class="big">✓</div><h2>Oturum bitti</h2>
      <p>${sess.n} değerlendirme · ${mins} dk · ilk seferde doğru oranı ~%${sess.n?Math.round(sess.ok/sess.n*100):0}</p>
      <p class="muted">Yarın: ~${tomorrow} tekrar. ${st.due?`Hâlâ ${st.due} tekrar bekliyor.`:""}</p></div>
      <div class="card"><b>Şimdi ne yapmalı?</b><p class="muted" style="margin:.4em 0 0">Kısa bir mola ver (telefonsuz birkaç dakika). Akşam uyumadan önce kısa bir tekrar, bugün öğrendiklerinin pekişmesine yardım eder.</p></div>
      ${st.due?`<a class="btn primary block" href="${deckId?"#/calis/"+deckId:"#/calis"}">Devam et (${st.due})</a>`:H.coach.nextHTML()}
      <a class="btn block" style="margin-top:10px" href="${deckId?"#/deste/"+deckId:"#/kartlar"}">Kartlara dön</a>`);
  }
  draw();
}

document.addEventListener("keydown", e=>{ if(!window.__keys) return; if(e.target.matches && e.target.matches("input,textarea,select")) return; window.__keys(e); });

/* İngilizce modülü için ortak yardımcılar */
H.cards = {addPreset, deckCards, deckById, speak, canSpeak, answerOk, aNorm, cfg, now, todayStart, firstSt, bars, clozeList, clozePlain, addCard, newDeck, dirsOf};

/* ---------- yönlendirme ---------- */
return [
  [/^#\/kartlar$/, home],
  [/^#\/kartlar\/hazir$/, presets],
  [/^#\/deste\/([\w-]+)$/, m=>deck(m[1])],
  [/^#\/deste\/([\w-]+)\/toplu$/, m=>bulk(m[1])],
  [/^#\/deste\/([\w-]+)\/foto$/, m=>photos(m[1])],
  [/^#\/kart\/yeni\/([\w-]+)(?:\/(cloze|occ))?$/, m=>editCard(null,m[1],m[2])],
  [/^#\/kart\/([\w-]+)$/, m=>editCard(m[1])],
  [/^#\/calis$/, ()=>study(null)],
  [/^#\/calis\/([\w-]+)$/, m=>study(m[1])],
  [/^#\/calis\/([\w-]+)\/ekstra$/, m=>study(m[1],true)],
];
};
