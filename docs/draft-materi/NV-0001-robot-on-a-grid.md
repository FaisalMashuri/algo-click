# NV-0001 · Robot on a Grid

Disetujui dan sudah dipasang di `/learn/computational-thinking/robot-on-a-grid`.

## Isi pelajaran

**Soal asli (buatan sendiri, bahasa Inggris, lalu dijelaskan per kalimat):**
> A robot stands on a grid, facing east. It understands only three instructions: MOVE, TURN_LEFT and TURN_RIGHT. Some cells are blocked by walls. Write a sequence of instructions that brings the robot to the flag. The robot stops if it is told to move into a wall or off the grid.

**Papan utama:** 5 × 4 petak, robot di pojok kiri bawah menghadap timur, bendera di pojok kanan bawah, dua petak dinding di tengah yang harus diputari.

| Bagian | Yang terjadi | Yang dipahami |
|---|---|---|
| 1. Bedah soal | Soal asli, lalu: apa yang ada, apa yang diminta, apa batasannya | Membaca masalah sebelum menyelesaikannya |
| 2. "Pergi ke bendera!" | Robot diam: perintah itu tidak dia kenal. Lalu "maju terus": menabrak dinding | Komputer tidak menebak maksud |
| 3. Pecah jadi langkah | 12 instruksi dijalankan satu per satu, baris aktif menyala, robot bergerak | Instruksi harus eksplisit dan berurutan |
| 4. Ukur | Ada rute 11 instruksi. Bandingkan 12 lawan 11 (8 maju + 3 belok) | Dua program bisa sama-sama benar, biayanya beda |
| 5. Giliranmu | Susun instruksi sendiri di 3 level (lurus → satu belokan → ada dinding), jalankan, lihat di baris mana gagal | Debugging: cari instruksi pertama yang salah |
| 6. Cek | "Robot menghadap utara, diberi TURN_RIGHT. Sekarang menghadap mana, dan apakah dia pindah petak?" | Bukti paham: instruksi punya arti yang pasti |

Tombol instruksi di level latihan memakai label Indonesia (Maju, Belok kiri, Belok kanan) dengan nama aslinya di bawahnya. Pesan gagal dibedakan: menabrak dinding, keluar papan, atau instruksi habis sebelum sampai.

