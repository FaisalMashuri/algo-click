# Status dan kelanjutan

Two Sum tersusun sebagai satu cerita: enam tahap, 18 bab. Draf materinya di [docs/draft-materi/v2](draft-materi/v2/README.md).

## Sudah diperiksa (2026-12-24)

Lint, typecheck, tes Vitest, dan build produksi lolos; tes Go lolos pada pemeriksaan sebelumnya dan kode Go tidak diubah. Di Chrome headless, semua scene dijalankan: setiap bab bisa diselesaikan, jawaban salah ditolak tanpa membuka penjelasan, tautan lama terbuka, tidak ada error console, dan tidak ada scroll menyamping pada lebar 390px.

Belum diperiksa: sentuhan di ponsel asli, pembaca layar, dan yang terpenting, apakah orang awam benar-benar paham. Itu perlu dicoba orang.

## Batasan yang diketahui

- Penjelasan tertulis dinilai sendiri oleh peserta.
- Waktu yang diukur di bab `satuan-kerja` adalah JavaScript di browser, bukan Go.
- Laci hash dan alamat memori adalah model konsep, bukan susunan runtime Go.
- Jawaban yang sudah diisi tidak disimpan; membuka ulang scene mengulang pertanyaannya.

## Jika menambah pelajaran

Gunakan tujuan produk untuk memilih kasus berikutnya. Tambahkan definisi ke registry, hubungkan route, dan perbarui tautan pada beranda atau library yang menawarkannya. Saat ini katalog di kedua halaman memiliki data presentasinya sendiri. Mendaftarkan lesson saja belum membuat tautannya tampil.

## Lab Kompleksitas: status per 2026-12-24

Selesai: parser, interpreter, analisis statis terbatas, 22 lab, 10 miskonsepsi, perbandingan Two Sum, Playground. Layar "Bedah" di dalam pelajaran sudah dilebur ke bab `turunkan-rumus` dan `bukti`. `/labs/complexity` adalah tempat latihan bebas.

Belum:
- API `defineCostModel`, `defineOperation`, `defineDerivation`, `defineMemoryModel`, `defineComplexityExperiment`.
- Transformasi rumus yang dianimasikan per suku, dan petunjuk bertahap di Playground.
- Pembuat counterexample otomatis, analisis memori statis, relasi rekurensi otomatis.
- Prediksi langkah penurunan dengan jawaban yang dinilai, dan penilaian seluruh 10 kemampuan assessment (yang dinilai baru jumlah operasi dan kelas waktu).
