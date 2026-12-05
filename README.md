# BSM447 Dönem Ödevi – Teknoloji Haberleri

| | |
|---|---|
| **Öğrenci No** | B231210068 |
| **Konu** | K28 · Teknoloji Haberleri (Hacker News – Algolia) |
| **Varyant** | b · JavaScript |
| **Ek kural** | 9 · Paylaş |
| **Kalıcı veri yöntemi** | AsyncStorage |

API adresi: `https://hn.algolia.com/api/v1/search?tags=story&query=javascript`

## Ekranlar

- **Liste:** Haberler API'den çekilir, arama kutusuyla süzülür.
- **Detay:** Seçilen haberin ayrıntısı, "Kaydet / Kaydedilenlerden çıkar", "Haberi aç" ve "Paylaş" düğmeleri.
- **Kaydedilenler:** Kaydedilen haberler; uygulama kapatılıp açılınca yerinde durur.

## Klasör yapısı

```
App.js                    -> Navigasyon (alt sekmeler + stack)
src/screens/ListScreen.js -> Liste ekranı
src/screens/DetailScreen.js -> Detay ekranı
src/screens/SavedScreen.js  -> Kaydedilenler ekranı
src/storage/savedNews.js  -> AsyncStorage ile kaydetme / silme
src/utils/timeAgo.js      -> "x saat önce" hesaplayan yardımcı fonksiyon
```

## Ekran görüntüleri

_(Eklenecek)_

## APK

_(Eklenecek)_

## Ekran kaydı

_(Eklenecek)_
