# Contoh Pemanggilan 3 Level

Dokumen ini dibuat agar demonstrasi project lebih mudah. Intinya, level tidak dibuat manual di banyak tempat. Level dipanggil melalui fungsi yang sama, lalu data misi dibuat sesuai level yang diminta.

## 1. Pemanggilan dari Kode Utama

File utama:

```text
src/app.js
```

Contoh pemanggilan:

```js
state.startLevel(1, createCyberMissions(1), getLevelInfo(1));
state.startLevel(2, createCyberMissions(2), getLevelInfo(2));
state.startLevel(3, createCyberMissions(3), getLevelInfo(3));
```

Penjelasan:

- `getLevelInfo(levelId)` mengambil informasi level, seperti nama, deskripsi, objective, posisi awal pemain, dan contoh call.
- `createCyberMissions(levelId)` membuat daftar misi sesuai level.
- `state.startLevel(...)` memasukkan level dan misi ke Singleton `GameState`.

## 2. Pemanggilan dari Browser Console

Saat game sudah berjalan di browser, level bisa dipanggil langsung:

```js
CyberGuardianDemo.startLevel(1);
CyberGuardianDemo.startLevel(2);
CyberGuardianDemo.startLevel(3);
```

Ini berguna saat presentasi karena kamu bisa langsung menunjukkan bahwa level dibuat lewat satu fungsi sederhana.

## 3. Daftar Level

| Level | Nama | Jumlah Misi | Isi |
| --- | --- | ---: | --- |
| 1 | Awareness Gate | 2 | Phishing dan malware dasar. |
| 2 | Campus Network | 3 | Phishing, spyware, dan ransomware tingkat menengah. |
| 3 | Guardian Core | 4 | Semua tipe ancaman untuk demo lengkap. |

## 4. Hubungan dengan Design Pattern

Saat memanggil `createCyberMissions(3)`, prosesnya adalah:

1. Data level 3 dibaca dari katalog level.
2. `ThreatMissionFactory` membuat paket komponen misi sesuai tipe ancaman.
3. `EnemyFactory` membuat object musuh.
4. `QuestionPrototype` membuat pertanyaan dari template.
5. `MissionBuilder` menyusun object misi lengkap.
6. `GameState` menyimpan level dan state game sebagai Singleton.

Dengan alur ini, menambah level baru cukup menambahkan data level dan mission seed, bukan mengubah seluruh logika game.
