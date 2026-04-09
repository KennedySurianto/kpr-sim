# KPR Sim (Simulasi KPR Fixed & Floating)

Kalkulator KPR (Kredit Pemilikan Rumah) berbasis web yang membantu pengguna mensimulasikan cicilan bulanan secara detail. Aplikasi ini tidak hanya menghitung angka, tetapi juga memvisualisasikan porsi pokok dan bunga setiap bulannya, serta menunjukkan secara jelas lonjakan cicilan (payment shock) saat masa promo bunga fixed berakhir dan beralih ke bunga floating.

## Fitur Utama

* Perhitungan Akurat: Menggunakan sistem anuitas standar bank untuk menghitung cicilan KPR.
* Skenario Fixed & Floating: Mendukung input masa suku bunga tetap (fixed) dan asumsi suku bunga mengambang (floating).
* Visualisasi Grafik Interaktif: Menampilkan grafik batang bertumpuk (stacked bar chart) untuk melihat proporsi pembayaran bunga vs pokok utang setiap bulan.
* Ringkasan Komprehensif: Menampilkan total bunga keseluruhan dan total uang yang harus dibayarkan selama masa kredit.
* Tooltip Detail: Arahkan kursor (hover) pada grafik untuk melihat rincian pembayaran pada bulan tertentu.
* Responsif: Tampilan yang rapi dan dapat diakses dengan baik melalui perangkat desktop maupun mobile.

## Teknologi yang Digunakan

Proyek ini dibangun murni menggunakan teknologi front-end statis tanpa memerlukan instalasi backend atau build tools:

* HTML5 & Vanilla JavaScript (Logika perhitungan dan DOM Manipulation)
* Tailwind CSS (Styling UI via CDN)
* Chart.js (Render grafik interaktif via CDN)

## Cara Penggunaan

### Menjalankan Secara Lokal
Karena proyek ini adalah website statis murni, Anda tidak perlu melakukan proses instalasi (seperti npm install).
1. Clone repositori ini ke komputer Anda:
   git clone https://github.com/KennedySurianto/kpr-sim.git
2. Buka folder proyek.
3. Klik ganda pada file index.html untuk membukanya di browser pilihan Anda.

### Live Demo (GitHub Pages)
Anda dapat melihat aplikasi ini secara langsung melalui tautan berikut:
[Tulis Tautan GitHub Pages Anda Di Sini, misal: https://KennedySurianto.github.io/kpr-sim/]

## Struktur File

* index.html — Struktur antarmuka pengguna (UI) dan integrasi CDN.
* script.js — Berisi logika matematika untuk perhitungan anuitas KPR dan konfigurasi Chart.js.

## Catatan

Aplikasi ini ditujukan untuk tujuan simulasi dan estimasi. Angka cicilan aktual dari bank mungkin memiliki sedikit perbedaan karena faktor pembulatan matematis, hari kalender, atau biaya tambahan lainnya seperti asuransi, provisi, dan biaya notaris.