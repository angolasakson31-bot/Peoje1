/* Hafıza Sarayı — içerik verileri */
window.DATA = {};

/* Somut, kolay canlandırılabilen kelimeler (imgelenebilirlik yüksek) */
DATA.words = ("elma,muz,karpuz,limon,çilek,üzüm,armut,kiraz,havuç,patlıcan,domates,soğan,sarımsak,ekmek,simit,peynir,yumurta,bal,çay,kahve," +
"süt,çorba,pizza,dondurma,pasta,şeker,tuz,zeytin,mısır,ceviz,kedi,köpek,at,inek,koyun,keçi,tavuk,horoz,ördek,kartal," +
"baykuş,papağan,penguen,fil,zürafa,aslan,kaplan,ayı,tilki,kurt,tavşan,kaplumbağa,yılan,timsah,balina,yunus,ahtapot,yengeç,karınca,arı," +
"kelebek,örümcek,salyangoz,kurbağa,maymun,deve,gemi,uçak,bisiklet,araba,otobüs,tren,kamyon,traktör,helikopter,roket,kayık,motosiklet,balon,paraşüt," +
"çekiç,makas,bıçak,kaşık,çatal,tencere,tava,bardak,şişe,kova,süpürge,şemsiye,anahtar,kilit,mum,lamba,saat,ayna,yastık,battaniye," +
"gitar,davul,keman,piyano,trompet,top,kaykay,raket,eldiven,kask,şapka,gözlük,ayakkabı,çorap,kravat,ceket,eldiven,yüzük,kolye,taç," +
"kitap,kalem,silgi,defter,cetvel,pusula,harita,mektup,zarf,pul,telefon,kamera,radyo,televizyon,bilgisayar,robot,pil,mıknatıs,ampul,dürbün," +
"ağaç,çiçek,gül,lale,kaktüs,mantar,yaprak,taş,kum,dağ,volkan,şelale,bulut,yıldırım,gökkuşağı,kar,buz,ateş,güneş,ay," +
"yıldız,deniz,nehir,ada,köprü,kule,kale,çadır,merdiven,kapı,pencere,çit,kuyu,değirmen,fener,heykel,çan,bayrak,kalkan,kılıç," +
"zincir,halat,çivi,vida,tuğla,boya,fırça,palyaço,kral,korsan,şövalye,aşçı,itfaiyeci,doktor,astronot,cadı,dev,cüce,hayalet,ejderha").split(",")
  .map(s=>s.trim()).filter((w,i,a)=>w && a.indexOf(w)===i);

/* Şekil sistemi: rakam → şekle benzeyen nesne */
DATA.shapes = [
  {d:0, w:"yumurta",  e:"🥚", why:"oval şekli"},
  {d:1, w:"mum",      e:"🕯️", why:"dik ve ince"},
  {d:2, w:"kuğu",     e:"🦢", why:"kıvrık boyun"},
  {d:3, w:"dudak",    e:"👄", why:"yan yatmış 3"},
  {d:4, w:"yelkenli", e:"⛵", why:"üçgen yelken"},
  {d:5, w:"kanca",    e:"🪝", why:"alttaki kıvrım"},
  {d:6, w:"fil",      e:"🐘", why:"kıvrık hortum"},
  {d:7, w:"balta",    e:"🪓", why:"keskin köşe"},
  {d:8, w:"kardan adam", e:"⛄", why:"üst üste iki daire"},
  {d:9, w:"balon",    e:"🎈", why:"ipli yuvarlak"}
];

/* Hızlı başlangıç için ev içi yer önerileri (sırayla yürünebilir) */
DATA.homeSpots = ["Dış kapı","Paspas","Ayakkabılık","Vestiyer / askılık","Koridor lambası","Salon kapısı","Koltuk","Sehpa","Televizyon","Pencere",
  "Perde","Mutfak kapısı","Buzdolabı","Ocak","Lavabo","Banyo kapısı","Ayna","Duş","Yatak","Gardırop","Komodin","Balkon"];

DATA.quickWords = ["fil","şemsiye","gitar","karpuz","roket"];

