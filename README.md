# Nusa Architect (Next.js + Tailwind CSS)

## Menjalankan di komputer
1. Pasang Node.js versi LTS dari nodejs.org
2. Buka terminal di folder ini, lalu jalankan `npm install`
3. Jalankan `npm run dev`, lalu buka http://localhost:3000

## Mengubah isi
- `lib/data.js`: semua teks (ID/EN), daftar proyek, nomor WhatsApp, dan pilihan tema. Mulai dari sini.
- `app/page.js`: susunan halaman (hero, tentang, layanan, kontak).
- `components/`: Header, Stats, Portfolio, Floating (tombol Aa, tema, WhatsApp).
- `app/globals.css`: warna tiap tema dan animasi.

## Publikasi
Unggah folder ke GitHub, lalu impor di vercel.com (gratis). Ganti foto contoh dengan foto milik klien.

## Halaman
- `app/page.js`: Beranda. `app/kontak/page.js`: halaman Kontak (form membuka WhatsApp, tanpa server).
- Header, Footer, tombol mengambang, dan pilihan bahasa dipakai bersama lewat `app/layout.js`.
- Ganti nomor WhatsApp dan email di `lib/data.js` (`WA`, `INFO`), alamat peta di `INFO.q`, dan link media sosial di daftar `SOC` pada `app/kontak/page.js`.
- Menambah halaman baru: buat `app/nama/page.js`, lalu tambahkan ke daftar `LINKS` di `components/Header.js`.

## Versi 2: struktur halaman
- Tiap halaman berdiri sendiri: `app/page.js` (Beranda), `app/tentang`, `app/portfolio`, `app/layanan`, `app/kontak`. Isi `page.js` adalah susunan bagian (section) dari atas ke bawah. Tambah, hapus, atau tukar urutannya sesuka Anda.
- Untuk menambah bagian baru, bungkus isinya dengan `<Section title="..." sub="...">...</Section>` (lihat `components/Section.js`).
- Angka pencapaian di Beranda: `STATS` di `lib/data.js`.
- Foto: salin ke `public/images`. Nama file proyek ada di `PROJECTS` (`lib/data.js`), foto prinsipal di `components/Principal.js`, foto halaman Tentang di `app/tentang/page.js`.
- Link media sosial footer: `components/Social.js`. Link media sosial halaman Kontak: `app/kontak/page.js`.
