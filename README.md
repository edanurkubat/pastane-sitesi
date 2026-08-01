<div align="center">

# 🍰 Ev'a Pastane

**Modern, premium ve kurumsal bir pastane web sitesi**

Saf HTML, CSS ve JavaScript (ES6+) ile, herhangi bir framework kullanılmadan geliştirilmiş, tam kapsamlı bir e-ticaret deneyimi sunan pastane web sitesi.

[🇹🇷 Türkçe](#-türkçe) • [🇬🇧 English](#-english)

</div>

---

## 🇹🇷 Türkçe

### 📖 Proje Hakkında

Ev'a Pastane, gerçek bir pastane işletmesinin kullanabileceği standartlarda geliştirilmiş, kurumsal kimliği yansıtan bir web sitesidir. Proje yalnızca ürünlerin sergilendiği statik bir tanıtım sitesi değil; ürün filtreleme, arama, favoriler, sepet yönetimi ve karanlık/aydınlık mod gibi gerçek bir e-ticaret deneyiminin temel bileşenlerini içeren, tamamen fonksiyonel bir sistemdir.

Proje, herhangi bir framework veya build aracı kullanılmadan, modüler JavaScript (ES6 modülleri) ve organize edilmiş bir CSS mimarisiyle geliştirilmiştir. Bu tercih, temel web teknolojilerine hâkimiyeti pekiştirmek ve büyük ölçekli projelerde de geçerliliğini koruyan temiz kod prensiplerini uygulamak amacıyla yapılmıştır.


### ✨ Özellikler

- 🎨 Sıcak ve premium renk paleti, şık tipografi (Playfair Display + Poppins)
- 📱 Tam responsive tasarım (mobil, tablet, masaüstü)
- 🌗 Karanlık / Aydınlık mod (localStorage ile kalıcı)
- 🔍 Ürün arama (debounce ile performans optimizasyonlu)
- 🏷️ Kategoriye göre ürün filtreleme
- ❤️ Favorilere ekleme sistemi (localStorage tabanlı)
- 🛒 Sepet yönetimi (ekleme, çıkarma, miktar güncelleme)
- 🖱️ Sticky navbar ve responsive hamburger menü
- ✨ Intersection Observer API ile scroll animasyonları
- 🖼️ CSS `columns` tekniğiyle masonry galeri görünümü
- ❓ Native `<details>`/`<summary>` ile erişilebilir SSS accordion yapısı
- 📩 HTML5 doğrulamalı iletişim formu
- 🗺️ Google Haritalar entegrasyonu
- ⬆️ Back-to-top butonu
- ♿ Erişilebilirlik standartlarına uyum (semantic HTML, aria-label, focus-visible)
- 🔎 SEO uyumlu yapı (meta etiketleri, sitemap.xml, robots.txt)

### 🛠️ Kullanılan Teknolojiler

| Teknoloji             | Kullanım Amacı                                                            |
| --------------------- | ------------------------------------------------------------------------- |
| **HTML5**             | Semantic ve SEO uyumlu sayfa yapısı                                       |
| **CSS3**              | Custom Properties (CSS değişkenleri), Grid, Flexbox, `columns` (masonry)  |
| **JavaScript (ES6+)** | Modüler mimari (`type="module"`), Intersection Observer API, localStorage |

Bu proje bilinçli olarak herhangi bir framework (React, Vue vb.) veya build aracı (Vite, Webpack vb.) kullanmadan geliştirilmiştir. Amaç, tarayıcı tarafından doğrudan çalıştırılabilen, temel web teknolojilerine dayalı, ölçeklenebilir bir mimari kurmaktır.

### 📁 Proje Yapısı

```
pastane-sitesi/
├── index.html, urunler.html, urun-detay.html, ...
├── css/
│   ├── base/          # reset, değişkenler, tipografi
│   ├── components/     # navbar, buton, ürün kartı, accordion vb.
│   ├── layout/         # footer
│   ├── modules/         # scroll animasyon stilleri
│   ├── sections/         # hero, hakkımızda, kategoriler vb.
│   └── pages/           # sayfaya özel stiller
├── js/
│   ├── data/           # ürün, kategori, yorum, SSS verileri
│   ├── modules/          # navbar, sepet, favoriler, filtre vb. mantık
│   └── utils/           # localStorage yardımcı fonksiyonları
├── assets/
│   └── images/          # ürün, galeri, hero görselleri
├── sitemap.xml
└── robots.txt
```

### 🚀 Projeyi Çalıştırma

Herhangi bir kurulum veya bağımlılık gerekmez.

1. Depoyu klonlayın veya indirin.
2. `index.html` dosyasını bir tarayıcıda açın **veya** VS Code'da [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) eklentisiyle çalıştırın.

```bash
git clone https://github.com/edanurkubat/pastane-sitesi.git
cd pastane-sitesi
# VS Code'da Live Server ile açın
```

### 👩‍💻 Geliştirici

**Edanur Kubat**
Marmara Üniversitesi Teknik Bilimler Meslek Yüksekokulu – Bilgisayar Programcılığı

- GitHub: [@edanurkubat](https://github.com/edanurkubat)
- E-posta: edanurkubat0@gmail.com

---

---

## 🇬🇧 English

### 📖 About the Project

Ev'a Pastane is a corporate bakery website built to the standard a real bakery business could use in production. It is not a static showcase of products; it's a fully functional system that includes core e-commerce building blocks such as product filtering, search, favorites, cart management, and dark/light mode.

The project is built without any framework or build tool, using modular JavaScript (ES6 modules) and an organized CSS architecture. This choice was made deliberately, to reinforce core web development fundamentals and apply clean-code principles that remain relevant in large-scale, real-world projects.


### ✨ Features

- 🎨 Warm, premium color palette with elegant typography (Playfair Display + Poppins)
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🌗 Dark / Light mode (persisted via localStorage)
- 🔍 Product search (debounced for performance)
- 🏷️ Category-based product filtering
- ❤️ Favorites system (localStorage-based)
- 🛒 Cart management (add, remove, update quantity)
- 🖱️ Sticky navbar with a responsive hamburger menu
- ✨ Scroll animations powered by the Intersection Observer API
- 🖼️ Masonry gallery layout using pure CSS `columns`
- ❓ Accessible FAQ accordion built with native `<details>`/`<summary>`
- 📩 Contact form with HTML5 validation
- 🗺️ Google Maps integration
- ⬆️ Back-to-top button
- ♿ Accessibility-conscious markup (semantic HTML, aria-labels, focus-visible)
- 🔎 SEO-friendly structure (meta tags, sitemap.xml, robots.txt)

### 🛠️ Tech Stack

| Technology            | Purpose                                                                         |
| --------------------- | ------------------------------------------------------------------------------- |
| **HTML5**             | Semantic, SEO-friendly page structure                                           |
| **CSS3**              | Custom Properties, Grid, Flexbox, `columns` (masonry)                           |
| **JavaScript (ES6+)** | Modular architecture (`type="module"`), Intersection Observer API, localStorage |

This project intentionally avoids any framework (React, Vue, etc.) or build tool (Vite, Webpack, etc.). The goal is a scalable architecture built on core web fundamentals that a browser can run directly, with no build step.

### 📁 Project Structure

```
pastane-sitesi/
├── index.html, urunler.html, urun-detay.html, ...
├── css/
│   ├── base/          # reset, variables, typography
│   ├── components/     # navbar, buttons, product card, accordion, etc.
│   ├── layout/         # footer
│   ├── modules/         # scroll animation styles
│   ├── sections/         # hero, about, categories, etc.
│   └── pages/           # page-specific styles
├── js/
│   ├── data/           # product, category, testimonial, FAQ data
│   ├── modules/          # navbar, cart, favorites, filter logic, etc.
│   └── utils/           # localStorage helper functions
├── assets/
│   └── images/          # product, gallery, hero images
├── sitemap.xml
└── robots.txt
```

### 🚀 Running the Project

No installation or dependencies required.

1. Clone or download the repository.
2. Open `index.html` in a browser **or** run it with the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.

```bash
git clone https://github.com/edanurkubat/pastane-sitesi.git
cd pastane-sitesi
# Open with Live Server in VS Code
```
---
### 🖼️ Ekran Resimleri/Screenshots

| Home – Hero Section                   | Categories & About                                |
| ------------------------------------- | ------------------------------------------------- |
| ![Hero](screenshots/hero-section.png) | ![Categories](screenshots/categories-section.png) |

| Products Page                              | Product Detail Page                                    |
| ------------------------------------------ | ------------------------------------------------------ |
| ![Products](screenshots/products-page.png) | ![Product Detail](screenshots/product-detail-page.png) |

| Cart Page                          | Gallery (Masonry Grid)                   |
| ---------------------------------- | ---------------------------------------- |
| ![Cart](screenshots/cart-page.png) | ![Gallery](screenshots/gallery-page.png) |

| FAQ                              | Contact Page                             |
| -------------------------------- | ---------------------------------------- |
| ![FAQ](screenshots/faq-page.png) | ![Contact](screenshots/contact-page.png) |

| Dark Mode                               | Mobile View                            |
| --------------------------------------- | -------------------------------------- |
| ![Dark Mode](screenshots/dark-mode.png) | ![Mobile](screenshots/mobile-view.png) |
---
### 👩‍💻 Developer

**Edanur Kubat**
Marmara University Technical Sciences Vocational School – Computer Programming

- GitHub: [@edanurkubat](https://github.com/edanurkubat)
- Email: edanurkubat0@gmail.com


