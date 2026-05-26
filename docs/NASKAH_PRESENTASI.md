# Naskah Presentasi Cyber Guardian

## Slide 1 - Judul

Cyber Guardian: Game Edukasi Keamanan Digital Menggunakan Creational Pattern.

## Slide 2 - Latar Belakang

Materi Pertemuan 6 membahas Creational Pattern, yaitu pattern yang mengatur proses pembuatan objek agar kode lebih fleksibel, reusable, dan tidak terlalu bergantung pada class konkret.

## Slide 3 - Deskripsi Project

Cyber Guardian adalah game edukasi keamanan siber. Pemain menjadi penjaga kota digital. Saat karakter bertemu node misi, game menampilkan pertanyaan. Jawaban benar mengurangi HP musuh, sedangkan jawaban salah membuat musuh menyerang shield atau HP pemain.

## Slide 4 - Tujuan Project

Project ini dibuat untuk menerapkan Creational Pattern pada kasus nyata, mengurangi hardcoding pembuatan objek, memisahkan logika game dari konstruksi objek, dan membuat game edukasi yang mudah dikembangkan.

## Slide 5 - Pattern yang Digunakan

Cyber Guardian menggunakan lima Creational Pattern dari materi Pertemuan 6:

- Singleton
- Factory Method
- Abstract Factory
- Builder
- Prototype

## Slide 6 - Singleton Pattern

Singleton diterapkan pada `GameState`. Class ini memastikan hanya ada satu state utama yang menyimpan posisi pemain, HP, shield, skor, daftar misi, misi aktif, status menang atau kalah, dan security log.

## Slide 7 - Factory Method Pattern

Factory Method diterapkan pada `EnemyFactory`. Setiap jenis musuh dibuat oleh factory berbeda, seperti `PhishingFactory`, `MalwareFactory`, `RansomwareFactory`, dan `SpywareFactory`. Game cukup meminta musuh dari factory tanpa membuat objek musuh secara langsung.

## Slide 8 - Abstract Factory Pattern

Abstract Factory diterapkan pada `ThreatMissionFactory`. Setiap factory ancaman membuat satu keluarga komponen misi: enemy factory, profil pembelajaran, reward, damage jawaban benar, dan daftar pertanyaan.

## Slide 9 - Builder Pattern

Builder diterapkan pada `MissionBuilder`. Pattern ini menyusun misi secara bertahap, mulai dari id, tipe ancaman, judul, briefing, target belajar, posisi, musuh, pertanyaan, reward, sampai damage jawaban benar.

## Slide 10 - Prototype Pattern

Prototype diterapkan pada `QuestionPrototype`. Pertanyaan dibuat dari template dasar, lalu di-clone dan disesuaikan untuk topik phishing, malware, ransomware, dan spyware.

## Slide 11 - Alur Game

1. Pemain bergerak di peta.
2. Pemain menyentuh node ancaman.
3. Dialog misi menampilkan pertanyaan.
4. Jawaban benar mengurangi HP musuh.
5. Jawaban salah mengurangi shield atau HP pemain.
6. Misi selesai jika HP musuh mencapai 0.
7. Pemain menang setelah semua node ancaman aman.

## Slide 12 - Tiga Level Demo

Project memiliki tiga level agar demonstrasi bertahap:

- Level 1 - Awareness Gate: 2 misi untuk demo cepat.
- Level 2 - Campus Network: 3 misi untuk variasi ancaman menengah.
- Level 3 - Guardian Core: 4 misi untuk demo lengkap semua tipe musuh.

## Slide 13 - Contoh Pemanggilan Kode

Level bisa dipanggil dengan fungsi yang sama:

```js
state.startLevel(1, createCyberMissions(1), getLevelInfo(1));
state.startLevel(2, createCyberMissions(2), getLevelInfo(2));
state.startLevel(3, createCyberMissions(3), getLevelInfo(3));
```

Saat game berjalan, level juga bisa dipanggil dari browser console:

```js
CyberGuardianDemo.startLevel(2);
```

## Slide 14 - Contoh Penggunaan

Untuk menjalankan project, buka terminal pada folder `cyber-guardian`, jalankan `npm start`, lalu buka `http://localhost:3000`. Pemain dapat bergerak memakai tombol panah, WASD, atau tombol arah di layar.

## Slide 15 - Manfaat Pattern

Pattern membuat kode lebih rapi, objek musuh mudah ditambah, paket misi bisa dibuat per jenis ancaman, pertanyaan bisa dibuat dari template, dan state game tetap konsisten.

## Slide 16 - Kesimpulan

Cyber Guardian membuktikan bahwa Creational Pattern dapat digunakan pada project game edukasi. Dengan pattern, pembuatan objek menjadi lebih terstruktur dan project lebih mudah dikembangkan.
