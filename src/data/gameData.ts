import type { SupplyItem } from '../utils/algorithms';

export interface TriviaQuestion {
  id: string;
  subject: 'Geografi' | 'Budaya' | 'IPA' | 'Matematika' | 'Informatika' | 'Bahasa';
  prompt: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  fact: string;
}

export interface IslandNode {
  id: string;
  code: string;
  name: string;
  regionNote: string;
  questions: TriviaQuestion[];
}

export interface SupplyStop {
  id: string;
  afterIslandIndex: number;
  title: string;
  description: string;
  capacity: number;
  items: SupplyItem[];
}

// 7 pulau × 9 soal = 63 soal (masing-masing 5 pilihan jawaban)
export const ISLANDS: IslandNode[] = [
  {
    id: 'sumatra',
    code: '01',
    name: 'Sumatra',
    regionNote: 'Danau Vulkanik & Hutan Hujan Barat',
    questions: [
      {
        id: 'sum-1',
        subject: 'Geografi',
        prompt:
          'Danau vulkanik terbesar di Indonesia yang berada di Sumatra Utara adalah...',
        options: [
          'Danau Singkarak',
          'Danau Toba',
          'Danau Maninjau',
          'Danau Ranau',
          'Danau Kerinci',
        ],
        correctIndex: 1,
        fact: 'Danau Toba terbentuk dari letusan gunung api raksasa sekitar 74.000 tahun lalu dengan Pulau Samosir di tengahnya.',
      },
      {
        id: 'sum-2',
        subject: 'Matematika',
        prompt:
          'Perhatikan pola bilangan 2, 4, 8, 16, ... Angka selanjutnya adalah...',
        options: ['24', '28', '30', '32', '36'],
        correctIndex: 3,
        fact: 'Setiap bilangan dikalikan 2 dari bilangan sebelumnya (barisan geometri), jadi 16 × 2 = 32.',
      },
      {
        id: 'sum-3',
        subject: 'Budaya',
        prompt:
          'Rumah adat khas Minangkabau di Sumatra Barat yang beratap runcing disebut...',
        options: [
          'Rumah Gadang',
          'Rumah Limas',
          'Rumah Joglo',
          'Rumah Betang',
          'Rumah Krong Bade',
        ],
        correctIndex: 0,
        fact: 'Atap Rumah Gadang yang melengkung disebut gonjong, terinspirasi dari bentuk tanduk kerbau.',
      },
      {
        id: 'sum-4',
        subject: 'IPA',
        prompt:
          'Bunga raksasa endemik Sumatra yang berbau menyengat dan tidak memiliki daun adalah...',
        options: [
          'Anggrek Bulan',
          'Rafflesia arnoldii',
          'Edelweis Jawa',
          'Teratai Raksasa',
          'Kantong Semar',
        ],
        correctIndex: 1,
        fact: 'Rafflesia arnoldii dapat mekar hingga berdiameter sekitar satu meter dan hidup menumpang pada tumbuhan merambat.',
      },
      {
        id: 'sum-5',
        subject: 'Informatika',
        prompt:
          'Perulangan di Python yang dipakai untuk menelusuri isi daftar satu per satu adalah...',
        options: ['for', 'if', 'def', 'return', 'import'],
        correctIndex: 0,
        fact: 'Dengan for, kita tidak perlu menulis perintah yang sama berulang kali secara manual.',
      },
      {
        id: 'sum-6',
        subject: 'Geografi',
        prompt: 'Selat yang memisahkan Pulau Sumatra dan Pulau Jawa adalah...',
        options: [
          'Selat Bali',
          'Selat Malaka',
          'Selat Sunda',
          'Selat Makassar',
          'Selat Bangka',
        ],
        correctIndex: 2,
        fact: 'Di tengah Selat Sunda berdiri Gunung Anak Krakatau yang terkenal dalam sejarah vulkanologi dunia.',
      },
      {
        id: 'sum-7',
        subject: 'Budaya',
        prompt:
          'Tari tradisional asal Aceh yang terkenal dengan gerakan tangan cepat dan serempak adalah...',
        options: [
          'Tari Piring',
          'Tari Tor-Tor',
          'Tari Saman',
          'Tari Zapin',
          'Tari Pendet',
        ],
        correctIndex: 2,
        fact: 'Tari Saman diakui UNESCO sebagai Warisan Budaya Takbenda karena kekompakan gerakan dan syairnya.',
      },
      {
        id: 'sum-8',
        subject: 'IPA',
        prompt:
          'Bagian sel tumbuhan yang berfungsi sebagai tempat berlangsungnya fotosintesis adalah...',
        options: ['Mitokondria', 'Ribosom', 'Kloroplas', 'Lisosom', 'Vakuola'],
        correctIndex: 2,
        fact: 'Kloroplas mengandung pigmen hijau bernama klorofil yang menyerap energi cahaya matahari.',
      },
      {
        id: 'sum-9',
        subject: 'Bahasa',
        prompt: 'Sinonim yang paling tepat untuk kata "cermat" adalah...',
        options: ['Ceroboh', 'Teliti', 'Cepat', 'Ragu', 'Boros'],
        correctIndex: 1,
        fact: 'Cermat dan teliti sama-sama bermakna penuh perhatian dan berhati-hati dalam mengerjakan sesuatu.',
      },
    ],
  },
  {
    id: 'jawa',
    code: '02',
    name: 'Jawa',
    regionNote: 'Sejarah Candi & Sains Nusantara',
    questions: [
      {
        id: 'jaw-1',
        subject: 'Budaya',
        prompt:
          'Candi Buddha terbesar di dunia yang terletak di Magelang, Jawa Tengah adalah...',
        options: [
          'Candi Prambanan',
          'Candi Borobudur',
          'Candi Mendut',
          'Candi Sewu',
          'Candi Kalasan',
        ],
        correctIndex: 1,
        fact: 'Borobudur dibangun pada abad ke-8 oleh Dinasti Syailendra dengan lebih dari 2.600 panel relief.',
      },
      {
        id: 'jaw-2',
        subject: 'IPA',
        prompt:
          'Gas utama yang diserap tumbuhan hijau dari udara untuk fotosintesis adalah...',
        options: [
          'Oksigen',
          'Nitrogen',
          'Karbon dioksida',
          'Argon',
          'Helium',
        ],
        correctIndex: 2,
        fact: 'Dengan bantuan cahaya matahari, tumbuhan mengubah karbon dioksida dan air menjadi glukosa serta oksigen.',
      },
      {
        id: 'jaw-3',
        subject: 'Informatika',
        prompt:
          'Dalam Python, kata kunci yang dipakai untuk membuat fungsi baru adalah...',
        options: ['func', 'def', 'function', 'make', 'proc'],
        correctIndex: 1,
        fact: 'Menulis def membantu memecah program besar menjadi bagian-bagian kecil yang rapi dan mudah diuji.',
      },
      {
        id: 'jaw-4',
        subject: 'Geografi',
        prompt:
          'Gunung tertinggi di Pulau Jawa yang terletak di Jawa Timur adalah...',
        options: [
          'Gunung Merapi',
          'Gunung Semeru',
          'Gunung Slamet',
          'Gunung Lawu',
          'Gunung Sindoro',
        ],
        correctIndex: 1,
        fact: 'Gunung Semeru memiliki puncak bernama Mahameru dengan ketinggian sekitar 3.676 mdpl.',
      },
      {
        id: 'jaw-5',
        subject: 'Matematika',
        prompt: 'Berapa hasil dari 15% dikalikan 200?',
        options: ['20', '25', '30', '35', '40'],
        correctIndex: 2,
        fact: '15% berarti 15/100, sehingga (15/100) × 200 = 15 × 2 = 30.',
      },
      {
        id: 'jaw-6',
        subject: 'Budaya',
        prompt:
          'Alat musik tradisional berbahan bambu dari Jawa Barat yang mendunia adalah...',
        options: ['Angklung', 'Sasando', 'Gamelan', 'Kolintang', 'Talempong'],
        correctIndex: 0,
        fact: 'Setiap tabung Angklung menghasilkan satu nada tertentu, sehingga dimainkan bersama secara harmonis.',
      },
      {
        id: 'jaw-7',
        subject: 'Informatika',
        prompt:
          'Struktur data di Python yang ditulis menggunakan kurung siku [ ] adalah...',
        options: ['Tuple', 'Dictionary', 'List', 'Set', 'Integer'],
        correctIndex: 2,
        fact: 'List bersifat berurutan dan isinya bisa diubah, ditambah, atau dihapus saat program berjalan.',
      },
      {
        id: 'jaw-8',
        subject: 'IPA',
        prompt:
          'Satuan internasional (SI) untuk mengukur gaya dalam fisika adalah...',
        options: ['Joule', 'Watt', 'Newton', 'Pascal', 'Ampere'],
        correctIndex: 2,
        fact: 'Nama Newton diambil dari ilmuwan Isaac Newton yang merumuskan tiga hukum gerak.',
      },
      {
        id: 'jaw-9',
        subject: 'Bahasa',
        prompt: 'Antonim dari kata "abstrak" adalah...',
        options: ['Samar', 'Konkret', 'Luas', 'Ringkas', 'Rumit'],
        correctIndex: 1,
        fact: 'Abstrak berarti tidak berwujud, sedangkan konkret berarti nyata dan dapat diamati.',
      },
    ],
  },
  {
    id: 'bali',
    code: '03',
    name: 'Bali',
    regionNote: 'Sistem Irigasi & Harmoni Air',
    questions: [
      {
        id: 'bal-1',
        subject: 'Budaya',
        prompt:
          'Sistem pengairan sawah tradisional di Bali yang diakui UNESCO bernama...',
        options: [
          'Subak',
          'Sengkedan',
          'Terasering',
          'Sawah Rawa',
          'Bendungan',
        ],
        correctIndex: 0,
        fact: 'Subak bukan cuma aturan irigasi, tetapi juga mencerminkan filosofi Tri Hita Karana tentang keseimbangan hidup.',
      },
      {
        id: 'bal-2',
        subject: 'Matematika',
        prompt:
          'Sebuah taman berbentuk persegi punya keliling 36 meter. Panjang sisinya adalah...',
        options: [
          '6 meter',
          '8 meter',
          '9 meter',
          '10 meter',
          '12 meter',
        ],
        correctIndex: 2,
        fact: 'Karena keempat sisi persegi sama panjang, sisi = keliling ÷ 4 = 36 ÷ 4 = 9 meter.',
      },
      {
        id: 'bal-3',
        subject: 'Informatika',
        prompt:
          'Struktur percabangan untuk mengecek apakah jawaban pemain benar atau salah memakai...',
        options: ['if / else', 'import', 'break', 'list', 'range'],
        correctIndex: 0,
        fact: 'Percabangan if / else membuat program bisa mengambil keputusan berbeda tergantung kondisi.',
      },
      {
        id: 'bal-4',
        subject: 'IPA',
        prompt:
          'Planet yang memiliki jarak terdekat dengan Matahari dalam tata surya kita adalah...',
        options: ['Venus', 'Merkurius', 'Mars', 'Bumi', 'Jupiter'],
        correctIndex: 1,
        fact: 'Merkurius hanya membutuhkan sekitar 88 hari Bumi untuk satu kali mengelilingi Matahari.',
      },
      {
        id: 'bal-5',
        subject: 'Geografi',
        prompt:
          'Selat yang memisahkan Pulau Jawa bagian timur dengan Pulau Bali adalah...',
        options: [
          'Selat Lombok',
          'Selat Bali',
          'Selat Alas',
          'Selat Karimata',
          'Selat Madura',
        ],
        correctIndex: 1,
        fact: 'Penyeberangan feri di Selat Bali menghubungkan Pelabuhan Ketapang dan Gilimanuk.',
      },
      {
        id: 'bal-6',
        subject: 'Budaya',
        prompt:
          'Tari tradisional Bali yang terkenal dengan seruan serempak "cak" oleh puluhan penari pria adalah...',
        options: [
          'Tari Pendet',
          'Tari Kecak',
          'Tari Saman',
          'Tari Piring',
          'Tari Baris',
        ],
        correctIndex: 1,
        fact: 'Tari Kecak biasanya dibawakan tanpa alat musik pengiring dan mengisahkan epos Ramayana.',
      },
      {
        id: 'bal-7',
        subject: 'Matematika',
        prompt: 'Bilangan prima terkecil yang juga merupakan bilangan genap adalah...',
        options: ['0', '1', '2', '4', '6'],
        correctIndex: 2,
        fact: 'Angka 2 hanya habis dibagi oleh 1 dan dirinya sendiri, serta menjadi satu-satunya bilangan prima genap.',
      },
      {
        id: 'bal-8',
        subject: 'IPA',
        prompt:
          'Alat optik yang dipakai untuk mengamati benda langit yang sangat jauh adalah...',
        options: ['Mikroskop', 'Periskop', 'Teleskop', 'Lup', 'Kaleidoskop'],
        correctIndex: 2,
        fact: 'Teleskop mengumpulkan cahaya dari benda langit yang redup agar terlihat lebih besar dan jelas.',
      },
      {
        id: 'bal-9',
        subject: 'Informatika',
        prompt:
          'Perintah di Python untuk menghentikan perulangan lebih awal saat kondisi tercapai adalah...',
        options: ['stop', 'exit', 'break', 'pause', 'skip'],
        correctIndex: 2,
        fact: 'break langsung keluar dari blok perulangan terdekat dan melanjutkan ke baris setelahnya.',
      },
    ],
  },
  {
    id: 'kalimantan',
    code: '04',
    name: 'Kalimantan',
    regionNote: 'Sungai Terpanjang & Hutan Tropis',
    questions: [
      {
        id: 'kal-1',
        subject: 'Geografi',
        prompt:
          'Sungai terpanjang di Indonesia yang mengalir melintasi Kalimantan Barat adalah...',
        options: [
          'Sungai Musi',
          'Sungai Mahakam',
          'Sungai Kapuas',
          'Sungai Barito',
          'Sungai Kahayan',
        ],
        correctIndex: 2,
        fact: 'Sungai Kapuas membentang sekitar 1.143 kilometer dan menjadi jalur utama kehidupan masyarakat sekitar.',
      },
      {
        id: 'kal-2',
        subject: 'Informatika',
        prompt:
          'Fungsi yang memanggil dirinya sendiri hingga mencapai kondisi dasar disebut...',
        options: ['Rekursif', 'Variabel', 'Komentar', 'Array', 'Kompilasi'],
        correctIndex: 0,
        fact: 'Bagian paling penting dari rekursi adalah kondisi dasar (base case) agar pemanggilan tidak berjalan tanpa ujung.',
      },
      {
        id: 'kal-3',
        subject: 'IPA',
        prompt:
          'Primata berbulu merah kecokelatan yang merupakan satwa endemik Kalimantan dan Sumatra adalah...',
        options: ['Bekantan', 'Orangutan', 'Tarsius', 'Cenderawasih', 'Siamang'],
        correctIndex: 1,
        fact: 'Orangutan berarti "orang hutan" dan berperan besar menyebarkan biji-bijian di hutan tropis.',
      },
      {
        id: 'kal-4',
        subject: 'Matematika',
        prompt:
          'Dalam deret Fibonacci (0, 1, 1, 2, 3, 5, 8, ...), angka berikutnya adalah...',
        options: ['11', '12', '13', '14', '15'],
        correctIndex: 2,
        fact: 'Setiap angka di deret Fibonacci adalah jumlah dua angka tepat sebelumnya: 5 + 8 = 13.',
      },
      {
        id: 'kal-5',
        subject: 'Budaya',
        prompt:
          'Kain tradisional khas masyarakat Dayak di Kalimantan yang ditenun dengan motif alam adalah...',
        options: [
          'Tenun Ulap Doyo',
          'Batik Mega Mendung',
          'Songket Palembang',
          'Ulos Batak',
          'Lurik Jawa',
        ],
        correctIndex: 0,
        fact: 'Ulap Doyo dibuat dari serat daun tanaman doyo yang banyak tumbuh di pedalaman Kalimantan.',
      },
      {
        id: 'kal-6',
        subject: 'Geografi',
        prompt:
          'Kota di Kalimantan Barat yang tepat dilalui garis khatulistiwa (0° lintang) adalah...',
        options: [
          'Banjarmasin',
          'Samarinda',
          'Pontianak',
          'Balikpapan',
          'Palangka Raya',
        ],
        correctIndex: 2,
        fact: 'Di Pontianak berdiri Tugu Khatulistiwa sebagai penanda lokasi lintang nol derajat bumi.',
      },
      {
        id: 'kal-7',
        subject: 'IPA',
        prompt:
          'Lapisan atmosfer bumi yang melindungi makhluk hidup dari radiasi ultraviolet berbahaya adalah...',
        options: ['Ozon', 'Awan Cumulus', 'Ion', 'Kabut', 'Hidrokarbon'],
        correctIndex: 0,
        fact: 'Lapisan ozon berada di stratosfer dan menyerap sebagian besar sinar UV-B dari Matahari.',
      },
      {
        id: 'kal-8',
        subject: 'Bahasa',
        prompt: 'Penulisan kata baku yang benar dalam bahasa Indonesia adalah...',
        options: ['Resiko', 'Risiko', 'Resico', 'Rishiko', 'Risikko'],
        correctIndex: 1,
        fact: 'Menurut KBBI, bentuk baku yang tepat adalah "risiko", bukan "resiko".',
      },
      {
        id: 'kal-9',
        subject: 'Matematika',
        prompt: 'Hasil dari 2⁴ (dua pangkat empat) adalah...',
        options: ['8', '12', '14', '16', '32'],
        correctIndex: 3,
        fact: '2⁴ berarti 2 × 2 × 2 × 2 = 16.',
      },
    ],
  },
  {
    id: 'sulawesi',
    code: '05',
    name: 'Sulawesi',
    regionNote: 'Tradisi Pelayaran & Garis Wallace',
    questions: [
      {
        id: 'sul-1',
        subject: 'Budaya',
        prompt:
          'Rumah adat masyarakat Toraja di Sulawesi Selatan dengan atap melengkung disebut...',
        options: ['Tongkonan', 'Honai', 'Bolon', 'Panjang', 'Lamin'],
        correctIndex: 0,
        fact: 'Atap Tongkonan yang melengkung menyerupai perahu melambangkan semangat pelaut leluhur.',
      },
      {
        id: 'sul-2',
        subject: 'Informatika',
        prompt:
          'Strategi algoritma yang selalu memilih opsi paling menguntungkan saat itu juga disebut...',
        options: [
          'Greedy',
          'Merge Sort',
          'Hashing',
          'Linked List',
          'Backtracking',
        ],
        correctIndex: 0,
        fact: 'Algoritma greedy bekerja cepat, tetapi pada masalah tertentu seperti 0/1 knapsack hasilnya bisa kalah dari DP.',
      },
      {
        id: 'sul-3',
        subject: 'Geografi',
        prompt:
          'Perahu layar tradisional kebanggaan suku Bugis-Makassar yang mendunia adalah...',
        options: ['Jukung', 'Pinisi', 'Cadik', 'Kora-kora', 'Pencalang'],
        correctIndex: 1,
        fact: 'Seni pembuatan perahu Pinisi telah diakui UNESCO sebagai warisan budaya takbenda sejak 2017.',
      },
      {
        id: 'sul-4',
        subject: 'IPA',
        prompt:
          'Mamalia kecil bermata besar endemik Sulawesi yang aktif di malam hari (nokturnal) adalah...',
        options: ['Anoa', 'Tarsius', 'Kuskus', 'Walabi', 'Kukang Jawa'],
        correctIndex: 1,
        fact: 'Tarsius mampu memutar kepalanya hampir 180 derajat untuk mencari serangga di malam hari.',
      },
      {
        id: 'sul-5',
        subject: 'Matematika',
        prompt: 'Luas segitiga dengan panjang alas 12 cm dan tinggi 8 cm adalah...',
        options: ['40 cm²', '48 cm²', '56 cm²', '64 cm²', '96 cm²'],
        correctIndex: 1,
        fact: 'Rumus luas segitiga adalah ½ × alas × tinggi = ½ × 12 × 8 = 48 cm².',
      },
      {
        id: 'sul-6',
        subject: 'Informatika',
        prompt:
          'Tipe data di Python yang hanya memiliki dua nilai, yaitu True dan False, disebut...',
        options: ['String', 'Integer', 'Boolean', 'Float', 'Tuple'],
        correctIndex: 2,
        fact: 'Nilai Boolean menjadi dasar evaluasi kondisi pada percabangan if / else dan perulangan while.',
      },
      {
        id: 'sul-7',
        subject: 'Geografi',
        prompt:
          'Taman laut terkenal di Sulawesi Utara yang populer dengan keindahan terumbu karangnya adalah...',
        options: ['Bunaken', 'Derawan', 'Wakatobi', 'Raja Ampat', 'Karimunjawa'],
        correctIndex: 0,
        fact: 'Taman Nasional Bunaken terletak di Teluk Manado dan menjadi salah satu lokasi selam terbaik dunia.',
      },
      {
        id: 'sul-8',
        subject: 'Bahasa',
        prompt: 'Kata baku yang sesuai KBBI adalah...',
        options: ['Praktek', 'Praktik', 'Peraktik', 'Prektik', 'Praktic'],
        correctIndex: 1,
        fact: 'Bentuk baku dari kata tersebut adalah "praktik" (diikuti imbuhan mempraktikkan).',
      },
      {
        id: 'sul-9',
        subject: 'IPA',
        prompt:
          'Proses perubahan air menjadi es di dalam lemari pendingin disebut...',
        options: ['Mencair', 'Membeku', 'Menguap', 'Menyublim', 'Mengembun'],
        correctIndex: 1,
        fact: 'Pembekuan terjadi saat zat cair melepaskan panas hingga suhunya mencapai titik beku.',
      },
    ],
  },
  {
    id: 'maluku',
    code: '06',
    name: 'Maluku',
    regionNote: 'Kepulauan Rempah Timur',
    questions: [
      {
        id: 'mal-1',
        subject: 'Geografi',
        prompt:
          'Dua komoditas rempah utama dari Kepulauan Maluku yang terkenal di dunia sejak dulu adalah...',
        options: [
          'Kunyit dan jahe',
          'Pala dan cengkeh',
          'Kopi dan kakao',
          'Vanila dan teh',
          'Lada dan serai',
        ],
        correctIndex: 1,
        fact: 'Karena nilai pala dan cengkeh yang sangat tinggi, Maluku dikenal luas sebagai Kepulauan Rempah.',
      },
      {
        id: 'mal-2',
        subject: 'Informatika',
        prompt:
          'Angka desimal 10 jika ditulis dalam sistem bilangan biner (basis 2) menjadi...',
        options: ['1001', '1010', '1100', '1110', '1011'],
        correctIndex: 1,
        fact: 'Bilangan 10 tersusun dari 8 + 2, sehingga bit pada posisi 2³ dan 2¹ bernilai 1 (1010).',
      },
      {
        id: 'mal-3',
        subject: 'IPA',
        prompt:
          'Perubahan wujud benda dari cair menjadi gas akibat pemanasan disebut...',
        options: ['Membeku', 'Mengembun', 'Menguap', 'Menyublim', 'Mengkristal'],
        correctIndex: 2,
        fact: 'Proses penguapan air laut oleh panas matahari adalah awal terbentuknya awan di siklus air.',
      },
      {
        id: 'mal-4',
        subject: 'Matematika',
        prompt: 'Jika 3x + 5 = 20, maka nilai x adalah...',
        options: ['3', '4', '5', '6', '7'],
        correctIndex: 2,
        fact: 'Kurangi kedua sisi dengan 5 menjadi 3x = 15, lalu bagi 3 sehingga x = 5.',
      },
      {
        id: 'mal-5',
        subject: 'Budaya',
        prompt:
          'Makanan pokok tradisional masyarakat Maluku dan Papua yang terbuat dari sagu adalah...',
        options: ['Papeda', 'Gudeg', 'Tinutuan', 'Pempek', 'Binte Biluhuta'],
        correctIndex: 0,
        fact: 'Papeda memiliki tekstur lengket bening dan biasanya dinikmati bersama ikan kuah kuning.',
      },
      {
        id: 'mal-6',
        subject: 'Geografi',
        prompt:
          'Ibu kota Provinsi Maluku yang dikenal dengan julukan Kota Musik adalah...',
        options: ['Ternate', 'Ambon', 'Sorong', 'Kupang', 'Tidore'],
        correctIndex: 1,
        fact: 'Ambon ditetapkan UNESCO sebagai Kota Musik Dunia karena kuatnya tradisi seni suara masyarakatnya.',
      },
      {
        id: 'mal-7',
        subject: 'Informatika',
        prompt:
          'Simbol operator di Python untuk menghitung sisa hasil bagi (modulo) adalah...',
        options: ['/', '//', '%', '**', '&'],
        correctIndex: 2,
        fact: 'Contohnya 7 % 3 menghasilkan 1, sering dipakai untuk mengecek bilangan ganjil atau genap.',
      },
      {
        id: 'mal-8',
        subject: 'Bahasa',
        prompt: 'Kalimat yang menggunakan tanda baca paling tepat adalah...',
        options: [
          'Ibu membeli apel jeruk dan mangga.',
          'Ibu membeli apel, jeruk, dan mangga.',
          'Ibu membeli, apel, jeruk dan mangga.',
          'Ibu membeli apel, jeruk dan, mangga.',
          'Ibu, membeli apel jeruk dan mangga.',
        ],
        correctIndex: 1,
        fact: 'Pada perincian lebih dari dua unsur, tanda koma wajib dipakai sebelum kata hubung "dan".',
      },
      {
        id: 'mal-9',
        subject: 'Matematika',
        prompt: 'Rata-rata dari lima bilangan 6, 8, 10, 12, dan 14 adalah...',
        options: ['8', '9', '10', '11', '12'],
        correctIndex: 2,
        fact: 'Jumlah kelima bilangan adalah 50, lalu dibagi 5 menghasilkan rata-rata tepat 10.',
      },
    ],
  },
  {
    id: 'papua',
    code: '07',
    name: 'Papua',
    regionNote: 'Puncak Tertinggi & Garis Akhir',
    questions: [
      {
        id: 'pap-1',
        subject: 'Geografi',
        prompt:
          'Puncak gunung tertinggi di Indonesia yang berada di Papua adalah...',
        options: [
          'Puncak Semeru',
          'Puncak Jaya',
          'Puncak Rinjani',
          'Puncak Binaiya',
          'Puncak Kerinci',
        ],
        correctIndex: 1,
        fact: 'Puncak Jaya memiliki ketinggian 4.884 meter di atas permukaan laut dan punya salju abadi tropis.',
      },
      {
        id: 'pap-2',
        subject: 'Informatika',
        prompt:
          'Metode optimasi yang menyimpan hasil sub-masalah dalam tabel agar tidak dihitung ulang adalah...',
        options: [
          'Pemrograman Dinamis',
          'Perulangan for',
          'Linear Search',
          'Rekursi murni',
          'Sorting dasar',
        ],
        correctIndex: 0,
        fact: 'Pemrograman dinamis (Dynamic Programming) dipakai pada masalah 0/1 Knapsack untuk hasil paling optimal.',
      },
      {
        id: 'pap-3',
        subject: 'Budaya',
        prompt:
          'Alat musik pukul tradisional asal Papua yang terbuat dari kayu dan kulit hewan adalah...',
        options: ['Sasando', 'Tifa', 'Angklung', 'Kolintang', 'Rebab'],
        correctIndex: 1,
        fact: 'Tifa biasa dimainkan untuk mengiringi tarian penyambutan dan upacara adat di Papua dan Maluku.',
      },
      {
        id: 'pap-4',
        subject: 'IPA',
        prompt:
          'Burung khas Papua berbulu indah yang dijuluki "burung surga" adalah...',
        options: [
          'Jalak Bali',
          'Cenderawasih',
          'Maleo',
          'Elang Jawa',
          'Rangkong',
        ],
        correctIndex: 1,
        fact: 'Cenderawasih jantan terkenal dengan tarian indah dan bulu warna-warni untuk menarik perhatian pasangan.',
      },
      {
        id: 'pap-5',
        subject: 'Matematika',
        prompt: 'Berapa jumlah seluruh sudut dalam pada sebuah segitiga?',
        options: ['90°', '120°', '150°', '180°', '360°'],
        correctIndex: 3,
        fact: 'Berapa pun bentuk segitiganya, jumlah ketiga sudut dalamnya selalu tepat 180 derajat.',
      },
      {
        id: 'pap-6',
        subject: 'Geografi',
        prompt:
          'Kawasan kepulauan wisata bahari di Papua Barat Daya yang terkenal akan terumbu karangnya adalah...',
        options: [
          'Derawan',
          'Raja Ampat',
          'Karimunjawa',
          'Wakatobi',
          'Kepulauan Seribu',
        ],
        correctIndex: 1,
        fact: 'Perairan Raja Ampat menjadi rumah bagi lebih dari 75% spesies karang yang dikenal di dunia.',
      },
      {
        id: 'pap-7',
        subject: 'Budaya',
        prompt:
          'Rumah tradisional berbentuk bundar dengan atap jerami milik suku Dani di Papua Pegunungan adalah...',
        options: ['Honai', 'Tongkonan', 'Joglo', 'Gadang', 'Betang'],
        correctIndex: 0,
        fact: 'Bentuk bundar dan atap rendah pada Honai membantu menahan udara dingin pegunungan tetap hangat di dalam.',
      },
      {
        id: 'pap-8',
        subject: 'Informatika',
        prompt:
          'Kondisi wajib yang membuat fungsi rekursif berhenti memanggil dirinya sendiri disebut...',
        options: [
          'Base case',
          'Infinite loop',
          'Syntax error',
          'Variable scope',
          'Breakpoint',
        ],
        correctIndex: 0,
        fact: 'Tanpa base case, fungsi rekursif akan berjalan terus sampai memori tumpukan (stack) penuh.',
      },
      {
        id: 'pap-9',
        subject: 'Bahasa',
        prompt: 'Pengertian dari peribahasa "berat sama dipikul, ringan sama dijinjing" adalah...',
        options: [
          'Bekerja sendiri lebih cepat selesai',
          'Gotong royong dalam suka dan duka',
          'Selalu menunda pekerjaan sulit',
          'Mencari keuntungan untuk diri sendiri',
          'Menghindari masalah yang datang',
        ],
        correctIndex: 1,
        fact: 'Peribahasa ini menegaskan pentingnya kebersamaan dan saling membantu saat menghadapi keadaan apa pun.',
      },
    ],
  },
];

