import Link from 'next/link';

const PAKET_LAYANAN = [
  {
    id: 'basic',
    nama: 'Essential Landing Page',
    durasi: '3 Hari Kerja',
    harga: 'Rp500.000',
    deskripsi: 'Cocok untuk validasi produk, profil usaha, atau halaman penawaran tunggal yang fokus konversi.',
    fitur: [
      '1–3 Halaman Responsif (HP, iPad, Desktop)',
      'Desain Custom Clean & Tipografi Editorial',
      'Integrasi Tombol WhatsApp & Form Kontak',
      'Deploy Online Gratis + SSL Aktif',
    ],
  },
  {
    id: 'standard',
    nama: 'Dynamic Business Web',
    durasi: '7 Hari Kerja',
    harga: 'Rp1.200.000',
    populer: true,
    deskripsi: 'Pilihan favorit untuk bisnis yang membutuhkan sistem pemesanan interaktif dan pengelolaan data.',
    fitur: [
      'Multi-Halaman + Navigasi Interaktif',
      'Kalkulator Paket & Kode Voucher Otomatis',
      'Notifikasi Invoice Real-Time ke Bot Telegram',
      'Bantuan Setup Domain .COM / .ID',
    ],
  },
  {
    id: 'premium',
    nama: 'Full-Stack Custom System',
    durasi: '14 Hari Kerja',
    harga: 'Rp2.500.000',
    deskripsi: 'Solusi lengkap untuk aplikasi web kompleks dengan database, dashboard admin, dan integrasi API.',
    fitur: [
      'Database Terintegrasi (MySQL / MongoDB)',
      'Halaman Login & Dashboard Rekap Admin',
      'Integrasi Payment Gateway / API Eksternal',
      'Prioritas Dukungan & Garansi Revisi Penuh',
    ],
  },
];

export default function LayananPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <div className="max-w-2xl mb-14">
        <div className="font-code text-xs uppercase tracking-[0.2em] text-[#C8553D] font-bold mb-3">
          Katalog Layanan // 2026
        </div>
        <h1 className="font-editorial text-4xl md:text-5xl font-normal tracking-tight mb-4">
          Pilih fondasi digital yang sesuai skala bisnismu.
        </h1>
        <p className="text-sm md:text-base text-[#11221B]/75 leading-relaxed">
          Setiap paket dapat dikustomisasi lebih lanjut dengan fitur tambahan saat kamu mengisi formulir pemesanan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
        {PAKET_LAYANAN.map((paket) => (
          <div
            key={paket.id}
            className={`p-7 border-2 border-[#11221B] flex flex-col justify-between ${
              paket.populer
                ? 'bg-[#11221B] text-[#F6F3EB] shadow-[8px_8px_0px_#C8553D]'
                : 'bg-[#EDE8DC] text-[#11221B]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-code text-xs uppercase tracking-wider opacity-75">
                  {paket.durasi}
                </span>
                {paket.populer && (
                  <span className="bg-[#C8553D] text-[#F6F3EB] font-code text-[10px] font-bold px-2.5 py-1 uppercase">
                    Paling Diminati
                  </span>
                )}
              </div>

              <h2 className="font-editorial text-2xl font-medium mb-2">
                {paket.nama}
              </h2>
              <div
                className={`font-code text-2xl font-bold mb-4 ${
                  paket.populer ? 'text-[#D8E2DC]' : 'text-[#C8553D]'
                }`}
              >
                {paket.harga}
              </div>

              <p
                className={`text-xs leading-relaxed mb-6 ${
                  paket.populer ? 'text-[#F6F3EB]/75' : 'text-[#11221B]/75'
                }`}
              >
                {paket.deskripsi}
              </p>

              <ul className="space-y-2.5 text-xs mb-8 border-t border-current/15 pt-5">
                {paket.fitur.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#C8553D] font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/order?paket=${paket.id}`}
              className={`block text-center font-semibold text-xs uppercase tracking-wider py-3.5 px-5 border transition ${
                paket.populer
                  ? 'bg-[#C8553D] hover:bg-[#b24730] text-[#F6F3EB] border-[#C8553D]'
                  : 'bg-[#11221B] hover:bg-[#C8553D] text-[#F6F3EB] border-[#11221B]'
              }`}
            >
              Pilih Paket Ini →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}