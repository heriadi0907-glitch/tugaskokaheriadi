import { FaultScenarioId, PonStandardId, SplitterRatio } from '../utils/ftthPhysics';

export interface SchematicNodeInfo {
  id: string;
  shortName: string;
  simpleName: string;
  fullName: string;
  segment: string;
  roleSummary: string;
  realWorldLook: string;
  technicalDetails: string[];
  typicalLoss: string;
  connectorType: string;
  maintenanceTip: string;
}

export const SCHEMATIC_NODES: Record<string, SchematicNodeInfo> = {
  olt: {
    id: 'olt',
    shortName: 'OLT',
    simpleName: 'Pusat Pemancar ISP',
    fullName: 'Optical Line Terminal (OLT)',
    segment: 'Kantor Pusat (Sentral)',
    roleSummary:
      'Mesin utama di kantor penyedia internet yang mengubah data internet menjadi sinar laser agar bisa dikirim lewat kabel kaca (fiber optik).',
    realWorldLook:
      'Berupa rak server besar di ruang ber-AC milik provider (seperti gedung Telkom atau ISP) dengan banyak modul kabel optik.',
    technicalDetails: [
      'Mengirim data ke rumah pelanggan memakai cahaya warna tak kasat mata (panjang gelombang 1490 nm).',
      'Satu port di OLT bisa melayani puluhan rumah sekaligus (32 sampai 64 pelanggan).',
    ],
    typicalLoss: 'Kuat pancar awal: +3 s.d. +5 dBm',
    connectorType: 'Konektor biru (SC/UPC atau LC/UPC)',
    maintenanceTip:
      'Selalu bersihkan ujung konektor sebelum dipasang ke modul OLT agar sinar laser tidak terhalang debu.',
  },
  odf: {
    id: 'odf',
    shortName: 'ODF',
    simpleName: 'Rak Penyambung Sentral',
    fullName: 'Optical Distribution Frame (ODF)',
    segment: 'Kantor Pusat (Sentral)',
    roleSummary:
      'Rak khusus di ruang sentral untuk merapikan sambungan antara perangkat OLT dengan kabel besar yang mengarah ke jalan raya.',
    realWorldLook:
      'Rak besi bertingkat berisi laci-laci tempat gulungan kabel kuning dan colokan adapter optik yang diberi label wilayah.',
    technicalDetails: [
      'Menjaga kabel optik agar tidak tertekuk patah di dalam ruang server.',
      'Memudahkan teknisi mengecek jalur kabel mana yang bermasalah tanpa membongkar perangkat OLT.',
    ],
    typicalLoss: 'Redaman kecil: sekitar 0.2 – 0.5 dB',
    connectorType: 'Adapter panel SC/UPC atau SC/APC',
    maintenanceTip:
      'Pastikan setiap port diberi stiker label tujuan yang jelas supaya teknisi tidak salah cabut kabel pelanggan lain.',
  },
  feeder: {
    id: 'feeder',
    shortName: 'Feeder',
    simpleName: 'Kabel Utama Jalan Raya',
    fullName: 'Kabel Optik Feeder (G.652D)',
    segment: 'Jalur Utama',
    roleSummary:
      'Kabel fiber berkapasitas besar (isi 24 sampai 288 helai serat kaca) yang membawa sinyal jarak jauh dari kantor ISP menuju area perumahan.',
    realWorldLook:
      'Kabel hitam tebal yang ditanam di dalam pipa bawah tanah (duct) atau digantung di tiang utama sepanjang jalan protokol.',
    technicalDetails: [
      'Setiap helai serat kacanya hanya sebesar rambut manusia (9 mikrometer), tetapi bisa menyalurkan internet sangat cepat.',
      'Kehilangan dayanya sangat kecil, hanya sekitar 0.35 dB setiap 1 kilometer.',
    ],
    typicalLoss: 'Sekitar 0.35 dB per km jarak kabel',
    connectorType: 'Disambung permanen memakai mesin Fusion Splicer',
    maintenanceTip:
      'Karena kabel ini melayani ratusan rumah, penggalian tanah di sekitar jalur kabel harus diawasi agar tidak putus.',
  },
  odc: {
    id: 'odc',
    shortName: 'ODC',
    simpleName: 'Lemari Pembagi Wilayah',
    fullName: 'Optical Distribution Cabinet (ODC)',
    segment: 'Area Perumahan / RW',
    roleSummary:
      'Lemari besi tahan cuaca di pinggir jalan tempat membagi 1 jalur kabel utama menjadi beberapa jalur ke tiap blok atau gang.',
    realWorldLook:
      'Lemari kotak berwarna abu-abu atau krem yang berdiri di trotoar pinggir jalan komplek atau persimpangan wilayah.',
    technicalDetails: [
      'Di dalamnya terdapat alat pembagi pasif (Splitter 1:4 atau 1:8) yang bekerja tanpa listrik.',
      'Membagi 1 cahaya menjadi 4 atau 8 jalur membuat kekuatan sinyal turun sekitar 7 hingga 10 dB.',
    ],
    typicalLoss: 'Splitter 1:4 (-7.2 dB) · Splitter 1:8 (-10.5 dB)',
    connectorType: 'Konektor Hijau (SC/APC) agar pantulan cahaya minimal',
    maintenanceTip:
      'Tutup pintu lemari ODC dengan rapat setelah selesai praktik/kerja agar air hujan dan semut tidak masuk.',
  },
  distribusi: {
    id: 'distribusi',
    shortName: 'Distribusi',
    simpleName: 'Kabel Tiang Gang',
    fullName: 'Kabel Optik Distribusi',
    segment: 'Area Perumahan / RW',
    roleSummary:
      'Kabel optik ukuran sedang (isi 12–48 serat) yang ditarik dari lemari ODC menuju kotak-kotak pembagi (ODP) di tiang listrik/telkom.',
    realWorldLook:
      'Kabel hitam di antara tiang-tiang jalan perumahan yang biasanya digantung melingkar (slack) di dekat kotak ODP.',
    technicalDetails: [
      'Menghubungkan lemari ODC ke beberapa kotak ODP di sepanjang jalan komplek (jarak 300 m – 2 km).',
      'Satu helai serat dari kabel ini biasanya masuk ke satu kotak ODP.',
    ],
    typicalLoss: 'Sekitar 0.35 dB per km jarak kabel',
    connectorType: 'Sambungan splice ke pigtail hijau di ODC & ODP',
    maintenanceTip:
      'Jangan menarik kabel terlalu kencang atau terlalu kendur agar tidak terjepit klem tiang saat angin kencang.',
  },
  odp: {
    id: 'odp',
    shortName: 'ODP',
    simpleName: 'Kotak Tiang Depan Rumah',
    fullName: 'Optical Distribution Point (ODP)',
    segment: 'Depan Rumah Pelanggan',
    roleSummary:
      'Kotak pembagi terakhir yang terpasang di tiang dekat rumah pelanggan untuk membagi sinyal langsung ke rumah-rumah.',
    realWorldLook:
      'Kotak plastik tahan hujan (biasanya putih/abu-abu) yang menempel di tiang depan rumah dengan 8 atau 16 colokan hijau di bagian bawahnya.',
    technicalDetails: [
      'Berisi splitter tahap kedua (1:8 atau 1:16) yang membagi sinyal ke masing-masing rumah pelanggan.',
      'Menjadi titik ukur teknisi saat mengecek apakah jaringan di tiang masih normal atau bermasalah.',
    ],
    typicalLoss: 'Splitter 1:8 (-10.5 dB) · Splitter 1:16 (-13.8 dB)',
    connectorType: 'Adapter Hijau (SC/APC) untuk kabel drop rumah',
    maintenanceTip:
      'Pasang selalu penutup debu (dust cap) pada lubang port yang belum terpakai pelanggan.',
  },
  drop: {
    id: 'drop',
    shortName: 'Kabel Drop',
    simpleName: 'Kabel Masuk Rumah & Roset',
    fullName: 'Kabel Drop Core (G.657A) & Roset OTP',
    segment: 'Instalasi Rumah',
    roleSummary:
      'Kabel kecil 1–2 serat yang ditarik dari kotak ODP tiang menuju rumah, lalu masuk ke kotak tempel dinding (Roset) di ruang tamu.',
    realWorldLook:
      'Kabel hitam pipih tipis dari tiang ke atap rumah, dan kotak putih kecil (Roset) yang menempel di dinding dekat modem.',
    technicalDetails: [
      'Memakai tipe serat G.657A yang lebih lentur sehingga aman saat melewati sudut tembok rumah.',
      'Walau lentur, jika tertekuk patah atau terjepit paku klem terlalu keras, cahaya bisa bocor dan sinyal anjlok.',
    ],
    typicalLoss: 'Sangat kecil (< 0.2 dB untuk jarak 100–200 m)',
    connectorType: 'Fast Connector Hijau (SC/APC) di ODP & Roset',
    maintenanceTip:
      'Saat memasang di sudut tembok atau kusen pintu, buat lengkungan membulat dan jangan ditekuk menyiku 90°.',
  },
  ont: {
    id: 'ont',
    shortName: 'ONT',
    simpleName: 'Modem Wi-Fi Rumah',
    fullName: 'Optical Network Terminal (ONT / ONU)',
    segment: 'Rumah Pelanggan',
    roleSummary:
      'Perangkat di rumah pelanggan yang menerima sinyal cahaya dari kabel optik dan mengubahnya menjadi sinyal Wi-Fi serta port kabel LAN.',
    realWorldLook:
      'Kotak modem Wi-Fi dengan lampu indikator Power, PON, LOS, LAN, dan kabel kuning tipis (patchcord) tertancap di bawah/belakangnya.',
    technicalDetails: [
      'Daya cahaya yang masuk idealnya antara -15 dBm hingga -24 dBm agar koneksi internet stabil dan kencang.',
      'Jika sinyal hilang atau kabel putus (lebih lemah dari -28 dBm), lampu LOS akan menyala merah berkedip.',
    ],
    typicalLoss: 'Batas aman terima: -8 dBm s.d. -28 dBm',
    connectorType: 'Port optik hijau (SC/APC) pada bagian bawah/belakang modem',
    maintenanceTip:
      'Jika lampu LOS menyala merah, cek kabel kuning (patchcord) di belakang modem—pastikan tidak tertekuk atau tercabut.',
  },
};

