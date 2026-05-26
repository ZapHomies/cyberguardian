# Isi PPT dan Contoh Penggunaan Project

Dokumen ini bisa dipakai sebagai bahan membuat slide presentasi project Cyber Guardian.

## Slide 1 - Judul

**Cyber Guardian: Game Edukasi Keamanan Digital Menggunakan Creational Pattern**

Isi singkat:

- Mata kuliah: Design Pattern
- Materi: Pertemuan 6 - Creational Pattern
- Tema project: Game edukasi keamanan siber

## Slide 2 - Latar Belakang

Cyber Guardian dibuat berdasarkan materi Creational Pattern. Dalam materi tersebut, pattern digunakan untuk mengatur proses pembuatan objek agar kode lebih fleksibel, reusable, dan tidak banyak hardcoding.

Masalah yang ingin diselesaikan:

- Object game bisa menjadi banyak dan berulang.
- Musuh dan misi memiliki variasi berbeda.
- Pertanyaan edukasi perlu mudah ditambah.
- State game harus konsisten.

## Slide 3 - Deskripsi Project

Cyber Guardian adalah game edukasi berbasis browser. Pemain bergerak sebagai penjaga kota digital. Setiap node misi berisi ancaman cyber seperti phishing, malware, ransomware, dan spyware.

Mekanisme utama:

- Pemain bergerak menuju node ancaman.
- Saat bertemu misi, dialog pertanyaan muncul.
- Jika jawaban benar, HP musuh berkurang.
- Jika jawaban salah, shield atau HP pemain berkurang.
- Pemain menang jika semua ancaman berhasil dinetralisir.

## Slide 4 - Tujuan Project

Tujuan project:

- Menerapkan Creational Pattern pada aplikasi nyata.
- Mengurangi coupling antar object.
- Memisahkan pembuatan object dari logika utama game.
- Membuat game edukasi yang dapat membantu pemain belajar keamanan digital.
- Menyediakan project yang bisa didemokan langsung.

## Slide 5 - Creational Pattern yang Digunakan

Pattern yang diterapkan:

| Pattern | Peran |
| --- | --- |
| Singleton | Mengatur satu state utama game |
| Factory Method | Membuat variasi musuh |
| Abstract Factory | Membuat keluarga komponen misi |
| Builder | Menyusun object misi kompleks |
| Prototype | Membuat variasi pertanyaan dari template |

## Slide 6 - Singleton Pattern

File:

```text
src/core/GameState.js
```

Penerapan:

- `GameState` dibuat sebagai Singleton.
- Hanya ada satu instance state game.
- State menyimpan posisi pemain, HP, shield, skor, daftar misi, misi aktif, status menang/kalah, dan log.

Manfaat:

- Data game tetap konsisten.
- UI dan renderer membaca sumber data yang sama.
- Tidak terjadi state ganda.

## Slide 7 - Factory Method Pattern

File:

```text
src/factory/EnemyFactory.js
```

Penerapan:

- `EnemyFactory` menjadi class dasar.
- Subclass seperti `PhishingFactory`, `MalwareFactory`, `RansomwareFactory`, dan `SpywareFactory` menentukan musuh yang dibuat.
- Game tidak membuat object `Enemy` secara langsung.

Manfaat:

- Musuh baru mudah ditambahkan.
- Detail pembuatan musuh dipisahkan dari alur game.
- Kode lebih fleksibel.

## Slide 8 - Abstract Factory Pattern

File:

```text
src/abstractFactory/ThreatMissionFactory.js
```

Penerapan:

- Setiap jenis ancaman memiliki factory misi sendiri.
- Factory membuat satu keluarga object: enemy factory, profil misi, reward, damage, dan daftar pertanyaan.

Contoh:

- `PhishingMissionFactory` membuat paket misi phishing.
- `RansomwareMissionFactory` membuat paket misi ransomware.

Manfaat:

- Komponen misi tetap konsisten sesuai jenis ancaman.
- Penambahan jenis ancaman baru lebih terstruktur.

## Slide 9 - Builder Pattern

File:

```text
src/builder/MissionBuilder.js
```

Penerapan:

- `MissionBuilder` menyusun misi secara bertahap.
- Data yang disusun meliputi id, judul, tipe ancaman, briefing, target belajar, posisi, musuh, pertanyaan, reward, dan damage.

Manfaat:

- Object misi lebih mudah dibuat.
- Kode pembentukan misi lebih mudah dibaca.
- Field wajib bisa dicek sebelum object dibuat.

