import {
  BadgeDef,
  CambridgeStrand,
  DifficultyTier,
  GradeLevel,
  MathQuestion,
  StickerDef,
  WorldDef,
} from '../types/game';

export const WORLDS: WorldDef[] = [
  {
    id: 'emerald_jungle',
    grade: 3,
    title: { id: 'Rimba Zamrud', en: 'Emerald Jungle' },
    subtitle: {
      id: 'Bilangan, Operasi, Pecahan, Bangun, Pengukuran & Data Awal',
      en: 'Number, Operations, Fractions, Shapes, Measurement & Data',
    },
    cambridgeStageLabel: { id: 'Cambridge Stage 3 · Kelas 3 SD', en: 'Cambridge Stage 3 · Grade 3' },
    backdropImage: '/src/assets/images/world_emerald_jungle_1797138204594.jpg',
    accentHex: '#10b981',
    stages: [
      {
        id: 'w1_s1',
        worldId: 'emerald_jungle',
        stageNumber: 1,
        grade: 3,
        strands: ['number', 'calculation'],
        cambridgeCodes: ['3Nc.01', '3Np.01', '3Ni.02', '3Ni.03'],
        isBoss: false,
        guardianName: { id: 'Burung Hantu Rimba', en: 'Jungle Scholar Owl' },
        guardianType: 'owl',
        title: { id: 'Jembatan Nilai Tempat', en: 'Place Value Bridge' },
        lessonTitle: {
          id: 'Nilai Tempat, Pembulatan & Hitung Ratusan',
          en: 'Place Value, Rounding & 3-Digit Arithmetic',
        },
        lessonNarration: {
          id: 'Selamat datang di Rimba Zamrud! Setiap angka punya nilai tempat: ratusan, puluhan, dan satuan. Jumlahkan atau kurangkan mulai dari satuan, lalu puluhan, dan ratusan!',
          en: 'Welcome to Emerald Jungle! Every digit has a place value: hundreds, tens, and ones. Add or subtract starting from the ones column, then tens, then hundreds!',
        },
        lessonTip: {
          id: 'Contoh: 345 artinya 300 + 40 + 5. Angka 4 bernilai 40.',
          en: 'Example: 345 means 300 + 40 + 5. The digit 4 has a value of 40.',
        },
        rewardStickerId: 'st_owl',
      },
      {
        id: 'w1_s2',
        worldId: 'emerald_jungle',
        stageNumber: 2,
        grade: 3,
        strands: ['fractions', 'geometry'],
        cambridgeCodes: ['3Nf.01', '3Nf.03', '3Gg.02', '3Gg.03'],
        isBoss: false,
        guardianName: { id: 'Monyet Penjaga Gerbang', en: 'Canopy Monkey' },
        guardianType: 'monkey',
        title: { id: 'Taman Pecahan & Bangun', en: 'Fraction & Shape Canopy' },
        lessonTitle: {
          id: 'Pecahan, Simetri & Bangun Datar / Ruang',
          en: 'Fractions, Symmetry & 2D / 3D Shapes',
        },
        lessonNarration: {
          id: 'Pecahan seperti satu per empat berarti 1 bagian dari 4 bagian sama besar. Bangun datar memiliki sisi lurus dan garis simetri, sedangkan bangun ruang memiliki sisi dan rusuk!',
          en: 'A fraction like 1/4 means 1 equal part out of 4. 2D shapes have straight edges and lines of symmetry, while 3D shapes have faces!',
        },
        lessonTip: {
          id: 'Persegi memiliki 4 sisi sama panjang dan 4 garis simetri lipat.',
          en: 'A square has 4 equal sides and 4 lines of symmetry.',
        },
        rewardStickerId: 'st_compass',
      },
      {
        id: 'w1_s3',
        worldId: 'emerald_jungle',
        stageNumber: 3,
        grade: 3,
        strands: ['measurement', 'algebra_data'],
        cambridgeCodes: ['3Mt.01', '3Mm.01', '3Nc.04', '3Ss.01'],
        isBoss: false,
        guardianName: { id: 'Penyu Sungai Zamrud', en: 'Emerald River Turtle' },
        guardianType: 'turtle',
        title: { id: 'Sungai Waktu, Berat & Grafik', en: 'Time, Mass & Chart River' },
        lessonTitle: {
          id: 'Konversi Jam, Kilogram, Neraca & Diagram Batang',
          en: 'Time, Mass Units, Number Puzzles & Bar Charts',
        },
        lessonNarration: {
          id: 'Di Sungai Zamrud kita mengukur waktu, massa, dan membaca diagram batang! Ingat 1 jam adalah 60 menit dan 1 kilogram sama dengan 1000 gram.',
          en: 'At Emerald River we measure time, mass, and read bar charts! Remember 1 hour is 60 minutes and 1 kilogram is 1000 grams.',
        },
        lessonTip: {
          id: 'Untuk mencari bilangan yang hilang pada □ + 15 = 40, cukup hitung 40 − 15.',
          en: 'To find the missing number in □ + 15 = 40, calculate 40 − 15.',
        },
        rewardStickerId: 'st_vine_book',
      },
      {
        id: 'w1_s4',
        worldId: 'emerald_jungle',
        stageNumber: 4,
        grade: 3,
        strands: ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'],
        cambridgeCodes: ['3Ni.04', '3Ni.05', '3Nf.02', '3Gg.04', '3Mt.01', '3Ss.01'],
        isBoss: true,
        guardianName: { id: 'Penjaga Batu Kuno', en: 'Ancient Stone Guardian' },
        guardianType: 'golem',
        title: { id: 'Gerbang Kuil Zamrud', en: 'Emerald Temple Gate' },
        lessonTitle: {
          id: 'Ujian Bos Kelas 3: Semua 6 Topik Cambridge',
          en: 'Grade 3 Boss Gate: All 6 Cambridge Strands',
        },
        lessonNarration: {
          id: 'Penjaga Kuil menantangmu menguasai seluruh topik Kelas 3: bilangan, perkalian & pembagian, pecahan, bangun datar, pengukuran, serta data grafik!',
          en: 'The Temple Guardian tests all Grade 3 topics: numbers, multiplication and division, fractions, shapes, measurement, and data charts!',
        },
        lessonTip: {
          id: 'Gunakan petunjuk kapan saja jika butuh bantuan menghitung!',
          en: 'Use the Hint button anytime if you need a quick clue!',
        },
        rewardStickerId: 'st_emerald_gem',
      },
    ],
  },
  {
    id: 'coral_lagoon',
    grade: 4,
    title: { id: 'Laguna Karang', en: 'Coral Lagoon' },
    subtitle: {
      id: 'Pembagian, Desimal, Sudut, Keliling, Luas & Grafik',
      en: 'Division, Decimals, Angles, Perimeter, Area & Charts',
    },
    cambridgeStageLabel: { id: 'Cambridge Stage 4 · Kelas 4 SD', en: 'Cambridge Stage 4 · Grade 4' },
    backdropImage: '/src/assets/images/world_coral_lagoon_1797138205961.jpg',
    accentHex: '#0ea5e9',
    stages: [
      {
        id: 'w2_s1',
        worldId: 'coral_lagoon',
        stageNumber: 1,
        grade: 4,
        strands: ['number', 'calculation'],
        cambridgeCodes: ['4Nc.01', '4Nc.02', '4Ni.03', '4Ni.04'],
        isBoss: false,
        guardianName: { id: 'Kepiting Karang', en: 'Reef Crab' },
        guardianType: 'crab',
        title: { id: 'Batu Lompatan Pembagian', en: 'Division Stepping Stones' },
        lessonTitle: {
          id: 'Ribuan, Pembagian Bersisa & Perkalian',
          en: '4-Digit Numbers, Division Remainders & Multiplication',
        },
        lessonNarration: {
          id: 'Di Laguna Karang, kita belajar bilangan ribuan dan membagi secara adil! Jika ada sisa yang tidak habis dibagi, itulah sisa pembagian.',
          en: 'In Coral Lagoon we explore 4-digit numbers and fair division! Whatever cannot be divided equally is called the remainder.',
        },
        lessonTip: {
          id: 'Contoh: 23 ÷ 5 = 4 sisa 3, karena 5 × 4 = 20 dan 23 − 20 = 3.',
          en: 'Example: 23 ÷ 5 = 4 remainder 3, because 5 × 4 = 20 and 23 − 20 = 3.',
        },
        rewardStickerId: 'st_crab',
      },
      {
        id: 'w2_s2',
        worldId: 'coral_lagoon',
        stageNumber: 2,
        grade: 4,
        strands: ['fractions', 'geometry'],
        cambridgeCodes: ['4Nf.02', '4Nf.04', '4Gg.03', '4Gg.04'],
        isBoss: false,
        guardianName: { id: 'Penyu Bijaksana', en: 'Wise Sea Turtle' },
        guardianType: 'turtle',
        title: { id: 'Terumbu Pecahan & Sudut', en: 'Fraction, Angle & Perimeter Reef' },
        lessonTitle: {
          id: 'Pecahan Senilai, Desimal, Sudut & Keliling',
          en: 'Equivalent Fractions, Decimals, Angles & Perimeter',
        },
        lessonNarration: {
          id: 'Pecahan senilai terlihat berbeda namun nilainya sama, seperti 1/2 = 2/4 = 0,5. Kita juga mengenal sudut lancip, siku-siku, tumpul, serta keliling dan luas!',
          en: 'Equivalent fractions have the same value, like 1/2 = 2/4 = 0.5. We also classify acute, right, and obtuse angles, plus perimeter and area!',
        },
        lessonTip: {
          id: 'Sudut lancip kurang dari 90°, siku-siku tepat 90°, dan tumpul lebih dari 90°.',
          en: 'Acute angles are less than 90°, right angles are 90°, and obtuse angles are between 90° and 180°.',
        },
        rewardStickerId: 'st_turtle',
      },
      {
        id: 'w2_s3',
        worldId: 'coral_lagoon',
        stageNumber: 3,
        grade: 4,
        strands: ['measurement', 'algebra_data'],
        cambridgeCodes: ['4Mt.01', '4Mt.02', '4Mm.01', '4Ss.01', '4Nc.05'],
        isBoss: false,
        guardianName: { id: 'Elang Teluk', en: 'Lagoon Falcon' },
        guardianType: 'falcon',
        title: { id: 'Teluk Pengukuran & Pola', en: 'Measurement & Pattern Cove' },
        lessonTitle: {
          id: 'Satuan Panjang, Liter, Durasi Jam & Grafik',
          en: 'Metres, Litres, Elapsed Time, Rules & Bar Charts',
        },
        lessonNarration: {
          id: 'Pelajari konversi meter ke sentimeter, liter ke mililiter, durasi waktu 24 jam, aturan fungsi bilangan, dan membaca grafik batang!',
          en: 'Master converting metres to centimetres, litres to millilitres, elapsed time, function rules, and interpreting bar charts!',
        },
        lessonTip: {
          id: '1 meter = 100 cm, 1 liter = 1000 ml, dan 1 kg = 1000 g.',
          en: '1 metre = 100 cm, 1 litre = 1000 ml, and 1 kg = 1000 g.',
        },
        rewardStickerId: 'st_coral_anchor',
      },
      {
        id: 'w2_s4',
        worldId: 'coral_lagoon',
        stageNumber: 4,
        grade: 4,
        strands: ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'],
        cambridgeCodes: ['4Nc.04', '4Ni.06', '4Nf.03', '4Gg.02', '4Mm.01', '4Ss.01'],
        isBoss: true,
        guardianName: { id: 'Sphinx Samudra', en: 'Ocean Sphinx' },
        guardianType: 'sphinx',
        title: { id: 'Reruntuhan Bawah Laut', en: 'Sunken Arch Boss' },
        lessonTitle: {
          id: 'Ujian Bos Kelas 4: Semua 6 Topik Cambridge',
          en: 'Grade 4 Boss Gate: All 6 Cambridge Strands',
        },
        lessonNarration: {
          id: 'Sphinx Samudra menjaga harta karun laguna! Buktikan penguasaanmu di seluruh 6 topik Cambridge Stage 4 mulai dari kelipatan, pecahan, luas, hingga data!',
          en: 'The Ocean Sphinx guards the lagoon treasure! Prove your mastery across all 6 Cambridge Stage 4 strands from factors and fractions to area and data!',
        },
        lessonTip: {
          id: 'Periksa satuan panjang, waktu, atau desimal sebelum memilih jawaban!',
          en: 'Always double-check measurement units, decimals, and remainders!',
        },
        rewardStickerId: 'st_pearl',
      },
    ],
  },
  {
    id: 'sky_citadel',
    grade: 5,
    title: { id: 'Benteng Langit', en: 'Sky Citadel' },
    subtitle: {
      id: 'Prima, Kuadrat, Persen, Sudut, Koordinat & Statistik',
      en: 'Primes, Squares, Percentages, Angles, Coordinates & Data',
    },
    cambridgeStageLabel: { id: 'Cambridge Stage 5 · Kelas 5 SD', en: 'Cambridge Stage 5 · Grade 5' },
    backdropImage: '/src/assets/images/world_sky_citadel_1797138207624.jpg',
    accentHex: '#6366f1',
    stages: [
      {
        id: 'w3_s1',
        worldId: 'sky_citadel',
        stageNumber: 1,
        grade: 5,
        strands: ['number', 'calculation'],
        cambridgeCodes: ['5Ni.04', '5Ni.06', '5Np.01', '5Ni.02'],
        isBoss: false,
        guardianName: { id: 'Elang Angin', en: 'Gale Falcon' },
        guardianType: 'falcon',
        title: { id: 'Menara Prima & Kuadrat', en: 'Tower of Primes & Squares' },
        lessonTitle: {
          id: 'Bilangan Prima, Kuadrat, Desimal & Perkalian',
          en: 'Primes, Square Numbers, Powers of 10 & Multiplication',
        },
        lessonNarration: {
          id: 'Selamat datang di Benteng Langit! Bilangan prima punya tepat 2 faktor, bilangan kuadrat adalah hasil kali dua bilangan sama (misal 6² = 36), dan mengali 10 menggeser koma ke kanan!',
          en: 'Welcome to Sky Citadel! Primes have 2 factors, square numbers multiply a number by itself (like 6² = 36), and multiplying by 10 shifts digits left!',
        },
        lessonTip: {
          id: 'Angka 1 bukan bilangan prima. 2 adalah satu-satunya bilangan prima genap.',
          en: '1 is not prime, and 2 is the only even prime number.',
        },
        rewardStickerId: 'st_falcon',
      },
      {
        id: 'w3_s2',
        worldId: 'sky_citadel',
        stageNumber: 2,
        grade: 5,
        strands: ['fractions', 'geometry'],
        cambridgeCodes: ['5Nf.06', '5Nf.02', '5Gg.04', '5Gp.01'],
        isBoss: false,
        guardianName: { id: 'Golem Awan', en: 'Cloud Golem' },
        guardianType: 'golem',
        title: { id: 'Kincir Persen, Sudut & Koordinat', en: 'Percentages, Angles & Coordinates' },
        lessonTitle: {
          id: 'Persen, Pecahan Campuran, Sudut & Koordinat',
          en: 'Percentages, Mixed Numbers, Angles & Grid Coordinates',
        },
        lessonNarration: {
          id: 'Persen artinya per seratus! Jumlah sudut segitiga selalu 180°, garis lurus 180°, dan titik koordinat (x, y) dibaca mendatar dulu lalu ke atas!',
          en: 'Percent means out of 100! Triangle angles sum to 180°, straight lines are 180°, and coordinates (x, y) go across first then up!',
        },
        lessonTip: {
          id: 'Untuk mencari 10% dari sebuah bilangan, cukup bagi dengan 10.',
          en: 'To find 10% of any number, simply divide by 10.',
        },
        rewardStickerId: 'st_windmill',
      },
      {
        id: 'w3_s3',
        worldId: 'sky_citadel',
        stageNumber: 3,
        grade: 5,
        strands: ['measurement', 'algebra_data'],
        cambridgeCodes: ['5Mm.01', '5Mt.01', '5Ss.01', '5Ss.02', '5Sp.01'],
        isBoss: false,
        guardianName: { id: 'Penjaga Awan', en: 'Cloud Scholar Owl' },
        guardianType: 'owl',
        title: { id: 'Observasi Jadwal, Peluang & Data', en: 'Timetables, Probability & Mean' },
        lessonTitle: {
          id: 'Konversi Metrik Desimal, Rata-Rata, Median & Peluang',
          en: 'Metric Decimals, Mean, Median, Mode & Probability',
        },
        lessonNarration: {
          id: 'Di sini kita mengubah kilometer ke meter dengan desimal (1,5 km = 1500 m), menghitung rata-rata (mean), nilai tengah (median), modus, dan peluang kejadian!',
          en: 'Here we convert metric decimals (1.5 km = 1500 m), calculate mean, median, and mode, and judge probability from impossible to certain!',
        },
        lessonTip: {
          id: 'Median adalah nilai tengah setelah data diurutkan dari terkecil ke terbesar.',
          en: 'The median is the middle value once numbers are sorted in order.',
        },
        rewardStickerId: 'st_cloud_compass',
      },
      {
        id: 'w3_s4',
        worldId: 'sky_citadel',
        stageNumber: 4,
        grade: 5,
        strands: ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'],
        cambridgeCodes: ['5Np.02', '5Nf.07', '5Nf.08', '5Gg.05', '5Mm.01', '5Sp.01'],
        isBoss: true,
        guardianName: { id: 'Burung Hantu Astrolabe', en: 'Astrolabe Owl' },
        guardianType: 'owl',
        title: { id: 'Istana Kubah Emas', en: 'Golden Dome Boss' },
        lessonTitle: {
          id: 'Ujian Bos Kelas 5: Semua 6 Topik Cambridge',
          en: 'Grade 5 Boss Gate: All 6 Cambridge Strands',
        },
        lessonNarration: {
          id: 'Taklukkan Istana Kubah Emas! Tunjukkan kehebatanmu pada seluruh 6 topik Cambridge Stage 5 mulai dari desimal, persen, koordinat, metrik, hingga statistika!',
          en: 'Conquer the Golden Dome! Prove your skill across all 6 Cambridge Stage 5 strands from decimals and percentages to coordinates, metrics, and data!',
        },
        lessonTip: {
          id: 'Teliti setiap langkah dan cek koordinat (x, y) atau persentase dengan tenang!',
          en: 'Check each step carefully, especially decimals, angles, and coordinates!',
        },
        rewardStickerId: 'st_sun_badge',
      },
    ],
  },
  {
    id: 'starlight_observatory',
    grade: 6,
    title: { id: 'Observatorium Bintang', en: 'Starlight Observatory' },
    subtitle: {
      id: 'BODMAS, FPB/KPK, Rasio, Aljabar, Kecepatan & Volume',
      en: 'BODMAS, HCF/LCM, Ratios, Algebra, Speed & Volume',
    },
    cambridgeStageLabel: { id: 'Cambridge Stage 6 · Kelas 6 SD', en: 'Cambridge Stage 6 · Grade 6' },
    backdropImage: '/src/assets/images/world_starlight_observatory_1797138205934.jpg',
    accentHex: '#8b5cf6',
    stages: [
      {
        id: 'w4_s1',
        worldId: 'starlight_observatory',
        stageNumber: 1,
        grade: 6,
        strands: ['number', 'calculation'],
        cambridgeCodes: ['6Ni.02', '6Ni.03', '6Ni.04', '6Ni.05', '6Nf.06'],
        isBoss: false,
        guardianName: { id: 'Sphinx Konstelasi', en: 'Constellation Sphinx' },
        guardianType: 'sphinx',
        title: { id: 'Teras BODMAS & FPB/KPK', en: 'BODMAS, Negatives & HCF/LCM' },
        lessonTitle: {
          id: 'Urutan Operasi, Bilangan Negatif, Pangkat & FPB/KPK',
          en: 'Order of Operations, Negatives, Powers & HCF/LCM',
        },
        lessonNarration: {
          id: 'Di Observatorium Bintang, kerjakan tanda kurung dahulu lalu kali/bagi sebelum tambah/kurang! Pelajari juga bilangan negatif, bilangan kubik, akar kuadrat, serta FPB dan KPK!',
          en: 'At Starlight Observatory, solve brackets first, then multiply/divide before add/subtract! Explore negative integers, cubes, square roots, HCF, and LCM!',
        },
        lessonTip: {
          id: 'FPB adalah pembagi persekutuan terbesar; KPK adalah kelipatan persekutuan terkecil.',
          en: 'HCF is the highest common factor; LCM is the lowest common multiple.',
        },
        rewardStickerId: 'st_telescope',
      },
      {
        id: 'w4_s2',
        worldId: 'starlight_observatory',
        stageNumber: 2,
        grade: 6,
        strands: ['fractions', 'geometry'],
        cambridgeCodes: ['6Nf.01', '6Nf.03', '6Nf.07', '6Gg.03', '6Gg.04', '6Gp.01'],
        isBoss: false,
        guardianName: { id: 'Elang Aurora', en: 'Aurora Falcon' },
        guardianType: 'falcon',
        title: { id: 'Jembatan Pecahan, Sudut & Refleksi', en: 'Fractions, Angles & Reflection Bridge' },
        lessonTitle: {
          id: 'Perkalian Pecahan, Diskon, Luas Segitiga & Koordinat',
          en: 'Multiplying Fractions, Discounts, Triangles & Reflections',
        },
        lessonNarration: {
          id: 'Untuk mengalikan dua pecahan, kalikan pembilang dengan pembilang dan penyebut dengan penyebut! Jumlah sudut di satu titik adalah 360°, dan refleksi koordinat membalik tanda sumbu!',
          en: 'Multiply fractions straight across: top times top, bottom times bottom! Angles around a point sum to 360°, and axis reflections flip one coordinate sign!',
        },
        lessonTip: {
          id: 'Luas segitiga = 1/2 × alas × tinggi.',
          en: 'Area of a triangle = 1/2 × base × height.',
        },
        rewardStickerId: 'st_aurora',
      },
      {
        id: 'w4_s3',
        worldId: 'starlight_observatory',
        stageNumber: 3,
        grade: 6,
        strands: ['measurement', 'algebra_data'],
        cambridgeCodes: ['6Mt.01', '6Mm.01', '6Gg.06', '6Ae.01', '6Ae.02', '6Nf.08'],
        isBoss: false,
        guardianName: { id: 'Kepiting Komet', en: 'Comet Crab' },
        guardianType: 'crab',
        title: { id: 'Lintasan Kecepatan, Rasio & Aljabar', en: 'Speed, Algebra & Ratio Orbit' },
        lessonTitle: {
          id: 'Jarak-Kecepatan-Waktu, Luas Permukaan, Rasio & Suku ke-n',
          en: 'Speed-Distance-Time, Surface Area, Ratios & nth Term',
        },
        lessonNarration: {
          id: 'Jarak = kecepatan × waktu! Pelajari juga luas permukaan kubus (6 × s²), persamaan aljabar linear, pola suku ke-n, serta perbandingan rasio dan rentang data!',
          en: 'Distance = speed × time! Master cube surface area (6 × s²), linear equations, nth-term sequences, direct ratios, and data range!',
        },
        lessonTip: {
          id: 'Pada suku ke-n seperti 2n + 3, ganti n dengan urutan suku yang ditanya.',
          en: 'For an nth term rule like 2n + 3, substitute n with the term position.',
        },
        rewardStickerId: 'st_nebula_prism',
      },
      {
        id: 'w4_s4',
        worldId: 'starlight_observatory',
        stageNumber: 4,
        grade: 6,
        strands: ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'],
        cambridgeCodes: ['6Ni.03', '6Nf.03', '6Gg.05', '6Mt.01', '6Ae.01', '6Ss.01'],
        isBoss: true,
        guardianName: { id: 'Naga Bintang Agung', en: 'Grand Star Dragon' },
        guardianType: 'dragon',
        title: { id: 'Kubah Naga Bintang', en: 'Star Dragon Grand Finale' },
        lessonTitle: {
          id: 'Ujian Bos Akhir Kelas 6: Semua 6 Topik Cambridge',
          en: 'Grade 6 Grand Finale: All 6 Cambridge Strands',
        },
        lessonNarration: {
          id: 'Inilah tantangan puncak Cambridge Stage 6 melawan Naga Bintang Agung! Semua 6 topik diuji: bilangan, operasi BODMAS, pecahan/diskon, volume & sudut, kecepatan, dan aljabar/rasio!',
          en: 'Face the Grand Star Dragon in the ultimate Cambridge Stage 6 finale! Every strand is tested: number, BODMAS, fractions/discounts, volume/angles, speed, and algebra/ratios!',
        },
        lessonTip: {
          id: 'Kamu hebat sudah sampai di sini. Tetap tenang dan teliti setiap langkah!',
          en: 'You made it all the way to the finale. Stay calm and check every step!',
        },
        rewardStickerId: 'st_star_dragon',
      },
    ],
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'first_victory',
    icon: 'trophy',
    title: { id: 'Langkah Pertama', en: 'First Victory' },
    description: { id: 'Menyelesaikan 1 stage petualangan', en: 'Clear your first adventure stage' },
  },
  {
    id: 'combo_master',
    icon: 'flame',
    title: { id: 'Raja Kombo', en: 'Combo Wizard' },
    description: { id: 'Mencapai 5 jawaban benar beruntun', en: 'Reach a 5-answer streak combo' },
  },
  {
    id: 'three_star_hero',
    icon: 'star',
    title: { id: 'Bintang Tiga Sempurna', en: 'Three-Star Hero' },
    description: { id: 'Meraih 3 bintang pada satu stage', en: 'Earn 3 stars on any stage' },
  },
  {
    id: 'jungle_champion',
    icon: 'leaf',
    title: { id: 'Juara Rimba Zamrud', en: 'Emerald Jungle Master' },
    description: { id: 'Selesaikan semua stage Kelas 3', en: 'Clear all Grade 3 stages' },
  },
  {
    id: 'lagoon_champion',
    icon: 'waves',
    title: { id: 'Penjelajah Laguna', en: 'Coral Lagoon Master' },
    description: { id: 'Selesaikan semua stage Kelas 4', en: 'Clear all Grade 4 stages' },
  },
  {
    id: 'citadel_champion',
    icon: 'wind',
    title: { id: 'Ksatria Benteng Langit', en: 'Sky Citadel Master' },
    description: { id: 'Selesaikan semua stage Kelas 5', en: 'Clear all Grade 5 stages' },
  },
  {
    id: 'observatory_champion',
    icon: 'sparkles',
    title: { id: 'Astronom Agung', en: 'Grand Astronomer' },
    description: { id: 'Selesaikan semua stage Kelas 6', en: 'Clear all Grade 6 stages' },
  },
  {
    id: 'all_strands_master',
    icon: 'compass',
    title: { id: 'Penjelajah 6 Topik', en: 'All-Strand Scholar' },
    description: { id: 'Jawab benar minimal 3 soal di semua 6 topik Cambridge', en: 'Answer 3+ questions right in all 6 Cambridge strands' },
  },
  {
    id: 'daily_explorer',
    icon: 'calendar',
    title: { id: 'Penjelajah Harian', en: 'Daily Challenger' },
    description: { id: 'Selesaikan Tantangan Harian', en: 'Complete a Daily Challenge' },
  },
  {
    id: 'practice_scholar',
    icon: 'book',
    title: { id: 'Pelajar Tekun', en: 'Offline Scholar' },
    description: { id: 'Selesaikan sesi Latihan Offline', en: 'Complete an Offline Practice session' },
  },
  {
    id: 'battle_winner',
    icon: 'swords',
    title: { id: 'Juara Duel', en: 'Battle Champion' },
    description: { id: 'Menangkan Duel Matematika Multiplayer', en: 'Win a Multiplayer Math Battle' },
  },
];

