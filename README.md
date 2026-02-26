# Mobile App Challenge - Gebelik Takip Uygulamasi

React Native + Expo ile, verilen tasarim referanslarina gore gelistirilmis cok ekranli bir mobil uygulama prototipi.

## Ozellikler

- Anasayfa ve moduler kart yapisi
- Formlar akisi:
  - Kan sekeri izlem (ekle/sil, dusuk deger uyarisi)
  - Fiziksel aktivite takibi (ekle/sil)
  - Beslenme degerlendirme (besin secimi, toplam kalori hesabi)
- Gunluk hedefler ekrani (egitim metinleri)
- Basit veri akisi (form -> liste, secim -> hesaplama)
- Loading / empty / error state cozumleri

## Kullanilan Teknolojiler

- React Native
- Expo
- TypeScript
- React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`)
- `@react-native-picker/picker`
- `@expo/vector-icons`

## Kurulum ve Calistirma

1. Bagimliliklari kur:

```bash
npm install
```

2. Chrome'da ac (emulator gerektirmez):

```bash
npm run chrome
```

3. Alternatifler:

```bash
npm run web
```

```bash
npm run start
```

4. Android cihaz/emulator varsa:

```bash
npm run android
```

Expo Go ile QR kod okutularak da test edilebilir.

## Proje Yapisi

```text
src/
  components/
  data/
  navigation/
  screens/
  utils/
```

## Challenge Notu

- Hedef kitle: gebelik surecinde seker/aktivite/beslenme takibi yapmak isteyen kullanicilar
- Problem: farkli takip formlarini tek bir sade mobil arayuzde toplamak
- Tasarim ilhami: paylasilan panodaki pembe zemin + beyaz kart + sade ikon dili
