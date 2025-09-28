import nodemailer from "nodemailer";

// ⚠️ GANTI DENGAN EMAIL DAN APP PASSWORD GMAIL KAMU
const EMAIL_ADDRESS = "farelzh2@gmail.com";
const EMAIL_APP_PASSWORD = "syvb gccn wkao amao";
const EMAIL_TO = "android@support.whatsapp.com";
const SMTP_HOST = "smtp.gmail.com";

function buildArabicMessage(number) {
  return `مرحبا فريق دعم واتساب،\nأود الإبلاغ عن مشكلة في رقم واتساب الخاص بي. عند محاولة التسجيل، تظهر لي رسالة "تسجيل الدخول غير متاح حالياً".\n\nأتمنى أن يساعدني واتساب في استخدام رقمي [${number}] مجدداً دون هذه المشكلة. شكراً لاهتمامكم ومساعدتكم.`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { number } = req.body || {};
  if (!number || !number.startsWith("+")) {
    return res.status(400).json({ error: "Nomor tidak valid, harus diawali +" });
  }

  const subject = `Banding - permintaan pemulihan nomor ${number}`;
  const body = buildArabicMessage(number);

  try {
    // coba STARTTLS port 587
    try {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: 587,
        secure: false,
        auth: { user: EMAIL_ADDRESS, pass: EMAIL_APP_PASSWORD }
      });
      await transporter.sendMail({ from: EMAIL_ADDRESS, to: EMAIL_TO, subject, text: body });
      return res.status(200).json({ message: "Email terkirim via 587" });
    } catch (e1) {
      // fallback ke SSL 465
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: 465,
        secure: true,
        auth: { user: EMAIL_ADDRESS, pass: EMAIL_APP_PASSWORD }
      });
      await transporter.sendMail({ from: EMAIL_ADDRESS, to: EMAIL_TO, subject, text: body });
      return res.status(200).json({ message: "Email terkirim via 465" });
    }
  } catch (err) {
    return res.status(500).json({ error: "Gagal kirim: " + err.message });
  }
}
