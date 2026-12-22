# CafeFlow

**CafeFlow** adalah aplikasi web untuk membantu operasional kafe, pengelolaan bahan baku, transaksi penjualan, pesanan dapur/barista, pemasok, dan laporan.

## Teknologi
- PHP 8.2+
- Laravel 12
- SQLite (default) atau MySQL
- Blade, HTML, CSS

## Fitur awal
- Dashboard ringkasan operasional
- Data bahan baku dan stok
- Daftar menu
- Pencatatan pesanan
- Status pesanan dapur/barista
- Data pemasok dan pembelian bahan
- Laporan penjualan sederhana

## Cara menjalankan
1. Pastikan PHP 8.2+, Composer, dan ekstensi PHP yang dibutuhkan sudah terpasang.
2. Jalankan:
   ```bash
   composer install
   ```
3. Salin `.env.example` menjadi `.env`.
4. Buat application key:
   ```bash
   php artisan key:generate
   ```
5. Jalankan migrasi:
   ```bash
   php artisan migrate --seed
   ```
6. Jalankan server:
   ```bash
   php artisan serve
   ```
7. Buka `http://127.0.0.1:8000`.

## Struktur direktori
- `app/` kode aplikasi, model, controller
- `bootstrap/` bootstrap aplikasi
- `config/` konfigurasi
- `database/` migration dan seeder
- `public/` titik masuk aplikasi
- `resources/` Blade, CSS, dan JavaScript
- `routes/` definisi route
- `storage/` file log dan cache
- `tests/` pengujian

> Ini adalah kerangka proyek CafeFlow berbasis Laravel. Jalankan `composer install` untuk mengunduh framework dan dependensinya.