export interface StudentScenarioPreset {
  id: string;
  label: string;
  summary: string;
  ponStandard: PonStandardId;
  splitterStage1: SplitterRatio;
  splitterStage2: SplitterRatio;
  feederKm: number;
  distributionKm: number;
  dropMeters: number;
  spliceCount: number;
  connectorPairs: number;
}

export const STUDENT_PRESETS: StudentScenarioPreset[] = [
  {
    id: 'rumah-1-32',
    label: 'Perumahan Umum (32 Rumah)',
    summary: 'Paling sering dipakai di jaringan FTTH Indonesia (ODC 1:4 × ODP 1:8).',
    ponStandard: 'gpon-b-plus',
    splitterStage1: '1:4',
    splitterStage2: '1:8',
    feederKm: 3.0,
    distributionKm: 1.0,
    dropMeters: 150,
    spliceCount: 4,
    connectorPairs: 4,
  },
  {
    id: 'padat-1-64',
    label: 'Area Padat (64 Rumah)',
    summary: 'Kapasitas besar untuk komplek padat penduduk (ODC 1:8 × ODP 1:8).',
    ponStandard: 'gpon-c-plus',
    splitterStage1: '1:8',
    splitterStage2: '1:8',
    feederKm: 4.0,
    distributionKm: 1.2,
    dropMeters: 120,
    spliceCount: 5,
    connectorPairs: 4,
  },
  {
    id: 'ringkas-1-16',
    label: 'Jarak Dekat (16 Rumah)',
    summary: 'Sinyal paling kuat karena cabang sedikit (ODC 1:2 × ODP 1:8).',
    ponStandard: 'gpon-b-plus',
    splitterStage1: '1:2',
    splitterStage2: '1:8',
    feederKm: 1.5,
    distributionKm: 0.5,
    dropMeters: 80,
    spliceCount: 3,
    connectorPairs: 4,
  },
];

