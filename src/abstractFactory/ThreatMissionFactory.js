import { getEnemyFactory } from "../factory/EnemyFactory.js";
import { questionPrototypes } from "../prototype/QuestionPrototype.js";

class ThreatMissionFactory {
  createEnemyFactory() {
    throw new Error("Abstract Factory harus menyediakan enemy factory.");
  }

  createMissionProfile() {
    throw new Error("Abstract Factory harus menyediakan profil misi.");
  }

  createRewardProfile() {
    return {
      reward: 45,
      correctDamage: 30
    };
  }

  createQuestions() {
    throw new Error("Abstract Factory harus menyediakan bank pertanyaan.");
  }
}

class PhishingMissionFactory extends ThreatMissionFactory {
  createEnemyFactory() {
    return getEnemyFactory("phishing");
  }

  createMissionProfile() {
    return {
      learningGoal: "Mengenali email palsu, link login tiruan, dan permintaan kredensial.",
      difficulty: "Dasar"
    };
  }

  createRewardProfile() {
    return {
      reward: 45,
      correctDamage: 30
    };
  }

  createQuestions() {
    return [
      questionPrototypes.threatIndicator.clone({
        text: "Tanda paling mencurigakan dari email phishing adalah...",
        options: [
          "Bahasanya sopan dan rapi",
          "Meminta password lewat tautan tidak resmi",
          "Memiliki salam pembuka",
          "Dikirim pada jam kerja"
        ],
        answerIndex: 1,
        explanation: "Phishing sering memancing korban lewat tautan palsu untuk mencuri kredensial.",
        category: "Phishing"
      }),
      questionPrototypes.safeVerification.clone({
        text: "Sebelum mengisi form login dari email, langkah terbaik adalah...",
        options: [
          "Membuka link dan langsung login",
          "Membalas email untuk bertanya password",
          "Memeriksa domain situs dan sumber email",
          "Meneruskan email ke semua teman"
        ],
        answerIndex: 2,
        explanation: "Domain dan sumber email perlu diperiksa sebelum memasukkan data penting.",
        category: "Phishing"
      })
    ];
  }
}

class MalwareMissionFactory extends ThreatMissionFactory {
  createEnemyFactory() {
    return getEnemyFactory("malware");
  }

  createMissionProfile() {
    return {
      learningGoal: "Memahami risiko file asing dan kebiasaan aman sebelum membuka lampiran.",
      difficulty: "Dasar"
    };
  }

  createRewardProfile() {
    return {
      reward: 55,
      correctDamage: 35
    };
  }

  createQuestions() {
    return [
      questionPrototypes.safeVerification.clone({
        text: "Cara aman menghadapi file lampiran dari pengirim tidak dikenal adalah...",
        options: [
          "Langsung dibuka",
          "Dijalankan sebagai administrator",
          "Dipindai antivirus dan diverifikasi dulu",
          "Diubah nama filenya"
        ],
        answerIndex: 2,
        explanation: "File asing perlu diverifikasi dan dipindai sebelum dibuka.",
        category: "Malware"
      }),
      questionPrototypes.threatIndicator.clone({
        text: "Malware dapat menyebar melalui...",
        options: [
          "Lampiran email berbahaya",
          "Wallpaper bawaan sistem",
          "Kabel charger resmi",
          "Tombol refresh browser"
        ],
        answerIndex: 0,
        explanation: "Lampiran email berbahaya adalah salah satu jalur umum penyebaran malware.",
        category: "Malware"
      })
    ];
  }
}

class RansomwareMissionFactory extends ThreatMissionFactory {
  createEnemyFactory() {
    return getEnemyFactory("ransomware");
  }

  createMissionProfile() {
    return {
      learningGoal: "Menentukan pencegahan dan respons awal saat data terenkripsi ransomware.",
      difficulty: "Menengah"
    };
  }

  createRewardProfile() {
    return {
      reward: 70,
      correctDamage: 35
    };
  }

  createQuestions() {
    return [
      questionPrototypes.safeVerification.clone({
        text: "Pencegahan terbaik agar data tetap aman dari ransomware adalah...",
        options: [
          "Backup rutin ke media aman",
          "Mematikan layar laptop",
          "Menghapus browser",
          "Menggunakan password pendek"
        ],
        answerIndex: 0,
        explanation: "Backup rutin membantu pemulihan data saat terjadi serangan ransomware.",
        category: "Ransomware",
        difficulty: "Menengah"
      }),
      questionPrototypes.incidentResponse.clone({
        text: "Jika perangkat terindikasi ransomware, tindakan awal yang tepat adalah...",
        options: [
          "Menyebarkan file ke teman",
          "Memutus koneksi jaringan",
          "Membayar tebusan secepatnya",
          "Mengabaikan peringatan"
        ],
        answerIndex: 1,
        explanation: "Memutus jaringan dapat membatasi penyebaran serangan.",
        category: "Ransomware",
        difficulty: "Menengah"
      }),
      questionPrototypes.threatIndicator.clone({
        text: "Ransomware biasanya berbahaya karena...",
        options: [
          "Mengubah tema desktop",
          "Mengenkripsi data dan meminta tebusan",
          "Menambah kapasitas storage",
          "Mempercepat koneksi internet"
        ],
        answerIndex: 1,
        explanation: "Ransomware mengunci data korban dan sering meminta tebusan.",
        category: "Ransomware",
        difficulty: "Menengah"
      })
    ];
  }
}

class SpywareMissionFactory extends ThreatMissionFactory {
  createEnemyFactory() {
    return getEnemyFactory("spyware");
  }

  createMissionProfile() {
    return {
      learningGoal: "Mengenali aplikasi pengintai dan kebiasaan aman menjaga privasi.",
      difficulty: "Dasar"
    };
  }

  createRewardProfile() {
    return {
      reward: 60,
      correctDamage: 35
    };
  }

  createQuestions() {
    return [
      questionPrototypes.threatIndicator.clone({
        text: "Spyware paling sering bertujuan untuk...",
        options: [
          "Mencatat atau mencuri aktivitas pengguna",
          "Memperindah tampilan desktop",
          "Mengatur volume speaker",
          "Mengubah warna folder"
        ],
        answerIndex: 0,
        explanation: "Spyware mengintai aktivitas dan dapat mencuri data sensitif.",
        category: "Spyware"
      }),
      questionPrototypes.safeVerification.clone({
        text: "Kebiasaan yang membantu mencegah spyware adalah...",
        options: [
          "Menginstal aplikasi dari sumber resmi",
          "Mengklik semua iklan gratis",
          "Mematikan update keamanan",
          "Membagikan OTP"
        ],
        answerIndex: 0,
        explanation: "Sumber resmi dan update keamanan menurunkan risiko aplikasi berbahaya.",
        category: "Spyware"
      })
    ];
  }
}

const missionFactories = {
  phishing: new PhishingMissionFactory(),
  malware: new MalwareMissionFactory(),
  ransomware: new RansomwareMissionFactory(),
  spyware: new SpywareMissionFactory()
};

export function getThreatMissionFactory(type) {
  return missionFactories[type] || missionFactories.phishing;
}

export {
  ThreatMissionFactory,
  PhishingMissionFactory,
  MalwareMissionFactory,
  RansomwareMissionFactory,
  SpywareMissionFactory
};
