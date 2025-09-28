# Banding WhatsApp - Vercel App

Aplikasi web sederhana untuk mengirim email banding WhatsApp via Gmail SMTP.  
Dibuat dengan Next.js dan Nodemailer, siap deploy di Vercel.

## 🚀 Cara Setup

1. **Extract ZIP**
   ```bash
   unzip banding-vercel.zip
   cd banding-vercel
   ```

2. **Edit file config**
   Buka `pages/api/send.js` lalu ganti bagian ini dengan data kamu:
   ```js
   const EMAIL_ADDRESS = "youremail@gmail.com";
   const EMAIL_APP_PASSWORD = "xxxx xxxx xxxx xxxx"; // App Password Gmail 16 digit
   ```

   > ⚠️ Harus pakai **App Password Gmail** (aktifkan 2FA di akun Google → Security → App Passwords).  
   > Password Gmail biasa tidak akan bisa.

3. **Test lokal**
   ```bash
   npm install
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

4. **Deploy ke Vercel**
   - Buat repo GitHub, push project ini.  
   - Import repo di [Vercel](https://vercel.com) → klik Deploy.  
   - Karena email & password sudah hardcode di file, tidak perlu set Environment Variables.

## 📌 Catatan
- Password hardcode di repo → **tidak aman** jika repo public.  
  Kalau untuk serius, sebaiknya pakai `.env` di Vercel.  
- Default tujuan email: `android@support.whatsapp.com`.  
- Jika SMTP Gmail gagal, coba gunakan provider SMTP lain (Brevo, Mailgun, Resend).

