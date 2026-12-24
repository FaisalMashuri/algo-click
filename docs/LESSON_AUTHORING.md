# Menulis pelajaran

Daftarkan pelajaran di jalur kurikulum. Model di `engine/learning.ts` mendefinisikan enam pilar bersama. Setiap tahap memilih satu pilar dan memiliki daftar bab sendiri. Susunan bab Two Sum tidak wajib digunakan oleh pelajaran lain.

Mulai dengan kemampuan yang dapat diamati. Tiap bab punya **satu** tujuan, beberapa scene, dan ditutup scene `ask` sebagai bukti paham. `bridge` adalah pertanyaan yang dijawab bab berikutnya.

| Metode scene | Isi | Dipakai untuk |
| --- | --- | --- |
| `read` | `intro` | Menjelaskan soal atau konteks sebelum bertanya |
| `ask` | `steps`, opsional `hints` dan `reveal` | Menebak, menghitung, menyusun, menjelaskan |
| `tool` | nama `tool` | Eksperimen interaktif |

Jenis langkah: `choice` (tepat satu pilihan benar, tiap pilihan punya feedback), `number` (jawaban teks atau angka), `order` (kartu ditulis dalam urutan yang benar, tampil teracak), dan `write` (peserta menulis lalu memeriksa sendiri dengan daftar; tidak dinilai otomatis). Jangan menaruh jawaban di judul, `say`, atau `intro`; pakai `reveal`.

Konten Two Sum ada di [content/two-sum](../content/two-sum), satu file per tahap, dengan satu contoh yang sama (rak `[35, 20, 90, 65, 50]`, target 100). Draf yang disetujui ada di [docs/draft-materi/v2](draft-materi/v2/README.md).

Eksperimen baru: tambahkan nama di union `Tool` ([engine/learning.ts](../engine/learning.ts)), buat komponennya di `components/tools/`, daftarkan di [Lesson](../components/Lesson.tsx), dan taruh logikanya di `engine/` supaya bisa dites.

ID bab unik dalam satu lesson (key penyelesaian dan catatan), ID scene unik dalam bab. Kalau mengubah ID bab, tambahkan alias di `aliases` dan sesuaikan [tes](../tests/learning.test.ts). Angka yang dikutip di materi sebaiknya punya tes yang menghitungnya.

## Alur bergambar

Urutannya: bedah soal (kalimat soal, diberikan, dicari, aturan, contoh), baru analogi, lalu brute force → hitung → kenapa boros → solusi → jalankan → hitung → kenapa lebih baik. Ubah teks dan bingkai di [engine/story.ts](../engine/story.ts); [tesnya](../tests/story.test.ts) menjaga angka di gambar tetap sama dengan jalannya kode. Satu rak (`[90, 20, 35, 50, 65]`) dipakai dari awal sampai akhir; urutannya beda dari latihan supaya cara coba-semua terlihat cukup panjang.

Bagian bedah soal menampilkan teks asli LeetCode (bahasa Inggris) di satu kartu; penjelasan bingkai bertanda `mark` terbuka di bawah kalimatnya. Di luar bagian eksekusi (dan mode angka sendiri), langkah dalam satu bagian menumpuk di panel yang sama. Putar otomatis berjalan 1–2 detik per langkah dan tidak bisa diatur peserta.

Gambarnya panggung 3D. [engine/scenes.ts](../engine/scenes.ts) menerjemahkan tiap bingkai menjadi daftar balok, label, dan jalur penunjuk; [components/stage3d.ts](../components/stage3d.ts) hanya menggerakkannya. Benda dengan `id` yang sama berpindah mulus antar langkah. Langkah dengan `check` bisa ditebak di mode “Pakai angkamu”; adegan tersembunyinya tidak boleh membocorkan hasil.

## Menambah lab kompleksitas

Tambahkan entri `defineComplexityAnalysis` di [labs.ts](../content/labs.ts): pseudocode, kategori `measure`, ukuran input, skenario dengan rumus `exact`, langkah penurunan (TeX dan alasan), kelas waktu dan memori, asumsi, jebakan, dan latihan. `npm test` menjalankan pseudocode itu dan membandingkannya dengan `exact` untuk setiap ukuran. Tes ini memeriksa contoh, bukan membuktikan kompleksitas. Sintaks yang didukung tercantum di Playground.

## Pelajaran bergambar baru

Pakai rangka [StagePlayer](../components/StagePlayer.tsx) (header, tab, panggung, langkah, putar otomatis, kartu soal). Pelajaran hanya menyediakan bingkai, adegan, dan isi panel; contoh terkecil: [RobotLesson](../components/RobotLesson.tsx) dengan [robot-story](../engine/robot-story.ts) dan [robot-scene](../engine/robot-scene.ts). Daftarkan route-nya di `lessonLinks` pada [content/curriculum.ts](../content/curriculum.ts). Draf materi disimpan di `docs/draft-materi/`.