export const STICKERS: StickerDef[] = [
  { id: 'st_owl', title: { id: 'Burung Hantu Rimba', en: 'Jungle Owl' }, emoji: '🦉', worldId: 'emerald_jungle', rarity: 'common' },
  { id: 'st_compass', title: { id: 'Kompas Emas', en: 'Golden Compass' }, emoji: '🧭', worldId: 'emerald_jungle', rarity: 'common' },
  { id: 'st_vine_book', title: { id: 'Buku Rimba', en: 'Vine Ledger' }, emoji: '📗', worldId: 'emerald_jungle', rarity: 'rare' },
  { id: 'st_emerald_gem', title: { id: 'Permata Zamrud', en: 'Emerald Gem' }, emoji: '💚', worldId: 'emerald_jungle', rarity: 'epic' },
  { id: 'st_crab', title: { id: 'Kepiting Karang', en: 'Reef Crab' }, emoji: '🦀', worldId: 'coral_lagoon', rarity: 'common' },
  { id: 'st_turtle', title: { id: 'Penyu Bijak', en: 'Wise Turtle' }, emoji: '🐢', worldId: 'coral_lagoon', rarity: 'common' },
  { id: 'st_coral_anchor', title: { id: 'Jangkar Karang', en: 'Coral Anchor' }, emoji: '⚓', worldId: 'coral_lagoon', rarity: 'rare' },
  { id: 'st_pearl', title: { id: 'Mutiara Samudra', en: 'Ocean Pearl' }, emoji: '🐚', worldId: 'coral_lagoon', rarity: 'epic' },
  { id: 'st_falcon', title: { id: 'Elang Langit', en: 'Sky Falcon' }, emoji: '🦅', worldId: 'sky_citadel', rarity: 'common' },
  { id: 'st_windmill', title: { id: 'Kincir Awan', en: 'Cloud Windmill' }, emoji: '🌬️', worldId: 'sky_citadel', rarity: 'rare' },
  { id: 'st_cloud_compass', title: { id: 'Astrolabe Awan', en: 'Sky Astrolabe' }, emoji: '🪁', worldId: 'sky_citadel', rarity: 'rare' },
  { id: 'st_sun_badge', title: { id: 'Medali Surya', en: 'Solar Crest' }, emoji: '☀️', worldId: 'sky_citadel', rarity: 'epic' },
  { id: 'st_telescope', title: { id: 'Teleskop Bintang', en: 'Star Telescope' }, emoji: '🔭', worldId: 'starlight_observatory', rarity: 'rare' },
  { id: 'st_aurora', title: { id: 'Lentera Aurora', en: 'Aurora Lantern' }, emoji: '🌌', worldId: 'starlight_observatory', rarity: 'rare' },
  { id: 'st_nebula_prism', title: { id: 'Prisma Nebula', en: 'Nebula Prism' }, emoji: '🔮', worldId: 'starlight_observatory', rarity: 'rare' },
  { id: 'st_star_dragon', title: { id: 'Naga Bintang', en: 'Star Dragon' }, emoji: '🐉', worldId: 'starlight_observatory', rarity: 'epic' },
];

export const DAILY_STREAK_REWARDS = [
  { day: 1, coins: 20, label: { id: '20 Koin', en: '20 Coins' } },
  { day: 2, coins: 30, label: { id: '30 Koin', en: '30 Coins' } },
  { day: 3, coins: 40, accessory: 'hat' as const, label: { id: 'Topi Penjelajah + 40 Koin', en: 'Explorer Hat + 40 Coins' } },
  { day: 4, coins: 50, label: { id: '50 Koin', en: '50 Coins' } },
  { day: 5, coins: 60, accessory: 'visor' as const, label: { id: 'Kacamata Angkasa + 60 Koin', en: 'Space Visor + 60 Coins' } },
  { day: 6, coins: 80, label: { id: '80 Koin', en: '80 Coins' } },
  { day: 7, coins: 120, accessory: 'crown' as const, label: { id: 'Mahkota Juara + 120 Koin', en: 'Champion Crown + 120 Coins' } },
];

export const GRADE_TOPIC_HIGHLIGHTS: Record<GradeLevel, Record<CambridgeStrand, { id: string; en: string }>> = {
  3: {
    number: { id: 'Nilai tempat 3 angka, pola bilangan, pembulatan puluhan & perbandingan', en: '3-digit place value, sequences, rounding to 10 & comparing' },
    calculation: { id: 'Penjumlahan, pengurangan, perkalian 2–10 & pembagian merata', en: '3-digit add/subtract, times tables & equal sharing' },
    fractions: { id: 'Diagram pecahan, pecahan bagian & perbandingan pecahan', en: 'Shaded fractions, unit fractions of quantities & comparing' },
    geometry: { id: 'Sisi bangun datar, sifat bangun ruang 3D & garis simetri', en: '2D polygons, 3D shape faces & lines of symmetry' },
    measurement: { id: 'Jam ke menit, kg ke gram & panjang meter ke sentimeter', en: 'Hours to minutes, kg to grams & metres to cm' },
    algebra_data: { id: 'Teka-teki bilangan hilang & membaca diagram batang', en: 'Missing number balance puzzles & reading bar charts' },
  },
  4: {
    number: { id: 'Nilai tempat ribuan, pembulatan ratusan, negatif & faktor bilangan', en: '4-digit place value, rounding to 100, negatives & factors' },
    calculation: { id: 'Pembagian bersisa, perkalian 2×1 angka & penjumlahan ribuan', en: 'Division remainders, 2-digit × 1-digit & 4-digit sums' },
    fractions: { id: 'Pecahan senilai, konversi desimal, operasi & perbandingan desimal', en: 'Equivalent fractions, decimals, adding fractions & comparing' },
    geometry: { id: 'Keliling, luas persegi panjang & jenis sudut (lancip/siku/tumpul)', en: 'Perimeter, area of rectangles & acute/right/obtuse angles' },
    measurement: { id: 'Konversi meter, liter, kilogram & selisih waktu', en: 'Metres, litres, kilograms & elapsed clock time' },
    algebra_data: { id: 'Selisih data grafik batang & aturan mesin fungsi', en: 'Bar chart comparisons & input-output function rules' },
  },
  5: {
    number: { id: 'Bilangan prima, bilangan kuadrat, FPB & pembulatan desimal', en: 'Primes, square numbers, common factors & rounding decimals' },
    calculation: { id: 'Perkalian 2×2 angka, kali/bagi 10 & 100, serta desimal', en: '2-digit × 2-digit, powers of 10, decimals & 3-digit division' },
    fractions: { id: 'Persentase, penjumlahan pecahan, pecahan campuran & ekuivalensi', en: 'Percentages, adding fractions, mixed numbers & equivalents' },
    geometry: { id: 'Luas persegi panjang, sudut segitiga, garis lurus & koordinat', en: 'Area, triangle & straight-line angles & coordinates' },
    measurement: { id: 'Metrik desimal (km/m, kg/g), jadwal waktu & keliling segi banyak', en: 'Decimal metrics (km/m, kg/g), timetables & polygon perimeter' },
    algebra_data: { id: 'Rata-rata (mean), median, modus & skala peluang kejadian', en: 'Mean average, median, mode & probability scale' },
  },
  6: {
    number: { id: 'Bilangan bulat negatif, FPB & KPK, pangkat tiga & akar kuadrat', en: 'Negative integers, HCF & LCM, cubes & square roots' },
    calculation: { id: 'Urutan operasi (BODMAS) dengan kurung & perkalian desimal', en: 'Order of operations (BODMAS) with brackets & decimal multiplication' },
    fractions: { id: 'Diskon & kenaikan persen, perkalian pecahan & penyederhanaan', en: 'Percentage discounts, multiplying fractions & simplifying' },
    geometry: { id: 'Volume balok, luas segitiga, sudut 360° & refleksi koordinat', en: 'Cuboid volume, triangle area, 360° angles & axis reflections' },
    measurement: { id: 'Jarak-kecepatan-waktu, konversi ton/liter & luas permukaan kubus', en: 'Speed-distance-time, tonnes/litres & cube surface area' },
    algebra_data: { id: 'Persamaan linear, rasio, rumus suku ke-n & jangkauan data', en: 'Linear equations, direct ratios, nth-term rules & data range' },
  },
};

