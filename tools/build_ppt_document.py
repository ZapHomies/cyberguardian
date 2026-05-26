from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs" / "ISI_PPT_DAN_CONTOH_PENGGUNAAN_3_LEVEL.docx"


PATTERN_ROWS = [
    ("Singleton", "src/core/GameState.js", "Menjaga satu state utama game."),
    ("Factory Method", "src/factory/EnemyFactory.js", "Membuat variasi musuh cyber."),
    (
        "Abstract Factory",
        "src/abstractFactory/ThreatMissionFactory.js",
        "Membuat keluarga komponen misi per ancaman.",
    ),
    ("Builder", "src/builder/MissionBuilder.js", "Menyusun object misi kompleks bertahap."),
    (
        "Prototype",
        "src/prototype/QuestionPrototype.js",
        "Membuat variasi pertanyaan dari template.",
    ),
]

LEVEL_ROWS = [
    ("1", "Awareness Gate", "2", "Demo cepat phishing dan malware."),
    ("2", "Campus Network", "3", "Variasi ancaman menengah."),
    ("3", "Guardian Core", "4", "Demo lengkap semua tipe ancaman."),
]


SLIDES = [
    (
        "Slide 1 - Judul",
        [
            "Cyber Guardian: Game Edukasi Keamanan Digital Menggunakan Creational Pattern.",
            "Mata kuliah: Design Pattern.",
            "Materi: Pertemuan 6 - Creational Pattern.",
        ],
    ),
    (
        "Slide 2 - Latar Belakang",
        [
            "Creational Pattern mengatur mekanisme pembuatan objek.",
            "Pattern membantu mengurangi coupling, meningkatkan fleksibilitas, dan membuat object reusable.",
            "Project game dipilih agar penerapan pattern dapat didemokan secara interaktif.",
        ],
    ),
    (
        "Slide 3 - Deskripsi Project",
        [
            "Pemain berperan sebagai Cyber Guardian yang menjaga kota digital.",
            "Saat bertemu node misi, game menampilkan pertanyaan keamanan siber.",
            "Jawaban benar mengurangi HP musuh, sedangkan jawaban salah mengurangi shield atau HP pemain.",
        ],
    ),
    (
        "Slide 4 - Tujuan Project",
        [
            "Menerapkan Creational Pattern pada kasus nyata.",
            "Memisahkan pembuatan object dari logika utama game.",
            "Membuat game edukasi yang membantu pemain memahami ancaman digital.",
        ],
    ),
    (
        "Slide 5 - Pattern yang Digunakan",
        [
            "Singleton untuk state game.",
            "Factory Method untuk pembuatan musuh.",
            "Abstract Factory untuk paket komponen misi.",
            "Builder untuk menyusun misi.",
            "Prototype untuk template pertanyaan.",
        ],
    ),
    (
        "Slide 6 - Singleton Pattern",
        [
            "Diterapkan pada GameState.",
            "Menyimpan posisi pemain, HP, shield, skor, daftar misi, misi aktif, dan log.",
            "Manfaatnya adalah menjaga state tetap konsisten di seluruh bagian game.",
        ],
    ),
    (
        "Slide 7 - Factory Method Pattern",
        [
            "Diterapkan pada EnemyFactory.",
            "Concrete factory membuat Phishing Phantom, Malware Warden, Ransomware Reaper, dan Spyware Shade.",
            "Game tidak perlu mengetahui detail pembuatan setiap musuh.",
        ],
    ),
    (
        "Slide 8 - Abstract Factory Pattern",
        [
            "Diterapkan pada ThreatMissionFactory.",
            "Factory membuat satu keluarga komponen: enemy factory, profil misi, reward, damage, dan pertanyaan.",
            "Setiap jenis ancaman memiliki paket misi yang konsisten.",
        ],
    ),
    (
        "Slide 9 - Builder Pattern",
        [
            "Diterapkan pada MissionBuilder.",
            "Builder menyusun id, tipe ancaman, judul, briefing, posisi, musuh, pertanyaan, reward, dan damage.",
            "Object misi lebih mudah dibaca dan dikembangkan.",
        ],
    ),
    (
        "Slide 10 - Prototype Pattern",
        [
            "Diterapkan pada QuestionPrototype.",
            "Pertanyaan dibuat dengan clone dari template dasar.",
            "Format pertanyaan tetap konsisten walaupun topiknya berbeda.",
        ],
    ),
    (
        "Slide 11 - Alur Aplikasi",
        [
            "Game memuat misi dari createCyberMissions(levelId).",
            "Abstract Factory memilih paket misi sesuai tipe ancaman.",
            "Factory Method membuat musuh, Prototype membuat pertanyaan, Builder menyusun misi, dan Singleton menyimpan state.",
        ],
    ),
    (
        "Slide 12 - Tiga Level Demo",
        [
            "Level 1 - Awareness Gate: 2 misi untuk demo cepat.",
            "Level 2 - Campus Network: 3 misi untuk variasi ancaman menengah.",
            "Level 3 - Guardian Core: 4 misi untuk demo lengkap.",
            "Setiap level dipanggil melalui fungsi yang sama sehingga mudah ditunjukkan saat presentasi.",
        ],
    ),
    (
        "Slide 13 - Contoh Pemanggilan Kode",
        [
            "state.startLevel(1, createCyberMissions(1), getLevelInfo(1));",
            "state.startLevel(2, createCyberMissions(2), getLevelInfo(2));",
            "state.startLevel(3, createCyberMissions(3), getLevelInfo(3));",
            "Dari browser console: CyberGuardianDemo.startLevel(3);",
        ],
    ),
    (
        "Slide 14 - Tampilan dan Fitur",
        [
            "Peta 2D berbasis canvas.",
            "HUD berisi HP, shield, skor, objective, dan security log.",
            "Panel level berisi tombol Level 1, Level 2, Level 3, dan contoh pemanggilan kode.",
            "Dialog misi berisi briefing, target belajar, HP musuh, dan pertanyaan.",
        ],
    ),
    (
        "Slide 15 - Contoh Penggunaan",
        [
            "Jalankan npm start pada folder cyber-guardian.",
            "Buka http://localhost:3000.",
            "Gunakan tombol panah atau WASD untuk bergerak menuju node misi.",
        ],
    ),
    (
        "Slide 16 - Skenario Demo",
        [
            "Gerakkan pemain ke node L1-01.",
            "Jawab pertanyaan phishing dengan benar.",
            "Tunjukkan HP musuh berkurang dan skor bertambah.",
            "Panggil CyberGuardianDemo.startLevel(3) untuk menunjukkan level akhir.",
            "Jelaskan file pattern yang berperan dalam proses tersebut.",
        ],
    ),
    (
        "Slide 17 - Struktur Folder",
        [
            "src/core untuk Singleton.",
            "src/factory untuk Factory Method.",
            "src/abstractFactory untuk Abstract Factory.",
            "src/builder untuk Builder.",
            "src/prototype untuk Prototype.",
        ],
    ),
    (
        "Slide 18 - Kesimpulan",
        [
            "Cyber Guardian membuktikan Creational Pattern dapat diterapkan pada game edukasi.",
            "Pattern membuat pembuatan object lebih terstruktur, fleksibel, dan mudah dikembangkan.",
        ],
    ),
]


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_width(cell, width):
    cell.width = width
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_w = tc_pr.first_child_found_in("w:tcW")
    if tc_w is None:
        tc_w = OxmlElement("w:tcW")
        tc_pr.append(tc_w)
    tc_w.set(qn("w:type"), "dxa")
    tc_w.set(qn("w:w"), str(int(width.inches * 1440)))


