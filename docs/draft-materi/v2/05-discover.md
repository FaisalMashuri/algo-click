# Tahap 5 · Learn how to discover

## 5.1 Cek dulu atau catat dulu?

**Tujuan:** membenarkan urutan operasi dengan counterexample.

1. **Pilih** urutannya, lalu **prediksi** hasil untuk rak utama.
2. **Jalankan.** Dua-duanya menjawab `[0, 3]`. Jadi dua-duanya benar?
3. **Cari input yang merusak.** Susun rak sendiri sampai salah satu urutan menjawab salah.

<details><summary>Sesudah mencari</summary>

Rak `[50, 20, 90]`, target 100. **Catat dulu:** catat 50→0, cari 50, ketemu diri sendiri, `[0, 0]`. **Cek dulu:** "tidak ada". Satu tes lolos tidak membuktikan apa-apa.

Tambalan "catat dulu, lalu tolak kalau j = i" juga gagal: pada `[50, 50]`, catatan 50→0 ditimpa 50→1 sebelum dicek, sehingga pasangannya hilang.
</details>

**Bukti paham:** memberi input perusak dan menjelaskan langkah yang salah.

## 5.2 Tulis kodenya, sepotong-sepotong

**Tujuan:** menyusun solusi dari kebutuhan, bukan dari hafalan.

Kode mulai kosong. Tiap langkah: jawab pertanyaan, baris muncul, visual bergerak, lalu buka "apa, kenapa, bagaimana".

| # | Pertanyaan | Kebutuhan | Baris yang muncul |
|---|---|---|---|
| 1 | Di mana menyimpan yang sudah dilihat? | tambah + cari | `seen := make(map[int]int)` |
| 2 | Berapa kali rak disusuri? | nomor rak + harga | `for i, num := range nums {` |
| 3 | Saat memegang `num`, apa yang dicari? | pengurangan | `complement := target - num` |
| 4 | Bagaimana tahu ada, dan di rak mana? | lookup | `if j, ok := seen[complement]; ok {` |
| 5 | Urutan jawabannya? | dua indeks | `return []int{j, i}` |
| 6 | Kalau belum ada? | catat | `seen[num] = i` |
| 7 | Kalau rak habis? | eksperimen tambahan | `return nil` |

Di langkah 4: "Kenapa perlu `ok`?" (Rak 0 itu jawaban sah; tanpa `ok`, tidak bisa dibedakan dari "tidak ada".)

```go
func twoSum(nums []int, target int) []int {
    seen := make(map[int]int)
    for i, num := range nums {
        complement := target - num
        if j, ok := seen[complement]; ok {
            return []int{j, i}
        }
        seen[num] = i
    }
    return nil
}
```

**Jalankan dengan input sendiri** (2–12 angka, −999 sampai 999). Sebelum tiap langkah, prediksi "ketemu" atau "catat". Untuk rak utama:

| i | num | complement | Ada? | Aksi | lookup | insert |
|---|---|---|---|---|---|---|
| 0 | 35 | 65 | tidak | catat 35→0 | 1 | 1 |
| 1 | 20 | 80 | tidak | catat 20→1 | 2 | 2 |
| 2 | 90 | 10 | tidak | catat 90→2 | 3 | 3 |
| 3 | 65 | 35 | ya, 0 | jawab [0, 3] | 4 | 3 |

**Bukti paham:** memprediksi trace untuk input yang belum pernah dilihat.

## 5.3 Kenapa bisa dipercaya?

**Tujuan:** membuktikan kebenaran dan biaya solusi.

**Adegan A · Dua indeks berbeda.** Jelaskan kenapa `j` pasti bukan `i`.
<details><summary>Jawaban</summary>Isi catatan semuanya dari rak sebelum i, karena rak i baru dicatat sesudah dicek.</details>

**Adegan B · Yang selalu benar.** Hentikan simulasi di mana saja, pilih pernyataan yang tetap benar.
<details><summary>Jawaban (invariant)</summary>Sebelum memeriksa rak i: setiap harga yang pernah dilewati ada sebagai kunci, dan nilainya adalah salah satu nomor rak sebelum i yang berharga itu. Tidak ada pasangan sah di antara rak-rak sebelum i.</details>

**Adegan C · Tidak ada yang terlewat.** Susun buktinya dari kartu kalimat.
<details><summary>Jawaban</summary>Ambil pasangan sah dengan rak kedua paling awal, b. Belum ada alasan berhenti sebelum b. Di rak b, complement-nya adalah harga yang sudah dilewati, jadi ada di catatan.</details>

**Adegan D · Harga kembar** (eksperimen tambahan). Prediksi `[3, 3]` target 6, lalu `[20, 20, 80]` target 100.
<details><summary>Jawaban</summary>`[0, 1]`. Lalu `[1, 2]`: catatan 20→0 ditimpa 20→1. Jawabannya sah, walau [0, 2] juga sah. Di soal asli input seperti ini tidak muncul karena jawabannya dijamin satu. Catatan tidak menyimpan semua kembaran.</details>

**Adegan E · Hitung operasinya.** Satuan: pengurangan, lookup, insert. Untuk 5 barang, paling sial?
<details><summary>Jawaban</summary>5 pengurangan, 5 lookup, 4 insert.</details>

**Adegan F · Turunkan waktunya.** "Satu perulangan, berarti O(n)?" Ganti biaya lookup dan lihat totalnya.

| Biaya satu lookup | Total | Kesimpulan |
|---|---|---|
| tetap (rata-rata, insert amortized) | n × tetap | **rata-rata O(n)** |
| sebanyak isi catatan (semua tabrakan) | 0 + 1 + … + (n−1) = n(n−1)/2 | **O(n²)** |

Jumlah putaran saja tidak cukup; biaya di dalam putaran ikut menentukan. Kasus terbaik: jawaban di rak 0 dan 1, Θ(1).

**Adegan G · Memori.** Tonton catatan tumbuh, prediksi ukurannya untuk n barang.
<details><summary>Jawaban</summary>Paling banyak n−1 entri (kurang kalau ada kembaran). Memori tambahan O(n). Brute force O(1).</details>

**Adegan H · Bandingkan** di n = 1.000, paling sial: brute force 499.500 pemeriksaan; hash map 1.000 pengurangan, 1.000 lookup, 999 insert. Satuannya berbeda, jadi ini membandingkan pertumbuhan, bukan detik. Untuk rak kecil, brute force bisa saja lebih cepat.

**Bukti paham:** menyusun bukti di adegan C dan menurunkan biaya di adegan F.
**Lanjut karena:** masih jalan kalau soalnya diubah?

---

## Catatan review

- 

[← 04-choose](04-choose.md) · [Daftar isi](README.md) · [06-solve-independently →](06-solve-independently.md)
