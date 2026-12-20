# Aturan Proyek Katalog & Kasir Mini Kantin

1. Selalu gunakan Bahasa Indonesia yang normal, jelas, dan mudah dipahami sehari-hari.
2. Sebelum mengubah lebih dari satu file, selalu buat rencana langkah singkat terlebih dahulu menggunakan `/plan`.
3. Kerjakan satu tugas kecil per permintaan. Jangan menambah fitur di luar yang diminta pada tiket tugas (Issue).
4. Wajib menjaga struktur folder modular di dalam folder `js/`:
   - `js/data/` untuk menyimpan data menu (contoh: `produk.js`).
   - `js/utils/` untuk fungsi bantu murni seperti format Rupiah dan hitung diskon (`format.js`, `diskon.js`).
   - `js/ui/` untuk fungsi yang menampilkan elemen HTML ke halaman (`render.js`).
   - `js/main.js` sebagai titik masuk utama yang menghubungkan modul dan event tombol.
5. Jangan menggabungkan ulang semua kode ke satu file `app.js`.
6. Setiap kali selesai mengubah kode, wajib jelaskan secara singkat:
   - File apa saja yang dibuat atau diubah dan tujuannya.
   - Alur data dari modul data, ke fungsi hitung, sampai tampil di layar.
   - Cara mengetes hasilnya di browser menggunakan Live Server.
7. Saat diminta membantu memperbaiki error, jelaskan dulu penyebab error tersebut sebelum memberikan perbaikannya.