## Slide 10 - Prototype Pattern

File:

```text
src/prototype/QuestionPrototype.js
```

Penerapan:

- Pertanyaan dibuat dari template dasar.
- Template di-clone lalu disesuaikan untuk topik phishing, malware, ransomware, dan spyware.

Manfaat:

- Menghindari penulisan struktur pertanyaan berulang.
- Pertanyaan baru bisa dibuat lebih cepat.
- Format pertanyaan tetap konsisten.

## Slide 11 - Alur Aplikasi

Alur game:

1. Game memuat misi dari `createCyberMissions(levelId)`.
2. Abstract Factory memilih paket misi sesuai tipe ancaman.
3. Factory Method membuat musuh.
4. Prototype membuat pertanyaan dari template.
5. Builder menyusun object misi lengkap.
6. Singleton menyimpan semua state game.
7. Pemain bergerak dan menjawab pertanyaan.

## Slide 12 - Tiga Level Demo

Project memiliki tiga level agar demonstrasi bisa dilakukan bertahap.

| Level | Nama | Jumlah Misi | Fokus Demo |
| --- | --- | ---: | --- |
| 1 | Awareness Gate | 2 | Demo cepat phishing dan malware. |
| 2 | Campus Network | 3 | Variasi ancaman menengah. |
| 3 | Guardian Core | 4 | Demo lengkap semua tipe ancaman. |

Contoh pemanggilan dari kode:

```js
state.startLevel(1, createCyberMissions(1), getLevelInfo(1));
state.startLevel(2, createCyberMissions(2), getLevelInfo(2));
state.startLevel(3, createCyberMissions(3), getLevelInfo(3));
```

Contoh pemanggilan dari browser console:

```js
CyberGuardianDemo.startLevel(2);
CyberGuardianDemo.startLevel(3);
```

## Slide 13 - Tampilan dan Fitur

Fitur yang tersedia:

- Peta 2D berbasis canvas.
- HUD berisi HP, shield, skor, objective, dan security log.
- Panel level berisi tombol Level 1, Level 2, Level 3, dan contoh pemanggilan kode.
- Modal misi berisi briefing, target belajar, HP musuh, dan pertanyaan.
- Pilihan jawaban interaktif.
- Kondisi menang dan kalah.
- Kontrol keyboard dan tombol layar.

## Slide 14 - Contoh Penggunaan

Cara menjalankan:

```bash
cd cyber-guardian
npm start
```

Buka browser:

```text
http://localhost:3000
```

Cara bermain:

1. Gunakan tombol panah atau WASD untuk bergerak.
2. Pilih level yang ingin didemokan.
3. Arahkan pemain ke node misi.
4. Baca briefing dan pertanyaan.
5. Pilih jawaban yang benar.
6. Jika benar, HP musuh berkurang.
7. Jika salah, shield atau HP pemain berkurang.
8. Selesaikan semua misi dalam level tersebut untuk menang.

## Slide 15 - Contoh Skenario Demo

Skenario demo:

1. Jalankan project dan buka halaman game.
2. Tunjukkan HUD: HP, shield, skor, objective, dan log.
3. Klik Level 1 untuk demo cepat.
4. Gerakkan pemain ke node `L1-01`.
5. Jelaskan bahwa node tersebut adalah misi phishing.
6. Pilih jawaban benar pada pertanyaan.
7. Tunjukkan HP musuh berkurang.
8. Jelaskan bahwa mekanik tersebut berasal dari logika `Mission.submitAnswer()`.
9. Tunjukkan contoh call `CyberGuardianDemo.startLevel(3)` untuk pindah ke level akhir.
10. Tunjukkan bahwa misi dan musuh dibuat melalui Creational Pattern.

## Slide 16 - Struktur Folder

```text
cyber-guardian/
  index.html
  server.js
  src/
    abstractFactory/
      ThreatMissionFactory.js
    builder/
      MissionBuilder.js
    core/
      GameState.js
    data/
      missions.js
    factory/
      EnemyFactory.js
    models/
      Enemy.js
      Mission.js
    prototype/
      QuestionPrototype.js
    ui/
      DomController.js
      Renderer.js
```

## Slide 17 - Kesimpulan

Cyber Guardian membuktikan bahwa Creational Pattern dapat diterapkan pada game edukasi. Pattern membantu memisahkan proses pembuatan object dari logika utama, sehingga project lebih rapi, mudah dikembangkan, dan sesuai dengan materi Pertemuan 6.