def add_bullet(doc, text):
    para = doc.add_paragraph(style="List Bullet")
    para.paragraph_format.left_indent = Inches(0.375)
    para.paragraph_format.first_line_indent = Inches(-0.188)
    para.paragraph_format.space_after = Pt(4)
    para.paragraph_format.line_spacing = 1.25
    para.add_run(text)


def add_number(doc, text):
    para = doc.add_paragraph(style="List Number")
    para.paragraph_format.left_indent = Inches(0.375)
    para.paragraph_format.first_line_indent = Inches(-0.188)
    para.paragraph_format.space_after = Pt(4)
    para.paragraph_format.line_spacing = 1.25
    para.add_run(text)


def add_code_line(doc, text):
    para = doc.add_paragraph()
    para.paragraph_format.left_indent = Inches(0.2)
    para.paragraph_format.space_after = Pt(2)
    run = para.add_run(text)
    run.font.name = "Consolas"
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(31, 77, 120)


def configure_document(doc):
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(1)
    section.right_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.header_distance = Inches(0.492)
    section.footer_distance = Inches(0.492)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.25

    title = doc.styles["Title"]
    title.font.name = "Calibri"
    title.font.size = Pt(22)
    title.font.bold = True
    title.font.color.rgb = RGBColor(11, 37, 69)
    title.paragraph_format.space_after = Pt(10)

    h1 = doc.styles["Heading 1"]
    h1.font.name = "Calibri"
    h1.font.size = Pt(16)
    h1.font.bold = True
    h1.font.color.rgb = RGBColor(46, 116, 181)
    h1.paragraph_format.space_before = Pt(18)
    h1.paragraph_format.space_after = Pt(10)

    h2 = doc.styles["Heading 2"]
    h2.font.name = "Calibri"
    h2.font.size = Pt(13)
    h2.font.bold = True
    h2.font.color.rgb = RGBColor(46, 116, 181)
    h2.paragraph_format.space_before = Pt(14)
    h2.paragraph_format.space_after = Pt(7)

    h3 = doc.styles["Heading 3"]
    h3.font.name = "Calibri"
    h3.font.size = Pt(12)
    h3.font.bold = True
    h3.font.color.rgb = RGBColor(31, 77, 120)
    h3.paragraph_format.space_before = Pt(10)
    h3.paragraph_format.space_after = Pt(5)

    for style_name in ("List Bullet", "List Number"):
        style = doc.styles[style_name]
        style.font.name = "Calibri"
        style.font.size = Pt(11)
        style.paragraph_format.space_after = Pt(4)
        style.paragraph_format.line_spacing = 1.25

    header = section.header.paragraphs[0]
    header.text = "Cyber Guardian - Creational Pattern"
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    header.runs[0].font.size = Pt(9)
    header.runs[0].font.color.rgb = RGBColor(85, 85, 85)

    footer = section.footer.paragraphs[0]
    footer.text = "Dokumen bahan PPT dan contoh penggunaan"
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    footer.runs[0].font.size = Pt(9)
    footer.runs[0].font.color.rgb = RGBColor(85, 85, 85)


