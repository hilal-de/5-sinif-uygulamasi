# 5. Sınıf Dedektif Bürosu

Matematik, Fen Bilimleri, Sosyal Bilgiler ve İngilizce için telefonda çalışan, ücretsiz öğretim uygulaması.

- Sherlock Holmes temalı: her konu bir vaka, tekrar bekleyen sorular açık dosya, öğrenilen konular çözülmüş vakadır. Çizimler bu uygulama için özgün yapıldı (`js/cizim.js`).
- Laboratuvar: Fen Bilimleri kitaplarına dayanan, ekranda yapılan 15 deney (tahmin et, dene, yorumla, sonuç). Deneyler `js/laboratuvar-deneyler.js`, ekranlar `js/laboratuvar.js` içindedir.
- **Yapay zekâ servisi, API, abonelik veya ücret yok.** Öğretim sistemi uygulamanın içindeki kurallarla çalışır.
- Kayıtlar yalnızca kullanılan cihazda tutulur, hiçbir yere gönderilmez. Bir kez açıldıktan sonra internetsiz de çalışır.
- 65 konu: her birinde üç düzeyli anlatım, örnek, kavram kartları, evde yapılacak etkinlik ve sorular.

## Yayınlama (GitHub Pages)

1. Depoda **Settings → Pages** sayfasını açın.
2. **Source: Deploy from a branch**, **Branch: main**, klasör **/ (root)** seçip **Save**'e basın.
3. Birkaç dakika sonra adres: `https://hilal-de.github.io/5-sinif-uygulamasi/`

## Öğretim sistemi nasıl karar verir?

| Kural | Ne yapar? |
| --- | --- |
| Düzey | Son cevaplara göre kolay, orta veya ileri anlatım ve soru seçer. |
| Yanlış cevap | Seçilen yanlışa özel açıklama gösterir. 1. ve 2. yanlışta ipucu, 3. yanlışta çözüm verir. |
| Tekrar | Bilinemeyen soruları 1, 3, 7 ve 21 gün sonra yeniden sorar. |
| Öneri | Eksik konu için anlatım, kart ve etkinlik önerir. Konunun dayandığı ön konu zayıfsa önce onu önerir. |

Uygulama serbest yazılan soruları cevaplayamaz; hazırlanmış konu ve sorularla çalışır.

## Kaynaklar

Konu sırası, kavramlar ve sayfa numaraları MEB 5. sınıf ders kitaplarını izler (Matematik 1-2, Fen Bilimleri 1-2, Sosyal Bilgiler 1-2, İngilizce). Kitap metinleri, soruları ve görselleri bu depoda **yoktur**; anlatım, soru ve çizimler özgündür. Alegreya ve Alegreya Sans yazı tipleri SIL Açık Yazı Tipi Lisansı ile kullanılır (`yazi/LISANS.txt`). MEB'in resmî uygulaması değildir.

## Yeni konu veya kitap ekleme

`icerik/` klasöründeki dosyalardan birine yeni bir `konuEkle({...})` yazın:

```js
konuEkle({
  id: "f21", ders: "fen", kitap: 2, sayfa: "10-15", unite: "Ünite adı", ad: "Konu adı", on: ["f20"], // on: ön konular
  anlat: { kolay: ["...", "..."], orta: ["...", "..."], ileri: ["...", "..."] },                    // **kalın** yazılabilir
  ornek: [["Soru", "Çözüm"]],
  kavram: [["Kavram", "Açıklaması"]],                                                              // en az 4 tane
  etkinlik: { ad: "...", mal: "Gerekenler", adim: ["...", "...", "..."] },
  sorular: [S(1, "Soru", "Doğru cevap", [["Yanlış 1", "Neden yanlış"], ["Yanlış 2", "..."], ["Yanlış 3", "..."]], ["1. ipucu", "2. ipucu"], "Çözüm")]
});
```

`icerik/50-kitapla.js` içindeki `kitapla("f21", [["10", "..."], ...], [[sayfa, 1, "Soru", ...]])` satırları “Kitabınla birlikte” bölümünü ve kitabın soru türlerindeki özgün soruları ekler. Her konuda en az 3 sayfa rehberi bulunur.

Yeni kitap adı `icerik/00-temel.js` içindeki `DERSLER` listesine eklenir. Yeni dosya eklenirse `index.html` ve `sw.js` listelerine de yazılır. Her değişiklikte `sw.js` içindeki `SURUM` artırılır; yoksa telefonlar eski sürümü gösterir.

Denetim: `node test/test.js`
