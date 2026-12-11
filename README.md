# otaktek_beres — landing page servis laptop & website

Landing page berbahasa Indonesia untuk jasa servis laptop dan pembuatan website. Backend menggunakan Rust, Axum, dan Tokio; HTML, CSS, serta JavaScript berada di folder `static/` dan disematkan saat build.

Fitur: tema terang/gelap tersimpan, indeks layanan yang memilih panel detail interaktif, navigasi mobile, FAQ satu-buka, reveal ringan saat scroll, dan formulir konsultasi dengan petunjuk serta progres langsung. Tampilan memakai arah editorial bertipografi serif/sans tanpa mockup produk dekoratif.

## Jalankan versi development (tanpa Rust)

Pastikan Node.js sudah terpasang. Dari folder proyek jalankan:

```sh
node dev-server.js
```

Buka http://127.0.0.1:3000. Hentikan server dengan `Ctrl+C`.

## Jalankan backend Rust

Jika ingin menjalankan server Axum, pasang Rust/Cargo dan jalankan:

```sh
cargo run
```

Secara default, backend juga tersedia di http://127.0.0.1:3000. Untuk mengganti alamat bind, atur `BIND_ADDR` (contoh: `0.0.0.0:3000`).

## Sebelum dipublikasikan

- Kontak WhatsApp saat ini diatur ke `0821 2804 3450` (tautan memakai format internasional `6282128043450`); ubah `CONTACT_WHATSAPP` di `static/teknoberes.js` bila perlu.
- Sesuaikan nama usaha, wilayah layanan, harga, waktu pengerjaan, serta kebijakan garansi sebelum tayang.

Formulir hanya menyusun pesan di browser; data tidak disimpan oleh halaman.

## Deploy ke GitHub Pages

Repo: `ardioctaviand-lgtm/otaktekberes.github.io`. Folder `static/` adalah root situs, dan workflow `.github/workflows/deploy.yml` menerbitkannya ke GitHub Pages saat push ke branch `main`.

Karena nama repo bukan `<username>.github.io`, situs tayang sebagai project site di `https://ardioctaviand-lgtm.github.io/otaktekberes.github.io/`. Halaman utama adalah `static/index.html` (konten Otaktek Beres); `static/teknoberes.html` adalah salinan yang sama dan dipakai tes logo.

1. Push project ini ke branch `main` (remote `origin` sudah ter-set).
2. Buka Settings > Pages > Source > GitHub Actions.
3. Tunggu workflow selesai, lalu buka URL di atas.

Catatan: GitHub Pages hanya menyajikan file statis; backend Rust/Axum tidak dijalankan di sana. Formulir saat ini hanya menyusun pesan WhatsApp di browser, sehingga landing page tetap berfungsi. Untuk mendapatkan URL root `otaktekberes.github.io`, repo harus berada di akun `otaktekberes` atau memakai custom domain.

Tes frontend (Node.js): `node --test tests/dev-server.test.cjs tests/form-utils.test.cjs tests/service-content.test.cjs tests/logo.test.cjs`.

## Endpoint

- `/` — landing page
- `/teknoberes.css` — stylesheet utama halaman Otaktek Beres
- `/teknoberes.js` — JavaScript utama halaman Otaktek Beres
- `/styles.css` — file CSS warisan Halaman Ferra
- `/app.js` — file JavaScript warisan Halaman Ferra
- `/form-utils.js` — penyusun pesan WhatsApp dan helper progres formulir
- `/service-content.js` — konten panel layanan interaktif
- `/otaktek-logo.svg` — logo SVG siap dipakai ulang
- `/otaktek-logo.png` — logo raster lengkap untuk header dan footer (mode terang)
- `/otaktek-logo-dark.png` — versi logo terang untuk mode gelap
- `/otaktek-icon.png` — ikon pasca untuk favicon dan apple-touch-icon
- `/health` — mengembalikan `ok`
- `/robots.txt` — aturan crawler dasar

## Stack

- Rust 2021
- Axum 0.7
- Tokio 1
- HTML, CSS, JavaScript tanpa framework frontend
