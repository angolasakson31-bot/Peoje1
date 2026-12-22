/* Öğrenme koçu: günlük plan, "kalıcı öğrenildi" takibi (ardışık yeniden öğrenme ölçütü), haftalık rapor.
   Ölçüt (Rawson & Dunlosky): bir bilgi en az 3 ayrı günde doğru hatırlanmış ve FSRS kararlılığı ≥ 30 gün ise "kalıcı"
   (bu eşikte modele göre 3 ay hiç bakılmasa da hatırlama olasılığı ~%75).
   app.js tarafından installCoach(H) ile kurulur. */
window.installCoach = function(H){
"use strict";
const {$, esc, DAY, todayKey} = H;
const S = () => H.S();
const save = () => H.save();
const view = (h,a) => H.view(h,a);
const C = () => H.cards;
const SOD = t => FSRS.startOfDay(t);
const dkey = t => todayKey(new Date(t));
const NEED_DAYS = 3, NEED_S = 30;

/* ---------- kalıcılık ---------- */
function successDays(){
  const m=new Map();
  for(const l of S().revlog){ if(l.g<2) continue; const k=l.c+":"+(l.d||0); let s=m.get(k); if(!s){ s=new Map(); m.set(k,s); } const dk=dkey(l.t); if(!s.has(dk)) s.set(dk,l.t); }
  return m;
}
/* Doğru hatırlanan gün sayısı kartın kendisinde durur (okn, okd, ok3); günlük kısalsa da kaybolmaz. */
function migrate(){
  if(S().okMig) return; const sd=successDays();
  for(const c of S().cards) (c.r||[]).forEach((st,i)=>{ if(!st || st.okn!=null) return; const d=sd.get(c.id+":"+i); if(!d) return;
    const ts=[...d.values()].sort((a,b)=>a-b); st.okn=ts.length; st.okd=dkey(ts[ts.length-1]); if(ts[NEED_DAYS-1]) st.ok3=ts[NEED_DAYS-1]; });
  S().okMig=1;
}
function credit(st,g,t){ if(g<2) return; const k=dkey(t); if(st.okd===k) return; st.okd=k; st.okn=(st.okn||0)+1; if(st.okn===NEED_DAYS) st.ok3=t; }
function mastery(ids){
  migrate(); const o={total:0, nw:0, learning:0, progress:0, kalici:0, steps:0, gainedWeek:0};
  const weekAgo=SOD(Date.now())-6*DAY;
  for(const c of S().cards){ if(ids && !ids.includes(c.dk)) continue; const d=C().deckById(c.dk); if(!d) continue;
    for(const dir of C().dirsOf(c,d)){ const st=(c.r||[])[dir]; o.total++;
      if(!st){ o.nw++; continue; }
      const n=st.okn||0; o.steps+=Math.min(NEED_DAYS,n);
      if(n>=NEED_DAYS && st.s>=NEED_S && !st.lf){ o.kalici++; if(st.ok3>=weekAgo) o.gainedWeek++; }
      else if(n>=1) o.progress++; else o.learning++;
    } }
  o.pct = o.total ? o.kalici/o.total : 0;
  return o;
}
const masteryBar = m => `<div class="mbar" title="kalıcı / yolda / öğreniliyor / yeni">
  <i class="k" style="width:${m.total?m.kalici/m.total*100:0}%"></i><i class="p" style="width:${m.total?m.progress/m.total*100:0}%"></i><i class="l" style="width:${m.total?m.learning/m.total*100:0}%"></i></div>`;

/* ---------- günlük plan ---------- */
function avgDaily(days=14){ const t0=SOD(Date.now()); const n=S().revlog.filter(l=>l.t>=t0-days*DAY && l.t<t0).length; return n/days; }
function blurtTopics(){ const last={}; for(const b of (S().blurts||[])){ const k=b.src.type+":"+(b.src.id||b.src.title); if(!last[k]||last[k].at<b.at) last[k]=b; } return Object.values(last); }
function plan(){
  const extra={planTask:H.planTask()};
  const t0=SOD(Date.now()), now=Date.now(), ct=H.cardsToday(), cfg=S().cfg;
  const revToday=S().revlog.filter(l=>l.t>=t0).length, tasks=[];
  if(ct.decks){
    const work=ct.due+ct.nw;
    if(work) tasks.push({icon:"🗂️", title:"Kart tekrarı", sub:[ct.due?ct.due+" tekrar":"", ct.nw?ct.nw+" yeni":""].filter(Boolean).join(" · "), mins:Math.max(1,Math.round((ct.due*8+ct.nw*25)/60)), href:"#/calis", done:false, main:true});
    else tasks.push({icon:"🗂️", title:"Kart tekrarı", sub:revToday?`${revToday} değerlendirme yapıldı`:"Bugün tekrarı gelen kart yok", mins:0, href:"#/kartlar", done:true});
  }
  for(const l of S().lists){
    const today=(l.reviews||[]).some(r=>r.date>=t0);
    if(l.due<=now) tasks.push({icon:"🏛️", title:"Saray: "+l.title, sub:`${l.items.length} öğe · zihninde yürü, test et`, mins:2, href:`#/yuru/l/${l.id}/test`, done:false});
    else if(today) tasks.push({icon:"🏛️", title:"Saray: "+l.title, sub:"Bugün test edildi", mins:0, href:`#/saray/${l.palaceId}`, done:true});
  }
  for(const b of blurtTopics()){
    if(b.at>=t0) tasks.push({icon:"📝", title:"Boş sayfa: "+b.src.title, sub:`Bugün yazıldı · %${Math.round(b.cov*100)}`, mins:0, href:"#/bos-sayfa", done:true});
    else if(b.due<=now) tasks.push({icon:"📝", title:"Boş sayfa: "+b.src.title, sub:"Bakmadan yeniden yaz", mins:5, href:"#/bos-sayfa", done:false});
  }
  if(extra.planTask) tasks.push(extra.planTask);
  const en=S().decks.some(d=>d.fl==="en" && d.bl!=="en"), enDone=S().en && S().en.last>=t0;
  if(en) tasks.push({icon:"🎧", title:"İngilizce: 5 dk dinle-yaz", sub:enDone?"Bugün pratik yapıldı":"Kelimeyi seste ve cümlede tanı", mins:enDone?0:5, href:"#/ingilizce/dikte", done:!!enDone, optional:true});
  const req=tasks.filter(t=>!t.optional), doneN=req.filter(t=>t.done).length;
  // koç notları
  const notes=[];
  const avg=avgDaily();
  if(ct.due>60 && avg>0 && ct.due>2.5*avg) notes.push({txt:`Tekrar birikti (${ct.due}). Bugün yeni kart almadan sadece tekrarları bitirmek en verimlisi.`, act:ct.nw?"stopnew":null, btn:"Bugün yeni kart alma"});
  if(S().revlog.length>=50 && now-(S().lastBackup||0)>14*DAY) notes.push({txt:S().lastBackup?"Son yedeğin 2 haftadan eski. İlerlemen yalnızca bu telefonda duruyor.":"Henüz hiç yedek almadın. İlerlemen yalnızca bu telefonda duruyor; tarayıcı verisi silinirse kaybolur.", act:"backup", btn:"⬇ Şimdi yedekle"});
  const h=new Date().getHours();
  if(h>=20 && revToday && !ct.due) notes.push({txt:"Uyumadan önce kısa bir tekrar, bugün öğrendiklerinin uykuda pekişmesine yardım eder. Sonra telefonu bırak 😴"});
  if(!revToday && h>=12 && ct.decks && ct.due) notes.push({txt:"Bugün henüz çalışmadın. 5 dakika bile seriyi ve tekrar ritmini korur."});
  return {tasks, total:req.length, done:doneN, mins:tasks.filter(t=>!t.done && !t.optional).reduce((a,t)=>a+t.mins,0), notes};
}
function ring(p, size=62){ const r=size/2-6, c=2*Math.PI*r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" class="rb"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" class="rf" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 ${size/2} ${size/2})"/>
    <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${Math.round(p*100)}%</text></svg>`; }
/* bir iş bitince sıradakine tek dokunuşla geç */
function nextHTML(){ const P=plan(), t=P.tasks.find(t=>!t.done && !t.optional);
  if(!t) return P.total?`<p class="center" style="color:var(--green);font-weight:700">🎉 Bugünün planı tamam</p>`:"";
  return `<a class="btn primary block" style="margin-top:12px" href="${t.href}">Sıradaki: ${t.icon} ${esc(t.title)} →</a>`; }
function planHTML(){
  const P=plan(), first=P.tasks.find(t=>!t.done && !t.optional); if(!P.tasks.length) return "";
  const p=P.total?P.done/P.total:1;
  return `<section class="card hero coach"><div class="spread" style="align-items:center"><div><div class="kicker">Öğrenme koçu · bugünün planı</div>
      <h2 style="margin:.15em 0">${P.done>=P.total?"Bugünlük tamam 🎉":`${P.total-P.done} görev · ~${Math.max(1,P.mins)} dk`}</h2></div>${ring(p)}</div>
    <div class="tasks">${P.tasks.map(t=>`<a class="task ${t.done?"done":""} ${t.main&&!t.done?"main":""}" href="${t.href}"><span class="ti">${t.done?"✓":t.icon}</span>
      <span class="tt"><b>${esc(t.title)}</b><small>${esc(t.sub)}${t.optional&&!t.done?" · isteğe bağlı":""}</small></span>${!t.done&&t.mins?`<small class="tm">${t.mins} dk</small>`:""}</a>`).join("")}</div>
    ${first?`<a class="btn primary block" style="margin-bottom:10px" href="${first.href}">▶ Başla</a>`:""}
    ${P.notes.map(n=>`<p class="cnote">💡 ${esc(n.txt)} ${n.act?`<button class="btn small" data-act="${n.act}">${esc(n.btn)}</button>`:""}</p>`).join("")}
    <a class="muted" style="font-size:.88rem" href="#/rapor">📈 Haftalık rapor ve kalıcı öğrenme →</a></section>`;
}
const planActs = () => ({ backup(){ H.exportBackup().then(()=>H.router()); }, stopnew(){ const c=S().cfg; S().newDay[todayKey()]=Math.max(S().newDay[todayKey()]||0, c.newPerDay); save(); H.toast("Bugün yeni kart yok — sadece tekrar"); H.router(); } });

/* ---------- haftalık rapor ---------- */
function minutes(from, to){ const ts=S().revlog.filter(l=>l.t>=from && l.t<to).map(l=>l.t).sort((a,b)=>a-b); let ms=0;
  for(let i=0;i<ts.length;i++){ const gap=i?ts[i]-ts[i-1]:0; ms += (i && gap<300000) ? gap : 10000; } return Math.round(ms/60000); }
function week(from){ const to=from+7*DAY, L=S().revlog.filter(l=>l.t>=from && l.t<to), rv=L.filter(l=>l.k===1);
  return {n:L.length, mins:minutes(from,to), days:new Set(L.map(l=>dkey(l.t))).size, ret: rv.length?rv.filter(l=>l.g>1).length/rv.length:null, nw:L.filter(l=>l.k===0).length}; }
function report(){
  const t0=SOD(Date.now()), a=week(t0-6*DAY), b=week(t0-13*DAY), m=mastery(null);
  const delta=(x,y,suf="")=>y==null||x==null?"":x>y?`<small class="up">▲ ${Math.round(x-y)}${suf}</small>`:x<y?`<small class="down">▼ ${Math.round(y-x)}${suf}</small>`:"";
  // ısı haritası: 16 hafta
  const counts={}; for(const l of S().revlog){ const k=dkey(l.t); counts[k]=(counts[k]||0)+1; } for(const d of S().days||[]) counts[d]=counts[d]||.5;
  const startDay=new Date(t0-(16*7-1)*DAY); const off=(startDay.getDay()+6)%7; const cells=[];
  for(let i=-off;i<16*7;i++){ const t=t0-(16*7-1-i)*DAY; const k=dkey(t), v=i<0?null:counts[k]||0;
    cells.push(v===null?`<i class="hm e"></i>`:`<i class="hm l${v===0?0:v<1?1:v<20?2:v<60?3:4}" title="${k}: ${Math.round(v)}"></i>`); }
  const hard=S().cards.flatMap(c=>(c.r||[]).map((r,i)=>r?{c,r,i}:null).filter(Boolean)).filter(x=>x.r.lapses>=2).sort((x,y)=>y.r.lapses-x.r.lapses).slice(0,8);
  const tips=[];
  if(a.ret!=null && a.ret<.8) tips.push("Hatırlama oranın %80'in altında. Yeni kart sayısını azalt ve zor kartlara anahtar kelime ya da fotoğraf ekle.");
  if(a.ret!=null && a.ret>.95 && S().cfg.ret>=.9) tips.push("Hatırlaman çok yüksek (%95+). Hedef hatırlamayı %85–90'a çekersen aynı bilgiyi daha az tekrarla korursun.");
  if(a.days<5 && a.n) tips.push(`Bu hafta ${a.days} gün çalıştın. Aralıklı tekrar her gün kısa çalışınca en iyi işler: günde 10 dakika, haftada 2 saatten iyidir.`);
  if(hard.length>=3) tips.push("Birkaç kart sürekli unutuluyor (aşağıda). Bunları bölmek, örnek cümle ya da canlı bir görüntü eklemek genelde çözer.");
  if(m.kalici && m.gainedWeek) tips.push(`Bu hafta ${m.gainedWeek} bilgi "kalıcı" seviyesine çıktı. Tekrarları seyrek sürdürürsen yerlerinde kalırlar.`);
  if(!tips.length) tips.push("Ritmin iyi. Aynı şekilde devam: her gün tekrarları bitir, yeni kartları sabit tut.");
  view(`<a href="#/" class="muted">← Bugün</a><h1>📈 Haftalık rapor</h1>
    <div class="grid2">
      <div class="card stat"><b>${a.n}</b><small>Değerlendirme ${delta(a.n,b.n)}</small></div>
      <div class="card stat"><b>${a.mins} dk</b><small>Kart çalışması ${delta(a.mins,b.mins," dk")}</small></div>
      <div class="card stat"><b>${a.days}/7</b><small>Çalıştığın gün ${delta(a.days,b.days)}</small></div>
      <div class="card stat"><b>${a.ret==null?"–":"%"+Math.round(a.ret*100)}</b><small>Gerçek hatırlama ${a.ret!=null&&b.ret!=null?delta(a.ret*100,b.ret*100," puan"):""}</small></div>
    </div>
    <div class="card" style="margin-top:12px"><h3>Kalıcı öğrenme</h3>
      <p class="muted" style="margin-top:0;font-size:.9rem">Bir bilgi <b>3 ayrı günde doğru hatırlandığında</b> ve hafızadaki kararlılığı 30 günü geçtiğinde "kalıcı" sayılır. Bu noktada modele göre 3 ay hiç bakmasan bile hatırlama ihtimalin yaklaşık %75. Bu bir tahmin, garanti değil.</p>
      <div class="spread"><b class="big-n">${m.kalici}</b><small class="muted">/ ${m.total} kart yüzü kalıcı${m.gainedWeek?` · bu hafta +${m.gainedWeek}`:""}</small></div>
      ${masteryBar(m)}
      <div class="legend"><span><i class="k"></i>Kalıcı ${m.kalici}</span><span><i class="p"></i>Yolda ${m.progress}</span><span><i class="l"></i>Öğreniliyor ${m.learning}</span><span><i></i>Yeni ${m.nw}</span></div>
      ${S().decks.map(d=>{ const x=mastery([d.id]); return x.total-x.nw?`<div class="mdeck"><span>${esc(d.icon||"")} ${esc(d.name)}</span><small>${x.kalici}/${x.total}</small>${masteryBar(x)}</div>`:""; }).join("")}
    </div>
    <div class="card"><h3>Son 16 hafta</h3><div class="heat">${cells.join("")}</div><small class="muted">Her kare bir gün; koyu = çok tekrar.</small></div>
    <div class="card"><h3>Koçun önerileri</h3><ul style="padding-left:1.2em;margin:0">${tips.map(t=>`<li style="margin-bottom:6px">${esc(t)}</li>`).join("")}</ul></div>
    ${hard.length?`<div class="card"><h3>En çok unutulanlar</h3><p class="muted" style="margin-top:0;font-size:.9rem">Dokun, ipucu/görüntü ekle ya da kartı ikiye böl.</p>
      ${hard.map(x=>`<a class="card-row" href="#/kart/${x.c.id}"><span class="cr-f">${esc(x.c.t==="cloze"?C().clozePlain(x.c.f):x.c.f||"(fotoğraf)")}</span><span class="cr-b">${esc(x.c.t?"":x.c.b)}</span><small class="cr-d">${x.r.lapses}× unutuldu</small></a>`).join("")}</div>`:""}`);
}

H.coach = {mastery, masteryBar, plan, planHTML, planActs, nextHTML, migrate, credit, blurtTopics};
migrate();
return [[/^#\/rapor$/, report]];
};
