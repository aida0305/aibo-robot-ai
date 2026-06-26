/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const LearningData = {
  // 9 Sections of Learning Materials
  materi: [
    {
      id: "apa_itu_ai",
      title: "1. Apa Itu AI?",
      icon: "🤖",
      shortDesc: "Mengenal Kecerdasan Buatan secara sederhana.",
      content: `
        <p>Halo, Peneliti AI Cilik! Pernahkah kamu mendengar kata <strong>AI</strong>? AI adalah singkatan dari <strong>Artificial Intelligence</strong>, yang dalam bahasa Indonesia disebut <strong>Kecerdasan Artifisial</strong> atau <strong>Kecerdasan Buatan</strong>.</p>
        
        <div class="materi-highlight">
          <strong>Definisi Sederhana:</strong> AI adalah teknologi atau program komputer yang dirancang agar bisa "berpikir", "belajar", dan "menyelesaikan masalah" seperti halnya manusia.
        </div>

        <p>Sama seperti kamu yang belajar mengeja kata, mengenali warna, atau menghitung angka, komputer juga bisa dilatih untuk mengenali gambar, memahami ucapan manusia, bahkan bermain catur!</p>
        
        <p>Namun ingat ya, AI tidak benar-benar memiliki perasaan atau kesadaran seperti manusia. AI bekerja berdasarkan program cerdas dan data yang sangat banyak yang diberikan oleh pembuatnya (programmer).</p>
      `
    },
    {
      id: "ai_sekitar_kita",
      title: "2. AI di Sekitar Kita",
      icon: "📱",
      shortDesc: "Contoh penerapan AI dalam kehidupan sehari-hari.",
      content: `
        <p>Mungkin kamu tidak menyadarinya, tetapi kamu sering sekali menggunakan atau melihat AI bekerja di sekitarmu! Berikut adalah beberapa contoh serunya:</p>
        
        <div class="materi-grid">
          <div class="materi-card-mini">
            <span class="mini-icon">🗣️</span>
            <h4>Asisten Suara</h4>
            <p>Siri atau Google Assistant yang bisa menjawab pertanyaanmu ketika kamu berbicara langsung pada HP-mu.</p>
          </div>
          <div class="materi-card-mini">
            <span class="mini-icon">✈️</span>
            <h4>Google Translate</h4>
            <p>Menerjemahkan bahasa asing secara otomatis hanya dengan mengarahkan kamera ke tulisan atau berbicara.</p>
          </div>
          <div class="materi-card-mini">
            <span class="mini-icon">🍿</span>
            <h4>Rekomendasi Video</h4>
            <p>YouTube atau Netflix yang bisa menebak video apa yang ingin kamu tonton selanjutnya berdasarkan kebiasaan menonotonmu.</p>
          </div>
          <div class="materi-card-mini">
            <span class="mini-icon">🤳</span>
            <h4>Filter Kamera</h4>
            <p>Aplikasi seperti Instagram atau TikTok yang mendeteksi wajahmu untuk memasang telinga kelinci lucu atau kacamata keren.</p>
          </div>
        </div>

        <p>Hebat sekali, bukan? Semua ini bisa terjadi karena ada sistem AI di dalam aplikasi-aplikasi tersebut yang dilatih secara khusus.</p>
      `
    },
    {
      id: "cara_kerja_ai",
      title: "3. Cara Kerja AI",
      icon: "⚙️",
      shortDesc: "Alur utama AI: Input ➡️ Proses ➡️ Output.",
      content: `
        <p>Bagaimana sih cara AI bekerja? Secara umum, cara kerja AI sangat mirip dengan cara kerja pikiran kita ketika merespon sesuatu. Alur kerja AI selalu mengikuti tiga tahapan utama berikut:</p>
        
        <div class="flow-container">
          <div class="flow-step">
            <div class="step-num">1</div>
            <h4>INPUT</h4>
            <p>AI menerima data atau informasi dari dunia luar (seperti kamera, mikrofon, atau teks).</p>
          </div>
          <div class="flow-arrow">➡️</div>
          <div class="flow-step">
            <div class="step-num">2</div>
            <h4>PROSES</h4>
            <p>AI mengolah data, mencari ciri khas, dan mencocokkan pola menggunakan "otak" komputernya.</p>
          </div>
          <div class="flow-arrow">➡️</div>
          <div class="flow-step">
            <div class="step-num">3</div>
            <h4>OUTPUT</h4>
            <p>AI memberikan hasil berupa tebakan, tindakan, rekomendasi, atau jawaban untuk kita.</p>
          </div>
        </div>

        <p>Mari kita bayangkan seorang koki: Koki menerima sayuran mentah (<strong>Input</strong>), memotong dan memasaknya di dapur (<strong>Proses</strong>), lalu menyajikan sepiring sup hangat yang lezat (<strong>Output</strong>). Seperti itulah siklus kerja AI bekerja!</p>
      `
    },
    {
      id: "input_ai",
      title: "4. Input pada AI",
      icon: "📥",
      shortDesc: "Bagaimana AI menerima informasi dari luar.",
      content: `
        <p>Sebelum AI bisa berpikir, ia memerlukan informasi terlebih dahulu. Informasi ini disebut <strong>Input</strong>. Sama seperti manusia yang menggunakan panca indera (mata, telinga, kulit), AI menerima input melalui alat perekam digital:</p>
        
        <ul>
          <li>📷 <strong>Mata AI (Kamera / Gambar):</strong> AI menerima input berupa foto atau video untuk mengenali objek, warna, wajah, atau tulisan tangan.</li>
          <li>🎙️ <strong>Telinga AI (Mikrofon / Suara):</strong> AI menerima gelombang suara kita saat berbicara untuk mendeteksi kata-kata atau nada suara.</li>
          <li>⌨️ <strong>Pikiran Tertulis (Teks):</strong> AI menerima ketikan huruf, angka, atau kalimat pertanyaan yang kita masukkan melalui papan ketik (keyboard).</li>
          <li>📍 <strong>Indera Lokasi (Sensor / GPS):</strong> AI menerima titik koordinat untuk menunjukkan arah jalan terbaik di peta digital.</li>
        </ul>

        <p>Tanpa adanya input, AI tidak akan bisa melakukan apa-apa. Input adalah bahan bakar utama bagi kecerdasan buatan.</p>
      `
    },
    {
      id: "proses_ai",
      title: "5. Proses pada AI",
      icon: "🧠",
      shortDesc: "Bagaimana komputer berpikir dan mengolah data.",
      content: `
        <p>Setelah mendapatkan input, AI akan mengaktifkan "otak komputernya" untuk melakukan <strong>Proses</strong>. Tahap proses ini sangat menarik karena di sinilah keajaiban kecerdasan komputer terjadi:</p>
        
        <ol>
          <li><strong>Pembersihan Data:</strong> AI merapikan informasi yang masuk agar mudah dibaca oleh komputer.</li>
          <li><strong>Ekstraksi Ciri (Feature Extraction):</strong> AI mencari ciri-ciri khas dari input. Misalnya, jika inputnya adalah gambar apel, AI mengenali ciri: warnanya merah/hijau, bentuknya bulat, dan ada tangkai kecil di atasnya.</li>
          <li><strong>Klasifikasi & Perhitungan:</strong> AI membandingkan ciri-ciri tersebut dengan jutaan data lain yang sudah dipelajarinya dalam bank memori komputer.</li>
        </ol>

        <p>Proses ini terjadi sangat cepat dalam hitungan milidetik sehingga kita merasa AI bisa menjawab seketika!</p>
      `
    },
    {
      id: "output_ai",
      title: "6. Output pada AI",
      icon: "📤",
      shortDesc: "Hasil akhir yang diberikan oleh sistem AI.",
      content: `
        <p>Setelah selesai mengolah data di tahap proses, AI akan menampilkan hasil yang disebut <strong>Output</strong>. Output ini disesuaikan dengan tujuan dibuatnya program AI tersebut:</p>
        
        <div class="output-example-box">
          <div class="output-item">
            <strong>Input:</strong> Foto buah jeruk kuning ➡️ 
            <strong>Output:</strong> Teks di layar: <em>"Ini adalah buah Jeruk manis!"</em>
          </div>
          <div class="output-item">
            <strong>Input:</strong> Ucapan lisan "Hello Aibo" ➡️ 
            <strong>Output:</strong> Suara robot menjawab: <em>"Hello, senang bertemu denganmu!"</em>
          </div>
          <div class="output-item">
            <strong>Input:</strong> Mengetik tugas IPA tentang planet ➡️ 
            <strong>Output:</strong> Artikel penjelasan lengkap tentang Tata Surya.
          </div>
        </div>

        <p>Ingat, output dari AI adalah sebuah <strong>prediksi atau rekomendasi</strong> berdasarkan data masa lalu, bukan kebenaran mutlak yang ajaib. Oleh karena itu, kita harus selalu memeriksa output tersebut!</p>
      `
    },
    {
      id: "mengenali_pola",
      title: "7. AI Mengenali Pola",
      icon: "🎯",
      shortDesc: "Kunci utama kecerdasan AI adalah pola.",
      content: `
        <p>Bagaimana komputer tahu bedanya kucing dan anjing? Jawabannya adalah karena <strong>Mengenali Pola (Pattern Recognition)</strong>.</p>
        
        <p>Pola adalah keteraturan atau ciri-ciri yang berulang. Manusia melatih AI dengan memberikan ribuan contoh data (disebut data pelatihan atau <em>training data</em>). Perhatikan contoh berikut:</p>

        <div class="pattern-box">
          <div class="pattern-col">
            <strong>Pola Kucing 🐱</strong>
            <ul>
              <li>Kumis tipis di pipi</li>
              <li>Telinga tegak segitiga</li>
              <li>Suara mengeong (Meow)</li>
              <li>Bentuk hidung kecil manis</li>
            </ul>
          </div>
          <div class="pattern-col">
            <strong>Pola Anjing 🐶</strong>
            <ul>
              <li>Hidung lebih menonjol</li>
              <li>Telinga sering terkulai</li>
              <li>Suara menggonggong (Woof)</li>
              <li>Suka menjulurkan lidah</li>
            </ul>
          </div>
        </div>

        <p>AI akan menganalisis ciri-ciri matematis gambar tersebut. Ketika kita memberikan foto baru, AI mencocokkannya dengan pola yang paling mirip. Semakin banyak contoh data yang dipelajari AI, maka tebakannya akan semakin akurat!</p>
      `
    },
    {
      id: "alat_bantu",
      title: "8. AI sebagai Alat Bantu",
      icon: "🛠️",
      shortDesc: "Gunakan AI sebagai asisten belajar yang hebat.",
      content: `
        <p>Sebagai siswa kelas 5-6 SD yang hebat, kamu harus tahu bahwa AI diciptakan bukan untuk menggantikan diri kita, melainkan untuk menjadi <strong>alat bantu belajar dan kehidupan sehari-hari</strong>.</p>
        
        <p>Berikut cara positif memanfaatkan AI untuk belajarmu:</p>
        
        <ul>
          <li>💡 <strong>Teman Diskusi:</strong> Meminta AI menjelaskan topik pelajaran yang belum kamu pahami dengan bahasa yang lebih sederhana (contoh: "Jelaskan proses fotosintesis untuk anak SD").</li>
          <li>🗺️ <strong>Latihan Bahasa Asing:</strong> Berdialog dengan AI dalam bahasa Inggris untuk melatih keterampilan bicaramu.</li>
          <li>🎨 <strong>Inspirasi Kreatif:</strong> Meminta ide tema gambar, kerajinan tangan, atau kerangka tulisan cerita fiksi yang seru.</li>
        </ul>

        <div class="materi-highlight text-center">
          <strong>Ingat Rumus Emas:</strong> AI membantu kita paham, tetapi kitalah yang tetap harus mengerjakan tugas dan berpikir secara mandiri!
        </div>
      `
    },
    {
      id: "etika_ai",
      title: "9. Etika Menggunakan AI",
      icon: "⚖️",
      shortDesc: "Sikap bijak, aman, dan bertanggung jawab.",
      content: `
        <p>Kecerdasan teknologi harus dibarengi dengan kebaikan hati kita. Saat menggunakan AI, kita wajib menerapkan <strong>Etika dan Tanggung Jawab</strong> berikut:</p>
        
        <ol>
          <li>🛑 <strong>Jangan Menyontek (Plagiarisme):</strong> Menggunakan AI untuk mengerjakan seluruh PR sekolah tanpa kamu baca atau pelajari adalah tindakan yang salah. Itu membuat otakmu malas berkembang.</li>
          <li>🔍 <strong>Sikap Kritis (Double-Check):</strong> AI bisa salah membuat jawaban (disebut <em>halusinasi</em>). Selalu periksa jawaban AI menggunakan buku cetak sekolah atau bertanya pada guru dan orang tua.</li>
          <li>🛡️ <strong>Menjaga Privasi:</strong> Jangan pernah memasukkan data pribadi penting seperti alamat rumah, nomor HP orang tua, atau kata sandi ke dalam aplikasi AI online.</li>
          <li>🤝 <strong>Gunakan untuk Kebaikan:</strong> Jangan gunakan AI untuk mengejek teman, membuat foto palsu yang merusak reputasi orang lain, atau berbohong.</li>
        </ol>

        <p>Dengan bersikap bijak, aman, dan bertanggung jawab, kamu sudah siap menjadi <strong>Peneliti AI Cilik</strong> yang luar biasa bersama Aibo!</p>
      `
    }
  ],

  // Lab Simulations (Pick Input -> Show Process animation steps -> Output -> Feedback)
  simulasiItems: [
   {
      id: "hewan_ternak",
      name: "Banyak Hewan",
      emoji: "🐄",

      // GAMBAR UNTUK BAGIAN INDERA INPUT
      inputImage: "asset/img/hewanternak.jpg",

      inputDesc: "Hewan apakah yang ada pada gambar diatas?",

      prosesSteps: [
        "Aibo menganalisis ciri tubuh setiap hewan, seperti ukuran badan, bentuk kaki, paruh, dan tanduk.",
        "Sistem mengenali pola bahwa hewan-hewan tersebut biasa dipelihara manusia di peternakan.",
        "Sistem mencocokkan objek dengan kategori hewan ternak.",
        "Aibo menyusun hasil klasifikasi berdasarkan kesamaan habitat dan fungsi pemeliharaannya."
      ],

      output: "Kategori: Hewan Ternak. Objek yang terdeteksi: sapi, kambing, ayam, dan bebek.",

      explanation: "AI memproses ciri visual hewan pada gambar lalu mencocokkannya dengan pola hewan ternak yang biasa dipelihara manusia.",

      correctOutput: "Kategori: Hewan Ternak. Objek yang terdeteksi: sapi, kambing, ayam, dan bebek.",

      incorrectOutput: "Kategori: Hewan Laut. Objek yang terdeteksi: ikan, hiu, gurita, dan paus.",

      correctExplanation: "Aibo benar karena hewan pada gambar termasuk hewan yang biasa dipelihara di peternakan.",

      incorrectExplanation: "Aibo salah karena hewan pada gambar bukan hewan laut, melainkan hewan ternak."
    },
    {
      id: "hewan",
      name: "Foto Kucing Putih Lucu 🐱🐾",
      emoji: "🐱",

      // BAGIAN INDERA INPUT: TETAP TEKS + EMOJI
      inputDesc: "Foto digital seekor anak kucing berbulu putih bersih, bermata bulat hijau, memiliki kumis panjang, dan telinga berdiri tegak.",

      prosesSteps: [
        "Aibo membaca file gambar dan menguraikan piksel-piksel pembentuk tepi gambar.",
        "Aibo menemukan pola garis segitiga di bagian atas kepala (telinga kucing).",
        "Aibo menemukan garis horizontal tipis di pipi (kumis kucing).",
        "Aibo mengabaikan warna latar belakang dan berfokus pada fitur mata bulat dan hidung kecil.",
        "Sistem mencocokkan pola wajah ini dengan database 10.000 foto kucing."
      ],

      // BAGIAN TEBAKAN OUTPUT: HASILNYA GAMBAR
      correctOutput: "Spesies hewan terdeteksi sebagai kucing jenis Turkish Angora atau Turkish Van dengan tingkat keyakinan 99,5%.",
      correctImage: "asset/img/kucing.png",

      incorrectOutput: "Spesies Benda: Guling Kapuk Putih Panjang Kasur Tidur!",
      incorrectImage: "asset/img/guling.png",

      correctExplanation: "AI menggunakan algoritma pengenal gambar atau Computer Vision untuk mengenali ciri-ciri kucing seperti kumis, telinga segitiga, mata bulat, dan hidung kecil.",
      incorrectExplanation: "AI salah mengira anak kucing putih berbulu lebat sebagai guling kasur karena warna putih dan teksturnya mirip. Ini contoh halusinasi visual AI."
    },
    {
      id: "suara",
      name: "Suara: 'Halo Aibo, selamat pagi!' 🎙️💬",
      emoji: "🎙️",

      // FILE SUARA LOKAL
      audioSrc: "asset/audio/aibo.mp3",

      inputDesc: "Klik emoji mikrofon untuk mendengarkan suara: 'Halo Aibo, selamat pagi!'",

      prosesSteps: [
        "Aibo menangkap getaran suara dari mikrofon lab dan mengubahnya menjadi bentuk gelombang frekuensi digital.",
        "Sistem memotong suara per suku kata ('Ha-lo', 'Ai-bo', 'se-la-mat', 'pa-gi') untuk menganalisis fonem bunyi.",
        "Aibo menggunakan kecerdasan bahasa untuk mencocokkan pola suara vokal dan konsonan dengan kamus bahasa Indonesia.",
        "AI menyusun teks kata yang sesuai dan mengenali maksud ucapan sebagai salam sapaan hangat."
      ],
      output: "Teks Hasil Transkripsi: 'Halo Aibo, selamat pagi!' (Maksud: Menyapa Aibo di pagi hari)",
      explanation: "AI menggunakan teknologi Pengenal Suara (Speech-to-Text) untuk memproses gelombang udara suara manusia menjadi teks digital. AI juga memahami bahwa kalimat tersebut adalah sapaan ramah di pagi hari.",
      correctOutput: "Teks Hasil Transkripsi: 'Halo Aibo, selamat pagi!' (Maksud: Menyapa Aibo di pagi hari)",
      incorrectOutput: "Teks Hasil Transkripsi: 'Kalo Bakso, lewat kemari!' (Maksud: Memesan bakso kuah hangat di jalan)",
      correctExplanation: "AI menggunakan teknologi Pengenal Suara (Speech-to-Text) untuk memproses gelombang udara suara manusia menjadi teks digital. AI juga memahami bahwa kalimat tersebut adalah sapaan ramah di pagi hari.",
      incorrectExplanation: "AI salah mendengar karena terpengaruh gangguan suara atau kemiripan bunyi suku kata. Kata 'Halo' terdengar seperti 'Kalo', dan 'Aibo' terdengar seperti 'Bakso'. Ini contoh kesalahan pengenalan suara!"
    },
    {
      id: "teks",
      name: "Kalimat: 'The science lab is fun!",
      emoji: "📝",
      inputDesc: "Kalimat teks bahasa Inggris yang diketik di komputer: 'The science lab is fun!'",
      prosesSteps: [
        "Aibo membaca teks per huruf dan kata untuk mendeteksi kosa kata bahasa Inggris.",
        "AI mengidentifikasi subjek ('The science lab') dan kata sifat positif ('fun').",
        "Sistem mencocokkan susunan tata bahasa Inggris dengan aturan tata bahasa Indonesia dalam model penerjemah.",
        "AI menyusun hasil terjemahan yang terdengar alami bagi anak-anak Indonesia."
      ],
      output: "Terjemahan Bahasa Indonesia: 'Laboratorium sains itu menyenangkan!",
      explanation: "AI menggunakan Pemrosesan Bahasa Alami (Natural Language Processing) untuk menerjemahkan teks. Bukan hanya mengartikan kata satu per satu, AI juga mengolah susunan kalimat agar mudah dipahami secara makna dan tata bahasa lokal.",
      correctOutput: "Terjemahan Bahasa Indonesia: 'Laboratorium sains itu menyenangkan!",
      incorrectOutput: `Laboratorium sains itu membosankan!`,
      correctExplanation: "AI menggunakan Pemrosesan Bahasa Alami (Natural Language Processing) untuk menerjemahkan teks. Bukan hanya mengartikan kata satu per satu, AI juga mengolah susunan kalimat agar mudah dipahami secara makna dan tata bahasa lokal.",
      incorrectExplanation: "AI salah memproses tipe data input teks dan malah mengira ini adalah perintah menggambar gambar fantasi secara acak (halusinasi)! Bukannya menerjemahkan kalimat bahasa Inggris tersebut ke bahasa Indonesia, AI malah menghasilkan gambar di atas secara tidak nyambung sama sekali. Ini membuktikan pentingnya memeriksa kembali output AI secara kritis!"
    },
    {
      id: "koreksi_ejaan",
      name: "Koreksi Ejaan Teks ✍️",
      emoji: "✍️",
      inputDesc: "Kalimat input: 'Saya blajar di lab komputer brsama teman-teman.'",
      prosesSteps: [
        "Aibo membaca kalimat yang diketik siswa.",
        "Sistem mencari kata yang tidak sesuai ejaan.",
        "Aibo membandingkan kata tersebut dengan bentuk kata yang benar.",
        "Sistem menghasilkan kalimat yang lebih rapi dan mudah dibaca."
      ],
      output: "Kalimat diperbaiki: 'Saya belajar di lab komputer bersama teman-teman.'",
      explanation: "AI dapat membantu memperbaiki ejaan dengan mengenali kata yang salah ketik dan menggantinya dengan kata yang lebih tepat.",
      correctOutput: "Kalimat diperbaiki: 'Saya belajar di lab komputer bersama teman-teman.'",
      incorrectOutput: "Kalimat diperbaiki: 'Saya belanja di laut komputer bersama teman-teman.'",
      correctExplanation: "Aibo benar karena memperbaiki kata 'blajar' menjadi 'belajar' dan 'brsama' menjadi 'bersama'.",
      incorrectExplanation: "Aibo salah karena mengubah makna kalimat. Kata yang diperbaiki harus tetap sesuai dengan maksud awal kalimat."
    }
  ],

  // 10 Game Missions (Engaging interactive mechanics)
  gameMissions: [
    {
      id: 1,
      title: "Misi 1: Pilih Contoh AI",
      badge: "⭐ Misi 1",
      emoji: "🤖",
      instruction: "Bantu Aibo menyortir alat teknologi yang menggunakan kecerdasan buatan (AI) di bawah ini!",
      question: "Manakah di bawah ini teknologi yang benar-benar menggunakan Kecerdasan Artifisial (AI) dalam kerjanya?",
      options: [
        { text: "Kalkulator biasa (hanya menghitung rumus matematika pasti yang sudah diketik programmer)", isCorrect: false },
        { text: "Rekomendasi video YouTube (menebak video kesukaanmu berdasarkan pola kebiasaan menontonmu)", isCorrect: true },
        { text: "Lampu senter manual (menyala terang seketika saat tombol daya ditekan)", isCorrect: false },
        { text: "Jam dinding digital kelas (hanya berputar menampilkan angka waktu konstan)", isCorrect: false }
      ],
      explanation: "Rekomendasi video YouTube menggunakan AI untuk menganalisis pola video yang sering kamu tonton lalu memperkirakan video apa yang paling menarik bagimu selanjutnya!"
    },
    {
      id: 2,
      title: "Misi 2: Temukan Input",
      badge: "⭐ Misi 2",
      emoji: "🎙️",
      instruction: "Setiap AI butuh input agar bisa mulai bekerja. Ayo temukan input yang tepat!",
      question: "Ketika kamu menggunakan pencarian suara di HP (Google Voice Search), apa INPUT utama yang diterima sistem AI?",
      options: [
        { text: "Ketikan kata kunci menggunakan jari di papan ketik layar", isCorrect: false },
        { text: "Rekaman gelombang suara langsung dari mikrofon HP-mu", isCorrect: true },
        { text: "Foto selfie wajahmu menggunakan kamera depan", isCorrect: false },
        { text: "Suhu udara ruangan yang ditangkap sensor suhu", isCorrect: false }
      ],
      explanation: "Input untuk pencarian suara adalah gelombang suara yang ditangkap oleh mikrofon. AI kemudian menerjemahkan gelombang suara tersebut menjadi teks."
    },
    {
      id: 3,
      title: "Misi 3: Cocokkan Input & Output",
      badge: "⭐ Misi 3",
      emoji: "✍️",
      instruction: "Hubungkan jenis input dengan output yang paling cocok dalam sistem AI.",
      question: "Jika inputnya adalah foto coretan tangan berbentuk angka '5' di kertas, apakah output yang diharapkan dari sistem AI pengenal tulisan?",
      options: [
        { text: "Video kartun animasi angka-angka menari", isCorrect: false },
        { text: "Teks digital angka '5' yang rapi dan bisa diedit di komputer", isCorrect: true },
        { text: "Alunan musik piano lagu daerah", isCorrect: false },
        { text: "Terjemahan kata tersebut ke bahasa Belanda", isCorrect: false }
      ],
      explanation: "AI pengenal tulisan tangan (OCR) membaca lekukan gambar angka '5' (input) lalu merubahnya menjadi karakter teks digital '5' (output) agar bisa diolah di komputer."
    },
    {
      id: 4,
      title: "Misi 4: Urutkan Cara Kerja AI",
      badge: "⭐ Misi 4",
      emoji: "⚙️",
      instruction: "Aibo bingung mengurutkan langkah kerjanya. Ayo bantu menyusun langkahnya!",
      question: "Urutan tahapan cara kerja AI yang benar dari awal sampai akhir adalah...",
      options: [
        { text: "Proses Data ➡️ Output Hasil ➡️ Input Informasi", isCorrect: false },
        { text: "Output Hasil ➡️ Input Informasi ➡️ Proses Data", isCorrect: false },
        { text: "Input Informasi ➡️ Proses & Kenali Pola ➡️ Output Hasil", isCorrect: true },
        { text: "Proses Data ➡️ Input Informasi ➡️ Output Hasil", isCorrect: false }
      ],
      explanation: "Siklus kerja AI selalu diawali dengan menerima informasi (Input), lalu mengolah dan mengenali pola (Proses), dan diakhiri dengan menyajikan jawaban atau tebakan (Output)."
    },
    {
      id: 5,
      title: "Misi 5: AI Mengenali Pola",
      badge: "⭐ Misi 5",
      emoji: "🎯",
      instruction: "Aibo sedang mengidentifikasi pola hewan. Cari kecocokan ciri-cirinya!",
      question: "Aibo menganalisis ciri-ciri gambar: 'memiliki kumis tipis, telinga segitiga tegak, suara mengeong (meow), dan suka mengejar mainan tikus'. Hewan apa yang polanya dikenali oleh Aibo?",
      options: [
        { text: "Ikan Mas Koki", isCorrect: false },
        { text: "Burung Kakaktua", isCorrect: false },
        { text: "Kucing", isCorrect: true },
        { text: "Anjing Husky", isCorrect: false }
      ],
      explanation: "Hebat! Gabungan ciri-ciri seperti kumis, telinga tegak, dan suara mengeong membentuk suatu pola visual dan audio yang unik bagi hewan Kucing."
    },
    {
      id: 6,
      title: "Misi 6: Tebak Output Aibo",
      badge: "⭐ Misi 6",
      emoji: "⛈️",
      instruction: "Mainkan peran sebagai AI cuaca cerdas milik Aibo!",
      question: "Jika inputnya adalah foto awan hitam tebal (kumulonimbus) disertai suara petir menggelegar, manakah output rekomendasi AI Aibo yang paling logis?",
      options: [
        { text: "'Hari ini sangat terik, pakailah kacamata hitam untuk berjemur di pantai!'", isCorrect: false },
        { text: "'Akan segera turun hujan lebat, sebaiknya bawa payung dan berlindung di dalam gedung!'", isCorrect: true },
        { text: "'Angin bertiup tenang, cuaca yang sempurna untuk bermain layang-layang!'", isCorrect: false },
        { text: "'Suhu salju sangat dingin, pakailah jaket bulu tebal untuk membuat manusia salju!'", isCorrect: false }
      ],
      explanation: "AI yang baik memberikan prediksi yang akurat berdasarkan input. Awan gelap dan petir adalah pola cuaca hujan badai, sehingga rekomendasi membawa payung adalah yang paling tepat."
    },
    {
      id: 7,
      title: "Misi 7: AI Bisa Membantu Apa?",
      badge: "⭐ Misi 7",
      emoji: "🛠️",
      instruction: "Mari cari tahu peran AI sebagai sahabat belajarmu.",
      question: "Sebagai siswa kelas 5-6 SD, cara paling bijak dan aman dalam menggunakan AI sebagai alat bantu belajar adalah...",
      options: [
        { text: "Menyuruh AI membuat seluruh tugas esai sekolah agar kita bisa bermain game seharian", isCorrect: false },
        { text: "Meminta AI menjelaskan cara pengerjaan soal matematika yang sulit agar kita paham konsepnya", isCorrect: true },
        { text: "Mengabaikan penjelasan guru dan hanya belajar lewat robot AI saja", isCorrect: false },
        { text: "Memasukkan seluruh rahasia harian teman sekelas agar AI bisa meramal masa depan mereka", isCorrect: false }
      ],
      explanation: "AI berfungsi sebagai asisten pribadi yang hebat untuk membantu kita memahami materi pelajaran secara mendalam, bukan sebagai pengganti usaha belajar kita."
    },
    {
      id: 8,
      title: "Misi 8: Periksa Jawaban AI",
      badge: "⭐ Misi 8",
      emoji: "🔍",
      instruction: "Sikap kritis sangat penting! Mari kita evaluasi jawaban dari AI.",
      question: "Saat kamu bertanya tentang IPS, AI menjawab: 'Ibu kota negara Indonesia adalah Paris.' Tindakan apa yang paling benar untuk kamu lakukan?",
      options: [
        { text: "Langsung mempercayainya karena komputer pasti 100% selalu benar", isCorrect: false },
        { text: "Memeriksa ulang jawaban tersebut menggunakan buku pelajaran atau bertanya pada guru, karena AI bisa salah (halusinasi)", isCorrect: true },
        { text: "Menghapus aplikasi tersebut dan tidak mau menggunakan komputer lagi selamanya", isCorrect: false },
        { text: "Menyebarkan jawaban AI tersebut ke grup kelas sebagai fakta baru", isCorrect: false }
      ],
      explanation: "AI hanyalah program matematika yang menyusun kata berdasarkan peluang pola kata. AI bisa membuat kesalahan fatal (disebut halusinasi), sehingga memeriksa ulang (double-check) adalah wajib!"
    },
    {
      id: 9,
      title: "Misi 9: Gunakan AI dengan Bijak",
      badge: "⭐ Misi 9",
      emoji: "⚖️",
      instruction: "Etika digital adalah cerminan karaktermu. Mari pilih sikap yang etis!",
      question: "Seorang teman mengajakmu menggunakan aplikasi AI wajah untuk mengedit foto guru kelas menjadi lucu-lucuan yang memalukan. Sikap etis apa yang harus kamu ambil?",
      options: [
        { text: "Membantu mengedit foto tersebut agar terlihat semakin lucu dan menyebarkannya di grup", isCorrect: false },
        { text: "Menolak dengan sopan dan mengingatkan teman bahwa mengedit wajah orang lain tanpa izin melanggar etika kesopanan", isCorrect: true },
        { text: "Membiarkannya saja karena itu hak kebebasan setiap orang dalam bermain komputer", isCorrect: false },
        { text: "Meminta imbalan uang jajannya jika ia ingin dibantu mengedit fotonya", isCorrect: false }
      ],
      explanation: "Teknologi AI harus digunakan untuk hal positif. Mengedit wajah orang lain untuk mempermalukan mereka melanggar etika moral dan menghormati hak orang lain."
    },
    {
      id: 10,
      title: "Misi 10: Misi Akhir Lab AI",
      badge: "🏆 Misi Akhir",
      emoji: "👑",
      instruction: "Misi puncak! Buktikan bahwa kamu layak menjadi Peneliti AI Cilik Sejati!",
      question: "Berdasarkan semua materi di Lab Aibo, apa kesimpulan utama yang paling tepat mengenai Kecerdasan Artifisial (AI)?",
      options: [
        { text: "AI adalah robot sihir ajaib yang sempurna dan akan mengambil alih dunia sehingga manusia tidak perlu sekolah lagi", isCorrect: false },
        { text: "AI adalah alat bantu cerdas buatan manusia yang bekerja dengan menganalisis data dan pola; kita harus menggunakannya secara kritis, aman, dan bertanggung jawab", isCorrect: true },
        { text: "AI adalah penemuan gagal yang berbahaya dan tidak boleh disentuh sama sekali oleh anak-anak sekolah", isCorrect: false },
        { text: "AI adalah teknologi yang bebas dipakai untuk meretas, berbohong, atau menyontek karena komputer tidak bisa dihukum", isCorrect: false }
      ],
      explanation: "Luar biasa! AI adalah alat bantu buatan manusia yang sangat bermanfaat jika digunakan dengan bijak, penuh tanggung jawab, dan dilandasi pemikiran kritis."
    }
  ],

  // Practice Quiz Questions (10 items, 4 choices each, with score calculation, threshold 70)
  latihanSoal: [
    {
      id: 1,
      question: "Apakah kepanjangan dari istilah kecerdasan buatan AI?",
      options: [
        "Automatic Information",
        "Artificial Intelligence",
        "Algorithm Integration",
        "Active Internet"
      ],
      correctIndex: 1,
      explanation: "AI adalah singkatan dari Artificial Intelligence yang berarti Kecerdasan Artifisial atau Kecerdasan Buatan."
    },
    {
      id: 2,
      question: "Manakah teknologi di bawah ini yang TIDAK menggunakan teknologi AI?",
      options: [
        "Filter lucu wajah kucing di kamera aplikasi TikTok",
        "Kalkulator matematika sederhana yang menghitung perkalian konstan",
        "Peta Google Maps yang memberikan saran jalan tercepat menghindari macet",
        "Asisten suara pintar di HP yang bisa diajak berbicara dan menjawab pertanyaan"
      ],
      correctIndex: 1,
      explanation: "Kalkulator sederhana hanya menjalankan fungsi matematika baku yang tetap, tanpa proses belajar, pengenalan pola dinamis, atau adaptasi data, sehingga tidak tergolong AI."
    },
    {
      id: 3,
      question: "Apakah peran panca indera perekam (seperti kamera dan mikrofon) dalam alur cara kerja AI?",
      options: [
        "Menampilkan hasil tebakan akhir AI",
        "Memproses data di dalam otak komputer",
        "Menyediakan data masukan atau INPUT bagi AI",
        "Menghapus memori penyimpanan server"
      ],
      correctIndex: 2,
      explanation: "Kamera, mikrofon, keyboard, dan GPS bertindak sebagai alat penerima informasi awal yang dikirim ke sistem AI, yang dinamakan INPUT."
    },
    {
      id: 4,
      question: "Ketika AI melakukan 'proses' dalam cara kerjanya, tindakan apa yang sebenarnya dilakukan oleh komputer?",
      options: [
        "Mencetak hasil laporan ke kertas menggunakan tinta berwarna",
        "Menganalisis ciri-ciri data, mencari keteraturan, dan mencocokkannya dengan pola",
        "Membeli data baru secara otomatis di toko online",
        "Mematikan komputer secara tiba-tiba agar hemat listrik"
      ],
      correctIndex: 1,
      explanation: "Dalam tahap PROSES, AI mengolah data input, mencari ciri penting, mencocokkannya dengan pola matematika dalam memori, lalu merumuskan tebakan terbaik."
    },
    {
      id: 5,
      question: "Jika inputnya adalah suara lisan anak kecil menyanyi, maka OUTPUT yang dihasilkan oleh AI pengenal musik adalah...",
      options: [
        "Teks terjemahan bahasa asing",
        "Foto pemandangan gunung berapi",
        "Informasi judul lagu dan ketepatan nada menyanyi anak tersebut",
        "Robot berjalan mengambil makanan di dapur"
      ],
      correctIndex: 2,
      explanation: "AI pengenal musik akan memproses input audio nyanyian lalu menghasilkan output berupa pencocokan judul lagu dan analisis nada."
    },
    {
      id: 6,
      question: "Bagaimana cara sistem AI belajar membedakan gambar bunga mawar dengan bunga melati?",
      options: [
        "Dengan membaca mantra sihir komputer",
        "Dengan menganalisis pola warna, bentuk mahkota, dan kelopak dari ribuan contoh foto bunga yang diberikan",
        "Dengan menunggu bunga tersebut tumbuh mekar secara alami di dalam layar monitor",
        "Dengan menebak secara acak tanpa aturan yang jelas"
      ],
      correctIndex: 1,
      explanation: "AI mengenali perbedaan melalui pembelajaran pola (Pattern Recognition) dari ribuan contoh gambar bunga mawar dan melati yang telah dikelompokkan sebelumnya."
    },
    {
      id: 7,
      question: "Mengapa kita sebagai pengguna tidak boleh langsung percaya 100% pada jawaban teks yang dibuat oleh AI?",
      options: [
        "Karena AI selalu ingin menipu anak-anak sekolah",
        "Karena AI bisa mengalami 'halusinasi' atau membuat jawaban yang terdengar meyakinkan padahal salah",
        "Karena komputer hanya bisa berbahasa asing saja",
        "Karena layar komputer memancarkan sinar ultraviolet berbahaya"
      ],
      correctIndex: 1,
      explanation: "AI bekerja memprediksi kata berikutnya berdasarkan kecenderungan pola kalimat masa lalu. AI tidak benar-benar tahu kebenaran mutlak sehingga bisa membuat kesalahan informasi (halusinasi)."
    },
    {
      id: 8,
      question: "Manakah cara menggunakan AI yang bijak dan aman untuk membantu belajarmu di rumah?",
      options: [
        "Meminta AI mengerjakan semua tugas sekolah agar nilai kita bagus tanpa perlu belajar",
        "Menggunakan AI sebagai asisten diskusi untuk mencarikan contoh, analogi sederhana, atau penjelasan materi yang rumit",
        "Memasukkan rahasia keluarga kita ke kolom chat AI agar dibantu diselesaikan",
        "Menyuruh AI membuat game komputer ilegal untuk meretas server sekolah"
      ],
      correctIndex: 1,
      explanation: "Penggunaan yang bijak adalah memanfaatkan AI sebagai teman diskusi belajar yang membantu menjelaskan konsep rumit secara interaktif."
    },
    {
      id: 9,
      question: "Apa bahaya utama jika kita memasukkan data pribadi seperti alamat rumah atau password ke dalam aplikasi AI online?",
      options: [
        "Layar HP akan pecah secara otomatis",
        "Data tersebut bisa disimpan oleh server luar dan disalahgunakan oleh pihak tidak bertanggung jawab, melanggar privasi",
        "Komputer kita akan kehabisan baterai seketika",
        "Sinyal internet di rumah akan terputus"
      ],
      correctIndex: 1,
      explanation: "Aplikasi AI online menyimpan riwayat input chat pengguna. Memasukkan informasi pribadi melanggar prinsip keamanan data pribadi (privasi) digital."
    },
    {
      id: 10,
      question: "Bagaimana sikap tanggung jawab yang benar ketika kita tidak sengaja menemukan bahwa AI menghasilkan teks yang mengejek atau rasis?",
      options: [
        "Ikut menyebarkannya kepada teman sekelas agar seru",
        "Melaporkan kesalahan (feedback) tersebut ke aplikasi/guru, mengabaikannya, dan tidak ikut menggunakannya untuk hal buruk",
        "Memarahi komputer secara langsung dengan berteriak keras",
        "Menyimpan teks tersebut untuk dijadikan senjata rahasia"
      ],
      correctIndex: 1,
      explanation: "Etika berteknologi mengajarkan kita untuk menyaring konten negatif, tidak ikut menyebarkannya, serta memberikan umpan balik (feedback) perbaikan demi kebaikan bersama."
    }
  ]
};