// 2 pos perbekalan untuk tantangan ransel (Greedy vs Dynamic Programming)
export const SUPPLY_STOPS: SupplyStop[] = [
  {
    id: 'pos-1',
    afterIslandIndex: 2,
    title: 'Pos Perbekalan Makassar',
    description:
      'Kapasitas ransel maksimal 6 kg. Pilih kombinasi dengan total manfaat tertinggi.',
    capacity: 6,
    items: [
      {
        id: 'peta',
        name: 'Peta Laut',
        weight: 4,
        value: 88,
        note: 'Rasio tinggi, memakan ruang besar',
      },
      {
        id: 'teh',
        name: 'Teh Rempah',
        weight: 3,
        value: 64,
        note: 'Hangat dan pas untuk rute malam',
      },
      {
        id: 'lentera',
        name: 'Lentera Mini',
        weight: 3,
        value: 62,
        note: 'Cahaya stabil saat cuaca buruk',
      },
      {
        id: 'buku',
        name: 'Buku Saku',
        weight: 2,
        value: 28,
        note: 'Ringan untuk mengisi sisa ruang',
      },
    ],
  },
  {
    id: 'pos-2',
    afterIslandIndex: 4,
    title: 'Pos Perbekalan Ternate',
    description:
      'Kapasitas ransel maksimal 7 kg. Susun bekal agar manfaatnya melampaui saran Greedy.',
    capacity: 7,
    items: [
      {
        id: 'teropong',
        name: 'Teropong Lipat',
        weight: 5,
        value: 112,
        note: 'Jarak pandang jauh, berat 5 kg',
      },
      {
        id: 'sagu',
        name: 'Ransum Sagu',
        weight: 4,
        value: 86,
        note: 'Sumber tenaga padat untuk dua hari',
      },
      {
        id: 'herbal',
        name: 'Obat Herbal',
        weight: 3,
        value: 62,
        note: 'Menjaga stamina di laut terbuka',
      },
      {
        id: 'tali',
        name: 'Tali Rotan',
        weight: 2,
        value: 30,
        note: 'Berguna untuk tambat perahu',
      },
      {
        id: 'minyak',
        name: 'Minyak Kayu Putih',
        weight: 1,
        value: 12,
        note: 'Ringan untuk menghangatkan badan',
      },
    ],
  },
];
