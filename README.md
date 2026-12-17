# KAMAYA — Modern Kebaya & Beauty Harmony

<p align="center">
  <img src="assets/logo.jpg" alt="KAMAYA Logo" width="180" style="border-radius:50%;" />
</p>

<p align="center">
  <b>Platform Inspirasi & Harmonisasi Fashion Kebaya Modern, Katalog 40 MUA Terpercaya, Fitur Mix & Match, Pemesanan, dan Dashboard Admin.</b>
</p>

---

## 🌸 Tentang KAMAYA
KAMAYA dirancang untuk membantu wanita Indonesia menemukan keanggunan sejati dalam setiap perpaduan kebaya, rok pesta, dan riasan wajah (makeup). Dilengkapi dengan direktori terkurasi **40 MUA Profesional** di berbagai kota Indonesia, fitur interaktif padu-padan busana, rekomendasi produk belanja online resmi di Shopee & TikTok Shop, serta panel pengelolaan lengkap khusus pemilik aplikasi.

---

## ✨ Fitur Utama

### 1. 💄 Direktori 40 MUA Terverifikasi
* Katalog lengkap 40 Makeup Artist terpercaya di Jakarta, Bandung, Yogyakarta, Surabaya, Malang, Tangerang, Bogor, Semarang, hingga Bali.
* Detail profil: Portofolio 3 look (*Bold, Soft Glam, Tradisional*), pricelist paket wisuda & pesta, rating & ulasan, hashtag spesialisasi, dan tombol direct booking via WhatsApp.
* Filter dinamis berdasarkan budget: Di bawah 200rb, di bawah 350rb, di bawah 500rb, ramah kantong mahasiswa/freelance, serta pencarian instan per kota/nama.

### 2. 👗 Interaktif Mix & Match Padu Padan
* Padukan model kebaya (*Kutubaru, Brokat Cape, Encim, Kartini, Bali Modern*) dengan berbagai pilihan kain lilit, batik prada, dan rok plisket satin.
* Rekomendasi gaya riasan serasi (*Natural Fresh, Soft Pink Glow, Bold Elegance, Tradisional Paes*).
* Tautan belanja langsung ke **Shopee Mall** dan **TikTok Shop** resmi.

### 3. 📅 Sistem Pemesanan MUA (Booking Engine)
* Alur pemesanan mudah: Pilih MUA, pilih paket layanan, tentukan tanggal & waktu, isi data kontak & alamat home service, serta catatan khusus kebaya.
* Ringkasan pesanan sebelum dikirim.
* Status transparan: **Menunggu Konfirmasi MUA** (tidak mengklaim pesanan disetujui sebelum konfirmasi MUA).

### 4. 💌 Halaman Kritik & Saran
* Form masukan pengunjung berdasarkan kategori: Tampilan aplikasi, Fitur, Informasi MUA, Rekomendasi busana, Masalah teknis, dan Saran lainnya.
* Tersimpan di database dan dapat dikelola langsung oleh admin.

### 5. 🔒 Dashboard Admin & Server-Side Security
* Autentikasi sesi berbasis Bearer token (`POST /api/login`).
* **Proteksi Akses Penuh**: Pengunjung hanya memiliki hak akses baca dan kirim pemesanan/masukan; aksi modifikasi data (`/api/admin/*`) dilindungi otorisasi server dengan status `HTTP 403 Forbidden`.
* Fitur Dashboard Admin:
  * **Kelola Gambar**: Ganti foto model utama, perbarui banner, unggah/hapus galeri kebaya, inspirasi makeup, dan portofolio MUA.
  * **Kelola Data MUA**: Tambah profil baru, ubah harga, edit lokasi, rating, spesialisasi, dan nomor kontak.
  * **Kelola Produk**: Tambah produk kebaya/rok, ubah harga promo, dan sesuaikan link Shopee/TikTok Shop.
  * **Kelola Pemesanan**: Pantau daftar pesanan masuk dan ubah status (*Menunggu Konfirmasi, Dikonfirmasi MUA, Selesai, Dibatalkan*).
  * **Kelola Kritik & Saran**: Tinjau masukan pengguna dan tandai telah ditinjau.

---

## 🎨 Desain & UI/UX
* **Palet Warna**: *Dusty Pink*, *Rose Gold*, *Cream*, dan *Pearl White*.
* **Tipografi**: *Cormorant Garamond* (elegan klasik) dan *Plus Jakarta Sans* (modern & mudah dibaca).
* **Responsif**: Optimal di desktop, laptop, tablet, dan smartphone.

---

## 🚀 Panduan Menjalankan

Aplikasi KAMAYA didukung oleh server REST API ringan bawaan PowerShell (tanpa perlu instalasi runtime tambahan pada Windows):

1. **Jalankan Server**:
   ```powershell
   powershell -ExecutionPolicy Bypass -File server.ps1
   ```
2. **Buka Aplikasi di Browser**:
   ```
   http://localhost:5500
   ```
3. **Login Dashboard Admin**:
   * Klik ikon gembok 🔒 di pojok kanan atas navbar.
   * **Username:** `admin`
   * **Password:** `kamaya2026`

---

## 📁 Struktur Direktori
```
kamaya-app/
├── index.html              # Halaman utama aplikasi KAMAYA
├── mix-match.html          # Halaman interaktif studio Mix & Match
├── style.css               # Desain antarmuka, tema warna, dan layout responsif
├── app.js                  # Engine logika interaktif, direktori 40 MUA, & REST client
├── server.ps1              # REST API backend HTTP server & otorisasi server-side
├── kamaya-data.json        # Database lokal JSON (MUA, produk, booking, feedback)
├── test_complete_suite.ps1 # Suite pengujian otomatis terverifikasi
├── assets/                 # Aset grafis resmi, logo, dan foto model
└── README.md
```

---

<p align="center">
  <i>Dibuat dengan cinta untuk melestarikan keanggunan budaya kebaya Indonesia.</i>
</p>

