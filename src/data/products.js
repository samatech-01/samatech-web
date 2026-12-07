const PRODUCT_PRICES = {
  stpos: 'Rp99.000',
  stfnb: 'Rp99.000',
  stlaundry: 'Rp99.000',
  cleankick: 'Rp99.000',
};

export const products = [
  {
    id: 'stpos', name: 'stPOS', category: 'TOKO & RETAIL', icon: './images/stpos/icon.png',
    developer: 'SamaTech', platform: 'Android',
    licenseDescription: 'Pembelian lisensi dilakukan satu kali untuk satu perangkat Android. Setelah pembayaran dikonfirmasi dan aktivasi berhasil, aplikasi dapat digunakan secara offline.',
    paymentType: 'Sekali bayar',
    licenseScope: '1 perangkat Android per pembelian',
    version: '0.35.5', minAndroid: null, fileSize: null, updatedAt: null,
    screenshots: [
      {
            "src": "./images/stpos/screenshot-dashboard1.jpg",
            "alt": "stPOS - dashboard1",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-dashboard2.jpg",
            "alt": "stPOS - dashboard2",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-dashboard3.jpg",
            "alt": "stPOS - dashboard3",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-data-barang1.jpg",
            "alt": "stPOS - data barang1",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-data-barang2.jpg",
            "alt": "stPOS - data barang2",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-kasir1.jpg",
            "alt": "stPOS - kasir1",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-kasir2.jpg",
            "alt": "stPOS - kasir2",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-login-awal.jpg",
            "alt": "stPOS - login awal",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-riwayat-transaksi.jpg",
            "alt": "stPOS - riwayat transaksi",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stpos/screenshot-akun.png",
            "alt": "stPOS - akun",
            "width": 1220,
            "height": 2712
      }
], changelog: [], licensePrice: null,
    tagline: 'Teman kerja untuk usaha dagang Anda.',
    description: 'Aplikasi kasir dan manajemen stok offline untuk toko, retail, dan usaha dagang.',
    audience: 'Toko, retail, dan usaha dagang',
    aboutTitle: "stPOS — Kasir dan Pengelolaan Stok dalam Satu Aplikasi",
    aboutParagraphs: [
    "stPOS adalah aplikasi kasir berbasis Android dari SamaTech yang membantu pemilik usaha mencatat penjualan, mengelola barang, dan memantau persediaan dengan lebih teratur.",
    "Mulai dari pemindaian barcode, pencatatan stok masuk, hingga pencetakan struk dan laporan penjualan, semuanya tersedia dalam satu aplikasi. Dashboard menyajikan ringkasan penjualan, laba kotor, dan kondisi stok untuk membantu Anda memahami perkembangan usaha.",
    "Setelah aktivasi berhasil, fitur utama kasir, stok, transaksi, dan laporan dapat digunakan secara offline, sehingga operasional tetap berjalan saat koneksi internet terbatas."
],
    audienceDetails: [
    "Toko kelontong dan sembako: Mencatat penjualan harian dan persediaan barang",
    "Toko kosmetik dan perawatan tubuh: Mengelola produk berdasarkan kategori, foto, dan barcode",
    "Toko aksesori dan perlengkapan ponsel: Memantau stok serta harga beli dan jual",
    "Toko alat tulis dan perlengkapan sekolah: Memudahkan transaksi banyak jenis barang",
    "Toko pakaian dan aksesori: Mencatat setiap ukuran atau warna sebagai produk tersendiri",
    "Toko perlengkapan rumah tangga: Mengelola katalog dan pergerakan stok",
    "Toko makanan ringan dan minuman kemasan: Mempercepat transaksi produk satuan",
    "Usaha rumahan, reseller, dan stan bazar: Menjalankan kasir melalui perangkat Android"
],
    audienceNote: "stPOS paling sesuai untuk UMKM penjualan barang. Fitur khusus seperti meja restoran, resep produksi, nomor batch, dan tanggal kedaluwarsa belum tersedia.",
    deviceCompatibility: [
    "Smartphone Android: Minimum Android 8.0, sesuai konfigurasi aplikasi",
    "Tablet Android: Memiliki penyesuaian tampilan untuk layar yang lebih lebar",
    "Mesin kasir/POS Android: Berpotensi digunakan jika memenuhi persyaratan Android; printer bawaan perlu diuji",
    "Kamera perangkat: Digunakan untuk memindai barcode; barcode juga dapat dimasukkan secara manual",
    "Printer thermal ESC/POS 58 mm Bluetooth Classic: Didukung melalui pengaturan printer aplikasi",
    "Printer thermal ESC/POS 58 mm USB: Memerlukan USB OTG dan printer yang mendukung USB Printer Class"
],
    deviceNote: "Kompatibilitas setiap model perangkat dan printer tetap perlu diuji. Printer Bluetooth BLE dan USB serial belum didukung. Versi native untuk iPhone/iPad, Windows, dan penggunaan melalui browser belum tersedia dalam proyek ini.",
    features: [
    "Kasir penjualan: pilih barang, masukkan jumlah, dan simpan transaksi.",
    "Pencatatan pembayaran: tunai, transfer, QRIS, kartu, serta status belum dibayar; dilengkapi nominal pembayaran dan perhitungan kembalian.",
    "Manajemen barang: nama barang, barcode, kategori, foto, harga beli, dan harga jual.",
    "Pemindaian barcode: mencari atau memasukkan barang menggunakan kamera.",
    "Pengelolaan stok: pencatatan stok awal, penambahan stok, dan pengurangan stok melalui penjualan.",
    "Pemantauan persediaan: pencarian barang dan filter barang yang stoknya habis.",
    "Dashboard usaha: ringkasan penjualan, restok, unit terjual, modal stok awal, dan laba kotor.",
    "Grafik penjualan: pemantauan berdasarkan hari ini, tujuh hari, bulan berjalan, atau rentang tanggal pilihan.",
    "Ringkasan metode pembayaran: melihat penjualan berdasarkan jenis pembayaran.",
    "Riwayat transaksi: pencarian dan penyaringan berdasarkan periode, pembayaran, serta status transaksi.",
    "Koreksi transaksi: mengedit transaksi dan melakukan pembatalan dengan alasan.",
    "Struk transaksi: pratinjau dan pencetakan melalui printer yang didukung.",
    "Ekspor laporan: menyimpan laporan penjualan dan riwayat ke Excel (.xlsx) atau PDF.",
    "Mode owner dan karyawan: PIN terpisah dengan pembatasan menu untuk karyawan.",
    "Backup terenkripsi: mencadangkan akun, barang, foto, serta transaksi dan memulihkannya kembali.",
    "Pemulihan akses: menggunakan kode pemulihan yang dapat disimpan melalui aplikasi email.",
    "Operasional offline: fitur utama tetap tersedia setelah aktivasi."
],
    featureNote: "QRIS, transfer, dan kartu merupakan pencatatan metode pembayaran; integrasi pemrosesan atau verifikasi pembayaran otomatis belum terlihat. Backup ke Google Drive dilakukan melalui pemilih file Android. Angka profit pada dashboard adalah laba kotor, belum memperhitungkan biaya operasional.",
    screenshot: './images/stpos/screenshot-dashboard1.jpg',
    screenshotIsPlaceholder: false,
    screenshotAlt: 'Dashboard stPOS',
    downloadUrl: 'https://github.com/samatech-01/samatech-app-release/releases/download/stPOSv1-0.35.5/stPOS-0.35.5-release.apk',
    price: PRODUCT_PRICES.stpos, priceNote: null,
    requirements: 'Versi minimum Android dan spesifikasi perangkat akan dikonfirmasi.',
  },
  {
    id: 'stfnb', name: 'stFNB', category: 'MAKANAN & MINUMAN', icon: './images/stfnb/icon.png',
    developer: 'SamaTech', platform: 'Android',
    licenseDescription: 'Pembelian lisensi dilakukan satu kali untuk satu perangkat Android. Setelah pembayaran dikonfirmasi dan aktivasi berhasil, aplikasi dapat digunakan secara offline.',
    paymentType: 'Sekali bayar',
    licenseScope: '1 perangkat Android per pembelian',
    version: '1.0.0', minAndroid: null, fileSize: null, updatedAt: null,
    screenshots: [
      {
            "src": "./images/stfnb/screenshot-akun.png",
            "alt": "stFNB - akun",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stfnb/screenshot-dashboard.jpg",
            "alt": "stFNB - dashboard",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stfnb/screenshot-kasir.jpg",
            "alt": "stFNB - kasir",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stfnb/screenshot-kasir2.jpg",
            "alt": "stFNB - kasir2",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stfnb/screenshot-menu-form.jpg",
            "alt": "stFNB - menu form",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stfnb/screenshot-menu.jpg",
            "alt": "stFNB - menu",
            "width": 1220,
            "height": 2712
      },
      {
            "src": "./images/stfnb/screenshot-pesanan.jpg",
            "alt": "stFNB - pesanan",
            "width": 1220,
            "height": 2712
      }
], changelog: [], licensePrice: null,
    tagline: 'Dirancang untuk langkah usaha kuliner.',
    description: 'Aplikasi kasir untuk usaha makanan dan minuman, ditujukan untuk kafe, restoran, dan usaha kuliner.',
    audience: 'Usaha makanan dan minuman dengan kebutuhan kasir sederhana.',
    aboutTitle: "stFNB — Kelola Pesanan, Sajikan Kebaikan",
    aboutParagraphs: [
    "stFNB adalah aplikasi kasir Android dari SamaTech untuk membantu usaha makanan dan minuman mengelola menu, mencatat pesanan, menerima pencatatan pembayaran, serta memantau penjualan dalam satu aplikasi.",
    "Dengan tampilan yang praktis, stFNB membantu pemilik usaha dan karyawan menjalankan operasional harian lebih tertata. Data transaksi tersimpan di perangkat, sehingga kegiatan kasir dapat berjalan tanpa koneksi internet setelah aktivasi berhasil. Internet diperlukan untuk pendaftaran dan aktivasi aplikasi."
],
    audienceDetails: [
    "Warung makan dan rumah makan.",
    "Kedai kopi, kafe, dan angkringan.",
    "Kedai mi, bakso, soto, dan makanan sejenis.",
    "Gerai minuman, jus, boba, dan es.",
    "Toko roti, kue, serta camilan.",
    "Booth kuliner, kantin, dan usaha makanan rumahan."
],
    audienceNote: "Paling sesuai untuk pencatatan operasional pada satu perangkat. Sinkronisasi transaksi antarperangkat dan pengelolaan banyak cabang belum tersedia.",
    deviceCompatibility: [
    "Smartphone Android: Android 8.0 atau lebih baru.",
    "Tablet Android: Android 8.0 atau lebih baru, dengan navigasi yang menyesuaikan layar lebar.",
    "Mesin kasir berbasis Android: Berpotensi digunakan jika mendukung pemasangan APK dan persyaratan Android aplikasi; kompatibilitas perlu diperiksa per model.",
    "Printer struk Bluetooth: Mendukung printer yang menggunakan koneksi Bluetooth Classic SPP dan perintah cetak ESC/POS.",
    "Printer struk USB: Memerlukan perangkat Android dengan USB Host/OTG dan printer USB yang kompatibel."
],
    deviceNote: "Dukungan printer bergantung pada model dan protokol perangkat. Printer bawaan mesin kasir belum tentu dapat digunakan langsung. Versi khusus iPhone, iPad, Windows, dan macOS belum tersedia.",
    features: [
    "Pengelolaan menu: tambah dan ubah nama menu, kategori, harga modal, harga jual, serta foto dari kamera atau galeri.",
    "Ketersediaan menu: tandai menu tersedia atau habis.",
    "Kasir dan keranjang: pilih menu, atur jumlah, dan hitung total pesanan.",
    "Pesanan belum dibayar: simpan pesanan, ubah isinya, dan catat pembayaran kemudian.",
    "Pencatatan pembayaran: pilihan tunai, transfer, QRIS, dan kartu; pembayaran tunai dilengkapi perhitungan kembalian.",
    "Riwayat pesanan: lihat rincian transaksi dan saring daftar pesanan.",
    "Dashboard usaha: pantau penjualan lunas, jumlah pesanan, porsi terjual, perkiraan laba kotor, grafik penjualan, serta menu terlaris berdasarkan periode.",
    "Cetak struk: cetak dan cetak ulang struk melalui printer Bluetooth atau USB yang kompatibel.",
    "Ekspor laporan: simpan laporan penjualan dan pesanan dalam format Excel atau PDF.",
    "Backup dan pemulihan: cadangkan serta pulihkan data melalui berkas backup.",
    "Akses owner dan karyawan: gunakan PIN terpisah dengan akses karyawan terbatas pada kasir dan pesanan.",
    "Keamanan akun: PIN enam digit, penggantian PIN, dan kode pemulihan.",
    "Profil usaha: kelola nama usaha, nama pemilik, dan email."
],
    featureNote: "Metode QRIS, transfer, dan kartu digunakan untuk mencatat pembayaran. Aplikasi belum memverifikasi pembayaran secara otomatis melalui bank atau penyedia pembayaran. Laba yang ditampilkan adalah laba kotor sebelum biaya operasional.",
    screenshot: './images/stfnb/screenshot-dashboard.jpg',
    screenshotIsPlaceholder: false,
    screenshotAlt: 'Dashboard stFNB',
    downloadUrl: 'https://github.com/samatech-01/samatech-app-release/releases/download/stFNBv1.1.0.0/stFNB-1.0.0-release.apk',
    price: PRODUCT_PRICES.stfnb, priceNote: null,
    requirements: 'Versi minimum Android dan spesifikasi perangkat akan dikonfirmasi.',
  },
  {
    id: 'stlaundry', name: 'stLaundry', category: 'LAUNDRY', icon: './images/stlaundry/icon-transparant.webp',
    developer: 'SamaTech', platform: 'Android',
    licenseDescription: 'Pembelian lisensi dilakukan satu kali untuk satu perangkat Android. Setelah pembayaran dikonfirmasi dan aktivasi berhasil, aplikasi dapat digunakan secara offline.',
    paymentType: 'Sekali bayar',
    licenseScope: '1 perangkat Android per pembelian',
    version: '1.0.0', minAndroid: null, fileSize: null, updatedAt: null,
    screenshots: [
      {
        src: './images/stlaundry/dashboard.jpg',
        alt: 'stLaundry - dashboard',
        width: 1220,
        height: 2712
      },
      {
        src: './images/stlaundry/jenis-jasa.jpg',
        alt: 'stLaundry - jenis jasa',
        width: 1220,
        height: 2712
      },
      {
        src: './images/stlaundry/kasir.jpg',
        alt: 'stLaundry - kasir',
        width: 1220,
        height: 2712
      },
      {
        src: './images/stlaundry/login.jpg',
        alt: 'stLaundry - login',
        width: 1220,
        height: 2712
      },
      {
        src: './images/stlaundry/setting.jpg',
        alt: 'stLaundry - pengaturan',
        width: 1220,
        height: 2712
      },
      {
        src: './images/stlaundry/transaksi.jpg',
        alt: 'stLaundry - transaksi',
        width: 1220,
        height: 2712
      }
    ],
    changelog: [], licensePrice: null,
    tagline: 'Operasional laundry yang tetap berjalan tanpa internet.',
    description: 'Solusi POS dan manajemen operasional laundry berbasis Android dengan sistem offline-first yang andal tanpa ketergantungan internet.',
    audience: 'Usaha laundry yang membutuhkan kasir dan pengelolaan pesanan dalam satu aplikasi.',
    aboutTitle: 'stLaundry — POS & Manajemen Operasional Laundry',
    aboutParagraphs: [
      'stLaundry adalah solusi POS dan manajemen operasional laundry berbasis Android dengan sistem offline-first yang andal tanpa ketergantungan internet.'
    ],
    features: [
      'Kasir cepat dan POS: perhitungan otomatis untuk layanan kiloan, satuan, dan self-service.',
      'Manajemen pesanan: lacak status Diterima, Proses, Siap, dan Selesai, serta riwayat pembayaran cicilan atau DP.',
      'Katalog fleksibel: atur tarif dan paket layanan sesuai kebutuhan usaha.',
      'Cetak nota dan laporan PDF: integrasi printer thermal Bluetooth serta ekspor laporan penjualan PDF profesional.',
      'Keamanan berbasis peran: pisahkan hak akses Pemilik (Owner) dan Karyawan (Employee).'
    ],
    featureNote: 'Keunggulan stLaundry: 100% offline-first agar operasional tetap berjalan saat internet terganggu; antarmuka modern dan responsif dengan Material 3 dan Jetpack Compose; serta aplikasi yang ringan dan bebas lag.',
    screenshot: './images/stlaundry/dashboard.jpg',
    screenshotIsPlaceholder: false,
    screenshotAlt: 'Dashboard stLaundry',
    downloadUrl: 'https://github.com/samatech-01/samatech-app-release/releases/download/stLaundryV1.1.0.0/stLaundry-1.0.0-release.apk',
    price: PRODUCT_PRICES.stlaundry, priceNote: null,
  },
  {
    id: 'cleankick', name: 'CleanKick', category: 'LAUNDRY SEPATU', icon: './images/cleankick/logo-cleankick.webp',
    developer: 'SamaTech', platform: 'Android',
    licenseDescription: 'Pembelian lisensi dilakukan satu kali untuk satu perangkat Android. Setelah pembayaran dikonfirmasi dan aktivasi berhasil, aplikasi dapat digunakan secara offline.',
    paymentType: 'Sekali bayar',
    licenseScope: '1 perangkat Android per pembelian',
    version: null, minAndroid: null, fileSize: null, updatedAt: null,
    screenshots: [
      { src: './images/cleankick/dashboard.jpg', alt: 'CleanKick - dashboard usaha', width: 1220, height: 2712 },
      { src: './images/cleankick/jenis-jasa.jpg', alt: 'CleanKick - layanan dan harga', width: 1220, height: 2712 },
      { src: './images/cleankick/kasir.jpg', alt: 'CleanKick - kasir dan pencatatan pesanan', width: 1220, height: 2712 },
      { src: './images/cleankick/transaksi.jpg', alt: 'CleanKick - transaksi dan status pengerjaan', width: 1220, height: 2712 },
      { src: './images/cleankick/akun.jpg', alt: 'CleanKick - pengaturan akun', width: 1220, height: 2712 },
      { src: './images/cleankick/login.jpg', alt: 'CleanKick - login aplikasi', width: 1220, height: 2712 },
    ],
    changelog: [], licensePrice: null,
    tagline: 'Kelola pesanan, pembayaran, dan laporan laundry sepatu dengan lebih praktis dalam satu aplikasi.',
    description: 'Aplikasi kasir dan pengelolaan laundry sepatu untuk mencatat pesanan, pembayaran, dan memantau proses pengerjaan melalui satu perangkat Android.',
    audience: 'Usaha laundry sepatu yang ingin mengurangi pencatatan manual dan memiliki catatan transaksi yang lebih tertata.',
    aboutTitle: 'CleanKick — Aplikasi Kasir dan Pengelolaan Laundry Sepatu',
    aboutParagraphs: [
      'Kelola pesanan, pembayaran, dan laporan laundry sepatu dengan lebih praktis dalam satu aplikasi.',
      'CleanKick adalah aplikasi Android yang membantu pemilik usaha laundry sepatu mencatat transaksi dan memantau proses pengerjaan. Mulai dari menerima sepatu pelanggan hingga menyelesaikan pesanan, informasi usaha dapat dikelola melalui satu perangkat.',
      'Aplikasi ini cocok untuk usaha laundry sepatu yang ingin mengurangi pencatatan manual dan memiliki catatan transaksi yang lebih tertata.',
      'CleanKick membantu Anda lebih fokus melayani pelanggan dengan pencatatan usaha yang rapi dan mudah diakses.',
      'Untuk informasi pendaftaran, aktivasi, dan bantuan penggunaan, hubungi SamaTech melalui WhatsApp: 0813-4545-8212 atau email: admin@samatech.sbs.',
    ],
    features: [
      'Kelola layanan dan harga: atur jenis layanan laundry sepatu sesuai kebutuhan usaha. Karyawan dapat memilih layanan yang tersedia saat mencatat pesanan di halaman kasir.',
      'Kasir dan pencatatan pesanan: catat nama pelanggan, nomor WhatsApp, layanan yang dipilih, jumlah, dan catatan pesanan. Tambahkan foto sepatu untuk membantu dokumentasi pesanan.',
      'Pantau status pengerjaan: lihat pesanan aktif dan perbarui status mulai dari Proses, Siap Diambil, hingga selesai. Cari pesanan berdasarkan nama pelanggan atau nomor nota.',
      'Catat pembayaran: mendukung transaksi belum dibayar, pembayaran sebagian atau DP, dan pembayaran lunas. Metode yang dapat dicatat meliputi tunai, transfer, dan QRIS.',
      'Struk dan printer: tampilkan struk transaksi dan cetak menggunakan printer Bluetooth yang kompatibel. Identitas usaha dan catatan pada struk dapat disesuaikan melalui pengaturan akun.',
      'Riwayat dan laporan transaksi: periksa riwayat transaksi dan gunakan filter untuk menemukan data yang dibutuhkan. Pemilik usaha dapat mengekspor laporan dalam format Excel atau PDF.',
      'Akses pemilik dan karyawan: pemilik dapat membuat PIN khusus karyawan. Dalam mode karyawan, menu difokuskan pada Kasir dan Transaksi tanpa membuka pengaturan pemilik.',
      'Backup dan pemulihan data: buat file backup data usaha, termasuk transaksi dan foto pesanan, untuk digunakan dalam proses pemulihan ketika diperlukan. Simpan file backup dan informasi pemulihan di tempat yang aman di luar perangkat.',
    ],
    featureNote: 'Keunggulan CleanKick: dibuat untuk laundry sepatu dengan layanan, informasi sepatu, foto, dan status pengerjaan dalam satu alur; riwayat pesanan dan pembayaran lebih mudah ditinjau; operasional dapat berjalan secara offline setelah aktivasi awal yang memerlukan internet; akses pemilik dan karyawan menggunakan PIN dengan menu sesuai peran; data tersimpan di perangkat dengan fitur backup untuk pemulihan; laporan dapat diekspor dan struk dicetak melalui printer Bluetooth yang kompatibel.',
    screenshot: './images/cleankick/dashboard.jpg',
    screenshotIsPlaceholder: false,
    screenshotAlt: 'Dashboard CleanKick',
    downloadUrl: 'https://github.com/samatech-01/samatech-app-release/releases/download/CleanKickV1.1.0/CleanKick-1.0-release.apk',
    price: PRODUCT_PRICES.cleankick, priceNote: null,
    requirements: 'Perangkat Android. Versi minimum Android dan spesifikasi perangkat akan dikonfirmasi. Printer Bluetooth yang kompatibel diperlukan untuk mencetak struk.',
  },
  {
  "id": "daarut-taubah",
  "icon": "./images/daarut-taubah/logo-masjid.png",
  "name": "Masjid Daarut Taubah",
  "category": "MASJID & IBADAH",
  "developer": "Samatech.sbs dan Pengurus Masjid Daarut Taubah",
  "platform": "Android",
  "hidePricing": true,
  "version": "0.1.1",
  "minAndroid": "8.0 atau lebih baru",
  "price": null,
  "licensePrice": null,
  "connection": "Internet diperlukan untuk fitur yang mengambil dan mengirim data",
  "description": "Informasi masjid, ibadah, dan layanan jamaah dalam satu aplikasi.",
  "aboutTitle": "Aplikasi Masjid Daarut Taubah",
  "aboutParagraphs": [
    "Aplikasi Masjid Daarut Taubah membantu jamaah mengikuti informasi masjid, melihat jadwal shalat dan kajian, serta menggunakan layanan donasi, infaq, zakat fitrah, dan tabungan qurban melalui HP Android."
  ],
  "features": [
    "Jadwal shalat dan iqamah: lihat jadwal serta hitungan mundur menuju waktu shalat berikutnya. Notifikasi waktu shalat dan suaranya dapat diatur melalui akun.",
    "Jadwal kajian dan siaran: lihat kajian rutin, kegiatan khusus, informasi kajian yang diliburkan, serta siaran atau rekaman yang disediakan pengurus.",
    "Donasi dan infaq bulanan: pilih program atau sektor pembayaran, lihat rekening atau QRIS yang tersedia, lalu kirim data dan bukti pembayaran untuk diperiksa pengurus.",
    "Zakat fitrah: lihat ketentuan zakat yang ditetapkan panitia dan catat pembayaran zakat uang atau penyerahan beras.",
    "Tabungan dan marketplace qurban: pantau sisa tabungan dan gunakan saldo yang tersedia untuk membeli hewan atau bagian hewan qurban yang ditawarkan pengurus.",
    "Riwayat transaksi: lihat riwayat dan status transaksi berdasarkan sektor melalui halaman Akun.",
    "Pengumuman dan notifikasi: ikuti informasi masjid dan atur jenis notifikasi yang ingin diterima."
  ],
  "adminFeatures": "Admin yang terdaftar dapat mengelola informasi masjid, memeriksa dan mengonfirmasi setoran, mengelola keuangan, jadwal kajian, pengumuman, rekening dan QRIS, data jamaah, serta marketplace qurban.",
  "installSteps": [
    "Unduh file APK melalui tombol unduh.",
    "Buka file yang selesai diunduh.",
    "Jika diminta, izinkan pemasangan aplikasi dari sumber yang digunakan untuk mengunduh.",
    "Setelah terpasang, buka aplikasi lalu masuk atau daftar akun.",
    "Aktifkan izin notifikasi jika ingin menerima pemberitahuan masjid."
  ],
  "supportEmail": "masjid@sditanakmuslim.id",
  "accountHelp": "Permintaan penutupan akun dapat diajukan melalui halaman Akun di aplikasi atau melalui email bantuan.",
  "screenshots": [
    {
      "src": "./images/daarut-taubah/beranda.jpg",
      "alt": "Masjid Daarut Taubah - beranda",
      "width": 1220,
      "height": 2712
    },
    {
      "src": "./images/daarut-taubah/kajian.jpg",
      "alt": "Masjid Daarut Taubah - kajian",
      "width": 1220,
      "height": 2712
    },
    {
      "src": "./images/daarut-taubah/donasi.jpg",
      "alt": "Masjid Daarut Taubah - donasi",
      "width": 1220,
      "height": 2712
    },
    {
      "src": "./images/daarut-taubah/akun.jpg",
      "alt": "Masjid Daarut Taubah - akun",
      "width": 1220,
      "height": 2712
    },
    {
      "src": "./images/daarut-taubah/admin.jpg",
      "alt": "Masjid Daarut Taubah - admin",
      "width": 1220,
      "height": 2712
    },
    {
      "src": "./images/daarut-taubah/keuangan.jpg",
      "alt": "Masjid Daarut Taubah - keuangan",
      "width": 1220,
      "height": 2712
    }
  ],
  "screenshot": "./images/daarut-taubah/beranda.jpg",
  "screenshotAlt": "Beranda Masjid Daarut Taubah",
  "screenshotIsPlaceholder": false,
  "downloadUrl": "https://github.com/samatech-01/samatech-app-release/releases/download/daarut-taubah-0.1.1/masjidsdit-release.apk"
},
];