def add_pattern_table(doc):
    doc.add_heading("Mapping Pattern ke Kode", level=1)
    table = doc.add_table(rows=1, cols=3)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    table.style = "Table Grid"

    widths = [Inches(1.5), Inches(2.35), Inches(2.65)]
    headers = ["Pattern", "File", "Penerapan"]

    for index, text in enumerate(headers):
        cell = table.rows[0].cells[index]
        cell.text = text
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        set_cell_width(cell, widths[index])
        set_cell_shading(cell, "E8EEF5")
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.bold = True

    for row in PATTERN_ROWS:
        cells = table.add_row().cells
        for index, text in enumerate(row):
            cells[index].text = text
            cells[index].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            set_cell_width(cells[index], widths[index])


def add_level_table(doc):
    doc.add_heading("Tiga Level Demo", level=1)
    table = doc.add_table(rows=1, cols=4)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    table.style = "Table Grid"

    widths = [Inches(0.75), Inches(1.75), Inches(1.0), Inches(3.0)]
    headers = ["Level", "Nama", "Misi", "Fokus Demo"]

    for index, text in enumerate(headers):
        cell = table.rows[0].cells[index]
        cell.text = text
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        set_cell_width(cell, widths[index])
        set_cell_shading(cell, "E8EEF5")
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.bold = True

    for row in LEVEL_ROWS:
        cells = table.add_row().cells
        for index, text in enumerate(row):
            cells[index].text = text
            cells[index].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            set_cell_width(cells[index], widths[index])


