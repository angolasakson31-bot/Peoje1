# 🏛️ Hafıza Sarayı

Loci yöntemini (hafıza sarayı) **bilimsel temelleriyle**, adım adım ve **pratik yaparak** öğreten, mobil öncelikli bir web sitesi.

## Neler var?

- **⚡ 5 dakikada ilk saray** — Evinde 5 durak seç, 5 kelimeyi yerleştir, 30 sn ara ver, sırasıyla hatırla.
- **📖 7 ders** — Her dersin sonunda mini test: yöntem nedir, saray seçimi, güçlü görüntüler, yerleştirme, test + aralıklı tekrar, sayılar (şekil sistemi) ve soyut kavramlar, gerçek hayatta kullanım.
- **🏛️ Saray kurucu** — Saraylar ve duraklar oluştur, sırala; listeleri duraklara yerleştir, görüntü notu ekle.
- **🚶 Yürüyüş ve test modu** — Kaydırarak durak durak yürü; test modunda önce hatırla, sonra gör (geri çağırma pratiği).
- **🔁 Aralıklı tekrar** — Listeler 8 saat → 1 → 3 → 7 → 14 → 30 → 60 gün aralıklarla otomatik tekrar zamanına gelir.
- **🎯 Antrenman** — Kelime ve sayı testleri; "yöntemsiz" ve "sarayla" modlarını karşılaştır, istatistik ve grafik.
- **📅 6 haftalık plan** — Dresler ve ark. (2017) çalışmasındaki eğitim süresine göre günlük görevler.
- **🔬 Bilim** — Temel araştırmaların özeti, yanlış inanışlar ve orijinal kaynak linkleri.

Hesap yok, sunucu yok: tüm veriler telefonun tarayıcısında (`localStorage`) tutulur. Sarayım sayfasından yedek alınabilir. Çevrimdışı da çalışır (service worker) ve ana ekrana eklenebilir.

## Teknik

Saf HTML + CSS + JavaScript, derleme adımı yok.

```
index.html          kabuk + alt menü
css/style.css       mobil öncelikli tema
js/data.js          dersler, kelime bankası, şekil sistemi, bilim kartları, kaynaklar
js/app.js           yönlendirme, ekranlar, depolama, testler
sw.js               çevrimdışı önbellek
manifest.webmanifest, icon.svg
```

## Yayınlama (GitHub Pages)

Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
Birkaç dakika sonra site `https://angolasakson31-bot.github.io/peoje1/` adresinde açılır.

## Kaynaklar

- Dresler ve ark. (2017), *Neuron* — Mnemonic training reshapes brain networks to support superior memory
- Wagner ve ark. (2021), *Science Advances* — Durable memories and efficient neural coding through mnemonic training using the method of loci
- Maguire ve ark. (2003), *Nature Neuroscience* — Routes to remembering: the brains behind superior memory
- Twomey & Kroneisen (2021), *QJEP* — The effectiveness of the loci method as a mnemonic device: Meta-analysis
- Ondřej (2025), *British Journal of Psychology* — The method of loci in the context of psychological research
- Legge ve ark. (2012), *Acta Psychologica* — Building a memory palace in minutes
- McDaniel & Einstein (1986), *JEP:LMC* — Bizarre imagery as an effective memory aid
- Roediger & Karpicke (2006), *Psychological Science* — Test-enhanced learning
- Cepeda ve ark. (2008), *Psychological Science* — Spacing effects in learning
