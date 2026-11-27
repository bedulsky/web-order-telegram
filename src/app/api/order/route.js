import { NextResponse } from 'next/server';

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatWaNumber(phone = '') {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      orderId,
      nama,
      whatsapp,
      email,
      paket,
      addons,
      kodePromo,
      diskon,
      totalHarga,
      catatan,
    } = body;

    if (!nama || !whatsapp || !paket) {
      return NextResponse.json(
        { success: false, message: 'Nama, WhatsApp, dan paket layanan wajib diisi.' },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json(
        { success: false, message: 'Konfigurasi Bot Token atau Chat ID di .env.local belum terbaca.' },
        { status: 500 }
      );
    }

    const waClean = formatWaNumber(whatsapp);
    const listAddons =
      addons && addons.length > 0
        ? addons.map((item) => `• ${escapeHtml(item)}`).join('\n')
        : '• Tidak ada tambahan';

    const waktuOrder = new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Jakarta',
    }).format(new Date());

    const pesan = `
<b>INVOICE ORDER BARU</b>
<code>#${escapeHtml(orderId)}</code> • <i>${waktuOrder} WIB</i>
━━━━━━━━━━━━━━━━━━━━━━
<b>DATA PEMESAN</b>
• <b>Nama:</b> ${escapeHtml(nama)}
• <b>WhatsApp:</b> <a href="https://wa.me/${waClean}">${escapeHtml(whatsapp)}</a>
• <b>Email:</b> ${escapeHtml(email || '-')}

<b>RINCIAN LAYANAN</b>
• <b>Paket Utama:</b> ${escapeHtml(paket)}
• <b>Fitur Tambahan:</b>
${listAddons}

<b>PEMBAYARAN</b>
• <b>Voucher:</b> ${kodePromo ? `${escapeHtml(kodePromo)} (-${formatRupiah(diskon)})` : '-'}
• <b>Total Estimasi:</b> <b>${formatRupiah(totalHarga)}</b>

<b>CATATAN KLIEN</b>
<i>"${escapeHtml(catatan || 'Tidak ada catatan khusus')}"</i>
━━━━━━━━━━━━━━━━━━━━━━
Ketuk nomor WhatsApp di atas untuk langsung membalas klien.
    `.trim();

    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: pesan,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.description || 'Gagal mengirim notifikasi ke Telegram');
    }

    return NextResponse.json({
      success: true,
      message: 'Pesanan berhasil diteruskan ke sistem!',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}