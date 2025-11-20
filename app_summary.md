App Summary: Kalkulator Zakat Pintar (Single File)

Dokumen ini adalah spesifikasi teknis untuk membangun aplikasi web "Kalkulator Zakat Pintar" yang terpusat dalam satu file komponen utama (App.jsx).

1. Project Identity

Nama Aplikasi: Kalkulator Zakat Pintar

Tujuan: Menghitung kewajiban zakat Maal (Penghasilan, Tabungan, Dagang, Emas) dengan ambang batas (Nisab) yang dinamis mengikuti harga emas.

Target Output: Sebuah file App.jsx yang self-contained (berisi Logic, UI, dan Styling classes).

2. Tech Stack

Core: React (Vite Ecosystem)

Language: JavaScript

Styling: Tailwind CSS (Utility classes)

Font: Poppins (Google Fonts)

Data: Fetch API (untuk harga emas live)

Arsitektur: Single File Component (Semua sub-komponen didefinisikan di dalam App.jsx atau inline).

3. Design System

Typography

Font Family: Poppins, sans-serif.

Note: Pastikan link Google Fonts disertakan di index.html atau di-inject via CSS.

Color Palette

Gunakan Arbitrary Values Tailwind atau konfigurasi theme berikut:

Variabel

Hex Code

Peran UI

Primary

#39BA87

Button Background, Progress Bar, Borders aktif, Toggle aktif.

Dark

#095046

Main Heading, Navbar Background, Text Color utama.

Gold

#FEB738

Highlight Angka Hasil, Icon Emas, Badge Status.

Neutral

#F3F4F6

Page Background.

White

#FFFFFF

Card Background.

4. Spesifikasi Fitur (Functional Requirements)

A. Data Input (State Management)

Aplikasi harus mengelola state untuk input berikut:

Penghasilan: (Number) Pendapatan per bulan/tahun.

Tabungan: (Number) Saldo uang mengendap.

Perdagangan: (Number) Aset lancar perniagaan.

Emas: (Number) Berat emas dalam gram.

Periode: (String/Boolean) Toggle antara "Bulanan" atau "Tahunan".

B. Integrasi API Harga Emas

Gunakan useEffect untuk mengambil harga emas saat komponen dimuat.

API Endpoint (Saran): Gunakan API publik gratis (misal: MetalpriceAPI atau sejenisnya).

Mekanisme Fallback (Wajib): Jika API error/limit habis, aplikasi harus otomatis menggunakan harga default (Hardcoded: Rp 1.300.000/gram) agar kalkulator tidak rusak.

Manual Edit: Sediakan opsi bagi user untuk mengoreksi harga emas secara manual.

C. Logika Perhitungan Zakat

Hitung Nisab:

Nisab = 85 gram \* Harga Emas Saat Ini.

Normalisasi Periode:

Jika mode "Bulanan": Total Penghasilan dikalikan 12 untuk dibandingkan dengan Nisab tahunan (Pendekatan yang umum dipakai).

Total Harta:

Total = (Penghasilan disetahunkan) + Tabungan + Perdagangan + (Gram Emas \* Harga Emas).

Kewajiban Bayar:

Jika Total Harta >= Nisab -> Status: Wajib Zakat.

Nilai Zakat = Total Harta \* 2.5%.

Display: Jika mode Bulanan, tampilkan nilai zakat dibagi 12 (Zakat per bulan).

5. Struktur Kode (Single File App.jsx)

Kode harus disusun dengan urutan berikut di dalam satu file:

Imports: React hooks (useState, useEffect), Icon library (jika ada).

Helper Functions (Di luar komponen utama):

formatRupiah(number): Mengubah angka ke format IDR (Rp 100.000).

parseRupiah(string): Mengubah string format uang kembali ke number.

Main Component (function App()):

State Definitions: (formData, goldPrice, loading, result).

Effect: Fetch Gold Price API.

Handlers: handleChange, handleCalculate, togglePeriod.

JSX (Render):

Header Section: Logo text (text-[#095046]) dan Card Harga Emas (bg-[#FEB738]/10).

Form Container: Card putih dengan shadow.

Tab Toggle: Bulanan vs Tahunan (Active color: #39BA87).

Inputs: Grid layout untuk 4 input fields.

Result Section: Area hasil perhitungan.

Jika Wajib: Tampilkan angka besar berwarna #FEB738 atau background #095046.

Jika Tidak: Tampilkan pesan motivasi/informasi.

6. Instruksi Khusus UI

Pastikan semua elemen teks menggunakan font Poppins.

Input field harus terasa modern: border tipis, rounded corners, dan focus ring berwarna Primary (#39BA87).

Tombol "Hitung" harus lebar (full width) di mobile.

Tampilkan indikator "Loading..." saat mengambil harga emas.
