import { daftarMenu } from './data/produk.js';
import { hitungTotal } from './utils/format.js';
import hitungDiskon from './utils/diskon.js';
import { perbaruiTombolFilter, renderMenu, renderKeranjang } from './ui/render.js';

const keranjang = [];
let kategoriAktif = 'Semua';

function tampilkanKeranjang() {
  const subtotal = hitungTotal(keranjang);
  const diskon = hitungDiskon(subtotal);
  const totalAkhir = subtotal - diskon;
  renderKeranjang(keranjang, { subtotal, diskon, totalAkhir });
}

function tambahKeKeranjang(idMenu) {
  const menuDipilih = daftarMenu.find(function (m) { return m.id === idMenu; });
  if (!menuDipilih) return;
  keranjang.push(menuDipilih);
  tampilkanKeranjang();
}

function kosongkanKeranjang() {
  keranjang.length = 0;
  tampilkanKeranjang();
}

function pilihKategori(kategori) {
  kategoriAktif = kategori;
  perbaruiTombolFilter(kategoriAktif);
  renderMenu(daftarMenu, kategoriAktif, tambahKeKeranjang);
}

document.querySelectorAll('.btn-filter').forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    pilihKategori(tombol.getAttribute('data-kategori'));
  });
});

document.getElementById('btnKosongkan').addEventListener('click', kosongkanKeranjang);

perbaruiTombolFilter(kategoriAktif);
renderMenu(daftarMenu, kategoriAktif, tambahKeKeranjang);
tampilkanKeranjang();
