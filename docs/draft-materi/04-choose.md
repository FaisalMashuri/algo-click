# Tahap 4 · Learn how to choose: pilih wadah yang menjawab pertanyaanmu

> Status: **draf, menunggu review.** Belum dipasang di aplikasi.

**Satu contoh dipakai dari awal sampai akhir:** voucher **Rp100 ribu** yang harus habis pas untuk dua barang.

| Rak | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harga (ribu) | 35 | 20 | 90 | 65 | 50 |

## 4.1 Tulis dulu kebutuhannya
Kita butuh tiga hal: (1) tanya "65 sudah ada?" dengan cepat, (2) dapat nomor raknya, (3) tambah catatan baru.

| Wadah | Cari harga | Tahu nomor rak |
|---|---|---|
| Daftar biasa | baca satu-satu | bisa |
| Daftar harga unik (*set*) | cepat | tidak |
| Harga → rak (*map*) | cepat | bisa |

Pilihannya *map* bukan karena populer, tapi karena cuma dia yang memenuhi ketiganya.

## 4.2 Kenapa map bisa cepat: laci bernomor
Jangan *cari* tempatnya, *hitung* tempatnya. Siapkan 10 laci. Coba aturan "laci = digit terakhir": 35 dan 65 masuk laci 5, sedangkan 20, 90, 50 masuk laci 0. Delapan laci kosong. Aturannya buruk untuk harga kelipatan lima.
Aturan lebih baik, "(harga ÷ 5), ambil digit terakhir": 35→7, 20→4, 90→8, 65→3, 50→0. Tersebar.
Dua harga tetap bisa berebut laci (**collision**), jadi isi laci tetap dicocokkan. Kalau semua menumpuk di satu laci, kita kembali membaca satu-satu. Karena itu map cepat **rata-rata**, bukan dijamin. Kalau laci penuh, lacinya ditambah dan isinya dibagi ulang.
*(Model sederhana; map di Go lebih rumit, prinsipnya sama.)*

*Interaksi:* masukkan harga ke laci, ganti aturannya, lihat tumpukannya.

## 4.3 Bayarannya
Catatan itu makan tempat: sampai sebanyak barangnya. Kita **menukar memori dengan waktu**. Kalau memori sangat sempit dan barang cuma 20, brute force justru pilihan masuk akal.

→ **Lanjut karena:** bahan sudah lengkap: tahu yang dicari, punya catatan cepat. **Urutan langkahnya bagaimana?**

---

## Catatan review

- 

[← 03-data](03-data.md) · [Daftar isi](README.md) · [05-discover →](05-discover.md)
