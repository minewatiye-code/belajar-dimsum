const CURRICULUM_10 = {
  Matematika: [
    { title: "Eksponen & Logaritma", formula: "aᵐ · aⁿ = aᵐ⁺ⁿ  |  ᵃlog(xy) = ᵃlog x + ᵃlog y", summary: "Gunakan sifat pangkat untuk menyederhanakan basis yang sama sebelum mencari nilai variabel.", sampleQ: "Nilai dari ²log 24 - ²log 3 adalah...", sampleA: "²log(24/3) = ²log 8 = 3" },
    { title: "Barisan & Deret", formula: "Un = a + (n-1)b  |  S∞ = a / (1 - r)", summary: "Aritmetika memiliki beda tetap, Geometri memiliki rasio tetap. Deret tak hingga konvergen jika -1 < r < 1.", sampleQ: "Jumlah tak hingga 12 + 6 + 3 + ... adalah...", sampleA: "12 / (1 - 0.5) = 24" },
    { title: "Trigonometri Dasar", formula: "sin²α + cos²α = 1  |  tan α = sin α / cos α", summary: "Hafalkan tripel Pythagoras (3-4-5, 5-12-13, 8-15-17) untuk menghitung perbandingan sisi segitiga siku-siku secara mental.", sampleQ: "Jika sin α = 5/13 (lancip), nilai cos α?", sampleA: "12/13" }
  ],
  Fisika: [
    { title: "Pengukuran & Angka Penting", formula: "Dimensi Gaya: [M][L][T]⁻²", summary: "Semua angka bukan nol adalah angka penting. Nol di antara angka bukan nol juga angka penting.", sampleQ: "Jumlah angka penting pada 0,04050?", sampleA: "4 angka penting (4, 0, 5, 0)" },
    { title: "Kinematika GLB & GLBB", formula: "v² = v₀² + 2as  |  h = ½gt²", summary: "Pada gerak jatuh bebas (v₀ = 0), waktu jatuh hanya bergantung pada ketinggian: t = √(2h/g).", sampleQ: "Benda jatuh bebas dari 45 m (g=10). Waktu sampai tanah?", sampleA: "√(90/10) = 3 detik" }
  ],
  Kimia: [
    { title: "Struktur Atom & SPU", formula: "Z = Proton  |  A = Proton + Neutron", summary: "Golongan ditentukan oleh elektron valensi, sedangkan periode ditentukan oleh jumlah kulit atom.", sampleQ: "Letak unsur ₁₇Cl dalam tabel periodik?", sampleA: "Konfigurasi 2, 8, 7 → Golongan VIIA, Periode 3" },
    { title: "Stoikiometri & Konsep Mol", formula: "n = massa / Mr  |  n = V_STP / 22,4", summary: "1 mol gas ideal pada keadaan standar (STP: 0°C, 1 atm) selalu memiliki volume 22,4 Liter.", sampleQ: "Volume 0,5 mol gas O₂ pada STP?", sampleA: "0,5 × 22,4 = 11,2 Liter" }
  ],
  Biologi: [
    { title: "Virus & Replikasinya", formula: "Daur Litik (Sel pecah) vs Lisogenik (Profag)", summary: "Virus bersifat aseluler dan hanya memiliki DNA atau RNA saja, tidak pernah keduanya.", sampleQ: "Tahap menempelnya virus pada reseptor sel inang?", sampleA: "Adsorpsi" },
    { title: "Keanekaragaman Hayati", formula: "Garis Wallace (Barat-Tengah) | Weber (Tengah-Timur)", summary: "Keanekaragaman dibagi menjadi tingkat gen (varietas), tingkat jenis (spesies), dan tingkat ekosistem.", sampleQ: "Pelestarian komodo langsung di Pulau Komodo disebut?", sampleA: "Konservasi In-Situ" }
  ],
  Informatika: [
    { title: "Berpikir Komputasional", formula: "Stack = LIFO  |  Queue = FIFO", summary: "4 pilar utama: Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma.", sampleQ: "Konversi bilangan biner 1101₂ ke desimal?", sampleA: "8 + 4 + 0 + 1 = 13" }
  ],
  Sejarah: [
    { title: "Konsep Dasar Ilmu Sejarah", formula: "Heuristik → Kritik → Interpretasi → Historiografi", summary: "Diakronik memanjang dalam waktu (kronologis), sedangkan sinkronik melebar dalam ruang pada satu masa.", sampleQ: "Tahap pengumpulan jejak/sumber sejarah disebut?", sampleA: "Heuristik" }
  ],
  Geografi: [
    { title: "Konsep & Prinsip Geografi", formula: "Skala = Jarak Peta / Jarak Sebenarnya", summary: "4 prinsip geografi: Persebaran, Interelasi, Deskripsi, dan Korologi (gabungan ketiganya).", sampleQ: "Jarak peta 3 cm pada skala 1:500.000?", sampleA: "3 × 5 km = 15 km" }
  ],
  Sosiologi: [
    { title: "Tindakan & Interaksi Sosial", formula: "Syarat Interaksi = Kontak + Komunikasi", summary: "Max Weber membagi tindakan sosial menjadi rasional instrumental, berorientasi nilai, afektif, dan tradisional.", sampleQ: "Penyelesaian konflik melalui pihak ketiga yang keputusannya mengikat?", sampleA: "Arbitrase" }
  ],
  Ekonomi: [
    { title: "Kelangkaan & Biaya Peluang", formula: "Biaya Peluang = Pilihan terbaik yang dikorbankan", summary: "Inti masalah ekonomi adalah kelangkaan akibat kebutuhan tidak terbatas sementara sumber daya terbatas.", sampleQ: "Ditolak tawaran gaji 4 jt demi mengambil gaji 5 jt. Biaya peluangnya?", sampleA: "Rp 4.000.000" }
  ],
  "Pendidikan Pancasila": [
    { title: "Pancasila & Konstitusi", formula: "Hierarki Tertinggi: UUD NRI Tahun 1945", summary: "Pancasila sebagai ideologi terbuka memiliki nilai dasar, nilai instrumental, dan nilai praksis.", sampleQ: "Pasal UUD 1945 tentang hak dan kewajiban bela negara?", sampleA: "Pasal 27 Ayat (3)" }
  ],
  "Bahasa Indonesia": [
    { title: "Teks LHO, Anekdot & Hikayat", formula: "Struktur LHO: Pernyataan Umum → Deskripsi Bagian → Manfaat", summary: "Teks anekdot mengandung sindiran atau kritik sosial yang dikemas dalam cerita lucu.", sampleQ: "Ciri khas hikayat yang menceritakan kehidupan istana?", sampleA: "Istanasentris" }
  ],
  PJOK: [
    { title: "Kebugaran Jasmani & Lari", formula: "Pace (menit/km) = Waktu Total / Jarak", summary: "Latihan aerobik meningkatkan kapasitas VO2 Max dan daya tahan kardiovaskular.", sampleQ: "Lari 3,2 km dalam 13 menit memiliki pace sekitar?", sampleA: "4:03 menit/km" }
  ]
};

