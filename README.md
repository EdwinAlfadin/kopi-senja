# Kopi Senja — Landing Page Kafe & Kedai Kopi

Landing page responsif untuk **Kopi Senja**, sebuah kedai kopi yang menyajikan biji kopi pilihan dalam suasana hangat dan nyaman. Proyek ini dibangun menggunakan HTML semantik, CSS modern (CSS Grid, Flexbox, & CSS Variables), serta JavaScript murni (_Vanilla JS_) dengan perhatian pada aksesibilitas dan tampilan lintas perangkat.

## Fitur Utama

- **Navigasi Responsif & Aksesibel:** Navbar _sticky_ untuk tampilan desktop yang otomatis beradaptasi menjadi menu _hamburger_ pada layar mobile (`≤ 768px`).
- **Interaksi Menu Lengkap:** Mendukung pembukaan/penutupan menu via klik tombol, penutupan otomatis saat tautan diklik, saat pengguna mengeklik area di luar menu, maupun saat menekan tombol `Escape` pada keyboard.
- **Hero Section Asymmetric Grid:** Tata letak dua kolom asimetris (`1.15fr 0.85fr`) pada layar besar yang menumpuk secara responsif menjadi satu kolom dengan gambar di atas pada perangkat mobile.
- **Desain Konsisten dengan CSS Variables:** Pengelolaan palet warna dan tipografi terpusat di `:root` menggunakan fungsi `clamp()` untuk skala font dan jarak antarbagian yang fleksibel.
- **Bagian Informasi Lengkap:** Mencakup bagian _Hero_, _About Us_, _Our Menu_ (CSS Grid otomatis), _Why Choose Us_, _Testimonials_, dan _Contact_ (tautan WhatsApp & Instagram).

## Teknologi yang Digunakan

- **HTML5:** Struktur halaman semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) serta atribut ARIA untuk aksesibilitas.
- **CSS3:** CSS Grid, Flexbox, CSS Custom Properties (`:root`), `clamp()` untuk tipografi/spacing fluid, dan `:focus-visible`.
- **JavaScript (ES6+):** Manipulasi DOM dan _event listener_ untuk interaksi navigasi mobile tanpa dependensi _library_ eksternal.

## Struktur Proyek

```text
kopi-senja/
├── index.html          # Halaman utama website
├── README.md           # Dokumentasi proyek
├── css/
│   └── style.css       # Styling utama, CSS Variables, & aturan responsif
├── js/
│   └── script.js       # Logika toggle & aksesibilitas menu hamburger
└── images/
    ├── favicon.png     # Ikon tab browser
    └── hero-coffee.jpg # Foto utama pada Hero Section
    └── about-coffee.jpg # Foto utama pada About Us Section
    └── cappuccino.jfif # Foto menu pada Our Menu Section
    └── caramel-macchiato.jfif # Foto menu pada Our Menu Section
    └── espresso.jfif # Foto menu pada Our Menu Section
    └── latte.jfif # Foto menu pada Our Menu Section
```

## Cara Menjalankan Proyek

Karena proyek ini menggunakan HTML, CSS, dan JavaScript statis, kamu tidak memerlukan proses instalasi atau _build tools_ khusus:

1. **Unduh atau Clone Repositori**
   ```bash
   git clone <url-repositori-kamu>
   cd kopi-senja
   ```
2. **Buka di Browser**
   - **Cara Langsung:** Klik dua kali file `index.html` untuk membukanya langsung di browser pilihanmu (Chrome, Firefox, Edge, atau Safari).
   - **Menggunakan VS Code Live Server (Disarankan):** Buka folder proyek di Visual Studio Code, klik kanan pada `index.html`, lalu pilih **Open with Live Server** agar perubahan kode otomatis dimuat ulang.
