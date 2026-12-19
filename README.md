# 🏛️ Hafıza Sarayı

Loci yöntemini (hafıza sarayı) **bilimsel temelleriyle**, adım adım ve **pratik yaparak** öğreten, mobil öncelikli bir web sitesi.

**Site:** https://angolasakson31-bot.github.io/Peoje1/

## Neler var?

- **⚡ 5 dakikada ilk saray** — Evinde 5 durak seç, 5 kelimeyi yerleştir, 30 sn ara ver, sırasıyla hatırla.
- **📖 9 ders** — Her dersin sonunda mini test: yöntem nedir, saray seçimi, güçlü görüntüler, yerleştirme, test + aralıklı tekrar, sayılar (şekil sistemi) ve soyut kavramlar, gerçek hayatta kullanım, isimler ve yüzler, konuşma / sunum / sınav.
- **🏛️ Saray kurucu** — Saraylar ve duraklar oluştur, sırala; listeleri duraklara yerleştir, görüntü notu ekle.
- **🚶 Yürüyüş ve test modu** — Kaydırarak durak durak yürü; test modunda önce hatırla, sonra gör (geri çağırma pratiği).
- **🔁 Aralıklı tekrar** — Listeler 8 saat → 1 → 3 → 7 → 14 → 30 → 60 gün aralıklarla otomatik tekrar zamanına gelir.
- **🎯 Antrenman** — Kelime ve sayı testleri; "yöntemsiz" ve "sarayla" modlarını karşılaştır, istatistik ve grafik.
- **🙂 İsim–yüz** — Çizimle üretilen yüzlere isim bağla, sonra karışık sırada hatırla.
- **🔔 Hatırlatma** — Takvime günlük hatırlatma ekleme (.ics, her telefonda çalışır); destekleyen tarayıcılarda bildirim ve uygulama simgesinde tekrar sayısı.
- **📅 6 haftalık plan** — Dresler ve ark. (2017) çalışmasındaki eğitim süresine göre günlük görevler.
- **🔬 Bilim** — Temel araştırmaların özeti, yanlış inanışlar ve orijinal kaynak linkleri.

Hesap yok, sunucu yok: tüm veriler telefonun tarayıcısında (`localStorage`) tutulur. Sarayım sayfasından yedek alınabilir. Çevrimdışı da çalışır (service worker) ve ana ekrana eklenebilir (Android: menü → Ana ekrana ekle · iPhone: Paylaş → Ana Ekrana Ekle).

## Teknik

Saf HTML + CSS + JavaScript, derleme adımı yok.

```
index.html          kabuk + alt menü
css/style.css       mobil öncelikli tema
js/data.js          dersler, kelime/isim bankası, şekil sistemi, bilim kartları, kaynaklar
js/app.js           yönlendirme, ekranlar, depolama, testler, isim–yüz, hatırlatmalar
sw.js               çevrimdışı önbellek, bildirim tıklama, periyodik kontrol
manifest.webmanifest, icon.svg, icons/ (PNG uygulama ikonları)
```

## Yayınlama (GitHub Pages)

Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
Birkaç dakika sonra site `https://angolasakson31-bot.github.io/Peoje1/` adresinde açılır (adres büyük/küçük harfe duyarlıdır).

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
- Cepeda ve ark. (2008), *Psychological Science* — Spacing effects in learning
