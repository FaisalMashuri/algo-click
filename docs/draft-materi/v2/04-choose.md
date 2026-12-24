# Tahap 4 · Learn how to choose

## 4.1 Pilih wadah dari kebutuhan

**Tujuan:** memilih struktur data dari operasi yang dibutuhkan.

1. **Pilih kebutuhan:** cek "complement sudah ada?", ambil nomor raknya, tambah catatan.
2. **Jalankan** tiap wadah dengan penghitung biaya, lalu isi tabelnya sendiri:

| Wadah | Cari harga | Dapat nomor rak | Tambah |
|---|---|---|---|
| Daftar (array) catatan | satu-satu, O(n) | ya | O(1) amortized |
| Hash set (harga saja) | rata-rata O(1) | tidak, harus sisir rak sekali lagi | rata-rata O(1) |
| Hash map (harga → rak) | rata-rata O(1) | ya | rata-rata O(1) |

3. **Justifikasi.** "Set tidak menyimpan nomor rak. Apakah berarti set tidak bisa dipakai?"

<details><summary>Sesudah menjawab</summary>

Bisa. Set menemukan *bahwa* complement ada, lalu rak disisir sekali untuk mencari nomornya. Cuma sekali, jadi totalnya masih linear rata-rata, tetapi kodenya lebih panjang. Pilihan lain juga ada: daftar (harga, rak) yang dijaga urut lalu dicari belah dua, atau pohon pencarian. **Hash map bukan satu-satunya.** Ia cocok karena soal ini butuh cari berdasarkan harga, langsung dapat nomor rak, tambah terus-menerus, dan tidak butuh urutan.
</details>

**Bukti paham:** memilih wadah untuk kebutuhan yang diubah (misalnya "harus bisa mencari harga terdekat").
**Lanjut karena:** bagaimana hash map bisa mencari tanpa menyisir?

## 4.2 Laci bernomor

**Tujuan:** memahami kenapa lookup cepat, dan kapan tidak.

Simulasi konsep, **bukan** isi runtime Go yang sebenarnya.

1. **Ide.** Jangan *cari* tempatnya, *hitung* tempatnya: `nomor laci = fungsi(harga) mod jumlah laci`. Isi laci tetap dicocokkan satu-satu.
2. **Prediksi lalu jalankan** dengan 10 laci:

| Aturan | Isi laci | Cari 65 | Cari 80 (tidak ada) |
|---|---|---|---|
| harga mod 10 | laci 0: 20, 90, 50 · laci 5: 35, 65 | 2 perbandingan | 3 |
| (harga ÷ 5) mod 10 | lima laci berbeda | 1 | 0 |
| semua ke laci 0 | satu tumpukan | 4 | 5 |

3. **Eksperimen.** Masukkan harga sendiri, pilih aturan, lihat tabrakan (**collision**). Tantangan: rusak aturan `(harga ÷ 5)`. Contoh jawaban: 35, 85, 135 jatuh ke laci yang sama.
4. **Hitung load factor:** `isi ÷ jumlah laci`. 5 isi di 10 laci = 0,5.
5. **Resize.** Mulai dari 4 laci, aturan simulasi: gandakan sebelum isi melebihi jumlah laci. Prediksi: saat harga ke-5 masuk, berapa yang harus dipindah? (4.)
6. **Hitung total.** Masukkan 17 kunci: 17 penambahan + 4 + 8 + 16 = 28 pemindahan = 45 langkah, di bawah 3 per kunci.

<details><summary>Tiga istilah, sesudah eksperimen</summary>

- **Rata-rata O(1)** untuk lookup: berlaku kalau kunci tersebar merata dan load factor dijaga.
- **Amortized O(1)** untuk penambahan: satu penambahan bisa mahal (saat resize), tetapi dibagi ke seluruh penambahan hasilnya tetap.
- **Terburuk O(n)** untuk lookup: semua kunci di satu laci. Implementasi nyata mengacak fungsi hash supaya ini sulit terjadi.
</details>

**Bukti paham:** memprediksi jumlah perbandingan untuk satu lookup, dan menyebut asumsi di balik "cepat".
**Lanjut karena:** cepat ini tidak gratis. Apa yang dibayar?

## 4.3 Bayarannya

**Tujuan:** menimbang waktu melawan memori.

1. **Prediksi.** Geser n dari 5 ke 1.000. Memori brute force jadi berapa? Memori catatan?
2. **Amati:** brute force tetap beberapa variabel; catatan sampai n−1 entri, ditambah laci kosong.
3. **Pilih dan beri alasan** untuk tiga situasi: 20 barang sekali cari; 1 juta barang; perangkat yang memorinya hampir penuh.

**Bukti paham:** alasan yang menyebut ukuran input dan memori, bukan "hash map selalu lebih baik".
**Lanjut karena:** bahan sudah lengkap. Urutan langkahnya bagaimana?

---

## Catatan review

- 

[← 03-data](03-data.md) · [Daftar isi](README.md) · [05-discover →](05-discover.md)
