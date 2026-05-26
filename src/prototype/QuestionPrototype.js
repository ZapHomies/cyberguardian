export default class QuestionPrototype {
  constructor({ text, options, answerIndex, explanation, difficulty = "Dasar", category = "Cyber Safety" }) {
    this.text = text;
    this.options = [...options];
    this.answerIndex = answerIndex;
    this.explanation = explanation;
    this.difficulty = difficulty;
    this.category = category;
  }

  clone(overrides = {}) {
    return {
      text: this.text,
      options: [...this.options],
      answerIndex: this.answerIndex,
      explanation: this.explanation,
      difficulty: this.difficulty,
      category: this.category,
      ...overrides,
      options: overrides.options ? [...overrides.options] : [...this.options]
    };
  }
}

export const questionPrototypes = {
  threatIndicator: new QuestionPrototype({
    text: "Indikator ancaman digital yang perlu dicurigai adalah...",
    options: [
      "Permintaan data sensitif dari sumber tidak jelas",
      "Pesan dari kontak resmi yang sudah diverifikasi",
      "Aplikasi dari toko resmi",
      "Notifikasi update sistem resmi"
    ],
    answerIndex: 0,
    explanation: "Ancaman digital sering dimulai dari permintaan data sensitif yang sumbernya tidak jelas.",
    category: "Identifikasi Ancaman"
  }),

  safeVerification: new QuestionPrototype({
    text: "Langkah verifikasi paling aman sebelum mengambil tindakan adalah...",
    options: [
      "Langsung mengikuti instruksi pesan",
      "Memeriksa sumber, domain, dan keaslian pesan",
      "Membagikan pesan ke grup kelas",
      "Mengabaikan semua peringatan keamanan"
    ],
    answerIndex: 1,
    explanation: "Verifikasi sumber dan domain membantu mencegah pengguna masuk ke jebakan palsu.",
    category: "Verifikasi"
  }),

  incidentResponse: new QuestionPrototype({
    text: "Respons awal yang tepat saat terjadi insiden keamanan adalah...",
    options: [
      "Menyebarkan file mencurigakan",
      "Mencatat gejala, membatasi dampak, lalu melapor",
      "Mematikan semua perlindungan",
      "Mengunggah bukti ke media sosial"
    ],
    answerIndex: 1,
    explanation: "Insiden harus dibatasi dampaknya, dicatat, lalu dilaporkan ke pihak yang tepat.",
    category: "Respons Insiden"
  })
};