/* Ek kaynaklar */
DATA.sources = {
  dresler: {t:"Dresler ve ark. (2017) — Mnemonic training reshapes brain networks to support superior memory. Neuron 93(5)", u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5439266/"},
  wagner: {t:"Wagner ve ark. (2021) — Durable memories and efficient neural coding through mnemonic training using the method of loci. Science Advances 7(10)", u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7929507/"},
  maguire: {t:"Maguire ve ark. (2003) — Routes to remembering: the brains behind superior memory. Nature Neuroscience 6", u:"https://pubmed.ncbi.nlm.nih.gov/12483214/"},
  twomey: {t:"Twomey & Kroneisen (2021) — The effectiveness of the loci method as a mnemonic device: Meta-analysis. QJEP 74(8)", u:"https://doi.org/10.1177/1747021821993457"},
  ondrej: {t:"Ondřej (2025) — The method of loci in the context of psychological research: A systematic review and meta-analysis. British Journal of Psychology", u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12514325/"},
  legge: {t:"Legge ve ark. (2012) — Building a memory palace in minutes. Acta Psychologica 141", u:"https://www.psych.ualberta.ca/~cml/papers/LeggEtal2012.pdf"},
  mcdaniel: {t:"McDaniel & Einstein (1986) — Bizarre imagery as an effective memory aid: The importance of distinctiveness. JEP:LMC 12(1)", u:"https://profiles.wustl.edu/en/publications/bizarre-imagery-as-an-effective-memory-aid-the-importance-of-dist/"},
  roediger: {t:"Roediger & Karpicke (2006) — Test-enhanced learning. Psychological Science 17(3)", u:"https://pubmed.ncbi.nlm.nih.gov/16507066/"},
  cepeda: {t:"Cepeda ve ark. (2008) — Spacing effects in learning: A temporal ridgeline of optimal retention. Psychological Science 19(11)", u:"https://pubmed.ncbi.nlm.nih.gov/19076480/"},
  morris: {t:"Morris, Jones & Hampson (1978) — An imagery mnemonic for the learning of people's names. British Journal of Psychology 69(3)", u:"https://scholar.google.com/scholar?q=An+imagery+mnemonic+for+the+learning+of+people%27s+names+Morris+Jones+Hampson+1978"},
  mccarty: {t:"McCarty (1980) — Investigation of a visual imagery mnemonic device for acquiring face–name associations. JEP: Human Learning and Memory 6(2)", u:"https://scholar.google.com/scholar?q=Investigation+of+a+visual+imagery+mnemonic+device+for+acquiring+face-name+associations"},
  qureshi: {t:"Qureshi ve ark. (2014) — The method of loci as a mnemonic device to facilitate learning in endocrinology leads to improvement in student performance. Advances in Physiology Education 38(2)", u:"https://scholar.google.com/scholar?q=The+method+of+loci+as+a+mnemonic+device+to+facilitate+learning+in+endocrinology"},
  dunlosky: {t:"Dunlosky ve ark. (2013) — Improving students' learning with effective learning techniques. Psychological Science in the Public Interest 14(1)", u:"https://doi.org/10.1177/1529100612453266"},
  karpicke: {t:"Karpicke & Roediger (2008) — The critical importance of retrieval for learning. Science 319(5865)", u:"https://doi.org/10.1126/science.1152408"},
  kornell: {t:"Kornell & Bjork (2008) — Learning concepts and categories: Is spacing the enemy of induction? Psychological Science 19(6)", u:"https://scholar.google.com/scholar?q=Learning+concepts+and+categories+Is+spacing+the+enemy+of+induction"},
  slamecka: {t:"Slamecka & Graf (1978) — The generation effect: Delineation of a phenomenon. JEP: Human Learning and Memory 4(6)", u:"https://scholar.google.com/scholar?q=The+generation+effect+Delineation+of+a+phenomenon+Slamecka+Graf"},
  rasch: {t:"Rasch & Born (2013) — About sleep's role in memory. Physiological Reviews 93(2)", u:"https://doi.org/10.1152/physrev.00032.2012"},
  atkinson: {t:"Atkinson & Raugh (1975) — An application of the mnemonic keyword method to the acquisition of a Russian vocabulary. JEP: Human Learning and Memory 1(2)", u:"https://scholar.google.com/scholar?q=An+application+of+the+mnemonic+keyword+method+to+the+acquisition+of+a+Russian+vocabulary"},
  ebbinghaus: {t:"Ebbinghaus (1885) — Über das Gedächtnis (Hafıza üzerine); Murre & Dros (2015) tekrarı, PLOS ONE", u:"https://doi.org/10.1371/journal.pone.0120644"},
  fsrs: {t:"FSRS — Free Spaced Repetition Scheduler (açık kaynak algoritma ve araştırma)", u:"https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-Algorithm"},
  crovitz: {t:"Crovitz (1969, 1971); Ross & Lawrence (1968) — erken loci deneyleri", u:"https://link.springer.com/content/pdf/10.3758/BF03335447.pdf"}
};

/* ---------------- DERSLER ---------------- */
DATA.lessons = [
{
  id:1, course:"saray", title:"Hafıza sarayı nedir?", mins:4,
  body:`
<p>Hafıza sarayı (bilimsel adıyla <b>loci yöntemi</b>, Latince <i>locus</i> = yer) çok iyi bildiğin bir mekânı <b>zihinsel bir dolap</b> gibi kullanmaktır. Hatırlamak istediğin her şeyi, o mekândaki belirli bir noktaya <b>canlı bir görüntü</b> olarak bırakırsın. Sonra hatırlamak için zihninde aynı yolu yürür, her durakta ne bıraktığına "bakarsın".</p>
<div class="box gold"><b>Efsane:</b> Antik Yunan şairi Simonides bir ziyafetten çıktıktan hemen sonra salonun tavanı çöker. Cesetler tanınmaz hâldedir; Simonides herkesin <i>nerede oturduğunu</i> hatırlayarak kimin kim olduğunu bulur. Yöntemin doğuşu böyle anlatılır. Romalı hatipler (Cicero, Quintilianus) uzun konuşmalarını bu teknikle ezberlerdi.</div>
<h3>Neden işe yarıyor?</h3>
<p>Beynimiz <b>yerleri ve yolları</b> hatırlamakta son derece iyidir — evinin hangi odasında ne olduğunu düşünmeden bilirsin. Rastgele bir kelime listesi ise beyne "tutunacak bir şey" vermez. Loci yöntemi, zayıf olan bilgiyi (soyut liste) güçlü olan sisteme (mekân hafızası) <b>bağlar</b>.</p>
<ul>
<li><b>Sıra bedava gelir:</b> Yolun sırası, listenin sırasıdır.</li>
<li><b>Her yer bir ipucudur:</b> "Koltukta ne vardı?" sorusu hatırlamayı tetikler.</li>
<li><b>Görüntüler kelimelerden kalıcıdır:</b> Canlandırılan şeyler daha iyi kodlanır.</li>
</ul>
<div class="box">Dünya hafıza şampiyonları üzerinde yapılan beyin görüntüleme çalışmasında, bu kişilerin zekâlarının veya beyin yapılarının olağanüstü olmadığı; asıl farkın <b>mekânsal bir öğrenme stratejisi</b> kullanmaları olduğu bulundu (Maguire ve ark., 2003). Yani bu bir yetenek değil, <b>öğrenilebilir bir beceri</b>.</div>
`,
  quiz:[
    {q:"Loci yönteminde listenin sırasını ne sağlar?", o:["Kelimeleri tekrar tekrar okumak","Zihnindeki yolun sırası","Kelimelerin alfabetik sırası"], a:1},
    {q:"Hafıza şampiyonlarını diğerlerinden ayıran temel fark neydi?", o:["Daha büyük bir beyin","Daha yüksek IQ","Kullandıkları strateji"], a:2}
  ]
},
{
  id:2, course:"saray", title:"İlk sarayını seç", mins:5,
  body:`
<p>Saray kelimesi gözünü korkutmasın: <b>kendi evin</b> mükemmel bir başlangıçtır. İşe giderken geçtiğin yol, çocukluk evin, kahvehane, iş yerin… Hepsi saray olabilir.</p>
<h3>İyi bir sarayın 5 kuralı</h3>
<ol>
<li><b>Çok iyi tanıdığın bir yer seç.</b> Gözünü kapatınca rahatça dolaşabilmelisin.</li>
<li><b>Sabit bir yön belirle.</b> Örneğin kapıdan gir, hep saat yönünde dön. Sıra hiç değişmesin.</li>
<li><b>Duraklar birbirinden farklı olsun.</b> Dört aynı sandalye yerine: kapı, koltuk, televizyon, pencere. Benzer duraklar birbirine karışır.</li>
<li><b>Durakları belirgin nesneler yap.</b> "Duvarın ortası" değil, "saat asılı duvar".</li>
<li><b>Küçük başla: 10 durak.</b> Sonra büyütürsün.</li>
</ol>
<div class="box">Bilinmeyen bir mekân da işe yarar: Katılımcılara birkaç dakika boyunca sanal bir ev gezdirilip bunu saray olarak kullanmaları istendiğinde, kendi tanıdık evlerini kullananlar kadar başarılı oldular (Legge ve ark., 2012). Yani evinden sıkıldığında yeni saraylar kurmak kolay.</div>
<div class="box gold"><b>Şimdi yap:</b> Evini zihninde kapıdan başlayarak dolaş ve 10 durak say. <a href="#/saray">Sarayım</a> bölümünde bunları kaydet — ya da <a href="#/hizli">5 dakikalık hızlı başlangıcı</a> dene.</div>
`,
  quiz:[
    {q:"Hangisi daha iyi bir duraktır?", o:["Salondaki 3. sandalye","Duvarın ortası","Akvaryum"], a:2},
    {q:"Yürüyüş yönü için en doğru tavsiye hangisi?", o:["Her seferinde farklı yönden git","Hep aynı sırayla, aynı yönde git","Sıra önemli değil"], a:1}
  ]
},
{
  id:3, course:"saray", title:"Akılda kalan görüntüler", mins:6,
  body:`
<p>Saray dolaptır; içine koyduğun <b>görüntüler</b> ise asıl hafızadır. Zayıf bir görüntü, dolabın boş kalması demektir.</p>
<h3>Güçlü görüntünün tarifi</h3>
<ul>
<li><b>Etkileşim:</b> Nesne durağın yanında durmasın, onunla <i>bir şey yapsın</i>. "Koltukta bir fil" değil — "Fil koltuğa oturmuş, koltuk çatırdayarak çöküyor."</li>
<li><b>Abartı:</b> Dev boyut, absürt miktar. Bir tane çilek değil, salonu dolduran çilek dağı.</li>
<li><b>Hareket:</b> Durağan resim yerine kısa bir film sahnesi.</li>
<li><b>Duyular:</b> Ses, koku, sıcaklık, doku. Çatırtıyı duy, çileğin kokusunu al.</li>
<li><b>Kişisel bağ:</b> Tanıdığın biri, bir anı, komik bir durum.</li>
</ul>
<div class="box"><b>Bilim ne diyor?</b> Görüntülerin <i>etkileşim içinde</i> kurulması, nesneleri yan yana düşünmekten çok daha iyi hatırlatır. "Tuhaf / absürt" görüntüler konusunda ise tablo daha ince: Tuhaf görüntüler, özellikle sıradan olanlarla <b>karışık</b> olduğunda daha iyi hatırlanır; bunun nedeni tuhaflıktan çok <b>ayırt ediciliktir</b> (McDaniel & Einstein, 1986). Pratik sonuç: Her görüntü saçma olmak zorunda değil, ama her biri <b>diğerlerinden farklı</b> olmalı.</div>
<div class="box gold"><b>Mini alıştırma:</b> "Ayna" durağına "şemsiye" koy. 5 saniye gözünü kapat ve şunu canlandır: Aynadan dev bir şemsiye fırlıyor, açılıyor ve yüzüne su sıçratıyor. Islaklığı hisset. Bitti — bu görüntüyü artık zor unutursun.</div>
`,
  quiz:[
    {q:"'Kapı' durağına 'muz' koymak için en güçlü görüntü hangisi?", o:["Kapının yanında bir muz duruyor","Kapı kolu dev bir muza dönüşmüş, tuttuğunda eline yapış yapış eziliyor","Muz kelimesini kapıya yazılmış hayal et"], a:1},
    {q:"Tuhaf görüntüler hakkında araştırmalar ne gösteriyor?", o:["Her zaman daha iyidir","Hiç işe yaramaz","Ayırt edici oldukları için, özellikle karışık listelerde fayda sağlar"], a:2}
  ]
},
{
  id:4, course:"saray", title:"Yerleştir ve yürü", mins:5,
  body:`
<p>Artık sarayın ve görüntü kurma becerin var. Şimdi bir listeyi ezberleme akışı:</p>
<ol>
<li><b>Sarayın başına geç.</b> Zihninde kapının önünde dur.</li>
<li><b>Her durağa bir öğe.</b> İlk öğeyi 1. durakta canlandır, 3–5 saniye o sahnede kal.</li>
<li><b>Bir sonraki durağa yürü.</b> Yürüdüğünü hisset — sıra buradan gelir.</li>
<li><b>Sonuna gelince geri dön ve bir kez yürü.</b> Her durakta ne olduğunu kontrol et.</li>
<li><b>Hatırlarken:</b> Kelimeleri "bulmaya" çalışma; sadece yürü ve bak.</li>
</ol>
<div class="box">Bir öğeyi hatırlayamazsan panik yok: O durağı atla, sonrakine geç. Sarayın sırası diğer öğeleri korur — loci yönteminin güzelliği budur; bir halka kopunca zincir dağılmaz.</div>
<div class="box gold"><b>Sık hatalar</b>
<ul>
<li>Çok hızlı geçmek → görüntü oluşmadan kelime kaçar.</li>
<li>Aynı durağa birden fazla öğe yığmak (başlangıçta).</li>
<li>Görüntüyü değil kelimeyi "tekrarlamak" → bu eski yöntemdir.</li>
</ul></div>
<p>Şimdi <a href="#/antrenman">Antrenman</a> bölümündeki kelime testini sarayınla dene.</p>
`,
  quiz:[
    {q:"Bir durakta ne olduğunu hatırlayamazsan ne yapmalısın?", o:["Baştan başla","O durağı atlayıp sonrakine geç","Bırak, test bitti"], a:1},
    {q:"Hatırlama sırasında ne yaparsın?", o:["Zihnimde yolu yürür, her durağa bakarım","Kelimeleri hızlıca sayarım","İlk harfleri düşünürüm"], a:0}
  ]
},
{
  id:5, course:"saray", title:"Kalıcı yapmak: test ve tekrar", mins:6,
  body:`
<p>Saray, bilgiyi <b>hızlı</b> sokar. <b>Kalıcı</b> olması için iki bilimsel ilke daha gerekir.</p>
<h3>1) Kendini test et (geri çağırma pratiği)</h3>
<p>Tekrar okumak yerine <b>hatırlamaya çalışmak</b> kalıcılığı çok artırır. Bir çalışmada, metni tekrar tekrar okuyanlar 5 dakika sonra biraz daha iyiydi; ama <b>bir hafta sonra</b> kendini test edenler belirgin biçimde öndeydi (Roediger & Karpicke, 2006). Tekrar okuyanlar ise bildiklerinden fazlasıyla emin olduklarını sanıyordu.</p>
<p>Sarayda bunun anlamı: Listeye bakma — <b>yürü ve hatırla</b>, sonra kontrol et. Uygulamadaki <i>Yürü</i> modunda "gizli" seçeneği tam olarak bunu yapar.</p>
<h3>2) Aralıklı tekrar</h3>
<p>Aynı tekrar, zamana yayıldığında çok daha etkilidir. Büyük bir çalışma, en iyi tekrar aralığının ne kadar süre hatırlamak istediğine bağlı olduğunu gösterdi: Birkaç haftalık hedef için yaklaşık hedefin %20'si kadar ara, bir yıllık hedef için %5–10'u kadar ara ideal (Cepeda ve ark., 2008).</p>
<div class="box gold"><b>Pratik takvim (uygulamada otomatik):</b><br>Aynı gün akşam → 1 gün sonra → 3 gün sonra → 1 hafta sonra → 2 hafta sonra → 1 ay sonra.</div>
<div class="box">İyi haber: Loci eğitimi almış kişiler kelimeleri 24 saat sonra da çok daha iyi hatırladı; ortalama ~56 kelime, eğitimsiz gruplarda ise 30 ve 21 (Wagner ve ark., 2021). Yöntem sadece kısa süreli bir hile değil.</div>
`,
  quiz:[
    {q:"Bir hafta sonrası için hangisi daha etkili?", o:["Listeyi 4 kez okumak","1 kez okuyup 3 kez kendini test etmek"], a:1},
    {q:"Bir ay sonra hatırlamak istiyorsan ilk tekrar ne zaman olmalı?", o:["Hemen 1 dakika sonra ve bir daha asla","Birkaç gün sonra, sonra artan aralıklarla","Sadece sınavdan önceki gece"], a:1}
  ]
},
{
  id:6, course:"saray", title:"Sayılar ve soyut kavramlar", mins:7,
  body:`
<p>"Elma"yı canlandırmak kolay. Peki <b>"7"</b> ya da <b>"adalet"</b>? Kural: <b>Soyut olanı somuta çevir.</b></p>
<h3>Sayılar: Şekil sistemi</h3>
<p>Her rakamı ona benzeyen bir nesneyle eşleştir. Bu tabloyu bir kez öğren, sonsuza kadar kullan:</p>
<div id="shape-table"></div>
<p>Örnek: <b>47</b> → yelkenli + balta. "Kapı" durağında bir yelkenli, baltayla ikiye bölünüyor. İki rakam = bir durak.</p>
<div class="box">İleri seviye: Hafıza sporcuları rakamları ünsüz harflere çevirip kelime üreten "Major sistem" kullanır (ör. 1=t/d, 2=n, 3=m, 4=r, 5=l…). Bu daha güçlü ama öğrenmesi haftalar sürer; şekil sistemi ile başlamak en pratik yoldur.</div>
<h3>Soyut kelimeler: Yerine geçen görüntü</h3>
<ul>
<li><b>Benzer ses:</b> "Demokrasi" → <i>dam + kraker</i> → damın üstünde dev kraker.</li>
<li><b>Sembol:</b> "Adalet" → terazi. "Özgürlük" → kafesinden uçan kuş.</li>
<li><b>Örnek sahne:</b> "Enflasyon" → şişip patlayan bir para balonu.</li>
</ul>
<div class="box gold">Bu kodlama ilk başta yavaş gelir. Her seferinde aynı sembolü kullan; birkaç tekrar sonra otomatikleşir.</div>
`,
  quiz:[
    {q:"Şekil sisteminde 8 neye dönüşür?", o:["Kardan adam","Balon","Kuğu"], a:0},
    {q:"'Özgürlük' gibi soyut bir kelime için en iyi strateji?", o:["Kelimeyi heceleyerek tekrar et","Somut bir sembole çevir (ör. kafesten uçan kuş)","Atla"], a:1}
  ]
},
{
  id:7, course:"saray", title:"Gerçek hayatta kullan", mins:6,
  body:`
<h3>Nerede işe yarar?</h3>
<ul>
<li><b>Alışveriş listesi:</b> Evinin 10 durağı = 10 ürün. Kâğıda gerek yok.</li>
<li><b>Konuşma / sunum:</b> Her ana fikir bir durak. Hatiplerin 2000 yıldır yaptığı tam olarak bu.</li>
<li><b>Sınav konuları:</b> Bir konu = bir oda, alt başlıklar = o odanın durakları.</li>
<li><b>Yapılacaklar:</b> Gün içinde yapacağın işleri sabah sarayına koy.</li>
<li><b>İsimler:</b> Kişinin bir özelliğini ismine benzeyen görüntüyle bağla (Ayşe → yüzünde ay ışığı).</li>
</ul>
<h3>Birden fazla saray</h3>
<p>Aynı sarayı sık kullanınca eski görüntüler yenilerine karışabilir ("hayalet" etkisi). Çözüm:</p>
<ul>
<li>Kısa süreli listeler (alışveriş) için bir "günlük" saray kullan, 2–3 günde bir yeniden doldur.</li>
<li>Kalıcı bilgi (sınav, konuşma) için <b>ayrı</b> saraylar kur ve onları değiştirme.</li>
<li>Yeni saray için: iş yerin, kahvehane, sevdiğin bir park, okulun… Hatta bir video oyunundaki harita.</li>
</ul>
<h3>Gerçekçi beklenti</h3>
<div class="box">Altı hafta boyunca günde yaklaşık 30 dakika loci çalışan sıradan insanlar, kelime hatırlamada hafıza sporcularına çok yaklaştı ve bu kazanım 4 ay sonra da sürdü (Dresler ve ark., 2017). Ama bu bir "genel zekâ" artışı değil: Kazandığın şey, bu yöntemi <b>kullandığın</b> işlerde ustalık.</div>
<div class="box gold">Şimdi <a href="#/plan">6 haftalık plan</a>a başla — her gün sadece bir kutuyu işaretle.</div>
`,
  quiz:[
    {q:"Aynı sarayı sürekli yeni listelerle kullanınca ne olabilir?", o:["Hiçbir şey","Eski görüntüler yenilerine karışabilir","Saray büyür"], a:1},
    {q:"Dresler (2017) çalışmasındaki katılımcılar ne kadar çalıştı?", o:["1 gün, 5 dakika","Yaklaşık 6 hafta, günde ~30 dk","1 yıl, günde 3 saat"], a:1}
  ]
},
{
  id:8, course:"saray", title:"İsimler ve yüzler", mins:6,
  body:`
<p>"Yüzünü hatırlıyorum ama ismi aklıma gelmiyor." Bunun nedeni basit: Yüz <b>görseldir</b>, isim ise çoğu zaman <b>anlamsız bir ses</b>. Çözüm yine aynı ilke: <b>İsmi bir görüntüye çevir ve yüze bağla.</b></p>
<h3>3 adımlı isim–yüz tekniği</h3>
<ol>
<li><b>Yüzde ayırt edici bir özellik bul.</b> Gür kaşlar, gözlük, kırmızı saç, sakal, büyük kulaklar… İlk dikkatini çeken şey en iyisidir; bir sonraki karşılaşmanda da ilk onu fark edeceksin.</li>
<li><b>İsmi somut bir görüntüye çevir.</b> İsmin anlamı ya da sesi: <i>Ayşe → ay</i>, <i>Kemal → kemer</i>, <i>Selin → sel</i>, <i>Polat → çelik</i>, <i>Ece → kraliçe tacı</i>.</li>
<li><b>İkisini etkileşime sok.</b> Selin'in gür kaşlarından bir <b>sel</b> taşıyor, yüzünden aşağı akıyor. Kemal'in gözlüğü bir <b>kemer</b> tokası şeklinde, çat diye kapanıyor.</li>
</ol>
<div class="box">Bu teknik iyi araştırılmıştır: İnsanlara isimleri bir görüntüye çevirip yüzün belirgin bir özelliğine bağlamaları öğretildiğinde, isim hatırlama belirgin biçimde arttı (Morris ve ark., 1978; McCarty, 1980). Asıl iş <b>dikkat</b>: Teknik seni yüze ve isme gerçekten odaklanmaya zorluyor.</div>
<h3>Tanışırken yapılacaklar</h3>
<ul>
<li><b>İsmi duyduğun an tekrar et:</b> "Memnun oldum, Selin."</li>
<li><b>Bir kez kullan:</b> Konuşmanın içinde ismi bir kez daha söyle.</li>
<li><b>Ayrılırken gözden geçir:</b> Görüntüye bir kez daha bak — bu, ilk mini testindir.</li>
<li><b>Gruplarda saray kullan:</b> Bir toplantıdaki 8 kişiyi masadaki sırasıyla kendi sarayının 8 durağına koy.</li>
</ul>
<div class="box gold"><b>Şimdi dene:</b> <a href="#/antrenman/isim">Antrenman → İsim–yüz</a> testinde çizimli yüzlerle pratik yap.</div>
`,
  quiz:[
    {q:"İsim–yüz tekniğinin ilk adımı nedir?", o:["İsmi 10 kez tekrar etmek","Yüzde ayırt edici bir özellik bulmak","İsmin baş harfini ezberlemek"], a:1},
    {q:"'Kemal' ismi için en güçlü görüntü hangisi?", o:["Kemal'in alnından dev bir kemer tokası çıkıp çat diye kapanıyor","Kemal yazısını havada hayal etmek","İsmi heceleyerek söylemek"], a:0}
  ]
},
{
  id:9, course:"saray", title:"Konuşma, sunum ve sınav", mins:7,
  body:`
<p>Romalı hatipler saatlerce süren konuşmaları kâğıtsız yaparlardı. "Birinci olarak" anlamına gelen <i>in the first place</i> deyiminin kaynağının bile loci yöntemi olduğu söylenir. Burada amaç <b>kelimesi kelimesine</b> ezber değil; <b>fikirlerin sırasını</b> asla kaybetmemek.</p>
<h3>Konuşma veya sunum</h3>
<ol>
<li><b>Ana fikirleri çıkar.</b> Konuşmanı 5–10 ana başlığa indir. Her başlık bir durak.</li>
<li><b>Her fikre bir anahtar görüntü ver.</b> "Maliyetler arttı" → duraktaki koltuktan para yağıyor ve koltuk çöküyor.</li>
<li><b>Kendi cümlelerinle anlat.</b> Durağa gelince görüntüye bak ve fikri o an kendi sözlerinle anlat. Ezberlenmiş cümleler stres altında kopar; fikirler kopmaz.</li>
<li><b>Sesli prova et.</b> Sarayı yürürken konuşmayı yüksek sesle en az 2 kez yap. Bir tanesi konuşmadan bir gün önce olsun.</li>
</ol>
<div class="box">Kelimesi kelimesine ezber gerekiyorsa (şiir, replik): Önce yukarıdaki gibi fikir iskeletini kur, sonra her durakta o paragrafı birkaç kez <b>bakmadan söylemeyi</b> dene. Saray sırayı korur, tekrar ise kelimeleri.</div>
<h3>Sınav konuları</h3>
<ul>
<li><b>Bir ünite = bir oda</b> (ya da bir saray). Alt başlıklar o odanın durakları.</li>
<li><b>Önce anla, sonra yerleştir.</b> Saray anlamanın yerine geçmez; anladığın şeyin <b>maddelerini ve sırasını</b> kalıcı yapar: tarihler, formül adımları, sınıflandırmalar, listeler.</li>
<li><b>Kendini test et:</b> Sınavdan haftalar önce başla; uygulamadaki aralıklı tekrar takvimini kullan (Ders 5).</li>
</ul>
<div class="box">Tıp öğrencileriyle yapılan bir çalışmada, ders içeriğini loci yöntemiyle çalışanlar sınav sorularında karşılaştırma grubundan daha başarılı oldu (Qureshi ve ark., 2014). Yöntem gerçek ders materyalinde de işe yarıyor — özellikle sıra ve liste içeren bilgilerde.</div>
<div class="box gold"><b>Şimdi yap:</b> Yakında yapacağın bir konuşmanın ya da çalışacağın bir konunun 5 ana fikrini yaz. <a href="#/saray">Sarayım</a> → "+ Liste ezberle" ile duraklara yerleştir; görüntü notunu mutlaka doldur.</div>
`,
  quiz:[
    {q:"Bir konuşmayı sarayla ezberlerken her durağa ne konur?", o:["Konuşmanın her kelimesi","Bir ana fikri temsil eden anahtar görüntü","Rastgele bir kelime"], a:1},
    {q:"Sınav çalışırken loci yöntemi en çok hangi tür bilgide işe yarar?", o:["Sıra ve liste içeren bilgiler (adımlar, sınıflandırmalar, tarihler)","Hiç anlamadığım konuları anlamak","Sadece yabancı dil telaffuzu"], a:0}
  ]
},
{
  id:10, course:"bilim", title:"Beyin nasıl öğrenir, neden unutur?", mins:6,
  body:`
<p>Öğrendiğin şeylerin çoğunu birkaç gün içinde unutursun. Bu bir kusur değil, beynin <b>tasarımı</b>: Kullanılmayan bilgi zamanla erişilmez olur. Hermann Ebbinghaus 1885'te kendi üzerinde yaptığı deneylerde bu düşüşü ölçtü ve <b>unutma eğrisini</b> çizdi: En hızlı kayıp ilk saatlerde ve günlerde olur.</p>
<div class="box gold"><b>İyi haber:</b> Her başarılı hatırlama, eğriyi <b>yataylaştırır</b>. İkinci tekrardan sonra bilgi daha yavaş, üçüncüden sonra daha da yavaş unutulur. Doğru zamanlanmış birkaç kısa tekrar, saatlerce ders çalışmaktan daha kalıcıdır.</div>
<h3>Hangi çalışma yöntemleri gerçekten işe yarıyor?</h3>
<p>Psikologlar, öğrencilerin en çok kullandığı 10 çalışma tekniğini yüzlerce araştırmaya dayanarak puanladı (Dunlosky ve ark., 2013):</p>
<ul>
<li>✅ <b>Yüksek fayda:</b> <b>Kendini test etmek</b> (pratik test) ve <b>aralıklı çalışmak</b> (dağıtılmış pratik).</li>
<li>🟡 <b>Orta fayda:</b> Karışık çalışma (interleaving), "neden?" diye sorarak açıklama, kendine anlatma.</li>
<li>❌ <b>Düşük fayda:</b> Fosforlu kalemle altını çizmek, tekrar tekrar okumak, özet çıkarmak (çoğu kişi için), anahtar kelime yöntemi (bazı alanlarda).</li>
</ul>
<p>Yani en yaygın iki alışkanlık (altını çizmek ve tekrar okumak) en az işe yarayanlar. Tekrar okumak "biliyorum" hissi verir; çünkü metin <i>tanıdık</i> gelir. Ama tanımak hatırlamak değildir.</p>
<div class="box"><b>Bu site bu yüzden üç şey üzerine kurulu:</b><br>1) <b>Hatırlamaya zorlayan</b> kartlar ve testler, 2) bunları <b>tam unutmak üzereyken</b> soran zamanlayıcı, 3) bilgiyi beynin güçlü sistemlerine (mekân, görüntü) bağlayan <b>hafıza teknikleri</b>.</div>
`,
  quiz:[
    {q:"Araştırmalara göre en yüksek faydalı iki çalışma tekniği hangisi?", o:["Altını çizmek ve tekrar okumak","Kendini test etmek ve aralıklı çalışmak","Özet çıkarmak ve not tutmak"], a:1},
    {q:"Tekrar okumak neden yanıltıcıdır?", o:["Metin tanıdık geldiği için bildiğimizi sanırız","Gözleri yorar","Hiçbir etkisi yoktur"], a:0}
  ]
},
{
  id:11, course:"bilim", title:"Kartlar ve akıllı tekrar nasıl kullanılır?", mins:6,
  body:`
<p>Kartlar bölümü, iki güçlü ilkeyi birleştirir: <b>kendini test etmek</b> ve <b>aralıklı tekrar</b>. Bir çalışmada öğrenciler Svahili–İngilizce kelime çiftlerini öğrendi; bir kelimeyi öğrendikten sonra <b>tekrar test edilmeyenler</b> bir hafta sonra çok daha azını hatırladı. Tekrar okumak neredeyse hiç fark yaratmazken, tekrar <b>hatırlamaya çalışmak</b> kalıcılığı büyük ölçüde artırdı (Karpicke & Roediger, 2008).</p>
<h3>Zamanlayıcı nasıl çalışır?</h3>
<p>Uygulama, <b>FSRS</b> adlı modern bir algoritma kullanır. Her kart için iki şey tahmin eder: Ne kadar <b>zor</b> olduğu ve bilginin ne kadar <b>kararlı</b> olduğu. Sonra kartı, hatırlama olasılığın yaklaşık <b>%90'a düştüğü</b> gün tekrar sorar. Çok erken sorarsa vaktin boşa gider; çok geç sorarsa unutmuş olursun.</p>
<h3>Dürüst değerlendirme: 4 düğme</h3>
<ul>
<li><b>Tekrar:</b> Hatırlamadın ya da yanlış hatırladın. Kart birkaç dakika sonra yine gelir.</li>
<li><b>Zor:</b> Hatırladın ama zorlandın, uzun düşündün.</li>
<li><b>İyi:</b> Biraz düşünerek doğru hatırladın. <i>Çoğu zaman bu düğmeyi kullan.</i></li>
<li><b>Kolay:</b> Anında, hiç düşünmeden bildin.</li>
</ul>
<div class="box gold"><b>Altın kurallar</b><ul style="margin:.3em 0 0">
<li><b>Önce cevabı zihninde söyle</b> (ya da yaz), sonra kartı çevir. Çevirip "evet bunu biliyordum" demek test değildir.</li>
<li><b>Her gün az ama düzenli:</b> Günde 10–20 dakika, haftada bir 3 saatten çok daha iyidir.</li>
<li><b>Yeni kartları sınırla:</b> Bugün eklediğin her yeni kart, önümüzdeki haftalarda tekrar getirir. Günde 10 yeni kart iyi bir başlangıç.</li>
<li><b>Kartı basit tut:</b> Bir kart = bir bilgi. "Fransız Devrimi'nin nedenleri" kötü bir karttır; her nedeni ayrı kart yap.</li>
<li><b>Anlamadığını ezberleme:</b> Önce anla, sonra kart yap.</li>
</ul></div>
<div class="box"><b>Yazarak cevap verme</b> modu biraz daha yorucu ama daha etkilidir: Cevabı kendin üretmek (üretme etkisi), sadece tanımaktan daha güçlü bir iz bırakır.</div>
`,
  quiz:[
    {q:"Biraz düşünerek doğru hatırladığın bir kart için hangi düğme?", o:["Tekrar","İyi","Kolay"], a:1},
    {q:"Kartı çevirmeden önce ne yapmalısın?", o:["Cevabı zihnimde söylemeye/yazmaya çalışmalıyım","Hemen çevirmeliyim, zaman kazanırım","Kartı 3 kez okumalıyım"], a:0},
    {q:"Zamanlayıcı bir kartı ne zaman tekrar sorar?", o:["Her gün","Hatırlama olasılığın yaklaşık %90'a düştüğünde","Sadece yanlış yaptığımda"], a:1}
  ]
},
{
  id:12, course:"bilim", title:"Karıştır, üret, görselleştir", mins:6,
  body:`
<h3>1) Karışık çalışma (interleaving)</h3>
<p>Aynı türden soruları art arda çözmek (önce 20 toplama, sonra 20 çarpma) kolay gelir ama kalıcı değildir. Konuları <b>karıştırmak</b> başta zor gelir, sonra daha iyi sonuç verir: Bir çalışmada ressamların tablolarını karışık sırayla görenler, yeni tabloların hangi ressama ait olduğunu daha iyi tahmin etti — oysa çoğu katılımcı gruplu çalışmanın daha iyi olduğunu <i>sanıyordu</i> (Kornell & Bjork, 2008).</p>
<p>Uygulamada: <b>"Tümünü çalış"</b> düğmesi tüm destelerindeki kartları karıştırarak sorar.</p>
<h3>2) Üretme etkisi</h3>
<p>Bir bilgiyi kendin <b>ürettiğinde</b> (tamamladığında, yazdığında, kendi cümlenle söylediğinde) sadece okuduğundan daha iyi hatırlarsın (Slamecka & Graf, 1978). Bu yüzden: Kartta cevabı yaz, kendi ipucunu kendin kur, örnek cümleyi kendin uydur.</p>
<h3>3) İkili kodlama: kelime + resim</h3>
<p>Bilgi hem sözel hem görsel olarak kodlandığında iki ayrı "kapıdan" erişilebilir. Bu yüzden kartlarına <b>fotoğraf</b> ekleyebilir, ipucu alanına bir <b>görüntü</b> yazabilirsin. Hafıza sarayının gücü de buradan gelir.</p>
<h3>4) "Neden?" diye sor</h3>
<p>Bir bilgiyi öğrenirken "Bu neden doğru? Bildiğim neyle bağlantılı?" diye sormak, onu mevcut bilgi ağına bağlar. Bağlantısı çok olan bilgi kolay bulunur.</p>
<div class="box gold"><b>Özet:</b> Zor gelen çalışma çoğu zaman <b>daha iyi</b> öğrenmedir. Araştırmacılar buna <i>istenen zorluklar</i> diyor: Hatırlamaya zorlanmak, karışık sorular, aralık vermek. Kolay gelen çalışma (tekrar okumak) ise öğrenme yanılsaması yaratır.</div>
`,
  quiz:[
    {q:"Karışık çalışma hakkında hangisi doğru?", o:["Başta zor gelir ama daha kalıcıdır","Her zaman daha kolaydır","Sadece matematikte işe yarar"], a:0},
    {q:"Üretme etkisine göre hangisi daha iyi?", o:["Cevabı okumak","Cevabı kendim yazmak/üretmek"], a:1}
  ]
},
{
  id:13, course:"bilim", title:"Uyku, mola ve günlük rutin", mins:5,
  body:`
<p>Öğrenme çalışırken başlar, ama <b>uyurken</b> pekişir. Uyku sırasında beyin gün içinde öğrenilenleri yeniden oynatır ve kalıcı depoya aktarır (Rasch & Born, 2013). Uykusuz bir gece, ertesi gün yeni bilgi öğrenme kapasitesini de düşürür.</p>
<ul>
<li><b>Yatmadan önce kısa bir tekrar</b> yapabilirsin; ardından gelen uyku, o bilgiyi korumaya yardım eder.</li>
<li><b>Sınavdan önceki gece uykusunu feda etme:</b> Gece boyu çalışmak, hem öğrendiğini pekiştirmeyi hem de ertesi günkü hatırlamayı bozar.</li>
<li><b>Çalıştıktan sonra kısa bir sessiz mola</b> (telefonsuz birkaç dakika) bile yeni bilginin pekişmesine yardım edebilir.</li>
</ul>
<h3>Önerilen günlük rutin (15–30 dk)</h3>
<ol>
<li><b>Tekrarlar önce:</b> Bugün sırası gelen kartları ve saray listelerini bitir (5–15 dk).</li>
<li><b>Sonra yeni:</b> 5–10 yeni kart ya da bir yeni liste ekle.</li>
<li><b>Bir teknik pratiği:</b> Kısa bir kelime/sayı/isim antrenmanı (5 dk).</li>
<li><b>Akşam:</b> Gün içinde öğrendiklerini sarayında bir kez yürü.</li>
</ol>
<div class="box">Hiç gün atlamamak hedef değil; <b>uzun süre devam etmek</b> hedef. Bir gün kaçırırsan ertesi gün sadece tekrarları yap, yeni kart ekleme. Birikmiş tekrarlar birkaç günde erir.</div>
`,
  quiz:[
    {q:"Uyku öğrenme için neden önemli?", o:["Öğrenilenler uykuda pekişir","Uyku sadece dinlendirir, öğrenmeyle ilgisi yoktur"], a:0},
    {q:"Bir gün çalışmayı kaçırdıysan ertesi gün ne yapmalısın?", o:["İki günün yeni kartlarını birden eklemeliyim","Önce sadece tekrarları yapmalıyım","Baştan başlamalıyım"], a:1}
  ]
},
{
  id:14, course:"teknik", title:"Yabancı kelime: anahtar kelime yöntemi", mins:6,
  body:`
<p>Yabancı bir kelime beyne genelde <b>anlamsız bir ses</b> gibi gelir. Anahtar kelime yöntemi bu sese bir "tutamak" ekler. 1970'lerde Rusça kelimelerle yapılan klasik çalışmada bu yöntemi kullananlar, sadece tekrar edenlerden belirgin biçimde daha fazla kelime hatırladı (Atkinson & Raugh, 1975).</p>
<h3>İki adım</h3>
<ol>
<li><b>Ses köprüsü:</b> Yabancı kelimeye <b>sesçe benzeyen</b> Türkçe bir kelime bul (anahtar kelime).</li>
<li><b>Görüntü köprüsü:</b> Anahtar kelime ile <b>gerçek anlamı</b> etkileşen bir sahnede birleştir.</li>
</ol>
<div class="box gold"><b>Örnekler</b><ul style="margin:.3em 0 0">
<li><b>tired</b> (yorgun) → "<i>tayt</i>": Dar bir tayt giymiş, ter içinde, bitkin yere yığılmış biri.</li>
<li><b>cheap</b> (ucuz) → "<i>çip</i>": Pazarda bir kova dolusu bilgisayar çipi 1 liraya satılıyor.</li>
<li><b>sell</b> (satmak) → "<i>sel</i>": Seller dükkânı basmış, satıcı ıslak malları yarı fiyatına satıyor.</li>
<li><b>wait</b> (beklemek) → "<i>vay!</i>": Durakta saatlerdir bekleyen adam otobüsü görünce "vay!" diye bağırıyor.</li>
<li><b>road</b> (yol) → "<i>rot</i>": Yolun ortasında dev bir araba rotu yatıyor, trafik kilit.</li>
</ul></div>
<h3>Uygulamada nasıl kullanılır?</h3>
<ul>
<li>Yeni bir kartla tanışırken <b>"İpucu"</b> alanına kendi anahtar kelime sahneni yaz. Kendi kurduğun sahne, hazır verilenden daha iyi tutulur.</li>
<li>Sesli okumayı aç: Doğru telaffuzu duymak, yanlış bir ses köprüsü kurmanı engeller.</li>
<li>Anahtar kelime sadece <b>iskeledir</b>. Birkaç tekrardan sonra kelimeyi doğrudan hatırlarsın, köprü kendiliğinden kaybolur.</li>
<li>Her kelime için zorlama: Bazı kelimeler (the, of, is) bağlamla daha iyi öğrenilir. Yöntemi akılda kalmayan, inatçı kelimeler için kullan.</li>
</ul>
<div class="box">Not: Yöntem özellikle <b>yabancı kelime → anlam</b> yönünde güçlüdür. Anlamdan yabancı kelimeyi üretmek için kartın <b>ters yönünü</b> de çalış (uygulama bunu, ilk yönü öğrendikten sonra otomatik ekler).</div>
`,
  quiz:[
    {q:"Anahtar kelime yönteminin ilk adımı nedir?", o:["Kelimeyi 20 kez yazmak","Yabancı kelimeye sesçe benzeyen bir Türkçe kelime bulmak","Kelimenin kökenini araştırmak"], a:1},
    {q:"'cheap = ucuz' için en iyi sahne hangisi?", o:["'Cheap' kelimesini büyük harflerle hayal etmek","Pazarda bir kova dolusu çipin 1 liraya satılması","Kelimeyi hecelemek"], a:1}
  ]
},
{
  id:15, course:"teknik", title:"Major sistem: rakamları kelimeye çevir", mins:8,
  body:`
<p>Şekil sistemi 10 rakamla sınırlıdır. Hafıza sporcuları bunun yerine <b>Major sistemi</b> kullanır: Her rakam bir <b>ünsüz sese</b> karşılık gelir; ünlüler (a, e, ı, i, o, ö, u, ü) ve h, y, ğ serbesttir. Böylece her sayı bir kelimeye dönüşebilir.</p>
<div class="box gold"><b>Türkçe Major tablosu</b> (ve hatırlatıcılar)
<ul style="margin:.3em 0 0">
<li><b>0 = s, z</b> — "sıfır" s ile başlar</li>
<li><b>1 = t, d</b> — t harfinde bir dik çizgi var</li>
<li><b>2 = n</b> — n harfinin iki ayağı var</li>
<li><b>3 = m</b> — m harfinin üç ayağı var</li>
<li><b>4 = r</b> — "dört"ün ortasında r var</li>
<li><b>5 = l</b> — elini aç: başparmak ve işaret parmağı bir L çizer</li>
<li><b>6 = c, ç, ş, j</b> — dördü de dişlerin arasından çıkan "şş/çç" sesleri; tek aile gibi düşün</li>
<li><b>7 = k, g</b> — iki tane 7'yi ters çevirip birleştirince K'ye benzer</li>
<li><b>8 = f, v</b> — el yazısı f'nin iki ilmeği 8'e benzer</li>
<li><b>9 = p, b</b> — 9 aynada P'ye, baş aşağı çevrilince b'ye benzer</li>
</ul></div>
<h3>Örnekler</h3>
<ul>
<li><b>32</b> → m + n → <i>mine</i>, <i>mono</i> · <b>14</b> → t + r → <i>tur</i>, <i>dere</i> (dikkat: <i>tava</i> = t + v = 18)</li>
<li><b>71</b> → k + t → <i>kedi</i>, <i>kat</i> · <b>95</b> → b + l → <i>bal</i>, <i>bale</i></li>
<li><b>3.14159</b> → 31 (<i>mat</i>) · 41 (<i>rot</i>) · 59 (<i>alp</i>) → "Mat (parlak olmayan) bir rot, Alp dağının tepesine düşüyor."</li>
</ul>
<p>Uzun vadede hedef: <b>00–99 arası her sayı için kalıcı bir kelime</b> (100 kelimelik tablo). Bir kez kurduğunda her iki haneyi tek bir görüntüyle, bir durağa koyarsın — sarayının kapasitesi ikiye katlanır.</p>
<div class="box">Uygulamada: <a href="#/antrenman/major">Antrenman → Major sistem</a> sayfasında kendi 00–99 tablonu kur. Yazdığın kelimenin doğru sayıya karşılık gelip gelmediğini uygulama <b>otomatik kontrol eder</b> ve öneriler sunar. Tablon hazır olunca tek dokunuşla karta çevir, sayı testinde Major kodlamayı seç.</div>
`,
  quiz:[
    {q:"Major sistemde 'kedi' hangi sayıdır?", o:["71","17","72"], a:0},
    {q:"Major sistemde hangi harfler sayılmaz?", o:["Ünlüler ve h, y, ğ","Sadece a ve e","Tüm ünsüzler"], a:0},
    {q:"'bal' hangi sayıyı temsil eder?", o:["95","59","91"], a:0}
  ]
},
{
  id:16, course:"teknik", title:"PAO ve iskambil destesi", mins:6,
  body:`
<p>Hafıza şampiyonları 52 kartlık karışık bir iskambil destesini birkaç dakikada (en iyiler yarım dakikadan kısa sürede) ezberler. Kullandıkları araç: <b>PAO</b> — <b>Kişi (Person) · Eylem (Action) · Nesne (Object)</b>.</p>
<h3>Nasıl çalışır?</h3>
<ol>
<li>Her öğeye (örneğin her iskambil kartına ya da 00–99 arası her sayıya) önceden bir <b>kişi</b>, o kişiye özgü bir <b>eylem</b> ve bir <b>nesne</b> atanır. Örnek: 07 → James Bond · ateş ediyor · smokin.</li>
<li>Üç öğe tek bir sahnede birleşir: 1. öğenin <b>kişisi</b> + 2. öğenin <b>eylemi</b> + 3. öğenin <b>nesnesi</b>.</li>
<li>Bu tek sahne bir durağa konur. Yani <b>bir durak = 3 kart</b> (ya da 6 rakam). 52 kart ≈ 18 durak.</li>
</ol>
<div class="box gold"><b>Örnek:</b> Kupa Ası (Atatürk · nutuk atıyor · kalpak), Maça 7 (Barış Manço · şarkı söylüyor · gitar), Karo 3 (Aşçı Usta · soğan doğruyor · tencere) → Durak "Koltuk": <i>Atatürk koltukta şarkı söylerken içinden tencere çıkarıyor.</i></div>
<h3>Başlamadan önce</h3>
<ul>
<li>PAO, kurulumu en uzun süren tekniktir: 52 kart × 3 = 156 görüntü. Önce <b>sadece kişiler</b> ile başla (bir durak = bir kart).</li>
<li>Kişileri sistemli seç: Kupa = sevdiğin kişiler, Maça = ünlüler, Karo = zenginler, Sinek = sporcular gibi. Kartın değeri için Major sistemi kullanabilirsin.</li>
<li>Kendi PAO listeni bir <b>deste</b> olarak oluştur (Kartlar → Yeni deste): Ön yüz "Kupa 7", arka yüz "Kişi · Eylem · Nesne". Zamanlayıcı listeni kalıcı yapar.</li>
</ul>
<div class="box">Gerçekçi not: Bu bir hafıza <b>sporu</b> tekniğidir. Günlük hayatta en çok işine yarayacak olanlar saray, anahtar kelime yöntemi ve aralıklı tekrardır. PAO'yu eğlence ve meydan okuma için öğren.</div>
`,
  quiz:[
    {q:"PAO'da bir sahne kaç öğeyi taşır?", o:["1","3","10"], a:1},
    {q:"PAO'ya başlarken en iyi tavsiye hangisi?", o:["156 görüntüyü bir günde kur","Önce sadece kişilerle başla","Saray kullanma"], a:1}
  ]
},
{
  id:17, course:"teknik", title:"Metin, şiir, tarih ve formüller", mins:6,
  body:`
<h3>Kelimesi kelimesine metin (şiir, ayet, replik)</h3>
<ol>
<li><b>Anla ve böl:</b> Metni anlam birimlerine (dize, cümle) ayır.</li>
<li><b>İlk harf yöntemi:</b> Her kelimenin sadece ilk harfini yaz: "Korkma, sönmez bu şafaklarda yüzen al sancak" → <b>K, s b ş y a s</b>. İlk harflere bakarak metni söylemeye çalış. Bu, tam metne bakmaktan çok daha güçlü bir hatırlama pratiğidir.</li>
<li><b>Her bölüm bir durak:</b> Her dizenin anahtar görüntüsünü bir durağa koy; sıra hiç karışmaz.</li>
<li><b>Kart yap:</b> Ön yüz "1. dize", arka yüz dizenin kendisi; ya da ön yüz önceki dize, arka yüz sonraki dize (zincir kartlar).</li>
</ol>
<h3>Tarihler</h3>
<p>Olay + yıl = bir sahne. Yılın son iki/üç hanesini <a href="#/ders/15">Major sistem</a> ile kelimeye çevir. <b>1453</b> İstanbul'un fethi → 53 = l + m → <i>elma</i>: Fatih surların önünde dev bir elmayı topla surlara fırlatıyor. Yüzyılı (14..) bağlamdan zaten bilirsin.</p>
<h3>Formüller ve adımlar</h3>
<ul>
<li>Formülün <b>anlamını</b> çıkar: Hangi parça neyi temsil ediyor? Anlamı olan formül unutulmaz.</li>
<li>Çok adımlı işlemleri (bir hesaplama, bir protokol) sarayın duraklarına sırayla yerleştir.</li>
<li>Sembolleri görüntüye çevir: π → pasta, Σ → testere dişi, √ → çengel.</li>
</ul>
<div class="box gold"><b>Genel reçete (her konu için):</b> 1) Anla · 2) Küçük parçalara böl · 3) Her parçayı görüntüye çevir · 4) Sıra gerekiyorsa saraya koy · 5) Kart yap · 6) Zamanlayıcıya bırak.</div>
`,
  quiz:[
    {q:"İlk harf yönteminde ne yapılır?", o:["Metnin tamamı tekrar okunur","Her kelimenin ilk harfine bakarak metin hatırlanmaya çalışılır","Sadece ilk cümle ezberlenir"], a:1},
    {q:"1453 için Major sistemde 53 hangi seslerdir?", o:["l + m","m + l","n + m"], a:0}
  ]
}
];

/* ---------------- BİLİM KARTLARI ---------------- */
DATA.science = [
  {tag:"Beyin", title:"Şampiyonlar 'süper beyinli' değil", src:"maguire",
   text:"Dünya Hafıza Şampiyonası yarışmacıları ile sıradan insanlar karşılaştırıldığında zekâ ve beyin yapısında fark bulunmadı. Fark, yarışmacıların ezberlerken hipokampus gibi mekânsal hafıza bölgelerini kullanan bir strateji uygulamalarıydı."},
  {tag:"Eğitim", title:"6 haftada sporculara yaklaşmak", src:"dresler",
   text:"Hiç deneyimi olmayan katılımcılar 6 haftalık loci eğitimi aldı; karşılaştırma grupları ya çalışma belleği eğitimi aldı ya da hiçbir şey yapmadı. Sadece loci grubu hafıza sporcularına yakın düzeyde kelime hatırladı, kazanım 4 ay sonra da sürdü ve beyin bağlantı örüntüleri sporculara benzer hâle geldi."},
  {tag:"Kalıcılık", title:"Sadece kısa süreli hile değil", src:"wagner",
   text:"Loci eğitimi alanlar 24 saat sonra ortalama yaklaşık 56 kelime hatırladı; diğer gruplarda bu sayı 30 ve 21'di. Eğitim, öğrenme sırasında beyni daha 'verimli' çalıştırdı ve sonrasında bilginin pekişmesini güçlendirdi."},
  {tag:"Meta-analiz", title:"Orta–büyük etki", src:"twomey",
   text:"13 randomize kontrollü deneyin birleştirildiği meta-analizde loci yöntemi kontrol koşullarına göre orta büyüklükte bir etki gösterdi (g ≈ 0,65). Etki, yayın yanlılığı düzeltmelerinden sonra da benzer kaldı."},
  {tag:"Meta-analiz", title:"En güncel ve en geniş derleme", src:"ondrej",
   text:"83 çalışmayı tarayan 2025 tarihli derlemede genç yetişkinlerde, sıralı listelerde loci yöntemi basit tekrara karşı büyük bir etki gösterdi (d ≈ 0,88). Beyin görüntüleme çalışmaları tutarlı biçimde hipokampus, parahipokampal ve retrosplenial korteksi işaret ediyor. Uyarı: kanıtların kalitesi çalışma tasarımı nedeniyle düşük–çok düşük olarak derecelendirildi; daha titiz araştırmaya ihtiyaç var."},
  {tag:"Saray", title:"Yeni saray dakikalar içinde kurulur", src:"legge",
   text:"Katılımcılar kısa süre incelediği sanal bir ortamı saray olarak kullandığında, kendi tanıdık mekânını kullananlar kadar başarılı oldu. Çok detaylı ortamlar ek bir avantaj sağlamadı."},
  {tag:"Görüntü", title:"Tuhaflık değil, ayırt edicilik", src:"mcdaniel",
   text:"Absürt görüntüler, sıradan görüntülerle karışık listelerde daha iyi hatırlanıyor; tamamen tuhaf listelerde bu avantaj kayboluyor. Araştırmacılar etkinin kaynağının ayırt edicilik olduğunu öne sürüyor."},
  {tag:"Tekrar", title:"Test etmek, tekrar okumaktan iyidir", src:"roediger",
   text:"Metni tekrar okuyanlar 5 dakika sonra daha iyiydi; ama 2 gün ve 1 hafta sonra kendini test edenler belirgin şekilde öndeydi. Tekrar okuyanlar ayrıca bildiklerinden yanlış biçimde daha emindi."},
  {tag:"Tekrar", title:"Tekrar aralığı hedefe göre ayarlanır", src:"cepeda",
   text:"1.350'den fazla kişiyle yapılan çalışmada en iyi tekrar aralığı, hatırlama hedefinin birkaç hafta olduğu durumda hedefin yaklaşık %20'si, bir yıl olduğu durumda %5–10'u kadardı."},
  {tag:"İsimler", title:"İsimler de görüntüye çevrilebilir", src:"morris",
   text:"Katılımcılara bir ismi somut bir görüntüye çevirip kişinin yüzündeki belirgin bir özelliğe bağlamaları öğretildiğinde, isim hatırlama oranı belirgin biçimde arttı. Benzer sonuçlar sonraki isim–yüz çalışmalarında da görüldü."},
  {tag:"Eğitim", title:"Gerçek ders materyalinde de işe yarıyor", src:"qureshi",
   text:"Tıp öğrencileriyle yapılan bir çalışmada, endokrinoloji konularını loci yöntemiyle çalışan öğrenciler, karşılaştırma grubuna göre ölçme sorularında daha yüksek puan aldı."},
  {tag:"Öğrenme", title:"En yaygın iki alışkanlık en az işe yarayanlar", src:"dunlosky",
   text:"On çalışma tekniğini yüzlerce araştırmaya göre değerlendiren derlemede yalnızca iki teknik 'yüksek fayda' aldı: kendini test etmek ve aralıklı çalışmak. Altını çizmek ve tekrar okumak 'düşük fayda' grubundaydı."},
  {tag:"Test", title:"Hatırlamaya çalışmak, öğrenmenin kendisidir", src:"karpicke",
   text:"Yabancı kelime çiftleri öğrenen öğrencilerde, öğrenilen kelimeleri tekrar test etmek bir hafta sonraki hatırlamayı büyük ölçüde artırdı; aynı kelimeleri tekrar okumak ise neredeyse fark yaratmadı. Öğrenciler bu farkı önceden tahmin edemedi."},
  {tag:"Karışık", title:"Karıştırmak başta zor, sonra daha iyi", src:"kornell",
   text:"Ressamların tarzını öğrenen katılımcılar, tabloları karışık sırayla gördüklerinde yeni tabloları daha doğru sınıflandırdı. Buna rağmen çoğu katılımcı gruplu çalışmanın daha etkili olduğuna inanıyordu."},
  {tag:"Üretme", title:"Kendin üret, daha iyi hatırla", src:"slamecka",
   text:"Kelimeleri sadece okuyan katılımcılara göre, onları kendileri üreten (örneğin bir ipucundan tamamlayan) katılımcılar o kelimeleri daha iyi hatırladı. Bu, kartlarda cevabı yazmanın neden faydalı olduğunu açıklar."},
  {tag:"Uyku", title:"Öğrenilenler uykuda pekişir", src:"rasch",
   text:"Uyku sırasında beyin gün içinde kodlanan anıları yeniden etkinleştirir ve uzun süreli depoya aktarır. Öğrenmeden sonra uyumak, aynı süre uyanık kalmaya göre hatırlamayı korur."},
  {tag:"Dil", title:"Anahtar kelime yöntemi yabancı kelimede işe yarıyor", src:"atkinson",
   text:"Rusça kelime öğrenen katılımcılardan, kelimeyi sesçe benzer bir İngilizce kelime ve bir görüntüyle bağlayanlar, yalnızca tekrar eden kontrol grubuna göre belirgin biçimde daha fazla kelime hatırladı."},
  {tag:"Unutma", title:"Unutma eğrisi 130 yıl sonra yeniden ölçüldü", src:"ebbinghaus",
   text:"Ebbinghaus'un 1885'teki unutma eğrisi deneyi modern bir tekrarla doğrulandı: Unutma en hızlı ilk saatlerde ve ilk günde oluyor, sonra yavaşlıyor. Aralıklı tekrar bu yüzden ilk günlerde sık, sonra seyrek yapılır."},
  {tag:"Algoritma", title:"Tekrar zamanını tahmin eden model", src:"fsrs",
   text:"Uygulamanın kullandığı FSRS algoritması, milyonlarca gerçek tekrar kaydı üzerinde test edilmiş açık kaynaklı bir modeldir. Her kartın zorluğunu ve kararlılığını tahmin ederek, hatırlama olasılığın istenen düzeye (varsayılan %90) düştüğü anda kartı sorar."},
  {tag:"Tarih", title:"Bir yolu baştan sona yürümek", src:"crovitz",
   text:"1960'lardaki erken deneylerde, kişilerin kendi seçmediği keyfi bir harita/yol bile kullanılarak 40 kelimelik listelerden 34 civarı doğru sırayla hatırlanabildi."}
];

DATA.myths = [
  {m:"Bunun için fotoğrafik hafıza gerekir.", f:"Gerekmez. Şampiyonların beyni ve zekâsı sıradan insanlarınkinden farklı çıkmadı; fark strateji ve pratikte."},
  {m:"Görüntüler mutlaka çok saçma olmalı.", f:"Önemli olan her görüntünün ayırt edici ve etkileşimli olması. Saçmalık bunu sağlamanın yollarından sadece biri."},
  {m:"Hafıza sarayı genel hafızamı/zekâmı artırır.", f:"Kazanılan beceri büyük ölçüde yöntemi uyguladığın görevlere özgüdür. Ama bu görevlerde artış çok büyüktür."},
  {m:"Sadece kısa süreli hatırlama içindir.", f:"Eğitimli kişiler 24 saat ve aylar sonra da daha iyi hatırlıyor; tekrar ile birleşince kalıcılık daha da artar."},
  {m:"Her şey için en iyi yöntemdir.", f:"En güçlü olduğu alan sıralı listeler ve somut öğelerdir. Kavramsal anlama gerektiren konularda anlamaya yönelik çalışmayla birlikte kullanılmalı."}
];

/* İsim–yüz antrenmanı: isim → somut görüntü önerisi */
DATA.names = [
  ["Ayşe","ay"],["Kemal","kemer"],["Selin","sel"],["Deniz","dalga"],["Ceylan","ceylan"],["Aslan","aslan"],["Bülent","bulut"],
  ["Çiçek","çiçek"],["Yıldız","yıldız"],["Gül","gül"],["Mert","mermer"],["Tolga","miğfer"],["Kaya","kaya"],["Defne","defne yaprağı"],
  ["Lale","lale"],["Ekin","buğday başağı"],["Ozan","saz"],["Polat","çelik"],["Demir","demir çubuk"],["Pınar","çeşme"],["Ece","kraliçe tacı"],
  ["Barış","güvercin"],["Sinan","mızrak"],["Tuna","nehir"],["Bora","fırtına"],["Toprak","toprak yığını"],["Alp","dağ"],["Melek","kanat"],
  ["Zeynep","zeytin"],["Umut","filiz"],["Ilgaz","karlı dağ"],["Irmak","ırmak"],["Sevgi","kalp"],["Arda","nehirde sal"],["Hakan","taç"],
  ["Kader","zar"],["Murat","dilek feneri"],["Nur","ışık"],["Ateş","ateş"],["Elif","ince direk"],["Can","çan"],["Bahar","çiçek açan dal"],
  ["Şimşek","yıldırım"],["Kartal","kartal"],["Kumru","kumru kuşu"],["Ayla","hale"],["Ferda","takvim"],["Gökhan","gökyüzü"]
].map(([n,i])=>({n,i}));

/* Major sistem önerileri için ek somut isimler */
DATA.nouns = ("sis,saz,sos,susam,sazan,set,sedir,sandal,sansar,soba,sap,sopa,sobe,sal,salça,silah,selam,sima,simit,sumak,sır,sürü,sera,suni,senet,sinek,sıçan,sucuk,sünger,sevgi,sefa,"+
"taş,tas,tuz,tat,tüt,tad,dut,dede,dadı,dana,tane,tuna,tenis,dinamit,top,tepsi,tabak,tava,tef,tilki,tül,dal,dalga,dolap,tarak,tren,tır,dere,davul,davet,tencere,teneke,dükkan,düğme,dokuz,"+
"nane,nine,nar,nur,nal,neşe,nokta,nota,not,nem,nasır,naz,nazar,nefes,nohut,nikah,ney,"+
"mum,mama,mısır,maske,masa,makas,mantı,mandal,mendil,maymun,mayın,mektup,mermer,mor,mürekkep,mavi,motor,müze,meze,mil,mal,mol,mob,mop,makarna,minder,mühür,"+
"ray,raf,rüya,ruj,roket,robot,radyo,ressam,resim,rakı,rende,ring,rozet,rüzgar,ruh,ren,"+
"lale,lamba,limon,leylek,lokum,lobi,lira,lodos,leğen,lahana,lav,labirent,lif,lir,"+
"cam,cep,ceket,cüzdan,çam,çay,çan,çatal,çekiç,çilek,çorap,çanta,çadır,çiçek,şal,şeker,şapka,şemsiye,şişe,şimşek,şövalye,jilet,jöle,jeton,"+
"kek,kaz,kazan,kaşık,kedi,kale,kalem,kol,kum,kurt,kurbağa,kova,kitap,kapı,kebap,gemi,göl,gaz,gazete,gitar,güneş,gül,göz,gözlük,"+
"fil,fare,fener,fıstık,fırça,fırın,fincan,fes,file,vazo,vapur,valiz,vida,vinç,"+
"pil,pul,para,pasta,patates,pizza,pipo,piyano,papağan,paraşüt,bal,balon,balık,baston,biber,bıçak,bisiklet,bot,böcek,bulut,buz,bebek,bayrak,boru,börek,bomba,") .split(",").filter(Boolean);
