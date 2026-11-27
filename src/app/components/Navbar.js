'use client';

import { useState, useEffect, useRef } from 'react';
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
  const menuRef = useRef(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <header
      ref={menuRef}
      className="sticky top-0 z-40 w-full bg-[#F6F3EB]/95 backdrop-blur-md border-b border-[#11221B]/15"
    >
      <div className="w-full px-5 md:px-8 h-16 flex items-center justify-between relative">
        {/* LOGO / BRAND DI POJOK KIRI */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="w-2.5 h-2.5 bg-[#C8553D] border border-[#11221B] group-hover:rotate-45 transition-transform" />
          <span className="font-code text-xs md:text-sm font-bold tracking-[0.16em] uppercase text-[#11221B]">
            STUDIO.ORDER
          </span>
        </Link>

        {/* TOMBOL AKSI & HAMBURGER RAPAT DI POJOK KANAN */}
        <div className="flex items-center gap-2">
          <Link
            href="/order"
            className="hidden sm:inline-flex items-center h-9 font-code text-xs font-semibold uppercase tracking-wider px-3.5 bg-[#11221B] text-[#F6F3EB] hover:bg-[#C8553D] border border-[#11221B] transition"
          >
            Order Sekarang
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Buka Menu Navigasi"
            className="inline-flex items-center gap-2.5 h-9 px-3 border border-[#11221B] bg-[#EDE8DC] hover:bg-[#11221B] hover:text-[#F6F3EB] transition cursor-pointer"
          >
            <span className="font-code text-xs font-semibold uppercase tracking-wider">
              {isOpen ? 'Tutup' : 'Menu'}
            </span>
            <div className="w-4 h-3.5 flex flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                  isOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-opacity duration-200 ${
                  isOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                  isOpen ? '-translate-y-[6px] -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* PANEL DROPDOWN MENU RINGKAS TEPAT DI BAWAH TOMBOL */}
        {isOpen && (
          <div className="absolute right-5 md:right-8 top-[4.25rem] w-[calc(100vw-2.5rem)] sm:w-[360px] bg-[#11221B] text-[#F6F3EB] border-2 border-[#11221B] shadow-[6px_6px_0px_#C8553D] p-5 z-50">
            <div className="font-code text-[10px] tracking-[0.2em] uppercase text-[#D8E2DC]/70 border-b border-[#F6F3EB]/15 pb-2.5 mb-2">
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
                    className="py-3.5 flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-code text-[11px] text-[#C8553D] font-bold">
                          /{item.nomor}
                        </span>
                        <span
                          className={`font-editorial text-xl transition-transform group-hover:translate-x-1 ${
                            active ? 'text-[#D8E2DC] italic' : 'text-[#F6F3EB]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#F6F3EB]/60 pl-7 mt-0.5">
                        {item.sub}
                      </p>
                    </div>
                    <span className="font-code text-sm text-[#C8553D] group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}