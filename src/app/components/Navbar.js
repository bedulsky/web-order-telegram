'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const MENU_ITEMS = [
  { nomor: '01', label: 'Beranda', sub: 'Halaman utama & profil studio', href: '/' },
  { nomor: '02', label: 'Paket & Layanan', sub: 'Daftar harga & fitur tambahan', href: '/layanan' },
  { nomor: '03', label: 'Form Pemesanan', sub: 'Kalkulator order & kirim ke Telegram', href: '/order' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F6F3EB]/95 backdrop-blur-md border-b border-[#11221B]/15">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          {/* LOGO / BRAND */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-3 h-3 bg-[#C8553D] border border-[#11221B] group-hover:rotate-45 transition-transform" />
            <span className="font-code text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#11221B]">
              STUDIO.ORDER
            </span>
          </Link>

          {/* AKSI KANAN: TOMBOL CEPAT + HAMBURGER */}
          <div className="flex items-center gap-4">
            <Link
              href="/order"
              className="hidden sm:inline-block font-code text-xs font-semibold uppercase tracking-wider px-4 py-2.5 bg-[#11221B] text-[#F6F3EB] hover:bg-[#C8553D] transition"
            >
              Order Sekarang
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Buka Menu Navigasi"
              className="flex items-center gap-3 px-3.5 py-2.5 border border-[#11221B] bg-[#EDE8DC] hover:bg-[#11221B] hover:text-[#F6F3EB] transition cursor-pointer"
            >
              <span className="font-code text-xs font-semibold uppercase tracking-wider">
                {isOpen ? 'Tutup' : 'Menu'}
              </span>
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                    isOpen ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-current transition-opacity duration-200 ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                    isOpen ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* DRAWER MENU FULL-SCREEN SAAT HAMBURGER DITEKAN */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-[#11221B] text-[#F6F3EB] pt-24 pb-10 px-6 md:px-12 flex flex-col justify-between overflow-y-auto">
          <div className="max-w-5xl mx-auto w-full my-auto space-y-6">
            <div className="font-code text-xs tracking-[0.2em] uppercase text-[#D8E2DC]/70 border-b border-[#F6F3EB]/15 pb-4">
              Navigasi Halaman
            </div>

            <nav className="divide-y divide-[#F6F3EB]/15">
              {MENU_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-code text-xs text-[#C8553D] font-bold">
                        /{item.nomor}
                      </span>
                      <span
                        className={`font-editorial text-3xl md:text-5xl transition-transform group-hover:translate-x-2 ${
                          active ? 'text-[#D8E2DC] italic' : 'text-[#F6F3EB]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 pl-9 sm:pl-0">
                      <span className="text-xs md:text-sm text-[#F6F3EB]/60">
                        {item.sub}
                      </span>
                      <span className="font-code text-sm text-[#C8553D] group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="max-w-5xl mx-auto w-full pt-6 border-t border-[#F6F3EB]/15 flex flex-col sm:flex-row justify-between gap-2 text-xs font-code text-[#F6F3EB]/50">
            <span>TELEGRAM REAL-TIME ORDER SYSTEM</span>
            <span>EST. 2026 • CUSTOM DIGITAL STUDIO</span>
          </div>
        </div>
      )}
    </>
  );
}