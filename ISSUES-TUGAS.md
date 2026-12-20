# Daftar Teks Issue untuk Leader (Tinggal Salin ke GitHub Issues)

---

## Issue #1 (Ronde 1 - Dikerjakan Manual Tanpa AI)

**Judul:**
`[Issue #1] Pecah app.js menjadi modul terpisah di folder js/`

**Isi:**
**Target Branch:** `refactor/modular-js` (jangan commit langsung ke `main`)

### Tujuan Tugas
Saat ini seluruh data menu, fungsi format Rupiah, dan tampilan halaman masih menumpuk di satu file `app.js`. Pecah file tersebut secara manual agar lebih rapi dan mudah dikelola bersama.

### Daftar Pekerjaan
- [ ] Lakukan `git clone` repo ini, lalu buat branch `refactor/modular-js`.
- [ ] Buat folder `js/data/` dan `js/utils/` lewat Explorer VS Code.
- [ ] Pindahkan `daftarMenu` ke `js/data/produk.js` (gunakan `export const daftarMenu`).
- [ ] Pindahkan `formatRupiah` dan `hitungTotal` ke `js/utils/format.js` (gunakan named `export`).
- [ ] Buat `js/main.js` untuk mengimpor data dan fungsi bantu, lalu hapus file `app.js` lama.
- [ ] Ubah tag script di `index.html` menjadi `<script type="module" src="js/main.js"></script>`.
- [ ] Tes lewat **VS Code Live Server**, pastikan tidak ada error di Console, lalu push branch dan buka Pull Request (`Closes #1`).

---

## Issue #2 (Ronde 2 - Dikerjakan Dengan Bantuan Antigravity Secara Terarah)

**Judul:**
`[Issue #2] Tambah Filter Kategori dan Diskon 10% (Minimal Rp25.000)`

**Isi:**
**Target Branch:** `feat/filter-diskon` (jangan commit langsung ke `main`)

### Tujuan Tugas
Tambahkan fitur filter kategori (`Semua`, `Makanan`, `Minuman`) dan potongan diskon 10% otomatis jika subtotal belanja minimal Rp25.000. Gunakan Antigravity dengan mematuhi aturan pada `GEMINI.md` (pakai `@` mention file modul dan `/plan` dulu sebelum mengedit).

### Daftar Pekerjaan
- [ ] Pindah ke `main` lalu `git pull origin main` agar kode hasil PR #1 masuk.
- [ ] Buat branch baru `feat/filter-diskon`.
- [ ] Buat `js/utils/diskon.js` untuk menghitung potongan 10% (minimal belanja Rp25.000) menggunakan `export default`.
- [ ] Buat `js/ui/render.js` untuk memisahkan fungsi render daftar menu (dengan filter kategori) dan render keranjang.
- [ ] Perbarui `index.html` (tambah tombol filter dan baris ringkasan Subtotal, Diskon, Total Akhir) serta `js/main.js`.
- [ ] Periksa perubahan di tab **Files Changed** Antigravity sebelum commit.
- [ ] Jalankan `git pull origin main` saat Leader mengabarkan ada menu baru di `main`.
- [ ] Perbarui `README.md` agar menjelaskan struktur folder modular dan cara menjalankan pakai Live Server.
- [ ] Push branch dan buka Pull Request (`Closes #2`), lalu jelaskan alur kodenya ke Leader.