export interface FaultScenarioInfo {
  id: FaultScenarioId;
  shortLabel: string;
  label: string;
  diagnosticNote: string;
}

export const FAULT_SCENARIOS: FaultScenarioInfo[] = [
  {
    id: 'normal',
    shortLabel: 'Normal',
    label: 'Kondisi Normal',
    diagnosticNote: 'Semua kabel rapi dan konektor bersih. Lampu PON di modem menyala hijau stabil.',
  },
  {
    id: 'macrobend-drop',
    shortLabel: 'Kabel Tertekuk',
    label: 'Kabel Rumah Tertekuk Tajam (-7.5 dB)',
    diagnosticNote:
      'Kabel drop terjepit kusen atau ditekuk menyiku sehingga cahaya bocor keluar. Luruskan lekukan kabel atau ganti segmen drop.',
  },
  {
    id: 'dirty-connector',
    shortLabel: 'Konektor Kotor',
    label: 'Ujung Konektor ODP Berdebu (-5.5 dB)',
    diagnosticNote:
      'Debu menghalangi ujung kaca konektor hijau di kotak tiang (ODP). Bersihkan menggunakan alat fiber cleaner (one-click cleaner).',
  },
  {
    id: 'fiber-cut-dist',
    shortLabel: 'Kabel Putus',
    label: 'Kabel Distribusi Putus Total (LOS)',
    diagnosticNote:
      'Kabel serat optik putus sehingga cahaya tidak sampai ke rumah dan lampu LOS modem menyala merah. Sambung ulang dengan Fusion Splicer.',
  },
];

