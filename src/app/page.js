import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] flex flex-col justify-between">
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto w-full px-6 md:px-10 py-16 md:py-24">
        <div className="inline-flex items-center gap-2.5 bg-[#D8E2DC] text-[#11221B] font-code text-xs font-semibold px-3.5 py-1.5 mb-8 uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#C8553D] animate-pulse" />
          Open Slot Proyek • Integrasi Telegram Real-Time
        </div>

        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.08] tracking-tight text-[#11221B] max-w-4xl mb-7">
          Bangun identitas digital yang berkarakter & siap menerima pesanan.
        </h1>

        <p className="text-base md:text-lg text-[#11221B]/75 max-w-2xl leading-relaxed mb-10">
          Kami merancang website custom dengan estetika editorial yang berbeda dari template pasaran—dilengkapi kalkulator paket otomatis dan sistem notifikasi pesanan langsung ke Telegram.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/order"
            className="bg-[#C8553D] hover:bg-[#b24730] text-[#F6F3EB] font-semibold text-sm px-8 py-4 border-2 border-[#11221B] shadow-[5px_5px_0px_#11221B] text-center transition"
          >
            Mulai Buat Pesanan →
          </Link>
          <Link
            href="/layanan"
            className="bg-[#EDE8DC] hover:bg-[#11221B] hover:text-[#F6F3EB] text-[#11221B] font-semibold text-sm px-8 py-4 border-2 border-[#11221B] text-center transition"
          >
            Lihat Daftar Paket & Harga
          </Link>
        </div>
      </section>

      {/* VALUE HIGHLIGHTS (BLOK MIDNIGHT MOSS) */}
      <section className="bg-[#11221B] text-[#F6F3EB] py-16 md:py-20 px-6 md:px-10 border-t-2 border-[#11221B]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="border-l-2 border-[#C8553D] pl-5">
            <div className="font-code text-xs text-[#D8E2DC] mb-2">01 // VISUAL</div>
            <h2 className="font-editorial text-2xl mb-2">Desain Anti-Pasaran</h2>
            <p className="text-sm text-[#F6F3EB]/70 leading-relaxed">
              Perpaduan tipografi editorial dan komposisi warna kontras yang membuat brand-mu langsung menonjol di mata klien.
            </p>
          </div>

          <div className="border-l-2 border-[#D8E2DC] pl-5">
            <div className="font-code text-xs text-[#D8E2DC] mb-2">02 // OTOMATISASI</div>
            <h2 className="font-editorial text-2xl mb-2">Notifikasi Telegram Instan</h2>
            <p className="text-sm text-[#F6F3EB]/70 leading-relaxed">
              Setiap formulir yang dikirim pembeli langsung berubah menjadi invoice rapi di Telegram admin dalam hitungan detik.
            </p>
          </div>

          <div className="border-l-2 border-[#C8553D] pl-5">
            <div className="font-code text-xs text-[#D8E2DC] mb-2">03 // TRANSPARAN</div>
            <h2 className="font-editorial text-2xl mb-2">Kalkulator Harga Mandiri</h2>
            <p className="text-sm text-[#F6F3EB]/70 leading-relaxed">
              Klien bebas memilih paket utama, fitur tambahan, serta memakai kode promo dengan rincian biaya yang terhitung otomatis.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}