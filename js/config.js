/* ==========================================================
   KONFIGURASI SR87 GARAGE
   Ubah nomor WA, layanan, harga, dan galeri di file ini saja.
   ========================================================== */
const SITE = {
  waNumber: "6281331448469",
  defaultMessage: "Halo SR87 Garage, saya mau konsultasi.",
};

// min/max = estimasi harga (Rp). star = tampil sebagai layanan unggulan.
const SERVICES = {
  mechanical: [
    {
      name: "Servis",
      star: true,
      min: 50000,
      max: 150000,
      desc: "Cek dan perbaikan menyeluruh untuk semua jenis motor: matic, bebek, dan sport.",
    },
    {
      name: "Bore Up",
      star: true,
      min: 500000,
      max: 1500000,
      desc: "Perbesar diameter silinder dan piston untuk menambah tenaga dan akselerasi.",
    },
    {
      name: "Tune Up",
      min: 100000,
      max: 250000,
      desc: "Setel ulang pengapian, karburator/injeksi, dan klep supaya mesin kembali responsif.",
    },
    {
      name: "Stroke Up",
      min: 1500000,
      max: 3000000,
      desc: "Perpanjang langkah piston lewat crankshaft khusus untuk torsi lebih besar.",
    },
    {
      name: "Porting Head",
      min: 150000,
      max: 200000,
      desc: "Haluskan dan perbesar saluran isap dan buang agar aliran gas lebih lancar.",
    },
    {
      name: "Setting Motor",
      min: 150000,
      max: 350000,
      desc: "Penyesuaian campuran bahan bakar dan ECU agar tenaga keluar maksimal dan tetap aman.",
    },
  ],
  iot: [
    {
      name: "Telemetri ECU Juken 5",
      tag: "Karya sendiri",
      desc: "Pantau data ECU secara langsung, ditampilkan di dashboard HP atau laptop.",
    },
    {
      name: "Monitoring berbasis ESP32",
      desc: "Sensor suhu, RPM, dan lainnya terhubung nirkabel ke dashboard.",
    },
    {
      name: "Produk jadi",
      desc: "Perangkat IoT siap pasang untuk motor Anda. Harga hubungi WhatsApp.",
    },
    {
      name: "Custom sesuai pesanan",
      desc: "Ceritakan kebutuhan, kami rancang sensor dan dashboard yang cocok.",
    },
  ],
};

// Isi dengan foto asli, contoh: { src: 'images/bore-up.jpg', alt: 'Hasil bore up' }
const GALLERY = [


];
const GALLERY_MIN_SLOTS = 6;

/* ---------- Helper bersama ---------- */
const $ = (id) => document.getElementById(id);
const formatRp = (n) => "Rp " + n.toLocaleString("id-ID");
const waLink = (text = "") =>
  `https://wa.me/${SITE.waNumber}` +
  (text ? `?text=${encodeURIComponent(text)}` : "");
