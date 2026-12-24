# Design system

Satu tema untuk semua halaman, mengikuti contoh visual dari pengguna: latar merah muda #ffb9ca, kartu putih dengan garis tinta #2a0d18 tebal 2px, merah #cf1b2b untuk penanda dan baris aktif, kuning #ffd166 (sedang dicek), hijau #62d394 (cocok/tersedia). Font Lexend, kode JetBrains Mono. Token ada di awal `app/globals.css`; pakai token itu, jangan menulis warna langsung. Header, kartu, dan lencana ada di `components/ui.tsx`.

Gerak harus menjelaskan sesuatu. Semua animasi mati saat preferensi reduced motion aktif; di panggung 3D ada tombol untuk menyalakannya. Label teks selalu menyertai warna.
