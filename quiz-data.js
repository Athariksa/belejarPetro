const QUIZ_DATA = [
  // ===================== DASAR — TEORI (20) =====================
  {
    level: "dasar", type: "teori",
    question: "Apa yang dimaksud dengan sektor 'upstream' dalam industri oil & gas?",
    hint: "Pikirkan tahap paling awal dari rantai nilai migas, sebelum minyak/gas diolah atau dijual.",
    options: ["Pengolahan minyak mentah menjadi BBM", "Eksplorasi dan produksi (E&P) untuk menemukan dan mengangkat minyak/gas dari reservoir", "Distribusi BBM ke SPBU", "Penyimpanan gas di tank farm"],
    correctIndex: 1,
    explanation: "Upstream adalah tahap Exploration & Production (E&P): mencari cadangan migas lewat survei geologi/seismik, lalu mengebor dan memproduksikannya dari reservoir. Analoginya seperti 'mencari dan memanen' sebelum bahan baku diolah lebih lanjut."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi utama sektor 'midstream'?",
    hint: "Sektor ini adalah 'jembatan' antara sumur dan kilang.",
    options: ["Mengebor sumur baru", "Mengangkut, menyimpan, dan memproses awal minyak/gas dari lokasi produksi ke kilang", "Menjual BBM ke konsumen akhir", "Membuat plastik dari petrokimia"],
    correctIndex: 1,
    explanation: "Midstream menjembatani upstream dan downstream: transportasi (pipa, kapal tanker, truk), penyimpanan (tank farm), dan pemrosesan awal (pemisahan NGL, penghilangan air/CO2/H2S dari gas). Seperti jasa logistik yang mengantar bahan mentah ke pabrik."
  },
  {
    level: "dasar", type: "teori",
    question: "Produk apa yang dihasilkan oleh sektor 'downstream'?",
    hint: "Ini adalah produk yang langsung kita pakai sehari-hari di SPBU atau dapur.",
    options: ["Minyak mentah (crude oil) mentah", "Gas alam belum diproses", "Bensin, diesel, avtur, LPG, pelumas, dan produk petrokimia", "Data seismik bawah permukaan"],
    correctIndex: 2,
    explanation: "Downstream mengolah crude oil dan gas alam lewat distilasi, cracking, dan reforming menjadi produk jadi: bensin, diesel, avtur, LPG, pelumas, hingga bahan baku petrokimia (plastik, pupuk)."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi utama 'wellhead' pada sebuah sumur produksi?",
    hint: "Bagian ini berada tepat di kepala sumur, di permukaan.",
    options: ["Mengukur cadangan reservoir secara akurat", "Menjadi titik kontrol dan penyegelan tekanan di permukaan sumur, tempat peralatan produksi/pengeboran terpasang", "Mencairkan gas menjadi LNG", "Memisahkan minyak dan air di kilang"],
    correctIndex: 1,
    explanation: "Wellhead adalah struktur di permukaan sumur yang menahan tekanan reservoir, menyegel anulus, dan menjadi titik pemasangan peralatan pengeboran maupun produksi (termasuk Christmas tree). Seperti 'keran utama' di kepala pipa air dari sumber bawah tanah."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi BOP (Blowout Preventer) saat pengeboran?",
    hint: "Namanya sendiri sudah menjelaskan fungsi 'mencegah' sesuatu yang berbahaya.",
    options: ["Mempercepat laju pengeboran", "Menutup sumur secara darurat untuk mencegah semburan liar (blowout) fluida/gas bertekanan tinggi", "Mengukur volume produksi harian", "Mendinginkan mata bor (drill bit)"],
    correctIndex: 1,
    explanation: "BOP adalah rangkaian valve besar di kepala sumur yang dapat menutup sumur secara cepat bila tekanan reservoir tak terkendali (kick), mencegah blowout. Analoginya seperti rem darurat pada mobil — jarang dipakai, tapi vital saat keadaan kritis."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa itu 'Christmas tree' dalam operasi produksi sumur?",
    hint: "Namanya unik karena bentuk susunan valve-nya menyerupai cabang pohon.",
    options: ["Pohon asli yang ditanam di lokasi sumur sebagai penanda", "Susunan valve di atas wellhead yang mengatur dan mengontrol aliran produksi dari sumur", "Alat ukur kedalaman sumur", "Sistem pendingin pada kompresor gas"],
    correctIndex: 1,
    explanation: "Christmas tree adalah rangkaian valve di atas wellhead yang mengontrol aliran fluida produksi, memungkinkan penutupan sumur, dan memfasilitasi workover. Bisa berupa surface tree (di platform) atau subsea tree (di dasar laut, dikendalikan jarak jauh)."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi 'manifold' pada fasilitas produksi?",
    hint: "Bayangkan banyak pipa kecil yang harus digabung jadi satu jalur besar.",
    options: ["Mengubah gas menjadi cairan", "Menggabungkan aliran dari beberapa sumur ke dalam satu jaringan pengumpul sebelum diproses lebih lanjut", "Mengukur tekanan reservoir", "Menyaring partikel padat dari minyak"],
    correctIndex: 1,
    explanation: "Manifold mengumpulkan aliran dari berbagai sumur individual menjadi satu jaringan terpadu menuju fasilitas pemrosesan (separator). Seperti pertigaan pipa air yang menyatukan beberapa sumber sebelum masuk ke tangki utama."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi utama 'separator' tiga fasa di fasilitas produksi?",
    hint: "Fluida dari sumur biasanya bukan minyak murni — ada campuran lain.",
    options: ["Memisahkan minyak, gas, dan air dari aliran produksi mentah berdasarkan perbedaan densitas", "Mengompres gas untuk dikirim ke pipeline", "Mencampur bahan kimia ke dalam minyak", "Mengukur API gravity minyak"],
    correctIndex: 0,
    explanation: "Separator memanfaatkan perbedaan densitas (gravity separation) untuk memisahkan campuran minyak, gas, dan air yang keluar dari sumur menjadi tiga aliran terpisah, layaknya minyak dan air yang dikocok lalu didiamkan akan terpisah sendiri berdasarkan berat jenisnya."
  },
  {
    level: "dasar", type: "teori",
    question: "Mengapa gas alam dicairkan menjadi LNG sebelum dikirim ke pasar yang jauh?",
    hint: "Bandingkan ukuran gas dalam bentuk gas vs bentuk cair.",
    options: ["Agar lebih mudah terbakar", "Karena volume gas menyusut drastis (~600x) saat dicairkan pada -162°C, sehingga jauh lebih efisien diangkut tanpa pipa", "Agar kandungan energinya bertambah", "Karena gas cair lebih murah diproduksi"],
    correctIndex: 1,
    explanation: "Pada suhu sekitar -162°C, gas alam mencair dan volumenya menyusut sekitar 600 kali, sehingga jauh lebih ekonomis diangkut kapal tanker ke pasar yang tak terjangkau pipa. Seperti memadatkan baju dalam koper vacuum agar muat lebih banyak dalam ruang terbatas."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa itu NGL (Natural Gas Liquids)?",
    hint: "Ini adalah komponen 'cair' yang ikut terbawa dalam aliran gas alam mentah.",
    options: ["Air formasi yang terbawa bersama gas", "Komponen hidrokarbon cair (seperti propana, butana) yang dipisahkan dari gas alam mentah sebagai bahan baku petrokimia", "Lumpur pengeboran berbasis minyak", "Residu aspal dari distilasi"],
    correctIndex: 1,
    explanation: "NGL adalah hidrokarbon ringan (etana, propana, butana, kondensat) yang ikut terbawa dalam gas alam mentah dan dipisahkan di fasilitas pemrosesan gas, kemudian menjadi bahan baku petrokimia atau LPG bernilai ekonomis tinggi."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi 'tank farm' dalam rantai midstream?",
    hint: "Sebelum minyak diangkut lebih jauh, ia perlu 'menunggu' di suatu tempat.",
    options: ["Tempat pengeboran sumur eksplorasi", "Fasilitas penyimpanan sementara minyak mentah dalam tangki sebelum diangkut lebih lanjut atau diolah", "Tempat pencampuran katalis di kilang", "Laboratorium uji kualitas BBM"],
    correctIndex: 1,
    explanation: "Tank farm adalah kumpulan tangki penyimpanan besar yang menampung crude oil sementara, menyeimbangkan pasokan dan permintaan antara titik produksi, transportasi, dan pengolahan — seperti gudang stok sebelum barang dikirim ke distributor."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa inti dari proses 'distilasi fraksional' pada distilasi minyak mentah di kilang?",
    hint: "Proses ini memanfaatkan perbedaan satu sifat fisik utama dari masing-masing komponen.",
    options: ["Memisahkan komponen hidrokarbon berdasarkan perbedaan titik didihnya", "Menambahkan katalis untuk membentuk molekul baru", "Mendinginkan minyak hingga membeku", "Menyaring partikel padat secara mekanis"],
    correctIndex: 0,
    explanation: "Distilasi fraksional memanaskan crude oil sehingga komponen-komponennya menguap dan terkondensasi pada suhu berbeda sesuai titik didihnya, lalu dipisahkan di berbagai 'tray' menara distilasi — mirip menyaring campuran berdasarkan siapa yang 'menguap' lebih dulu saat dipanaskan."
  },
  {
    level: "dasar", type: "teori",
    question: "Manakah yang termasuk produk utama hasil downstream dengan volume terbesar?",
    hint: "Pikirkan dua produk yang paling sering kita lihat di SPBU.",
    options: ["Aspal dan lilin parafin", "Bensin (gasoline) dan minyak diesel/fuel oil", "Sulfur dan helium", "Pelumas dan grease"],
    correctIndex: 1,
    explanation: "Gasoline dan fuel oil/diesel adalah produk dengan volume terbesar dari hasil pengolahan downstream, mengingat permintaan transportasi global yang sangat besar dibandingkan produk turunan lain seperti pelumas atau aspal."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa yang dimaksud dengan 'custody transfer' dalam konteks metering migas?",
    hint: "Ini berkaitan dengan perpindahan kepemilikan yang sah secara legal/komersial.",
    options: ["Perpindahan karyawan antar perusahaan migas", "Pengukuran resmi volume/kualitas minyak atau gas saat kepemilikannya berpindah dari satu pihak ke pihak lain (misal kontraktor ke pembeli)", "Proses sertifikasi keselamatan pekerja baru", "Pemindahan lokasi kantor pusat perusahaan"],
    correctIndex: 1,
    explanation: "Custody transfer adalah titik pengukuran resmi (umumnya dengan metering system bersertifikasi) saat hak kepemilikan minyak/gas berpindah, misalnya dari produsen ke pembeli — akurasinya krusial karena menjadi dasar pembayaran komersial."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa perbedaan utama antara rig pengeboran 'onshore' dan 'offshore'?",
    hint: "Perbedaan paling mendasar terletak pada lokasi operasinya.",
    options: ["Onshore hanya bisa mengebor sumur vertikal, offshore hanya horizontal", "Onshore beroperasi di darat dengan akses lebih mudah, offshore beroperasi di laut dan butuh struktur penopang (platform/rig terapung) serta logistik lebih kompleks", "Onshore tidak memerlukan BOP, offshore memerlukan", "Tidak ada perbedaan signifikan"],
    correctIndex: 1,
    explanation: "Rig onshore dapat diakses lewat jalan darat dengan logistik lebih sederhana, sedangkan rig offshore butuh platform tetap, jack-up rig, semi-submersible, atau drillship untuk menopang operasi di laut, dengan tantangan logistik, cuaca, dan biaya yang jauh lebih tinggi."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa yang dimaksud dengan 'workover' pada sumur produksi?",
    hint: "Ini adalah aktivitas perbaikan, bukan pengeboran sumur baru.",
    options: ["Pengeboran sumur eksplorasi baru", "Intervensi/perbaikan pada sumur yang sudah ada untuk memulihkan atau meningkatkan produksi", "Survei seismik 3D", "Pembangunan kilang baru"],
    correctIndex: 1,
    explanation: "Workover adalah operasi intervensi sumur yang sudah berproduksi — misalnya mengganti peralatan bawah permukaan, stimulasi, atau perbaikan — untuk memulihkan/meningkatkan laju produksi, tanpa perlu mengebor sumur baru."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa perbedaan 'dry completion' dan 'subsea completion'?",
    hint: "Perhatikan di mana wellhead dan Christmas tree-nya berada.",
    options: ["Dry completion dilakukan di darat/platform (wellhead di atas), subsea completion wellhead-nya berada di dasar laut dan dikendalikan dari jauh", "Dry completion hanya untuk gas, subsea hanya untuk minyak", "Tidak ada perbedaan, hanya istilah berbeda", "Dry completion memerlukan kapal selam khusus"],
    correctIndex: 0,
    explanation: "Pada dry completion, wellhead dan Christmas tree berada di platform/permukaan yang kering, mudah diakses langsung. Pada subsea completion, semuanya berada di dasar laut dan dioperasikan/dipantau secara remote — umum untuk sumur laut dalam."
  },
  {
    level: "dasar", type: "teori",
    question: "Sebagai sarjana Teknik Mesin, peralatan mana di industri oil & gas yang paling relevan dengan latar belakangmu?",
    hint: "Pikirkan peralatan yang melibatkan aliran fluida, panas, dan mekanika — bukan analisis geologi.",
    options: ["Survei seismik dan interpretasi log sumur", "Pompa, kompresor, turbin, heat exchanger, dan boiler", "Analisis kandungan kimia reservoir", "Negosiasi kontrak PSC"],
    correctIndex: 1,
    explanation: "Insinyur mesin di industri migas umumnya berurusan dengan rotating equipment (pompa, kompresor, turbin), peralatan perpindahan panas (heat exchanger, boiler), serta sistem perpipaan dan struktur mekanis — sejalan dengan fondasi termodinamika, mekanika fluida, dan mekanika material dari studi Teknik Mesin."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi utama 'compressor station' pada jaringan pipa gas di sektor midstream?",
    hint: "Gas yang dialirkan jarak jauh lewat pipa kehilangan tekanan seiring jarak.",
    options: ["Mendinginkan gas agar mencair menjadi LNG", "Menaikkan kembali tekanan gas yang turun akibat gesekan pipa, agar gas tetap bisa mengalir jauh", "Menghilangkan kandungan sulfur dari gas", "Mengukur volume gas untuk custody transfer"],
    correctIndex: 1,
    explanation: "Sepanjang pipa, tekanan gas turun akibat friksi/gesekan dengan dinding pipa. Compressor station ditempatkan secara periodik untuk menaikkan kembali tekanan gas agar tetap mengalir efisien hingga tujuan jauh — mirip pompa booster pada jaringan air bertekanan panjang."
  },
  {
    level: "dasar", type: "teori",
    question: "Apa fungsi 'pigging' (penggunaan robotic pig) pada pipeline?",
    hint: "Alat ini bergerak di dalam pipa, bukan di luar.",
    options: ["Mengebor lubang baru pada pipa", "Membersihkan bagian dalam pipa dan mendeteksi korosi/kebocoran tanpa harus membongkar pipa", "Menambahkan tekanan gas ke dalam pipa", "Mengelas sambungan pipa yang bocor"],
    correctIndex: 1,
    explanation: "Pig adalah alat yang diluncurkan masuk ke dalam pipa untuk membersihkan endapan, memeriksa ketebalan dinding pipa (deteksi korosi), atau memantau kondisi internal pipa — pendekatan inspeksi tanpa harus menggali/membongkar pipa yang panjangnya bisa ratusan kilometer."
  },

  // ===================== DASAR — KUANTITATIF (20) =====================
  {
    level: "dasar", type: "kuantitatif",
    question: "1 barel minyak setara dengan berapa liter (dibulatkan)?",
    hint: "Satuan barel adalah satuan volume khas industri migas, bukan satuan SI.",
    options: ["100 liter", "159 liter", "200 liter", "42 liter"],
    correctIndex: 1,
    explanation: "1 barel (bbl) = 158,987 liter ≈ 159 liter. Angka 42 yang sering disebut adalah jumlah 'galon AS' per barel (42 US gallon), bukan liter — sering tertukar oleh pemula."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah minyak memiliki specific gravity (SG) 0,85. Berapa perkiraan API gravity-nya menggunakan rumus API = (141,5/SG) − 131,5?",
    hint: "Masukkan langsung SG=0,85 ke rumus yang sudah diberikan, lalu hitung bertahap.",
    options: ["Sekitar 25 °API", "Sekitar 35 °API", "Sekitar 45 °API", "Sekitar 15 °API"],
    correctIndex: 1,
    explanation: "API = (141,5 / 0,85) − 131,5 = 166,5 − 131,5 = 35 °API. Nilai ini tergolong minyak ringan (light crude), karena umumnya minyak dengan API > 31,1° dikategorikan ringan."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah sumur memproduksi 500 barel minyak per hari (bopd) dengan GOR 600 scf/bbl. Berapa produksi gas hariannya?",
    hint: "GOR berarti 'gas-oil ratio' — kalikan langsung dengan produksi minyak.",
    options: ["300.000 scf/hari (300 Mscf/hari)", "500.000 scf/hari", "600 scf/hari", "1.100 scf/hari"],
    correctIndex: 0,
    explanation: "Produksi gas = bopd × GOR = 500 bbl/hari × 600 scf/bbl = 300.000 scf/hari = 300 Mscf/hari. GOR menyatakan berapa scf gas yang ikut terproduksi untuk setiap barel minyak."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Tekanan hidrostatik kolom fluida dihitung dengan P = ρ·g·h. Jika densitas brine ρ=1050 kg/m³ dan kedalaman h=2000 m, berapa tekanan hidrostatik (g≈9,81 m/s², dibulatkan ke MPa)?",
    hint: "Kalikan ketiga nilai, lalu ubah hasil dari Pa menjadi MPa (bagi 1.000.000).",
    options: ["≈ 10,3 MPa", "≈ 20,6 MPa", "≈ 1,03 MPa", "≈ 103 MPa"],
    correctIndex: 1,
    explanation: "P = 1050 × 9,81 × 2000 = 20.601.000 Pa ≈ 20,6 MPa. Tekanan hidrostatik inilah yang menjadi acuan utama dalam mendesain berat lumpur pengeboran agar sumur tidak 'kick' maupun 'lost circulation'."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah perusahaan menjual 10.000 bbl minyak per hari dengan harga $70/bbl. Berapa pendapatan kotor (gross revenue) hariannya?",
    hint: "Ini hanya perkalian sederhana antara volume dan harga satuan.",
    options: ["$70.000", "$700.000", "$7.000.000", "$70.000.000"],
    correctIndex: 1,
    explanation: "Revenue = 10.000 bbl × $70/bbl = $700.000 per hari. Ini adalah gross revenue sebelum dikurangi biaya operasi, cost recovery, atau bagi hasil dengan negara (dalam konteks PSC)."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "1 ton metrik minyak mentah setara dengan kira-kira berapa barel (asumsi rata-rata industri ≈ 7,33 bbl/ton)?",
    hint: "Gunakan langsung faktor konversi yang diberikan di soal — kalikan dengan jumlah ton.",
    options: ["Sekitar 1 bbl", "Sekitar 7,33 bbl", "Sekitar 42 bbl", "Sekitar 159 bbl"],
    correctIndex: 1,
    explanation: "Faktor konversi ton-ke-barel bervariasi tergantung densitas minyak, namun rata-rata industri sering memakai ≈7,33 bbl/ton untuk crude 'medium'. Jadi 1 ton ≈ 7,33 bbl, dan untuk volume lebih besar tinggal dikalikan."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Gas alam yang dicairkan menjadi LNG menyusut volumenya sekitar 600 kali. Jika sebuah tanker membawa 150.000 m³ LNG, berapa perkiraan volume setara dalam bentuk gas (pada kondisi standar)?",
    hint: "Kalikan volume LNG dengan faktor penyusutan 600 untuk mendapatkan volume gas aslinya.",
    options: ["≈ 9 juta m³ gas", "≈ 90 juta m³ gas", "≈ 900.000 m³ gas", "≈ 150.000 m³ gas (sama saja)"],
    correctIndex: 1,
    explanation: "150.000 m³ × 600 ≈ 90.000.000 m³ (90 juta m³) gas pada kondisi standar. Inilah sebabnya LNG sangat efisien untuk transportasi energi jarak jauh dibanding mengangkut gas dalam bentuk aslinya."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Konversi tekanan: 1 psi setara dengan berapa kPa (dibulatkan)?",
    hint: "Ingat satuan psi (pound per square inch) jauh lebih kecil dari kPa.",
    options: ["≈ 0,1 kPa", "≈ 6,9 kPa", "≈ 69 kPa", "≈ 100 kPa"],
    correctIndex: 1,
    explanation: "1 psi ≈ 6,895 kPa. Konversi ini sering dipakai karena banyak standar industri migas (terutama Amerika) memakai psi, sementara perhitungan teknik banyak memakai satuan SI (kPa/MPa)."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah tangki silinder berdiameter 10 m dan tinggi cairan 5 m. Berapa kira-kira volume cairan di dalamnya (gunakan π≈3,14)?",
    hint: "Volume silinder = π × r² × tinggi. Jangan lupa radius adalah setengah diameter.",
    options: ["≈ 157 m³", "≈ 392,5 m³", "≈ 785 m³", "≈ 1570 m³"],
    correctIndex: 1,
    explanation: "r = 5 m. V = π × r² × h = 3,14 × 25 × 5 = 392,5 m³. Langkah pentingnya: radius dikuadratkan dulu (5²=25) sebelum dikalikan tinggi dan π."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Laju alir fluida dalam pipa dihitung Q = V × A. Jika kecepatan alir V=2 m/s dan luas penampang pipa A=0,05 m², berapa debit Q?",
    hint: "Ini perkalian langsung antara kecepatan dan luas penampang.",
    options: ["0,1 m³/s", "0,5 m³/s", "2,5 m³/s", "10 m³/s"],
    correctIndex: 0,
    explanation: "Q = V × A = 2 m/s × 0,05 m² = 0,1 m³/s. Prinsip ini (kontinuitas aliran) jadi dasar perhitungan sizing pipa, pompa, dan kompresor di seluruh rantai produksi hingga distribusi."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah tangki berkapasitas 50.000 bbl diisi dengan laju alir konstan 2.000 bbl/jam. Berapa lama waktu yang dibutuhkan untuk mengisi tangki penuh?",
    hint: "Bagi kapasitas total dengan laju pengisian per jam.",
    options: ["10 jam", "25 jam", "50 jam", "100 jam"],
    correctIndex: 1,
    explanation: "Waktu = Volume / Laju alir = 50.000 bbl / 2.000 bbl/jam = 25 jam. Perhitungan sederhana semacam ini penting untuk penjadwalan operasi loading/unloading di tank farm maupun terminal ekspor."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Daya hidraulik pompa secara sederhana didekati P = ρ × g × Q × h. Jika ρ=1000 kg/m³, Q=0,01 m³/s, h=50 m, g≈10 m/s², berapa perkiraan daya (Watt)?",
    hint: "Kalikan semua angka secara berurutan: ρ, g, Q, lalu h.",
    options: ["500 W", "5.000 W", "50.000 W", "500.000 W"],
    correctIndex: 1,
    explanation: "P = 1000 × 10 × 0,01 × 50 = 5.000 W (5 kW). Rumus ini adalah pendekatan dasar daya hidraulik sebelum memperhitungkan efisiensi pompa aktual, yang akan menaikkan kebutuhan daya input motor."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah siklus termal sederhana menerima kalor 1000 kJ dan menghasilkan kerja 350 kJ. Berapa efisiensi termalnya?",
    hint: "Efisiensi = kerja keluaran dibagi kalor masuk, lalu ubah ke persen.",
    options: ["15%", "25%", "35%", "65%"],
    correctIndex: 2,
    explanation: "η = W/Q_in = 350/1000 = 0,35 = 35%. Efisiensi termal seperti ini relevan saat mengevaluasi performa boiler, turbin gas, atau mesin penggerak generator di fasilitas produksi migas."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Target produksi lapangan adalah 8.000 bopd, dan setiap sumur diperkirakan mampu menghasilkan rata-rata 400 bopd. Berapa minimal jumlah sumur produksi yang dibutuhkan?",
    hint: "Bagi target total produksi dengan kapasitas per sumur.",
    options: ["10 sumur", "20 sumur", "40 sumur", "80 sumur"],
    correctIndex: 1,
    explanation: "Jumlah sumur = 8.000 / 400 = 20 sumur. Pada praktiknya jumlah aktual biasanya ditambah margin karena variasi performa sumur dan kemungkinan downtime/workover."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Jika API gravity suatu minyak adalah 30°, berapa perkiraan specific gravity-nya menggunakan rumus SG = 141,5 / (API + 131,5)?",
    hint: "Masukkan API=30 ke dalam penyebut rumus, lalu bagi 141,5 dengan hasilnya.",
    options: ["≈ 0,70", "≈ 0,88", "≈ 0,95", "≈ 1,05"],
    correctIndex: 1,
    explanation: "SG = 141,5 / (30 + 131,5) = 141,5 / 161,5 ≈ 0,876 ≈ 0,88. Rumus API-SG ini adalah kebalikan dari rumus API gravity dan keduanya saling melengkapi untuk karakterisasi minyak mentah."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Pada kondisi standar, 1 MMscf (juta standard cubic feet) gas setara kira-kira berapa m³ (1 ft³ ≈ 0,0283 m³)?",
    hint: "Kalikan 1.000.000 ft³ dengan faktor konversi ft³-ke-m³ yang diberikan.",
    options: ["≈ 2.830 m³", "≈ 28.300 m³", "≈ 283.000 m³", "≈ 2.830.000 m³"],
    correctIndex: 1,
    explanation: "1 MMscf = 1.000.000 ft³ × 0,0283 m³/ft³ ≈ 28.300 m³. Konversi satuan seperti ini umum dilakukan karena standar Amerika (scf) dan standar SI (m³) sama-sama dipakai di industri gas global."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah proyek investasi tahun ini mengeluarkan biaya $10 juta dan diperkirakan menghasilkan kas masuk $12 juta pada tahun yang sama (sederhana, tanpa discount rate). Berapa net cash flow proyek tersebut?",
    hint: "Ini hanya selisih antara kas masuk dan kas keluar.",
    options: ["$2 juta (positif)", "$22 juta", "-$2 juta (negatif)", "$0"],
    correctIndex: 0,
    explanation: "Net cash flow = Kas masuk − Kas keluar = $12 juta − $10 juta = +$2 juta. Pada analisis NPV riil, nilai ini masih perlu di-discount ke present value bila terjadi pada tahun-tahun berbeda."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Biaya produksi per barel adalah $25, dan harga jual minyak saat ini $40/bbl. Berapa margin keuntungan per barel sebelum pajak?",
    hint: "Margin = harga jual dikurangi biaya produksi per satuan.",
    options: ["$10/bbl", "$15/bbl", "$25/bbl", "$40/bbl"],
    correctIndex: 1,
    explanation: "Margin = $40 − $25 = $15/bbl. Konsep 'break-even price' terkait erat dengan ini: jika harga pasar jatuh mendekati $25/bbl, margin akan menipis dan kelayakan ekonomi lapangan perlu dievaluasi ulang."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah pig dikirim melalui pipa dengan kecepatan rata-rata 3 m/s selama 2 jam. Berapa perkiraan panjang pipa yang telah diinspeksi pig tersebut?",
    hint: "Ubah waktu ke detik dahulu, lalu kalikan dengan kecepatan (jarak = kecepatan × waktu).",
    options: ["6 km", "10,8 km", "21,6 km", "36 km"],
    correctIndex: 2,
    explanation: "2 jam = 7200 detik. Jarak = v × t = 3 m/s × 7200 s = 21.600 m = 21,6 km. Data semacam ini dipakai operator pipeline untuk menjadwalkan dan memverifikasi cakupan inspeksi pigging."
  },
  {
    level: "dasar", type: "kuantitatif",
    question: "Sebuah perusahaan migas berhasil menekan konsumsi bahan bakar boiler dari 1000 liter/hari menjadi 850 liter/hari melalui program efisiensi energi. Berapa persen penghematannya?",
    hint: "Hitung selisih konsumsi, lalu bagi dengan konsumsi awal dan ubah ke persen.",
    options: ["10%", "15%", "20%", "85%"],
    correctIndex: 1,
    explanation: "Penghematan = (1000 − 850)/1000 × 100% = 150/1000 × 100% = 15%. Program efisiensi energi seperti ini umum dievaluasi memakai metrik persentase penghematan terhadap baseline konsumsi."
  },

  // ===================== MENENGAH — TEORI (20) =====================
  {
    level: "menengah", type: "teori",
    question: "Apa yang dilakukan unit pemrosesan gas (gas processing plant) terhadap gas alam mentah?",
    hint: "Gas mentah dari sumur masih 'kotor' — banyak kandungan yang harus dibuang dulu.",
    options: ["Menambahkan oktan agar setara bensin", "Menghilangkan uap air, CO2, N2, dan H2S, serta mengekstrak NGL sebelum gas dikirim ke pipeline", "Mewarnai gas agar mudah dideteksi kebocoran", "Mengubah gas menjadi minyak mentah sintetis"],
    correctIndex: 1,
    explanation: "Gas mentah mengandung pengotor (H2O, CO2, H2S, N2) yang harus dihilangkan agar gas memenuhi spesifikasi pipeline dan tidak korosif, sekaligus NGL berharga (propana, butana) diekstrak sebagai produk tersendiri."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa perbedaan utama pompa sentrifugal dan pompa reciprocating (positive displacement)?",
    hint: "Perhatikan bagaimana masing-masing memindahkan fluida — secara kontinu berputar atau secara 'dorongan' bertahap.",
    options: ["Sentrifugal menggunakan piston bergerak maju-mundur, reciprocating menggunakan impeller berputar", "Sentrifugal memindahkan fluida lewat gaya sentrifugal impeller berputar (cocok flow tinggi, head rendah-menengah); reciprocating memindahkan fluida lewat piston/plunger (cocok head tinggi, flow presisi)", "Keduanya identik, hanya beda merek", "Sentrifugal hanya untuk gas, reciprocating hanya untuk cairan"],
    correctIndex: 1,
    explanation: "Pompa sentrifugal mengandalkan gaya sentrifugal dari impeller berputar — cocok untuk flow besar dengan head sedang. Pompa reciprocating memindahkan volume fluida secara positif lewat piston/plunger — cocok untuk tekanan tinggi dan kebutuhan flow presisi/konstan, misal injeksi kimia."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa itu kavitasi pada pompa, dan mengapa NPSH (Net Positive Suction Head) penting untuk mencegahnya?",
    hint: "Kavitasi berkaitan dengan tekanan fluida yang turun terlalu rendah di sisi suction pompa.",
    options: ["Kavitasi adalah korosi logam akibat fluida asam; NPSH mengukur ketahanan korosi", "Kavitasi terjadi saat tekanan fluida di suction turun di bawah tekanan uapnya sehingga terbentuk gelembung yang pecah merusak impeller; NPSH harus dijaga di atas batas minimum agar tidak terjadi kavitasi", "Kavitasi adalah getaran motor pompa; NPSH mengukur kecepatan putaran motor", "Kavitasi hanya terjadi pada pompa gas, tidak pada pompa cairan"],
    correctIndex: 1,
    explanation: "Saat tekanan lokal di sisi suction turun di bawah tekanan uap fluida, terbentuk gelembung uap yang kemudian pecah (collapse) di dalam pompa, merusak impeller secara erosif. NPSH available harus selalu lebih besar dari NPSH required pompa untuk mencegah fenomena ini."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa fungsi heat exchanger jenis shell & tube di fasilitas pemrosesan migas?",
    hint: "Alat ini bekerja tanpa mencampur dua fluida secara langsung.",
    options: ["Memisahkan minyak dan air berdasarkan densitas", "Memindahkan panas antara dua fluida (misal crude oil panas dan air pendingin) tanpa kedua fluida tersebut bercampur langsung", "Menambah tekanan fluida proses", "Mengukur laju alir fluida secara akurat"],
    correctIndex: 1,
    explanation: "Heat exchanger shell & tube memungkinkan perpindahan panas antara dua aliran fluida yang dipisahkan oleh dinding tube, misalnya untuk mendinginkan produk panas dari kolom distilasi atau memanaskan umpan proses — tanpa kontaminasi antar fluida."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa peran boiler dalam fasilitas produksi atau pengolahan migas?",
    hint: "Alat ini menghasilkan satu bentuk energi yang banyak dipakai sebagai sumber tenaga proses.",
    options: ["Menyimpan gas bertekanan tinggi", "Menghasilkan steam (uap panas) yang digunakan sebagai sumber panas proses, penggerak turbin, atau injeksi steam pada thermal EOR", "Mendinginkan air formasi sebelum dibuang", "Mengukur kandungan sulfur dalam minyak"],
    correctIndex: 1,
    explanation: "Boiler memanaskan air menjadi steam bertekanan, yang digunakan sebagai sumber panas proses (misal di kolom distilasi), penggerak steam turbine, atau bahkan diinjeksikan langsung ke reservoir pada metode thermal EOR untuk minyak berat."
  },
  {
    level: "menengah", type: "teori",
    question: "Mengapa pemilihan material tahan korosi (corrosion resistant alloy) penting pada 'sour service' (fluida mengandung H2S)?",
    hint: "H2S bersifat sangat korosif dan dapat menyebabkan kegagalan material tertentu secara spesifik.",
    options: ["Karena H2S membuat fluida lebih kental sehingga butuh pompa lebih kuat", "Karena H2S dapat menyebabkan sulfide stress cracking pada baja karbon biasa, sehingga diperlukan material yang lebih tahan (sesuai standar seperti NACE MR0175)", "Karena H2S menyebabkan material menjadi lebih ringan", "H2S tidak berdampak pada pemilihan material, hanya berdampak pada bau"],
    correctIndex: 1,
    explanation: "H2S dapat memicu sulfide stress cracking (SSC) pada baja karbon dengan kekerasan tinggi, menyebabkan kegagalan getas mendadak. Standar seperti NACE MR0175 mengatur pemilihan material yang tahan terhadap lingkungan sour service ini."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa perbedaan utama 'catalytic cracking' dan 'hydrocracking' di kilang?",
    hint: "Perhatikan apakah ada tambahan gas hidrogen dalam prosesnya.",
    options: ["Catalytic cracking memecah molekul besar dengan katalis pada suhu tinggi tanpa hidrogen tambahan; hydrocracking memecah molekul dengan bantuan katalis DAN hidrogen bertekanan tinggi, menghasilkan produk lebih bersih/jenuh", "Keduanya proses yang sama persis", "Catalytic cracking hanya untuk gas alam, hydrocracking hanya untuk crude oil", "Hydrocracking tidak memerlukan katalis sama sekali"],
    correctIndex: 0,
    explanation: "Catalytic cracking (FCC) memecah fraksi berat menjadi fraksi ringan bernilai tinggi (bensin) dengan katalis pada suhu tinggi. Hydrocracking melakukan hal serupa namun dengan tambahan hidrogen bertekanan, menghasilkan produk yang lebih jenuh, bersih (rendah sulfur/aromatik), cocok untuk diesel/avtur berkualitas tinggi."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa tujuan utama proses 'reforming' (catalytic reforming) di kilang?",
    hint: "Proses ini bukan untuk memecah molekul, melainkan mengubah strukturnya.",
    options: ["Memecah molekul besar menjadi sangat kecil seperti metana", "Mengubah struktur molekul hidrokarbon rantai lurus menjadi struktur aromatik/bercabang untuk meningkatkan angka oktan bensin", "Menghilangkan seluruh kandungan karbon dari minyak", "Mendinginkan produk distilasi hingga membeku"],
    correctIndex: 1,
    explanation: "Catalytic reforming mengubah molekul naphtha rantai lurus (oktan rendah) menjadi struktur aromatik/bercabang (oktan tinggi) tanpa banyak mengubah jumlah atom karbon — menghasilkan komponen blending bensin beroktan tinggi."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa yang ditunjukkan oleh 'Productivity Index' (PI) suatu sumur?",
    hint: "PI menghubungkan dua variabel: berapa banyak fluida yang mengalir relatif terhadap seberapa besar tekanan yang 'didorong'.",
    options: ["Berapa lama sumur tersebut sudah berproduksi", "Kemampuan sumur menghasilkan fluida per satuan penurunan tekanan (drawdown) — PI tinggi berarti sumur lebih produktif untuk drawdown yang sama", "Kedalaman total sumur dalam meter", "Jumlah pekerja yang dibutuhkan mengoperasikan sumur"],
    correctIndex: 1,
    explanation: "PI = Q / (Pr − Pwf), yaitu rasio laju produksi terhadap penurunan tekanan (drawdown). Sumur dengan PI lebih tinggi mampu menghasilkan lebih banyak fluida untuk drawdown yang sama — seperti keran yang mengalirkan air lebih banyak meski bukaannya sama."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa fungsi analisis 'decline curve' (kurva Arps) dalam manajemen produksi sumur?",
    hint: "Analisis ini melihat tren historis untuk memproyeksikan sesuatu di masa depan.",
    options: ["Memprediksi cuaca di lokasi sumur", "Memodelkan dan memproyeksikan penurunan laju produksi sumur dari waktu ke waktu untuk mengestimasi cadangan dan sisa umur produksi", "Menentukan kedalaman optimal pengeboran sumur baru", "Mengukur kekuatan material casing sumur"],
    correctIndex: 1,
    explanation: "Decline curve analysis (model Arps: eksponensial, hiperbolik, harmonik) memanfaatkan data historis laju produksi untuk memproyeksikan produksi masa depan, mengestimasi recoverable reserves, dan menentukan economic limit suatu sumur."
  },
  {
    level: "menengah", type: "teori",
    question: "Bagaimana 'waterflooding' bekerja sebagai metode secondary recovery?",
    hint: "Metode ini menambahkan sesuatu ke dalam reservoir untuk 'mendorong' minyak.",
    options: ["Menyemprotkan air ke permukaan sumur untuk mendinginkan peralatan", "Menginjeksikan air ke reservoir melalui sumur injeksi untuk mendorong/menyapu minyak tersisa menuju sumur produksi, mempertahankan tekanan reservoir", "Mencuci pasir formasi agar minyak lebih mudah mengalir", "Mengganti air formasi dengan minyak sintetis"],
    correctIndex: 1,
    explanation: "Waterflooding menginjeksikan air ke reservoir untuk menjaga tekanan reservoir dan secara fisik mendorong (sweep) minyak yang tersisa menuju sumur produksi, meningkatkan recovery factor di atas yang dicapai natural depletion saja (primary recovery)."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa yang dimaksud dengan 'skin factor' atau formation damage pada sumur?",
    hint: "Ini terjadi di zona dekat lubang sumur, bukan di seluruh reservoir.",
    options: ["Kerusakan estetika pada casing sumur", "Penyumbatan/kerusakan permeabilitas di zona dekat lubang sumur (akibat lumpur pengeboran, scale, dll) yang menghambat aliran fluida masuk ke sumur", "Lapisan pelindung luar pipa produksi", "Tingkat ketebalan cat anti-korosi pada wellhead"],
    correctIndex: 1,
    explanation: "Skin factor positif menandakan formation damage di sekitar lubang sumur (akibat invasi lumpur, scale, parafin, dll) yang menurunkan permeabilitas efektif dan mengurangi produktivitas sumur — bisa diperbaiki lewat stimulasi seperti acidizing."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa perbedaan operasional utama antara Christmas tree subsea dan surface?",
    hint: "Pertimbangkan bagaimana operator mengakses dan mengendalikan valve-nya sehari-hari.",
    options: ["Subsea tree dikendalikan dan dipantau secara remote dari permukaan/platform (lewat umbilical/ROV), sedangkan surface tree dapat diakses dan dioperasikan langsung oleh teknisi di lokasi", "Subsea tree hanya dipakai untuk sumur gas, surface tree hanya untuk minyak", "Tidak ada perbedaan operasional, hanya berbeda warna cat", "Surface tree memerlukan kapal selam untuk perawatan rutin"],
    correctIndex: 0,
    explanation: "Subsea tree berada di dasar laut dan dioperasikan/dipantau secara remote lewat sistem kontrol umbilical dan kadang memerlukan ROV (remotely operated vehicle) untuk intervensi, sementara surface tree dapat langsung diakses teknisi sehingga perawatannya relatif lebih mudah."
  },
  {
    level: "menengah", type: "teori",
    question: "Mengapa separator tiga fasa biasanya didesain dengan waktu tinggal (retention time) tertentu?",
    hint: "Pemisahan gravitasi membutuhkan waktu, bukan terjadi instan.",
    options: ["Agar fluida sempat dipanaskan hingga mendidih", "Agar tersedia cukup waktu bagi gas, minyak, dan air untuk terpisah berdasarkan perbedaan densitas sebelum keluar dari separator", "Agar tekanan di dalam separator terus meningkat", "Agar bahan kimia korosi dapat menguap sepenuhnya"],
    correctIndex: 1,
    explanation: "Pemisahan gravitasi butuh waktu agar droplet minyak/air dan gelembung gas memiliki kesempatan naik/turun mencapai fasa masing-masing. Retention time yang terlalu singkat menyebabkan carry-over (gas terbawa minyak, atau minyak terbawa gas), menurunkan efisiensi pemisahan."
  },
  {
    level: "menengah", type: "teori",
    question: "Mengapa akurasi metering system untuk custody transfer sangat ketat diatur dan diaudit?",
    hint: "Pikirkan konsekuensi finansial langsung dari kesalahan pengukuran kecil sekalipun.",
    options: ["Karena hanya formalitas administratif tanpa dampak nyata", "Karena kesalahan pengukuran sekecil apa pun langsung berdampak pada nilai transaksi komersial dan pembagian hasil antar pihak (kontraktor, negara, pembeli)", "Karena metering system tidak memiliki standar internasional", "Karena alat ukur custody transfer tidak bisa dikalibrasi"],
    correctIndex: 1,
    explanation: "Volume yang tercatat di titik custody transfer menjadi dasar langsung pembayaran dan pembagian hasil (misal cost recovery dan profit split dalam PSC), sehingga akurasi metering diatur ketat lewat standar dan kalibrasi berkala untuk menghindari kerugian finansial salah satu pihak."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa fungsi terminal regasifikasi LNG di sisi penerima (importir)?",
    hint: "Proses ini adalah kebalikan dari apa yang terjadi di fasilitas ekspor LNG.",
    options: ["Mencairkan gas alam menjadi LNG untuk diekspor", "Mengubah LNG kembali menjadi gas (menguapkannya) agar dapat disalurkan ke jaringan pipa distribusi domestik", "Menyimpan minyak mentah sebelum diolah", "Memisahkan NGL dari gas alam mentah"],
    correctIndex: 1,
    explanation: "Terminal regasifikasi menguapkan kembali LNG yang diimpor (biasanya dengan heat exchanger memanfaatkan air laut atau pembakaran gas) menjadi gas alam bertekanan, untuk kemudian disalurkan lewat pipa distribusi ke konsumen domestik."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa yang dimaksud dengan 'tubing performance' atau vertical lift performance pada sumur produksi?",
    hint: "Ini menyangkut bagaimana fluida 'naik' dari dasar sumur ke permukaan melalui tubing.",
    options: ["Kekuatan tarik mekanis tubing terhadap beban casing", "Hubungan antara laju alir fluida dan tekanan yang dibutuhkan untuk mengangkutnya naik dari dasar sumur ke permukaan melalui tubing produksi", "Ketebalan dinding tubing yang dipakai", "Jumlah sambungan (joint) pada tubing"],
    correctIndex: 1,
    explanation: "Vertical Lift Performance (VLP) memodelkan bagaimana tekanan berkurang seiring fluida naik melalui tubing menuju permukaan (akibat gravitasi, friksi, dan slippage gas-liquid), yang dipadukan dengan Inflow Performance (IPR) sumur untuk menentukan titik operasi produksi alami sumur."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa fungsi PSV (Pressure Safety Valve) pada sistem proses/peralatan bertekanan?",
    hint: "Alat ini bekerja otomatis tanpa perlu campur tangan operator saat kondisi darurat.",
    options: ["Mengukur suhu fluida secara kontinu", "Melepaskan tekanan secara otomatis ke level aman ketika tekanan sistem melebihi batas desain, mencegah kegagalan/peledakan vessel atau pipa", "Menambah tekanan sistem saat operasi normal", "Mengontrol level cairan dalam separator"],
    correctIndex: 1,
    explanation: "PSV adalah perangkat safety yang membuka otomatis (biasanya berbasis spring-loaded) saat tekanan sistem melampaui set point, melepaskan fluida berlebih ke flare/relief system untuk mencegah overpressure yang dapat merusak/meledakkan peralatan."
  },
  {
    level: "menengah", type: "teori",
    question: "Mengapa banyak perusahaan migas besar menerapkan strategi integrasi vertikal (upstream-midstream-downstream)?",
    hint: "Pertimbangkan keuntungan mengendalikan seluruh rantai nilai, bukan hanya satu segmen.",
    options: ["Agar bisa fokus hanya pada satu sektor saja", "Untuk mengurangi risiko fluktuasi margin di satu sektor dengan mengamankan profit di sektor lain, serta mengoptimalkan rantai nilai dari hulu ke hilir secara terpadu", "Karena diwajibkan oleh hukum internasional", "Agar tidak perlu membayar pajak sama sekali"],
    correctIndex: 1,
    explanation: "Integrasi vertikal memungkinkan perusahaan menyeimbangkan profitabilitas: ketika margin upstream tertekan (harga minyak rendah), margin downstream/refining sering relatif lebih stabil, sehingga risiko volatilitas harga komoditas dapat terdiversifikasi di sepanjang rantai nilai."
  },
  {
    level: "menengah", type: "teori",
    question: "Apa perbedaan utama antara 'primary recovery', 'secondary recovery', dan 'tertiary recovery' (EOR)?",
    hint: "Ketiganya adalah tahapan berurutan saat energi alami reservoir mulai tidak cukup lagi.",
    options: ["Primary mengandalkan energi alami reservoir; secondary menambahkan injeksi air/gas untuk menjaga tekanan; tertiary (EOR) menggunakan metode lanjutan (kimia, termal, miscible gas) untuk mengambil minyak yang masih tersisa", "Ketiganya adalah istilah berbeda untuk proses yang sama", "Primary hanya untuk gas, secondary hanya untuk minyak, tertiary hanya untuk air", "Tertiary recovery selalu dilakukan sebelum primary recovery"],
    correctIndex: 0,
    explanation: "Primary recovery mengandalkan energi alami reservoir (tekanan, gas cap, gravity drainage). Secondary recovery menambah energi lewat injeksi air/gas (misal waterflooding) saat tekanan alami menurun. Tertiary recovery (EOR) memakai metode lebih canggih (kimia, termal/steam, CO2 miscible) untuk mengambil minyak yang masih terjebak setelah secondary recovery."
  },

  // ===================== MENENGAH — KUANTITATIF (20) =====================
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah pompa harus mengangkat fluida dengan beda elevasi statis 30 m, dan kehilangan head akibat friksi pipa diperkirakan 5 m. Berapa total head yang harus disediakan pompa?",
    hint: "Total head = head statis (elevasi) ditambah head losses akibat friksi.",
    options: ["25 m", "30 m", "35 m", "150 m"],
    correctIndex: 2,
    explanation: "Total head = head statis + head losses = 30 m + 5 m = 35 m. Pompa harus didesain untuk mengatasi total head ini, bukan hanya beda elevasi saja, agar fluida benar-benar mengalir sesuai target laju alir."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah kompresor menaikkan tekanan gas dari P1=2 bar menjadi P2=8 bar. Berapa rasio kompresi (compression ratio) yang harus ditangani kompresor tersebut?",
    hint: "Rasio kompresi = tekanan keluar dibagi tekanan masuk (gunakan tekanan absolut).",
    options: ["2", "4", "6", "8"],
    correctIndex: 1,
    explanation: "Rasio kompresi = P2/P1 = 8/2 = 4. Rasio ini penting untuk menentukan jumlah stage kompresi yang dibutuhkan — rasio yang terlalu tinggi dalam satu stage bisa menyebabkan suhu keluar terlalu panas dan stress mekanis berlebih."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah heat exchanger memanaskan fluida dengan laju alir massa 5 kg/s, kalor jenis Cp=2 kJ/kg·K, dari suhu 30°C menjadi 80°C. Berapa duty (kebutuhan panas) heat exchanger tersebut (Q = m·Cp·ΔT)?",
    hint: "Hitung dulu ΔT (selisih suhu akhir dan awal), lalu kalikan dengan m dan Cp.",
    options: ["250 kW", "500 kW", "800 kW", "1000 kW"],
    correctIndex: 1,
    explanation: "ΔT = 80−30 = 50°C(K). Q = m × Cp × ΔT = 5 kg/s × 2 kJ/kg·K × 50 K = 500 kJ/s = 500 kW. Nilai duty ini menjadi dasar sizing luas permukaan perpindahan panas pada heat exchanger."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah sumur tiba-tiba menunjukkan kenaikan GOR dari 600 scf/bbl menjadi 1800 scf/bbl dalam waktu singkat. Apa indikasi paling mungkin dari perubahan ini?",
    hint: "GOR naik tiga kali lipat — pikirkan sumber gas tambahan apa yang mendadak ikut terproduksi.",
    options: ["Sumur mengalami penurunan tekanan reservoir secara perlahan dan normal", "Kemungkinan terjadi gas breakthrough/coning dari gas cap, atau pelepasan gas terlarut berlebih akibat tekanan reservoir telah turun di bawah titik gelembung (bubble point)", "Sumur mulai memproduksi air dalam jumlah besar", "Tidak ada artinya, hanya kesalahan alat ukur"],
    correctIndex: 1,
    explanation: "Lonjakan GOR signifikan biasanya menandakan gas breakthrough dari gas cap, coning gas menuju sumur, atau tekanan reservoir telah turun di bawah bubble point sehingga gas terlarut mulai keluar dari larutan dalam jumlah besar — sinyal penting bagi reservoir engineer untuk mengevaluasi strategi produksi."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "OOIP (Original Oil In Place) suatu reservoir adalah 100 juta barel, dan cadangan yang dapat diambil (recoverable reserves) diperkirakan 35 juta barel. Berapa recovery factor reservoir tersebut?",
    hint: "Recovery factor = cadangan yang dapat diambil dibagi total minyak awal di tempat.",
    options: ["15%", "25%", "35%", "65%"],
    correctIndex: 2,
    explanation: "Recovery Factor = Recoverable Reserves / OOIP = 35/100 = 35%. Angka ini bervariasi tergantung jenis reservoir dan metode recovery — reservoir dengan EOR biasanya mencapai recovery factor lebih tinggi dibanding hanya primary recovery."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah minyak memiliki faktor volume formasi Bo=1,25 bbl/STB. Jika diproduksikan 1000 bbl dari reservoir (volume reservoir), berapa volume setara pada kondisi standar (STB) di permukaan?",
    hint: "Bo menyatakan volume di reservoir per volume di permukaan — bagi volume reservoir dengan Bo untuk mendapatkan volume STB.",
    options: ["625 STB", "800 STB", "1000 STB", "1250 STB"],
    correctIndex: 1,
    explanation: "STB = Volume reservoir / Bo = 1000 / 1,25 = 800 STB. Bo > 1 terjadi karena gas terlarut yang mengembang dalam minyak di kondisi reservoir menyusut (shrinkage) saat sampai ke permukaan — analoginya seperti soda yang kehilangan gelembung/volumenya setelah dibuka dari botol bertekanan."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah sumur memiliki skin factor +5 (formation damage), dan setelah dilakukan acidizing skin factor berkurang menjadi 0. Apa dampak paling mungkin terhadap produktivitas sumur tersebut?",
    hint: "Skin factor yang lebih rendah/mendekati nol berarti hambatan aliran di sekitar sumur berkurang.",
    options: ["Produktivitas sumur akan menurun drastis", "Produktivitas sumur akan meningkat karena hambatan aliran di sekitar lubang sumur berkurang, sehingga drawdown yang sama menghasilkan laju produksi lebih tinggi", "Tidak ada dampak apa pun terhadap produktivitas", "Sumur harus ditutup permanen"],
    correctIndex: 1,
    explanation: "Menurunkan skin factor dari +5 menjadi 0 berarti formation damage berkurang signifikan, sehingga Productivity Index efektif meningkat — sumur dapat menghasilkan laju produksi lebih tinggi pada drawdown yang sama setelah stimulasi seperti acidizing."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah reservoir memiliki luas area 5 km², ketebalan netral (net thickness) 20 m, porositas 25%, dan saturasi air (Sw) 30%. Berapa HCPV (Hydrocarbon Pore Volume) dalam m³? (HCPV = Area × h × φ × (1−Sw))",
    hint: "Ubah area ke m² dahulu (1 km² = 1.000.000 m²), lalu kalikan semua faktor secara berurutan.",
    options: ["8,75 juta m³", "17,5 juta m³", "25 juta m³", "35 juta m³"],
    correctIndex: 0,
    explanation: "Area = 5 × 1.000.000 = 5.000.000 m². HCPV = 5.000.000 × 20 × 0,25 × (1−0,3) = 5.000.000 × 20 × 0,25 × 0,7 = 17.500.000 m³ × 0,5 = 8.750.000 m³ ≈ 8,75 juta m³. Volume inilah yang menjadi dasar estimasi OOIP sebelum dikalikan faktor konversi Bo."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Dalam kontrak PSC, profit oil (setelah cost recovery) sebesar $20/bbl dibagi 70% untuk pemerintah dan 30% untuk kontraktor. Berapa bagian kontraktor per barel?",
    hint: "Kalikan total profit oil per barel dengan persentase bagian kontraktor.",
    options: ["$4/bbl", "$6/bbl", "$14/bbl", "$20/bbl"],
    correctIndex: 1,
    explanation: "Bagian kontraktor = 30% × $20/bbl = $6/bbl. Sisanya, $14/bbl (70%), menjadi bagian pemerintah — struktur bagi hasil semacam ini menjadi inti dari skema Production Sharing Contract (PSC/KKS) di Indonesia."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Produksi sumur tercatat 1000 bopd pada bulan ke-0 dan turun menjadi 850 bopd pada bulan ke-6. Dengan asumsi decline eksponensial sederhana, berapa perkiraan rata-rata decline rate per bulan?",
    hint: "Hitung total penurunan persentase selama 6 bulan, lalu bagi rata dengan jumlah bulan (pendekatan linier sederhana).",
    options: ["≈ 1,5%/bulan", "≈ 2,5%/bulan", "≈ 5%/bulan", "≈ 15%/bulan"],
    correctIndex: 1,
    explanation: "Penurunan total = (1000−850)/1000 = 15% selama 6 bulan. Rata-rata per bulan ≈ 15%/6 ≈ 2,5%/bulan (pendekatan linier sederhana; perhitungan Arps eksponensial sesungguhnya memakai logaritma, tapi hasil pendekatannya mendekati nilai ini)."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Dua skenario pengembangan lapangan memiliki biaya total berbeda untuk cadangan yang sama: Skenario A biaya $50 juta untuk 20 juta bbl cadangan, Skenario B biaya $60 juta untuk 18 juta bbl cadangan. Skenario mana yang lebih efisien dari sisi cost-per-barrel?",
    hint: "Hitung biaya per barel masing-masing skenario (biaya total dibagi cadangan), lalu bandingkan.",
    options: ["Skenario A ($2,5/bbl) lebih efisien dibanding Skenario B (≈$3,33/bbl)", "Skenario B lebih efisien", "Kedua skenario sama efisiennya", "Tidak dapat dibandingkan tanpa data harga jual"],
    correctIndex: 0,
    explanation: "Skenario A: $50 juta / 20 juta bbl = $2,5/bbl. Skenario B: $60 juta / 18 juta bbl ≈ $3,33/bbl. Skenario A lebih efisien dari sisi cost-per-barrel reserves, meski keputusan akhir tetap perlu mempertimbangkan faktor lain seperti risiko dan jadwal produksi."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah reservoir memiliki ketebalan kotor (gross thickness) 40 m dan ketebalan netto produktif (net thickness) 24 m. Berapa net-to-gross ratio reservoir tersebut?",
    hint: "Net-to-gross ratio = ketebalan netto dibagi ketebalan kotor.",
    options: ["40%", "50%", "60%", "75%"],
    correctIndex: 2,
    explanation: "Net-to-gross ratio = 24/40 = 0,6 = 60%. Rasio ini menunjukkan proporsi interval reservoir yang benar-benar produktif (memiliki porositas/permeabilitas memadai) dari total interval kotor yang teridentifikasi."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah program waterflood mencakup area 4 km² dengan pola sumur grid berjarak rata-rata 250 m × 250 m per sumur (luas pengaruh per sumur ≈ 0,0625 km²). Berapa perkiraan jumlah sumur (injeksi+produksi) yang dibutuhkan?",
    hint: "Bagi total luas area dengan luas pengaruh per sumur.",
    options: ["32 sumur", "48 sumur", "64 sumur", "80 sumur"],
    correctIndex: 2,
    explanation: "Jumlah sumur ≈ 4 km² / 0,0625 km² = 64 sumur. Estimasi ini menjadi dasar awal perencanaan pola waterflood (misalnya pola square atau line-drive) sebelum dioptimasi lebih lanjut dengan simulasi reservoir."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Pompa A memiliki Productivity Index (PI) 0,4 bbl/day/psi, sedangkan Pompa B (sumur lain) memiliki PI 0,5 bbl/day/psi, keduanya dioperasikan dengan drawdown yang sama 500 psi. Sumur mana yang menghasilkan laju produksi lebih tinggi, dan berapa selisihnya?",
    hint: "Hitung laju produksi masing-masing (PI × drawdown), lalu bandingkan selisihnya.",
    options: ["Sumur A lebih tinggi, selisih 50 bbl/day", "Sumur B lebih tinggi, selisih 50 bbl/day", "Keduanya sama", "Tidak dapat dihitung tanpa data tambahan"],
    correctIndex: 1,
    explanation: "Q_A = 0,4 × 500 = 200 bbl/day. Q_B = 0,5 × 500 = 250 bbl/day. Sumur B lebih produktif dengan selisih 250−200 = 50 bbl/day pada drawdown yang sama — mirip membandingkan dua keran dengan bukaan sama, tapi salah satunya mengalirkan air lebih banyak karena pipa lebih lancar."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah tangki penyimpanan berkapasitas 70.000 bbl menerima pasokan dari beberapa sumur dengan total laju alir 4.000 bbl/hari. Jika tangki sudah berisi 17.500 bbl, berapa hari lagi tangki tersebut akan penuh?",
    hint: "Hitung sisa kapasitas tangki dahulu, lalu bagi dengan laju alir harian.",
    options: ["8,75 hari", "13,125 hari", "17,5 hari", "21,875 hari"],
    correctIndex: 1,
    explanation: "Sisa kapasitas = 70.000 − 17.500 = 52.500 bbl. Waktu = 52.500 / 4.000 = 13,125 hari. Perhitungan seperti ini penting bagi tim operasi untuk menjadwalkan kapan kapal tanker/truk pengangkut harus tersedia agar tangki tidak overflow."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah pompa memiliki daya hidraulik output 8 kW, namun daya input yang dikonsumsi motor adalah 10 kW. Berapa efisiensi pompa tersebut?",
    hint: "Efisiensi = daya keluaran (berguna) dibagi daya masukan (dikonsumsi), dalam persen.",
    options: ["60%", "70%", "80%", "90%"],
    correctIndex: 2,
    explanation: "Efisiensi = P_output/P_input = 8/10 = 0,8 = 80%. Sisa 20% energi hilang sebagai panas/gesekan mekanis di dalam pompa dan motor — efisiensi ini penting untuk evaluasi konsumsi energi dan biaya operasional jangka panjang."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Biaya operasi produksi suatu sumur adalah $18/bbl, dan decline rate produksi 10%/tahun menyebabkan biaya per barel diperkirakan naik menjadi $22/bbl tahun depan (karena produksi turun namun biaya fixed tetap). Jika harga jual saat ini $25/bbl, apa risiko ekonomi utama yang dihadapi tahun depan?",
    hint: "Bandingkan proyeksi biaya tahun depan dengan harga jual saat ini — margin akan menipis.",
    options: ["Tidak ada risiko, margin akan tetap besar", "Margin keuntungan akan menyusut signifikan dari $7/bbl menjadi hanya $3/bbl, mendekati ambang batas keekonomian (economic limit) jika harga tidak naik", "Biaya operasi pasti akan turun secara otomatis", "Risiko hanya bersifat teoritis dan tidak relevan"],
    correctIndex: 1,
    explanation: "Margin tahun ini = $25−$18 = $7/bbl. Margin tahun depan (proyeksi) = $25−$22 = $3/bbl. Penyusutan margin signifikan ini adalah sinyal awal bahwa sumur mendekati economic limit, terutama jika decline rate terus berlanjut atau harga jual tidak naik mengimbangi kenaikan biaya per barel."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Kontraktor X menawarkan biaya pengeboran $3,0 juta per sumur (all-in), sedangkan Kontraktor Y menawarkan biaya dasar $2,7 juta namun ditambah estimasi biaya tambahan (contingency) 22%. Kontraktor mana yang totalnya lebih murah?",
    hint: "Hitung dulu total biaya Kontraktor Y (biaya dasar + persentase contingency), baru bandingkan dengan tawaran Kontraktor X.",
    options: ["Kontraktor X lebih murah ($3,0 juta vs ≈$3,29 juta)", "Kontraktor Y lebih murah", "Keduanya identik", "Tidak bisa dibandingkan tanpa data tambahan"],
    correctIndex: 0,
    explanation: "Total biaya Kontraktor Y = $2,7 juta × 1,22 = $3,294 juta. Dibandingkan tawaran Kontraktor X yang flat $3,0 juta, Kontraktor X lebih murah meskipun harga dasarnya terlihat lebih tinggi dari Kontraktor Y — penting untuk selalu menghitung total biaya termasuk contingency, bukan hanya harga dasar yang ditawarkan."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah pipa gas memiliki diameter dalam 0,3 m. Jika debit gas yang harus dialirkan adalah 0,2 m³/s, berapa kecepatan alir gas di dalam pipa tersebut (gunakan A=π·r², π≈3,14)?",
    hint: "Hitung dulu luas penampang pipa dari radiusnya, lalu gunakan Q=V×A untuk mencari V (V=Q/A).",
    options: ["≈ 0,28 m/s", "≈ 1,4 m/s", "≈ 2,8 m/s", "≈ 14 m/s"],
    correctIndex: 2,
    explanation: "r = 0,15 m. A = π × r² = 3,14 × 0,0225 ≈ 0,0707 m². V = Q/A = 0,2 / 0,0707 ≈ 2,83 m/s ≈ 2,8 m/s. Kecepatan alir ini penting dijaga dalam rentang aman untuk menghindari erosi pipa (terlalu cepat) atau pengendapan partikel (terlalu lambat)."
  },
  {
    level: "menengah", type: "kuantitatif",
    question: "Sebuah separator gas memiliki tekanan operasi 50 bar dan suhu 40°C, sementara titik embun (hydrate formation point) gas pada tekanan tersebut adalah 15°C. Berapa margin suhu operasi terhadap risiko pembentukan hidrat?",
    hint: "Margin = suhu operasi aktual dikurangi suhu titik pembentukan hidrat.",
    options: ["10°C", "15°C", "25°C", "40°C"],
    correctIndex: 2,
    explanation: "Margin = 40°C − 15°C = 25°C. Margin yang cukup besar ini menunjukkan operasi relatif aman dari risiko pembentukan hidrat (kristal es-gas yang dapat menyumbat pipa); jika suhu operasi turun mendekati 15°C (misal akibat ekspansi tekanan Joule-Thomson), risiko hidrat akan meningkat dan perlu mitigasi seperti injeksi methanol atau pemanasan."
  },

  // ===================== LANJUTAN — TEORI (20) =====================
  {
    level: "lanjutan", type: "teori",
    question: "Sebuah pompa sentrifugal mengalami getaran tinggi dan keausan bearing lebih cepat dari biasanya. Pendekatan root cause analysis mana yang paling tepat sebagai langkah awal?",
    hint: "Sebelum mengganti komponen, perlu dipahami dulu sumber getarannya secara sistematis.",
    options: ["Langsung mengganti seluruh pompa tanpa diagnosis", "Melakukan vibration analysis untuk mengidentifikasi pola frekuensi (misal unbalance, misalignment, atau bearing defect) sebelum menentukan tindakan korektif", "Menaikkan kecepatan putaran pompa agar getaran 'terlewati'", "Mengabaikan getaran karena dianggap normal pada semua pompa"],
    correctIndex: 1,
    explanation: "Vibration analysis dapat mengidentifikasi signature frekuensi spesifik (1x RPM untuk unbalance, 2x RPM untuk misalignment, frekuensi tinggi untuk bearing defect), memungkinkan diagnosis akar masalah secara presisi sebelum melakukan perbaikan yang tepat sasaran — daripada menebak-nebak dan mengganti komponen secara acak."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa perbedaan filosofi antara predictive maintenance dan preventive maintenance pada rotating equipment?",
    hint: "Salah satu mengikuti jadwal kalender, yang lain mengikuti kondisi aktual peralatan.",
    options: ["Preventive maintenance dilakukan berdasarkan kondisi aktual alat (vibration, thermography); predictive maintenance dilakukan berdasarkan interval waktu/jadwal tetap", "Preventive maintenance dilakukan berdasarkan interval waktu/jadwal tetap tanpa memandang kondisi aktual; predictive maintenance memantau kondisi aktual (vibration, thermography, oil analysis) untuk memprediksi kapan kegagalan kemungkinan terjadi", "Keduanya adalah istilah yang sama persis", "Predictive maintenance hanya dilakukan setelah kegagalan terjadi"],
    correctIndex: 1,
    explanation: "Preventive maintenance mengikuti jadwal tetap (misal ganti oli tiap 3 bulan) tanpa mempertimbangkan kondisi riil alat. Predictive maintenance memantau parameter kondisi nyata (vibrasi, suhu, analisis oli) untuk mendeteksi tanda awal degradasi, memungkinkan perbaikan dilakukan tepat sebelum kegagalan — lebih efisien biaya dibanding penggantian dini yang tidak perlu."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa kriteria utama dalam screening kandidat reservoir untuk EOR (Enhanced Oil Recovery)?",
    hint: "Tidak semua reservoir cocok untuk semua metode EOR — perlu dicocokkan karakteristiknya.",
    options: ["Hanya kedalaman sumur yang menjadi pertimbangan", "Kombinasi karakteristik reservoir seperti viskositas minyak, suhu, permeabilitas, kedalaman, dan saturasi minyak tersisa dicocokkan dengan kebutuhan spesifik metode EOR tertentu (kimia, termal, atau miscible gas)", "Hanya harga minyak dunia saat ini yang relevan", "EOR dapat diterapkan secara seragam pada semua jenis reservoir tanpa pertimbangan teknis"],
    correctIndex: 1,
    explanation: "Setiap metode EOR memiliki kebutuhan kondisi reservoir spesifik: misalnya thermal EOR (steam injection) cocok untuk minyak berat dengan viskositas tinggi pada kedalaman relatif dangkal, sementara CO2 miscible flooding membutuhkan tekanan reservoir cukup tinggi untuk mencapai kondisi miscible. Screening yang tepat memastikan metode yang dipilih efektif secara teknis dan ekonomis."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Mengapa thermal EOR (steam injection) efektif untuk minyak berat (heavy oil) dengan viskositas sangat tinggi?",
    hint: "Pikirkan bagaimana suhu memengaruhi kekentalan suatu cairan, seperti madu yang dipanaskan.",
    options: ["Steam menambah tekanan reservoir secara permanen tanpa memengaruhi viskositas", "Panas dari steam menurunkan viskositas minyak berat secara drastis, membuatnya jauh lebih mudah mengalir menuju sumur produksi", "Steam mengubah komposisi kimia minyak menjadi gas", "Steam hanya berfungsi membersihkan sumur dari pasir"],
    correctIndex: 1,
    explanation: "Minyak berat sangat kental pada suhu reservoir normal sehingga sulit mengalir. Injeksi steam memanaskan reservoir, menurunkan viskositas minyak secara drastis — analoginya seperti madu kental yang dipanaskan menjadi jauh lebih mudah dituang dan mengalir."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa pertimbangan utama dalam mendesain sumur HPHT (High Pressure High Temperature)?",
    hint: "Material dan peralatan biasa mungkin tidak cukup kuat untuk kondisi ekstrem ini.",
    options: ["Hanya kedalaman sumur yang perlu diperhatikan", "Kombinasi casing dan wellhead bertekanan tinggi, material yang tahan suhu ekstrem, serta margin keselamatan ekstra pada well control mengingat risiko kick yang lebih besar dan cepat", "HPHT tidak membutuhkan desain khusus dibanding sumur normal", "Hanya memerlukan BOP dengan rating tekanan standar"],
    correctIndex: 1,
    explanation: "Sumur HPHT memerlukan casing dan wellhead dengan rating tekanan/suhu jauh lebih tinggi dari sumur konvensional, material logam yang tahan terhadap degradasi akibat suhu ekstrem, serta margin keselamatan well control yang lebih besar karena potensi kick dapat terjadi lebih cepat dan dengan energi lebih besar."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa filosofi 'multiple barrier' dalam mitigasi risiko blowout pada desain sumur?",
    hint: "Filosofi ini tidak mengandalkan satu lapisan pertahanan saja.",
    options: ["Mengandalkan hanya satu lapisan pertahanan (BOP) yang sangat kuat", "Menyediakan beberapa lapisan independen penghalang tekanan (casing, cementing, lumpur pengeboran, BOP) sehingga jika satu barrier gagal, barrier lain masih dapat mencegah blowout", "Menambah jumlah pekerja di lokasi sumur sebagai barrier utama", "Mengandalkan asuransi sebagai pengganti barrier fisik"],
    correctIndex: 1,
    explanation: "Filosofi multiple/independent barrier memastikan tidak ada single point of failure: berat lumpur, casing & cementing yang tersegel, serta BOP semuanya berfungsi sebagai penghalang independen. Jika satu gagal, barrier lain seharusnya tetap dapat menahan tekanan dan mencegah blowout — prinsip ini menjadi pelajaran utama pasca insiden blowout besar di industri."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Mengapa banyak perusahaan migas besar kini mendiversifikasi portofolio ke CCS (Carbon Capture and Storage) dan geothermal?",
    hint: "Pertimbangkan tekanan eksternal jangka panjang yang dihadapi industri energi fosil.",
    options: ["Karena minyak dan gas sudah benar-benar habis di seluruh dunia", "Sebagai strategi transisi energi untuk mengelola risiko regulasi karbon dan permintaan jangka panjang, sekaligus memanfaatkan kompetensi teknis (subsurface, drilling) yang relevan untuk bisnis rendah karbon", "Karena diwajibkan oleh seluruh negara tanpa kecuali", "Karena CCS dan geothermal lebih murah daripada produksi migas konvensional"],
    correctIndex: 1,
    explanation: "Tekanan regulasi karbon dan pergeseran permintaan energi jangka panjang mendorong perusahaan migas mendiversifikasi portofolio. CCS dan geothermal memanfaatkan kompetensi teknis yang sudah dimiliki industri migas (pemahaman subsurface, drilling, manajemen reservoir/aquifer) sehingga menjadi jalur transisi yang relatif alami dibanding masuk ke bisnis energi yang sama sekali baru."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa pertimbangan strategis utama dalam pengembangan lapangan marginal (marginal field) lewat tie-in/unitization?",
    hint: "Lapangan kecil sering tidak ekonomis bila membangun fasilitas sendiri dari nol.",
    options: ["Selalu membangun fasilitas produksi baru yang independen untuk setiap lapangan kecil", "Menghubungkan (tie-in) produksi lapangan marginal ke fasilitas terdekat yang sudah ada (shared infrastructure) untuk menekan biaya CAPEX, atau menggabungkan beberapa lapangan kecil dalam satu unitisasi pengembangan", "Menutup lapangan marginal secara permanen tanpa dieksploitasi", "Mengabaikan pertimbangan biaya infrastruktur sepenuhnya"],
    correctIndex: 1,
    explanation: "Lapangan marginal sering tidak ekonomis jika harus membangun fasilitas produksi sendiri. Strategi tie-in memanfaatkan infrastruktur terdekat yang sudah ada (platform, pipeline) untuk menekan CAPEX, sementara unitization menggabungkan beberapa lapangan kecil yang berdekatan dalam satu skema pengembangan bersama agar skala ekonominya tercapai."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Mengapa fixed platform kurang cocok untuk pengembangan lapangan migas laut sangat dalam (deepwater), dibanding FPSO?",
    hint: "Pertimbangkan struktur fisik yang menopang fixed platform hingga ke dasar laut.",
    options: ["Fixed platform memerlukan struktur penopang (jacket) yang menjulang dari dasar laut ke permukaan, sehingga biaya dan kompleksitas strukturnya melonjak drastis di kedalaman ekstrem; FPSO mengapung dan tidak memerlukan struktur sepanjang itu", "Fixed platform tidak bisa memproduksi minyak sama sekali", "FPSO hanya bisa digunakan di perairan dangkal", "Tidak ada perbedaan signifikan antara keduanya untuk laut dalam"],
    correctIndex: 0,
    explanation: "Fixed platform bertumpu pada struktur jacket yang menjulang dari dasar laut — di kedalaman ekstrem (>1000m), struktur ini menjadi sangat mahal dan secara teknis sulit. FPSO (Floating Production Storage and Offloading) mengapung di permukaan dan ditambatkan, sehingga tidak terikat kedalaman laut, menjadikannya solusi yang jauh lebih praktis untuk deepwater."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Dalam investigasi insiden HSE (Health, Safety, Environment), mengapa metode 'fishbone diagram' atau '5 Whys' lebih disukai dibanding sekadar menyalahkan kesalahan operator?",
    hint: "Kesalahan manusia biasanya hanya simptom dari masalah sistemik yang lebih dalam.",
    options: ["Karena metode ini lebih cepat dan murah tanpa perlu analisis", "Karena metode ini menggali akar penyebab sistemik (prosedur, desain, budaya keselamatan) di balik kesalahan yang tampak, bukan hanya menyalahkan individu, sehingga perbaikan dapat mencegah insiden serupa berulang", "Karena metode ini hanya berlaku untuk insiden kecil", "Karena metode ini menghindari tanggung jawab perusahaan sepenuhnya"],
    correctIndex: 1,
    explanation: "Pendekatan root cause analysis seperti 5 Whys atau fishbone diagram menggali lapisan penyebab di balik kesalahan yang tampak di permukaan — sering ditemukan bahwa 'human error' sebenarnya dipicu oleh prosedur yang tidak jelas, desain peralatan yang buruk, atau budaya keselamatan yang lemah. Perbaikan pada akar sistemik ini jauh lebih efektif mencegah insiden berulang dibanding sekadar mendisiplinkan individu."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa trade-off utama antara melakukan processing di subsea (subsea processing) versus di topside (platform/FPSO) untuk lapangan laut dalam?",
    hint: "Pertimbangkan biaya, keandalan, dan kemudahan akses untuk perawatan.",
    options: ["Subsea processing selalu lebih murah dan lebih mudah dirawat dibanding topside", "Subsea processing dapat meningkatkan recovery dan mengurangi kebutuhan infrastruktur topside, namun biaya investasi dan risiko keandalan/perawatan jauh lebih tinggi karena peralatan berada di dasar laut yang sulit diakses", "Topside processing tidak pernah digunakan pada lapangan modern", "Tidak ada perbedaan biaya antara kedua pendekatan"],
    correctIndex: 1,
    explanation: "Subsea processing (misal subsea separation atau boosting) dapat meningkatkan recovery dan mengurangi back-pressure pada sumur jarak jauh, namun peralatan di dasar laut sangat sulit dan mahal untuk diperbaiki bila terjadi kegagalan, sehingga keandalan desain harus jauh lebih tinggi dibanding peralatan topside yang mudah diakses teknisi."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa mekanisme kegagalan material utama yang harus diwaspadai pada pipa sour service (mengandung H2S) dengan kekerasan logam tinggi?",
    hint: "Mekanisme ini berkaitan dengan retakan yang muncul akibat kombinasi tegangan dan lingkungan korosif, bukan korosi permukaan biasa.",
    options: ["Korosi galvanik akibat perbedaan jenis logam", "Sulfide Stress Cracking (SSC), yaitu retak getas mendadak akibat kombinasi tegangan mekanis dan hidrogen yang terbentuk dari reaksi H2S pada material berkekerasan tinggi", "Erosi akibat partikel pasir dalam aliran fluida", "Korosi seragam akibat oksidasi atmosfer"],
    correctIndex: 1,
    explanation: "SSC terjadi ketika hidrogen atom (hasil reaksi korosi H2S) berdifusi ke dalam struktur kristal logam berkekerasan tinggi, menyebabkan kerapuhan dan retak mendadak di bawah tegangan — berbeda dari korosi permukaan biasa karena dapat terjadi tanpa tanda peringatan visual yang jelas, sehingga pemilihan material sesuai NACE MR0175 sangat krusial."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa itu fenomena 'surge' pada kompresor sentrifugal, dan mengapa berbahaya?",
    hint: "Fenomena ini terjadi saat laju alir gas turun terlalu rendah relatif terhadap tekanan yang dibangkitkan.",
    options: ["Surge adalah kenaikan suhu gas yang stabil dan tidak berbahaya", "Surge adalah aliran balik (reversal) gas yang terjadi ketika laju alir turun di bawah batas minimum kompresor relatif terhadap rasio tekanannya, menyebabkan getaran hebat dan potensi kerusakan mekanis serius", "Surge adalah proses normal saat kompresor dimatikan", "Surge hanya terjadi pada pompa, tidak pada kompresor"],
    correctIndex: 1,
    explanation: "Surge terjadi ketika operasi kompresor sentrifugal bergeser ke kondisi laju alir rendah di luar kurva performa amannya, menyebabkan aliran gas berbalik arah secara tiba-tiba dan berulang (oscillating flow reversal). Ini menimbulkan getaran ekstrem yang dapat merusak bearing, seal, hingga impeller — sistem anti-surge (recycle valve) didesain khusus untuk mencegah kompresor memasuki zona ini."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Bagaimana kavitasi pada pompa dapat merusak impeller secara fisik dalam jangka panjang?",
    hint: "Kerusakan terjadi bukan dari fluida itu sendiri, melainkan dari proses fisik saat gelembung uap pecah.",
    options: ["Gelembung uap yang terbentuk di sisi suction pecah (collapse) secara mendadak di dekat permukaan impeller, menghasilkan gelombang kejut/jet mikro bertekanan sangat tinggi yang mengerosi permukaan logam secara bertahap (pitting)", "Kavitasi hanya menyebabkan suara berisik tanpa kerusakan fisik nyata", "Kavitasi menyebabkan impeller menjadi lebih kuat akibat pengerasan permukaan", "Kavitasi hanya terjadi pada pompa yang sudah sangat tua"],
    correctIndex: 0,
    explanation: "Saat gelembung uap (terbentuk akibat tekanan lokal di bawah tekanan uap) berpindah ke zona tekanan lebih tinggi di dalam pompa, gelembung tersebut pecah secara implosif, menghasilkan jet mikro dan gelombang kejut bertekanan sangat tinggi yang lambat laun mengerosi (pitting) permukaan impeller — kerusakan kumulatif ini akhirnya menurunkan efisiensi dan umur pompa secara signifikan."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa itu konsep MTBF (Mean Time Between Failures) dalam reliability engineering, dan bagaimana ia digunakan?",
    hint: "Metrik ini berbicara soal rata-rata waktu, bukan waktu pasti satu kegagalan tertentu.",
    options: ["Waktu maksimum yang diizinkan sebelum peralatan harus diganti secara hukum", "Rata-rata waktu operasi antara satu kegagalan dan kegagalan berikutnya pada suatu peralatan/sistem, digunakan untuk mengevaluasi keandalan dan merencanakan strategi maintenance", "Waktu yang dibutuhkan untuk memperbaiki kegagalan", "Jumlah total kegagalan yang pernah terjadi sepanjang sejarah peralatan"],
    correctIndex: 1,
    explanation: "MTBF dihitung dari total waktu operasi dibagi jumlah kegagalan yang terjadi pada periode tersebut, memberikan gambaran rata-rata seberapa andal suatu peralatan. Metrik ini (bersama MTTR — Mean Time To Repair) menjadi dasar perencanaan strategi maintenance, spare part, dan evaluasi performa peralatan dibanding desain alternatif."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa tujuan utama dari Layer of Protection Analysis (LOPA) dalam process safety management?",
    hint: "Metode ini menganalisis berapa banyak 'lapisan pertahanan' independen yang ada untuk suatu skenario bahaya tertentu.",
    options: ["Menghitung total biaya proyek konstruksi fasilitas", "Mengevaluasi apakah lapisan-lapisan perlindungan independen (seperti alarm, safety valve, BOP, sistem shutdown) yang ada sudah cukup untuk menekan risiko skenario bahaya tertentu ke level yang dapat ditoleransi", "Menentukan jadwal cuti karyawan operasi", "Mengukur produktivitas individu pekerja lapangan"],
    correctIndex: 1,
    explanation: "LOPA adalah metode semi-kuantitatif yang mengevaluasi setiap independent protection layer (IPL) terhadap skenario bahaya spesifik (misal overpressure vessel), menghitung apakah kombinasi lapisan-lapisan tersebut (alarm operator, PSV, sistem ESD) cukup menekan frekuensi risiko ke level yang dapat diterima sesuai target risk tolerance perusahaan."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Bagaimana CCS (Carbon Capture and Storage) dapat dikombinasikan dengan EOR melalui injeksi CO2?",
    hint: "Pikirkan bahwa CO2 yang diinjeksikan punya dua manfaat sekaligus, bukan hanya satu.",
    options: ["CO2 hanya berfungsi mendinginkan reservoir tanpa manfaat produksi", "CO2 yang diinjeksikan dapat bercampur (miscible) dengan minyak untuk mendorong dan meningkatkan recovery (CO2-EOR), sekaligus sebagian CO2 tersebut secara permanen tersimpan (sequestered) di reservoir, mengurangi emisi", "CO2 hanya digunakan untuk membersihkan pipa dari endapan", "CO2-EOR tidak memiliki kaitan apa pun dengan upaya mitigasi emisi karbon"],
    correctIndex: 1,
    explanation: "CO2-EOR memanfaatkan sifat miscible CO2 dengan minyak pada tekanan tertentu untuk menurunkan viskositas dan tegangan permukaan, meningkatkan recovery factor. Sebagian besar CO2 yang diinjeksikan tertinggal secara permanen di reservoir (sequestered), menjadikan teknik ini salah satu jalur 'win-win' antara peningkatan produksi migas dan mitigasi emisi karbon — meski tetap memerlukan monitoring jangka panjang untuk memastikan tidak ada kebocoran CO2."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Apa peran konsep 'asset integrity management' pada fasilitas produksi migas yang sudah berumur (aging facility)?",
    hint: "Konsep ini berfokus pada menjaga fasilitas tetap aman dan andal sepanjang siklus hidupnya, bukan hanya saat baru dibangun.",
    options: ["Hanya berlaku saat fasilitas pertama kali dibangun", "Pendekatan sistematis untuk memantau, menilai, dan menjaga kondisi mekanis serta keselamatan fasilitas sepanjang siklus hidupnya — termasuk inspeksi korosi, evaluasi sisa umur pakai, dan keputusan repair/replace/run-to-failure", "Menggantikan seluruh fasilitas setiap 5 tahun tanpa pengecualian", "Hanya berkaitan dengan aspek finansial, tidak ada kaitan teknis"],
    correctIndex: 1,
    explanation: "Asset integrity management mencakup inspeksi berkala (corrosion monitoring, NDT), evaluasi fitness-for-service, dan keputusan strategis (repair, replace, atau run-to-failure terkontrol) untuk menjaga fasilitas tetap aman dan andal meski usianya bertambah — sangat penting pada banyak fasilitas migas yang telah beroperasi puluhan tahun melampaui desain awal."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Mengapa keputusan 'repair vs replace' pada peralatan mekanikal tua di fasilitas migas tidak bisa hanya didasarkan pada biaya perbaikan semata?",
    hint: "Selain biaya langsung, ada faktor risiko operasional dan finansial jangka panjang yang harus diperhitungkan.",
    options: ["Karena biaya perbaikan selalu lebih mahal daripada penggantian", "Karena keputusan ini juga harus memperhitungkan risiko kegagalan mendadak (downtime produksi, keselamatan), sisa umur pakai aktual, serta total cost of ownership jangka panjang, bukan hanya biaya perbaikan sesaat", "Karena hukum mewajibkan penggantian otomatis setiap peralatan setelah 10 tahun", "Karena biaya perbaikan tidak pernah relevan secara teknis"],
    correctIndex: 1,
    explanation: "Analisis repair vs replace yang baik mempertimbangkan total cost of ownership (termasuk risiko downtime produksi yang sangat mahal, biaya keselamatan, dan frekuensi kegagalan berulang), bukan sekadar membandingkan harga perbaikan dengan harga peralatan baru — peralatan yang 'murah diperbaiki' tapi sering gagal bisa jadi lebih mahal secara total dibanding investasi penggantian."
  },
  {
    level: "lanjutan", type: "teori",
    question: "Mengapa evaluasi 'break-even price' suatu lapangan migas perlu mempertimbangkan seluruh siklus hidup proyek, bukan hanya biaya operasi tahun berjalan?",
    hint: "Pertimbangkan bahwa beberapa biaya besar (misal CAPEX awal) terjadi di awal, sementara produksi dan pendapatan berlangsung bertahun-tahun dengan profil yang berubah (decline).",
    options: ["Karena biaya operasi tahun berjalan sudah cukup mewakili seluruh biaya proyek", "Karena break-even price yang valid harus memperhitungkan CAPEX awal yang besar, opex yang berubah seiring decline produksi, serta nilai waktu uang (discounting), agar keputusan investasi tidak menyesatkan jika hanya dilihat dari satu tahun saja", "Karena harga minyak dunia selalu konstan sepanjang umur proyek", "Karena regulasi mewajibkan perhitungan hanya untuk tahun pertama produksi"],
    correctIndex: 1,
    explanation: "Break-even price yang dihitung hanya dari opex tahun berjalan dapat menyesatkan karena mengabaikan CAPEX besar yang sudah/akan dikeluarkan serta perubahan opex per barel akibat decline produksi (opex tetap dibagi volume yang makin kecil). Evaluasi yang benar menggunakan analisis sepanjang siklus hidup proyek dengan discounting, agar keputusan investasi (lanjut produksi, EOR, atau P&A) didasarkan pada gambaran ekonomi yang utuh."
  },

  // ===================== LANJUTAN — KUANTITATIF (20) =====================
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah proyek workover menghabiskan biaya $200.000 dan diperkirakan menambah produksi senilai margin $1,46 juta selama sisa umur sumur. Berapa ROI (Return on Investment) sederhana dari proyek workover ini?",
    hint: "ROI = (keuntungan − biaya) dibagi biaya, dalam persen.",
    options: ["≈ 130%", "≈ 530%", "≈ 630%", "≈ 730%"],
    correctIndex: 2,
    explanation: "ROI = (Margin − Biaya) / Biaya = ($1.460.000 − $200.000) / $200.000 = $1.260.000/$200.000 = 6,3 = 630%. ROI sebesar ini menunjukkan workover tersebut sangat layak secara ekonomi dibandingkan biayanya yang relatif kecil."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Proyek A memiliki Profitability Index (PI) 0,3 dengan CAPEX $100 juta, dan Proyek B memiliki PI 0,5 dengan CAPEX $80 juta. Manakah keputusan yang lebih tepat jika anggaran modal terbatas dan hanya bisa memilih satu proyek?",
    hint: "PI mengukur NPV per dolar investasi — semakin tinggi PI, semakin efisien penggunaan modal.",
    options: ["Proyek A, karena CAPEX-nya lebih besar berarti lebih menguntungkan", "Proyek B, karena PI lebih tinggi (0,5 > 0,3) berarti NPV yang dihasilkan per dolar investasi lebih besar, sehingga lebih efisien menggunakan modal yang terbatas", "Keduanya sama baiknya tanpa perlu dibandingkan", "Tidak bisa diambil keputusan tanpa data discount rate"],
    correctIndex: 1,
    explanation: "Profitability Index = NPV/CAPEX (atau variasi serupa). PI Proyek B (0,5) lebih tinggi dari Proyek A (0,3), menandakan Proyek B menghasilkan nilai tambah lebih besar per dolar modal yang diinvestasikan — pilihan rasional saat capital rationing (anggaran modal terbatas) adalah memaksimalkan PI, bukan ukuran absolut proyek."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Biaya operasi tetap suatu sumur tua adalah $5.000/hari, dan margin per barel (harga jual minus biaya variabel) adalah $10/bbl. Jika produksi sumur turun menjadi 400 bopd, apakah sumur tersebut masih ekonomis untuk terus diproduksikan?",
    hint: "Hitung total margin harian dari produksi saat ini, lalu bandingkan dengan biaya tetap harian.",
    options: ["Ya, karena margin harian ($4.000) masih lebih kecil dari biaya tetap ($5.000) — sumur ini justru merugi dan mendekati economic limit", "Tidak relevan untuk dihitung", "Ya, karena margin harian jauh melebihi biaya tetap", "Sumur otomatis menjadi lebih ekonomis seiring waktu tanpa perlu dihitung"],
    correctIndex: 0,
    explanation: "Margin harian = 400 bbl × $10/bbl = $4.000/hari, sementara biaya tetap $5.000/hari. Karena margin ($4.000) lebih kecil dari biaya tetap ($5.000), sumur ini sebenarnya merugi $1.000/hari — sinyal kuat bahwa sumur sudah mendekati atau melewati economic limit dan perlu dievaluasi untuk ditutup (P&A) atau dicari cara menambah margin (misal lewat workover)."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah kompresor adiabatik menaikkan tekanan gas dari P1=1 bar (T1=300K) ke P2=4 bar, dengan eksponen adiabatik k=1,3. Menggunakan rumus T2=T1×(P2/P1)^((k-1)/k), berapa perkiraan suhu keluar T2?",
    hint: "Hitung dulu pangkat (k-1)/k = 0,3/1,3 ≈ 0,231, lalu pangkatkan rasio tekanan (4) dengan nilai tersebut, baru kalikan dengan T1.",
    options: ["≈ 360 K", "≈ 410 K", "≈ 460 K", "≈ 520 K"],
    correctIndex: 1,
    explanation: "(P2/P1)^((k-1)/k) = 4^0,231 ≈ 1,366. T2 = 300 × 1,366 ≈ 410 K. Kenaikan suhu signifikan ini menjelaskan mengapa kompresor multi-stage dengan intercooler diperlukan untuk rasio kompresi besar, agar suhu keluar tidak melampaui batas material/proses."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah pipa harus mengalirkan gas dengan debit 0,5 m³/s, dan batasan desain kecepatan maksimum untuk menghindari erosi adalah 10 m/s. Berapa diameter dalam minimum pipa yang dibutuhkan (A=π·r², π≈3,14)?",
    hint: "Cari dulu luas penampang minimum dari Q/V_max, lalu hitung radius dan diameternya.",
    options: ["≈ 0,13 m", "≈ 0,25 m", "≈ 0,40 m", "≈ 0,50 m"],
    correctIndex: 1,
    explanation: "A_min = Q/V_max = 0,5/10 = 0,05 m². r² = A/π = 0,05/3,14 ≈ 0,0159, r ≈ 0,126 m. Diameter = 2r ≈ 0,25 m. Pipa dengan diameter di bawah ini berisiko mengalami kecepatan alir berlebih yang mempercepat erosi dinding pipa."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah generator turbin gas di fasilitas produksi menerima energi bahan bakar setara 12 MW dan menghasilkan listrik 4,2 MW. Berapa efisiensi termal generator tersebut, dan apakah angka ini wajar untuk turbin gas siklus terbuka skala menengah?",
    hint: "Hitung efisiensi (output/input), lalu bandingkan dengan rentang umum efisiensi turbin gas siklus terbuka (sekitar 30-40%).",
    options: ["35%, wajar untuk turbin gas siklus terbuka", "55%, terlalu tinggi untuk turbin gas siklus terbuka biasa", "70%, sangat tidak wajar", "10%, terlalu rendah dan menandakan kerusakan"],
    correctIndex: 0,
    explanation: "Efisiensi = 4,2/12 = 0,35 = 35%, yang wajar untuk turbin gas siklus terbuka (umumnya berkisar 30-40% tanpa combined cycle). Jika ingin efisiensi lebih tinggi, fasilitas dapat menerapkan combined cycle (memanfaatkan panas buang turbin gas untuk steam turbine tambahan), yang bisa menaikkan efisiensi total hingga 50-60%."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Suatu peralatan mengalami 4 kali kegagalan dalam total waktu operasi 8.000 jam. Berapa MTBF (Mean Time Between Failures) peralatan tersebut?",
    hint: "MTBF = total waktu operasi dibagi jumlah kegagalan.",
    options: ["500 jam", "1.000 jam", "2.000 jam", "4.000 jam"],
    correctIndex: 2,
    explanation: "MTBF = 8.000 jam / 4 kegagalan = 2.000 jam. Artinya secara rata-rata, peralatan ini mengalami kegagalan setiap 2.000 jam operasi — informasi ini digunakan untuk merencanakan interval inspeksi/penggantian komponen secara proaktif."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah sistem terdiri dari dua komponen yang disusun seri, masing-masing memiliki reliability 0,9 (90%) dalam periode tertentu. Berapa reliability total sistem tersebut?",
    hint: "Untuk komponen seri, reliability total adalah hasil kali (bukan rata-rata) reliability masing-masing komponen.",
    options: ["0,81 (81%)", "0,90 (90%)", "0,95 (95%)", "1,80 (180%, tidak valid)"],
    correctIndex: 0,
    explanation: "Reliability sistem seri = R1 × R2 = 0,9 × 0,9 = 0,81 = 81%. Ini menunjukkan bahwa menambah komponen secara seri (tanpa redundansi) justru menurunkan reliability keseluruhan sistem — alasan utama mengapa sistem kritis sering didesain dengan redundansi paralel."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Target injeksi gas untuk menjaga tekanan reservoir adalah 70 MMscf/day, dan setiap sumur injeksi memiliki kapasitas rata-rata 10 MMscf/day. Dengan margin keandalan (diasumsikan 1 sumur bisa downtime), berapa jumlah sumur injeksi yang sebaiknya didesain?",
    hint: "Hitung dulu kebutuhan minimum sumur, lalu tambahkan satu sumur cadangan untuk margin keandalan.",
    options: ["6 sumur", "7 sumur", "8 sumur", "10 sumur"],
    correctIndex: 2,
    explanation: "Kebutuhan minimum = 70/10 = 7 sumur. Dengan margin keandalan (asumsi 1 sumur dapat downtime sewaktu-waktu tanpa mengganggu target injeksi), desain yang disarankan adalah 7+1 = 8 sumur — pendekatan redundansi N+1 yang umum dipakai dalam desain fasilitas kritis."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah lapangan mentargetkan plateau production 100.000 bopd selama 1 tahun penuh. Berapa total volume produksi (dalam barel) selama periode plateau tersebut (asumsi 365 hari)?",
    hint: "Kalikan laju produksi harian dengan jumlah hari dalam setahun.",
    options: ["3,65 juta bbl", "36,5 juta bbl", "365 juta bbl", "3.650 juta bbl"],
    correctIndex: 1,
    explanation: "Volume = 100.000 bbl/hari × 365 hari = 36.500.000 bbl = 36,5 juta bbl. Volume plateau seperti ini menjadi salah satu input utama dalam perencanaan kapasitas fasilitas produksi, tangki penyimpanan, dan kapal pengangkut ekspor."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Desain tangki penyimpanan baru harus mengakomodasi throughput puncak 8.000 bbl/hari dengan buffer waktu tinggal (retention time) 7,5 hari sebagai cadangan operasional. Berapa kapasitas tangki yang sebaiknya didesain?",
    hint: "Kalikan throughput harian dengan jumlah hari retention time yang diinginkan.",
    options: ["40.000 bbl", "50.000 bbl", "60.000 bbl", "75.000 bbl"],
    correctIndex: 2,
    explanation: "Kapasitas = 8.000 bbl/hari × 7,5 hari = 60.000 bbl. Buffer retention time ini penting agar operasi tidak terganggu oleh keterlambatan jadwal kapal/truk pengangkut, sekaligus mengakomodasi fluktuasi laju produksi harian."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Dalam kontrak PSC, biaya operasi yang dapat di-cost recovery tahun ini adalah $5 juta, namun batas maksimum cost recovery (cost recovery cap) tahun ini hanya $4 juta. Berapa sisa biaya yang harus dibawa (carry forward) ke tahun berikutnya?",
    hint: "Selisih antara total biaya yang diajukan dan batas maksimum yang diizinkan tahun ini menjadi carry forward.",
    options: ["$0,5 juta", "$1 juta", "$4 juta", "$5 juta"],
    correctIndex: 1,
    explanation: "Carry forward = Total biaya − Cost recovery cap = $5 juta − $4 juta = $1 juta. Sisa biaya ini akan diajukan kembali sebagai cost recovery pada tahun-tahun berikutnya selama masih dalam batas yang diizinkan kontrak PSC."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Skenario decline rate sumur diproyeksikan 8%/tahun (Skenario Optimis) atau 15%/tahun (Skenario Pesimis). Jika produksi awal 1000 bopd, kira-kira berapa produksi setelah 1 tahun pada masing-masing skenario (decline eksponensial sederhana: q1 = q0 × (1 − decline rate))?",
    hint: "Kurangi produksi awal dengan persentase decline rate masing-masing skenario.",
    options: ["Optimis: 920 bopd, Pesimis: 850 bopd", "Optimis: 850 bopd, Pesimis: 920 bopd", "Optimis: 1080 bopd, Pesimis: 1150 bopd", "Keduanya menghasilkan angka yang identik"],
    correctIndex: 0,
    explanation: "Optimis: 1000 × (1−0,08) = 920 bopd. Pesimis: 1000 × (1−0,15) = 850 bopd. Perbedaan skenario decline rate ini berdampak signifikan pada proyeksi cadangan dan keputusan investasi lanjutan (misal apakah perlu workover atau infill drilling lebih cepat)."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah heat exchanger awalnya didesain dengan duty 600 kW, namun setelah beberapa tahun operasi, fouling (kerak/endapan) menurunkan efisiensi perpindahan panas sebesar 20%. Berapa duty aktual heat exchanger tersebut sekarang?",
    hint: "Kurangi duty desain dengan persentase penurunan akibat fouling.",
    options: ["420 kW", "480 kW", "500 kW", "550 kW"],
    correctIndex: 1,
    explanation: "Duty aktual = 600 kW × (1−0,20) = 600 × 0,8 = 480 kW. Penurunan performa akibat fouling ini adalah alasan utama heat exchanger perlu dibersihkan (cleaning) secara periodik agar efisiensi proses tidak terus menurun seiring waktu."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Inspeksi terbaru menunjukkan ketebalan dinding pipa berkurang dari 10 mm (saat baru) menjadi 7 mm akibat korosi selama 14 tahun operasi. Jika minimum ketebalan yang diizinkan adalah 5 mm, berapa perkiraan sisa umur pakai pipa (asumsi laju korosi konstan)?",
    hint: "Hitung dulu laju korosi per tahun (penurunan tebal dibagi waktu), lalu bagi sisa ketebalan yang masih boleh berkurang dengan laju korosi tersebut.",
    options: ["≈ 5,3 tahun", "≈ 7 tahun", "≈ 9,3 tahun", "≈ 14 tahun"],
    correctIndex: 2,
    explanation: "Laju korosi = (10−7)/14 = 0,214 mm/tahun. Sisa ketebalan yang masih boleh berkurang = 7−5 = 2 mm. Sisa umur = 2/0,214 ≈ 9,3 tahun. Estimasi ini menjadi dasar penjadwalan inspeksi ulang atau penggantian pipa sebelum ketebalan turun di bawah batas minimum yang diizinkan."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah pompa baru akan dioperasikan dengan NPSH available (NPSHa) di lokasi 6 m, sementara NPSH required (NPSHr) dari spesifikasi pabrikan pompa adalah 4,5 m. Apakah desain ini aman dari risiko kavitasi, dan berapa margin keamanannya?",
    hint: "Bandingkan NPSHa dengan NPSHr — desain aman jika NPSHa lebih besar, dengan margin yang memadai (umumnya disarankan minimal 1 m atau lebih).",
    options: ["Tidak aman, karena NPSHa lebih kecil dari NPSHr", "Aman, dengan margin 1,5 m (NPSHa−NPSHr), yang umumnya dianggap memadai sebagai faktor keamanan terhadap kavitasi", "Tidak relevan, NPSH hanya berlaku untuk kompresor", "Margin sebesar ini terlalu kecil dan pasti akan kavitasi"],
    correctIndex: 1,
    explanation: "Margin = NPSHa − NPSHr = 6 − 4,5 = 1,5 m, yang berada di atas nol dan umumnya dianggap margin keamanan yang wajar (banyak standar menyarankan margin minimal sekitar 1 m, tergantung jenis pompa dan tingkat kepercayaan data). Desain ini relatif aman dari risiko kavitasi, namun monitoring tetap diperlukan terutama jika kondisi operasi berubah dari desain awal."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah proyek EOR membutuhkan CAPEX tambahan $150 juta dan diperkirakan menghasilkan incremental recovery 15 juta bbl dengan margin bersih $12/bbl. Apakah proyek ini layak secara ekonomi sederhana (sebelum discounting), dan berapa net benefit-nya?",
    hint: "Hitung dulu total pendapatan tambahan dari incremental recovery, lalu kurangi dengan CAPEX untuk mendapatkan net benefit.",
    options: ["Tidak layak, net benefit negatif", "Layak, net benefit ≈ $30 juta (total margin $180 juta dikurangi CAPEX $150 juta)", "Layak, net benefit ≈ $180 juta tanpa pengurangan apa pun", "Tidak dapat dihitung tanpa data discount rate"],
    correctIndex: 1,
    explanation: "Total margin tambahan = 15 juta bbl × $12/bbl = $180 juta. Net benefit = $180 juta − $150 juta (CAPEX) = $30 juta (positif), menunjukkan proyek ini layak secara ekonomi sederhana. Pada praktik nyata, analisis lengkap tetap perlu memasukkan discounting (NPV), risiko teknis EOR, dan opex tambahan sepanjang umur proyek."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Dua pilihan kompresor dipertimbangkan untuk life cycle cost 10 tahun: Kompresor X harga beli $2 juta dengan biaya energi $300.000/tahun; Kompresor Y harga beli $2,5 juta namun lebih efisien dengan biaya energi $220.000/tahun. Mana yang memiliki total life cycle cost lebih rendah selama 10 tahun?",
    hint: "Hitung total biaya masing-masing (harga beli ditambah biaya energi dikali 10 tahun), lalu bandingkan.",
    options: ["Kompresor X total $5 juta, lebih murah dari Kompresor Y", "Kompresor Y total $4,7 juta, lebih murah dari Kompresor X ($5 juta)", "Keduanya memiliki total biaya yang identik", "Tidak dapat dibandingkan tanpa data suku bunga"],
    correctIndex: 1,
    explanation: "Total Kompresor X = $2 juta + ($300.000 × 10) = $2 juta + $3 juta = $5 juta. Total Kompresor Y = $2,5 juta + ($220.000 × 10) = $2,5 juta + $2,2 juta = $4,7 juta. Meski harga beli Kompresor Y lebih mahal, total life cycle cost-nya justru lebih rendah — contoh klasik mengapa keputusan pembelian peralatan capital tidak boleh hanya melihat harga beli awal saja."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah kompresor sentrifugal beroperasi dengan laju alir aktual 1.200 m³/h, sedangkan batas minimum sebelum memasuki zona surge (surge point) adalah 1.000 m³/h. Berapa surge margin (dalam persen) kompresor tersebut saat ini, dan apakah berada pada level yang relatif aman?",
    hint: "Surge margin = (laju alir aktual − laju alir surge) dibagi laju alir surge, dalam persen. Bandingkan dengan rentang aman umum (biasanya disarankan minimal 10%).",
    options: ["10%, relatif tipis dan mendekati batas minimum yang disarankan", "20%, berada pada level yang relatif aman di atas batas minimum yang umum disarankan", "50%, jauh di atas titik surge dan tidak relevan dipantau", "0%, kompresor sudah berada tepat di titik surge"],
    correctIndex: 1,
    explanation: "Surge margin = (1.200 − 1.000)/1.000 × 100% = 20%. Banyak praktik desain menetapkan margin minimum sekitar 10% di atas surge point sebagai batas aman operasional; margin 20% di sini menunjukkan kompresor masih beroperasi dengan jarak aman yang cukup dari kondisi surge, meski tetap perlu dipantau terutama saat terjadi perubahan permintaan gas mendadak."
  },
  {
    level: "lanjutan", type: "kuantitatif",
    question: "Sebuah sumur tua memiliki biaya operasi tetap $3.000/hari dan margin bersih $8/bbl. Berapa minimum laju produksi (economic limit) agar sumur tersebut masih impas (break-even), belum merugi?",
    hint: "Economic limit adalah titik di mana total margin produksi tepat sama dengan biaya operasi tetap — bagi biaya tetap dengan margin per barel.",
    options: ["250 bopd", "300 bopd", "375 bopd", "450 bopd"],
    correctIndex: 2,
    explanation: "Economic limit = Biaya tetap / Margin per bbl = $3.000 / $8 = 375 bopd. Inilah batas produksi minimum sebelum sumur mulai merugi (margin produksi tak lagi menutupi biaya operasi tetap) dan layak dipertimbangkan untuk workover lanjutan atau plug & abandonment."
  }
];

