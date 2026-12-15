# JS Haberleri – BSM447 Dönem Ödevi

Hacker News'teki JavaScript haberlerini listeleyen, arayan, kaydeden ve paylaşan React Native + Expo uygulaması.

| | |
|---|---|
| **Öğrenci No** | B231210068 |
| **Konu** | K28 · Teknoloji Haberleri (Hacker News – Algolia) |
| **Varyant** | b · JavaScript |
| **Ek kural** | 9 · Paylaş |
| **Kalıcı veri yöntemi** | AsyncStorage |

API adresi: `https://hn.algolia.com/api/v1/search?tags=story&query=javascript`

## Ekranlar

- **Liste:** Haberler uygulama açılınca API'den çekilir ve FlatList ile listelenir (başlık, puan, yorum sayısı, "x saat önce"). Üstteki arama kutusu listeyi büyük/küçük harfe duyarsız süzer. Puanı 500 ve üstü olan haberlerde "Popüler" rozeti görünür.
- **Detay:** Seçilen haber navigasyon parametresiyle (`route.params`) gelir. Yazar, tarih ve link gösterilir. Düğmeler: **Haberi aç** (link yoksa Hacker News sayfası), **Paylaş** (başlık + link) ve **Kaydet / Kaydedilenlerden çıkar**.
- **Kaydedilenler:** Kaydedilen haberler AsyncStorage'da saklanır; uygulama kapatılıp açılınca yerinde durur. Bir kayda dokununca aynı Detay ekranı açılır.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator), Detay ekranı Stack Navigator ile bunların üstünde açılır.

## Klasör yapısı

```
App.js                      -> Navigasyon (alt sekmeler + stack)
src/screens/ListScreen.js   -> Liste ekranı (fetch, arama, FlatList)
src/screens/DetailScreen.js -> Detay ekranı (Haberi aç, Paylaş, Kaydet)
src/screens/SavedScreen.js  -> Kaydedilenler ekranı
src/storage/savedNews.js    -> AsyncStorage ile okuma / ekleme / silme
src/utils/timeAgo.js        -> "x saat önce" hesaplayan fonksiyon
```

## Çalıştırma

```
npm install
npx expo start
```

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="screenshots/liste.jpeg" width="250"> | <img src="screenshots/detay.jpeg" width="250"> | <img src="screenshots/kaydedilenler.jpeg" width="250"> |

## APK

APK (EAS Build, preview profili): https://expo.dev/accounts/aalibyrm/projects/bsm447-odev-b231210068/builds/eff5dd0a-b91b-4906-9a30-52ce48d724a1

## Ekran kaydı

Üç ekranı gösteren ekran kaydı: https://drive.google.com/file/d/1vdwERqj_XDNMOWYdhCjRy3w31GAwjZ6u/view?usp=sharing
