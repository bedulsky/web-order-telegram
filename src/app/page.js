'use client';

import { useState, useMemo } from 'react';

const PAKET_LAYANAN = [
  {
    id: 'basic',
    nama: 'Essential Landing Page',
    durasi: '3 Hari Kerja',
    harga: 500000,
    deskripsi: '1-3 halaman responsif, desain custom clean, SEO basic & deploy online.',
  },
  {
    id: 'standard',
    nama: 'Dynamic Business Web',
    durasi: '7 Hari Kerja',
    harga: 1200000,
    deskripsi: 'Database, sistem login, dashboard admin, manajemen data & free domain 1 thn.',
  },
  {
    id: 'premium',
    nama: 'Full-Stack Custom System',
    durasi: '14 Hari Kerja',
    harga: 2500000,
    deskripsi: 'E-commerce / sistem multi-user kompleks, integrasi API & payment gateway.',
  },
];

const FITUR_TAMBAHAN = [
  { id: 'express', nama: 'Prioritas Pengerjaan Kilat (Express)', harga: 250000 },
  { id: 'copywriting', nama: 'Penulisan Copywriting & Konten Landing Page', harga: 150000 },
  { id: 'domain', nama: 'Setup Domain .COM / .ID + SSL Aktif', harga: 220000 },
  { id: 'telegram', nama: 'Integrasi Notifikasi Bot Telegram Real-Time', harga: 150000 },
];

const KODE_VOUCHER = {
  KLIENBARU: { tipe: 'persen', nilai: 10, label: 'Diskon 10% Klien Baru' },
  HEMAT50: { tipe: 'nominal', nilai: 50000, label: 'Potongan Langsung Rp50.000' },
};