def build_document():
    doc = Document()
    configure_document(doc)

    title = doc.add_paragraph(style="Title")
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.add_run("Cyber Guardian\n")
    subtitle = title.add_run("Isi PPT dan Contoh Penggunaan Project")
    subtitle.font.size = Pt(15)
    subtitle.font.bold = False
    subtitle.font.color.rgb = RGBColor(31, 77, 120)

    intro = doc.add_paragraph()
    intro.add_run("Dokumen ini disusun sebagai bahan presentasi project Design Pattern Pertemuan 6. ").bold = True
    intro.add_run(
        "Project mengadaptasi contoh dosen menjadi game edukasi keamanan siber berbasis browser."
    )

    doc.add_heading("Analisis Singkat Instruksi Dosen", level=1)
    add_bullet(doc, "PPT materi membahas Creational Pattern dan tujuan utamanya: mengurangi coupling, meningkatkan fleksibilitas, dan membuat object reusable.")
    add_bullet(doc, "PPT contoh menggunakan Singleton, Factory Method, dan Builder pada sistem pemesanan laptop custom.")
    add_bullet(doc, "Cyber Guardian mempertahankan tiga pattern utama contoh, lalu melengkapi penerapan dengan Abstract Factory dan Prototype.")

    add_pattern_table(doc)
    add_level_table(doc)

    doc.add_heading("Isi Slide Presentasi", level=1)
    for title, bullets in SLIDES:
        doc.add_heading(title, level=2)
        for bullet in bullets:
            add_bullet(doc, bullet)

    doc.add_heading("Contoh Penggunaan Project", level=1)
    add_number(doc, "Buka terminal pada folder project.")
    add_code_line(doc, "cd cyber-guardian")
    add_number(doc, "Jalankan server lokal.")
    add_code_line(doc, "npm start")
    add_number(doc, "Buka browser ke alamat berikut.")
    add_code_line(doc, "http://localhost:3000")
    add_number(doc, "Gerakkan pemain memakai tombol panah, WASD, atau tombol arah di layar.")
    add_number(doc, "Masuk ke node misi, baca pertanyaan, lalu pilih jawaban yang benar.")
    add_number(doc, "Tunjukkan bahwa jawaban benar mengurangi HP musuh dan jawaban salah mengurangi shield atau HP pemain.")
    add_number(doc, "Panggil level lain dari browser console jika ingin demonstrasi cepat.")
    add_code_line(doc, "CyberGuardianDemo.startLevel(2)")
    add_code_line(doc, "CyberGuardianDemo.startLevel(3)")

    doc.add_heading("Skenario Demo Singkat", level=1)
    add_bullet(doc, "Mulai dari posisi awal Guardian di peta.")
    add_bullet(doc, "Bergerak ke node L1-01 Gerbang Phishing.")
    add_bullet(doc, "Jawab pertanyaan dengan pilihan yang benar.")
    add_bullet(doc, "Perlihatkan HP musuh berkurang, skor bertambah, dan log permainan berubah.")
    add_bullet(doc, "Panggil CyberGuardianDemo.startLevel(3) untuk menunjukkan bahwa level akhir bisa dibuka lewat satu fungsi.")
    add_bullet(doc, "Jelaskan bahwa misi dibuat oleh Builder, musuh dibuat oleh Factory Method, paket misi dibuat oleh Abstract Factory, pertanyaan dibuat dari Prototype, dan state disimpan oleh Singleton.")

    doc.add_section(WD_SECTION.CONTINUOUS)
    doc.save(OUTPUT)


if __name__ == "__main__":
    build_document()
    print(OUTPUT)
