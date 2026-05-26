# Laporan Project Pertemuan 6

## A. Judul Project

"Cyber Guardian: Game Edukasi Keamanan Digital Menggunakan Creational Pattern"

## B. Deskripsi Project

Project ini membangun game edukasi sederhana bertema keamanan siber. Pemain menjadi Cyber Guardian yang menjaga kota digital dari serangan phishing, malware, ransomware, dan spyware.

Saat pemain bertemu node misi, game menampilkan pertanyaan. Jika jawaban benar, HP musuh berkurang. Jika jawaban salah, musuh menyerang shield atau HP pemain. Game selesai ketika semua musuh berhasil dikalahkan atau HP pemain habis.

Project sekarang memiliki tiga level agar mudah didemonstrasikan:

| Level | Nama | Jumlah Misi | Fokus |
| --- | --- | ---: | --- |
| 1 | Awareness Gate | 2 | Demo cepat phishing dan malware. |
| 2 | Campus Network | 3 | Variasi ancaman menengah. |
| 3 | Guardian Core | 4 | Demo lengkap semua tipe ancaman. |

Project ini menerapkan tiga Creational Design Pattern seperti contoh dari dosen:

- Singleton Pattern
- Factory Method Pattern
- Builder Pattern

Project juga dilengkapi dua pattern tambahan dari materi Pertemuan 6:

- Abstract Factory Pattern
- Prototype Pattern

## C. Tujuan Project

- Menerapkan konsep Creational Pattern pada kasus nyata.
- Menunjukkan pemisahan pembuatan objek dari logika utama game.
- Membuat game edukasi yang membantu pemain memahami dasar keamanan digital.
- Mengurangi coupling antara game, misi, dan pembuatan musuh.

## D. Penerapan Design Pattern

### 1. Singleton Pattern

Singleton digunakan pada `GameState`.

Tujuannya adalah memastikan hanya ada satu objek state game yang menyimpan:

- posisi pemain
- HP dan shield pemain
- daftar misi
- misi aktif
- skor
- log permainan

File:

```text
src/core/GameState.js
```

Alasan penggunaan:

- semua bagian game membutuhkan sumber data yang sama
- status game tidak boleh terpecah menjadi banyak instance
- memudahkan kontrol progres misi

### 2. Factory Method Pattern

Factory Method digunakan pada pembuatan musuh.

File:

```text
src/factory/EnemyFactory.js
```

Class utama:

- `EnemyFactory`
- `PhishingFactory`
- `MalwareFactory`
- `RansomwareFactory`
- `SpywareFactory`

Setiap factory memiliki method `createEnemy()` untuk membuat musuh sesuai jenisnya. Dengan cara ini, game tidak perlu mengetahui detail pembuatan setiap musuh.

### 3. Abstract Factory Pattern

Abstract Factory digunakan untuk membuat satu keluarga komponen misi.

File:

```text
src/abstractFactory/ThreatMissionFactory.js
```

Class utama:

- `ThreatMissionFactory`
- `PhishingMissionFactory`
- `MalwareMissionFactory`
- `RansomwareMissionFactory`
- `SpywareMissionFactory`

Setiap factory membuat komponen yang saling berhubungan untuk satu jenis ancaman, yaitu enemy factory, profil misi, reward, damage, dan daftar pertanyaan. Dengan pattern ini, penambahan ancaman baru dapat dilakukan tanpa mengubah logika utama pembentukan misi.

### 4. Builder Pattern

Builder digunakan pada pembuatan misi.

File:

```text
src/builder/MissionBuilder.js
```

Misi memiliki banyak atribut, seperti:

- id
- judul
- briefing
- posisi
- musuh
- daftar pertanyaan
- reward
- damage jawaban benar

Builder membuat proses penyusunan misi lebih rapi dan fleksibel.

### 5. Prototype Pattern

Prototype digunakan pada template pertanyaan.

File:

```text
src/prototype/QuestionPrototype.js
```

Pertanyaan keamanan siber memiliki struktur yang mirip, yaitu teks soal, pilihan jawaban, indeks jawaban benar, penjelasan, tingkat kesulitan, dan kategori. Prototype memungkinkan project membuat pertanyaan baru dengan cara clone dari template, lalu mengganti bagian tertentu sesuai topik.

## E. Fitur Game

- Peta 2D berbasis canvas.
- HUD untuk HP, shield, skor, objective, dan security log.
- Sembilan misi edukasi keamanan siber yang tersebar dalam tiga level.
- Tiga level yang bisa dipilih dari UI.
- Contoh pemanggilan level langsung dari kode dan browser console.
- Sistem pertanyaan pilihan ganda.
- Musuh memiliki HP dan tipe berbeda.
- Jawaban benar mengurangi HP musuh.
- Jawaban salah mengurangi shield atau HP pemain.
- Kondisi menang dan kalah.

## F. Kesimpulan

Cyber Guardian menunjukkan bahwa Creational Pattern dapat diterapkan pada game edukasi. Singleton mengatur state utama game, Factory Method membuat variasi musuh, Abstract Factory membuat keluarga komponen misi, Builder menyusun misi kompleks secara bertahap, dan Prototype membuat variasi pertanyaan dari template. Dengan pattern tersebut, kode menjadi lebih rapi, mudah dikembangkan, dan sesuai dengan materi Pertemuan 6.

Contoh pemanggilan level:

```js
state.startLevel(1, createCyberMissions(1), getLevelInfo(1));
state.startLevel(2, createCyberMissions(2), getLevelInfo(2));
state.startLevel(3, createCyberMissions(3), getLevelInfo(3));
```