function mulberry32(seed: number) {
  let t = seed;
  return function () {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashDateSeed(dateStr: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateStr.length; i++) {
    h ^= dateStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeChoices(correct: string, candidates: string[], rng: () => number): { choices: string[]; correctIndex: number } {
  const unique = new Set<string>([correct]);
  for (const c of candidates) {
    if (unique.size >= 4) break;
    if (c !== correct) unique.add(c);
  }
  let fallback = 1;
  while (unique.size < 4) {
    const num = Number(correct);
    if (!Number.isNaN(num)) {
      const candidate = String(num + fallback * (fallback % 2 === 0 ? 1 : -1) + 3);
      unique.add(candidate);
    } else {
      unique.add(`${correct} (${fallback})`);
    }
    fallback++;
  }
  const arr = Array.from(unique);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return {
    choices: arr,
    correctIndex: arr.indexOf(correct),
  };
}

function rInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function generateQuestion(
  grade: GradeLevel,
  strand: CambridgeStrand,
  difficulty: DifficultyTier = 'standard',
  rng: () => number = Math.random,
  index = 0
): MathQuestion {
  const id = `q_${grade}_${strand}_${index}_${Math.floor(rng() * 100000)}`;
  const scale = difficulty === 'relaxed' ? 0.65 : difficulty === 'challenge' ? 1.4 : 1;
  const pickIdx = (len: number) => (index + rInt(rng, 0, len - 1)) % len;

  // ============================================================================
  // GRADE 3 (Cambridge Stage 3)
  // ============================================================================
  if (grade === 3) {
    if (strand === 'number') {
      const variant = pickIdx(4);
      if (variant === 0) {
        const hundreds = rInt(rng, 1, difficulty === 'relaxed' ? 4 : 9);
        const tens = rInt(rng, 1, 9);
        const ones = rInt(rng, 1, 9);
        const num = hundreds * 100 + tens * 10 + ones;
        const ans = String(tens * 10);
        const { choices, correctIndex } = makeChoices(ans, [String(tens), String(tens * 100), String(ones * 10)], rng);
        return {
          id,
          grade: 3,
          strand: 'number',
          cambridgeCode: '3Nc.01',
          cambridgeObjective: { id: 'Memahami nilai tempat ratusan, puluhan, satuan', en: 'Understand place value of 3-digit numbers' },
          prompt: {
            id: `Berapakah nilai angka ${tens} pada bilangan ${num}?`,
            en: `What is the value of the digit ${tens} in the number ${num}?`,
          },
          expression: String(num),
          spokenPrompt: {
            id: `Berapakah nilai angka ${tens} pada bilangan ${num}?`,
            en: `What is the value of the digit ${tens} in the number ${num}?`,
          },
          choices,
          correctIndex,
          hint: { id: `Angka ${tens} berada di posisi tengah (puluhan).`, en: `The digit ${tens} is in the middle tens column.` },
          explanation: {
            id: `${num} = ${hundreds * 100} + ${tens * 10} + ${ones}. Jadi nilai angka ${tens} adalah ${tens * 10}.`,
            en: `${num} = ${hundreds * 100} + ${tens * 10} + ${ones}, so the digit ${tens} represents ${tens * 10}.`,
          },
        };
      }
      if (variant === 1) {
        const step = rInt(rng, 2, 5) * 10;
        const start = rInt(rng, 10, 40) * 5;
        const ans = String(start + step * 3);
        const { choices, correctIndex } = makeChoices(ans, [String(start + step * 2), String(start + step * 4), String(start + step * 3 + 5)], rng);
        return {
          id,
          grade: 3,
          strand: 'number',
          cambridgeCode: '3Nc.02',
          cambridgeObjective: { id: 'Melanjutkan pola bilangan berurutan', en: 'Count on in steps of constant size' },
          prompt: {
            id: `Lengkapi pola bilangan berikut: ${start}, ${start + step}, ${start + step * 2}, ...`,
            en: `Continue this number sequence: ${start}, ${start + step}, ${start + step * 2}, ...`,
          },
          expression: `${start} · ${start + step} · ${start + step * 2} · ?`,
          spokenPrompt: {
            id: `Lengkapi pola bilangan berikut: ${start}, ${start + step}, ${start + step * 2}. Berapa angka berikutnya?`,
            en: `Continue this number sequence: ${start}, ${start + step}, ${start + step * 2}. What comes next?`,
          },
          choices,
          correctIndex,
          hint: { id: `Setiap langkah bertambah ${step}.`, en: `Each step increases by ${step}.` },
          explanation: { id: `${start + step * 2} + ${step} = ${ans}.`, en: `${start + step * 2} + ${step} = ${ans}.` },
        };
      }
      if (variant === 2) {
        const n = rInt(rng, 12, 88) * 10 + rInt(rng, 1, 9);
        const rounded = Math.round(n / 10) * 10;
        const ans = String(rounded);
        const { choices, correctIndex } = makeChoices(ans, [String(Math.floor(n / 10) * 10), String(Math.ceil(n / 10) * 10), String(rounded + 10)], rng);
        return {
          id,
          grade: 3,
          strand: 'number',
          cambridgeCode: '3Np.01',
          cambridgeObjective: { id: 'Membulatkan bilangan ke puluhan terdekat', en: 'Round 3-digit numbers to the nearest 10' },
          prompt: { id: `Bulatkan bilangan ${n} ke puluhan terdekat!`, en: `Round ${n} to the nearest 10.` },
          expression: `${n} ≈ ? (10)`,
          spokenPrompt: { id: `Bulatkan bilangan ${n} ke puluhan terdekat!`, en: `Round ${n} to the nearest 10.` },
          choices,
          correctIndex,
          hint: { id: `Lihat angka satuannya: 5 atau lebih dibulatkan ke atas.`, en: `Look at the ones digit: 5 or more rounds up.` },
          explanation: { id: `Puluhan terdekat dari ${n} adalah ${ans}.`, en: `The nearest ten to ${n} is ${ans}.` },
        };
      }
      // 3Nc.03 Comparing 3-digit numbers
      const baseH = rInt(rng, 2, 8) * 100;
      const a = baseH + rInt(rng, 11, 39);
      const b = baseH + rInt(rng, 41, 69);
      const c = baseH + rInt(rng, 71, 89);
      const d = baseH + rInt(rng, 91, 99);
      const { choices, correctIndex } = makeChoices(String(d), [String(a), String(b), String(c)], rng);
      return {
        id,
        grade: 3,
        strand: 'number',
        cambridgeCode: '3Nc.03',
        cambridgeObjective: { id: 'Membandingkan dan mengurutkan bilangan 3 angka', en: 'Compare and order 3-digit numbers' },
        prompt: {
          id: `Manakah bilangan yang nilainya PALING BESAR?`,
          en: `Which of these 3-digit numbers is the GREATEST?`,
        },
        spokenPrompt: {
          id: `Manakah bilangan yang nilainya paling besar?`,
          en: `Which of these 3-digit numbers is the greatest?`,
        },
        choices,
        correctIndex,
        hint: { id: `Bandingkan ratusan dulu, lalu puluhan jika ratusannya sama.`, en: `Compare the hundreds first, then the tens digits.` },
        explanation: { id: `${d} lebih besar daripada ${a}, ${b}, dan ${c}.`, en: `${d} is greater than ${a}, ${b}, and ${c}.` },
      };
    }

    if (strand === 'calculation') {
      const variant = pickIdx(4);
      if (variant === 0) {
        const a = rInt(rng, 110, Math.round(350 * scale));
        const b = rInt(rng, 25, Math.round(180 * scale));
        const ans = String(a + b);
        const { choices, correctIndex } = makeChoices(ans, [String(a + b + 10), String(a + b - 10), String(a + b + 2)], rng);
        return {
          id,
          grade: 3,
          strand: 'calculation',
          cambridgeCode: '3Ni.02',
          cambridgeObjective: { id: 'Menjumlahkan bilangan hingga 3 angka', en: 'Add 2-digit and 3-digit numbers accurately' },
          prompt: { id: `Hitung hasil penjumlahan berikut:`, en: `Calculate the sum:` },
          expression: `${a} + ${b} = ?`,
          spokenPrompt: {
            id: `Hitung hasil penjumlahan berikut: ${a} ditambah ${b} sama dengan berapa?`,
            en: `Calculate the sum: ${a} plus ${b} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Jumlahkan satuannya dulu, lalu puluhan dan ratusan.`, en: `Add ones first, then tens, then hundreds.` },
          explanation: { id: `${a} + ${b} = ${ans}.`, en: `${a} + ${b} = ${ans}.` },
        };
      }
      if (variant === 1) {
        const a = rInt(rng, 210, 480);
        const b = rInt(rng, 35, 165);
        const ans = String(a - b);
        const { choices, correctIndex } = makeChoices(ans, [String(a - b + 10), String(a - b - 10), String(a - b + 2)], rng);
        return {
          id,
          grade: 3,
          strand: 'calculation',
          cambridgeCode: '3Ni.03',
          cambridgeObjective: { id: 'Mengurangkan bilangan 3 angka', en: 'Subtract 2-digit and 3-digit numbers' },
          prompt: { id: `Hitung pengurangan berikut:`, en: `Calculate the difference:` },
          expression: `${a} − ${b} = ?`,
          spokenPrompt: {
            id: `Hitung pengurangan berikut: ${a} dikurangi ${b} sama dengan berapa?`,
            en: `Calculate the difference: ${a} minus ${b} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Kurangkan satuan terlebih dahulu, pinjam dari puluhan jika perlu.`, en: `Subtract ones first, regrouping from tens if needed.` },
          explanation: { id: `${a} − ${b} = ${ans}.`, en: `${a} − ${b} = ${ans}.` },
        };
      }
      if (variant === 2) {
        const x = rInt(rng, 2, difficulty === 'relaxed' ? 5 : 9);
        const y = rInt(rng, 2, difficulty === 'challenge' ? 12 : 9);
        const ans = String(x * y);
        const { choices, correctIndex } = makeChoices(ans, [String(x * (y + 1)), String(x * (y - 1)), String(x + y)], rng);
        return {
          id,
          grade: 3,
          strand: 'calculation',
          cambridgeCode: '3Ni.04',
          cambridgeObjective: { id: 'Menguasai perkalian dasar 2, 3, 4, 5, dan 10', en: 'Know multiplication facts for 2, 3, 4, 5 and 10' },
          prompt: {
            id: `Ada ${x} keranjang, masing-masing berisi ${y} buah mangga. Berapa total mangga?`,
            en: `There are ${x} baskets with ${y} mangoes in each. How many mangoes in total?`,
          },
          expression: `${x} × ${y} = ?`,
          spokenPrompt: {
            id: `Ada ${x} keranjang, masing-masing berisi ${y} buah mangga. Berapa total mangga?`,
            en: `There are ${x} baskets with ${y} mangoes in each. How many mangoes in total?`,
          },
          choices,
          correctIndex,
          hint: { id: `Hitung dengan perkalian ${x} × ${y}.`, en: `Multiply ${x} groups of ${y}.` },
          explanation: { id: `${x} × ${y} = ${ans} buah mangga.`, en: `${x} × ${y} = ${ans} mangoes.` },
        };
      }
      const groups = rInt(rng, 2, 5);
      const each = rInt(rng, 3, 9);
      const total = groups * each;
      const ans = String(each);
      const { choices, correctIndex } = makeChoices(ans, [String(each + 1), String(each - 1), String(groups)], rng);
      return {
        id,
        grade: 3,
        strand: 'calculation',
        cambridgeCode: '3Ni.05',
        cambridgeObjective: { id: 'Membagi bilangan secara merata', en: 'Divide 2-digit numbers by single-digit numbers' },
        prompt: {
          id: `${total} buah apel dibagikan sama rata ke dalam ${groups} kantong. Berapa apel di setiap kantong?`,
          en: `${total} apples are shared equally into ${groups} bags. How many apples in each bag?`,
        },
        expression: `${total} ÷ ${groups} = ?`,
        spokenPrompt: {
          id: `${total} buah apel dibagikan sama rata ke dalam ${groups} kantong. Berapa apel di setiap kantong?`,
          en: `${total} apples are shared equally into ${groups} bags. How many apples in each bag?`,
        },
        choices,
        correctIndex,
        hint: { id: `Hitung pembagian ${total} ÷ ${groups}.`, en: `Divide ${total} by ${groups}.` },
        explanation: { id: `${total} ÷ ${groups} = ${each} apel.`, en: `${total} ÷ ${groups} = ${each} apples.` },
      };
    }

    if (strand === 'fractions') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const pairs: Array<[number, number]> = [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [2, 5]];
        const [num, den] = pairs[rInt(rng, 0, pairs.length - 1)];
        const ans = `${num}/${den}`;
        const { choices, correctIndex } = makeChoices(ans, [`${den}/${num}`, `${num}/${den + 1}`, `${Math.max(1, den - num)}/${den}`], rng);
        return {
          id,
          grade: 3,
          strand: 'fractions',
          cambridgeCode: '3Nf.01',
          cambridgeObjective: { id: 'Mengenal pecahan bagian dari keseluruhan', en: 'Recognise fractions as equal parts of a whole' },
          prompt: {
            id: `Lihat diagram lingkaran. Pecahan manakah yang menunjukkan bagian berwarna?`,
            en: `Look at the circle diagram. Which fraction shows the shaded part?`,
          },
          spokenPrompt: {
            id: `Lihat diagram lingkaran. Pecahan manakah yang menunjukkan bagian berwarna?`,
            en: `Look at the circle diagram. Which fraction shows the shaded part?`,
          },
          choices,
          correctIndex,
          hint: { id: `Hitung bagian berwarna sebagai pembilang, dan total bagian sebagai penyebut.`, en: `Count the shaded slices on top and total slices on the bottom.` },
          explanation: {
            id: `Ada ${num} bagian berwarna dari ${den} bagian sama besar, jadi pecahannya adalah ${ans}.`,
            en: `There are ${num} shaded parts out of ${den} equal parts, which is ${ans}.`,
          },
          visualAid: { type: 'fraction_circle', numerator: num, denominator: den },
        };
      }
      if (variant === 1) {
        const den = [2, 3, 4, 5][rInt(rng, 0, 3)];
        const whole = den * rInt(rng, 3, 8);
        const val = whole / den;
        const ans = String(val);
        const { choices, correctIndex } = makeChoices(ans, [String(val + 2), String(Math.max(1, val - 1)), String(den)], rng);
        return {
          id,
          grade: 3,
          strand: 'fractions',
          cambridgeCode: '3Nf.02',
          cambridgeObjective: { id: 'Menghitung pecahan satuan dari sekumpulan benda', en: 'Find unit fractions of a quantity' },
          prompt: { id: `Berapakah 1/${den} dari ${whole}?`, en: `What is 1/${den} of ${whole}?` },
          expression: `1/${den} × ${whole} = ?`,
          spokenPrompt: { id: `Berapakah 1/${den} dari ${whole}?`, en: `What is 1/${den} of ${whole}?` },
          choices,
          correctIndex,
          hint: { id: `Bagi ${whole} dengan ${den}.`, en: `Divide ${whole} by ${den}.` },
          explanation: { id: `${whole} ÷ ${den} = ${val}.`, en: `${whole} ÷ ${den} = ${val}.` },
        };
      }
      // 3Nf.03 Compare unit fractions
      const sets = [
        { ans: '1/2', others: ['1/3', '1/5', '1/8'], hintId: 'Semakin kecil penyebut, semakin besar bagiannya.', hintEn: 'Smaller bottom numbers mean larger equal pieces.' },
        { ans: '1/3', others: ['1/4', '1/6', '1/10'], hintId: 'Membagi kue menjadi 3 bagian lebih besar daripada membagi 6 atau 10 bagian.', hintEn: 'Sharing into 3 pieces gives bigger slices than 6 or 10.' },
        { ans: '3/4', others: ['1/4', '2/4', '1/8'], hintId: 'Bandingkan pembilangnya jika penyebutnya sama.', hintEn: 'Compare the numerators when denominators match.' },
      ];
      const pick = sets[rInt(rng, 0, sets.length - 1)];
      const { choices, correctIndex } = makeChoices(pick.ans, pick.others, rng);
      return {
        id,
        grade: 3,
        strand: 'fractions',
        cambridgeCode: '3Nf.03',
        cambridgeObjective: { id: 'Membandingkan ukuran pecahan sederhana', en: 'Compare simple fractions' },
        prompt: { id: `Pecahan manakah yang nilainya PALING BESAR?`, en: `Which fraction is the LARGEST?` },
        spokenPrompt: { id: `Pecahan manakah yang nilainya paling besar?`, en: `Which fraction has the largest value?` },
        choices,
        correctIndex,
        hint: { id: pick.hintId, en: pick.hintEn },
        explanation: { id: `${pick.ans} memiliki bagian paling besar di antara pilihan yang ada.`, en: `${pick.ans} represents the largest share among the options.` },
      };
    }

    if (strand === 'geometry') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const shapes = [
          { nameId: 'Segitiga', nameEn: 'Triangle', sides: 3 },
          { nameId: 'Persegi', nameEn: 'Square', sides: 4 },
          { nameId: 'Segi Lima', nameEn: 'Pentagon', sides: 5 },
          { nameId: 'Segi Enam', nameEn: 'Hexagon', sides: 6 },
          { nameId: 'Segi Delapan', nameEn: 'Octagon', sides: 8 },
        ];
        const pick = shapes[rInt(rng, 0, shapes.length - 1)];
        const ans = String(pick.sides);
        const { choices, correctIndex } = makeChoices(ans, ['3', '4', '5', '6', '8'], rng);
        return {
          id,
          grade: 3,
          strand: 'geometry',
          cambridgeCode: '3Gg.02',
          cambridgeObjective: { id: 'Mengidentifikasi sifat bangun datar 2D', en: 'Identify properties of 2D polygons' },
          prompt: { id: `Berapa banyak sisi yang dimiliki bangun datar ${pick.nameId}?`, en: `How many sides does a ${pick.nameEn} have?` },
          spokenPrompt: { id: `Berapa banyak sisi yang dimiliki bangun datar ${pick.nameId}?`, en: `How many sides does a ${pick.nameEn} have?` },
          choices,
          correctIndex,
          hint: { id: `Bayangkan bentuknya dan hitung setiap sisi lurusnya.`, en: `Picture the polygon and count its straight edges.` },
          explanation: { id: `${pick.nameId} selalu memiliki ${pick.sides} sisi lurus.`, en: `A ${pick.nameEn} always has ${pick.sides} straight sides.` },
        };
      }
      if (variant === 1) {
        const shapes3d = [
          { nameId: 'Kubus', nameEn: 'Cube', faces: '6', alts: ['4', '8', '12'] },
          { nameId: 'Tabung', nameEn: 'Cylinder', faces: '3', alts: ['2', '4', '6'] },
          { nameId: 'Limas Segiempat', nameEn: 'Square Pyramid', faces: '5', alts: ['4', '6', '8'] },
          { nameId: 'Prisma Segitiga', nameEn: 'Triangular Prism', faces: '5', alts: ['3', '6', '4'] },
        ];
        const pick = shapes3d[rInt(rng, 0, shapes3d.length - 1)];
        const { choices, correctIndex } = makeChoices(pick.faces, pick.alts, rng);
        return {
          id,
          grade: 3,
          strand: 'geometry',
          cambridgeCode: '3Gg.03',
          cambridgeObjective: { id: 'Mengidentifikasi jumlah sisi bangun ruang 3D', en: 'Identify faces on 3D shapes' },
          prompt: {
            id: `Berapa jumlah seluruh sisi (permukaan) pada bangun ruang ${pick.nameId}?`,
            en: `How many total faces/surfaces does a ${pick.nameEn} have?`,
          },
          spokenPrompt: {
            id: `Berapa jumlah seluruh sisi permukaan pada bangun ruang ${pick.nameId}?`,
            en: `How many total faces does a ${pick.nameEn} have?`,
          },
          choices,
          correctIndex,
          hint: { id: `Hitung bagian alas, tutup, dan semua dinding sampingnya.`, en: `Count the base, top, and all side surfaces.` },
          explanation: {
            id: `${pick.nameId} memiliki ${pick.faces} sisi permukaan.`,
            en: `A ${pick.nameEn} has ${pick.faces} faces in total.`,
          },
        };
      }
      // 3Gg.04 Symmetry
      const symShapes = [
        { nameId: 'Persegi', nameEn: 'Square', sym: '4', alts: ['1', '2', '3'] },
        { nameId: 'Persegi Panjang', nameEn: 'Rectangle', sym: '2', alts: ['1', '4', '0'] },
        { nameId: 'Segitiga Sama Sisi', nameEn: 'Equilateral Triangle', sym: '3', alts: ['1', '2', '6'] },
      ];
      const pick = symShapes[rInt(rng, 0, symShapes.length - 1)];
      const { choices, correctIndex } = makeChoices(pick.sym, pick.alts, rng);
      return {
        id,
        grade: 3,
        strand: 'geometry',
        cambridgeCode: '3Gg.04',
        cambridgeObjective: { id: 'Menentukan banyak garis simetri lipat', en: 'Identify lines of symmetry in 2D shapes' },
        prompt: {
          id: `Berapa banyak garis simetri lipat yang dimiliki ${pick.nameId}?`,
          en: `How many lines of symmetry does a ${pick.nameEn} have?`,
        },
        spokenPrompt: {
          id: `Berapa banyak garis simetri lipat yang dimiliki ${pick.nameId}?`,
          en: `How many lines of symmetry does a ${pick.nameEn} have?`,
        },
        choices,
        correctIndex,
        hint: { id: `Bayangkan garis lipatan yang membelah bangun menjadi dua bagian sama persis.`, en: `Imagine folding the shape into two matching halves.` },
        explanation: {
          id: `${pick.nameId} memiliki ${pick.sym} garis simetri.`,
          en: `A ${pick.nameEn} has ${pick.sym} lines of symmetry.`,
        },
      };
    }

    if (strand === 'measurement') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const hours = rInt(rng, 1, 3);
        const extraMin = rInt(rng, 1, 5) * 5;
        const totalMin = hours * 60 + extraMin;
        const ans = String(totalMin);
        const { choices, correctIndex } = makeChoices(ans, [String(hours * 100 + extraMin), String(totalMin + 10), String(totalMin - 15)], rng);
        return {
          id,
          grade: 3,
          strand: 'measurement',
          cambridgeCode: '3Mt.01',
          cambridgeObjective: { id: 'Mengonversi satuan waktu jam dan menit', en: 'Convert hours and minutes to minutes' },
          prompt: {
            id: `${hours} jam ${extraMin} menit sama dengan berapa menit seluruhnya?`,
            en: `${hours} hours and ${extraMin} minutes is equal to how many minutes in total?`,
          },
          expression: `${hours}h ${extraMin}m = ? min`,
          spokenPrompt: {
            id: `${hours} jam ${extraMin} menit sama dengan berapa menit seluruhnya?`,
            en: `${hours} hours and ${extraMin} minutes is equal to how many minutes in total?`,
          },
          choices,
          correctIndex,
          hint: { id: `Ingat: 1 jam = 60 menit.`, en: `Remember: 1 hour = 60 minutes.` },
          explanation: {
            id: `${hours} × 60 = ${hours * 60} menit. Ditambah ${extraMin} menit menjadi ${totalMin} menit.`,
            en: `${hours} × 60 = ${hours * 60} minutes, plus ${extraMin} equals ${totalMin} minutes.`,
          },
        };
      }
      if (variant === 1) {
        const kg = rInt(rng, 1, 5);
        const g = rInt(rng, 1, 9) * 50;
        const totalG = kg * 1000 + g;
        const ans = `${totalG} g`;
        const { choices, correctIndex } = makeChoices(ans, [`${kg * 100 + g} g`, `${totalG + 500} g`, `${kg * 10 + g} g`], rng);
        return {
          id,
          grade: 3,
          strand: 'measurement',
          cambridgeCode: '3Mm.01',
          cambridgeObjective: { id: 'Mengonversi satuan massa kilogram ke gram', en: 'Convert kilograms and grams to grams' },
          prompt: {
            id: `Berat buah semangka adalah ${kg} kg ${g} g. Berapa beratnya dalam gram (g)?`,
            en: `A watermelon weighs ${kg} kg ${g} g. What is its mass in grams (g)?`,
          },
          expression: `${kg} kg ${g} g = ? g`,
          spokenPrompt: {
            id: `Berat buah semangka adalah ${kg} kilogram ${g} gram. Berapa beratnya dalam gram?`,
            en: `A watermelon weighs ${kg} kilograms ${g} grams. What is its mass in grams?`,
          },
          choices,
          correctIndex,
          hint: { id: `1 kilogram sama dengan 1.000 gram.`, en: `1 kilogram equals 1000 grams.` },
          explanation: { id: `${kg} × 1000 + ${g} = ${totalG} g.`, en: `${kg} × 1000 + ${g} = ${totalG} g.` },
        };
      }
      const m = rInt(rng, 2, 6);
      const cm = rInt(rng, 1, 9) * 10;
      const totalCm = m * 100 + cm;
      const ans = `${totalCm} cm`;
      const { choices, correctIndex } = makeChoices(ans, [`${m * 10 + cm} cm`, `${totalCm + 100} cm`, `${m * 1000 + cm} cm`], rng);
      return {
        id,
        grade: 3,
        strand: 'measurement',
        cambridgeCode: '3Mm.02',
        cambridgeObjective: { id: 'Mengonversi satuan panjang meter dan sentimeter', en: 'Convert metres and centimetres' },
        prompt: {
          id: `Panjang tali pramuka adalah ${m} m ${cm} cm. Berapa panjangnya dalam cm?`,
          en: `A scout rope is ${m} m ${cm} cm long. What is its length in cm?`,
        },
        expression: `${m} m ${cm} cm = ? cm`,
        spokenPrompt: {
          id: `Panjang tali pramuka adalah ${m} meter ${cm} sentimeter. Berapa panjangnya dalam sentimeter?`,
          en: `A scout rope is ${m} metres ${cm} centimetres long. What is its length in centimetres?`,
        },
        choices,
        correctIndex,
        hint: { id: `1 meter = 100 cm.`, en: `1 metre = 100 cm.` },
        explanation: { id: `${m} × 100 + ${cm} = ${totalCm} cm.`, en: `${m} × 100 + ${cm} = ${totalCm} cm.` },
      };
    }

    // Grade 3 algebra_data
    if (rng() > 0.45) {
      const a = rInt(rng, 12, 35);
      const unknown = rInt(rng, 8, 29);
      const sum = a + unknown;
      const ans = String(unknown);
      const { choices, correctIndex } = makeChoices(ans, [String(unknown + 2), String(unknown - 2), String(sum + a)], rng);
      return {
        id,
        grade: 3,
        strand: 'algebra_data',
        cambridgeCode: '3Nc.04',
        cambridgeObjective: { id: 'Menentukan bilangan yang hilang pada kalimat matematika', en: 'Find the missing number in addition equations' },
        prompt: {
          id: `Temukan angka yang tepat untuk mengganti tanda kotak (□):`,
          en: `Find the missing number to balance the equation:`,
        },
        expression: `□ + ${a} = ${sum}`,
        spokenPrompt: {
          id: `Temukan angka yang tepat: kotak ditambah ${a} sama dengan ${sum}.`,
          en: `Find the missing number: box plus ${a} equals ${sum}.`,
        },
        choices,
        correctIndex,
        hint: { id: `Kurangkan ${sum} dengan ${a}.`, en: `Subtract ${a} from ${sum}.` },
        explanation: { id: `${sum} − ${a} = ${unknown}.`, en: `${sum} − ${a} = ${unknown}.` },
        visualAid: { type: 'balance', leftExpr: `□ + ${a}`, rightExpr: String(sum) },
      };
    }
    const apples = rInt(rng, 5, 12);
    const mangoes = rInt(rng, 6, 15);
    const oranges = rInt(rng, 4, 10);
    const total = apples + mangoes + oranges;
    const ans = String(total);
    const { choices, correctIndex } = makeChoices(ans, [String(total + 3), String(total - 2), String(apples + mangoes)], rng);
    return {
      id,
      grade: 3,
      strand: 'algebra_data',
      cambridgeCode: '3Ss.01',
      cambridgeObjective: { id: 'Membaca dan menafsirkan diagram batang', en: 'Read and total data from a bar chart' },
      prompt: {
        id: `Lihat diagram batang buah rimba. Berapa jumlah seluruh buah yang terkumpul?`,
        en: `Look at the jungle fruit bar chart. What is the total number of fruits collected?`,
      },
      spokenPrompt: {
        id: `Lihat diagram batang buah rimba. Berapa jumlah seluruh buah yang terkumpul?`,
        en: `Look at the jungle fruit bar chart. What is the total number of fruits collected?`,
      },
      choices,
      correctIndex,
      hint: { id: `Jumlahkan tinggi ketiga batang: ${apples} + ${mangoes} + ${oranges}.`, en: `Add the values of all three bars: ${apples} + ${mangoes} + ${oranges}.` },
      explanation: { id: `${apples} + ${mangoes} + ${oranges} = ${total}.`, en: `${apples} + ${mangoes} + ${oranges} = ${total}.` },
      visualAid: {
        type: 'bar_chart',
        bars: [
          { label: 'Apel', value: apples },
          { label: 'Mangga', value: mangoes },
          { label: 'Jeruk', value: oranges },
        ],
      },
    };
  }

  // ============================================================================
  // GRADE 4 (Cambridge Stage 4)
  // ============================================================================
  if (grade === 4) {
    if (strand === 'number') {
      const variant = pickIdx(4);
      if (variant === 0) {
        const n = rInt(rng, 12, 88) * 10 + rInt(rng, 1, 9);
        const rounded = Math.round(n / 100) * 100;
        const ans = String(rounded);
        const { choices, correctIndex } = makeChoices(ans, [String(Math.floor(n / 100) * 100), String(Math.ceil(n / 100) * 100), String(rounded + 100)], rng);
        return {
          id,
          grade: 4,
          strand: 'number',
          cambridgeCode: '4Nc.02',
          cambridgeObjective: { id: 'Membulatkan bilangan ke ratusan terdekat', en: 'Round 3-digit numbers to the nearest 100' },
          prompt: { id: `Bulatkan bilangan ${n} ke ratusan terdekat!`, en: `Round ${n} to the nearest 100.` },
          expression: `${n} ≈ ? (100)`,
          spokenPrompt: { id: `Bulatkan ${n} ke ratusan terdekat.`, en: `Round ${n} to the nearest 100.` },
          choices,
          correctIndex,
          hint: { id: `Lihat angka puluhannya: jika 5 atau lebih, bulatkan ke atas.`, en: `Look at the tens digit: 5 or more rounds up.` },
          explanation: {
            id: `Angka puluhan pada ${n} menentukan pembulatan ke ratusan terdekat menjadi ${ans}.`,
            en: `Looking at the tens digit of ${n}, the nearest hundred is ${ans}.`,
          },
        };
      }
      if (variant === 1) {
        const th = rInt(rng, 2, 8);
        const hu = rInt(rng, 1, 9);
        const te = rInt(rng, 1, 9);
        const on = rInt(rng, 1, 9);
        const num = th * 1000 + hu * 100 + te * 10 + on;
        const ans = String(th * 1000);
        const { choices, correctIndex } = makeChoices(ans, [String(th * 100), String(th), String(hu * 1000)], rng);
        return {
          id,
          grade: 4,
          strand: 'number',
          cambridgeCode: '4Nc.01',
          cambridgeObjective: { id: 'Memahami nilai tempat ribuan pada bilangan 4 angka', en: 'Understand place value in 4-digit numbers' },
          prompt: {
            id: `Berapakah nilai angka ${th} pada bilangan ${num}?`,
            en: `What is the value of the digit ${th} in the number ${num}?`,
          },
          expression: String(num),
          spokenPrompt: {
            id: `Berapakah nilai angka ${th} pada bilangan ${num}?`,
            en: `What is the value of the digit ${th} in the number ${num}?`,
          },
          choices,
          correctIndex,
          hint: { id: `Angka ${th} berada di posisi paling depan (ribuan).`, en: `The digit ${th} is in the thousands column.` },
          explanation: {
            id: `Angka ${th} di posisi ribuan bernilai ${th * 1000}.`,
            en: `The digit ${th} in the thousands place equals ${th * 1000}.`,
          },
        };
      }
      if (variant === 2) {
        const start = rInt(rng, 2, 6);
        const drop = rInt(rng, 5, 11);
        const res = start - drop;
        const ans = String(res);
        const { choices, correctIndex } = makeChoices(ans, [String(drop - start), String(res - 2), String(res + 2)], rng);
        return {
          id,
          grade: 4,
          strand: 'number',
          cambridgeCode: '4Nc.04',
          cambridgeObjective: { id: 'Menghitung mundur melewati nol (bilangan negatif)', en: 'Count back through zero into negative numbers' },
          prompt: {
            id: `Suhu air laut ${start}°C lalu turun ${drop}°C. Berapa suhunya sekarang?`,
            en: `Ocean water was ${start}°C and dropped by ${drop}°C. What is the temperature now?`,
          },
          expression: `${start} − ${drop} = ?`,
          spokenPrompt: {
            id: `Suhu air laut ${start} derajat Celsius lalu turun ${drop} derajat Celsius. Berapa suhunya sekarang?`,
            en: `Ocean water was ${start} degrees Celsius and dropped by ${drop} degrees Celsius. What is the temperature now?`,
          },
          choices,
          correctIndex,
          hint: { id: `Mulai di ${start} lalu hitung mundur melewati angka 0.`, en: `Start at ${start} and count back past 0.` },
          explanation: { id: `${start} − ${drop} = ${res}°C.`, en: `${start} − ${drop} = ${res}°C.` },
          visualAid: { type: 'number_line', start: -10, end: 10, highlight: start },
        };
      }
      // 4Ni.06 Factors of a number
      const target = [18, 24, 28, 36][rInt(rng, 0, 3)];
      const factorMap: Record<number, { good: string; bad: string[] }> = {
        18: { good: '6', bad: ['4', '5', '7'] },
        24: { good: '8', bad: ['5', '7', '9'] },
        28: { good: '7', bad: ['3', '5', '8'] },
        36: { good: '9', bad: ['5', '7', '8'] },
      };
      const pick = factorMap[target];
      const { choices, correctIndex } = makeChoices(pick.good, pick.bad, rng);
      return {
        id,
        grade: 4,
        strand: 'number',
        cambridgeCode: '4Ni.06',
        cambridgeObjective: { id: 'Mengenal faktor dari suatu bilangan', en: 'Recognise factors of whole numbers' },
        prompt: {
          id: `Manakah bilangan yang merupakan FAKTOR (pembagi habis) dari ${target}?`,
          en: `Which number is a FACTOR of ${target}?`,
        },
        spokenPrompt: {
          id: `Manakah bilangan yang merupakan faktor dari ${target}?`,
          en: `Which number is a factor of ${target}?`,
        },
        choices,
        correctIndex,
        hint: { id: `Faktor dari ${target} harus dapat membagi habis ${target} tanpa sisa.`, en: `A factor divides ${target} evenly with zero remainder.` },
        explanation: {
          id: `${target} ÷ ${pick.good} = ${target / Number(pick.good)} tanpa sisa, jadi ${pick.good} adalah faktor ${target}.`,
          en: `${target} ÷ ${pick.good} = ${target / Number(pick.good)} with no remainder, so ${pick.good} is a factor.`,
        },
      };
    }

    if (strand === 'calculation') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const divisor = rInt(rng, 3, difficulty === 'relaxed' ? 6 : 9);
        const quotient = rInt(rng, 4, difficulty === 'challenge' ? 14 : 9);
        const remainder = rInt(rng, 1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        const formatAns = (q: number, r: number) => `${q} (r ${r})`;
        const correct = formatAns(quotient, remainder);
        const { choices, correctIndex } = makeChoices(
          correct,
          [formatAns(quotient + 1, remainder), formatAns(quotient, remainder + 1), formatAns(quotient - 1, divisor - remainder)],
          rng
        );
        return {
          id,
          grade: 4,
          strand: 'calculation',
          cambridgeCode: '4Ni.04',
          cambridgeObjective: { id: 'Membagi bilangan dengan sisa (remainder)', en: 'Divide 2-digit numbers with remainders' },
          prompt: {
            id: `Hitung pembagian bersisa berikut (r = sisa):`,
            en: `Calculate the division with remainder (r = remainder):`,
          },
          expression: `${dividend} ÷ ${divisor} = ?`,
          spokenPrompt: {
            id: `Hitung pembagian bersisa berikut: ${dividend} dibagi ${divisor} sama dengan berapa?`,
            en: `Calculate the division with remainder: ${dividend} divided by ${divisor} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Cari kelipatan ${divisor} terdekat yang tidak melebihi ${dividend}.`, en: `Find the largest multiple of ${divisor} below ${dividend}.` },
          explanation: {
            id: `${divisor} × ${quotient} = ${divisor * quotient}, sisa ${dividend} − ${divisor * quotient} = ${remainder}.`,
            en: `${divisor} × ${quotient} = ${divisor * quotient}, with ${dividend} − ${divisor * quotient} = ${remainder} left over.`,
          },
        };
      }
      if (variant === 1) {
        const a = rInt(rng, 16, Math.round(48 * scale));
        const b = rInt(rng, 3, 8);
        const ans = String(a * b);
        const { choices, correctIndex } = makeChoices(ans, [String(a * b + 10), String(a * b - b), String((a + 2) * b)], rng);
        return {
          id,
          grade: 4,
          strand: 'calculation',
          cambridgeCode: '4Ni.03',
          cambridgeObjective: { id: 'Mengalikan bilangan dua angka dengan satu angka', en: 'Multiply 2-digit numbers by a 1-digit number' },
          prompt: { id: `Hitung perkalian berikut:`, en: `Calculate the multiplication:` },
          expression: `${a} × ${b} = ?`,
          spokenPrompt: {
            id: `Hitung perkalian berikut: ${a} dikali ${b} sama dengan berapa?`,
            en: `Calculate the multiplication: ${a} times ${b} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Kalikan puluhannya (${Math.floor(a / 10) * 10} × ${b}) lalu tambahkan satuannya (${a % 10} × ${b}).`, en: `Multiply the tens (${Math.floor(a / 10) * 10} × ${b}) and add the ones (${a % 10} × ${b}).` },
          explanation: { id: `${a} × ${b} = ${ans}.`, en: `${a} × ${b} = ${ans}.` },
        };
      }
      const x = rInt(rng, 1200, 3800);
      const y = rInt(rng, 450, 1650);
      const ans = String(x + y);
      const { choices, correctIndex } = makeChoices(ans, [String(x + y + 100), String(x + y - 100), String(x + y + 10)], rng);
      return {
        id,
        grade: 4,
        strand: 'calculation',
        cambridgeCode: '4Ni.01',
        cambridgeObjective: { id: 'Menjumlahkan bilangan empat angka', en: 'Add 4-digit numbers' },
        prompt: { id: `Hitung penjumlahan ribuan berikut:`, en: `Calculate the 4-digit sum:` },
        expression: `${x} + ${y} = ?`,
        spokenPrompt: {
          id: `Hitung penjumlahan ribuan berikut: ${x} ditambah ${y} sama dengan berapa?`,
          en: `Calculate the 4-digit sum: ${x} plus ${y} equals what?`,
        },
        choices,
        correctIndex,
        hint: { id: `Jumlahkan bersusun mulai dari satuan hingga ribuan.`, en: `Add column by column from ones up to thousands.` },
        explanation: { id: `${x} + ${y} = ${ans}.`, en: `${x} + ${y} = ${ans}.` },
      };
    }

    if (strand === 'fractions') {
      const variant = pickIdx(4);
      if (variant === 0) {
        const baseNum = rInt(rng, 1, 3);
        const baseDen = baseNum === 1 ? rInt(rng, 2, 5) : baseNum === 2 ? 3 : 4;
        const mult = rInt(rng, 2, 4);
        const ans = `${baseNum * mult}/${baseDen * mult}`;
        const { choices, correctIndex } = makeChoices(
          ans,
          [`${baseNum * mult}/${baseDen * mult + 1}`, `${baseNum * mult + 1}/${baseDen * mult}`, `${baseNum + mult}/${baseDen + mult}`],
          rng
        );
        return {
          id,
          grade: 4,
          strand: 'fractions',
          cambridgeCode: '4Nf.02',
          cambridgeObjective: { id: 'Menemukan pecahan senilai', en: 'Recognise equivalent fractions' },
          prompt: {
            id: `Pecahan manakah yang senilai dengan ${baseNum}/${baseDen}?`,
            en: `Which fraction is equivalent to ${baseNum}/${baseDen}?`,
          },
          expression: `${baseNum}/${baseDen} = ?`,
          spokenPrompt: {
            id: `Pecahan manakah yang senilai dengan ${baseNum}/${baseDen}?`,
            en: `Which fraction is equivalent to ${baseNum}/${baseDen}?`,
          },
          choices,
          correctIndex,
          hint: { id: `Kalikan pembilang dan penyebut dengan angka yang sama.`, en: `Multiply both top and bottom by the same whole number.` },
          explanation: {
            id: `Kalikan pembilang dan penyebut dengan ${mult}: ${baseNum}×${mult}/${baseDen}×${mult} = ${ans}.`,
            en: `Multiply top and bottom by ${mult}: (${baseNum}×${mult})/(${baseDen}×${mult}) = ${ans}.`,
          },
          visualAid: { type: 'fraction_circle', numerator: baseNum, denominator: baseDen },
        };
      }
      if (variant === 1) {
        const decPairs = [
          { num: 1, den: 2, dec: '0.5', alt: ['0.2', '0.25', '0.75'] },
          { num: 1, den: 4, dec: '0.25', alt: ['0.4', '0.5', '0.75'] },
          { num: 3, den: 4, dec: '0.75', alt: ['0.34', '0.25', '0.5'] },
          { num: 1, den: 10, dec: '0.1', alt: ['0.01', '0.5', '1.0'] },
          { num: 3, den: 10, dec: '0.3', alt: ['0.03', '0.33', '0.5'] },
        ];
        const pick = decPairs[rInt(rng, 0, decPairs.length - 1)];
        const { choices, correctIndex } = makeChoices(pick.dec, pick.alt, rng);
        return {
          id,
          grade: 4,
          strand: 'fractions',
          cambridgeCode: '4Nf.04',
          cambridgeObjective: { id: 'Mengubah pecahan sederhana menjadi desimal', en: 'Convert simple fractions to decimals' },
          prompt: {
            id: `Ubahlah pecahan ${pick.num}/${pick.den} ke dalam bentuk desimal!`,
            en: `Convert the fraction ${pick.num}/${pick.den} into a decimal.`,
          },
          expression: `${pick.num}/${pick.den} = ?`,
          spokenPrompt: {
            id: `Ubahlah pecahan ${pick.num}/${pick.den} ke dalam bentuk desimal!`,
            en: `Convert the fraction ${pick.num}/${pick.den} into a decimal.`,
          },
          choices,
          correctIndex,
          hint: { id: `Bagi pembilang dengan penyebut (${pick.num} ÷ ${pick.den}).`, en: `Divide ${pick.num} by ${pick.den}.` },
          explanation: { id: `${pick.num}/${pick.den} sama dengan ${pick.dec}.`, en: `${pick.num}/${pick.den} equals ${pick.dec}.` },
          visualAid: { type: 'fraction_circle', numerator: pick.num, denominator: pick.den },
        };
      }
      if (variant === 2) {
        const den = [5, 7, 8, 9][rInt(rng, 0, 3)];
        const a = rInt(rng, 4, den - 1);
        const b = rInt(rng, 1, a - 1);
        const ans = `${a - b}/${den}`;
        const { choices, correctIndex } = makeChoices(ans, [`${a + b}/${den}`, `${a - b}/${den - 1}`, `${a - b + 1}/${den}`], rng);
        return {
          id,
          grade: 4,
          strand: 'fractions',
          cambridgeCode: '4Nf.03',
          cambridgeObjective: { id: 'Mengurangkan pecahan berpenyebut sama', en: 'Subtract fractions with the same denominator' },
          prompt: { id: `Hitung pengurangan pecahan berikut:`, en: `Subtract these fractions:` },
          expression: `${a}/${den} − ${b}/${den} = ?`,
          spokenPrompt: {
            id: `Hitung pengurangan pecahan berikut: ${a}/${den} dikurangi ${b}/${den} sama dengan berapa?`,
            en: `Subtract these fractions: ${a}/${den} minus ${b}/${den} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Penyebut tetap ${den}, cukup kurangkan pembilangnya.`, en: `Keep denominator ${den} and subtract the numerators.` },
          explanation: { id: `(${a} − ${b})/${den} = ${ans}.`, en: `(${a} − ${b})/${den} = ${ans}.` },
        };
      }
      // 4Np.02 Compare decimals
      const groups = [
        { max: '0.8', others: ['0.39', '0.75', '0.09'] },
        { max: '0.6', others: ['0.58', '0.06', '0.49'] },
        { max: '1.2', others: ['1.15', '1.09', '0.99'] },
      ];
      const pick = groups[rInt(rng, 0, groups.length - 1)];
      const { choices, correctIndex } = makeChoices(pick.max, pick.others, rng);
      return {
        id,
        grade: 4,
        strand: 'fractions',
        cambridgeCode: '4Np.02',
        cambridgeObjective: { id: 'Membandingkan bilangan desimal', en: 'Compare decimal numbers' },
        prompt: { id: `Bilangan desimal manakah yang nilainya PALING BESAR?`, en: `Which decimal number is the GREATEST?` },
        spokenPrompt: { id: `Bilangan desimal manakah yang nilainya paling besar?`, en: `Which decimal number is the greatest?` },
        choices,
        correctIndex,
        hint: { id: `Bandingkan angka persepuluhan (angka pertama setelah titik desimal).`, en: `Compare the tenths digit right after the decimal point.` },
        explanation: { id: `${pick.max} memiliki nilai paling besar di antara pilihan.`, en: `${pick.max} has the largest value among the options.` },
      };
    }

    if (strand === 'geometry') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const w = rInt(rng, 5, Math.round(14 * scale));
        const h = rInt(rng, 3, Math.round(9 * scale));
        const perim = 2 * (w + h);
        const ans = `${perim} cm`;
        const { choices, correctIndex } = makeChoices(ans, [`${w * h} cm`, `${w + h} cm`, `${perim + 4} cm`], rng);
        return {
          id,
          grade: 4,
          strand: 'geometry',
          cambridgeCode: '4Gg.03',
          cambridgeObjective: { id: 'Menghitung keliling persegi panjang', en: 'Calculate the perimeter of a rectangle' },
          prompt: {
            id: `Hitung keliling persegi panjang dengan panjang ${w} cm dan lebar ${h} cm!`,
            en: `Find the perimeter of a rectangle with length ${w} cm and width ${h} cm.`,
          },
          spokenPrompt: {
            id: `Hitung keliling persegi panjang dengan panjang ${w} sentimeter dan lebar ${h} sentimeter!`,
            en: `Find the perimeter of a rectangle with length ${w} centimetres and width ${h} centimetres.`,
          },
          choices,
          correctIndex,
          hint: { id: `Keliling = 2 × (panjang + lebar).`, en: `Perimeter = 2 × (length + width).` },
          explanation: { id: `2 × (${w} + ${h}) = 2 × ${w + h} = ${perim} cm.`, en: `2 × (${w} + ${h}) = 2 × ${w + h} = ${perim} cm.` },
          visualAid: { type: 'rectangle', widthLabel: `${w} cm`, heightLabel: `${h} cm` },
        };
      }
      if (variant === 1) {
        const w = rInt(rng, 5, 11);
        const h = rInt(rng, 3, 7);
        const area = w * h;
        const ans = `${area} cm²`;
        const { choices, correctIndex } = makeChoices(ans, [`${2 * (w + h)} cm²`, `${area + w} cm²`, `${w + h} cm²`], rng);
        return {
          id,
          grade: 4,
          strand: 'geometry',
          cambridgeCode: '4Gg.02',
          cambridgeObjective: { id: 'Menghitung luas persegi panjang', en: 'Calculate the area of a rectangle' },
          prompt: {
            id: `Berapakah LUAS terumbu karang berbentuk persegi panjang dengan panjang ${w} cm dan lebar ${h} cm?`,
            en: `What is the AREA of a rectangle with length ${w} cm and width ${h} cm?`,
          },
          spokenPrompt: {
            id: `Berapakah luas persegi panjang dengan panjang ${w} sentimeter dan lebar ${h} sentimeter?`,
            en: `What is the area of a rectangle with length ${w} centimetres and width ${h} centimetres?`,
          },
          choices,
          correctIndex,
          hint: { id: `Luas = panjang × lebar.`, en: `Area = length × width.` },
          explanation: { id: `${w} × ${h} = ${area} cm².`, en: `${w} × ${h} = ${area} cm².` },
          visualAid: { type: 'rectangle', widthLabel: `${w} cm`, heightLabel: `${h} cm` },
        };
      }
      // 4Gg.04 Angle classification
      const deg = [35, 65, 90, 125, 145][rInt(rng, 0, 4)];
      const ansId = deg < 90 ? 'Sudut Lancip' : deg === 90 ? 'Sudut Siku-siku' : 'Sudut Tumpul';
      const ansEn = deg < 90 ? 'Acute Angle' : deg === 90 ? 'Right Angle' : 'Obtuse Angle';
      const isIdDeg = deg < 90 ? 'kurang dari 90°' : deg === 90 ? 'tepat 90°' : 'antara 90° dan 180°';
      const { choices: cEn, correctIndex: idxEn } = makeChoices(`${ansId} / ${ansEn}`, [
        'Sudut Lancip / Acute Angle',
        'Sudut Siku-siku / Right Angle',
        'Sudut Tumpul / Obtuse Angle',
        'Sudut Lurus / Straight Angle',
      ], rng);
      return {
        id,
        grade: 4,
        strand: 'geometry',
        cambridgeCode: '4Gg.04',
        cambridgeObjective: { id: 'Mengklasifikasikan sudut lancip, siku-siku, dan tumpul', en: 'Classify acute, right and obtuse angles' },
        prompt: {
          id: `Sebuah sudut berukuran ${deg}°. Termasuk jenis sudut apakah ini?`,
          en: `An angle measures ${deg}°. Which type of angle is it?`,
        },
        expression: `${deg}°`,
        spokenPrompt: {
          id: `Sebuah sudut berukuran ${deg} derajat. Termasuk jenis sudut apakah ini?`,
          en: `An angle measures ${deg} degrees. Which type of angle is it?`,
        },
        choices: cEn,
        correctIndex: idxEn,
        hint: { id: `Bandingkan besar sudut dengan sudut siku-siku (90°).`, en: `Compare the angle to a 90° right angle.` },
        explanation: {
          id: `Karena ${deg}° ${isIdDeg}, maka disebut ${ansId} (${ansEn}).`,
          en: `Because ${deg}° is ${deg < 90 ? 'less than 90°' : deg === 90 ? 'exactly 90°' : 'between 90° and 180°'}, it is an ${ansEn}.`,
        },
      };
    }

    if (strand === 'measurement') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const metres = rInt(rng, 2, 7);
        const cm = rInt(rng, 1, 9) * 10;
        const totalCm = metres * 100 + cm;
        const ans = `${totalCm} cm`;
        const { choices, correctIndex } = makeChoices(ans, [`${metres * 10 + cm} cm`, `${totalCm + 100} cm`, `${metres + cm} cm`], rng);
        return {
          id,
          grade: 4,
          strand: 'measurement',
          cambridgeCode: '4Mt.02',
          cambridgeObjective: { id: 'Mengonversi satuan panjang meter dan sentimeter', en: 'Convert metres and centimetres' },
          prompt: {
            id: `Ubah ukuran ${metres} m ${cm} cm ke dalam satuan sentimeter (cm)!`,
            en: `Convert ${metres} m ${cm} cm into centimetres (cm).`,
          },
          expression: `${metres} m ${cm} cm = ? cm`,
          spokenPrompt: {
            id: `Ubah ukuran ${metres} meter ${cm} sentimeter ke dalam satuan sentimeter!`,
            en: `Convert ${metres} metres ${cm} centimetres into centimetres.`,
          },
          choices,
          correctIndex,
          hint: { id: `1 meter = 100 cm.`, en: `1 metre = 100 cm.` },
          explanation: { id: `${metres} × 100 + ${cm} = ${totalCm} cm.`, en: `${metres} × 100 + ${cm} = ${totalCm} cm.` },
        };
      }
      if (variant === 1) {
        const litres = rInt(rng, 2, 6);
        const ml = rInt(rng, 1, 9) * 50;
        const totalMl = litres * 1000 + ml;
        const ans = `${totalMl} ml`;
        const { choices, correctIndex } = makeChoices(ans, [`${litres * 100 + ml} ml`, `${totalMl + 500} ml`, `${litres * 10 + ml} ml`], rng);
        return {
          id,
          grade: 4,
          strand: 'measurement',
          cambridgeCode: '4Mm.01',
          cambridgeObjective: { id: 'Mengonversi satuan volume liter ke mililiter', en: 'Convert litres and millilitres' },
          prompt: {
            id: `Sebuah akuarium berisi ${litres} liter ${ml} ml air. Berapa total mililiter (ml)?`,
            en: `A coral tank holds ${litres} L ${ml} ml of water. How many millilitres (ml) is that?`,
          },
          expression: `${litres} L ${ml} ml = ? ml`,
          spokenPrompt: {
            id: `Sebuah akuarium berisi ${litres} liter ${ml} mililiter air. Berapa total mililiter?`,
            en: `A coral tank holds ${litres} litres ${ml} millilitres of water. How many millilitres is that?`,
          },
          choices,
          correctIndex,
          hint: { id: `1 liter = 1.000 mililiter.`, en: `1 litre = 1000 millilitres.` },
          explanation: { id: `${litres} × 1000 + ${ml} = ${totalMl} ml.`, en: `${litres} × 1000 + ${ml} = ${totalMl} ml.` },
        };
      }
      // 4Mt.01 Elapsed time
      const startH = rInt(rng, 8, 13);
      const durMin = [35, 45, 50, 75, 90][rInt(rng, 0, 4)];
      const endTotal = startH * 60 + durMin;
      const endH = Math.floor(endTotal / 60);
      const endM = endTotal % 60;
      const pad = (n: number) => String(n).padStart(2, '0');
      const ans = `${pad(endH)}:${pad(endM)}`;
      const { choices, correctIndex } = makeChoices(ans, [`${pad(endH)}:${pad((endM + 10) % 60)}`, `${pad(endH + 1)}:${pad(endM)}`, `${pad(startH)}:${pad(durMin % 60)}`], rng);
      return {
        id,
        grade: 4,
        strand: 'measurement',
        cambridgeCode: '4Mt.01',
        cambridgeObjective: { id: 'Menghitung selisih dan durasi waktu', en: 'Calculate elapsed time' },
        prompt: {
          id: `Penyelaman dimulai pukul ${pad(startH)}:00 selama ${durMin} menit. Pukul berapa selesainya?`,
          en: `A dive starts at ${pad(startH)}:00 and lasts ${durMin} minutes. What time does it end?`,
        },
        expression: `${pad(startH)}:00 + ${durMin} min = ?`,
        spokenPrompt: {
          id: `Penyelaman dimulai pukul ${startH} nol nol selama ${durMin} menit. Pukul berapa selesainya?`,
          en: `A dive starts at ${startH} o'clock and lasts ${durMin} minutes. What time does it end?`,
        },
        choices,
        correctIndex,
        hint: { id: `Ingat setiap 60 menit sama dengan 1 jam.`, en: `Remember 60 minutes makes 1 hour.` },
        explanation: { id: `${pad(startH)}:00 ditambah ${durMin} menit adalah ${ans}.`, en: `${pad(startH)}:00 plus ${durMin} minutes is ${ans}.` },
      };
    }

    // Grade 4 algebra_data
    if (rng() > 0.45) {
      const a = rInt(rng, 12, 24);
      const b = rInt(rng, 6, 11);
      const c = rInt(rng, 10, 20);
      const d = rInt(rng, 8, 18);
      const maxBar = Math.max(a, b, c, d);
      const minBar = Math.min(a, b, c, d);
      const diff = maxBar - minBar;
      const ans = String(diff);
      const { choices, correctIndex } = makeChoices(ans, [String(maxBar + minBar), String(diff + 2), String(maxBar)], rng);
      return {
        id,
        grade: 4,
        strand: 'algebra_data',
        cambridgeCode: '4Ss.01',
        cambridgeObjective: { id: 'Membandingkan selisih data pada grafik batang', en: 'Compare differences on a bar chart' },
        prompt: {
          id: `Lihat grafik batang kerang laut. Berapa selisih antara kelompok terbanyak dan tersedikit?`,
          en: `Look at the sea shell bar chart. What is the difference between the highest and lowest bars?`,
        },
        spokenPrompt: {
          id: `Lihat grafik batang kerang laut. Berapa selisih antara kelompok terbanyak dan tersedikit?`,
          en: `Look at the sea shell bar chart. What is the difference between the highest and lowest bars?`,
        },
        choices,
        correctIndex,
        hint: { id: `Kurangkan nilai batang tertinggi (${maxBar}) dengan batang terendah (${minBar}).`, en: `Subtract the lowest bar (${minBar}) from the highest bar (${maxBar}).` },
        explanation: { id: `${maxBar} − ${minBar} = ${diff}.`, en: `${maxBar} − ${minBar} = ${diff}.` },
        visualAid: {
          type: 'bar_chart',
          bars: [
            { label: 'A', value: a },
            { label: 'B', value: b },
            { label: 'C', value: c },
            { label: 'D', value: d },
          ],
        },
      };
    }
    const mult = rInt(rng, 4, 9);
    const val = rInt(rng, 6, 12);
    const total = mult * val;
    const ans = String(val);
    const { choices, correctIndex } = makeChoices(ans, [String(val + 1), String(val - 1), String(mult)], rng);
    return {
      id,
      grade: 4,
      strand: 'algebra_data',
      cambridgeCode: '4Nc.05',
      cambridgeObjective: { id: 'Menemukan faktor pengali yang hilang', en: 'Find the missing number in multiplication equations' },
      prompt: { id: `Temukan bilangan yang tepat untuk mengganti tanda □:`, en: `Find the missing value for □:` },
      expression: `${mult} × □ = ${total}`,
      spokenPrompt: {
        id: `Temukan bilangan yang tepat: ${mult} dikali kotak sama dengan ${total}.`,
        en: `Find the missing value: ${mult} times box equals ${total}.`,
      },
      choices,
      correctIndex,
      hint: { id: `Bagi ${total} dengan ${mult}.`, en: `Divide ${total} by ${mult}.` },
      explanation: { id: `${total} ÷ ${mult} = ${val}.`, en: `${total} ÷ ${mult} = ${val}.` },
      visualAid: { type: 'balance', leftExpr: `${mult} × □`, rightExpr: String(total) },
    };
  }

  // ============================================================================
  // GRADE 5 (Cambridge Stage 5)
  // ============================================================================
  if (grade === 5) {
    if (strand === 'number') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const primes = [11, 13, 17, 19, 23, 29, 31, 37];
        const composites = [12, 14, 15, 18, 21, 24, 25, 27, 33, 35];
        const prime = primes[rInt(rng, 0, primes.length - 1)];
        const picks: string[] = [];
        while (picks.length < 3) {
          const c = String(composites[rInt(rng, 0, composites.length - 1)]);
          if (!picks.includes(c)) picks.push(c);
        }
        const ans = String(prime);
        const { choices, correctIndex } = makeChoices(ans, picks, rng);
        return {
          id,
          grade: 5,
          strand: 'number',
          cambridgeCode: '5Ni.04',
          cambridgeObjective: { id: 'Mengidentifikasi bilangan prima', en: 'Identify prime numbers' },
          prompt: { id: `Manakah di antara bilangan berikut yang merupakan bilangan PRIMA?`, en: `Which of the following is a PRIME number?` },
          spokenPrompt: { id: `Manakah di antara bilangan berikut yang merupakan bilangan prima?`, en: `Which of the following is a prime number?` },
          choices,
          correctIndex,
          hint: { id: `Bilangan prima hanya habis dibagi 1 dan dirinya sendiri.`, en: `A prime number has only two factors: 1 and itself.` },
          explanation: {
            id: `${prime} hanya memiliki 2 faktor (1 dan ${prime}), sedangkan pilihan lain bisa dibagi bilangan lain.`,
            en: `${prime} has exactly two factors (1 and ${prime}); the others are composite.`,
          },
        };
      }
      if (variant === 1) {
        const n = rInt(rng, 4, 12);
        const sq = n * n;
        const ans = String(sq);
        const { choices, correctIndex } = makeChoices(ans, [String(n * 2), String(sq + n), String((n - 1) * (n - 1))], rng);
        return {
          id,
          grade: 5,
          strand: 'number',
          cambridgeCode: '5Ni.06',
          cambridgeObjective: { id: 'Menghitung bilangan kuadrat', en: 'Recognise and calculate square numbers' },
          prompt: { id: `Berapakah hasil dari bilangan kuadrat ${n}²?`, en: `What is the square number ${n}²?` },
          expression: `${n}² = ?`,
          spokenPrompt: { id: `Berapakah hasil dari ${n} kuadrat?`, en: `What is ${n} squared?` },
          choices,
          correctIndex,
          hint: { id: `Bilangan kuadrat artinya ${n} × ${n}.`, en: `Squaring means multiplying ${n} × ${n}.` },
          explanation: { id: `${n}² = ${n} × ${n} = ${sq}.`, en: `${n}² = ${n} × ${n} = ${sq}.` },
        };
      }
      // 5Np.02 Round decimals to nearest whole
      const whole = rInt(rng, 3, 18);
      const tenths = rInt(rng, 1, 9);
      const dec = `${whole}.${tenths}`;
      const rounded = tenths >= 5 ? whole + 1 : whole;
      const ans = String(rounded);
      const { choices, correctIndex } = makeChoices(ans, [String(whole), String(whole + 1), String(whole + 2)], rng);
      return {
        id,
        grade: 5,
        strand: 'number',
        cambridgeCode: '5Np.02',
        cambridgeObjective: { id: 'Membulatkan bilangan desimal ke bilangan bulat terdekat', en: 'Round numbers with 1 decimal place to nearest whole' },
        prompt: { id: `Bulatkan bilangan desimal ${dec} ke bilangan bulat terdekat!`, en: `Round ${dec} to the nearest whole number.` },
        expression: `${dec} ≈ ?`,
        spokenPrompt: { id: `Bulatkan ${dec} ke bilangan bulat terdekat!`, en: `Round ${dec} to the nearest whole number.` },
        choices,
        correctIndex,
        hint: { id: `Lihat angka persepuluhannya (${tenths}): jika 5 atau lebih, bulatkan ke atas.`, en: `Look at the tenths digit (${tenths}): 5 or more rounds up.` },
        explanation: { id: `${dec} dibulatkan ke bilangan bulat terdekat menjadi ${rounded}.`, en: `${dec} rounds to the nearest whole number ${rounded}.` },
      };
    }

    if (strand === 'calculation') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const a = rInt(rng, 14, Math.round(35 * scale));
        const b = rInt(rng, 12, Math.round(24 * scale));
        const ans = String(a * b);
        const { choices, correctIndex } = makeChoices(ans, [String(a * b + 10), String(a * b - a), String(a * b + b)], rng);
        return {
          id,
          grade: 5,
          strand: 'calculation',
          cambridgeCode: '5Ni.02',
          cambridgeObjective: { id: 'Mengalikan bilangan dua angka', en: 'Multiply 2-digit by 2-digit numbers' },
          prompt: { id: `Hitung perkalian dua angka berikut:`, en: `Calculate the 2-digit multiplication:` },
          expression: `${a} × ${b} = ?`,
          spokenPrompt: {
            id: `Hitung perkalian dua angka berikut: ${a} dikali ${b} sama dengan berapa?`,
            en: `Calculate the 2-digit multiplication: ${a} times ${b} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Pecah ${b} menjadi puluhan dan satuan, lalu jumlahkan hasilnya.`, en: `Split ${b} into tens and ones, multiply each by ${a}, and add.` },
          explanation: { id: `${a} × ${b} = ${ans}.`, en: `${a} × ${b} = ${ans}.` },
        };
      }
      if (variant === 1) {
        const whole = rInt(rng, 2, 9);
        const decPart = rInt(rng, 1, 9);
        const num = Number(`${whole}.${decPart}`);
        const mult = rng() > 0.5 ? 10 : 100;
        const val = Math.round(num * mult);
        const ans = String(val);
        const { choices, correctIndex } = makeChoices(ans, [String(val * 10), String(val / 10), String(whole * mult + decPart)], rng);
        return {
          id,
          grade: 5,
          strand: 'calculation',
          cambridgeCode: '5Np.01',
          cambridgeObjective: { id: 'Mengalikan desimal dengan 10 atau 100', en: 'Multiply decimals by 10 and 100' },
          prompt: { id: `Hitung perkalian desimal berikut:`, en: `Multiply the decimal:` },
          expression: `${num} × ${mult} = ?`,
          spokenPrompt: {
            id: `Hitung: ${num} dikali ${mult} sama dengan berapa?`,
            en: `Calculate: ${num} times ${mult} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Geser tanda desimal ke kanan sebanyak jumlah nol pada ${mult}.`, en: `Shift the decimal digits left by ${mult === 10 ? 1 : 2} place(s).` },
          explanation: { id: `${num} × ${mult} = ${val}.`, en: `${num} × ${mult} = ${val}.` },
        };
      }
      // 5Nf.07 Add decimals
      const aInt = rInt(rng, 25, 65);
      const bInt = rInt(rng, 12, 34);
      const a = (aInt / 10).toFixed(1);
      const b = (bInt / 10).toFixed(1);
      const ans = ((aInt + bInt) / 10).toFixed(1);
      const { choices, correctIndex } = makeChoices(
        ans,
        [((aInt + bInt + 10) / 10).toFixed(1), ((aInt + bInt - 2) / 10).toFixed(1), ((aInt + bInt + 1) / 10).toFixed(1)],
        rng
      );
      return {
        id,
        grade: 5,
        strand: 'calculation',
        cambridgeCode: '5Nf.07',
        cambridgeObjective: { id: 'Menjumlahkan bilangan desimal', en: 'Add decimal numbers' },
        prompt: { id: `Hitung penjumlahan desimal berikut:`, en: `Add the decimals:` },
        expression: `${a} + ${b} = ?`,
        spokenPrompt: {
          id: `Hitung penjumlahan desimal: ${a} ditambah ${b} sama dengan berapa?`,
          en: `Add the decimals: ${a} plus ${b} equals what?`,
        },
        choices,
        correctIndex,
        hint: { id: `Sejajarkan titik desimalnya lalu jumlahkan seperti biasa.`, en: `Line up the decimal points and add column by column.` },
        explanation: { id: `${a} + ${b} = ${ans}.`, en: `${a} + ${b} = ${ans}.` },
      };
    }

    if (strand === 'fractions') {
      const variant = pickIdx(4);
      if (variant === 0) {
        const percents = [10, 20, 25, 50, 75];
        const pct = percents[rInt(rng, 0, percents.length - 1)];
        const base = pct === 25 || pct === 75 ? rInt(rng, 2, 12) * 4 : rInt(rng, 2, 15) * 10;
        const val = (pct / 100) * base;
        const ans = String(val);
        const { choices, correctIndex } = makeChoices(ans, [String(val + 5), String(Math.max(1, val - 4)), String(val * 2)], rng);
        return {
          id,
          grade: 5,
          strand: 'fractions',
          cambridgeCode: '5Nf.06',
          cambridgeObjective: { id: 'Menghitung persentase dari suatu bilangan', en: 'Find percentages of whole numbers' },
          prompt: { id: `Hitung ${pct}% dari ${base}!`, en: `What is ${pct}% of ${base}?` },
          expression: `${pct}% × ${base} = ?`,
          spokenPrompt: { id: `Hitung ${pct} persen dari ${base}!`, en: `What is ${pct} percent of ${base}?` },
          choices,
          correctIndex,
          hint: { id: `${pct}% sama dengan ${pct}/100.`, en: `${pct}% means ${pct}/100 of ${base}.` },
          explanation: { id: `(${pct} ÷ 100) × ${base} = ${ans}.`, en: `(${pct} ÷ 100) × ${base} = ${ans}.` },
        };
      }
      if (variant === 1) {
        const den = [4, 5, 6, 8, 10][rInt(rng, 0, 4)];
        const a = rInt(rng, 1, Math.floor(den / 2));
        const b = rInt(rng, 1, den - a - 1);
        const ans = `${a + b}/${den}`;
        const { choices, correctIndex } = makeChoices(ans, [`${a + b}/${den * 2}`, `${a + b + 1}/${den}`, `${Math.max(1, a + b - 1)}/${den}`], rng);
        return {
          id,
          grade: 5,
          strand: 'fractions',
          cambridgeCode: '5Nf.04',
          cambridgeObjective: { id: 'Menjumlahkan pecahan berpenyebut sama', en: 'Add fractions with the same denominator' },
          prompt: { id: `Hitung penjumlahan pecahan berikut:`, en: `Add these fractions:` },
          expression: `${a}/${den} + ${b}/${den} = ?`,
          spokenPrompt: {
            id: `Hitung penjumlahan pecahan berikut: ${a}/${den} ditambah ${b}/${den} sama dengan berapa?`,
            en: `Add these fractions: ${a}/${den} plus ${b}/${den} equals what?`,
          },
          choices,
          correctIndex,
          hint: { id: `Karena penyebut sudah sama (${den}), cukup jumlahkan pembilangnya.`, en: `Keep the denominator ${den} and add the numerators.` },
          explanation: { id: `(${a} + ${b})/${den} = ${ans}.`, en: `(${a} + ${b})/${den} = ${ans}.` },
        };
      }
      if (variant === 2) {
        const den = [3, 4, 5][rInt(rng, 0, 2)];
        const whole = rInt(rng, 1, 3);
        const rem = rInt(rng, 1, den - 1);
        const top = whole * den + rem;
        const ans = `${whole} ${rem}/${den}`;
        const { choices, correctIndex } = makeChoices(ans, [`${whole + 1} ${rem}/${den}`, `${rem} ${whole}/${den}`, `${whole} ${rem}/${den + 1}`], rng);
        return {
          id,
          grade: 5,
          strand: 'fractions',
          cambridgeCode: '5Nf.02',
          cambridgeObjective: { id: 'Mengubah pecahan biasa menjadi pecahan campuran', en: 'Convert improper fractions to mixed numbers' },
          prompt: {
            id: `Ubahlah pecahan ${top}/${den} menjadi pecahan campuran!`,
            en: `Convert the improper fraction ${top}/${den} into a mixed number.`,
          },
          expression: `${top}/${den} = ?`,
          spokenPrompt: {
            id: `Ubahlah pecahan ${top}/${den} menjadi pecahan campuran!`,
            en: `Convert the improper fraction ${top}/${den} into a mixed number.`,
          },
          choices,
          correctIndex,
          hint: { id: `Bagi ${top} dengan ${den}: hasil baginya adalah bilangan bulat, sisanya menjadi pembilang.`, en: `Divide ${top} by ${den}: quotient is the whole number, remainder stays over ${den}.` },
          explanation: { id: `${top} ÷ ${den} = ${whole} sisa ${rem}, jadi ${ans}.`, en: `${top} ÷ ${den} = ${whole} remainder ${rem}, so ${ans}.` },
        };
      }
      // 5Nf.08 Fraction-Percentage equivalence
      const eqList = [
        { frac: '3/5', pct: '60%', alt: ['35%', '50%', '75%'] },
        { frac: '2/5', pct: '40%', alt: ['25%', '20%', '50%'] },
        { frac: '4/5', pct: '80%', alt: ['45%', '75%', '90%'] },
        { frac: '3/10', pct: '30%', alt: ['3%', '13%', '33%'] },
      ];
      const pick = eqList[rInt(rng, 0, eqList.length - 1)];
      const { choices, correctIndex } = makeChoices(pick.pct, pick.alt, rng);
      return {
        id,
        grade: 5,
        strand: 'fractions',
        cambridgeCode: '5Nf.08',
        cambridgeObjective: { id: 'Menghubungkan pecahan dengan persentase', en: 'Recognise fraction and percentage equivalents' },
        prompt: {
          id: `Pecahan ${pick.frac} senilai dengan berapa persen (%)?`,
          en: `What percentage is equivalent to the fraction ${pick.frac}?`,
        },
        expression: `${pick.frac} = ? %`,
        spokenPrompt: {
          id: `Pecahan ${pick.frac} senilai dengan berapa persen?`,
          en: `What percentage is equivalent to the fraction ${pick.frac}?`,
        },
        choices,
        correctIndex,
        hint: { id: `Kalikan pecahan dengan 100%.`, en: `Multiply the fraction by 100%.` },
        explanation: { id: `${pick.frac} × 100% = ${pick.pct}.`, en: `${pick.frac} × 100% = ${pick.pct}.` },
      };
    }

    if (strand === 'geometry') {
      const variant = pickIdx(4);
      if (variant === 0) {
        const w = rInt(rng, 6, Math.round(15 * scale));
        const h = rInt(rng, 4, Math.round(11 * scale));
        const area = w * h;
        const ans = `${area} cm²`;
        const { choices, correctIndex } = makeChoices(ans, [`${2 * (w + h)} cm²`, `${area + w} cm²`, `${area - h} cm²`], rng);
        return {
          id,
          grade: 5,
          strand: 'geometry',
          cambridgeCode: '5Gg.02',
          cambridgeObjective: { id: 'Menghitung luas persegi panjang', en: 'Calculate the area of rectangles' },
          prompt: {
            id: `Hitung luas persegi panjang dengan panjang ${w} cm dan lebar ${h} cm!`,
            en: `Find the area of a rectangle with length ${w} cm and width ${h} cm.`,
          },
          spokenPrompt: {
            id: `Hitung luas persegi panjang dengan panjang ${w} sentimeter dan lebar ${h} sentimeter!`,
            en: `Find the area of a rectangle with length ${w} centimetres and width ${h} centimetres.`,
          },
          choices,
          correctIndex,
          hint: { id: `Luas = panjang × lebar.`, en: `Area = length × width.` },
          explanation: { id: `${w} × ${h} = ${area} cm².`, en: `${w} × ${h} = ${area} cm².` },
          visualAid: { type: 'rectangle', widthLabel: `${w} cm`, heightLabel: `${h} cm` },
        };
      }
      if (variant === 1) {
        const a1 = rInt(rng, 35, 75);
        const a2 = rInt(rng, 35, 75);
        const a3 = 180 - a1 - a2;
        const ans = `${a3}°`;
        const { choices, correctIndex } = makeChoices(ans, [`${a3 + 10}°`, `${a3 - 10}°`, `${360 - a1 - a2}°`], rng);
        return {
          id,
          grade: 5,
          strand: 'geometry',
          cambridgeCode: '5Gg.04',
          cambridgeObjective: { id: 'Menghitung sudut ketiga pada segitiga', en: 'Calculate missing angles in a triangle' },
          prompt: {
            id: `Dua sudut sebuah segitiga adalah ${a1}° dan ${a2}°. Berapakah besar sudut ketiganya?`,
            en: `Two angles of a triangle are ${a1}° and ${a2}°. What is the third angle?`,
          },
          expression: `${a1}° + ${a2}° + ? = 180°`,
          spokenPrompt: {
            id: `Dua sudut sebuah segitiga adalah ${a1} derajat dan ${a2} derajat. Berapakah besar sudut ketiganya?`,
            en: `Two angles of a triangle are ${a1} degrees and ${a2} degrees. What is the third angle?`,
          },
          choices,
          correctIndex,
          hint: { id: `Jumlah ketiga sudut segitiga selalu 180°.`, en: `All three angles in a triangle sum to 180°.` },
          explanation: { id: `180° − (${a1}° + ${a2}°) = ${a3}°.`, en: `180° − (${a1}° + ${a2}°) = ${a3}°.` },
          visualAid: { type: 'triangle', angleA: `${a1}°`, angleB: `${a2}°`, angleC: '?' },
        };
      }
      if (variant === 2) {
        const a1 = rInt(rng, 45, 135);
        const a2 = 180 - a1;
        const ans = `${a2}°`;
        const { choices, correctIndex } = makeChoices(ans, [`${90 - Math.min(80, a1)}°`, `${a2 + 15}°`, `${360 - a1}°`], rng);
        return {
          id,
          grade: 5,
          strand: 'geometry',
          cambridgeCode: '5Gg.05',
          cambridgeObjective: { id: 'Menghitung sudut berpelurus (garis lurus 180°)', en: 'Calculate missing angles on a straight line' },
          prompt: {
            id: `Dua sudut membentuk sebuah garis lurus. Jika sudut pertama ${a1}°, berapa sudut kedua?`,
            en: `Two angles lie on a straight line. If one angle is ${a1}°, what is the other?`,
          },
          expression: `${a1}° + ? = 180°`,
          spokenPrompt: {
            id: `Dua sudut membentuk garis lurus. Jika sudut pertama ${a1} derajat, berapa sudut kedua?`,
            en: `Two angles lie on a straight line. If one angle is ${a1} degrees, what is the other?`,
          },
          choices,
          correctIndex,
          hint: { id: `Sudut pada garis lurus berjumlah 180°.`, en: `Angles on a straight line add up to 180°.` },
          explanation: { id: `180° − ${a1}° = ${a2}°.`, en: `180° − ${a1}° = ${a2}°.` },
        };
      }
      // 5Gp.01 Coordinates
      const x = rInt(rng, 1, 6);
      const y = rInt(rng, 2, 7);
      const dx = rInt(rng, 2, 4);
      const ans = `(${x + dx}, ${y})`;
      const { choices, correctIndex } = makeChoices(ans, [`(${x}, ${y + dx})`, `(${x - 1}, ${y})`, `(${y}, ${x + dx})`], rng);
      return {
        id,
        grade: 5,
        strand: 'geometry',
        cambridgeCode: '5Gp.01',
        cambridgeObjective: { id: 'Menggeser titik koordinat (x, y) di kuadran pertama', en: 'Translate coordinates in the first quadrant' },
        prompt: {
          id: `Titik berada di koordinat (${x}, ${y}) lalu digeser ${dx} satuan ke KANAN. Di mana posisi barunya?`,
          en: `A point is at (${x}, ${y}) and moves ${dx} units RIGHT. What are its new coordinates?`,
        },
        expression: `(${x}, ${y}) → +${dx}x`,
        spokenPrompt: {
          id: `Titik berada di koordinat ${x}, ${y} lalu digeser ${dx} satuan ke kanan. Di mana posisi barunya?`,
          en: `A point is at coordinates ${x}, ${y} and moves ${dx} units right. What are its new coordinates?`,
        },
        choices,
        correctIndex,
        hint: { id: `Bergeser ke kanan menambah nilai koordinat pertama (x), sedangkan y tetap.`, en: `Moving right adds to the first coordinate (x); y stays the same.` },
        explanation: { id: `(${x} + ${dx}, ${y}) = ${ans}.`, en: `(${x} + ${dx}, ${y}) = ${ans}.` },
      };
    }

    if (strand === 'measurement') {
      const variant = pickIdx(3);
      if (variant === 0) {
        const km = rInt(rng, 1, 6);
        const dec = rInt(rng, 1, 9);
        const totalM = km * 1000 + dec * 100;
        const ans = `${totalM} m`;
        const { choices, correctIndex } = makeChoices(ans, [`${km * 100 + dec * 10} m`, `${totalM + 500} m`, `${km * 1000 + dec} m`], rng);
        return {
          id,
          grade: 5,
          strand: 'measurement',
          cambridgeCode: '5Mm.01',
          cambridgeObjective: { id: 'Mengonversi satuan metrik desimal (km ke m)', en: 'Convert decimal metric lengths (km to m)' },
          prompt: {
            id: `Jarak menara langit adalah ${km}.${dec} km. Berapa jaraknya dalam meter (m)?`,
            en: `The sky bridge is ${km}.${dec} km long. How many metres (m) is that?`,
          },
          expression: `${km}.${dec} km = ? m`,
          spokenPrompt: {
            id: `Jarak menara langit adalah ${km} koma ${dec} kilometer. Berapa jaraknya dalam meter?`,
            en: `The sky bridge is ${km} point ${dec} kilometres long. How many metres is that?`,
          },
          choices,
          correctIndex,
          hint: { id: `1 km = 1.000 m, jadi kalikan ${km}.${dec} dengan 1.000.`, en: `1 km = 1000 m, so multiply ${km}.${dec} by 1000.` },
          explanation: { id: `${km}.${dec} × 1000 = ${totalM} m.`, en: `${km}.${dec} × 1000 = ${totalM} m.` },
        };
      }
      if (variant === 1) {
        const side = rInt(rng, 4, 12);
        const perim = side * 6;
        const ans = `${perim} cm`;
        const { choices, correctIndex } = makeChoices(ans, [`${side * 5} cm`, `${side * 4} cm`, `${side * 8} cm`], rng);
        return {
          id,
          grade: 5,
          strand: 'measurement',
          cambridgeCode: '5Gg.03',
          cambridgeObjective: { id: 'Menghitung keliling segi banyak beraturan', en: 'Calculate the perimeter of regular polygons' },
          prompt: {
            id: `Sebuah segi enam beraturan memiliki panjang setiap sisi ${side} cm. Berapa kelilingnya?`,
            en: `A regular hexagon has sides of ${side} cm each. What is its perimeter?`,
          },
          expression: `6 × ${side} cm = ?`,
          spokenPrompt: {
            id: `Sebuah segi enam beraturan memiliki panjang setiap sisi ${side} sentimeter. Berapa kelilingnya?`,
            en: `A regular hexagon has sides of ${side} centimetres each. What is its perimeter?`,
          },
          choices,
          correctIndex,
          hint: { id: `Segi enam punya 6 sisi sama panjang.`, en: `A hexagon has 6 equal sides.` },
          explanation: { id: `6 × ${side} = ${perim} cm.`, en: `6 × ${side} = ${perim} cm.` },
        };
      }
      // 5Mt.01 Timetable duration
      const startH = rInt(rng, 8, 12);
      const startM = 20;
      const addH = rInt(rng, 1, 2);
      const addM = 45;
      const totalM = startH * 60 + startM + addH * 60 + addM;
      const endH = Math.floor(totalM / 60);
      const endM = totalM % 60;
      const ans = `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
      const { choices, correctIndex } = makeChoices(ans, [
        `${String(endH).padStart(2, '0')}:${String((endM + 10) % 60).padStart(2, '0')}`,
        `${String(endH - 1).padStart(2, '0')}:${String(endM).padStart(2, '0')}`,
        `${String(startH + addH).padStart(2, '0')}:65`,
      ], rng);
      return {
        id,
        grade: 5,
        strand: 'measurement',
        cambridgeCode: '5Mt.01',
        cambridgeObjective: { id: 'Membaca jadwal dan menghitung waktu tiba', en: 'Calculate arrival time on a timetable' },
        prompt: {
          id: `Balon udara berangkat pukul ${startH}:${startM} selama ${addH} jam ${addM} menit. Pukul berapa tiba?`,
          en: `An airship departs at ${startH}:${startM} for ${addH} hours ${addM} minutes. When does it arrive?`,
        },
        expression: `${startH}:${startM} + ${addH}h ${addM}m = ?`,
        spokenPrompt: {
          id: `Balon udara berangkat pukul ${startH} lewat ${startM} selama ${addH} jam ${addM} menit. Pukul berapa tiba?`,
          en: `An airship departs at ${startH}:${startM} for ${addH} hours ${addM} minutes. When does it arrive?`,
        },
        choices,
        correctIndex,
        hint: { id: `Jumlahkan menit: 20 + 45 = 65 menit = 1 jam 5 menit.`, en: `Add the minutes: 20 + 45 = 65 mins = 1 hour 5 mins.` },
        explanation: { id: `${startH}:20 + ${addH} jam ${addM} menit = ${ans}.`, en: `${startH}:20 + ${addH}h ${addM}m = ${ans}.` },
      };
    }

    // Grade 5 algebra_data
    const variant = pickIdx(3);
    if (variant === 0) {
      const m = rInt(rng, 10, 22);
      const d = rInt(rng, 2, 5);
      const nums = [m - d, m, m + d];
      const ans = String(m);
      const { choices, correctIndex } = makeChoices(ans, [String(m + 2), String(m - 2), String(m * 3)], rng);
      return {
        id,
        grade: 5,
        strand: 'algebra_data',
        cambridgeCode: '5Ss.01',
        cambridgeObjective: { id: 'Menghitung nilai rata-rata (mean)', en: 'Find the mean of a set of numbers' },
        prompt: {
          id: `Tentukan nilai rata-rata dari data pada grafik: ${nums.join(', ')}`,
          en: `Find the mean average of these scores: ${nums.join(', ')}`,
        },
        expression: `Mean(${nums.join(', ')}) = ?`,
        spokenPrompt: {
          id: `Tentukan nilai rata-rata dari data: ${nums.join(', ')}.`,
          en: `Find the mean average of these scores: ${nums.join(', ')}.`,
        },
        choices,
        correctIndex,
        hint: { id: `Jumlahkan semua angka lalu bagi 3.`, en: `Add the three numbers together and divide by 3.` },
        explanation: { id: `(${nums.join(' + ')}) ÷ 3 = ${m * 3} ÷ 3 = ${m}.`, en: `(${nums.join(' + ')}) ÷ 3 = ${m * 3} ÷ 3 = ${m}.` },
        visualAid: {
          type: 'bar_chart',
          bars: [
            { label: 'Tes 1', value: nums[0] },
            { label: 'Tes 2', value: nums[1] },
            { label: 'Tes 3', value: nums[2] },
          ],
        },
      };
    }
    if (variant === 1) {
      const base = rInt(rng, 4, 10);
      const sorted = [base, base + 2, base + 5, base + 9, base + 12];
      const shuffled = [sorted[2], sorted[0], sorted[4], sorted[1], sorted[3]];
      const ans = String(sorted[2]);
      const { choices, correctIndex } = makeChoices(ans, [String(sorted[1]), String(sorted[3]), String(sorted[0])], rng);
      return {
        id,
        grade: 5,
        strand: 'algebra_data',
        cambridgeCode: '5Ss.02',
        cambridgeObjective: { id: 'Menemukan median (nilai tengah) dari sekumpulan data', en: 'Find the median of a set of numbers' },
        prompt: {
          id: `Tentukan MEDIAN (nilai tengah) dari data berikut: ${shuffled.join(', ')}`,
          en: `Find the MEDIAN (middle value) of these numbers: ${shuffled.join(', ')}`,
        },
        spokenPrompt: {
          id: `Tentukan median dari data berikut: ${shuffled.join(', ')}.`,
          en: `Find the median of these numbers: ${shuffled.join(', ')}.`,
        },
        choices,
        correctIndex,
        hint: { id: `Urutkan data dari yang terkecil ke terbesar dulu, lalu ambil angka di tengah.`, en: `Order the numbers from smallest to largest first, then pick the middle one.` },
        explanation: {
          id: `Setelah diurutkan (${sorted.join(', ')}), angka paling tengah adalah ${ans}.`,
          en: `In order (${sorted.join(', ')}), the middle value is ${ans}.`,
        },
      };
    }
    // 5Sp.01 Probability
    const probCases = [
      {
        pId: 'Sebuah dadu biasa bersisi 6 dilempar. Peluang muncul angka 7 adalah...',
        pEn: 'A standard 6-sided dice is rolled. Getting a 7 is...',
        ans: 'Mustahil / Impossible',
        alts: ['Pasti / Certain', 'Sama Kuat / Even Chance', 'Sangat Mungkin / Likely'],
        expId: 'Dadu hanya memiliki angka 1 sampai 6, jadi angka 7 mustahil muncul.',
        expEn: 'A 6-sided dice only has 1 to 6, so rolling 7 is impossible.',
      },
      {
        pId: 'Sekeping koin dilempar sekali. Peluang muncul sisi Angka adalah...',
        pEn: 'A fair coin is flipped once. Getting Heads is...',
        ans: 'Sama Kuat / Even Chance',
        alts: ['Mustahil / Impossible', 'Pasti / Certain', 'Jarang / Unlikely'],
        expId: 'Koin punya 2 sisi sama besar (50:50), jadi peluangnya sama kuat.',
        expEn: 'A coin has 2 equally likely sides, so it is an even chance.',
      },
    ];
    const pick = probCases[rInt(rng, 0, probCases.length - 1)];
    const { choices, correctIndex } = makeChoices(pick.ans, pick.alts, rng);
    return {
      id,
      grade: 5,
      strand: 'algebra_data',
      cambridgeCode: '5Sp.01',
      cambridgeObjective: { id: 'Menggunakan bahasa peluang kejadian', en: 'Describe the likelihood of events' },
      prompt: { id: pick.pId, en: pick.pEn },
      spokenPrompt: { id: pick.pId, en: pick.pEn },
      choices,
      correctIndex,
      hint: { id: `Hitung berapa banyak kemungkinan hasil yang diinginkan.`, en: `Think about how many outcomes can happen.` },
      explanation: { id: pick.expId, en: pick.expEn },
    };
  }

  // ============================================================================
  // GRADE 6 (Cambridge Stage 6)
  // ============================================================================
  if (strand === 'number') {
    const variant = pickIdx(3);
    if (variant === 0) {
      const start = -rInt(rng, 3, 12);
      const step = rInt(rng, 5, 18);
      const val = start + step;
      const ans = String(val);
      const { choices, correctIndex } = makeChoices(ans, [String(val - 2), String(start - step), String(val + 3)], rng);
      return {
        id,
        grade: 6,
        strand: 'number',
        cambridgeCode: '6Ni.02',
        cambridgeObjective: { id: 'Menghitung penjumlahan bilangan bulat negatif', en: 'Add positive and negative integers' },
        prompt: {
          id: `Suhu awal ruang teleskop adalah ${start}°C lalu naik ${step}°C. Berapa suhu sekarang?`,
          en: `The observatory temperature was ${start}°C and rose by ${step}°C. What is the temperature now?`,
        },
        expression: `${start} + ${step} = ?`,
        spokenPrompt: {
          id: `Suhu awal ruang teleskop adalah ${start}°C lalu naik ${step}°C. Berapa suhu sekarang?`,
          en: `The observatory temperature was ${start}°C and rose by ${step}°C. What is the temperature now?`,
        },
        choices,
        correctIndex,
        hint: { id: `Mulai dari ${start} pada garis bilangan dan melangkah ${step} satuan ke kanan.`, en: `Start at ${start} on a number line and move ${step} units right.` },
        explanation: { id: `${start} + ${step} = ${val}°C.`, en: `${start} + ${step} = ${val}°C.` },
        visualAid: { type: 'number_line', start: -15, end: 15, highlight: start },
      };
    }
    if (variant === 1) {
      const pairs: Array<[number, number]> = [[12, 18], [16, 24], [15, 25], [18, 27], [14, 21]];
      const [a, b] = pairs[rInt(rng, 0, pairs.length - 1)];
      const askLcm = rng() > 0.5;
      const hcf = gcd(a, b);
      const lcm = (a * b) / hcf;
      if (askLcm) {
        const ans = String(lcm);
        const { choices, correctIndex } = makeChoices(ans, [String(hcf), String(lcm * 2), String(a + b)], rng);
        return {
          id,
          grade: 6,
          strand: 'number',
          cambridgeCode: '6Ni.04',
          cambridgeObjective: { id: 'Menemukan Kelipatan Persekutuan Terkecil (KPK / LCM)', en: 'Find the Lowest Common Multiple (LCM)' },
          prompt: {
            id: `Berapakah KPK (Kelipatan Persekutuan Terkecil) dari ${a} dan ${b}?`,
            en: `What is the Lowest Common Multiple (LCM) of ${a} and ${b}?`,
          },
          expression: `KPK(${a}, ${b}) = ?`,
          spokenPrompt: {
            id: `Berapakah K P K dari ${a} dan ${b}?`,
            en: `What is the lowest common multiple of ${a} and ${b}?`,
          },
          choices,
          correctIndex,
          hint: { id: `Cari bilangan kelipatan terkecil yang habis dibagi ${a} dan ${b}.`, en: `List multiples of ${b} until you find one divisible by ${a}.` },
          explanation: { id: `KPK dari ${a} dan ${b} adalah ${lcm}.`, en: `The LCM of ${a} and ${b} is ${lcm}.` },
        };
      }
      const ans = String(hcf);
      const { choices, correctIndex } = makeChoices(ans, [String(hcf * 2), String(Math.max(1, hcf - 2)), String(lcm)], rng);
      return {
        id,
        grade: 6,
        strand: 'number',
        cambridgeCode: '6Ni.04',
        cambridgeObjective: { id: 'Menemukan Faktor Persekutuan Terbesar (FPB / HCF)', en: 'Find the Highest Common Factor (HCF)' },
        prompt: {
          id: `Berapakah FPB (Faktor Persekutuan Terbesar) dari ${a} dan ${b}?`,
          en: `What is the Highest Common Factor (HCF) of ${a} and ${b}?`,
        },
        expression: `FPB(${a}, ${b}) = ?`,
        spokenPrompt: {
          id: `Berapakah F P B dari ${a} dan ${b}?`,
          en: `What is the highest common factor of ${a} and ${b}?`,
        },
        choices,
        correctIndex,
        hint: { id: `Cari bilangan terbesar yang dapat membagi habis ${a} dan ${b}.`, en: `Find the largest number that divides both ${a} and ${b} evenly.` },
        explanation: { id: `FPB dari ${a} dan ${b} adalah ${hcf}.`, en: `The HCF of ${a} and ${b} is ${hcf}.` },
      };
    }
    // 6Ni.05 Cube numbers & square roots
    const n = rInt(rng, 2, 6);
    const cube = n * n * n;
    const ans = String(cube);
    const { choices, correctIndex } = makeChoices(ans, [String(n * n), String(n * 3), String(cube + n)], rng);
    return {
      id,
      grade: 6,
      strand: 'number',
      cambridgeCode: '6Ni.05',
      cambridgeObjective: { id: 'Menghitung bilangan pangkat tiga (kubik)', en: 'Calculate cube numbers' },
      prompt: { id: `Hitung hasil bilangan pangkat tiga ${n}³:`, en: `Calculate the cube number ${n}³:` },
      expression: `${n}³ = ?`,
      spokenPrompt: { id: `Hitung hasil dari ${n} pangkat tiga!`, en: `Calculate ${n} cubed!` },
      choices,
      correctIndex,
      hint: { id: `${n}³ = ${n} × ${n} × ${n}.`, en: `${n}³ means ${n} × ${n} × ${n}.` },
      explanation: { id: `${n} × ${n} × ${n} = ${cube}.`, en: `${n} × ${n} × ${n} = ${cube}.` },
    };
  }

  if (strand === 'calculation') {
    const variant = pickIdx(3);
    if (variant === 0) {
      const a = rInt(rng, 4, 14);
      const b = rInt(rng, 2, 6);
      const c = rInt(rng, 3, 9);
      const val = a + b * c;
      const ans = String(val);
      const wrongOrder = (a + b) * c;
      const { choices, correctIndex } = makeChoices(ans, [String(wrongOrder), String(val + b), String(val - c)], rng);
      return {
        id,
        grade: 6,
        strand: 'calculation',
        cambridgeCode: '6Ni.03',
        cambridgeObjective: { id: 'Menerapkan urutan operasi hitung (BODMAS)', en: 'Use order of operations (brackets, multiply/divide, add/subtract)' },
        prompt: {
          id: `Gunakan aturan urutan operasi (perkalian sebelum penjumlahan):`,
          en: `Apply the order of operations:`,
        },
        expression: `${a} + ${b} × ${c} = ?`,
        spokenPrompt: {
          id: `Gunakan aturan urutan operasi. Hitung ${a} ditambah ${b} dikali ${c}.`,
          en: `Apply the order of operations. Calculate ${a} plus ${b} times ${c}.`,
        },
        choices,
        correctIndex,
        hint: { id: `Kerjakan ${b} × ${c} terlebih dahulu!`, en: `Multiply ${b} × ${c} before adding ${a}.` },
        explanation: { id: `${b} × ${c} = ${b * c}, lalu ${a} + ${b * c} = ${val}.`, en: `${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${val}.` },
      };
    }
    if (variant === 1) {
      const a = rInt(rng, 3, 9);
      const b = rInt(rng, 2, 6);
      const c = rInt(rng, 2, 5);
      const d = rInt(rng, 1, 5);
      const val = (a + b) * c - d;
      const ans = String(val);
      const { choices, correctIndex } = makeChoices(ans, [String(a + b * c - d), String((a + b) * (c - d)), String(val + c)], rng);
      return {
        id,
        grade: 6,
        strand: 'calculation',
        cambridgeCode: '6Ni.03',
        cambridgeObjective: { id: 'Menyelesaikan operasi bertanda kurung (BODMAS)', en: 'Use brackets in order of operations' },
        prompt: { id: `Kerjakan tanda kurung terlebih dahulu:`, en: `Solve brackets first using BODMAS:` },
        expression: `(${a} + ${b}) × ${c} − ${d} = ?`,
        spokenPrompt: {
          id: `Kerjakan tanda kurung dahulu: buka kurung ${a} ditambah ${b} tutup kurung dikali ${c} dikurangi ${d}.`,
          en: `Solve brackets first: open bracket ${a} plus ${b} close bracket times ${c} minus ${d}.`,
        },
        choices,
        correctIndex,
        hint: { id: `Hitung (${a} + ${b}) = ${a + b}, lalu kalikan ${c}, baru kurangi ${d}.`, en: `Calculate ${a} + ${b} = ${a + b}, multiply by ${c}, then subtract ${d}.` },
        explanation: {
          id: `${a + b} × ${c} − ${d} = ${(a + b) * c} − ${d} = ${val}.`,
          en: `${a + b} × ${c} − ${d} = ${(a + b) * c} − ${d} = ${val}.`,
        },
      };
    }
    // 6Nf.06 Decimal multiplication
    const decInt = rInt(rng, 12, 35);
    const whole = rInt(rng, 3, 7);
    const decStr = (decInt / 10).toFixed(1);
    const prod = (decInt * whole) / 10;
    const ans = Number.isInteger(prod) ? String(prod) : prod.toFixed(1);
    const { choices, correctIndex } = makeChoices(
      ans,
      [((decInt * whole + 10) / 10).toFixed(1), ((decInt * whole - 5) / 10).toFixed(1), String(decInt * whole)],
      rng
    );
    return {
      id,
      grade: 6,
      strand: 'calculation',
      cambridgeCode: '6Nf.06',
      cambridgeObjective: { id: 'Mengalikan desimal dengan bilangan bulat', en: 'Multiply decimals by whole numbers' },
      prompt: { id: `Hitung perkalian desimal berikut:`, en: `Multiply the decimal by the whole number:` },
      expression: `${decStr} × ${whole} = ?`,
      spokenPrompt: {
        id: `Hitung perkalian desimal: ${decStr} dikali ${whole} sama dengan berapa?`,
        en: `Multiply the decimal: ${decStr} times ${whole} equals what?`,
      },
      choices,
      correctIndex,
      hint: { id: `Kalikan ${decInt} × ${whole}, lalu letakkan 1 angka di belakang koma.`, en: `Multiply ${decInt} × ${whole}, then place 1 decimal digit.` },
      explanation: { id: `${decStr} × ${whole} = ${ans}.`, en: `${decStr} × ${whole} = ${ans}.` },
    };
  }

  if (strand === 'fractions') {
    const variant = pickIdx(3);
    if (variant === 0) {
      const prices = [40, 60, 80, 100, 120, 200];
      const discounts = [10, 20, 25, 30];
      const price = prices[rInt(rng, 0, prices.length - 1)];
      const disc = discounts[rInt(rng, 0, discounts.length - 1)];
      const finalPrice = price - (price * disc) / 100;
      const ans = String(finalPrice);
      const { choices, correctIndex } = makeChoices(ans, [String((price * disc) / 100), String(price - disc), String(finalPrice + 10)], rng);
      return {
        id,
        grade: 6,
        strand: 'fractions',
        cambridgeCode: '6Nf.07',
        cambridgeObjective: { id: 'Menyelesaikan masalah diskon persentase', en: 'Solve percentage discount problems' },
        prompt: {
          id: `Sebuah peta bintang berharga ${price} koin mendapat diskon ${disc}%. Berapa harga setelah diskon?`,
          en: `A star chart costs ${price} coins and has a ${disc}% discount. What is the sale price?`,
        },
        expression: `${price} − ${disc}% = ?`,
        spokenPrompt: {
          id: `Sebuah peta bintang berharga ${price} koin mendapat diskon ${disc} persen. Berapa harga setelah diskon?`,
          en: `A star chart costs ${price} coins and has a ${disc} percent discount. What is the sale price?`,
        },
        choices,
        correctIndex,
        hint: { id: `Hitung ${disc}% dari ${price}, lalu kurangkan dari ${price}.`, en: `Find ${disc}% of ${price}, then subtract from ${price}.` },
        explanation: {
          id: `Diskon = ${(price * disc) / 100}. Harga akhir = ${price} − ${(price * disc) / 100} = ${finalPrice}.`,
          en: `Discount = ${(price * disc) / 100}, so sale price = ${price} − ${(price * disc) / 100} = ${finalPrice}.`,
        },
      };
    }
    if (variant === 1) {
      const cases = [
        { a: '1/2', b: '3/4', ans: '3/8', alts: ['4/6', '3/6', '1/4'] },
        { a: '2/3', b: '1/5', ans: '2/15', alts: ['3/8', '2/8', '3/15'] },
        { a: '3/4', b: '1/2', ans: '3/8', alts: ['4/6', '1/8', '3/4'] },
        { a: '2/5', b: '3/7', ans: '6/35', alts: ['5/12', '6/12', '5/35'] },
      ];
      const pick = cases[rInt(rng, 0, cases.length - 1)];
      const { choices, correctIndex } = makeChoices(pick.ans, pick.alts, rng);
      return {
        id,
        grade: 6,
        strand: 'fractions',
        cambridgeCode: '6Nf.03',
        cambridgeObjective: { id: 'Mengalikan dua pecahan biasa', en: 'Multiply proper fractions' },
        prompt: { id: `Hitung perkalian dua pecahan berikut:`, en: `Multiply these two fractions:` },
        expression: `${pick.a} × ${pick.b} = ?`,
        spokenPrompt: {
          id: `Hitung perkalian pecahan: ${pick.a} dikali ${pick.b} sama dengan berapa?`,
          en: `Multiply these fractions: ${pick.a} times ${pick.b} equals what?`,
        },
        choices,
        correctIndex,
        hint: { id: `Kalikan pembilang × pembilang, dan penyebut × penyebut.`, en: `Multiply numerator × numerator, and denominator × denominator.` },
        explanation: { id: `${pick.a} × ${pick.b} = ${pick.ans}.`, en: `${pick.a} × ${pick.b} = ${pick.ans}.` },
      };
    }
    // 6Nf.01 Simplify fraction
    const simpList = [
      { raw: '6/8', ans: '3/4', alts: ['2/4', '3/8', '1/2'] },
      { raw: '9/12', ans: '3/4', alts: ['3/6', '2/3', '4/6'] },
      { raw: '10/15', ans: '2/3', alts: ['5/3', '2/5', '1/3'] },
      { raw: '8/20', ans: '2/5', alts: ['4/5', '2/10', '1/4'] },
    ];
    const pick = simpList[rInt(rng, 0, simpList.length - 1)];
    const { choices, correctIndex } = makeChoices(pick.ans, pick.alts, rng);
    return {
      id,
      grade: 6,
      strand: 'fractions',
      cambridgeCode: '6Nf.01',
      cambridgeObjective: { id: 'Menyederhanakan pecahan ke bentuk paling sederhana', en: 'Simplify fractions to lowest terms' },
      prompt: { id: `Sederhanakan pecahan ${pick.raw} ke bentuk paling sederhana!`, en: `Simplify the fraction ${pick.raw} to its lowest terms.` },
      expression: `${pick.raw} = ?`,
      spokenPrompt: { id: `Sederhanakan pecahan ${pick.raw} ke bentuk paling sederhana!`, en: `Simplify ${pick.raw} to its lowest terms.` },
      choices,
      correctIndex,
      hint: { id: `Bagi pembilang dan penyebut dengan FPB-nya.`, en: `Divide both top and bottom by their highest common factor.` },
      explanation: { id: `Bentuk paling sederhana dari ${pick.raw} adalah ${pick.ans}.`, en: `The simplest form of ${pick.raw} is ${pick.ans}.` },
    };
  }

  if (strand === 'geometry') {
    const variant = pickIdx(4);
    if (variant === 0) {
      const l = rInt(rng, 3, Math.round(7 * scale));
      const w = rInt(rng, 2, 5);
      const h = rInt(rng, 2, 5);
      const vol = l * w * h;
      const ans = `${vol} cm³`;
      const { choices, correctIndex } = makeChoices(ans, [`${l + w + h} cm³`, `${l * w} cm³`, `${vol + l} cm³`], rng);
      return {
        id,
        grade: 6,
        strand: 'geometry',
        cambridgeCode: '6Gg.05',
        cambridgeObjective: { id: 'Menghitung volume balok', en: 'Calculate the volume of a cuboid' },
        prompt: {
          id: `Hitung volume kotak balok dengan panjang ${l} cm, lebar ${w} cm, dan tinggi ${h} cm!`,
          en: `Find the volume of a cuboid with length ${l} cm, width ${w} cm, and height ${h} cm.`,
        },
        expression: `V = ${l} × ${w} × ${h}`,
        spokenPrompt: {
          id: `Hitung volume kotak balok dengan panjang ${l} sentimeter, lebar ${w} sentimeter, dan tinggi ${h} sentimeter!`,
          en: `Find the volume of a cuboid with length ${l} centimetres, width ${w} centimetres, and height ${h} centimetres.`,
        },
        choices,
        correctIndex,
        hint: { id: `Volume balok = panjang × lebar × tinggi.`, en: `Volume = length × width × height.` },
        explanation: { id: `${l} × ${w} × ${h} = ${vol} cm³.`, en: `${l} × ${w} × ${h} = ${vol} cm³.` },
      };
    }
    if (variant === 1) {
      const base = rInt(rng, 3, 9) * 2;
      const height = rInt(rng, 4, 10);
      const area = (base * height) / 2;
      const ans = `${area} cm²`;
      const { choices, correctIndex } = makeChoices(ans, [`${base * height} cm²`, `${area + base} cm²`, `${base + height} cm²`], rng);
      return {
        id,
        grade: 6,
        strand: 'geometry',
        cambridgeCode: '6Gg.03',
        cambridgeObjective: { id: 'Menghitung luas segitiga', en: 'Calculate the area of a triangle' },
        prompt: {
          id: `Hitung luas segitiga dengan alas ${base} cm dan tinggi ${height} cm!`,
          en: `Find the area of a triangle with base ${base} cm and height ${height} cm.`,
        },
        expression: `A = 1/2 × ${base} × ${height}`,
        spokenPrompt: {
          id: `Hitung luas segitiga dengan alas ${base} sentimeter dan tinggi ${height} sentimeter!`,
          en: `Find the area of a triangle with base ${base} centimetres and height ${height} centimetres.`,
        },
        choices,
        correctIndex,
        hint: { id: `Luas segitiga = 1/2 × alas × tinggi.`, en: `Area of a triangle = 1/2 × base × height.` },
        explanation: { id: `1/2 × ${base} × ${height} = ${area} cm².`, en: `1/2 × ${base} × ${height} = ${area} cm².` },
        visualAid: { type: 'triangle', widthLabel: `${base} cm`, heightLabel: `${height} cm` },
      };
    }
    if (variant === 2) {
      const a1 = rInt(rng, 70, 120);
      const a2 = rInt(rng, 80, 110);
      const a3 = rInt(rng, 60, 95);
      const a4 = 360 - a1 - a2 - a3;
      const ans = `${a4}°`;
      const { choices, correctIndex } = makeChoices(ans, [`${a4 + 15}°`, `${a4 - 15}°`, `${180 - a4}°`], rng);
      return {
        id,
        grade: 6,
        strand: 'geometry',
        cambridgeCode: '6Gg.04',
        cambridgeObjective: { id: 'Menghitung sudut segiempat (jumlah 360°)', en: 'Find missing angles in a quadrilateral (360°)' },
        prompt: {
          id: `Tiga sudut sebuah segiempat adalah ${a1}°, ${a2}°, dan ${a3}°. Berapa sudut keempatnya?`,
          en: `Three angles in a quadrilateral are ${a1}°, ${a2}°, and ${a3}°. What is the fourth angle?`,
        },
        expression: `${a1}° + ${a2}° + ${a3}° + ? = 360°`,
        spokenPrompt: {
          id: `Tiga sudut segiempat adalah ${a1} derajat, ${a2} derajat, dan ${a3} derajat. Berapa sudut keempatnya?`,
          en: `Three angles in a quadrilateral are ${a1} degrees, ${a2} degrees, and ${a3} degrees. What is the fourth angle?`,
        },
        choices,
        correctIndex,
        hint: { id: `Jumlah keempat sudut segiempat selalu 360°.`, en: `All 4 angles in a quadrilateral sum to 360°.` },
        explanation: { id: `360° − (${a1}° + ${a2}° + ${a3}°) = ${a4}°.`, en: `360° − (${a1}° + ${a2}° + ${a3}°) = ${a4}°.` },
      };
    }
    // 6Gp.01 Reflection across y-axis
    const x = rInt(rng, 2, 8);
    const y = rInt(rng, 1, 7);
    const ans = `(-${x}, ${y})`;
    const { choices, correctIndex } = makeChoices(ans, [`(${x}, -${y})`, `(-${x}, -${y})`, `(${y}, ${x})`], rng);
    return {
      id,
      grade: 6,
      strand: 'geometry',
      cambridgeCode: '6Gp.01',
      cambridgeObjective: { id: 'Merefleksikan titik koordinat terhadap sumbu Y', en: 'Reflect coordinates across the Y-axis' },
      prompt: {
        id: `Titik (${x}, ${y}) dicerminkan (refleksi) terhadap sumbu Y tegak. Apa koordinat bayangannya?`,
        en: `The point (${x}, ${y}) is reflected across the vertical Y-axis. What is its new position?`,
      },
      expression: `(${x}, ${y}) → Y-mirror`,
      spokenPrompt: {
        id: `Titik ${x}, ${y} dicerminkan terhadap sumbu Y. Apa koordinat bayangannya?`,
        en: `Point ${x}, ${y} is reflected across the Y-axis. What is its new position?`,
      },
      choices,
      correctIndex,
      hint: { id: `Pencerminan terhadap sumbu Y mengubah tanda x menjadi negatif, sedangkan y tetap.`, en: `Reflecting across the Y-axis flips the sign of x and keeps y the same.` },
      explanation: { id: `Bayangan dari (${x}, ${y}) terhadap sumbu Y adalah ${ans}.`, en: `Reflecting (${x}, ${y}) across the Y-axis gives ${ans}.` },
    };
  }

  if (strand === 'measurement') {
    const variant = pickIdx(3);
    if (variant === 0) {
      const speed = rInt(rng, 30, 80);
      const hours = rInt(rng, 2, 5);
      const dist = speed * hours;
      const ans = `${dist} km`;
      const { choices, correctIndex } = makeChoices(ans, [`${speed + hours} km`, `${dist + speed} km`, `${Math.round(speed / hours)} km`], rng);
      return {
        id,
        grade: 6,
        strand: 'measurement',
        cambridgeCode: '6Mt.01',
        cambridgeObjective: { id: 'Menghitung jarak dari kecepatan dan waktu', en: 'Calculate distance from speed and time' },
        prompt: {
          id: `Sebuah satelit bergerak dengan kecepatan ${speed} km/jam selama ${hours} jam. Berapa jarak yang ditempuh?`,
          en: `A probe travels at ${speed} km/h for ${hours} hours. How far does it travel?`,
        },
        expression: `${speed} km/h × ${hours} h = ?`,
        spokenPrompt: {
          id: `Sebuah satelit bergerak dengan kecepatan ${speed} kilometer per jam selama ${hours} jam. Berapa jarak yang ditempuh?`,
          en: `A probe travels at ${speed} kilometres per hour for ${hours} hours. How far does it travel?`,
        },
        choices,
        correctIndex,
        hint: { id: `Jarak = Kecepatan × Waktu.`, en: `Distance = Speed × Time.` },
        explanation: { id: `${speed} × ${hours} = ${dist} km.`, en: `${speed} × ${hours} = ${dist} km.` },
      };
    }
    if (variant === 1) {
      const side = rInt(rng, 3, 7);
      const sa = 6 * side * side;
      const ans = `${sa} cm²`;
      const { choices, correctIndex } = makeChoices(ans, [`${side * side * side} cm²`, `${4 * side * side} cm²`, `${6 * side} cm²`], rng);
      return {
        id,
        grade: 6,
        strand: 'measurement',
        cambridgeCode: '6Gg.06',
        cambridgeObjective: { id: 'Menghitung luas permukaan kubus', en: 'Calculate the surface area of a cube' },
        prompt: {
          id: `Sebuah kotak kubus memiliki panjang rusuk ${side} cm. Berapa luas seluruh permukaannya?`,
          en: `A cube has edges of ${side} cm. What is its total surface area?`,
        },
        expression: `6 × ${side}² = ?`,
        spokenPrompt: {
          id: `Sebuah kubus memiliki panjang rusuk ${side} sentimeter. Berapa luas seluruh permukaannya?`,
          en: `A cube has edges of ${side} centimetres. What is its total surface area?`,
        },
        choices,
        correctIndex,
        hint: { id: `Kubus memiliki 6 sisi persegi yang sama luas: 6 × (${side} × ${side}).`, en: `A cube has 6 equal square faces: 6 × (${side} × ${side}).` },
        explanation: { id: `6 × ${side * side} = ${sa} cm².`, en: `6 × ${side * side} = ${sa} cm².` },
      };
    }
    // 6Mm.01 Tonnes to kg
    const tWhole = rInt(rng, 2, 7);
    const tDec = rInt(rng, 1, 9);
    const kg = tWhole * 1000 + tDec * 100;
    const ans = `${kg} kg`;
    const { choices, correctIndex } = makeChoices(ans, [`${tWhole * 100 + tDec * 10} kg`, `${kg + 500} kg`, `${tWhole * 1000 + tDec} kg`], rng);
    return {
      id,
      grade: 6,
      strand: 'measurement',
      cambridgeCode: '6Mm.01',
      cambridgeObjective: { id: 'Mengonversi satuan massa ton ke kilogram', en: 'Convert metric tonnes to kilograms' },
      prompt: {
        id: `Massa sebuah meteorit adalah ${tWhole}.${tDec} ton. Berapa massanya dalam kilogram (kg)?`,
        en: `A meteorite has a mass of ${tWhole}.${tDec} tonnes. What is its mass in kilograms (kg)?`,
      },
      expression: `${tWhole}.${tDec} t = ? kg`,
      spokenPrompt: {
        id: `Massa meteorit adalah ${tWhole} koma ${tDec} ton. Berapa massanya dalam kilogram?`,
        en: `A meteorite has a mass of ${tWhole} point ${tDec} tonnes. What is its mass in kilograms?`,
      },
      choices,
      correctIndex,
      hint: { id: `1 ton = 1.000 kilogram.`, en: `1 tonne = 1000 kilograms.` },
      explanation: { id: `${tWhole}.${tDec} × 1000 = ${kg} kg.`, en: `${tWhole}.${tDec} × 1000 = ${kg} kg.` },
    };
  }

  // Grade 6 Algebra / Ratio / Data
  const variant = pickIdx(4);
  if (variant === 0) {
    const coeff = rInt(rng, 2, 5);
    const xVal = rInt(rng, 3, 12);
    const add = rInt(rng, 2, 9);
    const total = coeff * xVal + add;
    const ans = String(xVal);
    const { choices, correctIndex } = makeChoices(ans, [String(xVal + 1), String(xVal - 1), String(Math.round(total / coeff))], rng);
    return {
      id,
      grade: 6,
      strand: 'algebra_data',
      cambridgeCode: '6Ae.01',
      cambridgeObjective: { id: 'Menyelesaikan persamaan linear satu variabel', en: 'Solve simple linear equations' },
      prompt: { id: `Temukan nilai x pada persamaan aljabar berikut:`, en: `Find the value of x in this equation:` },
      expression: `${coeff}x + ${add} = ${total}`,
      spokenPrompt: {
        id: `Temukan nilai x pada persamaan aljabar berikut: ${coeff} x ditambah ${add} sama dengan ${total}.`,
        en: `Find the value of x in this equation: ${coeff} x plus ${add} equals ${total}.`,
      },
      choices,
      correctIndex,
      hint: { id: `Kurangi ${total} dengan ${add}, lalu bagi dengan ${coeff}.`, en: `Subtract ${add} from ${total}, then divide by ${coeff}.` },
      explanation: {
        id: `${coeff}x = ${total - add}, maka x = ${total - add} ÷ ${coeff} = ${xVal}.`,
        en: `${coeff}x = ${total - add}, so x = ${total - add} ÷ ${coeff} = ${xVal}.`,
      },
      visualAid: { type: 'balance', leftExpr: `${coeff}x + ${add}`, rightExpr: String(total) },
    };
  }
  if (variant === 1) {
    const r1 = rInt(rng, 2, 4);
    const r2 = rInt(rng, 3, 5);
    const mult = rInt(rng, 2, 6);
    const givenFirst = r1 * mult;
    const ans = String(r2 * mult);
    const { choices, correctIndex } = makeChoices(ans, [String(r2 * (mult + 1)), String(givenFirst + r2), String(r1 * mult)], rng);
    return {
      id,
      grade: 6,
      strand: 'algebra_data',
      cambridgeCode: '6Nf.08',
      cambridgeObjective: { id: 'Menyelesaikan soal perbandingan rasio', en: 'Solve direct proportion and ratio problems' },
      prompt: {
        id: `Rasio bintang biru dan emas adalah ${r1} : ${r2}. Jika ada ${givenFirst} bintang biru, berapa bintang emasnya?`,
        en: `The ratio of blue stars to gold stars is ${r1} : ${r2}. If there are ${givenFirst} blue stars, how many gold stars are there?`,
      },
      expression: `${r1} : ${r2} = ${givenFirst} : ?`,
      spokenPrompt: {
        id: `Rasio bintang biru dan emas adalah ${r1} banding ${r2}. Jika ada ${givenFirst} bintang biru, berapa bintang emasnya?`,
        en: `The ratio of blue stars to gold stars is ${r1} to ${r2}. If there are ${givenFirst} blue stars, how many gold stars are there?`,
      },
      choices,
      correctIndex,
      hint: { id: `Cari pengali: ${givenFirst} ÷ ${r1} = ${mult}, lalu kalikan ${r2} dengan ${mult}.`, en: `Find the multiplier ${givenFirst} ÷ ${r1} = ${mult}, then multiply ${r2} by ${mult}.` },
      explanation: {
        id: `Karena ${r1} × ${mult} = ${givenFirst}, maka bintang emas = ${r2} × ${mult} = ${ans}.`,
        en: `Since ${r1} × ${mult} = ${givenFirst}, gold stars = ${r2} × ${mult} = ${ans}.`,
      },
    };
  }
  if (variant === 2) {
    const mult = rInt(rng, 2, 5);
    const add = rInt(rng, 1, 7);
    const nTerm = rInt(rng, 4, 8);
    const val = mult * nTerm + add;
    const ans = String(val);
    const { choices, correctIndex } = makeChoices(ans, [String(val + mult), String(val - mult), String(mult + nTerm + add)], rng);
    return {
      id,
      grade: 6,
      strand: 'algebra_data',
      cambridgeCode: '6Ae.02',
      cambridgeObjective: { id: 'Menghitung nilai suku ke-n pada pola aljabar', en: 'Evaluate nth term expressions in a sequence' },
      prompt: {
        id: `Rumus suku ke-n sebuah pola adalah ${mult}n + ${add}. Berapa nilai suku ke-${nTerm}?`,
        en: `The nth term rule of a sequence is ${mult}n + ${add}. What is the ${nTerm}th term?`,
      },
      expression: `n = ${nTerm} → ${mult}n + ${add} = ?`,
      spokenPrompt: {
        id: `Rumus suku ke n adalah ${mult} n ditambah ${add}. Berapa nilai suku ke ${nTerm}?`,
        en: `The nth term rule is ${mult} n plus ${add}. What is the ${nTerm}th term?`,
      },
      choices,
      correctIndex,
      hint: { id: `Ganti huruf n dengan ${nTerm}: (${mult} × ${nTerm}) + ${add}.`, en: `Replace n with ${nTerm}: (${mult} × ${nTerm}) + ${add}.` },
      explanation: { id: `${mult} × ${nTerm} + ${add} = ${mult * nTerm} + ${add} = ${val}.`, en: `${mult} × ${nTerm} + ${add} = ${val}.` },
    };
  }
  // 6Ss.01 Data Range
  const low = rInt(rng, 11, 19);
  const mid1 = low + rInt(rng, 4, 9);
  const mid2 = mid1 + rInt(rng, 3, 8);
  const high = mid2 + rInt(rng, 5, 12);
  const range = high - low;
  const ans = String(range);
  const { choices, correctIndex } = makeChoices(ans, [String(high), String(low), String(range + 4)], rng);
  return {
    id,
    grade: 6,
    strand: 'algebra_data',
    cambridgeCode: '6Ss.01',
    cambridgeObjective: { id: 'Menentukan jangkauan (range) sekumpulan data', en: 'Find the range of a data set' },
    prompt: {
      id: `Tentukan JANGKAUAN (range) dari data skor observasi berikut: ${mid1}, ${high}, ${low}, ${mid2}`,
      en: `Find the RANGE of these observation scores: ${mid1}, ${high}, ${low}, ${mid2}`,
    },
    spokenPrompt: {
      id: `Tentukan jangkauan dari data berikut: ${mid1}, ${high}, ${low}, ${mid2}.`,
      en: `Find the range of these scores: ${mid1}, ${high}, ${low}, ${mid2}.`,
    },
    choices,
    correctIndex,
    hint: { id: `Jangkauan = nilai terbesar dikurangi nilai terkecil.`, en: `Range = highest value minus lowest value.` },
    explanation: { id: `${high} − ${low} = ${range}.`, en: `${high} − ${low} = ${range}.` },
    visualAid: {
      type: 'bar_chart',
      bars: [
        { label: 'S1', value: mid1 },
        { label: 'S2', value: high },
        { label: 'S3', value: low },
        { label: 'S4', value: mid2 },
      ],
    },
  };
}

export function generateStageQuestions(stageId: string, difficulty: DifficultyTier = 'standard'): MathQuestion[] {
  const stage = WORLDS.flatMap((w) => w.stages).find((s) => s.id === stageId);
  const grade: GradeLevel = stage?.grade ?? 3;
  const strands = stage?.strands ?? ['number', 'calculation'];
  const count = stage?.isBoss ? 12 : 10;
  const questions: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const strand = strands[i % strands.length];
    questions.push(generateQuestion(grade, strand, difficulty, Math.random, i));
  }
  return questions;
}

export function generateDailyChallengeQuestions(dateStr: string, targetGrade: GradeLevel | 'adaptive' = 'adaptive'): MathQuestion[] {
  const rng = mulberry32(hashDateSeed(dateStr));
  const grades: GradeLevel[] =
    targetGrade === 'adaptive'
      ? [3, 3, 4, 4, 5, 5, 6, 6, 4, 6]
      : Array.from({ length: 10 }, () => targetGrade);
  const strands: CambridgeStrand[] = ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'];
  return grades.map((g, idx) => generateQuestion(g, strands[idx % strands.length], 'standard', rng, idx));
}

export function generatePracticeQuestions(
  grade: GradeLevel,
  strand: CambridgeStrand | 'all',
  count: number,
  difficulty: DifficultyTier = 'standard'
): MathQuestion[] {
  const allStrands: CambridgeStrand[] = ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'];
  const list: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const picked = strand === 'all' ? allStrands[i % allStrands.length] : strand;
    list.push(generateQuestion(grade, picked, difficulty, Math.random, i));
  }
  return list;
}