function formatRupiah(angka) {
  return 'Rp' + Math.round(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function generateOrderId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ORD-26-${random}`;
}

export default function BespokeOrderPage() {
  const [selectedPaketId, setSelectedPaketId] = useState('standard');
  const [selectedAddons, setSelectedAddons] = useState(['telegram']);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const [nama, setNama] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [catatan, setCatatan] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  const paketAktif = useMemo(
    () => PAKET_LAYANAN.find((p) => p.id === selectedPaketId) || PAKET_LAYANAN[0],
    [selectedPaketId]
  );

  const addonsAktif = useMemo(
    () => FITUR_TAMBAHAN.filter((item) => selectedAddons.includes(item.id)),
    [selectedAddons]
  );

  const subtotal = useMemo(() => {
    const totalAddons = addonsAktif.reduce((acc, item) => acc + item.harga, 0);
    return paketAktif.harga + totalAddons;
  }, [paketAktif, addonsAktif]);

  const diskon = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.tipe === 'persen') {
      return Math.round((subtotal * appliedPromo.nilai) / 100);
    }
    return Math.min(subtotal, appliedPromo.nilai);
  }, [subtotal, appliedPromo]);

  const totalAkhir = subtotal - diskon;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (KODE_VOUCHER[code]) {
      setAppliedPromo({ code, ...KODE_VOUCHER[code] });
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Kode voucher tidak ditemukan (coba: KLIENBARU)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const orderId = generateOrderId();

    const payload = {
      orderId,
      nama,
      whatsapp,
      email,
      paket: `${paketAktif.nama} (${formatRupiah(paketAktif.harga)})`,
      addons: addonsAktif.map((a) => `${a.nama} (+${formatRupiah(a.harga)})`),
      kodePromo: appliedPromo ? appliedPromo.code : null,
      diskon,
      totalHarga: totalAkhir,
      catatan,
    };

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setCompletedOrder({
          orderId,
          nama,
          whatsapp,
          paket: paketAktif.nama,
          addons: addonsAktif,
          totalHarga: totalAkhir,
          diskon,
        });
      } else {
        setErrorMsg(data.message || 'Gagal mengirim pesanan.');
      }
    } catch {
      setErrorMsg('Koneksi terputus. Silakan coba beberapa saat lagi.');
    } finally {
      setLoading(false);
    }
  };

  // Ganti nomor WhatsApp admin di bawah ini (awali dengan 62)
  const ADMIN_WA = '628562050204';

  if (completedOrder) {
    const pesanWa = encodeURIComponent(
      `Halo Admin, saya sudah mengirim order melalui website.\n\n• Kode Order: #${completedOrder.orderId}\n• Nama: ${completedOrder.nama}\n• Paket: ${completedOrder.paket}\n• Total Estimasi: ${formatRupiah(completedOrder.totalHarga)}\n\nMohon info langkah selanjutnya ya!`
    );

    return (
      <main className="min-h-screen bg-[#11221B] text-[#F6F3EB] flex items-center justify-center p-6">
        <div className="w-full max-w-lg bg-[#F6F3EB] text-[#11221B] border-2 border-[#11221B] shadow-[8px_8px_0px_#C8553D] p-8 md:p-10">
          <div className="inline-block bg-[#D8E2DC] text-[#11221B] font-code text-xs font-semibold px-3 py-1 mb-4 uppercase tracking-wider">
            Order Terkirim • #{completedOrder.orderId}
          </div>

          <h1 className="font-editorial text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Pesananmu sudah mendarat di meja kami.
          </h1>
          <p className="text-sm text-[#11221B]/75 leading-relaxed mb-6">
            Notifikasi beserta rincian proyek telah langsung dikirimkan ke Telegram admin. Simpan kode order di bawah atau lanjutkan konfirmasi via WhatsApp agar diskusi bisa segera dimulai.
          </p>

          <div className="bg-[#EDE8DC] border border-[#11221B]/20 p-5 mb-6 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#11221B]/65">Kode Referensi</span>
              <span className="font-code font-bold">{completedOrder.orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#11221B]/65">Pemesan</span>
              <span className="font-medium">{completedOrder.nama}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#11221B]/65">Layanan Utama</span>
              <span className="font-medium">{completedOrder.paket}</span>
            </div>
            <div className="border-t border-dashed border-[#11221B]/25 pt-2.5 flex justify-between text-base font-bold">
              <span>Total Estimasi</span>
              <span className="font-code text-[#C8553D]">
                {formatRupiah(completedOrder.totalHarga)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${ADMIN_WA}?text=${pesanWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#C8553D] hover:bg-[#b24730] text-[#F6F3EB] font-semibold text-sm py-3.5 px-5 text-center transition"
            >
              Konfirmasi via WhatsApp ↗
            </a>
            <button
              type="button"
              onClick={() => {
                setCompletedOrder(null);
                setNama('');
                setWhatsapp('');
                setEmail('');
                setCatatan('');
                setAppliedPromo(null);
                setPromoInput('');
              }}
              className="border border-[#11221B] hover:bg-[#11221B] hover:text-[#F6F3EB] text-sm font-medium py-3.5 px-5 transition cursor-pointer"
            >
              Buat Order Baru
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      {/* BLOK KIRI: MIDNIGHT MOSS — BRANDING & LIVE RECEIPT */}
      <section className="lg:col-span-5 bg-[#11221B] text-[#F6F3EB] p-8 md:p-12 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#11221B]">
        <div>
          <div className="flex items-center justify-between border-b border-[#F6F3EB]/15 pb-6 mb-10">
            <span className="font-code text-xs tracking-[0.2em] uppercase text-[#D8E2DC]">
              STUDIO.ORDER // 2026
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-code text-[#D8E2DC]">
              <span className="w-2 h-2 rounded-full bg-[#C8553D] animate-pulse" />
              TELEGRAM LIVE SYNC
            </span>
          </div>

          <h1 className="font-editorial text-4xl md:text-5xl leading-[1.12] font-normal tracking-tight mb-5">
            Rancang proyek digitalmu dengan presisi.
          </h1>
          <p className="text-sm md:text-base text-[#F6F3EB]/75 leading-relaxed mb-10">
            Pilih paket layanan, sesuaikan kebutuhan fitur tambahan, dan kirimkan rincian proyekmu. Setiap pesanan langsung terhubung ke sistem notifikasi real-time kami.
          </p>

          {/* LIVE DIGITAL RECEIPT CARD */}
          <div className="bg-[#183026] border border-[#F6F3EB]/15 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-dashed border-[#F6F3EB]/20 pb-3">
              <span className="font-code text-xs uppercase tracking-wider text-[#D8E2DC]">
                Ringkasan Estimasi
              </span>
              <span className="font-code text-xs text-[#F6F3EB]/60">
                {paketAktif.durasi}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between items-start gap-4">
                <span className="font-medium text-[#F6F3EB]">{paketAktif.nama}</span>
                <span className="font-code text-[#D8E2DC] shrink-0">
                  {formatRupiah(paketAktif.harga)}
                </span>
              </div>

              {addonsAktif.map((addon) => (
                <div
                  key={addon.id}
                  className="flex justify-between items-start gap-4 text-xs text-[#F6F3EB]/70"
                >
                  <span>+ {addon.nama}</span>
                  <span className="font-code shrink-0">
                    {formatRupiah(addon.harga)}
                  </span>
                </div>
              ))}
            </div>

            {/* INPUT KODE VOUCHER */}
            <div className="pt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Kode promo (cth: KLIENBARU)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="flex-1 bg-[#11221B] border border-[#F6F3EB]/20 px-3 py-2 text-xs font-code uppercase placeholder:normal-case placeholder:text-[#F6F3EB]/35 focus:outline-none focus:border-[#C8553D]"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="bg-[#D8E2DC] hover:bg-white text-[#11221B] font-code text-xs font-semibold px-4 py-2 transition cursor-pointer"
                >
                  Pakai
                </button>
              </div>
              {promoError && (
                <p className="text-xs text-[#E88D72] mt-1.5">{promoError}</p>
              )}
              {appliedPromo && (
                <div className="flex justify-between items-center text-xs text-[#A3D9A5] mt-2 font-code">
                  <span>✓ {appliedPromo.label}</span>
                  <span>-{formatRupiah(diskon)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-[#F6F3EB]/20 pt-4 flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-wider text-[#F6F3EB]/70">
                Total Estimasi Biaya
              </span>
              <span className="font-code text-2xl font-bold text-[#F6F3EB]">
                {formatRupiah(totalAkhir)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F6F3EB]/15 flex items-center justify-between text-xs text-[#F6F3EB]/50 font-code">
          <span>TANPA BIAYA TERSEMBUNYI</span>
          <span>REVISI TERJAMIN</span>
        </div>
      </section>

      {/* BLOK KANAN: RAW LINEN — INTERACTIVE CONFIGURATOR & FORM */}
      <section className="lg:col-span-7 bg-[#F6F3EB] text-[#11221B] p-8 md:p-12 lg:p-14">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-10">
          {errorMsg && (
            <div className="bg-[#C8553D] text-[#F6F3EB] p-4 text-sm font-medium">
              {errorMsg}
            </div>
          )}

          {/* STEP 1: PILIH PAKET UTAMA */}
          <div>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-code text-xs bg-[#11221B] text-[#F6F3EB] px-2 py-0.5">
                01
              </span>
              <h2 className="font-editorial text-2xl font-medium">
                Pilih Paket Layanan Utama
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {PAKET_LAYANAN.map((paket) => {
                const isSelected = paket.id === selectedPaketId;
                return (
                  <button
                    key={paket.id}
                    type="button"
                    onClick={() => setSelectedPaketId(paket.id)}
                    className={`text-left p-4 border transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#11221B] text-[#F6F3EB] border-[#11221B] shadow-[4px_4px_0px_#C8553D]'
                        : 'bg-[#EDE8DC]/60 text-[#11221B] border-[#11221B]/20 hover:border-[#11221B]'
                    }`}
                  >
                    <div>
                      <div className="font-code text-[11px] uppercase tracking-wider opacity-70 mb-1">
                        {paket.durasi}
                      </div>
                      <div className="font-semibold text-base leading-snug mb-2">
                        {paket.nama}
                      </div>
                      <p
                        className={`text-xs leading-relaxed mb-4 ${
                          isSelected ? 'text-[#F6F3EB]/75' : 'text-[#11221B]/70'
                        }`}
                      >
                        {paket.deskripsi}
                      </p>
                    </div>
                    <div
                      className={`font-code text-sm font-bold pt-2 border-t ${
                        isSelected
                          ? 'border-[#F6F3EB]/20 text-[#D8E2DC]'
                          : 'border-[#11221B]/15 text-[#C8553D]'
                      }`}
                    >
                      {formatRupiah(paket.harga)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: FITUR TAMBAHAN (ADD-ONS) */}
          <div>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-code text-xs bg-[#11221B] text-[#F6F3EB] px-2 py-0.5">
                02
              </span>
              <h2 className="font-editorial text-2xl font-medium">
                Kustomisasi Fitur Tambahan
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FITUR_TAMBAHAN.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3.5 border transition cursor-pointer flex items-center justify-between gap-3 ${
                      checked
                        ? 'bg-[#D8E2DC] border-[#11221B] font-medium'
                        : 'bg-transparent border-[#11221B]/20 hover:border-[#11221B]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-4 h-4 flex items-center justify-center border text-xs ${
                          checked
                            ? 'bg-[#11221B] text-[#F6F3EB] border-[#11221B]'
                            : 'border-[#11221B]/40'
                        }`}
                      >
                        {checked ? '✓' : ''}
                      </span>
                      <span className="text-xs leading-snug">{addon.nama}</span>
                    </div>
                    <span className="font-code text-xs font-semibold shrink-0">
                      +{formatRupiah(addon.harga)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 3: IDENTITAS PEMESAN */}
          <div>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-code text-xs bg-[#11221B] text-[#F6F3EB] px-2 py-0.5">
                03
              </span>
              <h2 className="font-editorial text-2xl font-medium">
                Detail Pemesan & Konsep
              </h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-code text-xs uppercase tracking-wider mb-1.5">
                    Nama Lengkap / Brand *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Arka Pratama"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="w-full bg-white border border-[#11221B]/30 px-4 py-3 text-sm focus:outline-none focus:border-[#C8553D]"
                  />
                </div>

                <div>
                  <label className="block font-code text-xs uppercase tracking-wider mb-1.5">
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="081234567890"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full bg-white border border-[#11221B]/30 px-4 py-3 text-sm focus:outline-none focus:border-[#C8553D]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-code text-xs uppercase tracking-wider mb-1.5">
                  Alamat Email (Opsional)
                </label>
                <input
                  type="email"
                  placeholder="nama@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#11221B]/30 px-4 py-3 text-sm focus:outline-none focus:border-[#C8553D]"
                />
              </div>

              <div>
                <label className="block font-code text-xs uppercase tracking-wider mb-1.5">
                  Catatan Kebutuhan / Referensi Website
                </label>
                <textarea
                  rows="3"
                  placeholder="Ceritakan singkat konsep bisnis, referensi tampilan, atau fitur khusus yang diinginkan..."
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  className="w-full bg-white border border-[#11221B]/30 px-4 py-3 text-sm focus:outline-none focus:border-[#C8553D]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C8553D] hover:bg-[#b24730] disabled:opacity-50 text-[#F6F3EB] font-semibold text-sm py-4 px-6 border-2 border-[#11221B] shadow-[5px_5px_0px_#11221B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition cursor-pointer"
          >
            {loading
              ? 'Meneruskan Pesanan ke Telegram...'
              : `Kirim Pesanan (${formatRupiah(totalAkhir)}) →`}
          </button>
        </form>
      </section>
    </main>
  );
} 