import { Question } from '../types/exam';

export const PROFILING_ASN_QUESTIONS: Question[] = [
  {
    id: 1,
    category: 'Penalaran Numerik',
    prompt: 'Perhatikan deret angka berikut: 4, 7, 12, 19, 28, ... Angka berikutnya adalah ...',
    options: [
      { key: 'A', text: '35' },
      { key: 'B', text: '37' },
      { key: 'C', text: '39' },
      { key: 'D', text: '41' },
      { key: 'E', text: '43' },
    ],
    correctAnswer: 'C',
    explanation: 'Selisihnya +3, +5, +7, +9. Selisih berikutnya +11, sehingga 28 + 11 = 39.',
  },
  {
    id: 2,
    category: 'Penalaran Numerik',
    prompt:
      'Sebuah tim terdiri atas 24 pegawai. Perbandingan pegawai laki-laki dan perempuan adalah 3 : 5. Berapa jumlah pegawai perempuan?',
    options: [
      { key: 'A', text: '9 orang' },
      { key: 'B', text: '12 orang' },
      { key: 'C', text: '15 orang' },
      { key: 'D', text: '16 orang' },
      { key: 'E', text: '18 orang' },
    ],
    correctAnswer: 'C',
    explanation:
      'Total bagian = 3 + 5 = 8. Setiap bagian = 24 ÷ 8 = 3. Pegawai perempuan = 5 × 3 = 15 orang.',
  },
  {
    id: 3,
    category: 'Penalaran Numerik',
    prompt:
      'Sebuah instansi memiliki 240 pegawai. Sebanyak 35% mengikuti pelatihan digital. Dari kelompok itu, 25% mengikuti pelatihan lanjutan. Berapa pegawai yang mengikuti pelatihan lanjutan?',
    options: [
      { key: 'A', text: '18' },
      { key: 'B', text: '21' },
      { key: 'C', text: '24' },
      { key: 'D', text: '30' },
      { key: 'E', text: '36' },
    ],
    correctAnswer: 'B',
    explanation: '35% × 240 = 84 pegawai. Sebanyak 25% dari 84 adalah 21 pegawai.',
  },
  {
    id: 4,
    category: 'Penalaran Numerik',
    prompt:
      'Nilai lima pegawai adalah 70, 75, 80, 85, dan 90. Jika pegawai keenam mendapat nilai 84, berapa rata-rata keenam pegawai?',
    options: [
      { key: 'A', text: '79,01' },
      { key: 'B', text: '80,25' },
      { key: 'C', text: '80,67' },
      { key: 'D', text: '82,77' },
      { key: 'E', text: '83,24' },
    ],
    correctAnswer: 'C',
    explanation:
      'Jumlah nilai = 70 + 75 + 80 + 85 + 90 + 84 = 484. Rata-rata = 484 ÷ 6 = 80,67.',
  },
  {
    id: 5,
    category: 'Penalaran Numerik',
    prompt: 'Perhatikan pola berikut: 2, 6, 18, 54, ... Angka berikutnya adalah ...',
    options: [
      { key: 'A', text: '108' },
      { key: 'B', text: '126' },
      { key: 'C', text: '144' },
      { key: 'D', text: '162' },
      { key: 'E', text: '216' },
    ],
    correctAnswer: 'D',
    explanation: 'Setiap angka dikalikan 3. Jadi, 54 × 3 = 162.',
  },
  {
    id: 6,
    category: 'Penalaran Verbal',
    prompt: 'Dokter : Pasien = Guru : ...',
    options: [
      { key: 'A', text: 'Sekolah' },
      { key: 'B', text: 'Buku' },
      { key: 'C', text: 'Murid' },
      { key: 'D', text: 'Pelajaran' },
      { key: 'E', text: 'Kelas' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dokter memberikan layanan kepada pasien, sedangkan guru memberikan pengajaran kepada murid.',
  },
  {
    id: 7,
    category: 'Penalaran Verbal',
    prompt: 'Kata yang paling dekat maknanya dengan AKURAT adalah ...',
    options: [
      { key: 'A', text: 'Cepat' },
      { key: 'B', text: 'Tepat' },
      { key: 'C', text: 'Lengkap' },
      { key: 'D', text: 'Terperinci' },
      { key: 'E', text: 'Konsisten' },
    ],
    correctAnswer: 'B',
    explanation:
      'Akurat berarti tepat atau sesuai dengan keadaan sebenarnya. Pilihan lain memiliki makna yang berbeda.',
  },
  {
    id: 8,
    category: 'Penalaran Verbal',
    prompt: 'Lawan kata yang paling tepat dari OBJEKTIF adalah ...',
    options: [
      { key: 'A', text: 'Rasional' },
      { key: 'B', text: 'Netral' },
      { key: 'C', text: 'Faktual' },
      { key: 'D', text: 'Subjektif' },
      { key: 'E', text: 'Sistematis' },
    ],
    correctAnswer: 'D',
    explanation:
      'Objektif berarti berdasarkan fakta, sedangkan subjektif dipengaruhi pandangan atau perasaan pribadi.',
  },
  {
    id: 9,
    category: 'Penalaran Verbal',
    prompt:
      'Semua pegawai yang lulus pelatihan memperoleh sertifikat. Sebagian pegawai Unit A lulus pelatihan. Kesimpulan yang pasti benar adalah ...',
    options: [
      { key: 'A', text: 'Semua pegawai Unit A memperoleh sertifikat' },
      { key: 'B', text: 'Tidak ada pegawai Unit A memperoleh sertifikat' },
      { key: 'C', text: 'Sebagian pegawai Unit A memperoleh sertifikat' },
      { key: 'D', text: 'Semua penerima sertifikat berasal dari Unit A' },
      { key: 'E', text: 'Sebagian yang lulus tidak memperoleh sertifikat' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sebagian pegawai Unit A lulus pelatihan. Semua yang lulus memperoleh sertifikat, sehingga sebagian pegawai Unit A memperoleh sertifikat.',
  },
  {
    id: 10,
    category: 'Penalaran Verbal',
    prompt:
      'Digitalisasi dapat mempercepat pengajuan dokumen. Keberhasilannya juga bergantung pada kemampuan pegawai menggunakan sistem dan kejelasan informasi bagi masyarakat. Gagasan utama paragraf adalah ...',
    options: [
      { key: 'A', text: 'Semua layanan harus memakai aplikasi' },
      { key: 'B', text: 'Digitalisasi hanya bermanfaat bagi pegawai' },
      {
        key: 'C',
        text: 'Keberhasilan digitalisasi membutuhkan aplikasi, kemampuan pengguna, dan informasi yang jelas',
      },
      { key: 'D', text: 'Masyarakat satu-satunya penentu keberhasilan' },
      { key: 'E', text: 'Prosedur tidak boleh diubah' },
    ],
    correctAnswer: 'C',
    explanation:
      'Gagasan utama mencakup seluruh isi: aplikasi saja tidak cukup; kemampuan pegawai dan kejelasan informasi juga dibutuhkan.',
  },
  {
    id: 11,
    category: 'Penalaran Logis',
    prompt:
      'Semua analis data memahami pengolahan data. Sebagian pegawai Unit B adalah analis data. Kesimpulan yang pasti benar adalah ...',
    options: [
      { key: 'A', text: 'Semua pegawai Unit B memahami pengolahan data' },
      { key: 'B', text: 'Sebagian pegawai Unit B memahami pengolahan data' },
      { key: 'C', text: 'Semua yang memahami data adalah analis' },
      { key: 'D', text: 'Tidak ada pegawai Unit B memahami data' },
      { key: 'E', text: 'Sebagian analis tidak memahami data' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sebagian pegawai Unit B adalah analis data, dan semua analis data memahami pengolahan data. Maka sebagian pegawai Unit B memahaminya.',
  },
  {
    id: 12,
    category: 'Penalaran Logis',
    prompt:
      'Jika laporan telah diverifikasi, laporan dapat diteruskan kepada pimpinan. Laporan X belum dapat diteruskan kepada pimpinan. Kesimpulan yang tepat adalah ...',
    options: [
      { key: 'A', text: 'Laporan X pasti telah diverifikasi' },
      { key: 'B', text: 'Laporan X disetujui pimpinan' },
      { key: 'C', text: 'Laporan X belum diverifikasi' },
      { key: 'D', text: 'Laporan X tidak perlu diverifikasi' },
      { key: 'E', text: 'Laporan X selesai diproses' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dengan aturan jika P maka Q, dan Q tidak terjadi, maka P tidak terjadi (modus tollens). Jadi laporan belum diverifikasi.',
  },
  {
    id: 13,
    category: 'Penalaran Logis',
    prompt:
      'Kegiatan P dilakukan sebelum Q. Q sebelum R. S setelah P tetapi sebelum R. Urutan yang memenuhi semua ketentuan adalah ...',
    options: [
      { key: 'A', text: 'P – Q – S – R' },
      { key: 'B', text: 'P – S – Q – R' },
      { key: 'C', text: 'Q – P – S – R' },
      { key: 'D', text: 'S – P – Q – R' },
      { key: 'E', text: 'P – R – S – Q' },
    ],
    correctAnswer: 'B',
    explanation:
      'Urutan P–S–Q–R memenuhi P sebelum Q, Q sebelum R, serta S setelah P dan sebelum R.',
  },
  {
    id: 14,
    category: 'Analisis Data',
    prompt:
      'Data pengajuan dan penyelesaian tepat waktu: Januari 80 dari 100; Februari 102 dari 120; Maret 120 dari 150. Persentase penyelesaian tepat waktu tertinggi terjadi pada ...',
    options: [
      { key: 'A', text: 'Januari' },
      { key: 'B', text: 'Februari' },
      { key: 'C', text: 'Maret' },
      { key: 'D', text: 'Januari dan Maret' },
      { key: 'E', text: 'Ketiganya sama' },
    ],
    correctAnswer: 'B',
    explanation:
      'Januari 80%; Februari 85%; Maret 80%. Persentase tertinggi adalah Februari, yaitu 85%.',
  },
  {
    id: 15,
    category: 'Berpikir Kritis',
    prompt:
      'Setelah aplikasi antrean digital diterapkan, waktu tunggu rata-rata menurun. Pegawai menyimpulkan aplikasi adalah satu-satunya penyebab. Kelemahan utama kesimpulan itu adalah ...',
    options: [
      { key: 'A', text: 'Aplikasi tidak mungkin mempercepat layanan' },
      { key: 'B', text: 'Waktu tunggu tidak dapat diukur' },
      { key: 'C', text: 'Waktu tunggu turun berarti mutu turun' },
      { key: 'D', text: 'Belum dipastikan faktor lain tidak ikut menyebabkan penurunan' },
      { key: 'E', text: 'Aplikasi hanya untuk swasta' },
    ],
    correctAnswer: 'D',
    explanation:
      'Perubahan waktu tunggu dapat dipengaruhi faktor lain, seperti jumlah petugas atau volume pengunjung. Data sebelum-sesudah saja belum membuktikan sebab tunggal.',
  },
  {
    id: 16,
    category: 'Pemecahan Masalah',
    prompt:
      'Empat pekerjaan: A tenggat 10.00 dampak tinggi; B tenggat 15.00 dampak sedang; C tenggat 11.00 dampak tinggi; D tenggat 16.00 dampak rendah. Sekarang pukul 08.00 dan semua butuh waktu sama. Urutan paling tepat adalah ...',
    options: [
      { key: 'A', text: 'D, B, C, A' },
      { key: 'B', text: 'B, D, A, C' },
      { key: 'C', text: 'A, C, B, D' },
      { key: 'D', text: 'C, D, A, B' },
      { key: 'E', text: 'Berdasarkan urutan diterima saja' },
    ],
    correctAnswer: 'C',
    explanation:
      'A dan C memiliki tenggat paling awal serta dampak tinggi. Setelah itu B lebih diprioritaskan daripada D karena dampak keterlambatannya lebih tinggi.',
  },
  {
    id: 17,
    category: 'Analisis Numerik',
    prompt:
      'Sebuah tim mampu memverifikasi 120 dokumen dalam 4 jam. Jika produktivitas itu adalah kapasitas satu pegawai, berapa dokumen yang dapat diverifikasi oleh 3 pegawai dalam 6 jam?',
    options: [
      { key: 'A', text: '360' },
      { key: 'B', text: '420' },
      { key: 'C', text: '480' },
      { key: 'D', text: '540' },
      { key: 'E', text: '600' },
    ],
    correctAnswer: 'D',
    explanation:
      'Produktivitas satu pegawai = 120 ÷ 4 = 30 dokumen/jam. Tiga pegawai selama 6 jam: 30 × 3 × 6 = 540 dokumen.',
  },
  {
    id: 18,
    category: 'Pemecahan Masalah',
    prompt:
      'Jumlah penerima bantuan pada laporan berbeda dengan basis data utama. Laporan harus dikirim satu jam lagi. Tindakan paling tepat adalah ...',
    options: [
      { key: 'A', text: 'Memilih angka terbesar' },
      { key: 'B', text: 'Memakai laporan yang lebih dulu dibuat' },
      { key: 'C', text: 'Menghapus data yang berbeda' },
      { key: 'D', text: 'Memeriksa sumber, menelusuri perbedaan, dan mengonfirmasi sebelum mengirim' },
      { key: 'E', text: 'Mengirim tanpa perubahan' },
    ],
    correctAnswer: 'D',
    explanation:
      'Periksa periode dan sumber data, telusuri penyebab selisih, konfirmasi kepada pihak berwenang, lalu perbaiki berdasarkan hasil verifikasi.',
  },
  {
    id: 19,
    category: 'Pemecahan Masalah',
    prompt:
      'Antrean panjang terjadi pukul 11.00–13.00 saat jumlah petugas berkurang karena istirahat. Solusi awal yang paling sesuai adalah ...',
    options: [
      { key: 'A', text: 'Menutup pelayanan pada jam itu' },
      { key: 'B', text: 'Meminta semua pengunjung datang pagi' },
      { key: 'C', text: 'Mengatur istirahat petugas secara bergiliran' },
      { key: 'D', text: 'Menambah persyaratan dokumen' },
      { key: 'E', text: 'Mengurangi petugas saat jam sibuk' },
    ],
    correctAnswer: 'C',
    explanation:
      'Jadwal istirahat bergiliran menjaga kapasitas pelayanan pada jam sibuk dan langsung menangani penyebab antrean yang ditemukan.',
  },
  {
    id: 20,
    category: 'Evaluasi Program',
    prompt:
      'Rata-rata penyelesaian dokumen naik dari 40 menjadi 50 per hari setelah pelatihan aplikasi. Kesimpulan paling tepat adalah ...',
    options: [
      { key: 'A', text: 'Pelatihan pasti satu-satunya penyebab' },
      { key: 'B', text: 'Produktivitas naik 10%' },
      {
        key: 'C',
        text: 'Produktivitas naik 25%, tetapi data ini belum membuktikan pelatihan satu-satunya penyebab',
      },
      { key: 'D', text: 'Produktivitas tidak berubah' },
      { key: 'E', text: 'Pelatihan gagal jika belum mencapai 100 dokumen' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kenaikan = 50 − 40 = 10. Persentase kenaikan = 10 ÷ 40 × 100% = 25%. Namun, faktor lain juga mungkin berpengaruh.',
  },
  {
    id: 21,
    category: 'Penalaran Numerik',
    prompt: 'Perhatikan pola berikut: 5, 10, 8, 16, 14, 28, ... Angka berikutnya adalah ...',
    options: [
      { key: 'A', text: '24' },
      { key: 'B', text: '26' },
      { key: 'C', text: '28' },
      { key: 'D', text: '30' },
      { key: 'E', text: '56' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pola berselang-seling: dikali 2, lalu dikurangi 2. Setelah 28 (hasil dikali 2), langkah berikutnya dikurangi 2, sehingga 28 − 2 = 26.',
  },
  {
    id: 22,
    category: 'Penalaran Numerik',
    prompt:
      'Harga sebuah printer Rp800.000. Toko memberi diskon 15%, kemudian diskon tambahan 10% dari harga setelah diskon pertama. Berapa harga akhir printer tersebut?',
    options: [
      { key: 'A', text: 'Rp590.000' },
      { key: 'B', text: 'Rp600.000' },
      { key: 'C', text: 'Rp608.000' },
      { key: 'D', text: 'Rp612.000' },
      { key: 'E', text: 'Rp640.000' },
    ],
    correctAnswer: 'D',
    explanation:
      'Setelah diskon 15%: 800.000 × 0,85 = 680.000. Diskon 10% berikutnya: 680.000 × 0,90 = 612.000. Diskon bertingkat tidak sama dengan diskon 25%.',
  },
  {
    id: 23,
    category: 'Penalaran Numerik',
    prompt:
      'Pegawai A dapat menyelesaikan suatu pekerjaan dalam 6 jam, sedangkan pegawai B dalam 12 jam. Jika keduanya bekerja bersama, pekerjaan selesai dalam ...',
    options: [
      { key: 'A', text: '4 jam' },
      { key: 'B', text: '6 jam' },
      { key: 'C', text: '8 jam' },
      { key: 'D', text: '9 jam' },
      { key: 'E', text: '18 jam' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kecepatan gabungan = 1/6 + 1/12 = 2/12 + 1/12 = 3/12 = 1/4 pekerjaan per jam. Jadi pekerjaan selesai dalam 4 jam.',
  },
  {
    id: 24,
    category: 'Penalaran Numerik',
    prompt:
      'Usia ayah sekarang 3 kali usia anaknya. Dua belas tahun lagi, usia ayah menjadi 2 kali usia anaknya. Berapa usia anak sekarang?',
    options: [
      { key: 'A', text: '6 tahun' },
      { key: 'B', text: '8 tahun' },
      { key: 'C', text: '9 tahun' },
      { key: 'D', text: '10 tahun' },
      { key: 'E', text: '12 tahun' },
    ],
    correctAnswer: 'E',
    explanation:
      'Misalkan usia anak = x, maka usia ayah = 3x. Dua belas tahun lagi: 3x + 12 = 2(x + 12), sehingga x = 12. Usia anak 12 tahun dan ayah 36 tahun.',
  },
  {
    id: 25,
    category: 'Penalaran Numerik',
    prompt:
      'Seorang kurir pergi ke kantor cabang dengan kecepatan rata-rata 60 km/jam dan kembali melalui rute yang sama dengan kecepatan rata-rata 40 km/jam. Kecepatan rata-rata seluruh perjalanan adalah ...',
    options: [
      { key: 'A', text: '45 km/jam' },
      { key: 'B', text: '46 km/jam' },
      { key: 'C', text: '48 km/jam' },
      { key: 'D', text: '50 km/jam' },
      { key: 'E', text: '52 km/jam' },
    ],
    correctAnswer: 'C',
    explanation:
      'Misalkan jarak 120 km: pergi 2 jam, pulang 3 jam. Total 240 km dalam 5 jam = 48 km/jam. Hasilnya bukan 50 karena waktu tempuh kedua perjalanan berbeda.',
  },
  {
    id: 26,
    category: 'Penalaran Verbal',
    prompt: 'Termometer : Suhu = Timbangan : ...',
    options: [
      { key: 'A', text: 'Toko' },
      { key: 'B', text: 'Pedagang' },
      { key: 'C', text: 'Berat' },
      { key: 'D', text: 'Kilogram' },
      { key: 'E', text: 'Belanja' },
    ],
    correctAnswer: 'C',
    explanation:
      'Termometer adalah alat untuk mengukur suhu, sedangkan timbangan adalah alat untuk mengukur berat. Kilogram hanyalah satuan, bukan besaran yang diukur.',
  },
  {
    id: 27,
    category: 'Penalaran Verbal',
    prompt: 'Kata yang paling tepat maknanya dengan MITIGASI adalah ...',
    options: [
      { key: 'A', text: 'Penghentian kegiatan' },
      { key: 'B', text: 'Pengurangan dampak risiko' },
      { key: 'C', text: 'Pemberian sanksi' },
      { key: 'D', text: 'Penambahan anggaran' },
      { key: 'E', text: 'Penundaan jadwal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Mitigasi adalah upaya mengurangi risiko atau dampak suatu ancaman, misalnya bencana atau gangguan layanan. Pilihan lain tidak menggambarkan pengurangan dampak.',
  },
  {
    id: 28,
    category: 'Penalaran Verbal',
    prompt: 'Lawan kata yang paling tepat dari TRANSPARAN adalah ...',
    options: [
      { key: 'A', text: 'Terbuka' },
      { key: 'B', text: 'Jelas' },
      { key: 'C', text: 'Akuntabel' },
      { key: 'D', text: 'Terukur' },
      { key: 'E', text: 'Tertutup' },
    ],
    correctAnswer: 'E',
    explanation:
      'Transparan berarti terbuka sehingga mudah diketahui dan diperiksa. Lawan katanya adalah tertutup.',
  },
  {
    id: 29,
    category: 'Penalaran Verbal',
    prompt: 'Kalimat yang paling efektif adalah ...',
    options: [
      { key: 'A', text: 'Para peserta-peserta pelatihan sudah hadir di ruangan.' },
      { key: 'B', text: 'Pegawai tersebut naik ke atas panggung untuk menerima penghargaan.' },
      { key: 'C', text: 'Daripada tim analis menyusun laporan itu, diserahkan kepada pimpinan.' },
      { key: 'D', text: 'Laporan itu disusun oleh tim analis dan diserahkan kepada pimpinan.' },
      { key: 'E', text: 'Adalah laporan itu disusun oleh tim analis.' },
    ],
    correctAnswer: 'D',
    explanation:
      'A memakai bentuk jamak ganda, B mengandung pleonasme (naik ke atas), C salah memakai kata daripada, dan E memakai kata adalah tanpa perlu. D ringkas dan jelas.',
  },
  {
    id: 30,
    category: 'Penalaran Verbal',
    prompt:
      'Kebijakan Satu Data bertujuan menyatukan data lintas instansi agar tidak terjadi duplikasi dan perbedaan angka. Dengan standar yang sama, data lebih mudah dibandingkan serta digunakan dalam perencanaan. Tujuan utama kebijakan tersebut adalah ...',
    options: [
      {
        key: 'A',
        text: 'Menyediakan data yang seragam dan dapat dipakai bersama oleh berbagai instansi',
      },
      { key: 'B', text: 'Menghapus kewajiban instansi untuk mengumpulkan data' },
      { key: 'C', text: 'Menggantikan seluruh proses perencanaan dengan data' },
      { key: 'D', text: 'Membatasi akses data hanya untuk satu instansi' },
      { key: 'E', text: 'Menambah jumlah data yang dikumpulkan setiap instansi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Teks menekankan penyatuan data lintas instansi, standar yang sama, dan penghindaran duplikasi. Itu berarti data seragam dan dapat dipakai bersama.',
  },
  {
    id: 31,
    category: 'Penalaran Logis',
    prompt:
      'Tidak ada pegawai honorer yang menjadi pejabat struktural. Sebagian pegawai Bagian Umum adalah pejabat struktural. Kesimpulan yang pasti benar adalah ...',
    options: [
      { key: 'A', text: 'Semua pegawai Bagian Umum adalah pegawai honorer' },
      { key: 'B', text: 'Sebagian pegawai Bagian Umum adalah pegawai honorer' },
      { key: 'C', text: 'Sebagian pegawai Bagian Umum bukan pegawai honorer' },
      { key: 'D', text: 'Tidak ada pegawai Bagian Umum yang menjadi pejabat struktural' },
      { key: 'E', text: 'Semua pejabat struktural berasal dari Bagian Umum' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sebagian pegawai Bagian Umum adalah pejabat struktural, dan pejabat struktural pasti bukan honorer. Maka sebagian pegawai Bagian Umum bukan pegawai honorer.',
  },
  {
    id: 32,
    category: 'Penalaran Logis',
    prompt:
      'Jika hujan deras turun, upacara dibatalkan. Hari ini upacara dibatalkan. Kesimpulan yang tepat adalah ...',
    options: [
      { key: 'A', text: 'Hujan deras pasti turun' },
      { key: 'B', text: 'Belum dapat dipastikan apakah hujan deras turun' },
      { key: 'C', text: 'Hujan deras tidak turun' },
      { key: 'D', text: 'Upacara dibatalkan hanya karena hujan deras' },
      { key: 'E', text: 'Tidak ada hujan sama sekali' },
    ],
    correctAnswer: 'B',
    explanation:
      'Aturan berbentuk jika P maka Q. Dari Q benar, P belum tentu benar karena upacara dapat dibatalkan oleh sebab lain. Ini berbeda dari modus tollens.',
  },
  {
    id: 33,
    category: 'Penalaran Logis',
    prompt:
      'Rina lebih tinggi daripada Sari. Tono lebih pendek daripada Sari. Udin lebih tinggi daripada Rina. Urutan dari yang tertinggi ke terendah adalah ...',
    options: [
      { key: 'A', text: 'Udin – Rina – Sari – Tono' },
      { key: 'B', text: 'Rina – Udin – Sari – Tono' },
      { key: 'C', text: 'Udin – Sari – Rina – Tono' },
      { key: 'D', text: 'Tono – Sari – Rina – Udin' },
      { key: 'E', text: 'Udin – Rina – Tono – Sari' },
    ],
    correctAnswer: 'A',
    explanation:
      'Udin > Rina, Rina > Sari, dan Sari > Tono. Digabung, urutannya Udin – Rina – Sari – Tono.',
  },
  {
    id: 34,
    category: 'Analisis Data',
    prompt:
      'Jumlah pengajuan layanan per triwulan: Triwulan I = 1.000; II = 1.200; III = 900; IV = 1.100. Kenaikan persentase terbesar dibanding triwulan sebelumnya terjadi pada ...',
    options: [
      { key: 'A', text: 'Triwulan I' },
      { key: 'B', text: 'Triwulan II' },
      { key: 'C', text: 'Triwulan III' },
      { key: 'D', text: 'Triwulan IV' },
      { key: 'E', text: 'Triwulan II dan IV sama' },
    ],
    correctAnswer: 'D',
    explanation:
      'Triwulan II naik 200 ÷ 1.000 = 20%. Triwulan III turun. Triwulan IV naik 200 ÷ 900 ≈ 22,2%. Selisih angkanya sama (200), tetapi persentase terbesar di Triwulan IV.',
  },
  {
    id: 35,
    category: 'Analisis Data',
    prompt:
      'Anggaran sebuah unit Rp2 miliar, dengan komposisi belanja pegawai 40%, belanja barang 35%, dan belanja modal 25%. Jika anggaran naik 10% dan komposisi tetap, belanja barang menjadi ...',
    options: [
      { key: 'A', text: 'Rp700 juta' },
      { key: 'B', text: 'Rp720 juta' },
      { key: 'C', text: 'Rp735 juta' },
      { key: 'D', text: 'Rp750 juta' },
      { key: 'E', text: 'Rp770 juta' },
    ],
    correctAnswer: 'E',
    explanation:
      'Anggaran baru = 2.000 juta × 1,10 = 2.200 juta. Belanja barang = 35% × 2.200 juta = 770 juta.',
  },
  {
    id: 36,
    category: 'Berpikir Kritis',
    prompt:
      'Kepala kantor menyatakan: Kita perlu menambah jumlah loket karena antrean pada jam sibuk semakin panjang. Asumsi yang mendasari pernyataan tersebut adalah ...',
    options: [
      { key: 'A', text: 'Penambahan loket dapat mengurangi panjang antrean' },
      { key: 'B', text: 'Semua pengunjung menyukai layanan tatap muka' },
      { key: 'C', text: 'Antrean panjang tidak pernah terjadi di instansi lain' },
      { key: 'D', text: 'Jumlah pengunjung akan terus menurun' },
      { key: 'E', text: 'Loket baru tidak memerlukan petugas' },
    ],
    correctAnswer: 'A',
    explanation:
      'Usulan menambah loket hanya masuk akal jika diasumsikan bahwa loket tambahan dapat memperpendek antrean. Pilihan lain tidak menjadi dasar usulan.',
  },
  {
    id: 37,
    category: 'Berpikir Kritis',
    prompt:
      'Dinas Z menyimpulkan bahwa kampanye hemat energi berhasil karena tagihan listrik bulan ini turun 15%. Pernyataan yang paling melemahkan kesimpulan tersebut adalah ...',
    options: [
      { key: 'A', text: 'Kampanye dilakukan melalui poster dan surel' },
      { key: 'B', text: 'Tagihan listrik bulan lalu naik 5%' },
      { key: 'C', text: 'Bulan ini kantor libur panjang sehingga sebagian besar ruangan tidak digunakan' },
      { key: 'D', text: 'Sebagian pegawai mengikuti kampanye dengan antusias' },
      { key: 'E', text: 'Tarif listrik per kWh tidak berubah' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penurunan tagihan dapat disebabkan libur panjang, bukan kampanye. Fakta ini menawarkan penjelasan lain sehingga kesimpulan menjadi lemah.',
  },
  {
    id: 38,
    category: 'Pemecahan Masalah',
    prompt:
      'Dua anggota tim berselisih tentang pembagian tugas sehingga pekerjaan yang harus selesai lusa terhambat. Sebagai rekan satu tim, tindakan yang paling tepat adalah ...',
    options: [
      { key: 'A', text: 'Tidak ikut campur karena itu urusan mereka berdua' },
      { key: 'B', text: 'Mendukung rekan yang lebih dekat agar masalah cepat selesai' },
      { key: 'C', text: 'Mengambil alih seluruh pekerjaan keduanya tanpa pemberitahuan' },
      {
        key: 'D',
        text: 'Memfasilitasi diskusi untuk menyepakati pembagian tugas berdasarkan target dan tenggat tim',
      },
      { key: 'E', text: 'Menunggu sampai keduanya berdamai tanpa campur tangan siapa pun' },
    ],
    correctAnswer: 'D',
    explanation:
      'Tenggat sudah dekat, sehingga perlu langkah langsung yang netral. Diskusi berbasis target tim menyelesaikan akar masalah dan menjaga hubungan kerja.',
  },
  {
    id: 39,
    category: 'Pemecahan Masalah',
    prompt:
      'Saat jam pelayanan, aplikasi pendaftaran daring mengalami gangguan dan belum dapat dipulihkan dalam waktu dekat, sementara banyak pemohon menunggu. Tindakan yang paling tepat adalah ...',
    options: [
      { key: 'A', text: 'Menghentikan pelayanan sampai aplikasi normal' },
      {
        key: 'B',
        text: 'Memakai prosedur manual cadangan, memberi tahu pemohon, lalu menginput ulang data',
      },
      { key: 'C', text: 'Meminta pemohon datang kembali hari lain tanpa penjelasan' },
      { key: 'D', text: 'Mengisi data seadanya agar pelayanan cepat selesai' },
      { key: 'E', text: 'Menyalahkan tim teknologi informasi di depan pemohon' },
    ],
    correctAnswer: 'B',
    explanation:
      'Layanan harus tetap berjalan dengan prosedur cadangan. Pemohon diberi informasi yang jelas, dan data dicatat agar dapat dimasukkan kembali ke sistem.',
  },
  {
    id: 40,
    category: 'Analisis Numerik',
    prompt:
      'Dari 5 kandidat akan dipilih seorang ketua dan seorang sekretaris, dan satu orang tidak boleh memegang kedua jabatan. Banyak susunan pengurus yang mungkin adalah ...',
    options: [
      { key: 'A', text: '10' },
      { key: 'B', text: '12' },
      { key: 'C', text: '15' },
      { key: 'D', text: '16' },
      { key: 'E', text: '20' },
    ],
    correctAnswer: 'E',
    explanation:
      'Urutan jabatan diperhitungkan. Ketua dipilih dari 5 orang, sekretaris dari 4 orang tersisa: 5 × 4 = 20 susunan. Nilai 10 hanya berlaku jika urutan tidak dihitung.',
  },
];

export const SECONDS_PER_QUESTION = 60;