// Ringkasan presentasi detail; alur aktivasi resmi tidak berubah.
export const activationGuide = [
  { title: 'Download & instal', description: 'Unduh APK resmi saat tersedia, lalu instal di perangkat Android.' },
  { title: 'Registrasi di aplikasi', description: 'Daftarkan pengguna dan usaha. Data dikirim oleh APK melalui Google Apps Script ke Google Sheets; lisensi berstatus Pending.' },
  { title: 'Pembayaran & verifikasi', description: 'Ikuti instruksi pembayaran admin. Admin memverifikasi pembayaran dan mengaktifkan lisensi.' },
  { title: 'Mulai menggunakan', description: 'Aplikasi memverifikasi aktivasi dan menuntaskan autentikasi sebelum menu utama terbuka. Koneksi internet diperlukan untuk proses ini.' },
];

// Only direct APK assets from GitHub Releases are accepted; empty values stay unavailable.
export function getDownloadUrl(value) {
  try {
    const url = new URL(value);
    const releaseAsset = /^\/[^/]+\/[^/]+\/releases\/download\/[^/]+\/[^/]+\.apk$/i.test(url.pathname);
    return url.protocol === 'https:' && url.hostname === 'github.com'
      && releaseAsset && !url.port && !url.username && !url.password
      && !url.search && !url.hash ? url.href : null;
  } catch { return null; }
}
