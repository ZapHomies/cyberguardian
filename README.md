# Cyber Guardian

Cyber Guardian adalah game edukasi keamanan digital berbasis browser untuk tugas Design Pattern Pertemuan 6. Pemain berperan sebagai penjaga kota digital. Saat karakter bertemu node misi, game menampilkan pertanyaan keamanan siber. Jika jawaban benar, HP musuh berkurang. Jika salah, shield atau HP pemain berkurang.

## Analisis File Dosen

File `PPT_Pertemuan6_CreationalPattern.pptx` menjelaskan Creational Pattern: Singleton, Factory Method, Abstract Factory, Builder, dan Prototype. Fokusnya adalah pembuatan objek yang lebih fleksibel, reusable, dan mengurangi coupling.

File `PROJECT PERTEMUAN 6.pptx` memberi contoh project "Sistem Pemesanan Laptop Custom Menggunakan Creational Pattern" dengan tiga pattern utama:

- Singleton Pattern
- Factory Method Pattern
- Builder Pattern

Project ini mengikuti pola contoh tersebut, tetapi temanya diganti menjadi game edukasi "Cyber Guardian". Agar lebih lengkap dengan materi utama, project juga menambahkan Abstract Factory dan Prototype.

## Design Pattern yang Digunakan

| Pattern | File | Penerapan |
| --- | --- | --- |
| Singleton | `src/core/GameState.js` | Memastikan hanya ada satu state utama game untuk player, misi, skor, dan log. |
| Factory Method | `src/factory/EnemyFactory.js` | Membuat berbagai tipe musuh seperti Phishing, Malware, Ransomware, dan Spyware tanpa membuat objek langsung di game. |
| Abstract Factory | `src/abstractFactory/ThreatMissionFactory.js` | Membuat satu keluarga objek untuk tiap ancaman: enemy factory, profil misi, reward, damage, dan bank pertanyaan. |
| Builder | `src/builder/MissionBuilder.js` | Menyusun objek misi secara bertahap: id, judul, posisi, musuh, pertanyaan, reward, dan damage. |
| Prototype | `src/prototype/QuestionPrototype.js` | Membuat variasi pertanyaan dengan cara clone dari template pertanyaan dasar. |

## Alur Game

1. Pilih level 1, 2, atau 3 dari panel Level.
2. Pemain bergerak di peta menggunakan tombol arah, WASD, atau tombol arah di layar.
3. Ketika pemain mencapai node misi, dialog pertanyaan muncul.
4. Jawaban benar mengurangi HP musuh.
5. Jawaban salah membuat musuh menyerang shield atau HP pemain.
6. Misi selesai saat HP musuh mencapai 0.
7. Level selesai jika semua node ancaman pada level tersebut diamankan.

## Level Demo

| Level | Nama | Jumlah Misi | Fokus Demo |
| --- | --- | ---: | --- |
| 1 | Awareness Gate | 2 | Demo cepat pemanggilan misi phishing dan malware. |
| 2 | Campus Network | 3 | Variasi musuh lebih kuat dan objective berbeda. |
| 3 | Guardian Core | 4 | Demonstrasi lengkap semua tipe ancaman. |

Contoh pemanggilan level dari kode:

```js
state.startLevel(1, createCyberMissions(1), getLevelInfo(1));
state.startLevel(2, createCyberMissions(2), getLevelInfo(2));
state.startLevel(3, createCyberMissions(3), getLevelInfo(3));
```

Untuk demo dari browser console:

```js
CyberGuardianDemo.startLevel(2);
CyberGuardianDemo.startLevel(3);
```

## Cara Menjalankan

Pastikan Node.js tersedia, lalu jalankan:

```bash
cd cyber-guardian
npm start
```

Buka browser ke:

```text
http://localhost:3000
```

## Struktur Folder

```text
cyber-guardian/
  index.html
  server.js
  src/
    app.js
    styles.css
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
  docs/
    LAPORAN_PROJECT.md
    NASKAH_PRESENTASI.md
```
