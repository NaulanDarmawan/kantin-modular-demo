export default function hitungDiskon(subtotal) {
  if (subtotal >= 25000) {
    return Math.round(subtotal * 0.1);
  }
  return 0;
}