export type ComponentCategory = 'all' | 'active' | 'passive' | 'cable';

export interface FtthComponentItem {
  id: string;
  category: Exclude<ComponentCategory, 'all'>;
  categoryLabel: string;
  name: string;
  simpleTag: string;
  summary: string;
  specs: string[];
  image?: string;
}

export const FTTH_COMPONENTS: FtthComponentItem[] = [
  {
    id: 'comp-olt',
    category: 'active',
    categoryLabel: 'Perangkat Aktif (Butuh Listrik)',
    name: 'OLT (Optical Line Terminal)',
    simpleTag: 'Di Kantor Pusat ISP',
    summary:
      'Pusat kendali di kantor provider yang mengubah sinyal data internet menjadi pulsa cahaya laser untuk dikirim ke seluruh pelanggan.',
    specs: ['Memakai listrik & modul SFP+', '1 port bisa melayani 32–64 rumah', 'Mengatur jadwal kirim data tiap modem'],
  },
  {
    id: 'comp-ont',
    category: 'active',
    categoryLabel: 'Perangkat Aktif (Butuh Listrik)',
    name: 'ONT (Modem Wi-Fi Rumah)',
    simpleTag: 'Di Rumah Pelanggan',
    summary:
      'Modem optik di rumah yang menerima sinar laser dari kabel drop, lalu mengubahnya menjadi sinyal Wi-Fi dan colokan LAN.',
    specs: ['Butuh adaptor listrik di rumah', 'Sinyal ideal -15 s.d. -24 dBm', 'Lampu LOS merah = kabel optik putus'],
  },
  {
    id: 'comp-odc-odp',
    category: 'passive',
    categoryLabel: 'Perangkat Pasif (Tanpa Listrik)',
    name: 'ODC, ODP & Splitter',
    simpleTag: 'Di Pinggir Jalan & Tiang',
    summary:
      'Kotak pembagi sinyal optik pasif yang memecah 1 kabel cahaya menjadi banyak jalur ke rumah warga tanpa membutuhkan listrik sama sekali.',
    specs: ['Rasio umum: 1:4, 1:8, dan 1:16', 'Kotak tahan panas dan hujan (IP65)', 'Memakai colokan adapter hijau SC/APC'],
    image: '/src/assets/images/ftth_odc_odp_hardware_1796354350160.jpg',
  },
  {
    id: 'comp-odf-otp',
    category: 'passive',
    categoryLabel: 'Perangkat Pasif (Tanpa Listrik)',
    name: 'ODF Sentral & Roset Dinding',
    simpleTag: 'Titik Sambung Rapi',
    summary:
      'Rak penyambung di kantor ISP (ODF) dan kotak putih kecil di dinding rumah (Roset/OTP) untuk melindungi sambungan serat kaca yang rapuh.',
    specs: ['Melindungi gulungan serat agar tidak patah', 'Memudahkan pengukuran dengan OPM', 'Tempat colokan kabel kuning ke modem'],
  },
  {
    id: 'comp-connectors',
    category: 'cable',
    categoryLabel: 'Kabel & Konektor',
    name: 'Konektor Hijau (APC) vs Biru (UPC)',
    simpleTag: 'Jangan Tertukar!',
    summary:
      'Konektor hijau (SC/APC) ujungnya dipotong miring 8° agar pantulan cahaya tidak kembali ke laser, sedangkan biru (SC/UPC) ujungnya rata.',
    specs: ['Hijau (SC/APC): Wajib di ODC, ODP & Roset', 'Biru (SC/UPC): Umum di port OLT / switch', 'Jangan colok hijau ke biru (bisa rusak/bocor)'],
    image: '/src/assets/images/ftth_connector_apc_upc_1796354349926.jpg',
  },
  {
    id: 'comp-cables',
    category: 'cable',
    categoryLabel: 'Kabel & Konektor',
    name: 'Kabel G.652D vs Drop G.657A',
    simpleTag: 'Beda Kelenturan Serat',
    summary:
      'Kabel Feeder jalan raya memakai G.652D untuk jarak jauh, sedangkan kabel masuk rumah memakai G.657A yang lebih lentur melewati sudut dinding.',
    specs: ['Diameter inti kaca hanya 9 mikrometer', 'G.657A tahan tekuk hingga radius 7.5 mm', 'Redaman sangat kecil (~0.35 dB/km)'],
  },
];

