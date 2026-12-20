export function formatRupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

export function hitungTotal(daftarItem) {
  return daftarItem.reduce(function (jumlah, item) {
    return jumlah + item.harga;
  }, 0);
}