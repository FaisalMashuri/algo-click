# NULL & VOID — Algorithm Anatomy

Platform belajar interaktif berbahasa Indonesia. Two Sum mengajarkan enam kemampuan melalui satu cerita dalam 18 bab, dari memahami soalnya sampai memindahkan prinsipnya ke masalah baru. Modul lain di library masih berupa rencana kurikulum.

## Menjalankan aplikasi

Dari root repository, gunakan Node.js 22+ dan npm. Untuk instalasi baru gunakan lockfile yang tersedia.

```sh
npm ci
npm run dev
```

Buka alamat yang tercetak di terminal. Route utama adalah `/`, `/learn`, `/learn/search-lookup/two-sum`, `/learn/search-lookup/contains-duplicate`, `/learn/search-lookup/valid-anagram`, `/learn/search-lookup/ransom-note`, dan `/learn/search-lookup/intersection-of-two-arrays`. Untuk langsung mencoba simulasi hash table, buka route Two Sum dengan fragment `#choose/laci/lab`. Lab Anatomi Kompleksitas ada di `/labs/complexity`.

Endpoint kesehatan tersedia di `/api/health`.

## Validasi

```sh
npm run lint
npm run typecheck
npm test
go test ./...
npm run build
```

Go diperlukan untuk menguji solusi referensi. Gunakan toolchain yang mendukung direktif `ignore` dalam `go.mod` (repository telah diuji dengan Go 1.27.4). Bila dev server sedang menggunakan `.next`, jalankan `NEXT_DIST_DIR=.next-build npm run build` agar output build terpisah. Konfigurasi produksi memakai Next.js standalone dan tersedia [Dockerfile](Dockerfile).

## Melanjutkan pekerjaan

Baca [status dan pemeriksaan berikutnya](docs/IMPLEMENTATION_PLAN.md). Keputusan produk ada di [visi produk](docs/PRODUCT_VISION.md) dan [filosofi belajar](docs/LEARNING_PHILOSOPHY.md). Untuk perubahan kode atau konten, lihat [arsitektur](docs/ARCHITECTURE.md) dan [panduan authoring](docs/LESSON_AUTHORING.md).

## Roadmap dan tampilan

Halaman roadmap `/learn` (menu DSA) disusun dari `docs/draft-materi/Kurikulum-materi.md` (phase, module, materi) dan `Kurikulum-soal.md` (soal); kaitannya ada di `problemModules` pada `content/curriculum.ts`. Two Sum adalah satu alur bergambar di `/learn/search-lookup/two-sum`; latihan 18 bab yang disebut di bagian lain tidak lagi dipasang.
