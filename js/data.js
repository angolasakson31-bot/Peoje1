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
  crovitz: {t:"Crovitz (1969, 1971); Ross & Lawrence (1968) — erken loci deneyleri", u:"https://link.springer.com/content/pdf/10.3758/BF03335447.pdf"}
};

/* ---------------- DERSLER ---------------- */
DATA.lessons = [
{
  id:1, title:"Hafıza sarayı nedir?", mins:4,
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
  id:2, title:"İlk sarayını seç", mins:5,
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
  id:3, title:"Akılda kalan görüntüler", mins:6,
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
  id:4, title:"Yerleştir ve yürü", mins:5,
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
  id:5, title:"Kalıcı yapmak: test ve tekrar", mins:6,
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
  id:6, title:"Sayılar ve soyut kavramlar", mins:7,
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
  id:7, title:"Gerçek hayatta kullan", mins:6,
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
