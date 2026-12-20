// File awal sengaja menumpuk data, fungsi bantu, dan tampilan di satu file.
// Tugas Ronde 1 (Issue #1): pecah file ini menjadi modul terpisah di folder js/.

const daftarMenu = [
  { id: 1, nama: 'Nasi Goreng Kantin', kategori: 'Makanan', harga: 15000, icon: 'fa-bowl-food', warna: 'amber' },
  { id: 2, nama: 'Mie Ayam Pangsit', kategori: 'Makanan', harga: 12000, icon: 'fa-bowl-rice', warna: 'orange' },
  { id: 3, nama: 'Es Teh Manis', kategori: 'Minuman', harga: 4000, icon: 'fa-mug-hot', warna: 'emerald' },
  { id: 4, nama: 'Jus Alpukat Segar', kategori: 'Minuman', harga: 10000, icon: 'fa-blender', warna: 'teal' }
];

const keranjang = [];

function formatRupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

function hitungTotal(daftarItem) {
  return daftarItem.reduce(function (jumlah, item) {
    return jumlah + item.harga;
  }, 0);
}

function tambahKeKeranjang(idMenu) {
  const menuDipilih = daftarMenu.find(function (m) {
    return m.id === idMenu;
  });
  if (!menuDipilih) return;
  keranjang.push(menuDipilih);
  renderKeranjang();
}

function kosongkanKeranjang() {
  keranjang.length = 0;
  renderKeranjang();
}

function renderMenu() {
  const wadah = document.getElementById('wadahMenu');
  const infoJumlah = document.getElementById('infoJumlahMenu');
  infoJumlah.textContent = daftarMenu.length + ' Menu';
  wadah.innerHTML = '';

  daftarMenu.forEach(function (item) {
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
      <button type="button" data-id="${item.id}"
              class="btn-tambah w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold transition">
        <i class="fa-solid fa-plus mr-1.5"></i>Tambah ke Keranjang
      </button>
    `;
    wadah.appendChild(kartu);
  });

  document.querySelectorAll('.btn-tambah').forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      const id = Number(tombol.getAttribute('data-id'));
      tambahKeKeranjang(id);
    });
  });
}

function renderKeranjang() {
  const wadah = document.getElementById('wadahKeranjang');
  const teksTotal = document.getElementById('teksTotal');

  if (keranjang.length === 0) {
    wadah.innerHTML = '<p class="text-slate-400 text-center py-6">Keranjang masih kosong. Silakan pilih menu di samping.</p>';
    teksTotal.textContent = formatRupiah(0);
    return;
  }

  wadah.innerHTML = '';
  keranjang.forEach(function (item, idx) {
    const baris = document.createElement('div');
    baris.className = 'flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-100';
    baris.innerHTML = `
      <span class="font-bold text-slate-800">${idx + 1}. ${item.nama}</span>
      <span class="font-bold text-indigo-700 shrink-0">${formatRupiah(item.harga)}</span>
    `;
    wadah.appendChild(baris);
  });

  const total = hitungTotal(keranjang);
  teksTotal.textContent = formatRupiah(total);
}

document.getElementById('btnKosongkan').addEventListener('click', kosongkanKeranjang);

renderMenu();
renderKeranjang();
