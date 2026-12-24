# Architecture

Next.js serves the interface; all lesson execution happens locally in the browser. Typed lesson content in `content/` drives scene navigation. `engine/` produces deterministic snapshots for both approaches and playback renders those snapshots without running Go. Visual components consume state rather than performing algorithm operations. Browser storage remembers progress. Input bounds keep traces manageable. The Go reference solution is a teaching artifact, not browser-executed code.

## Kurikulum dan progres

Registry menghubungkan kurikulum → jalur → pelajaran → tahap → bab → scene. Pilar menyatakan kemampuan, sedangkan metode dan kedalaman dipilih per scene. Player menerima definisi pelajaran melalui route. Itinerary mengubah hierarki menjadi urutan navigasi tanpa mengubah struktur konten. Model eksekusi tetap berdiri sendiri.

Fragment seperti `#choose/laci/bukti` menunjuk scene. `#choose` dan `#choose/laci` membuka scene pertama di tahap atau bab tersebut. Riwayat browser dapat menelusuri kembali perpindahan. Progres versi 3 (`nv-learning-v3/<lessonId>`) menyimpan cursor, ID bab yang sudah lulus, dan catatan.

### Migrasi dari susunan 28 bab

- Penanda selesai dan catatan lama **tidak dipindahkan**, karena isi dan ukuran penguasaannya berbeda. Data `nv-learning-v2/two-sum` tidak diubah atau dihapus.
- Posisi terakhir dan tautan lama diarahkan lewat tabel `aliases` di [engine/learning.ts](../engine/learning.ts), misalnya `#choose/map/check` membuka bab `laci`.
- Indeks numerik dari `nv-progress` diterjemahkan lewat tabel yang sama.

## Halaman yang aktif

- `/learn` dan `/learn/[module]` disusun dari [Kurikulum-materi.md](draft-materi/Kurikulum-materi.md) (phase, module, materi) dan [Kurikulum-soal.md](draft-materi/Kurikulum-soal.md) (soal). Kaitan keduanya ada di `problemModules`, pelajaran yang tersedia di `lessonLinks`, keduanya di [content/curriculum.ts](../content/curriculum.ts). Ada tes yang gagal kalau sebuah kelompok soal tidak masuk ke module mana pun.
- `/learn/search-lookup/two-sum` hanya menampilkan alur bergambar ([Walkthrough](../components/Walkthrough.tsx)); posisinya ada di `#alur/<nomor>` dan tidak menyimpan progres. Fragment lama seperti `#think` jatuh ke langkah pertama.
- Semua halaman memakai header dan kartu dari [components/ui.tsx](../components/ui.tsx), dengan token warna di awal [globals.css](../app/globals.css).

**Tidak lagi dipakai:** player latihan 18 bab ([Lesson](../components/Lesson.tsx), `components/tools`, `content/two-sum`) dilepas atas permintaan pengguna. Filenya masih ada; bagian di bawah yang membahas player itu berlaku hanya kalau dipasang lagi.

## Jejak satu kunjungan

1. [Route Two Sum](../app/learn/search-lookup/two-sum/page.tsx) memilih jalur dan pelajaran dari [registry konten](../content/lesson.ts).
2. [Player](../components/Lesson.tsx) membentuk itinerary, membaca fragment URL dan memulihkan progres di klien.
3. Tiap scene punya salah satu dari tiga metode. `read` hanya menampilkan `intro`. `ask` dirender [Ask](../components/Ask.tsx): langkah berikutnya dan `reveal` baru muncul setelah langkah sebelumnya dijawab. `tool` merender eksperimen dari [components/tools](../components/tools). Scene terakhir tiap bab selalu `ask`, dan menyelesaikannya menandai bab selesai.
4. Logika eksperimen (laci hash, contoh penyangkal, batas input) ada di [engine/experiments.ts](../engine/experiments.ts), dan simulasi Two Sum di [engine/trace.ts](../engine/trace.ts). Input peserta dibatasi 2 sampai 12 bilangan antara -999 dan 999. [Go referensi](../algorithms/two-sum/solution.go) diuji terpisah.

## Lab Anatomi Kompleksitas (`/labs/complexity`)

Terpisah dari engine narasi Two Sum.

- `engine/complexity/lang.ts`: parser pseudocode terbatas (tanpa `eval`) menjadi AST bertipe.
- `engine/complexity/run.ts`: interpreter yang merekam langkah, operasi per kategori, memori konseptual, dan pohon panggilan. Dibatasi 20.000 langkah dan rekursi 200.
- `engine/complexity/analyze.ts`: batas atas dari aturan (urutan, loop for, while kali/bagi, percabangan). Pola lain dikembalikan sebagai "manual".
- `content/labs.ts`: 22 lab dan 10 miskonsepsi sebagai data. Pseudocode yang tampil adalah yang dijalankan.
- `components/lab/`: tampilan. KaTeX untuk rumus, Motion untuk transisi.

Progres latihan disimpan di `localStorage` key `nv-complexity-v1`.

## NV-0001 Robot on a Grid

`/learn/computational-thinking/robot-on-a-grid`: logika robot di [engine/robot.ts](../engine/robot.ts) (`run`, `shortest` dengan BFS). Posisi di tiap bingkai dihitung dari program, tidak ditulis tangan. Latihan tidak menyimpan progres dan tidak ada di URL.

## #217 Contains Duplicate

`/learn/search-lookup/contains-duplicate`: jejak langkah dan kode yang tampil ada di [engine/duplicate.ts](../engine/duplicate.ts), bingkainya di [engine/duplicate-story.ts](../engine/duplicate-story.ts), adegannya di [engine/duplicate-scene.ts](../engine/duplicate-scene.ts). Tangga, laci, dan grafik pertumbuhan dipakai bersama Two Sum dari `engine/scenes.ts`. Tes menjaga kode di layar sama dengan [Go referensi](../algorithms/contains-duplicate/solution.go).

## #242 Valid Anagram

`/learn/search-lookup/valid-anagram`, susunannya sama dengan Contains Duplicate: [engine/anagram.ts](../engine/anagram.ts) (jejak dan kode), [engine/anagram-story.ts](../engine/anagram-story.ts) (bingkai), [engine/anagram-scene.ts](../engine/anagram-scene.ts) (adegan). Tinggi tumpukan di panggung adalah isi `count`. Kode di layar dites sama dengan [Go referensi](../algorithms/valid-anagram/solution.go).

## #383 Ransom Note

`/learn/search-lookup/ransom-note`: [engine/ransom.ts](../engine/ransom.ts), [engine/ransom-story.ts](../engine/ransom-story.ts), [engine/ransom-scene.ts](../engine/ransom-scene.ts). Baris kata dan tumpukan stoknya dipakai bersama Valid Anagram. Kode solusi yang tampil adalah tulisan pengguna; [Go referensi](../algorithms/ransom-note/solution.go) memuat isi yang sama.

## #349 Intersection of Two Arrays

`/learn/search-lookup/intersection-of-two-arrays`: [engine/intersection.ts](../engine/intersection.ts), [engine/intersection-story.ts](../engine/intersection-story.ts), [engine/intersection-scene.ts](../engine/intersection-scene.ts). Kode solusi yang tampil adalah tulisan pengguna; [Go referensi](../algorithms/intersection-of-two-arrays/solution.go) memuat isi yang sama.
