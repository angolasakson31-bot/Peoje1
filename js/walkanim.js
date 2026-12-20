/* Animasyonlu saray yürüyüşü: kıvrılan bir yolda durak durak yürüyen karakter.
   Sahne SVG'dir; kamera yürüyeni takip eder. Görüntüyü kurmak yine kullanıcıya bırakılır,
   animasyon yalnızca yolu, sırayı ve "şimdi buradasın" hissini güçlendirir. */
window.WalkAnim = (function(){
"use strict";
const SPOT = [[/dış kapı|kapı/,"🚪"],[/paspas/,"🟫"],[/ayakkab/,"👟"],[/vestiyer|askı|portmanto/,"🧥"],[/lamba|avize|ışık/,"💡"],
  [/koltuk|kanepe|divan/,"🛋️"],[/sehpa/,"☕"],[/televizyon|tv/,"📺"],[/pencere|cam/,"🪟"],[/perde/,"🎭"],[/buzdolab/,"🧊"],
  [/ocak|fırın|mutfak/,"🍳"],[/lavabo|musluk/,"🚰"],[/banyo|küvet/,"🛁"],[/ayna/,"🪞"],[/duş/,"🚿"],[/yatak/,"🛏️"],
  [/gardırop|dolap|komodin|çekmece/,"🗄️"],[/balkon|teras/,"🌇"],[/masa/,"🍽️"],[/sandalye/,"🪑"],[/kitap/,"📚"],[/tuvalet|klozet/,"🚽"],
  [/saat/,"🕰️"],[/merdiven/,"🪜"],[/bahçe|ağaç/,"🌳"],[/çiçek|saksı|bitki/,"🪴"],[/halı|kilim/,"🧶"],[/bilgisayar|laptop/,"💻"],
  [/çamaşır/,"🧺"],[/araba|otopark|garaj/,"🚗"],[/asansör/,"🛗"],[/okul|sınıf|tahta/,"🏫"],[/ofis|iş/,"🏢"],[/koridor|hol/,"🚶"],
  [/salon/,"🛋️"],[/kalorifer|petek|soba/,"🔥"],[/telefon/,"📱"],[/çöp/,"🗑️"],[/park|bank/,"🏞️"],[/cami|kilise/,"🕌"],[/market|bakkal/,"🏪"]];
const WORD = {elma:"🍎",muz:"🍌",karpuz:"🍉",limon:"🍋",çilek:"🍓",üzüm:"🍇",armut:"🍐",kiraz:"🍒",havuç:"🥕",patlıcan:"🍆",domates:"🍅",
  soğan:"🧅",sarımsak:"🧄",ekmek:"🍞",simit:"🥯",peynir:"🧀",yumurta:"🥚",bal:"🍯",çay:"🍵",kahve:"☕",süt:"🥛",çorba:"🍲",pizza:"🍕",
  dondurma:"🍦",pasta:"🎂",şeker:"🍬",tuz:"🧂",zeytin:"🫒",mısır:"🌽",ceviz:"🌰",kedi:"🐱",köpek:"🐶",at:"🐴",inek:"🐄",koyun:"🐑",
  keçi:"🐐",tavuk:"🐔",horoz:"🐓",ördek:"🦆",kartal:"🦅",baykuş:"🦉",papağan:"🦜",penguen:"🐧",fil:"🐘",zürafa:"🦒",aslan:"🦁",
  kaplan:"🐯",ayı:"🐻",tilki:"🦊",kurt:"🐺",tavşan:"🐰",kaplumbağa:"🐢",yılan:"🐍",timsah:"🐊",balina:"🐳",yunus:"🐬",ahtapot:"🐙",
  yengeç:"🦀",karınca:"🐜",arı:"🐝",kelebek:"🦋",örümcek:"🕷️",salyangoz:"🐌",kurbağa:"🐸",maymun:"🐒",deve:"🐫",gemi:"🚢",uçak:"✈️",
  bisiklet:"🚲",araba:"🚗",otobüs:"🚌",tren:"🚆",kamyon:"🚚",traktör:"🚜",helikopter:"🚁",roket:"🚀",kayık:"🛶",motosiklet:"🏍️",
  balon:"🎈",paraşüt:"🪂",çekiç:"🔨",makas:"✂️",bıçak:"🔪",kaşık:"🥄",çatal:"🍴",tencere:"🍲",tava:"🍳",bardak:"🥛",şişe:"🍾",
  kova:"🪣",süpürge:"🧹",şemsiye:"☂️",anahtar:"🔑",kilit:"🔒",mum:"🕯️",lamba:"💡",saat:"⏰",ayna:"🪞",yastık:"🛏️",battaniye:"🛌",
  gitar:"🎸",davul:"🥁",keman:"🎻",piyano:"🎹",trompet:"🎺",top:"⚽",kaykay:"🛹",raket:"🎾",eldiven:"🧤",kask:"⛑️",şapka:"🎩",
  gözlük:"👓",ayakkabı:"👞",çorap:"🧦",kravat:"👔",ceket:"🧥",yüzük:"💍",kolye:"📿",taç:"👑",kitap:"📖",kalem:"✏️",silgi:"🧽",
  defter:"📓",cetvel:"📏",pusula:"🧭",harita:"🗺️",mektup:"✉️",zarf:"✉️",pul:"📮",telefon:"📱",kamera:"📷",radyo:"📻",televizyon:"📺",
  bilgisayar:"💻",robot:"🤖",pil:"🔋",mıknatıs:"🧲",ampul:"💡",dürbün:"🔭",ağaç:"🌳",çiçek:"🌸",gül:"🌹",lale:"🌷",kaktüs:"🌵",
  mantar:"🍄",yaprak:"🍃",taş:"🪨",kum:"🏖️",dağ:"⛰️",volkan:"🌋",şelale:"💦",bulut:"☁️",yıldırım:"⚡",gökkuşağı:"🌈",kar:"❄️",
  buz:"🧊",ateş:"🔥",güneş:"☀️",ay:"🌙",yıldız:"⭐",deniz:"🌊",ev:"🏠",kale:"🏰",köprü:"🌉",çadır:"⛺",para:"💰",hediye:"🎁",
  kupa:"🏆",madalya:"🥇",bayrak:"🚩",zil:"🔔",hamburger:"🍔",patates:"🥔",biber:"🌶️",çikolata:"🍫",kurabiye:"🍪",kek:"🧁",
  balık:"🐟",köpekbalığı:"🦈",dinozor:"🦖",ejderha:"🐉",hayalet:"👻",uzaylı:"👽",palyaço:"🤡",kral:"🤴",prenses:"👸",polis:"👮",
  doktor:"🧑‍⚕️",aşçı:"🧑‍🍳",bebek:"👶",süt:"🥛",fincan:"☕",makarna:"🍝",pirinç:"🍚",tereyağı:"🧈",deterjan:"🧴",sabun:"🧼",
  diş:"🦷",fırça:"🪥",ilaç:"💊",şırınga:"💉",gözlükler:"👓",çanta:"👜",bavul:"🧳",kutu:"📦",kumbara:"🐷",zar:"🎲",satranç:"♟️"};
const lower = s => String(s||"").toLocaleLowerCase("tr");
function spotEmoji(t){ const s=lower(t); for(const [re,e] of SPOT) if(re.test(s)) return e; return "📍"; }
function itemEmoji(t){ const s=lower(t).trim(); if(WORD[s]) return WORD[s];
  for(const w of s.split(/[^a-zçğıöşü]+/)){ if(WORD[w]) return WORD[w]; const root=Object.keys(WORD).find(k=>k.length>3 && w.startsWith(k)); if(root) return WORD[root]; }
  return ""; }
const esc = s => String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cut = (s,n) => { s=String(s||""); return s.length>n ? s.slice(0,n-1)+"…" : s; };
const RM = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

function create(host, stops){
  const W=360, VH=400, DY=160, TOP=150, n=stops.length;
  const G={x:180,y:46};
  const P=stops.map((_,k)=>({x:k%2?262:98, y:TOP+k*DY}));
  const HT=P[n-1].y+170;
  const segD=k=>{ const a=k?P[k-1]:G, b=P[k], c=k?DY*.55:50; return `M${a.x},${a.y} C${a.x},${a.y+c} ${b.x},${b.y-c} ${b.x},${b.y}`; };
  // süsler (her sarayda aynı yerde olsun diye sabit tohum)
  let seed=n*7+3; const rnd=()=>{ seed=(seed*9301+49297)%233280; return seed/233280; };
  const deco=[]; const DE=["🌳","🌲","🌿","🪴","🏺","🗿","⛲","🕯️","🌷","🍄"];
  for(let y=TOP-40; y<HT-40; y+=70){ const side=rnd()<.5; const x = side ? 18+rnd()*30 : W-48+rnd()*30; deco.push(`<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" class="wa-deco" font-size="${(18+rnd()*10).toFixed(0)}">${DE[Math.floor(rnd()*DE.length)]}</text>`); }
  const stars=Array.from({length:Math.round(HT/18)},()=>`<circle cx="${(rnd()*W).toFixed(0)}" cy="${(rnd()*HT).toFixed(0)}" r="${(rnd()*1.3+.3).toFixed(1)}" fill="#fff" opacity="${(rnd()*.5+.15).toFixed(2)}"/>`).join("");
  host.innerHTML = `<svg class="wa" viewBox="0 0 ${W} ${VH}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="Saray yolu">
    <defs><linearGradient id="waSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#201d47"/><stop offset="1" stop-color="#121029"/></linearGradient>
      <radialGradient id="waGlow"><stop offset="0" stop-color="#ffd77a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient></defs>
    <rect x="0" y="-400" width="${W}" height="${HT+800}" fill="url(#waSky)"/>${stars}
    <g class="wa-gate"><text x="${G.x}" y="${G.y-8}" text-anchor="middle" font-size="34">🏛️</text><text x="${G.x}" y="${G.y+16}" text-anchor="middle" class="wa-gtxt">GİRİŞ</text></g>
    ${deco.join("")}
    ${P.map((_,k)=>`<path d="${segD(k)}" class="wa-road"/>`).join("")}
    ${P.map((_,k)=>`<path d="${segD(k)}" class="wa-dash"/>`).join("")}
    ${P.map((_,k)=>`<path d="${segD(k)}" class="wa-done" id="wa-s${k}"/>`).join("")}
    ${P.map((p,k)=>`<g class="wa-stop" id="wa-n${k}" transform="translate(${p.x},${p.y})">
      <circle r="44" fill="url(#waGlow)" class="wa-glow"/>
      <circle r="29" class="wa-node"/><text y="10" text-anchor="middle" font-size="28">${spotEmoji(stops[k].locus)}</text>
      <text y="${k%2?-38:52}" text-anchor="middle" class="wa-lbl">${k+1}. ${esc(cut(stops[k].locus,18))}</text></g>`).join("")}
    <g id="wa-items"></g>
    <g id="wa-walker" transform="translate(${G.x},${G.y})"><g transform="translate(0,-30)"><ellipse rx="13" ry="4" cy="14" fill="#000" opacity=".35"/><g id="wa-wf"><text class="wa-man" text-anchor="middle" y="10" font-size="34">🚶</text></g></g></g>
  </svg>`;
  const svg=host.querySelector("svg"), walker=svg.querySelector("#wa-walker"), wf=svg.querySelector("#wa-wf"), items=svg.querySelector("#wa-items");
  const segs=P.map((_,k)=>svg.querySelector("#wa-s"+k)), lens=segs.map(s=>s.getTotalLength());
  segs.forEach((s,k)=>{ s.style.strokeDasharray=lens[k]; s.style.strokeDashoffset=lens[k]; });
  let cur=-1, raf=0, camY=0;
  const setCam = y => { camY=Math.max(-20, Math.min(HT-VH+20, y-VH*.42)); svg.setAttribute("viewBox",`0 ${camY.toFixed(1)} ${W} ${VH}`); };
  const place = (x,y,dir) => { walker.setAttribute("transform",`translate(${x.toFixed(1)},${y.toFixed(1)})`); if(dir) wf.setAttribute("transform", dir>0?"scale(-1,1)":""); setCam(y); };
  const nodes = () => P.forEach((_,k)=>{ const g=svg.querySelector("#wa-n"+k); g.classList.toggle("cur",k===cur); g.classList.toggle("past",k<cur); });
  setCam(G.y);
  function jump(i){ cancelAnimationFrame(raf); walker.classList.remove("moving"); cur=i;
    segs.forEach((s,k)=>s.style.strokeDashoffset = k<=i ? 0 : lens[k]); place(P[i].x,P[i].y,0); nodes(); }
  function moveTo(i, done){
    if(i!==cur+1 || RM()){ jump(i); done&&done(); return; }
    const seg=segs[i], L=lens[i], dur=Math.min(1900, 700+L*2.6), t0=performance.now();
    items.innerHTML=""; walker.classList.add("moving");
    const step = now => {
      if(!svg.isConnected){ return; }
      let t=Math.min(1,(now-t0)/dur); const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
      const p=seg.getPointAtLength(L*e), q=seg.getPointAtLength(Math.min(L,L*e+2));
      seg.style.strokeDashoffset = L*(1-e);
      place(p.x,p.y, Math.abs(q.x-p.x)>.05 ? (q.x>p.x?1:-1) : 0);
      if(t<1) raf=requestAnimationFrame(step); else { walker.classList.remove("moving"); cur=i; nodes(); done&&done(); }
    };
    raf=requestAnimationFrame(step);
  }
  /* durakta nesne balonu: state = "hidden" | "shown" | "none" */
  function bubble(i, state, text, ok){
    items.innerHTML=""; if(state==="none" || i<0) return;
    const p=P[i], bx = i%2 ? p.x-118 : p.x+118, by=p.y-6, em = state==="hidden" ? "❓" : (itemEmoji(text)||"✨");
    items.innerHTML = `<g transform="translate(${bx},${by})"><g class="wa-bub ${state==="hidden"?"q":"pop"} ${ok===true?"ok":ok===false?"no":""}">
      <line x1="${i%2?46:-46}" y1="0" x2="${i%2?60:-60}" y2="0" class="wa-tie"/>
      <rect x="-56" y="-38" width="112" height="${state==="hidden"?70:80}" rx="16" class="wa-card"/>
      <text y="${state==="hidden"?8:2}" text-anchor="middle" font-size="${state==="hidden"?34:32}">${em}</text>
      ${state==="shown"?`<text y="31" text-anchor="middle" class="wa-itxt">${esc(cut(text,13))}</text>`:""}</g></g>`;
  }
  function mark(i, ok){ const g=svg.querySelector("#wa-n"+i); if(g){ g.classList.remove("ok","no"); g.classList.add(ok?"ok":"no"); } }
  return {moveTo, jump, bubble, mark, destroy(){ cancelAnimationFrame(raf); }};
}
return {create, spotEmoji, itemEmoji};
})();
