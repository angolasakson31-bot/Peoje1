# 🏛️ Hafıza Sarayı — unutmadan öğren

Öğrenme araştırmalarının en güçlü bulduğu yöntemleri tek bir mobil sitede toplar: **kendini test etmek**, **aralıklı tekrar (FSRS)**, **hafıza sarayı** ve diğer hafıza teknikleri. Her şeyi öğrenmek için kullanılabilir: İngilizce kelime, sınav konuları, isimler, sayılar, görsel kataloglar.

**Site:** https://angolasakson31-bot.github.io/hafiza-sarayi/

## Neler var?

- **☀️ Bugün + Öğrenme koçu** — Kartları, saray listelerini, Boş sayfa konularını, 6 haftalık plan görevini ve İngilizce pratiğini tek sıraya koyan günlük plan (ilerleme halkası, tahmini süre). Tekrar birikirse "bugün yeni kart alma" önerisi, akşam uyku öncesi hatırlatması.
- **📈 Haftalık rapor** — Bu hafta / geçen hafta karşılaştırması (değerlendirme, süre, çalışılan gün, gerçek hatırlama), 16 haftalık ısı haritası, en çok unutulan kartlar ve veriye göre öneriler. **Kalıcı öğrenme takibi:** bir bilgi 3 ayrı günde doğru hatırlanıp kararlılığı 30 günü geçince "kalıcı" sayılır (ardışık yeniden öğrenme, Rawson & Dunlosky); deste deste ilerleme çubuğu.
- **🗂️ Kartlar** — FSRS-5 algoritmasıyla aralıklı tekrar; Tekrar/Zor/İyi/Kolay değerlendirmesi, "göster" ya da "yazarak cevapla" modu, geri al, yeni kartı önce tanıtıp sonra sorma, iki yönlü çalışma, desteleri karıştırma, İngilizce sesli okuma, ipucu (anahtar kelime) ve örnek cümle alanları.
  - **Fotoğraflı kartlar** ve **toplu fotoğraf**: her fotoğraf bir kart olur, dosya adı cevap (ör. profil kataloğu).
  - **Toplu ekleme** (Excel'den iki sütun yapıştır), deste dışa/içe aktarma (JSON, TXT/CSV).
  - **3 kart türü:** temel (ön/arka), **boşluk doldurma** (`{{gizli}}`, `{{cevap::ipucu}}`; her boşluk ayrı soru, aynı cümlenin boşlukları aynı gün sorulmaz) ve **fotoğrafta gizleme** (harita/şema/çizim üzerinde kutu çiz, her kutu ayrı soru).
  - **Hazır desteler:** İngilizce A1–B2 seviye desteleri (~820 kelime, örnek cümleli), 60 kalıp cümle, 60 düzensiz fiil, 60 ülke başkenti, ilk 30 element, şekil sistemi.
  - İstatistik: önümüzdeki 7 günün yükü, son 14 gün, gerçek hatırlama oranı, olgun kart sayısı.
- **🇬🇧 İngilizce merkezi** — 3 dakikalık seviye testi (A1–B2, bildiğin kelimeler otomatik atlanır), seviye ilerlemesi, **dinle-yaz** (kelime ve cümle dikte, yavaş okuma), **cümlede boşluk** (kelimeyi bağlamda doğru biçimiyle üret), **eşleştirme** oyunu, **telaffuz** (Chrome'da konuşma tanıma). Yanlış yapılan kelimeler bugünkü kart tekrarına eklenir.
- **📖 17 ders, 3 kurs** — *Nasıl öğrenilir?* (unutma eğrisi, test, aralık, karıştırma, üretme, uyku) · *Hafıza sarayı kursu* (9 ders) · *İleri teknikler* (anahtar kelime yöntemi, Major sistem, PAO, metin/tarih/formül). Her dersin sonunda mini test.
- **🏛️ Saray kurucu** — Saraylar, duraklar, listeler; yürüyüş ve test modu; listeler için aralıklı tekrar. **Animasyonlu yürüyüş:** kıvrılan yolda durak durak yürüyen karakter, duraklarda beliren nesneler, otomatik yürüyüş; test modunda duraklar "?" ile gelir (sade görünüme tek dokunuşla geçilir, "hareketi azalt" ayarına uyar).
- **🏰 Hazır saraylar** — Bedenim (10 durak), Kraliyet Sarayı, Korsan Adası, Uzay Üssü, İstanbul Turu (20'şer durak). Her oda çizimli ve birbirinden farklı; önce sarayı öğreten hatırlama oyunu, sonra listelerde oda içinde animasyonlu yürüyüş.
- **📝 Boş sayfa** — Bir konuyu (kendi notun, bir deste ya da saray listesi) bakmadan yaz; uygulama kaynakla karşılaştırır, eksik cümleleri boşluk doldurma kartına çevirir, kaçırılan kartları bugüne alır; konuyu 1-3-7-14-30 gün aralıklarla yeniden yazdırır (Karpicke & Blunt, 2011).
- **🎯 Antrenman** — Kelime, sayı (şekil sistemi veya kendi Major tablon), isim–yüz (çizimle üretilen yüzler), **Major sistem** (00–99 tablosu kurma, otomatik doğrulama ve öneriler, sayı↔kelime çevirme pratiği, tabloyu karta çevirme); yöntemsiz/sarayla karşılaştırma ve grafik.
- **📅 6 haftalık plan** — Dresler ve ark. (2017) çalışmasındaki eğitim süresine göre günlük görevler.
- **🔔 Hatırlatma** — Takvime günlük hatırlatma (.ics), bildirim ve uygulama simgesinde sayı.
- **🔬 Bilim** — Her önerinin arkasındaki araştırmalar, yanlış inanışlar, kaynak linkleri.

Hesap yok, sunucu yok: tüm veriler telefonun tarayıcısında (`localStorage`, fotoğraflar `IndexedDB`) tutulur. Sarayım sayfasından fotoğraflar dahil tam yedek alınabilir. Çevrimdışı çalışır ve ana ekrana eklenebilir (Android: menü → Ana ekrana ekle · iPhone: Paylaş → Ana Ekrana Ekle).

## Teknik

Saf HTML + CSS + JavaScript, derleme adımı yok.

```
index.html          kabuk + alt menü
css/style.css       mobil öncelikli tema
js/data.js          dersler, kelime/isim bankası, şekil sistemi, bilim kartları, kaynaklar
js/decks.js         hazır desteler
js/decks-en.js      İngilizce A2/B1/B2 ve kalıp cümle desteleri
js/srs.js           FSRS-5 aralıklı tekrar zamanlayıcısı
js/imgdb.js         kart fotoğrafları (IndexedDB), küçültme
js/cards.js         desteler, kart türleri (temel/boşluk/fotoğrafta gizleme), çalışma oturumu, istatistik
js/safe.js          günlük otomatik kopya (son 7), kalıcı depolama isteği
js/walkanim.js      yol üzerinde yürüyüş (3B desteklenmezse kullanılan SVG sahne)
js/rooms.js         hazır saraylar: durak adları ve olayları, öğrenme oyunu, SVG yedek çizimler
js/3d/motor.js      3B sahne: kamera uçuşu, kelime kartı, etiketler, performans ayarı
js/3d/odalar.js     17 oda ve 90 durağın 3B canlandırması, kendi sarayın için ev odaları
js/3d/kit.js        model yükleme, ışık, gökyüzü, su, parçacıklar
models/             3B modeller (kaynak ve lisanslar: models/CREDITS.md)
vendor/three.min.js three.js (MIT), yalnızca kullanılan parçalar
img/rooms/          oda önizlemeleri
js/blurt.js         boş sayfa (serbest hatırlama) ve karşılaştırma
js/coach.js         öğrenme koçu: günlük plan, kalıcı öğrenme ölçütü, haftalık rapor
js/english.js       İngilizce merkezi: seviye testi, dikte, cümlede boşluk, eşleştirme, telaffuz
js/app.js           yönlendirme, ana sayfa, dersler, saray, antrenman, Major, isim–yüz, hatırlatmalar
sw.js               çevrimdışı önbellek, bildirim tıklama, periyodik kontrol
manifest.webmanifest, icon.svg, icons/ (PNG uygulama ikonları)
```

## Yayınlama (GitHub Pages)

Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
Birkaç dakika sonra site `https://angolasakson31-bot.github.io/hafiza-sarayi/` adresinde açılır (adres büyük/küçük harfe duyarlıdır).

## Kaynaklar

- Dresler ve ark. (2017), *Neuron* — Mnemonic training reshapes brain networks to support superior memory
- Wagner ve ark. (2021), *Science Advances* — Durable memories and efficient neural coding through mnemonic training using the method of loci
- Maguire ve ark. (2003), *Nature Neuroscience* — Routes to remembering: the brains behind superior memory
- Twomey & Kroneisen (2021), *QJEP* — The effectiveness of the loci method as a mnemonic device: Meta-analysis
- Ondřej (2025), *British Journal of Psychology* — The method of loci in the context of psychological research
- Legge ve ark. (2012), *Acta Psychologica* — Building a memory palace in minutes
- McDaniel & Einstein (1986), *JEP:LMC* — Bizarre imagery as an effective memory aid
- Roediger & Karpicke (2006), *Psychological Science* — Test-enhanced learning
- Morris, Jones & Hampson (1978), *British Journal of Psychology* — An imagery mnemonic for the learning of people's names
- McCarty (1980), *JEP: Human Learning and Memory* — Visual imagery mnemonic for face–name associations
- Qureshi ve ark. (2014), *Advances in Physiology Education* — The method of loci in endocrinology teaching
- Dunlosky ve ark. (2013), *Psychological Science in the Public Interest* — Improving students' learning with effective learning techniques
- Rawson, Dunlosky & Sciartelli (2013), *Educational Psychology Review* — The power of successive relearning
- Karpicke & Blunt (2011), *Science* — Retrieval practice produces more learning than elaborative studying with concept mapping
- Höffler & Leutner (2007), *Learning and Instruction* — Instructional animation versus static pictures: A meta-analysis
- Karpicke & Roediger (2008), *Science* — The critical importance of retrieval for learning
- Kornell & Bjork (2008), *Psychological Science* — Learning concepts and categories: Is spacing the enemy of induction?
- Slamecka & Graf (1978), *JEP: HLM* — The generation effect
- Rasch & Born (2013), *Physiological Reviews* — About sleep's role in memory
- Atkinson & Raugh (1975), *JEP: HLM* — Keyword method for Russian vocabulary
- Murre & Dros (2015), *PLOS ONE* — Replication of Ebbinghaus' forgetting curve
- FSRS — open-spaced-repetition (Free Spaced Repetition Scheduler)
- Cepeda ve ark. (2008), *Psychological Science* — Spacing effects in learning
