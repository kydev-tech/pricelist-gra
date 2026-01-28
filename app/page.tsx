'use client';

import { useState } from 'react';

// Product data
const products = [
  {
    id: "1",
    name: "payment",
    description: "🛍️ GRA TECH SOLUTION Payment  🛍️\n━━━━━━━━━━━━━━━━━━\n💸 Metode Pembayaran Tersedia:\n\n📱 E-Wallet\n• 💙 Dana : 0857 1460 8649\n• 💚 GoPay : 0857 1460 8649\n• 💜 OVO : 0857 1460 8649\n• 🛍️ ShopeePay : 0857 1460 8649\n\n🏦 Rekening Bank\n• 💛 BRI : 0930 0101 2064 500\n• 🧡 SeaBank : 9016 2032 6096\n• 🔹 Bank Jago : 1007 4713 7361\n\n━━━━━━━━━━━━━━━━━━\n📌 Note:\nJika sudah transfer, jangan lupa kirim bukti pembayaran agar pesananmu langsung diproses ya~ 🙌❤️\n━━━━━━━━━━━━━━━━━━\n\nTerima kasih sudah belanja di GRA TECH SOLUTION 💖",
    hasImage: true
  },
  {
    id: "2",
    name: "Netflix",
    description: "⚔️ NETFLIX – PRICE LIST ⚔️\r\n\n1️⃣ 1 PROFIL / 1 USER — Rp. 27.000\r\n2️⃣ 1 PROFIL / 2 USER — Rp. 15.000\r\n3️⃣ SEMI PRIVATE 1 BULAN — Rp. 30.000\r\n4️⃣ PRIVATE PREMIUM — Rp. 135.000\r\r\n\n📝 Note:\r\n• Garansi sesuai ketentuan layanan\n\r• Proses 1–5 menit setelah payment\r\r💳\n\n Ketik: .payment untuk metode pembayaran\r📩 Tag admin setelah bayar ya!"
  },
  {
    id: "3",
    name: "Sourcode Bot Whatsapp",
    description: "⚔️ SOUCODE BOT – PRICE LIST ⚔️\n\n1️⃣ Bot Auto Order — Rp 50.000\n\n2️⃣ Bot Top Up DigiFlash — Rp 200.000\n\n3️⃣ Bot Top Up Atlantic — Rp 150.000\n\n4️⃣ Bot Grup — Rp 30.000\n\n📝 Note:\n• Garansi sesuai ketentuan layanan\n• Setup & proses cepat (1–5 menit setelah payment)\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "4",
    name: "Cv saldo",
    description: "⚔️ CONVERT SALDO – PRICE LIST ⚔️\n\n💸 Convert ke E-Wallet (Dana, Gopay, OVO, ShopeePay, LinkAja)\n• Fee 1.000 per transaksi\n• Minimal transfer: 10.000\n\n🏦 Convert ke Bank (BRI, BCA, BNI, Mandiri, SeaBank, Jago, dll)\n• Fee 2.000 per transaksi\n• Minimal transfer: 20.000\n\n💳 Convert ke Virtual Account\n• Fee 2.500 per transaksi\n• Minimal transfer: 20.000\n\n⚠️ Ketentuan:\n• Proses 1–5 menit (normal)\n• Pastikan nomor tujuan benar\n• Tidak menerima refund setelah transaksi berhasil\n\n💳\nKetik .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "5",
    name: "Custom Bot",
    description: "⚔️ JASA CUSTOM BOT – PRICE LIST ⚔️\n\n🤖 Custom Bot WhatsApp (All in One)\n— Mulai Rp 30.000\n(Fitur bisa request: auto reply, auto order, payment, welcome, database ringan, dll)\n\n📝 Note:\n• Harga menyesuaikan fitur yang kamu minta\n• Revisi minor 1x GRATIS\n• Pengerjaan cepat (10–60 menit)\n• Cocok untuk pelajar, UMKM, reseller\n\n💳\nKetik .payment untuk metode pembayaran\n📩 Kirim detail fitur → admin langsung cek & hitung harga"
  },
  {
    id: "6",
    name: "Costum Web",
    description: "⚔️ JASA CUSTOM WEBSITE – PRICE LIST ⚔️\n\n🌐 Custom Website (All In One)\n— Mulai Rp 50.000\n(Fitur bisa request: landing page, portfolio, toko sederhana, UI clean, responsive)\n\n🛠️ Termasuk:\n• Desain halaman sesuai kebutuhan\n• Responsive mobile\n• Basic SEO\n• Revisi minor 1x GRATIS\n\n📝 Note:\n• Harga menyesuaikan jumlah halaman & fitur\n• Cocok untuk pelajar, UMKM, reseller\n• Pengerjaan cepat (30 menit – 2 jam, tergantung kompleksitas)\n\n💳\nKetik .payment untuk metode pembayaran\n📩 Kirim detail kebutuhan web → admin langsung cek & hitung estimasi harga"
  },
  {
    id: "7",
    name: "Nokos",
    description: "⚔️ NOKOS INDONESIA – PRICE LIST ⚔️\n\n📱 Nokos Indonesia (OTP / Kode Verifikasi)\n— Rp 3.500 / OTP\n(Berlaku untuk berbagai platform – selama stok tersedia)\n\n📝 Note:\n• OTP valid & fresh\n• Tidak menerima refund jika nomor salah input\n• Proses cepat 1–3 menit\n• Stok bisa berubah sewaktu–waktu\n\n💳\nKetik .payment untuk metode pembayaran\n📩 Setelah bayar, tag admin untuk ambil nomor"
  },
  {
    id: "8",
    name: "Stok Ml",
    description: "🎮 STOK AKUN MOBILE LEGENDS\n• Keterangan: Stok akun tersedia. Ini bukan daftar harga.\n• Konsultasi & request paket: 085714608649 (Admin)\n• Mau cepat? Ketik owner di chat untuk terhubung langsung."
  },
  {
    id: "9",
    name: "Am",
    description: "⚔️ ALIGHT MOTION – PRICE LIST ⚔️\n\n1️⃣ Private 1 Tahun — Rp 5.000\n2️⃣ Bulk 5 PCS Private 1 Tahun — Rp 15.000\n\n📝 Note:\n• Garansi sesuai ketentuan layanan\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "10",
    name: "Amazon Prime Video",
    description: "⚔️ AMAZON PRIME VIDEO – PRICE LIST ⚔️\n\n1️⃣ Share 1 Bulan — Rp 6.000\n2️⃣ Private 1 Bulan — Rp 15.000\n\n📝 Note:\n• Bergaransi sesuai ketentuan layanan\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar"
  },
  {
    id: "11",
    name: "Apple Music",
    description: "⚔️ APPLE MUSIC – PRICE LIST ⚔️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ FamPlan 1 Bulan — Rp 3.000\n2️⃣ FamHead 1 Bulan — Rp 8.000\n\n📝 Note:\n• Bergaransi Backfree / Hilang Paket ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "12",
    name: "Bstation",
    description: "⚔️ BSTATION SHARING – PRICE LIST ⚔️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Share 1 Bulan — Rp 5.000\n2️⃣ Share 1 Tahun — Rp 10.000 (Stok: 0)\n\n📝 Note:\n• Bergaransi sesuai S&K\n• Kirim bukti login & device ke @asligans\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "13",
    name: "Canva Head",
    description: "⚔️ CANVA HEAD (OWNER) – PRICE LIST ⚔️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Head Pro 1 Bulan — Rp 3.000\n2️⃣ Bulk 5 PCS Head Pro — Rp 10.000\n3️⃣ Head EDU Lifetime — Rp 30.000\n\n📝 Note:\n• Head bisa invite member ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "14",
    name: "Canva Member",
    description: "⚔️ CANVA MEMBER (TEAM) – PRICE LIST ⚔️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Pro Design 1 Bulan — Rp 500\n2️⃣ Pro Design 3 Bulan — Rp 1.500\n3️⃣ Pro Design 1 Tahun — Rp 8.000\n4️⃣ Canva Lifetime EDU — Rp 10.000\n\n📝 Note:\n• Via link tinggal pencet\n• Jika link expired, minta link baru ke @asligans\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "15",
    name: "Capcut",
    description: "⚔️ CAPCUT PRIVATE – PRICE LIST ⚔️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ 35D Garansi 5D — Rp 7.500\n2️⃣ 28D Garansi 5D — Rp 6.000 (Stok: 0)\n3️⃣ 21D Garansi 5D — Rp 4.500 (Stok: 0)\n4️⃣ 7D Garansi 3D — Rp 1.500\n5️⃣ 30D Full Garansi — Rp 15.000\n6️⃣ 90D Garansi 30D — Rp 25.000 (Stok: 0)\n\n📝 Note:\n• Garansi Backfree / Hilang Paket Pro ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "16",
    name: "ChatGpt +",
    description: "🔥 CHATGPT+ — PRICE LIST 🔥\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ PRIVATE 1 Bulan — Rp 10.000 \n2️⃣ FAMHEAD 1 Bulan — Rp 13.000 \n3️⃣ SHARE 1 Bulan — Rp 18.000 \n4️⃣ GPT GO 1 Tahun — Rp 20.000\n\n📝 Note:\n• Private + Akses Email\n• Share janjiin OTP ke @asligans\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "17",
    name: "Disney",
    description: "🎬 DISNEY+ HOTSTAR — PRICE LIST 🎬\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ SHARE 1 Bulan — Rp 22.000\n\n📝 Note:\n• Plan Premium Bergaransi ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "18",
    name: "Drama Box",
    description: "⚔️ DRAMABOX SHARE 1B – PRICE LIST ⚔️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ DRAMABOX Share 1 Bulan — Rp 8.500\n\n📝 Note:\n• Full Garansi sesuai S&K ✓\n• Cara beli: #buynow dramabox 1\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "19",
    name: "Hbo Go Max",
    description: "🎬 HBO GO MAX – PRICE LIST 🎬\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Standar 1 Bulan — Rp 12.000\n2️⃣ Ultimate 1 Bulan — Rp 15.000\n\n📝 Note:\n• Kirim bukti login & device ke @asligans\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "20",
    name: "Iqiyi",
    description: "🎬 IQIYI SHARING – PRICE LIST 🎬\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Basic 1 Bulan — Rp 5.500\n2️⃣ Standar 1 Bulan — Rp 7.000\n3️⃣ Premium 1 Bulan — Rp 8.500\n4️⃣ Standar 1 Tahun — Rp 12.000\n\n📝 Note:\n• Bergaransi sesuai S&K ✓\n• Kirim bukti login & device ke @asligans\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "21",
    name: "LokLok",
    description: "🎬 LOKLOK SHARE – PRICE LIST 🎬\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Basic 1 Bulan — Rp 17.000\n2️⃣ Standar 1 Bulan — Rp 19.000\n\n📝 Note:\n• Bergaransi sesuai S&K ✓\n• Kirim bukti login & device ke @asligans\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "22",
    name: "Spotify",
    description: "🎧 SPOTIFY PREMIUM – PRICE LIST 🎧\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Famplan 1 Bulan — Rp 17.000\n2️⃣ Indplan Android 1 Bulan — Rp 14.000\n3️⃣ Indplan All Device 1 Bulan — Rp 20.000\n4️⃣ Student No Garansi 1 Bulan — Rp 6.500\n\n📝 Note:\n• Akun Premium ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "23",
    name: "Vidio",
    description: "📺 VIDIO PLATINUM PRIVATE – PRICE LIST 📺\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ TV 1 Tahun (No Garansi) — Rp 3.000\n2️⃣ TV 1 Tahun (Garansi 30 Hari) — Rp 5.500\n3️⃣ Mobile 1 Bulan — Rp 22.000\n4️⃣ All Device 1 Bulan — Rp 35.000\n5️⃣ Bulk TV 5PCS (Garansi 30 Hari) — Rp 12.000\n\n📝 Note:\n• Bergaransi sesuai S&K ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "24",
    name: "Vidio Plat Share",
    description: "📺 VIDIO PLATINUM SHARE – PRICE LIST 📺\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Mobile 2 User – 1 Bulan — Rp 14.000\n2️⃣ All Device 2 User – 1 Bulan — Rp 19.000\n\n📝 Note:\n• Bergaransi sesuai S&K ✓\n• Kirim bukti login & device ke admin\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "25",
    name: "Visio & Rcti",
    description: "📺 VISION+ & RCTI+ – PRICE LIST 📺\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ VISION+ Private 1 Bulan — Rp 22.000\n2️⃣ VISION+ Share 2 User — Rp 12.000\n3️⃣ RCTI+ Ultimate 2 User — Rp 17.000\n4️⃣ RCTI+ Private 1 Bulan — Rp 27.000\n\n📝 Note:\n• Durasi 1 bulan, Bergaransi ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "26",
    name: "Viu",
    description: "🎬 VIU PREMIUM – PRICE LIST 🎬\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Antilimit 3 Bulan — Rp 3.000\n2️⃣ Antilimit 6 Bulan — Rp 3.500\n3️⃣ Antilimit 1 Tahun — Rp 4.000\n\n📝 Note:\n• Private Premium, Support All Device ✓\n• Bergaransi sesuai S&K\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "27",
    name: "Wetv",
    description: "🎬 WETV VIP – PRICE LIST 🎬\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Share 6 User – 1 Bulan — Rp 7.000\n2️⃣ Anlim 3 User – 1 Bulan — Rp 12.000\n3️⃣ Share 3 Bulan — Rp 15.000\n4️⃣ Private 1 Bulan — Rp 30.500\n\n📝 Note:\n• Bergaransi sesuai S&K ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "28",
    name: "Yt",
    description: "▶️ YOUTUBE PREMIUM – PRICE LIST ▶️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / bulk)\n\n1️⃣ Famplan 1 Bulan — Rp 3.500\n2️⃣ Famhead 1 Bulan — Rp 7.000\n3️⃣ Indplan 1 Bulan — Rp 7.000\n4️⃣ Mixplan 3 Bulan — Rp 11.000\n5️⃣ Jaspay Famhead / Indplan — Rp 4.000\n6️⃣ Indplan 1 Bulan GSuite — Rp 9.000\n\n📝 Note:\n• Bergaransi sesuai S&K ✓\n• Proses 1–5 menit setelah payment\n\n💳\nKetik: .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "29",
    name: "Zoom",
    description: "▶️ ZOOM PRO – PRICE LIST ▶️\n\n📊 Jumlah Pembelian: Bebas (1 pcs / 5 pcs / bulk)\n\n🔸 Zoom Pro 14 Hari — Rp 4.500\n🔸 Bulk 14 Hari (5PCS) — Rp 9.500\n\n📝 Deskripsi:\nZOOM MEETING max 100 peserta, garansi backree ✓\n\n💳 Ketik .payment untuk metode pembayaran\n📩 Tag admin setelah bayar ya!"
  },
  {
    id: "30",
    name: "Cara Order",
    description: "📦 CARA ORDER\n\n1️⃣ Ketik: list\n2️⃣ Pilih produk yang mau dibeli\n • Bisa ketik nama produk atau nomor produk\n3️⃣ Ketik: payment untuk melihat metode pembayaran\n4️⃣ Kirim bukti transfer ke grup\n • Sertakan nama produk\n • Tag admin agar pesanan cepat diproses"
  }
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        
        * {
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animate-slide-in {
          animation: slideInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 60px rgba(99, 102, 241, 0.3);
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .glow-border {
          position: relative;
          overflow: hidden;
        }

        .glow-border::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: #6366f1;
          border-radius: inherit;
          z-index: -1;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .glow-border:hover::before {
          opacity: 0.5;
        }

        .noise-bg {
          position: relative;
        }

        .noise-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.03;
          pointer-events: none;
        }
      `}} />
      
      <div className="min-h-screen bg-[#0f1729]" style={{
        fontFamily: '"Outfit", system-ui, -apple-system, sans-serif'
      }}>
        {/* Header */}
      <header className="sticky top-0 z-50 glass-effect noise-bg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="animate-fade-in">
              <h1 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: '"Space Mono", monospace', color: '#818cf8' }}>
                ⚡ GRA TECH SOLUTION
              </h1>
              <p className="text-sm text-gray-400 mt-1" style={{ fontFamily: '"Space Mono", monospace' }}>
                Premium Services • Fast Delivery • Trusted
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30">
                <span className="text-xs font-semibold text-indigo-300">✓ Trusted Store</span>
              </div>
              <div className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30">
                <span className="text-xs font-semibold text-blue-300">⚡ Fast Process</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600 rounded-full filter blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full filter blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-in">
            <h2 className="text-5xl sm:text-7xl font-extrabold mb-6 leading-tight">
              <span className="text-white">Your Premium</span>
              <br />
              <span style={{ color: '#818cf8' }}>Digital Marketplace</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Akses premium apps, custom services, dan digital products dengan harga terjangkau. Fast process, trusted seller.
            </p>
          </div>

          {/* Search Bar */}
          <div className="animate-slide-in max-w-2xl mx-auto" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="🔍 Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-8 py-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all text-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-in card-hover glow-border"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="glass-effect noise-bg rounded-2xl p-6 cursor-pointer h-full border border-white/10 hover:border-indigo-500/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white flex-1" style={{ fontFamily: '"Space Mono", monospace' }}>
                      {product.name}
                    </h3>
                    <div className="ml-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30">
                      <span className="text-xs font-bold text-indigo-200">NEW</span>
                    </div>
                  </div>
                  
                  <div className="text-gray-300 text-sm mb-4 line-clamp-4 leading-relaxed">
                    {product.description.split('\n').slice(0, 3).join('\n')}
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Click to view details</span>
                    <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-block p-8 glass-effect rounded-3xl border border-white/10">
                <p className="text-2xl text-gray-400 mb-2">🔍 No products found</p>
                <p className="text-gray-500">Try searching with different keywords</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="relative max-w-3xl w-full max-h-[90vh] overflow-auto glass-effect rounded-3xl p-8 border-2 border-indigo-500/30 animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all group"
            >
              <svg className="w-5 h-5 text-white group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Content */}
            <div className="pr-8">
              <div className="inline-block px-4 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 mb-4">
                <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider">Product Details</span>
              </div>
              
              <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: '"Space Mono", monospace' }}>
                {selectedProduct.name}
              </h2>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <pre className="text-gray-200 whitespace-pre-wrap font-mono text-sm leading-relaxed">
                  {selectedProduct.description}
                </pre>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="flex-1 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg transition-all shadow-lg hover:shadow-indigo-500/50">
                  💬 Order Now
                </button>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 mt-20 glass-effect border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: '"Space Mono", monospace', color: '#818cf8' }}>
              GRA TECH SOLUTION
            </h3>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Your trusted digital marketplace for premium services and subscriptions
            </p>
            <div className="flex justify-center gap-4 mb-6">
              <div className="px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30">
                <span className="text-sm text-indigo-300">📱 WhatsApp: 0857 1460 8649</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm">
              © 2025 GRA TECH SOLUTION. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}