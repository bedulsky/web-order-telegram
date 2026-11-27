import { Fraunces, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Studio Order — Layanan Digital & Custom Web',
  description: 'Pemesanan layanan digital cepat dengan konfirmasi instan ke Telegram.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-grotesk bg-[#F6F3EB] text-[#11221B] antialiased selection:bg-[#C8553D] selection:text-[#F6F3EB]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}