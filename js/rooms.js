/* Hazır saraylar: çizimli odalar, sarayı öğrenme oyunu ve oda içinde kameralı yürüyüş.
   Tasarım kuralları: her oda ışık, renk ve yerleşim olarak farklı; her durakta abartılı, hareketli TEK bir olay;
   odayı küçük bir hikâye bağlar. Olay durağa aittir; ezberlenecek öğe onun üstüne eklenir. */
(function(){
"use strict";
/* I(simge, ad, hareket, olay, [[ek simge, dx, dy, ölçek, hareket]]) — dx/dy/ölçek nesne boyuna oranlı, (0,0) nesnenin tabanı */
const I = (e, n, a, d, x) => ({e, n, a, d, x: x || []});
const R = (name, bg, lay, story, items) => ({name, bg, lay, story, items});
const P = [
 {id:"beden", icon:"🧍", name:"Bedenim", desc:"En kolayı: hep yanında, sırası zaten belli. Kısa listeler için birebir.", rooms:[
  R("Baştan ayağa","body",null,"Tepeden başla, aşağı in. Her noktaya elinle dokun ve oradaki tuhaflığı hisset: sıcak, ağır, gıdıklayan…",[
   I("🔥","Saç","flick","Saçların alev alev yanıyor, ısısını alnında hissediyorsun"),
   I("👀","Gözler","pulse","Gözlerin portakal kadar büyümüş, yuvalarından fırlıyor"),
   I("🥕","Burun","sway","Burnun havuca dönmüş, bir tavşan ucunu kemiriyor",[["🐇",.75,-.05,.7,"bounce"]]),
   I("🌋","Ağız","shake","Ağzından lav fışkırıyor, dilin yanıyor"),
   I("🐍","Boyun","sway","Boynuna soğuk bir yılan atkı gibi dolanmış"),
   I("🦜","Omuz","bounce","Omzundaki papağan kulağına bağırıyor"),
   I("🥁","Kalp","pulse","Kalbin davul: her atışta göğsün zıplıyor"),
   I("🌀","Göbek","spin","Göbeğin girdap olmuş, her şeyi içine çekiyor"),
   I("🏀","Diz","bounce","Dizin basket topu gibi sekiyor"),
   I("🛹","Ayak","gallop","Ayağın kaykaya yapışmış, durduramıyorsun")])]},
 {id:"kraliyet", icon:"🏰", name:"Kraliyet Sarayı", desc:"Klasik saray: bahçeden kuleye çıkan 4 bölüm. Kalıcı bilgiler için iyi bir ana saray.", rooms:[
  R("Büyülü bahçe","garden","A","Taçlı at gülü koklar, gül onu ısırır; at yaşlı gözlerle fıskiyeye koşar, ejderha uyanır, dev kapı çarpar.",[
   I("🐎","Taçlı at","gallop","Taç takmış at şaha kalkıp altın nal fırlatıyor",[["👑",-.36,-.86,.36]]),
   I("🌹","Isıran gül","sway","Adam boyu gülün dişleri var, sana doğru uzanıp ısırıyor",[["👄",0,-.62,.36,"pulse"]]),
   I("⛲","Çikolata fıskiyesi","pulse","Fıskiyeden su değil sıcak çikolata fışkırıyor, kokusu sarıyor",[["🍫",-.42,-.75,.32,"float"],["🍫",.42,-.85,.32,"float"]]),
   I("🐉","Hapşıran ejderha","shake","Ejderha hapşırıyor, burnundan alev çıkıyor",[["🔥",-.62,-.4,.42,"flick"]]),
   I("🚪","Gülen kapı","sway","Kapı kahkaha atarak açılıp açılıp çarpıyor",[["🤣",0,-.42,.42,"shake"]])]),
  R("Taht salonu","hall","B","Kalkana şimşek çarpar, saat erir, tahttaki kedi uyanır, taç uçar, trompet konfeti patlatır.",[
   I("🛡️","Şimşekli kalkan","shake","Kalkana durmadan şimşek çarpıyor, gümbürtüsü sağır ediyor",[["⚡",.3,-.75,.6,"flick"]]),
   I("🕰️","Eriyen saat","sway","Saat peynir gibi eriyip yere damlıyor",[["💧",.1,.12,.36,"drip"]]),
   I("🪑","Kedi kralın tahtı","float","Altın tahtta dev bir kedi oturmuş, sana emir veriyor",[["😼",0,-.4,.46,"sway"],["👑",0,-.8,.3,"sway"]]),
   I("👑","Uçan taç","float","Taç kanat takmış, başına konmaya çalışıyor",[["🪽",-.55,-.3,.5,"flap"],["🪽",.55,-.3,.5,"flap"]]),
   I("🎺","Patlayan trompet","shake","Trompet öyle bir çalıyor ki içinden konfeti patlıyor",[["🎉",-.45,-.75,.55,"pulse"]])]),
  R("Dev mutfağı","kitchen","C","Kovadan ahtapot çıkar, kazanı karıştırır; ocak kükrer, peyniri fareler taşır, bıçak dans eder.",[
   I("🪣","Ahtapotlu kova","sway","Kovadan bir ahtapot taşıyor, kollarıyla seni çekiyor",[["🐙",0,-.72,.75,"bounce"]]),
   I("🍲","Göz çorbası","shake","Kazanda gözler kaynıyor, hepsi sana bakıyor",[["👁️",-.22,-.8,.3,"float"],["👁️",.2,-.95,.3,"float"]]),
   I("🔥","Kükreyen ocak","flick","Ateşin içinden bir aslan kükrüyor, yüzün yanıyor",[["🦁",0,-.14,.52,"pulse"]]),
   I("🧀","Kaçan peynir","gallop","Üç fare koca peyniri sırtlamış kaçırıyor",[["🐁",-.3,.1,.36,"bounce"],["🐁",.05,.12,.36,"bounce"],["🐁",.38,.1,.36,"bounce"]]),
   I("🔪","Dans eden bıçak","spin","Bıçak kendi kendine dönüp domatesi parçalıyor",[["🍅",-.4,.05,.45,"pulse"]])]),
  R("Yıldız kulesi","tower","D","Baykuş seni azarlar, kaçıp buluta giden merdivene tırmanırsın, teleskop Ay'ı yakalar, çan çatlar, elmas ağlar.",[
   I("🦉","Gözlüklü baykuş","sway","At kadar baykuş gözlüğünün üstünden seni azarlıyor",[["👓",0,-.62,.42]]),
   I("🪜","Buluta giden merdiven","float","Merdiven basamak basamak buluta tırmanıyor",[["☁️",0,-.95,.7,"float"]]),
   I("🔭","Ay'ı yakalayan teleskop","sway","Teleskop Ay'ı kancalamış, çekiyor",[["🌛",.45,-.8,.5,"pulse"]]),
   I("🔔","Çığlık atan çan","shake","Çan çalmıyor, çığlık atıyor; kulaklarını kapatıyorsun",[["😱",0,-.3,.42,"shake"]]),
   I("💎","Ağlayan elmas","pulse","Araba kadar elmas ışıl ışıl gözyaşı döküyor",[["💧",-.26,.02,.3,"drip"],["💧",.26,.02,.3,"drip"]])])]},
 {id:"korsan", icon:"🏴‍☠️", name:"Korsan Adası", desc:"Macera rotası: sahil, gemi, orman, mağara. Renkli ve hareketli, akılda kolay kalır.", rooms:[
  R("Batan güneş sahili","beach","C","Kayığı köpekbalığı ısırır, yengeç gitar çalar, palmiyeden ananas yağar, fener göz kırpar, kabuk şarkı söyler.",[
   I("🛶","Isırılan kayık","gallop","Köpekbalığı kayığı ısırmış, bırakmıyor",[["🦈",.35,-.42,.62,"shake"]]),
   I("🦀","Rockçı yengeç","bounce","Dev yengeç kıskaçlarıyla gitar parçalıyor",[["🎸",.2,-.42,.6,"shake"]]),
   I("🌴","Ananas yağdıran palmiye","sway","Palmiyeden kafana ananas yağıyor",[["🍍",-.32,-.2,.34,"drip"],["🍍",.3,-.3,.34,"drip"]]),
   I("🗼","Göz kırpan fener","sway","Fenerin tepesinde kocaman bir göz sana göz kırpıyor",[["👁️",0,-.72,.3,"pulse"]]),
   I("🐚","Şarkı söyleyen kabuk","pulse","Kabuk opera söylüyor, sesi kumu titretiyor",[["🎵",-.4,-.85,.34,"float"],["🎶",.3,-1,.36,"float"]])]),
  R("Fırtınadaki gemi","ship","D","Çapayı balina yutar, fıçıdan rom fışkırır, iskelet bayrak sallar, papağan emreder, bomba sayar.",[
   I("🐋","Çapa yutan balina","bounce","Balina çapayı yutmuş, gemiyi peşinden sürüklüyor",[["⚓",-.4,-.02,.46,"sway"]]),
   I("🛢️","Taşan fıçı","shake","Fıçı delinmiş, her yanından köpük fışkırıyor",[["💦",-.45,-.6,.5,"pulse"],["💦",.45,-.75,.5,"pulse"]]),
   I("🏴‍☠️","Kahkaha atan bayrak","sway","Bayraktaki kafatası kahkaha atıyor",[["💀",0,-.75,.5,"shake"]]),
   I("🦜","Kaptan papağan","bounce","Papağan kaptan olmuş, şapkasıyla emir yağdırıyor",[["🎩",.02,-.86,.42]]),
   I("💣","Geri sayan bomba","pulse","Bomba üç, iki, bir diye bağırıyor",[["⏰",0,-.18,.42,"shake"]])]),
  R("Vahşi orman","jungle","A","Maymun muz telefonuyla konuşur, bitki kelebek yutar, yanardağ popcorn püskürtür, kaplan şemsiye açar, yılan fili yutar.",[
   I("🐒","Telefoncu maymun","bounce","Maymun muzu telefon yapmış, bağıra bağıra konuşuyor",[["🍌",.32,-.6,.42,"shake"]]),
   I("🌺","Kelebek yutan çiçek","pulse","Araba kadar çiçek kapanıp kelebeği yutuyor",[["🦋",.05,-.85,.45,"flap"]]),
   I("🌋","Popcorn yanardağı","shake","Yanardağdan lav değil patlamış mısır yağıyor",[["🍿",-.4,-.9,.36,"float"],["🍿",.4,-1,.36,"float"]]),
   I("🐅","Şemsiyeli kaplan","gallop","Kaplan ıslanmamak için pembe şemsiye açmış",[["☂️",0,-.65,.56,"sway"]]),
   I("🐍","Fil yutan yılan","sway","Yılan bir fili yutmuş, ortası top gibi şişmiş",[["🐘",-.05,-.12,.44,"pulse"]])]),
  R("Hazine mağarası","cave","B","Mumu hayalet üfler, yarasa baş aşağı uyur, dev kafatası gözünden ateş saçar, örümcek örer, altın yağar.",[
   I("🕯️","Hayaletin üflediği mum","flick","Hayalet mumu söndürmeye çalışıyor, ense kökün buz kesiyor",[["👻",.5,-.6,.6,"float"]]),
   I("🦇","Pijamalı yarasa","flap","Yarasa baş aşağı asılmış, gürültüyle horluyor",[["💤",.4,-.8,.44,"float"]]),
   I("💀","Dev kafatası","bounce","Ev kadar kafatası gözlerinden mor ateş saçıyor, dişlerini takırdatıyor",[["🔥",-.2,-.42,.26,"flick"],["🔥",.2,-.42,.26,"flick"]]),
   I("🕷️","Terzi örümcek","float","Örümcek ağdan sana kazak örüyor",[["🧶",.4,-.1,.44,"spin"]]),
   I("💰","Altın yağmuru","shake","Torba patlıyor, altınlar şangır şungur üstüne yağıyor",[["🪙",-.42,-.7,.32,"drip"],["🪙",.4,-.85,.32,"drip"]])])]},
 {id:"uzay", icon:"🚀", name:"Uzay Üssü", desc:"Fırlatmadan yabancı gezegene. Fen, sayı ve teknik konular için ayrı bir dünya.", rooms:[
  R("Fırlatma merkezi","control","B","Astronot pizza yer, bilgisayar terler, roket fırlar, anten dans eder, kırmızı düğmeye basılır.",[
   I("🧑‍🚀","Pizzacı astronot","float","Astronot kaskının içine pizza sıkıştırmış, peynir akıyor",[["🍕",.42,-.35,.46,"sway"]]),
   I("🖥️","Terleyen bilgisayar","shake","Bilgisayar terliyor, ekranından dil çıkarıyor",[["🥵",0,-.42,.44,"shake"]]),
   I("🚀","İnekli roket","float","Roket fırlıyor, sırtında bir inek möö diye bağırıyor",[["🐄",.3,-.72,.42,"shake"],["🔥",-.42,.02,.4,"flick"]]),
   I("📡","Düğün çalan anten","sway","Antenden bangır bangır düğün müziği geliyor",[["🎶",.42,-.85,.44,"float"]]),
   I("🔴","Kırmızı düğme","pulse","Üstünde BASMA yazan dev düğme; elin kendiliğinden gidiyor",[["👇",0,-.72,.52,"bounce"]])]),
  R("Yerçekimsiz modül","station","D","Robot hüngür ağlar, pil koşuya çıkar, yatak uçar, kaktüs sarılır, bisikleti hamster sürer.",[
   I("🤖","Ağlayan robot","shake","Oda boyu robot hüngür hüngür ağlıyor, gözünden yağ akıyor",[["💧",-.22,-.3,.26,"drip"],["💧",.22,-.3,.26,"drip"]]),
   I("🔋","Koşan pil","bounce","Pil spor ayakkabı giymiş, yerinde duramıyor",[["👟",-.16,.08,.36,"bounce"],["👟",.2,.08,.36,"bounce"]]),
   I("🛏️","Uçan yatak","float","Yatak havada süzülüyor, içinde koyun horluyor",[["🐑",.05,-.42,.5,"sway"]]),
   I("🌵","Sarılan kaktüs","sway","Kaktüs sana sarılmak istiyor, dikenleri batıyor",[["🤗",0,-.55,.4,"pulse"]]),
   I("🚲","Hamster bisikleti","gallop","Kocaman bir hamster nefes nefese pedal çeviriyor",[["🐹",0,-.6,.52,"bounce"]])]),
  R("Çılgın laboratuvar","lab","C","Mikroptan canavar çıkar, tüp taşar, DNA salıncak olur, mıknatıs kaşık çeker, beyin tartılır.",[
   I("🔬","Canavarlı mikroskop","shake","Mikroskoptaki mikrop büyüyüp dışarı çıkıyor",[["👾",.38,-.75,.52,"bounce"]]),
   I("🧪","Taşan deney tüpü","sway","Tüpten yeşil köpük taşıyor, köpüğün içinde kurbağa var",[["🐸",.25,-.85,.46,"bounce"]]),
   I("🧬","DNA salıncağı","spin","Bir maymun DNA sarmalından kayıyor",[["🐵",.1,-.85,.42,"bounce"]]),
   I("🧲","Obur mıknatıs","shake","Mıknatıs bütün çatal kaşıkları kendine yapıştırıyor",[["🥄",-.42,-.75,.4,"shake"],["🍴",.42,-.8,.42,"shake"]]),
   I("⚖️","Beyin terazisi","sway","Terazide beyinle tüy tartılıyor, tüy ağır geliyor",[["🧠",-.36,-.4,.34,"bounce"],["🪶",.36,-.25,.34,"bounce"]])]),
  R("Yabancı gezegen","planet","A","Uzaylı çay ikram eder, daire inek kaçırır, gezegen hulahop çevirir, yıldız erir, küre seni gösterir.",[
   I("👽","Çaycı uzaylı","sway","Uzaylı ince belli bardakta çay uzatıyor",[["🍵",.45,-.12,.46,"float"]]),
   I("🛸","İnek kaçıran daire","float","Uçan daire bir ineği ışınla yukarı çekiyor",[["🐄",0,.12,.42,"float"]]),
   I("🪐","Hulahopçu gezegen","sway","Gezegen halkasını hulahop gibi çevirip gülüyor",[["😂",0,-.36,.36,"shake"]]),
   I("☄️","Eriyen kuyruklu yıldız","gallop","Kuyruklu yıldız dondurmaymış, eriyip damlıyor",[["🍦",-.3,-.15,.5,"shake"]]),
   I("🔮","Seni gösteren küre","pulse","Kürenin içinde kendini görüyorsun, el sallıyor",[["🙋",0,-.42,.38,"sway"]])])]},
 {id:"istanbul", icon:"🌉", name:"İstanbul Turu", desc:"Gerçek yerler, gerçek sıra: Sultanahmet'ten Moda'ya. Şehri biliyorsan öğrenmesi çok hızlı.", rooms:[
  R("Tarihi Yarımada","oldcity","A","Camiye balon bağlanır, sarnıçta Medusa bakar, hançer dans eder, nazarlık göz kırpar, biber ağlatır.",[
   I("🕌","Sultanahmet Camii","float","Cami yüzlerce balonla yerden havalanıyor",[["🎈",-.4,-.85,.4,"float"],["🎈",.4,-.95,.4,"float"]]),
   I("🏛️","Yerebatan Sarnıcı","shake","Sütunların arasından yılan saçlı Medusa fırlıyor",[["🐍",-.35,-.5,.36,"sway"],["🧟‍♀️",0,-.1,.5,"pulse"],["🐍",.35,-.5,.36,"sway"]]),
   I("🗡️","Topkapı Sarayı","spin","Topkapı hançeri havada dönüyor, zümrütleri saçılıyor",[["💚",.4,-.7,.34,"float"]]),
   I("🧿","Kapalıçarşı","pulse","Kapı kadar nazarlık seni gözüyle takip ediyor, halının üstünde uçuyor",[["🧞",.45,-.6,.5,"float"]]),
   I("🌶️","Mısır Çarşısı","shake","Dev biberden alev çıkıyor, gözlerin yaşarıyor",[["😭",.36,-.75,.44,"shake"]])]),
  R("Beyoğlu gecesi","street","D","Köprüde balık seni oltaya takar, kuleden Hezarfen uçar, tramvayı kedi sürer, dev simit yuvarlanır, saatten horoz fırlar.",[
   I("🎣","Galata Köprüsü","sway","Oltayı balık tutuyor, ucunda sen varsın",[["🐟",.42,-.75,.55,"shake"]]),
   I("🗼","Galata Kulesi","sway","Kulenin tepesinden Hezarfen kanat takıp uçuyor",[["🦅",.5,-.95,.5,"flap"]]),
   I("🚋","İstiklal tramvayı","gallop","Tramvayı bir kedi sürüyor, zili hiç bırakmıyor",[["😺",0,-.34,.38,"bounce"],["🔔",.4,-.82,.32,"shake"]]),
   I("🥯","Taksim simitçisi","spin","Dev simit tekerlek gibi yuvarlanıyor, susamları yağıyor"),
   I("🕰️","Dolmabahçe Saat Kulesi","shake","Saatin içinden guguk kuşu yerine horoz fırlıyor",[["🐓",.3,-.85,.46,"bounce"]])]),
  R("Mehtapta Boğaz","sea","C","Kumpir patlar, köprüde deve yürür, hisardan top atılır, vapuru yunus çeker, martı simidini kapar.",[
   I("🥔","Ortaköy kumpiri","shake","Kayık kadar kumpir patlıyor, kaşarı uzuyor",[["🧀",-.3,-.75,.4,"float"],["🌽",.35,-.8,.4,"float"]]),
   I("🌉","Boğaz Köprüsü","pulse","Köprünün üstünde kocaman bir deve ağır ağır yürüyor",[["🐪",0,-.7,.62,"gallop"]]),
   I("🏰","Rumeli Hisarı","shake","Hisar gülle yerine karpuz fırlatıyor",[["🍉",.42,-.85,.44,"float"],["💥",0,-.85,.4,"pulse"]]),
   I("⛴️","Vapur","gallop","Vapuru dev bir yunus çekiyor, düdüğü ötüyor",[["🐬",-.52,-.1,.56,"bounce"]]),
   I("🕊️","Simit kapan martı","flap","Martı elindeki simidi kapıp kahkaha atıyor",[["🥯",-.42,-.3,.42,"sway"]])]),
  R("Anadolu yakasında bahar","park","B","Çamlıca'dan müzik taşar, kuledeki yılan sepetten çıkar, gardan tren uçar, boğa çiçek koklar, çay taşar.",[
   I("📡","Çamlıca Kulesi","sway","Kule mikrofon olmuş, bütün şehre şarkı söylüyor",[["🎤",.42,-.6,.5,"shake"]]),
   I("🏝️","Kız Kulesi","float","Üzüm sepetinden efsanedeki yılan çıkıyor",[["🍇",.52,-.02,.4],["🐍",.56,-.34,.4,"sway"]]),
   I("🚂","Haydarpaşa Garı","gallop","Tren rayından çıkmış, üstüne üstüne geliyor",[["💨",-.42,-.8,.5,"float"]]),
   I("🐂","Kadıköy boğası","shake","Boğa pembe etek giymiş, burnundan soluyor",[["🩰",0,-.12,.44,"sway"]]),
   I("🍵","Moda çay bahçesi","bounce","Havuz kadar çay bardağında biri yüzüyor",[["🏊",0,-.62,.5,"sway"]])])]}
];
const count = t => t.rooms.reduce((a, r) => a + r.items.length, 0);
/* düz sıra: k → {oda, nesne} */
const flat = t => t.rooms.flatMap((r, ri) => r.items.map((it, i) => ({r, ri, i, it})));

/* ---------- çizim ---------- */
const LAY = {
  A: [[54,250,76],[98,156,54],[184,146,62],[272,158,58],[306,254,78]],
  B: [[50,256,74],[72,146,50],[182,212,112],[292,146,52],[312,258,74]],
  C: [[50,160,58],[108,264,82],[182,152,60],[246,268,82],[314,162,60]],
  D: [[72,266,108],[104,128,48],[190,186,66],[270,130,50],[304,264,82]]};
const BODY = [[180,42,46,62],[180,82,40,300],[180,108,30,58],[180,138,34,302],[180,164,34,58],[232,176,42,306],[200,214,36,300],[172,240,32,56],[158,276,28,62],[200,298,36,300]];
const at = (r, i) => r.bg === "body" ? BODY[i] : LAY[r.lay][i];
const n = (k, f) => Array.from({length:k}, (_, i) => f(i)).join("");
const g = (id, ...c) => `<linearGradient id="rm-${id}" x2="0" y2="1">${c.map((x, i) => `<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join("")}</linearGradient>`;
const gh = (id, ...c) => g(id, ...c).replace('x2="0" y2="1"', 'x2="1" y2="0"');
const glow = (id, c, o) => `<radialGradient id="rm-${id}"><stop stop-color="${c}" stop-opacity="${o||.9}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const all = (id) => `<rect width="360" height="300" fill="url(#rm-${id})"/>`;
/* uçuşan parçacıklar: ateşböceği, kar, köz, yaprak */
const dust = (k, c, dir, r) => `<g class="rm-dust ${dir}">${n(k, i => `<circle cx="${(i*83+17)%360}" cy="${(i*57+20)%280}" r="${(r||1.6)*(1+i%3*.4)}" fill="${Array.isArray(c)?c[i%c.length]:c}" style="animation-delay:-${i*.7%6}s"/>`)}</g>`;
const stars = n(46, i => `<circle cx="${i*67%360}" cy="${i*41%170}" r="${.6+i%4*.4}" fill="#fff" opacity="${.4+i%3*.3}"/>`);
const beams = (c, o) => n(4, i => `<path d="M${40+i*86} -10L${70+i*86} -10L${130+i*86} 300L${30+i*86} 300Z" fill="${c}" opacity="${o}"/>`);
const tiles = (c, o) => `<g stroke="${c}" stroke-opacity="${o}" stroke-width="1.2">${n(13, i => `<path d="M${180+(i-6)*20} 158L${180+(i-6)*78} 300"/>`)}${n(6, i => `<path d="M0 ${164+i*i*5+i*3}H360"/>`)}</g>`;
const side = `<path d="M0 0L62 28V158L0 196ZM360 0L298 28V158L360 196Z" fill="#000" opacity=".28"/>`;
const hill = (y, c, k) => `<path d="M0 ${y}Q${60+k} ${y-46} 130 ${y-10}T250 ${y-16}T360 ${y-6}V300H0Z" fill="${c}"/>`;
const wins = (x, y, w, h, c) => `<path d="M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z" fill="${c}"/>`;
const BG = {
  body: () => `<defs>${g("bd","#2b1a5e","#7b3fa0","#f08a6b")}${gh("sk","#f3c39b","#d99467")}${gh("sh","#2fa7a0","#1b6f7d")}${glow("bg","#ffd986",.55)}</defs>${all("bd")}<circle cx="180" cy="120" r="170" fill="url(#rm-bg)"/>${n(16, i => `<path d="M180 130L${180+400*Math.cos(i*.3927)} ${130+400*Math.sin(i*.3927)}L${180+400*Math.cos(i*.3927+.16)} ${130+400*Math.sin(i*.3927+.16)}Z" fill="#fff" opacity=".07"/>`)}
    <path d="M132 178Q104 190 96 246L112 250Q122 214 140 204ZM228 178Q256 190 264 246L248 250Q238 214 220 204Z" fill="url(#rm-sk)"/><path d="M130 176Q180 156 230 176L222 250H138Z" fill="url(#rm-sh)"/><path d="M138 248H222L216 300H188L180 262L172 300H144Z" fill="#2a3c86"/><rect x="164" y="140" width="32" height="30" fill="#d99467"/><ellipse cx="180" cy="92" rx="54" ry="60" fill="url(#rm-sk)"/><ellipse cx="124" cy="96" rx="9" ry="14" fill="#e3a87c"/><ellipse cx="236" cy="96" rx="9" ry="14" fill="#d08c60"/><circle cx="146" cy="116" r="9" fill="#ff7a7a" opacity=".35"/><circle cx="214" cy="116" r="9" fill="#ff7a7a" opacity=".35"/>`,
  garden: () => `<defs>${g("ga","#3b2a86","#c065b5","#ffc48a")}${g("gb","#4a8f4d","#1d4f37")}${g("gc","#f4e3ff","#9a7fd0")}${glow("gs","#fff0b8")}</defs>${all("ga")}<circle cx="292" cy="62" r="80" fill="url(#rm-gs)"/><circle cx="292" cy="62" r="22" fill="#fff3c9"/>${hill(150,"#7a4f9e",0)}
    <g fill="url(#rm-gc)"><path d="M112 170V84H126V74H138V84H152V98H164V56H176V46H190V56H202V98H214V84H228V74H240V84H254V170Z"/></g><path d="M106 84L132 36L158 84ZM158 56L183 4L208 56ZM208 84L234 36L260 84Z" fill="#d2457e"/><path d="M132 36V20L146 26L132 31M183 4V-8L200 -2L183 3M234 36V20L248 26L234 31" fill="#ffd34d" stroke="#ffd34d"/>${[126,176,228].map(x => wins(x,96,12,22,"#ffdf80")).join("")}${wins(170,130,26,40,"#5a2c66")}
    <path d="M0 170Q90 150 180 160T360 164V300H0Z" fill="url(#rm-gb)"/><path d="M174 162H192Q170 200 230 236T250 300H120Q90 240 160 210T174 162" fill="#e9cfa1" opacity=".8"/>${n(8, i => `<circle cx="${i*52}" cy="${168+i%2*6}" r="${13+i%3*4}" fill="#256b43"/><circle cx="${i*52+6}" cy="${162+i%2*6}" r="3" fill="#ff8fc0"/>`)}${dust(16,["#ffd1ea","#ff8fc0","#ffe9a8"],"down",2)}`,
  hall: () => `<defs>${g("ha","#3a0a1e","#8f1f3f")}${g("hb","#e7b75f","#7d4a1b")}${gh("hc","#8d6a34","#ffe7ab","#8d6a34")}${g("hd","#d2234a","#6d0b24")}${glow("hg","#ffe19a",.7)}</defs>${all("ha")}${[72,132,206,266].map(x => wins(x,34,24,86,"#ffd98a")+`<path d="M${x+12} 34V120M${x} 74H${x+24}" stroke="#7a3b20" stroke-width="2"/>`).join("")}${side}<path d="M0 300V196L62 158H298L360 196V300Z" fill="url(#rm-hb)"/>${tiles("#5b2f0e",.5)}
    <path d="M146 158H214L262 300H98Z" fill="url(#rm-hd)"/><path d="M152 158L108 300M208 158L252 300" stroke="#ffd34d" stroke-width="3"/>${[54,112,238,296].map(x => `<rect x="${x}" y="12" width="14" height="150" fill="url(#rm-hc)"/><rect x="${x-4}" y="8" width="22" height="8" fill="#ffe7ab"/><rect x="${x-4}" y="156" width="22" height="9" fill="#c79a4c"/>`).join("")}
    ${beams("#ffe19a",.07)}<circle cx="180" cy="40" r="70" fill="url(#rm-hg)"/><path d="M180 0V24M150 40Q180 60 210 40M150 40V32M180 50V30M210 40V32" stroke="#ffd34d" stroke-width="3" fill="none"/>${[150,180,210].map(x => `<circle cx="${x}" cy="28" r="4" fill="#fff6cf"/>`).join("")}${dust(12,"#ffe19a","up",1.3)}`,
  kitchen: () => `<defs>${g("ka","#5a2a1c","#b4633a")}${g("kb","#4b2418","#8b4a2c")}${glow("kg","#ff8a2b",.95)}</defs>${all("ka")}${n(8, i => n(9, j => `<rect x="${j*44-(i%2)*22}" y="${i*21}" width="42" height="19" rx="2" fill="#000" opacity="${.05+(i*7+j*5)%4*.05}"/>`))}${side}<path d="M108 164V96Q180 40 252 96V164Z" fill="#2a120c" stroke="#d99a66" stroke-width="9"/><circle cx="180" cy="140" r="96" fill="url(#rm-kg)"/>
    <path d="M66 26H294" stroke="#2b1a14" stroke-width="5"/>${n(6, i => `<path d="M${84+i*38} 28V${42+i%2*8}" stroke="#2b1a14" stroke-width="3"/><circle cx="${84+i*38}" cy="${54+i%2*8}" r="12" fill="${i%2?"#c77b3b":"#7a8292"}"/><circle cx="${80+i*38}" cy="${50+i%2*8}" r="4" fill="#fff" opacity=".4"/>`)}<path d="M0 300V196L62 158H298L360 196V300Z" fill="url(#rm-kb)"/>${tiles("#f0b070",.28)}${dust(16,["#ffb347","#ff6b2b"],"up",1.6)}`,
  tower: () => `<defs>${g("ta","#070b2e","#27307c","#8a4fa8")}${g("tb","#7d80a8","#34365c")}${glow("tg","#cfe0ff",.8)}</defs>${all("ta")}${stars}<path d="M-20 110Q120 10 380 70" stroke="#b78bff" stroke-width="46" opacity=".16" fill="none"/><circle cx="306" cy="58" r="92" fill="url(#rm-tg)"/><circle cx="306" cy="58" r="34" fill="#fff6d8"/><g fill="#e3d6a8"><circle cx="296" cy="48" r="7"/><circle cx="316" cy="66" r="9"/><circle cx="300" cy="74" r="4"/></g>
    ${n(24, i => `<rect x="${i*15}" y="${138-i*37%26}" width="13" height="60" fill="#12163f"/><rect x="${i*15+4}" y="${146-i*37%26}" width="3" height="4" fill="#ffd34d"/>`)}<path d="M0 170H360V300H0Z" fill="url(#rm-tb)"/>${n(9, i => `<rect x="${i*42-4}" y="150" width="28" height="26" rx="2" fill="#8d90ba"/>`)}<g fill="none" stroke="#1f2148" stroke-opacity=".45" stroke-width="2">${n(4, i => `<ellipse cx="180" cy="250" rx="${50+i*56}" ry="${16+i*20}"/>`)}</g>${dust(12,"#fff","down",1)}`,
  beach: () => `<defs>${g("ba","#5b2a86","#ff6f61","#ffd36b")}${g("bb","#ff9d5c","#1b6f9b","#0d3f6b")}${g("bc","#ffe2a6","#c98f4e")}${glow("bg2","#fff1b0")}</defs>${all("ba")}<circle cx="180" cy="104" r="110" fill="url(#rm-bg2)"/><circle cx="180" cy="104" r="36" fill="#fff0a8"/>${n(5, i => `<ellipse cx="${30+i*80}" cy="${26+i%2*22}" rx="${34+i%3*10}" ry="6" fill="#ffb199" opacity=".6"/>`)}<rect y="106" width="360" height="90" fill="url(#rm-bb)"/>${n(9, i => `<rect x="${166-i*3+(i%2)*6}" y="${110+i*7}" width="${28+i*5}" height="3" rx="1.5" fill="#fff1b0" opacity="${.85-i*.08}"/>`)}
    <path d="M262 106L268 72L282 58L296 74L306 106ZM0 106Q22 58 54 74Q70 84 76 106Z" fill="#3d1f55"/><path d="M0 178Q60 158 130 172T260 168T360 176V300H0Z" fill="#fff" opacity=".75"/><path d="M0 184Q60 164 130 178T260 174T360 182V300H0Z" fill="url(#rm-bc)"/>${n(26, i => `<ellipse cx="${i*53%360}" cy="${200+i*31%96}" rx="${2+i%3}" ry="1.2" fill="#8b5a2b" opacity=".4"/>`)}${dust(8,"#fff1b0","up",1.4)}`,
  ship: () => `<defs>${g("sa","#0c1230","#3b3f7a","#6f7fae")}${g("sb","#a5673a","#4a2714")}${g("sc","#f4e4c4","#a78d6a")}</defs>${all("sa")}${n(7, i => `<ellipse cx="${i*62}" cy="${16+i%3*12}" rx="58" ry="24" fill="#141a3d" opacity=".85"/>`)}<path class="rm-bolt" d="M282 26L260 72L276 70L254 120L296 60L280 62L300 26Z" fill="#fff7b0"/><path d="M0 130Q30 96 60 130T120 130T180 130T240 130T300 130T360 130V200H0Z" fill="#1d3f74"/><path d="M0 146Q30 120 60 146T120 146T180 146T240 146T300 146T360 146V200H0Z" fill="#2c5f9a"/>${n(6, i => `<path d="M${i*60+14} 134Q${i*60+30} 122 ${i*60+46} 134" stroke="#dff1ff" stroke-width="3" fill="none"/>`)}
    <rect x="174" width="13" height="166" fill="#3a1f10"/><path d="M190 -10Q268 40 190 104Z" fill="url(#rm-sc)"/><path d="M171 0Q104 40 171 92Z" fill="url(#rm-sc)" opacity=".9"/><path d="M180 0L20 166M180 0L340 166" stroke="#1c0f08" stroke-width="2"/><path d="M0 166Q180 148 360 166V300H0Z" fill="url(#rm-sb)"/>${n(11, i => `<path d="M${180+(i-5)*22} 156L${180+(i-5)*74} 300" stroke="#2b140a" stroke-width="2"/>`)}<path d="M0 158Q180 140 360 158" stroke="#6b3a1e" stroke-width="8" fill="none"/><g stroke="#bcd3ff" opacity=".35">${n(34, i => `<path d="M${i*47%370} ${i*61%280}l-7 20"/>`)}</g>`,
  jungle: () => `<defs>${g("ja","#0c3b2e","#2f8f5b","#d6f08a")}${g("jb","#2f7a34","#0b2f1c")}${glow("jg","#f6ffb0",.8)}</defs>${all("ja")}<circle cx="180" cy="90" r="130" fill="url(#rm-jg)"/>${n(9, i => `<path d="M${i*46-8} 0Q${i*46+8} 90 ${i*46-4} 180H${i*46+16+i%3*4}Q${i*46+18} 90 ${i*46+18} 0Z" fill="${i%2?"#143d2a":"#0a2a1c"}"/>`)}${beams("#f6ffb0",.12)}${n(9, i => `<ellipse cx="${i*46}" cy="${4+i%2*12}" rx="44" ry="26" fill="${i%2?"#1c6b3c":"#0f4a2b"}"/>`)}${n(5, i => `<path d="M${40+i*74} 20Q${60+i*74} ${70+i%2*30} ${84+i*74} 20" stroke="#5a9e4a" stroke-width="4" fill="none"/>`)}
    <path d="M0 172Q90 152 180 164T360 166V300H0Z" fill="url(#rm-jb)"/>${n(12, i => `<path d="M${i*34-6} 300Q${i*34-20} 276 ${i*34-10} 262Q${i*34+4} 276 ${i*34+4} 300Z" fill="${i%2?"#3fae55":"#1f7a3c"}"/>`)}${dust(18,"#f3ff8a","float",1.8)}`,
  cave: () => `<defs>${g("ca","#0a0716","#33205c")}${g("cb","#5a4a78","#1c1330")}${glow("cg","#38e8ff",.7)}${glow("cy","#ffc63a",.85)}</defs>${all("ca")}<path d="M0 0H360V170Q330 60 180 44Q30 60 0 170Z" fill="#140d26"/>${n(12, i => `<path d="M${i*32} -4L${i*32+14} ${48+i*29%46}L${i*32+30} -4Z" fill="${i%2?"#241640":"#1a1030"}"/>`)}<circle cx="60" cy="150" r="80" fill="url(#rm-cg)"/><circle cx="312" cy="140" r="80" fill="url(#rm-cg)"/>
    ${[[22,170],[44,176],[322,172],[344,176]].map(([x,y], i) => `<path d="M${x-9} ${y}L${x-3} ${y-50-i%2*18}L${x+9} ${y-36}L${x+11} ${y}Z" fill="#59e3ff"/><path d="M${x-3} ${y-50-i%2*18}L${x} ${y}L${x+11} ${y}L${x+9} ${y-36}Z" fill="#2391c9"/>`).join("")}<path d="M0 176Q90 156 180 166T360 172V300H0Z" fill="url(#rm-cb)"/><ellipse cx="180" cy="222" rx="150" ry="70" fill="url(#rm-cy)"/><path d="M96 236Q180 186 264 236Q180 262 96 236Z" fill="#e0a021"/>${n(36, i => `<ellipse cx="${106+i*43%150}" cy="${222+i*17%26}" rx="6" ry="3" fill="${i%2?"#ffd84d":"#fff0a0"}" stroke="#a86d10" stroke-width=".7"/>`)}${dust(14,["#8ff2ff","#ffd84d"],"float",1.5)}`,
  control: () => `<defs>${g("oa","#0a1730","#1f3a66")}${g("ob","#3a4c70","#121b30")}${g("oc","#ff7a3c","#ffd08a")}${glow("og","#ffb35c")}</defs>${all("oa")}${side}<rect x="74" y="16" width="212" height="116" rx="10" fill="url(#rm-oc)" stroke="#4fe0ff" stroke-width="4"/><circle cx="180" cy="126" r="70" fill="url(#rm-og)"/><path d="M78 128V112Q130 92 180 108T282 104V128Z" fill="#6b2d3e"/><path d="M222 112V50H232V112M222 60L240 112M222 80H240" stroke="#40202c" stroke-width="3" fill="none"/>${n(4, i => `<path d="M${74+i*53} 16V132" stroke="#16294a" stroke-width="4"/>`)}<path d="M50 160L72 136H288L310 160Z" fill="#24365a"/>${n(22, i => `<rect class="rm-led" x="${74+i*9.8}" y="${142+i%2*7}" width="6" height="4" rx="1" fill="${["#4fe0ff","#ff5470","#6ee7a0","#ffd34d"][i%4]}" style="animation-delay:-${i*.37%2}s"/>`)}
    <path d="M0 300V196L62 158H298L360 196V300Z" fill="url(#rm-ob)"/>${tiles("#4fe0ff",.5)}`,
  station: () => `<defs>${g("ea","#f5f8ff","#b9c6de")}${g("eb","#8fa4c8","#4e5f86")}${glow("eg","#7fd0ff",.9)}</defs>${all("ea")}${n(4, i => `<rect x="${i*16+4}" y="${i*9+2}" width="${352-i*32}" height="${300-i*32}" rx="46" fill="none" stroke="${i%2?"#9fb0cf":"#7387ad"}" stroke-width="${9-i*1.5}"/>`)}<circle cx="180" cy="80" r="60" fill="#0a0f2c" stroke="#5d7097" stroke-width="10"/><circle cx="194" cy="96" r="38" fill="#2f86e0"/><path d="M170 82Q186 70 200 82T226 90Q216 106 200 100T170 104ZM186 116Q204 112 210 124Q196 134 186 116" fill="#58c26c"/><circle cx="194" cy="96" r="38" fill="url(#rm-eg)" opacity=".5"/>${n(12, i => `<circle cx="${132+i*31%90}" cy="${36+i*17%50}" r="1" fill="#fff"/>`)}
    <path d="M0 300V196L62 164H298L360 196V300Z" fill="url(#rm-eb)"/>${tiles("#fff",.35)}<path d="M62 150H298" stroke="#ff8a3c" stroke-width="7"/>${n(6, i => `<rect x="${i<3?14:322}" y="${60+i%3*34}" width="24" height="20" rx="4" fill="${["#ff8a3c","#4fd1c5","#6a5be0"][i%3]}" stroke="#fff" stroke-width="2"/>`)}${dust(12,"#fff","float",2)}`,
  lab: () => `<defs>${g("la","#062b2b","#0f6f5c")}${g("lb","#d8fff0","#5fb79a")}${g("lc","#b6ff5c","#1fae5a")}${g("ld","#ff8af0","#7a2fd0")}${glow("lg","#8dff9a",.6)}</defs>${all("la")}<circle cx="180" cy="80" r="150" fill="url(#rm-lg)"/>${side}${[[76,"lc"],[250,"ld"]].map(([x,c]) => `<rect x="${x}" y="22" width="36" height="128" rx="16" fill="url(#rm-${c})" stroke="#dffdf2" stroke-width="3"/><rect x="${x+6}" y="32" width="5" height="100" rx="2" fill="#fff" opacity=".5"/>${n(6, i => `<circle cx="${x+16+i*5%16}" cy="${140-i*18}" r="${2+i%3}" fill="#fff" opacity=".7"/>`)}`).join("")}<path d="M122 60H240M122 100H240" stroke="#9adfc8" stroke-width="5"/>${n(8, i => `<path d="M${128+i%4*28} ${i<4?57:97}l5 -12v-9h8v9l5 12z" fill="${["#ff5470","#ffd34d","#59e3ff","#b98bff"][i%4]}" stroke="#eafff7"/>`)}
    <path d="M0 300V196L62 158H298L360 196V300Z" fill="url(#rm-lb)"/>${tiles("#0f6f5c",.5)}${dust(14,["#b6ff5c","#8df7ff"],"up",2)}`,
  planet: () => `<defs>${g("pa","#12042e","#5a1674","#ff5f8f")}${g("pb","#b52a6a","#3a0a3f")}${g("pc","#ffe08a","#ff7a5c")}${glow("pg","#4dffd2",.8)}</defs>${all("pa")}${stars}<circle cx="74" cy="66" r="42" fill="url(#rm-pc)"/><ellipse cx="74" cy="66" rx="70" ry="12" fill="none" stroke="#ffe9b8" stroke-width="5" transform="rotate(-18 74 66)"/><circle cx="318" cy="34" r="16" fill="#8df7ff"/><path d="M0 170L30 110L52 130L84 84L112 160L160 120L196 164L240 96L262 128L300 78L360 170Z" fill="#4a1260"/><path d="M0 172Q90 150 180 162T360 166V300H0Z" fill="url(#rm-pb)"/><ellipse cx="180" cy="236" rx="96" ry="28" fill="url(#rm-pg)"/><ellipse cx="180" cy="236" rx="60" ry="14" fill="#4dffd2" opacity=".8"/>
    ${n(10, i => `<path d="M${10+i*37} ${188+i%3*42}q-4 -16 4 -24q8 8 4 24z" fill="#4dffd2"/><circle cx="${14+i*37}" cy="${162+i%3*42}" r="4" fill="#fff27a"/>`)}${dust(14,["#4dffd2","#ff9bd0"],"up",1.8)}`,
  oldcity: () => `<defs>${g("ia","#7a2748","#f0803c","#ffe0a0")}${g("ib","#c98a55","#6b3b22")}${glow("ig","#fff0b0")}</defs>${all("ia")}<circle cx="232" cy="96" r="110" fill="url(#rm-ig)"/><circle cx="232" cy="96" r="26" fill="#fff4c4"/><g fill="#5d2440"><path d="M40 160V108Q80 60 120 108V160ZM80 84V62H82V84M146 160V84Q196 28 246 84V160ZM195 50V30H198V50M276 160V112Q306 78 336 112V160Z"/>${[30,126,140,250,264,344].map(x => `<path d="M${x} 160V56L${x+4} 34L${x+8} 56V160Z"/>`).join("")}</g>${n(12, i => `<rect x="${156+i%6*14}" y="${104+(i>5)*20}" width="5" height="9" rx="2.5" fill="#ffc95c"/>`)}${n(5, i => `<path d="M${40+i*24} ${34+i%3*10}q5 -6 9 0q5 -6 9 0" stroke="#4a1a34" stroke-width="2" fill="none"/>`)}
    <path d="M0 168Q180 146 360 168V300H0Z" fill="url(#rm-ib)"/>${n(40, i => `<ellipse cx="${i*47%360}" cy="${180+i*29%118}" rx="${8+i%4*2}" ry="${3+i%3}" fill="#000" opacity=".13"/>`)}${dust(10,"#ffe0a0","up",1.4)}`,
  street: () => `<defs>${g("ta2","#0b0f2e","#3a2468")}${g("tb2","#3b4066","#141629")}${glow("tg2","#ff5ca8",.6)}</defs>${all("ta2")}${n(8, i => { const h = 34+i*29%40; return `<rect x="${i*46-2}" y="${h}" width="46" height="150" fill="${["#7a2f4f","#345a86","#8a5a2c","#3f6e62"][i%4]}"/><rect x="${i*46-4}" y="${h-4}" width="50" height="7" fill="#e8d7b5" opacity=".6"/>${n(6, j => wins(i*46+7+j%2*19, h+12+(j>>1)*32, 12, 21, (i*3+j)%4 ? "#ffd86b" : "#1a1d3a"))}`; })}
    <circle cx="180" cy="110" r="120" fill="url(#rm-tg2)"/><path d="M0 40Q90 76 180 44T360 40M0 20Q90 52 180 24T360 14" stroke="#20203a" stroke-width="1.5" fill="none"/>${n(18, i => `<circle class="rm-led" cx="${8+i*20.5}" cy="${(i%9<5?48+i%9*4:64-(i%9-5)*5)}" r="3.4" fill="${["#ffd34d","#ff5ca8","#59e3ff","#6ee7a0"][i%4]}" style="animation-delay:-${i*.31%2}s"/>`)}<path d="M0 172H360V300H0Z" fill="url(#rm-tb2)"/><path d="M160 172L96 300M200 172L264 300" stroke="#c9d2ee" stroke-width="4"/>${n(12, i => `<ellipse cx="${i*61%360}" cy="${190+i*37%104}" rx="${20+i%3*8}" ry="3" fill="${["#ffd34d","#ff5ca8","#59e3ff"][i%3]}" opacity=".28"/>`)}`,
  sea: () => `<defs>${g("da","#050a2a","#1f2f78","#6a5bb0")}${g("db","#1d3f86","#061334")}${glow("dg","#eaf1ff",.8)}</defs>${all("da")}${stars}<circle cx="180" cy="46" r="90" fill="url(#rm-dg)"/><circle cx="180" cy="46" r="24" fill="#fffbe6"/><path d="M0 160V104Q50 70 110 124L130 160ZM360 160V96Q300 74 250 124L230 160Z" fill="#0b1640"/>${n(34, i => `<rect x="${i<17?i*31%104:256+i*31%102}" y="${118+i*13%38}" width="3" height="3" fill="${i%3?"#ffd86b":"#ff9a5c"}"/>`)}<path d="M74 62V160M286 62V160" stroke="#ff5470" stroke-width="7"/><path d="M0 104Q40 100 74 64Q180 176 286 64Q320 100 360 104M0 132H360" stroke="#ff8aa0" stroke-width="3" fill="none"/>${n(13, i => `<path d="M${84+i*16} 132V${132-Math.abs(i-6)*8}" stroke="#ff8aa0"/><circle class="rm-led" cx="${84+i*16}" cy="132" r="2.4" fill="#fff" style="animation-delay:-${i*.2}s"/>`)}
    <path d="M0 158H360V300H0Z" fill="url(#rm-db)"/>${n(14, i => `<rect x="${166-i*4+i%2*10}" y="${164+i*9.6}" width="${28+i*5}" height="3" rx="1.5" fill="#fffbe6" opacity="${.8-i*.05}"/>`)}${n(12, i => `<path d="M${i*71%340} ${176+i*23%112}q10 -8 20 0t20 0" stroke="#6f8fe0" stroke-width="2" fill="none" opacity=".6"/>`)}`,
  park: () => `<defs>${g("ra","#8fd9ff","#fff3d6")}${g("rb","#8fd45f","#2f7d3f")}${glow("rg","#fff7c0")}</defs>${all("ra")}<circle cx="60" cy="40" r="90" fill="url(#rm-rg)"/><circle cx="60" cy="40" r="22" fill="#fff2a0"/>${n(4, i => `<g fill="#fff" opacity=".9"><circle cx="${130+i*70}" cy="${26+i%2*18}" r="12"/><circle cx="${146+i*70}" cy="${22+i%2*18}" r="16"/><circle cx="${162+i*70}" cy="${28+i%2*18}" r="11"/></g>`)}${hill(136,"#9b7fd0",0)}<path d="M0 126H360V180H0Z" fill="#3aa0d8"/>${n(10, i => `<path d="M${i*37} ${134+i%3*8}h18" stroke="#fff" stroke-width="2" opacity=".7"/>`)}<path d="M0 166Q90 146 180 158T360 162V300H0Z" fill="url(#rm-rb)"/>
    ${[[12,1.1],[336,1.2],[226,.6],[128,.6]].map(([x,s]) => `<g transform="translate(${x} ${s>1?176:166}) scale(${s})"><path d="M-5 0Q0 -40 -12 -70H12Q2 -40 7 0Z" fill="#5b3526"/>${[[-26,-74,24],[0,-94,30],[28,-76,24],[0,-68,24]].map(([a,b,c], i) => `<circle cx="${a}" cy="${b}" r="${c}" fill="${i%2?"#ff9bd0":"#e85fae"}"/>`).join("")}</g>`).join("")}${n(26, i => `<circle cx="${i*53%360}" cy="${190+i*31%106}" r="3" fill="${["#ffd34d","#fff","#ff6fa8"][i%3]}"/>`)}${dust(18,["#ff9bd0","#ffd1ea"],"down",2.2)}`,
};
/* simgesi olmayan ya da sönük kalan nesneler elle çizildi: kutu x −50…50, y −100…0 */
const ART = {
  "Kedi kralın tahtı": `<path d="M-38 0V-46H-30V-92Q-30 -104 0 -112Q30 -104 30 -92V-46H38V0H26V-12H-26V0Z" fill="#e0a021"/><path d="M-22 -48V-88Q0 -104 22 -88V-48ZM-28 -34H28V-20H-28Z" fill="#b3123c"/><path d="M-38 -46H-24V-34H-38ZM24 -46H38V-34H24Z" fill="#ffe08a"/><circle cx="-30" cy="-98" r="6" fill="#59e3ff"/><circle cx="30" cy="-98" r="6" fill="#59e3ff"/><circle cy="-112" r="8" fill="#ff5470"/>`,
  "Göz kırpan fener": `<path d="M-18 0L-11 -62H11L18 0Z" fill="#fff"/><path d="M-16.500 -14L-15 -28H15L16.500 -14ZM-13.500 -42L-12 -54H12L13.500 -42Z" fill="#e2333f"/><path d="M-15 -62H15V-67H-15Z" fill="#222"/><rect x="-11" y="-86" width="22" height="19" fill="#ffe98a"/><path d="M-15 -86L0 -102L15 -86Z" fill="#e2333f"/><path d="M11 -80L60 -98V-58L11 -72ZM-11 -80L-60 -98V-58L-11 -72Z" fill="#fff3a0" opacity=".55"/>`,
  "Galata Kulesi": `<path d="M-23 0V-60H23V0Z" fill="#cbb08a"/><path d="M-26 -60H26V-70H-26Z" fill="#8a6b48"/><path d="M-20 -70H20V-82H-20Z" fill="#dcc39c"/><path d="M-24 -82L0 -124L24 -82Z" fill="#3f6f8f"/><path d="M0 -124V-134" stroke="#ffd34d" stroke-width="3"/><g fill="#ffd86b"><path d="M-14 -20h7v-12h-7zM7 -20h7v-12h-7zM-3 -40h7v-12h-7zM-16 -72h5v-7h-5zM-3 -72h5v-7h-5zM10 -72h5v-7h-5z"/></g><path d="M-23 -34H23M-23 -14H23" stroke="#9c7f59" stroke-width="1.500"/>`,
  "Kız Kulesi": `<ellipse cy="-3" rx="48" ry="9" fill="#6b6f7c"/><path d="M-36 -6V-30H36V-6Z" fill="#f4ead6"/><path d="M-40 -30H40L30 -42H-30Z" fill="#c2523a"/><path d="M-13 -40V-76H13V-40Z" fill="#fff8e8"/><path d="M-17 -76H17V-81H-17Z" fill="#7a4b2a"/><path d="M-10 -81H10V-92H-10Z" fill="#ffe98a"/><path d="M-14 -92Q0 -116 14 -92Z" fill="#4f5b78"/><path d="M0 -106V-122L13 -117L0 -112" fill="#e2333f" stroke="#e2333f"/><g fill="#3a5f8a"><path d="M-28 -12h8v-11h-8zM-4 -12h8v-11h-8zM20 -12h8v-11h-8zM-4 -52h8v-12h-8z"/></g>`,
  "Kırmızı düğme": `<path d="M-46 0V-18L-36 -28H36L46 -18V0Z" fill="#ffd34d"/><path d="M-46 0L-32 -18H-18L-32 0ZM-10 0L4 -18H18L4 0ZM26 0L40 -18H46V0Z" fill="#222"/><ellipse cy="-30" rx="32" ry="10" fill="#5b0a18"/><path d="M-28 -32Q-28 -66 0 -66T28 -32Q0 -20 -28 -32Z" fill="#ff2f4d"/><ellipse cx="-9" cy="-54" rx="10" ry="5" fill="#fff" opacity=".6"/>`,
};
/* uzun adlar kenardan taşmasın */
const lx = (x, t) => { const h = t.length * 3.2 + 5; return Math.max(h, Math.min(360 - h, x)); };
/* uzun adı ortaya en yakın boşluktan iki satıra böl */
const two = t => { if(t.length < 14) return [t]; const m = t.length / 2; let b = -1; for(let i = 3; i < t.length; i++) if(t[i] === " " && (b < 0 || Math.abs(i - m) < Math.abs(b - m))) b = i; return b < 0 ? [t] : [t.slice(0, b), t.slice(b + 1)]; };
const em = (e, x, y, s, a) => `<g transform="translate(${x} ${y})"><text text-anchor="middle" font-size="${s}" class="rm-e${a ? " a-" + a : ""}">${e}</text></g>`;
function obj(r, it, i, o){
  const [x, y, s, side] = at(r, i), hid = o.hide && o.hide.has(i), body = !!side;
  const art = ART[it.n] ? `<g transform="scale(${s/100})"><g class="a-${it.a}">${ART[it.n]}</g></g>` : em(it.e, 0, body ? 0 : -s*.06, s, it.a);
  const pic = hid ? `<circle cy="${-s*.38}" r="${s*.34}" class="rm-hole"/><text y="${-s*.38+6}" text-anchor="middle" class="rm-q">?</text>`
    : art + it.x.map(([e, dx, dy, k, a]) => em(e, dx*s, dy*s, k*s, a)).join("");
  const lab = !o.labels || hid ? "" : body
    ? `<path d="M${x+(side>180?12:-12)} ${y-s*.36}L${side+(side>180?-32:32)} ${y-s*.36}" stroke="#fff" stroke-opacity=".55"/><text x="${side}" y="${y-s*.36+4}" text-anchor="middle" class="rm-l">${i+1}. ${it.n}</text>`
    : two(`${i+1}. ${it.n}`).map((t, k) => `<text x="${lx(x, t)}" y="${y+13+k*12}" text-anchor="middle" class="rm-l">${t}</text>`).join("");
  if(o.part === "lab") return lab;
  return `<g class="rm-s" data-o="${i}"><g class="rm-o">${body ? "" : `<ellipse cx="${x}" cy="${y+2}" rx="${s*.5}" ry="${s*.12}" class="rm-sh"/>`}<g transform="translate(${x} ${y})">${pic}</g></g></g>`;
}
/* o: {labels, hide:Set(i), extra} — nesneler arkadan öne çizilir */
function svg(r, o = {}){
  const ord = r.items.map((_, i) => i).sort((a, b) => r.bg === "body" ? a - b : at(r, a)[1] - at(r, b)[1]);
  return `<svg class="rm" viewBox="0 0 360 300" role="img" aria-label="${r.name}"><defs><radialGradient id="rm-vig" r=".75"><stop offset=".55" stop-opacity="0"/><stop offset="1" stop-opacity=".55"/></radialGradient></defs><g class="rm-cam">${BG[r.bg]()}<rect width="360" height="300" fill="url(#rm-vig)"/>${ord.map(i => obj(r, r.items[i], i, o)).join("")}${o.labels ? ord.map(i => obj(r, r.items[i], i, {...o, part: "lab"})).join("") : ""}${o.walker || ""}</g>${o.extra || ""}</svg>`;
}
/* kamera: nesneye yaklaş, resmin kenarı görünmesin. Nesnenin ekrandaki yerini döndürür */
function zoom(host, r, i){
  const c = host.querySelector(".rm-cam"); if(!c) return [180, 150];
  if(i == null){ c.style.transform = ""; return; }
  const [x, y, s] = at(r, i), z = Math.max(1.5, Math.min(2.7, 150 / s)), cy = y - s*.45, cl = (v, a) => Math.min(0, Math.max(a - a*z, v));
  const tx = cl((x < 180 ? 130 : 230) - x*z, 360), ty = cl(158 - cy*z, 300);
  c.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; return [x*z + tx, cy*z + ty];
}

/* ---------- oda içinde yürüyüş: WalkAnim ile aynı arayüz ---------- */
function create(host, stops, ks, tpl){
  const F = flat(tpl), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; let room = -1, tm = 0, pos = [180,150]; const marks = {};
  const el = q => host.querySelector(q);
  function paint(ri){ room = ri; const r = tpl.rooms[ri];
    host.innerHTML = `<div class="rm-head">${tpl.icon} ${r.name}<small>${ri+1}/${tpl.rooms.length}</small></div>${svg(r, {walker: `<g id="rm-w"><text text-anchor="middle" font-size="26">🚶</text></g>`, extra: `<g id="rm-bub"></g>`})}<p class="rm-deed"></p>`;
    host.querySelector("svg").classList.add("rm-in");
    stops.forEach((_, j) => { if(marks[j] !== undefined) paintMark(j); }); }
  function paintMark(j){ const f = F[ks[j]]; if(f.ri !== room) return; const o = el(`[data-o="${f.i}"]`); if(o) o.classList.add(marks[j] ? "ok" : "no"); }
  function put(i, done, fast){ clearTimeout(tm); const f = F[ks[i]], fresh = f.ri !== room; if(fresh) paint(f.ri);
    const w = el("#rm-w"), [x, y, s] = at(f.r, f.i), body = f.r.bg === "body", tx = body ? x + (x < 200 ? -84 : 70) : x + (x < 180 ? 1 : -1) * s * .62;
    el("#rm-bub").innerHTML = ""; host.querySelectorAll(".rm-s").forEach(o => o.classList.toggle("cur", +o.dataset.o === f.i));
    el(".rm-deed").textContent = f.it.d + ".";
    const set = () => { w.style.transform = `translate(${tx}px,${y + 5}px)`; };
    if(fresh){ w.style.transition = "none"; w.style.transform = "translate(180px,292px)"; void w.getBoundingClientRect(); w.style.transition = ""; }
    if(fast || reduce){ w.style.transition = "none"; set(); pos = zoom(host, f.r, f.i); done && done(); return; }
    zoom(host, f.r, null); w.classList.add("moving"); tm = setTimeout(() => { if(!w.isConnected) return; set();
      tm = setTimeout(() => { if(!w.isConnected) return; w.classList.remove("moving"); pos = zoom(host, f.r, f.i); done && done(); }, 650); }, fresh ? 500 : 120); }
  return { moveTo: (i, d) => put(i, d), jump: i => put(i, null, true),
    bubble(i, state, text){ const g = el("#rm-bub"); if(!g) return; if(state === "none"){ g.innerHTML = ""; return; }
      const [ox, oy] = pos, x = ox < 180 ? 296 : 64, y = 92, t = String(text || ""), e = state === "hidden" ? "❓" : (WalkAnim.itemEmoji(t) || "✨");
      g.innerHTML = `<path d="M${x} ${y+40}L${ox} ${oy}" class="wa-tie"/><g class="wa-bub ${state === "hidden" ? "q" : "pop"}"><rect x="${x-54}" y="${y-42}" width="108" height="84" rx="16" class="wa-card"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="38">${e}</text><text x="${x}" y="${y+31}" text-anchor="middle" class="wa-itxt"></text></g>`;
      if(state === "shown") g.querySelector(".wa-itxt").textContent = t.length > 14 ? t.slice(0, 13) + "…" : t; },
    mark(i, ok){ marks[i] = ok; paintMark(i); }, destroy(){ clearTimeout(tm); } };
}
/* ---------- 3B sahneler (js/3d): WebGL yoksa ya da modeller inemezse alttaki SVG sahneler devreye girer ---------- */
let can3, mod3;
const has3 = () => { if(can3 === undefined) try { const c = document.createElement("canvas").getContext("webgl2"); can3 = !!c; if(c) c.getExtension("WEBGL_lose_context")?.loseContext(); } catch(e){ can3 = false; } return can3; };
const load3 = () => mod3 || (mod3 = import("./3d/motor.js").catch(e => { mod3 = null; throw e; }));
/* modelleri önceden indir ki sonra çevrimdışı da çalışsın */
const keep3 = t => { if(has3()) load3().then(async M => { for(const n of M.names(t)) await fetch(`models/${n}.glb`).catch(() => {}); }).catch(() => {}); };
/* evdeki gibi kendi durakların: beşer beşer odalara böl */
const home = p => ({icon: "🏠", custom: true, rooms: Array.from({length: Math.ceil(p.loci.length / 5)}, (_, v) => ({custom: true, v, name: p.name, items: p.loci.slice(v * 5, v * 5 + 5).map(l => ({n: l.name, e: WalkAnim.spotEmoji(l.name), d: ""}))}))});
function create3(host, stops, ks, tpl, back){
  let sc = null, dead = false, last = null; const q = [], marks = {}; host.innerHTML = `<div class="g3w"><div class="g3s on"><i></i>Saray kuruluyor…</div></div>`; host.classList.add("s3");
  const run = () => { q.splice(0).forEach(([n, a]) => sc[n](...a)); };
  const fail = () => { if(dead) return; if(sc) sc.destroy(); host.classList.remove("s3"); host.innerHTML = ""; sc = back(); Object.entries(marks).forEach(([i, ok]) => sc.mark(+i, ok)); if(last) sc.moveTo(...last); q.length = 0; };
  load3().then(M => { if(dead || !host.isConnected) return; sc = M.walk(host, stops, ks, tpl, t => WalkAnim.itemEmoji(t), fail); run(); }).catch(fail);
  const call = (n, a) => { if(sc) sc[n](...a); else q.push([n, a]); };
  return {moveTo(...a){ last = a; call("moveTo", a); }, jump(...a){ last = a; call("jump", a); }, bubble(...a){ call("bubble", a); }, mark(i, ok){ marks[i] = ok; call("mark", [i, ok]); }, destroy(){ dead = true; if(sc) sc.destroy(); }};
}
/* saray hazır bir saraysa ve her durağın odadaki yeri belliyse oda sahnesi, değilse yol sahnesi */
function scene(host, stops, palace, locIds){
  const old = () => scene2(host, stops, palace, locIds); if(!palace || !has3()) return old();
  const t = P.find(t => t.id === palace.tpl), by = {}; if(t) for(const l of palace.loci) if(l.k != null) by[l.id] = l.k;
  if(t && locIds.every(id => by[id] !== undefined)) return create3(host, stops, locIds.map(id => by[id]), t, old);
  const ks = locIds.map(id => palace.loci.findIndex(l => l.id === id)); return ks.every(k => k >= 0) ? create3(host, stops, ks, home(palace), old) : old();
}
function scene2(host, stops, palace, locIds){
  const tpl = palace && P.find(t => t.id === palace.tpl), by = {}; if(tpl) for(const l of palace.loci) if(l.k != null) by[l.id] = l.k;
  const ks = locIds.map(id => by[id]);
  return tpl && ks.every(k => k !== undefined) ? create(host, stops, ks, tpl) : WalkAnim.create(host, stops);
}
/* oda önizlemesi: 3B sahneden önceden çekilmiş kare */
const pic = (t, i) => `<img class="rm-pic" src="img/rooms/${t.id}-${i + 1}.webp" alt="${t.rooms[i].name}" width="640" height="440" loading="lazy">`;
window.ROOMS = {list: P, count, flat, svg, scene};

/* ---------- ekranlar ---------- */
window.installRooms = function(H){
  const {$, $$, esc, toast, uid, shuffle} = H, S = () => H.S(), view = (h, a) => H.view(h, a);
  const mine = id => S().palaces.find(p => p.tpl === id);
  function gallery(){
    view(`<a href="#/saray" class="muted">← Saraylar</a><h1>Hazır saraylar</h1>
      <p class="muted">Seç, 5–8 dakikada öğren, sonra içine istediğin listeyi yerleştir. Her odanın ışığı, rengi ve yerleşimi farklı; her durakta tuhaf ve hareketli bir olay var, çünkü sıradan olan unutulur. Odalar üç boyutlu: parmağınla sürükleyip etrafa bakabilirsin.</p>
      ${P.map(t => { const m = mine(t.id); return `<div class="card rm-card">${pic(t, 0)}<div class="spread" style="margin-top:12px"><h3 style="margin:0">${t.icon} ${t.name}</h3><span class="tag">${count(t)} durak</span></div>
        <p class="muted" style="margin:.3em 0 10px">${t.desc}</p>${m ? `<a class="btn block" href="#/saray/${m.id}">✓ Eklendi, aç</a>` : `<button class="btn primary block" data-act="add" data-id="${t.id}">+ Ekle ve öğren</button>`}</div>`; }).join("")}
      <div class="card"><h3>Hangisini, ne için?</h3><ul class="muted" style="margin:0;padding-left:1.2em">
        <li><b>İlk kez deniyorsan</b> Bedenim ile başla: 10 durak, 2 dakika.</li>
        <li><b>Kalıcı bilgiye</b> tek bir saray ayır ve içine başka liste koyma. Aynı duraklarda eski ve yeni görüntüler karışabilir.</li>
        <li><b>Günlük listeler</b> (alışveriş, yapılacaklar) için ayrı bir saray kullan. Birkaç gün tekrar etmeyince görüntüler solar, saray yeniden kullanılabilir.</li></ul></div>
      <p class="muted center" style="font-size:.8rem">3B modeller: <a href="https://polyfork.dev" target="_blank" rel="noopener">Polyfork</a> (CC BY 4.0), Quaternius ve Kenney (CC0) · <a href="models/CREDITS.md" target="_blank">tam liste</a> · three.js (MIT)</p>`,
    { add(b){ const t = P.find(x => x.id === b.dataset.id); if(!t || mine(t.id)) return;
        const p = {id: uid(), name: t.name, tpl: t.id, loci: flat(t).map((f, k) => ({id: uid() + k, name: f.it.n, k}))}; S().palaces.push(p); H.save(); keep3(t); location.hash = "#/ogren/" + p.id; } });
  }
  /* 3B öğrenme: tek sahne açık kalır; gez → tamamı → hatırla */
  function learn3(M, pid, p, t){
    let ri = 0, i = -1, k = 0, errs = 0, hide, busy = true; const acts = {};
    view(`<a href="#/saray/${pid}" class="muted">← ${esc(p.name)}</a><div class="spread"><h1 id="lh" style="margin:.2em 0"></h1><small class="muted" id="ls"></small></div><div class="scene" id="l3"></div><div id="lb"></div>`, acts);
    const st = new M.Stage($("#l3")), room = () => t.rooms[ri], put = (s, h) => { $("#ls").textContent = (t.rooms.length > 1 ? `Oda ${ri+1}/${t.rooms.length} · ` : "") + s; $("#lb").innerHTML = h; };
    const cap = (h, b) => `<p class="rm-cap" id="rc">${h}</p><button class="btn primary block" data-act="nx" ${busy ? "disabled" : ""}>${b}</button>`;
    async function enter(){ i = -1; busy = true; $("#lh").textContent = room().name; const intro = () => put("gez", cap(`<b>${room().name}</b>Şöyle bir bak: renkler, ışık, sesler. Parmağınla sürükleyerek etrafa bakabilirsin.`, "Duraklara yaklaş →")); intro();
      try { if(!await st.room(room())) return; } catch(e){ if(!st.dead){ st.close(); learn2(pid); } return; }
      busy = false; if(!$("#l3")) return; intro(); st.overview(1800); const nx = t.rooms[ri + 1]; if(nx) M.warm(nx); }
    acts.nx = () => { if(busy) return; const L = room().items; if(i < L.length - 1){ i++; const it = L[i]; st.go(i); put("gez", cap(`<small>${i+1}/${L.length}</small><b>${it.n}</b>${it.d}.`, i < L.length - 1 ? "Sonraki →" : "Odanın tamamı →")); } else whole(); };
    function whole(){ const r = room(); st.veil(new Set(), -1); st.overview(); st.labels(true);
      put("tamamı", `<p style="font-size:1.05rem">📖 ${r.story}</p><button class="btn primary block" data-act="go">Hazırım, nesneleri sakla →</button><p class="muted">Gözünü kapat ve ${r.bg === "body" ? "vücudunu baştan ayağa" : "odayı 1'den 5'e"} bir kez gez; sesleri duy, kokuları al. Hazır olunca nesneler kaybolacak.</p>`); }
    const ask = () => { $("#rp").innerHTML = `<b>${k+1}. durakta</b> ne vardı?`; };
    acts.go = () => { const L = room().items; k = 0; hide = new Set(L.map((_, j) => j)); st.overview(700); st.veil(hide, 0);
      put("hatırla", `<p id="rp" class="center"></p><div class="chips rm-tray">${shuffle(L.map((_, j) => j)).map(j => `<button class="chip" data-act="pick" data-i="${j}">${L[j].e} ${L[j].n}</button>`).join("")}</div><button class="btn ghost block" style="margin-top:14px" data-act="back">Odaya tekrar bak</button>`); ask(); };
    acts.back = whole;
    acts.pick = b => { const j = +b.dataset.i; if(j !== k){ errs++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
      hide.delete(j); b.disabled = true; k++; st.mark(j, true); st.veil(new Set(hide), k); if(hide.size) return ask();
      $("#rp").innerHTML = `<b style="color:var(--green)">✓ Oda tamam</b>`; $(".rm-tray").innerHTML = `<button class="btn primary block" data-act="next">${ri < t.rooms.length - 1 ? "Sonraki oda →" : "Bitir ✓"}</button>`; };
    acts.next = () => { if(ri < t.rooms.length - 1){ ri++; enter(); } else done(p, t, errs); };
    enter();
  }
  function done(p, t, errs){ p.learned = Date.now(); H.save(); H.markActive();
    view(`<div class="stage" style="min-height:auto"><div class="big">${t.icon}</div><h2>${esc(p.name)} artık senin</h2><p class="muted">${count(t)} durak · ${errs ? errs + " yanlış" : "hatasız"}. ${errs > 3 ? "Yarın bir kez daha öğrenme turu yap; saray oturunca listeler çok daha kolay yerleşir." : "İstersen bir de gözün kapalı, sondan başa yürü."}</p></div>
      <a class="btn primary block" href="#/liste/yeni/${p.id}">+ İlk listeni yerleştir</a><a class="btn block" href="#/ogren/${p.id}">↻ Tekrar öğren</a><a class="btn block" href="#/saray/${p.id}">Saraya git</a>`); }
  function learn(pid){ const p = S().palaces.find(x => x.id === pid), t = p && P.find(x => x.id === p.tpl); if(!t || !has3()) return learn2(pid);
    view(`<a href="#/saray/${pid}" class="muted">← ${esc(p.name)}</a><div class="scene s3" id="l3"><div class="g3w"><div class="g3s on"><i></i>Saray kuruluyor…</div></div></div>`); const h = location.hash;
    load3().then(M => { if(location.hash === h && $("#l3")) learn3(M, pid, p, t); }).catch(() => { if(location.hash === h) learn2(pid); }); }
  /* SVG yedeği. Öğren: her odayı gez, sonra nesneleri hatırlayıp yerine koy */
  function learn2(pid){
    const p = S().palaces.find(x => x.id === pid), t = p && P.find(x => x.id === p.tpl); if(!t){ location.hash = "#/saray"; return; }
    let ri = 0, errs = 0;
    const head = s => `<a href="#/saray/${pid}" class="muted">← ${esc(p.name)}</a><div class="spread"><h1 style="margin:.2em 0">${t.rooms[ri].name}</h1><small class="muted">${t.rooms.length > 1 ? `Oda ${ri+1}/${t.rooms.length} · ` : ""}${s}</small></div>`;
    /* önce her durağa yakından bak, sonra odanın tamamı */
    function tour(){ const r = t.rooms[ri]; let i = -1;
      view(`${head("gez")}<div class="scene" id="rt">${svg(r)}</div><p id="rc" class="rm-cap"></p><button class="btn primary block" data-act="nx">Sonraki →</button>`, {nx: () => { if(i < r.items.length - 1) step(); else whole(); }});
      const step = () => { i++; const it = r.items[i]; zoom($("#rt"), r, i); $$("#rt .rm-s").forEach(o => o.classList.toggle("cur", +o.dataset.o === i));
        $("#rc").innerHTML = `<small>${i+1}/${r.items.length}</small><b>${it.n}</b>${it.d}.`; };
      $("#rc").innerHTML = `<b>${r.name}</b>Şöyle bir bak: renkler, ışık, sesler. Hazırsan duraklara yaklaşalım.`; }
    function whole(){ const r = t.rooms[ri];
      view(`${head("tamamı")}<div class="scene">${svg(r, {labels: true})}</div><p style="font-size:1.05rem">📖 ${r.story}</p>
        <p class="muted">Gözünü kapat ve ${r.bg === "body" ? "vücudunu baştan ayağa" : "odayı 1'den 5'e"} bir kez gez; sesleri duy, kokuları al. Hazır olunca nesneler kaybolacak.</p><button class="btn primary block" data-act="go">Hazırım, nesneleri sakla →</button>`, {go: quiz}); }
    function quiz(){ const r = t.rooms[ri], hide = new Set(r.items.map((_, i) => i)), tray = shuffle(r.items.map((_, i) => i)); let k = 0;
      view(`${head("hatırla")}<div class="scene" id="rq"></div><p id="rp" class="center"></p><div class="chips rm-tray">${tray.map(i => `<button class="chip" data-act="pick" data-i="${i}">${r.items[i].e} ${r.items[i].n}</button>`).join("")}</div>
        <button class="btn ghost block" style="margin-top:14px" data-act="back">Odaya tekrar bak</button>`,
      { back: whole, pick(b){ const i = +b.dataset.i;
          if(i !== k){ errs++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
          hide.delete(i); b.disabled = true; k++; if(k < r.items.length) return paint();
          $("#rq").innerHTML = svg(r, {labels: true}); $("#rp").innerHTML = `<b style="color:var(--green)">✓ Oda tamam</b>`;
          $(".rm-tray").innerHTML = `<button class="btn primary block" data-act="next">${ri < t.rooms.length - 1 ? "Sonraki oda →" : "Bitir ✓"}</button>`; },
        next(){ if(ri < t.rooms.length - 1){ ri++; tour(); } else end(); } });
      const paint = () => { $("#rq").innerHTML = svg(r, {labels: true, hide}); const o = $(`#rq [data-o="${k}"]`); if(o) o.classList.add("cur"); $("#rp").innerHTML = `<b>${k+1}. durakta</b> ne vardı?`; }; paint(); }
    const end = () => done(p, t, errs);
    tour();
  }
  /* saray sayfasının üstüne: oda önizlemeleri */
  H.roomsHTML = p => { const t = P.find(x => x.id === p.tpl); if(!t) return "";
    return `<div class="rm-strip">${t.rooms.map((r, ri) => `<figure>${pic(t, ri)}<figcaption>${r.name}</figcaption></figure>`).join("")}</div>
      <a class="btn ${p.learned ? "" : "primary"} block" style="margin-bottom:10px" href="#/ogren/${p.id}">🎓 ${p.learned ? "Sarayı tekrar öğren" : `Önce sarayı öğren (${t.rooms.length > 1 ? "5–8" : "2"} dk)`}</a>`; };
  return [[/^#\/saray\/hazir$/, gallery], [/^#\/ogren\/([\w-]+)$/, m => learn(m[1])]];
};
})();
