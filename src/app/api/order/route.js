import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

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
  return 'Rp' + Math.round(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function buatHtmlInvoice({
  orderId,
  waktuOrder,
  nama,
  whatsapp,
  email,
  paket,
  addons,
  kodePromo,
  diskon,
  totalHarga,
  catatan,
}) {
  const addonsHtml =
    addons && addons.length > 0
      ? addons
          .map(
            (item) =>
              `<li style="margin-bottom: 6px; color: #11221B;">+ ${escapeHtml(item)}</li>`
          )
          .join('')
      : '<li style="color: #666;">Tidak ada fitur tambahan</li>';

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8" />
    <title>Invoice #${escapeHtml(orderId)}</title>
  </head>
  <body style="margin: 0; padding: 24px; background-color: #EDE8DC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #11221B;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #F6F3EB; border: 2px solid #11221B;">
      <!-- HEADER -->
      <tr>
        <td style="background-color: #11221B; color: #F6F3EB; padding: 28px 32px;">
          <div style="font-family: monospace; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #D8E2DC; margin-bottom: 8px;">
            STUDIO.ORDER // OFFICIAL INVOICE
          </div>
          <h1 style="margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.5px;">
            Terima kasih, ${escapeHtml(nama)}.
          </h1>
          <p style="margin: 8px 0 0; font-size: 13px; color: #D8E2DC; line-height: 1.5;">
            Pesanan layanan digitalmu telah kami terima dan tercatat dalam sistem. Berikut rincian resmi invoice proyekmu.
          </p>
        </td>
      </tr>

      <!-- INFO ORDER -->
      <tr>
        <td style="padding: 24px 32px; border-bottom: 1px dashed #11221B;">
          <table width="100%" cellpadding="0" cellspacing="0" style="font-size: 13px;">
            <tr>
              <td style="padding-bottom: 6px; color: #555;">Nomor Invoice</td>
              <td align="right" style="padding-bottom: 6px; font-family: monospace; font-weight: bold; color: #C8553D;">#${escapeHtml(orderId)}</td>
            </tr>
            <tr>
              <td style="padding-bottom: 6px; color: #555;">Tanggal Pemesanan</td>
              <td align="right" style="padding-bottom: 6px;">${waktuOrder} WIB</td>
            </tr>
            <tr>
              <td style="padding-bottom: 6px; color: #555;">Kontak WhatsApp</td>
              <td align="right" style="padding-bottom: 6px;">${escapeHtml(whatsapp)}</td>
            </tr>
            <tr>
              <td style="color: #555;">Email Terdaftar</td>
              <td align="right">${escapeHtml(email)}</td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- RINCIAN LAYANAN -->
      <tr>
        <td style="padding: 24px 32px;">
          <div style="font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #555; margin-bottom: 10px;">
            Rincian Layanan
          </div>
          <div style="background-color: #EDE8DC; border: 1px solid #11221B; padding: 16px; margin-bottom: 18px;">
            <div style="font-weight: 700; font-size: 15px; margin-bottom: 10px;">
              ${escapeHtml(paket)}
            </div>
            <ul style="margin: 0; padding-left: 18px; font-size: 13px;">
              ${addonsHtml}
            </ul>
          </div>

          ${
            kodePromo
              ? `<div style="font-size: 13px; color: #1E6F50; margin-bottom: 12px; font-family: monospace;">
                  ✓ Voucher ${escapeHtml(kodePromo)}: -${formatRupiah(diskon)}
                </div>`
              : ''
          }

          <table width="100%" cellpadding="0" cellspacing="0" style="border-top: 2px solid #11221B; padding-top: 14px;">
            <tr>
              <td style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">
                Total Estimasi Biaya
              </td>
              <td align="right" style="font-family: monospace; font-size: 22px; font-weight: 700; color: #C8553D;">
                ${formatRupiah(totalHarga)}
              </td>
            </tr>
          </table>

          ${
            catatan
              ? `<div style="margin-top: 20px; padding-top: 14px; border-top: 1px dashed #ccc; font-size: 12px; color: #444;">
                  <strong>Catatan Proyek:</strong><br/>
                  <em>"${escapeHtml(catatan)}"</em>
                </div>`
              : ''
          }
        </td>
      </tr>

      <!-- FOOTER -->
      <tr>
        <td style="background-color: #D8E2DC; padding: 18px 32px; font-size: 12px; color: #11221B; line-height: 1.5;">
          Simpan email ini sebagai bukti referensi pesanan. Tim kami akan segera menghubungimu melalui WhatsApp untuk langkah pengerjaan selanjutnya.
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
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
    const emailUser = process.env.EMAIL_NAME || process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, '');

    if (!token || !chatId) {
      return NextResponse.json(
        { success: false, message: 'Konfigurasi Bot Telegram belum terbaca.' },
        { status: 500 }
      );
    }

    const waktuOrder = new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Jakarta',
    }).format(new Date());

    // 1. KIRIM INVOICE KE EMAIL PEMBELI (JIKA EMAIL DIISI & KONFIGURASI TERSEDIA)
    let emailStatus = 'Tidak diisi';
    if (email && emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });

        await transporter.sendMail({
          from: `"STUDIO.ORDER" <${emailUser}>`,
          to: email,
          bcc: emailUser, // Salinan invoice juga masuk ke email admin
          subject: `Invoice Pesanan #${orderId} — STUDIO.ORDER`,
          html: buatHtmlInvoice({
            orderId,
            waktuOrder,
            nama,
            whatsapp,
            email,
            paket,
            addons,
            kodePromo,
            diskon,
            totalHarga,
            catatan,
          }),
        });

        emailStatus = `✅ Terkirim ke ${escapeHtml(email)}`;
      } catch (mailError) {
        console.error('Gagal kirim email:', mailError);
        emailStatus = `⚠️ Gagal kirim (${escapeHtml(email)})`;
      }
    } else if (email) {
      emailStatus = `${escapeHtml(email)} (SMTP belum diset)`;
    }

    // 2. KIRIM NOTIFIKASI REAL-TIME KE TELEGRAM ADMIN
    const waClean = formatWaNumber(whatsapp);
    const listAddons =
      addons && addons.length > 0
        ? addons.map((item) => `• ${escapeHtml(item)}`).join('\n')
        : '• Tidak ada tambahan';

    const pesanTelegram = `
<b>INVOICE ORDER BARU</b>
<code>#${escapeHtml(orderId)}</code> • <i>${waktuOrder} WIB</i>
━━━━━━━━━━━━━━━━━━━━━━
<b>DATA PEMESAN</b>
- <b>Nama:</b> ${escapeHtml(nama)}
- <b>WhatsApp:</b> <a href="https://wa.me/${waClean}">${escapeHtml(whatsapp)}</a>
- <b>Invoice Email:</b> ${emailStatus}

<b>RINCIAN LAYANAN</b>
- <b>Paket Utama:</b> ${escapeHtml(paket)}
- <b>Fitur Tambahan:</b>
${listAddons}

<b>PEMBAYARAN</b>
- <b>Voucher:</b> ${kodePromo ? `${escapeHtml(kodePromo)} (-${formatRupiah(diskon)})` : '-'}
- <b>Total Estimasi:</b> <b>${formatRupiah(totalHarga)}</b>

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
        text: pesanTelegram,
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
      message: 'Pesanan berhasil dikirim ke Telegram dan Email!',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}