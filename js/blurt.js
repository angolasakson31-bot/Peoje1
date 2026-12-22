/* Boş sayfa (serbest hatırlama / "brain dump"): Bir konu hakkında hatırladığın her şeyi bakmadan yaz,
   sonra kaynakla karşılaştır; eksikleri karta çevir. Karpicke & Blunt (2011): hatırlama çalışması,
   aynı süre kavram haritası çıkarmaktan daha kalıcı öğrenme sağladı.
   app.js tarafından installBlurt(H) ile kurulur. */
window.installBlurt = function(H){
"use strict";
const {$, $$, esc, toast, uid, DAY} = H;
const S = () => H.S();
const save = () => H.save();
const view = (h,a) => H.view(h,a);
const C = () => H.cards;
const GAPS = [1,3,7,14,30];               // aynı konuyu yeniden boş sayfaya yazma aralıkları (gün)
const STOP = new Set(("ve veya ile ama fakat ancak gibi icin için bu şu o bir iki çok daha en de da ki mi mı mu mü ise olan olarak "+
  "kadar sonra once önce her hem ne nasıl neden yani ayrıca dolayı göre karşı üzere diye ama the a an and or of to in on at for with by from is are was were be been "+
  "it its this that these those as into than then also not no but which who whom what when where why how can will would should could may might has have had do does did").split(" ").map(w=>C().aNorm(w)));
const blurts = () => (S().blurts = S().blurts || []);
const srcKey = s => s.type+":"+(s.id||s.title);
let pending = null;     // yazma ekranına giden oturum

/* ---------- kaynaktan karşılaştırma birimleri ---------- */
const words = t => C().aNorm(t).split(" ").filter(w=>w.length>=3 && !STOP.has(w));
function hasPhrase(textN, phrase){ const p=C().aNorm(phrase); if(!p) return false;
  if((" "+textN+" ").includes(" "+p+" ")) return true;
  const pw=p.split(" "); if(pw.length===1 && p.length>=5) return textN.split(" ").some(w=>w.startsWith(p.slice(0,Math.max(5,p.length-2))) || (p.length>=6 && H.lev(w,p)<=1));
  return false; }
const alts = s => String(s||"").split(/\s*(?:,|;|\/|\bveya\b|\bor\b)\s*/i).map(x=>x.replace(/\(.*?\)/g,"").trim()).filter(Boolean);
function units(src){
  if(src.type==="deck"){ const d=C().deckById(src.id); if(!d) return [];
    let cs=C().deckCards(src.id); const studied=cs.filter(c=>(c.r||[]).some(Boolean));
    cs=(studied.length?studied:cs).slice().sort((a,b)=>Math.max(0,...b.r.filter(Boolean).map(r=>r.last||0))-Math.max(0,...a.r.filter(Boolean).map(r=>r.last||0))).slice(0,60);
    return cs.map(c=>{
      if(c.t==="cloze") return {label:C().clozePlain(c.f), keys:C().clozeList(c.f).map(x=>x.a), cid:c.id};
      if(c.t==="occ") return {label:(c.f||"Fotoğraf")+": "+(c.m||[]).map(m=>m.l).filter(Boolean).join(", "), keys:(c.m||[]).map(m=>m.l).filter(Boolean), cid:c.id};
      const en=d.fl==="en"; return {label:`${c.f} → ${c.b}`, keys:alts(c.b), alt:en?[c.f]:[], cid:c.id};
    }).filter(u=>u.keys.length); }
  if(src.type==="list"){ const l=S().lists.find(x=>x.id===src.id); if(!l) return [];
    return l.items.map(it=>({label:`${it.locus}: ${it.text}`, keys:[it.text]})); }
  // kendi notu: cümlelere böl, her cümlenin anahtar kelimeleri
  return String(src.text||"").replace(/([.!?…])\s+/g,"$1\n").split(/\n+/).map(s=>s.trim()).filter(s=>s.split(/\s+/).length>=3).slice(0,80)
    .map(s=>({label:s, kw:Array.from(new Set(words(s))).slice(0,12)})).filter(u=>u.kw.length);
}
function grade(us, text){
  const tN=C().aNorm(text), tW=tN.split(" ");
  return us.map(u=>{
    if(u.kw){ const hit=u.kw.filter(k=>tW.some(w=>w===k || (k.length>=5 && w.startsWith(k.slice(0,5))) || (k.length>=6 && H.lev(w,k)<=1)));
      const f=hit.length/u.kw.length; return Object.assign({}, u, {hit, score:f, st: f>=.5?2:f>=.25?1:0}); }
    // birden çok cevaplı (cloze/occ) birimde oran; tek cevaplıda eşanlamlılardan biri yeter. İngilizce kelime yazılıp anlamı yazılmadıysa "kısmen".
    const multi=u.keys.length>1 && !u.alt, n=u.keys.filter(k=>hasPhrase(tN,k)).length;
    let ok = multi ? n/u.keys.length : (n?1:0); if(!ok && (u.alt||[]).some(k=>hasPhrase(tN,k))) ok=.5;
    return Object.assign({}, u, {score:ok, st: ok>=.99?2:ok>0?1:0});
  });
}

/* ================= MERKEZ ================= */
function hub(){
  const B=blurts(), now=Date.now(), last={};
  for(const b of B){ const k=srcKey(b.src); if(!last[k] || last[k].at<b.at) last[k]=b; }
  const topics=Object.values(last).sort((a,b)=>a.due-b.due), due=topics.filter(t=>t.due<=now);
  const decks=S().decks.filter(d=>C().deckCards(d.id).length), lists=S().lists;
  view(`<a href="#/antrenman" class="muted">← Antrenman</a><h1>📝 Boş sayfa</h1>
    <section class="card hero"><div class="kicker">Hatırlayarak öğren</div>
      <p style="margin-top:.3em">Bir konuyu seç, <b>bakmadan</b> hatırladığın her şeyi yaz. Sonra uygulama yazdığını kaynakla karşılaştırır, eksiklerini gösterir ve tek dokunuşla karta çevirir.</p>
      <p class="muted" style="font-size:.88rem;margin-bottom:0">Neden işe yarar? Karpicke ve Blunt (2011, <i>Science</i>) çalışmasında aynı süreyi serbest hatırlamaya ayıranlar, kavram haritası çıkaranlardan bir hafta sonra belirgin biçimde daha çok hatırladı. Zorlanarak hatırlamak, hafızayı güçlendiren şeyin ta kendisi.</p></section>
    ${due.length?`<h2>Tekrarı gelen konular</h2>${due.map(t=>topicRow(t,true)).join("")}`:""}
    <h2>Yeni oturum</h2>
    <div class="card">
      <div class="seg">${[["note","✍️ Kendi notum"],["deck","🗂️ Deste"],["list","🏛️ Saray listesi"]].map(([k,l],i)=>`<button class="btn small ${i===0?"primary":""}" data-act="tab" data-t="${k}">${l}</button>`).join("")}</div>
      <div id="bsrc"></div>
    </div>
    ${topics.length-due.length>0?`<h2>Konularım</h2>${topics.filter(t=>t.due>now).map(t=>topicRow(t,false)).join("")}`:""}
    <div class="card"><b>Nasıl yapılır?</b><ol class="muted" style="margin:.4em 0 0;padding-left:1.2em;font-size:.92rem">
      <li>Önce konuyu bir kez oku ya da kartlarını çalış.</li><li>Kapat. Süre başlasın; aklına gelen her şeyi yaz: tanımlar, örnekler, bağlantılar, sıralar. Dilbilgisi önemsiz.</li>
      <li>Takıldığında hemen bakma; 20–30 sn zorla. O zorlanma öğrenmenin kendisi.</li><li>Karşılaştır, eksikleri kart yap.</li><li>1, 3, 7 gün sonra aynı konuyu tekrar boş sayfaya yaz.</li></ol></div>`,
  { tab(b){ $$('[data-act=tab]').forEach(x=>x.classList.toggle("primary",x===b)); src(b.dataset.t); },
    redo(b){ const t=last[b.dataset.k]; if(t){ pending={src:Object.assign({},t.src)}; location.hash="#/bos-sayfa/yaz"; } },
    start(){ const t=$("#bsrc").dataset.t; let s;
      if(t==="note"){ const title=$("#btitle").value.trim(), text=$("#btext").value.trim();
        if(!title){ toast("Konu adı yaz"); return; } if(text.split(/\s+/).length<8){ toast("Karşılaştırma için kaynak metni yapıştır (en az birkaç cümle)"); return; }
        s={type:"note", title:title.slice(0,80), text:text.slice(0,20000)}; }
      else if(t==="deck"){ const id=$("#bdeck").value; const d=C().deckById(id); if(!d){ toast("Deste seç"); return; } s={type:"deck", id, title:d.name}; }
      else { const id=$("#blist").value; const l=S().lists.find(x=>x.id===id); if(!l){ toast("Liste seç"); return; } s={type:"list", id, title:l.title}; }
      pending={src:s}; location.hash="#/bos-sayfa/yaz"; } });
  function src(t){ const el=$("#bsrc"); el.dataset.t=t;
    el.innerHTML = t==="note" ? `<label for="btitle">Konu</label><input type="text" id="btitle" placeholder="örn. Fotosentez">
        <label for="btext">Kaynak metin <small class="muted">(ders notun, kitaptan bir bölüm — karşılaştırma için; yazarken gizlenir)</small></label>
        <textarea id="btext" rows="6" placeholder="Notunu buraya yapıştır…"></textarea><button class="btn primary block" data-act="start">Başla →</button>`
      : t==="deck" ? (decks.length?`<label for="bdeck">Deste</label><select id="bdeck">${decks.map(d=>`<option value="${d.id}">${esc(d.icon||"")} ${esc(d.name)}</option>`).join("")}</select>
        <p class="muted" style="font-size:.88rem">Bu destede çalıştığın kartların cevaplarını hatırlayıp yaz (en fazla son 60 kart). Örn. başkentler destesi için "Fransa Paris, Japonya Tokyo…"</p><button class="btn primary block" data-act="start">Başla →</button>`
        :`<p class="muted">Henüz destende kart yok.</p>`)
      : (lists.length?`<label for="blist">Liste</label><select id="blist">${lists.map(l=>`<option value="${l.id}">${esc(l.title)} (${l.items.length})</option>`).join("")}</select>
        <p class="muted" style="font-size:.88rem">Sarayında zihnen yürü ve listedeki her şeyi yaz.</p><button class="btn primary block" data-act="start">Başla →</button>`
        :`<p class="muted">Henüz saray listen yok.</p>`); }
  src("note");
}
function topicRow(t, due){
  return `<div class="card" style="padding:14px"><div class="spread"><b style="overflow-wrap:anywhere">${{note:"✍️",deck:"🗂️",list:"🏛️"}[t.src.type]} ${esc(t.src.title)}</b><span class="tag">%${Math.round(t.cov*100)}</span></div>
    <small class="muted">${t.count} oturum · son: ${new Date(t.at).toLocaleDateString("tr-TR")} · ${due?"<b style='color:var(--gold)'>tekrar zamanı</b>":"sonraki: "+new Date(t.due).toLocaleDateString("tr-TR")}</small>
    <button class="btn small ${due?"primary":""} block" style="margin-top:8px" data-act="redo" data-k="${esc(srcKey(t.src))}">↻ Yeniden boş sayfaya yaz</button></div>`;
}

/* ================= YAZ ================= */
function write(){
  if(!pending){ location.hash="#/bos-sayfa"; return; }
  const src=pending.src; let mins=S().cfg.blurtMins||5, left=mins*60, tm=null, started=false;
  const fmt=s=>s<0?"∞":`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  view(`<div class="spread"><a href="#/bos-sayfa" class="muted">← Vazgeç</a><b id="btm" class="btimer">${fmt(left)}</b></div>
    <h1 style="margin-top:8px;overflow-wrap:anywhere">${esc(src.title)}</h1>
    <div class="chips" id="bmins">${[3,5,10,15,0].map(m=>`<button class="chip ${m===mins?"on":""}" data-act="mins" data-m="${m}">${m?m+" dk":"Süresiz"}</button>`).join("")}</div>
    <p class="muted" style="font-size:.9rem">${src.type==="deck"?"Destedeki bilgileri":"Konu hakkında"} hatırladığın her şeyi yaz. Kaynağa bakma. Takılınca 20 sn zorla, sonra devam et.</p>
    <textarea id="bw" rows="12" class="bwrite" placeholder="Yazmaya başlayınca süre işler…" autocapitalize="sentences"></textarea>
    <p class="muted" id="bwc" style="font-size:.85rem">0 kelime</p>
    <button class="btn primary block" data-act="done">Bitirdim → Karşılaştır</button>`,
  { mins(b){ if(started) return; mins=+b.dataset.m; S().cfg.blurtMins=mins; save(); left=mins?mins*60:-1; $("#btm").textContent=fmt(left); $$("#bmins .chip").forEach(c=>c.classList.toggle("on",c===b)); },
    done(){ finish(); } });
  if(!mins) left=-1, $("#btm").textContent="∞";
  const ta=$("#bw"); ta.focus();
  ta.addEventListener("input",()=>{ $("#bwc").textContent=(ta.value.trim()?ta.value.trim().split(/\s+/).length:0)+" kelime";
    if(!started){ started=true; $("#bmins").style.display="none"; const t0=Date.now(), total=left;
      if(total>0) tm=setInterval(()=>{ const el=$("#btm"); if(!el){ clearInterval(tm); return; } left=total-Math.round((Date.now()-t0)/1000); el.textContent=fmt(Math.max(0,left));
        if(left<=30) el.classList.add("low"); if(left<=0){ clearInterval(tm); toast("Süre doldu — son cümleni bitir ve karşılaştır"); el.textContent="0:00"; } },500); } });
  function finish(){ clearInterval(tm); const text=ta.value.trim(); if(!text){ toast("Önce hatırladıklarını yaz"); return; } compare(src, text, started); }
}

/* ================= KARŞILAŞTIR ================= */
function compare(src, text){
  const us=units(src); if(!us.length){ toast("Kaynak bulunamadı"); location.hash="#/bos-sayfa"; return; }
  let g=grade(us, text);
  const prev=blurts().filter(b=>srcKey(b.src)===srcKey(src)).sort((a,b)=>b.at-a.at)[0];
  const count=(prev?prev.count:0)+1, early=!!prev && Date.now()<prev.due;
  const prevStep = prev ? (prev.step!=null?prev.step:Math.min(prev.count,GAPS.length)-1) : -1;
  const rec={id:uid(), at:Date.now(), src:Object.assign({}, src), count, cov:0, due:0, words:text.split(/\s+/).length};
  blurts().push(rec); if(blurts().length>60) blurts().splice(0, blurts().length-60);
  const cov = () => g.reduce((a,u)=>a+(u.st===2?1:u.st===1?.5:0),0)/g.length;
  const commit = () => { const c=cov(); rec.cov=c; const hold=Math.max(0,prevStep);
    rec.step = c>=.8 ? (early?hold:Math.min(prevStep+1,GAPS.length-1)) : c>=.5 ? hold : 0;   // vaktinden önce yazmak aralığı uzatmaz
    rec.due=rec.at+GAPS[rec.step]*DAY; save(); H.markActive(); };
  commit();
  const icon = st => st===2?"✓":st===1?"◐":"✗";
  function draw(){
    const c=cov(), miss=g.filter(u=>u.st<2);
    view(`<a href="#/bos-sayfa" class="muted">← Boş sayfa</a><h1 style="overflow-wrap:anywhere">${esc(src.title)}</h1>
      <div class="card hero center"><div class="score">%${Math.round(c*100)}</div>
        <p style="margin:.2em 0">${g.filter(u=>u.st===2).length} tam · ${g.filter(u=>u.st===1).length} kısmen · ${g.filter(u=>!u.st).length} eksik</p>
        <small class="muted">${prev?`Önceki: %${Math.round(prev.cov*100)} · `:""}Sonraki tekrar: ${new Date(rec.due).toLocaleDateString("tr-TR")}</small></div>
      <p class="muted" style="font-size:.88rem">Otomatik kontrol kelimelere bakar; yanlış işaretlenen bir satıra dokunup düzeltebilirsin.</p>
      <div id="bunits">${g.map((u,i)=>`<button class="bunit s${u.st}" data-act="tg" data-i="${i}"><span class="bi">${icon(u.st)}</span><span class="bl">${hl(u)}</span></button>`).join("")}</div>
      ${miss.length?`<div class="card" style="margin-top:12px"><b>Eksikleri ne yapalım?</b>
        ${src.type==="note"?`<p class="muted" style="font-size:.9rem;margin:.3em 0 8px">Eksik cümleler <b>boşluk doldurma kartı</b> olur: en önemli kelimesi gizlenir. Kartları sonra düzenleyebilirsin.</p>
          <button class="btn primary block" data-act="cards">➕ ${miss.length} eksik cümleyi karta çevir</button>`
        : src.type==="deck"?`<p class="muted" style="font-size:.9rem;margin:.3em 0 8px">Kaçırdığın kartlar bugünkü tekrara alınır.</p><button class="btn primary block" data-act="due">⏰ ${miss.length} kartı bugün tekrar et</button>`
        :`<p class="muted" style="font-size:.9rem;margin:.3em 0 8px">Bu duraklardaki görüntüleri daha abartılı yap, sonra listeyi test et.</p><a class="btn primary block" href="#/yuru/l/${src.id}/test">🏛️ Listeyi test et</a>`}</div>`:""}
      <details style="margin-top:12px"><summary>Yazdığın metin</summary><p style="white-space:pre-wrap">${esc(text)}</p></details>
      ${H.coach.nextHTML()}<a class="btn block" style="margin-top:10px" href="#/bos-sayfa">Bitti</a>`,
    { tg(b){ const u=g[+b.dataset.i]; u.st=(u.st+2)%3; commit(); draw(); },
      cards(){ const d=noteDeck(); let n=0; for(const u of g.filter(u=>u.st<2)){ const k=key(u); if(!k) continue;
          C().addCard(d.id,{t:"cloze", f:u.label.replace(new RegExp(reEsc(k)), m=>"{{"+m+"}}"), b:"Boş sayfa: "+src.title}); n++; }
        save(); toast(n+" kart eklendi → "+d.name); location.hash="#/deste/"+d.id; },
      due(){ let n=0; for(const u of g.filter(u=>u.st<2)){ const c=S().cards.find(x=>x.id===u.cid); if(!c) continue; for(const r of c.r||[]) if(r && r.due>Date.now()){ r.due=Date.now(); n++; } }
        save(); toast(n?n+" tekrar bugüne alındı":"Bu kartlar zaten bugün"); location.hash="#/calis/"+src.id; } });
  }
  draw();
}
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function hl(u){ if(!u.kw) return esc(u.label);
  return esc(u.label).replace(/[\p{L}\p{N}']+/gu, w=>{ const n=C().aNorm(w); return u.kw.includes(n) ? (u.hit.includes(n)?`<b class="kw ok">${w}</b>`:`<b class="kw">${w}</b>`) : w; }); }
/* gizlenecek kelime: cümlenin en uzun, kaçırılmış anahtar kelimesi (orijinal yazımıyla) */
function key(u){ const tokens=u.label.match(/[\p{L}\p{N}']+/gu)||[]; const cand=tokens.filter(t=>{ const n=C().aNorm(t); return u.kw.includes(n) && !u.hit.includes(n); });
  const pool=cand.length?cand:tokens.filter(t=>u.kw.includes(C().aNorm(t))); return pool.sort((a,b)=>b.length-a.length)[0]; }
function noteDeck(){ let d=S().decks.find(x=>x.preset==="blurt-notes"); if(!d){ d=C().newDeck({name:"Boş sayfa notları", icon:"📝", preset:"blurt-notes"}); } return d; }

return [
  [/^#\/bos-sayfa$/, hub],
  [/^#\/bos-sayfa\/yaz$/, write],
];
};
