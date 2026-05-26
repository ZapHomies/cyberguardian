# Analisis PPT Dosen

## 1. Ringkasan PPT_Pertemuan6_CreationalPattern.pptx

Materi utama PPT adalah Creational Pattern. Inti materinya:

- Creational Pattern berfokus pada mekanisme pembuatan objek.
- Tujuannya mengurangi coupling, meningkatkan fleksibilitas, dan membuat object lebih reusable.
- Masalah tanpa pattern adalah object dibuat manual, kode berulang, dan sulit dikembangkan.
- Jenis pattern yang dibahas: Singleton, Factory Method, Abstract Factory, Builder, dan Prototype.
- Best practice yang ditekankan: gunakan abstraction, hindari hardcoding, dan gunakan interface.

## 2. Ringkasan PROJECT PERTEMUAN 6.pptx

Contoh project dari dosen berjudul "Sistem Pemesanan Laptop Custom Menggunakan Creational Pattern".

Pattern yang dipakai pada contoh:

- Singleton Pattern
- Factory Method Pattern
- Builder Pattern

Kemampuan sistem pada contoh:

- Mengelola koneksi database.
- Membuat berbagai jenis laptop.
- Menyusun spesifikasi laptop secara fleksibel.

## 3. Adaptasi ke Project Cyber Guardian

Project contoh laptop diadaptasi menjadi game edukasi keamanan siber:

| Arahan dari contoh | Adaptasi Cyber Guardian |
| --- | --- |
| Sistem pemesanan laptop | Game edukasi keamanan digital |
| Membuat berbagai jenis laptop | Membuat berbagai jenis musuh cyber |
| Menyusun spesifikasi laptop | Menyusun misi berisi posisi, musuh, reward, dan pertanyaan |
| Mengelola koneksi/state terpusat | Mengelola state game terpusat |
| Demonstrasi project sederhana | Tiga level demo yang dipanggil lewat fungsi yang sama |

## 4. Mapping Pattern ke Kode

| Pattern | File | Fungsi dalam Project |
| --- | --- | --- |
| Singleton | `src/core/GameState.js` | Menyimpan satu state utama game. |
| Factory Method | `src/factory/EnemyFactory.js` | Membuat musuh cyber berdasarkan jenisnya. |
| Abstract Factory | `src/abstractFactory/ThreatMissionFactory.js` | Membuat keluarga komponen misi untuk tiap ancaman. |
| Builder | `src/builder/MissionBuilder.js` | Menyusun objek misi secara bertahap. |
| Prototype | `src/prototype/QuestionPrototype.js` | Membuat variasi pertanyaan dari template. |

## 5. Alasan Project Sesuai Instruksi

Cyber Guardian sesuai dengan arahan PPT karena:

- Menerapkan Creational Pattern pada kasus nyata.
- Mengurangi pembuatan object langsung di logika utama game.
- Menggunakan factory dan builder agar object mudah dikembangkan.
- Menunjukkan hubungan pattern dengan loose coupling dan fleksibilitas.
- Memiliki output yang bisa didemokan langsung sebagai aplikasi browser.
- Memiliki tiga level yang mudah dipanggil melalui `CyberGuardianDemo.startLevel(levelId)`.
