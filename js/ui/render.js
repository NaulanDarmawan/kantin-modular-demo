import { formatRupiah } from '../utils/format.js';

export function perbaruiTombolFilter(kategoriAktif) {
  document.querySelectorAll('.btn-filter').forEach(function (tombol) {
    const aktif = tombol.getAttribute('data-kategori') === kategoriAktif;
    tombol.className = aktif
      ? 'btn-filter px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-indigo-600 text-white shadow-sm transition'
      : 'btn-filter px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 transition';
  });
}

export function renderMenu(daftarMenu, kategoriAktif, onTambah) {
  const wadah = document.getElementById('wadahMenu');
  const menuTersaring = kategoriAktif === 'Semua'
    ? daftarMenu
    : daftarMenu.filter(function (item) { return item.kategori === kategoriAktif; });

  document.getElementById('infoJumlahMenu').textContent = menuTersaring.length + ' Menu';
  wadah.innerHTML = '';

  if (menuTersaring.length === 0) {
    wadah.innerHTML = '<p class="col-span-full text-center text-sm text-slate-500 py-8">Tidak ada menu pada kategori ini.</p>';
    return;
  }

  menuTersaring.forEach(function (item) {
    const kartu = document.createElement('article');
    kartu.className = 'bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4';
    kartu.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-block px-2.5 py-0.5 rounded-lg bg-${item.warna}-100 text-${item.warna}-800 text-[11px] font-extrabold">${item.kategori}</span>
          <h3 class="text-base font-extrabold text-slate-900">${item.nama}</h3>
          <p class="text-sm font-bold text-indigo-700">${formatRupiah(item.harga)}</p>
        </div>
        <div class="w-11 h-11 rounded-2xl bg-${item.warna}-100 text-${item.warna}-700 flex items-center justify-center text-lg shrink-0">
          <i class="fa-solid ${item.icon}"></i>
        </div>
      </div>
      <button type="button" data-id="${item.id}" class="btn-tambah w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold transition">
        <i class="fa-solid fa-plus mr-1.5"></i>Tambah ke Keranjang
      </button>`;
    wadah.appendChild(kartu);
  });

  document.querySelectorAll('.btn-tambah').forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      onTambah(Number(tombol.getAttribute('data-id')));
    });
  });
}

export function renderKeranjang(keranjang, ringkasan) {
  const wadah = document.getElementById('wadahKeranjang');
  const teksSubtotal = document.getElementById('teksSubtotal');
  const teksDiskon = document.getElementById('teksDiskon');
  const teksTotal = document.getElementById('teksTotal');

  if (keranjang.length === 0) {
    wadah.innerHTML = '<p class="text-slate-400 text-center py-6">Keranjang masih kosong. Silakan pilih menu di samping.</p>';
    teksSubtotal.textContent = formatRupiah(0);
    teksDiskon.textContent = formatRupiah(0);
    teksTotal.textContent = formatRupiah(0);
    return;
  }

  wadah.innerHTML = '';
  keranjang.forEach(function (item, idx) {
    const baris = document.createElement('div');
    baris.className = 'flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-100';
    baris.innerHTML = `<span class="font-bold text-slate-800">${idx + 1}. ${item.nama}</span><span class="font-bold text-indigo-700 shrink-0">${formatRupiah(item.harga)}</span>`;
    wadah.appendChild(baris);
  });

  teksSubtotal.textContent = formatRupiah(ringkasan.subtotal);
  teksDiskon.textContent = ringkasan.diskon > 0 ? '-' + formatRupiah(ringkasan.diskon) : formatRupiah(0);
  teksTotal.textContent = formatRupiah(ringkasan.totalAkhir);
}