const OLYMPIAD_CHEATS = [
  { tag: "Aljabar • Vieta Derajat 3", title: "ax³ + bx² + cx + d = 0", body: "• x₁ + x₂ + x₃ = -b/a\n• x₁x₂ + x₁x₃ + x₂x₃ = c/a\n• x₁x₂x₃ = -d/a\nTrik: Jika akar membentuk barisan aritmetika (m-k, m, m+k), langsung 3m = -b/a untuk dapat akar tengah!" },
  { tag: "Teori Bilangan • Modulo", title: "Sisa Pangkat & Tahun 2026", body: "• Teorema Fermat: aᵖ⁻¹ ≡ 1 (mod p) untuk p prima.\n• Faktorisasi prima 2026 = 2 × 1013 (1013 prima).\n• Cari pola siklus sisa pangkat kecil sebelum menghitung pangkat besar." },
  { tag: "Kombinatorika", title: "Stars & Bars + Siklis", body: "• Solusi bulat non-negatif x₁ + ... + xₖ = n adalah C(n + k - 1, k - 1).\n• Permutasi melingkar n objek = (n - 1)!.\n• Jika 2 objek wajib berdampingan, ikat jadi 1 paket lalu kali 2!." },
  { tag: "Geometri Segitiga", title: "Inradius, Circumradius & Power", body: "• Jari-jari lingkaran dalam: r = Luas / s.\n• Jari-jari lingkaran luar: R = (a·b·c) / (4·Luas).\n• Power of a Point: PA · PB = PC · PD = PT²." }
];