export interface PonComparisonRow {
  technology: string;
  standard: string;
  downstream: string;
  upstream: string;
  maxSplit: string;
  studentNote: string;
}

export const PON_COMPARISON_ROWS: PonComparisonRow[] = [
  {
    technology: 'EPON',
    standard: 'IEEE 802.3ah',
    downstream: '1.25 Gbps',
    upstream: '1.25 Gbps',
    maxSplit: '1:32 – 1:64',
    studentNote: 'Generasi awal berbasis frame Ethernet.',
  },
  {
    technology: 'GPON',
    standard: 'ITU-T G.984',
    downstream: '2.488 Gbps',
    upstream: '1.244 Gbps',
    maxSplit: '1:64 – 1:128',
    studentNote: 'Paling banyak dipelajari di SMK & dipakai ISP Indonesia.',
  },
  {
    technology: 'XGS-PON',
    standard: 'ITU-T G.9807',
    downstream: '9.953 Gbps',
    upstream: '9.953 Gbps',
    maxSplit: '1:64 – 1:256',
    studentNote: 'Generasi terbaru 10 Gbps simetris (download = upload).',
  },
];

export interface TroubleshootingCase {
  id: string;
  symptom: string;
  ledIndicator: string;
  severity: 'critical' | 'warning';
  probableCauses: string[];
  fieldActions: string[];
  targetMetric: string;
}

export const TROUBLESHOOTING_CASES: TroubleshootingCase[] = [
  {
    id: 'ts-los',
    symptom: 'Lampu LOS Modem Merah Berkedip',
    ledIndicator: 'LOS: Merah · PON: Mati',
    severity: 'critical',
    probableCauses: [
      'Kabel drop luar rumah putus tertimpa dahan pohon atau tersangkut truk.',
      'Kabel kuning (patchcord) di belakang modem terlepas atau patah.',
      'Kabel di jalan putus karena galian proyek.',
    ],
    fieldActions: [
      'Cek dulu apakah kabel kuning di belakang modem masih terpasang kencang.',
      'Ukur kekuatan sinyal di ujung kabel menggunakan alat OPM (Optical Power Meter).',
      'Jika di rumah sinyal 0 / Lo, naik dan ukur langsung di kotak ODP tiang untuk memastikan lokasi putus.',
    ],
    targetMetric: 'Daya kembali ke rentang -15 s.d. -24 dBm',
  },
  {
    id: 'ts-high-att',
    symptom: 'Internet Lambat / Redaman Lemah (-27 s.d. -30 dBm)',
    ledIndicator: 'PON: Hijau (Sering Terputus)',
    severity: 'warning',
    probableCauses: [
      'Kabel drop tertekuk tajam di sudut tembok atau terjepit paku klem.',
      'Ujung konektor hijau di ODP atau Roset kotor terkena debu.',
      'Hasil sambungan (splicing) kurang rapi atau ada gelembung udara.',
    ],
    fieldActions: [
      'Bersihkan ujung konektor hijau dengan one-click cleaner atau tisu khusus alkohol.',
      'Periksa jalur kabel di dalam rumah; luruskan bagian yang tertekuk menyiku.',
      'Jika redaman masih tinggi, potong dan pasang ulang fast connector dengan rapi.',
    ],
    targetMetric: 'Sinyal membaik di atas -24 dBm',
  },
  {
    id: 'ts-pon-blink',
    symptom: 'Lampu PON Berkedip Terus (Tidak Bisa Online)',
    ledIndicator: 'LOS: Mati · PON: Berkedip',
    severity: 'warning',
    probableCauses: [
      'Nomor Serial (SN) modem belum didaftarkan di sistem OLT kantor ISP.',
      'Ada modem tetangga di ODP yang sama mengalami error laser (Rogue ONT).',
      'Sinyal terlalu kuat (di atas -8 dBm) karena jarak terlalu dekat dengan sentral.',
    ],
    fieldActions: [
      'Pastikan modem sudah diregistrasi oleh admin jaringan di OLT.',
      'Ukur daya optik dengan OPM; jika terlalu kuat (> -8 dBm), pasang peredam (attenuator).',
      'Jika sinyal normal tapi tetap berkedip, laporkan ke tim sentral untuk cek port OLT.',
    ],
    targetMetric: 'Lampu PON menyala hijau diam (tidak berkedip)',
  },
];
