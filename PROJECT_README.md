# Platform E-Learning UAS 🎓

Platform pembelajaran berbasis Markdown yang dibangun dengan **Next.js 15**, **Tailwind CSS**, dan **JavaScript**.

## ✨ Fitur Utama

- 📝 **Markdown-Driven**: Semua materi ditulis dalam file `.md` atau `.mdx`
- 🎨 **UI Modern**: Desain bersih dengan Tailwind CSS dan typography plugin
- 🔍 **Search Filter**: Cari materi berdasarkan judul atau kategori
- 📱 **Responsive**: Tampilan optimal di desktop dan mobile
- 💻 **Syntax Highlighting**: Kode dengan highlight seperti VS Code
- 🗂️ **Sidebar Navigation**: Navigasi mudah antar materi
- ⚡ **Static Generation**: Performa super cepat dengan SSG

## 🚀 Quick Start

### 1. Instalasi

```bash
# Clone atau masuk ke folder project
cd uas-learning-platform

# Install dependencies (sudah dilakukan)
npm install
```

### 2. Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 3. Build untuk Production

```bash
npm run build
npm start
```

## 📁 Struktur Folder

```
uas-learning-platform/
├── app/
│   ├── page.js                 # Landing page (daftar materi)
│   ├── layout.js               # Root layout
│   ├── globals.css             # Global styles
│   └── learning/
│       └── [slug]/
│           └── page.js         # Halaman baca materi
├── components/
│   ├── MaterialCard.js         # Card untuk grid materi
│   ├── Sidebar.js              # Sidebar navigasi
│   └── MarkdownRenderer.js     # Render Markdown to HTML
├── content/
│   ├── struktur-data-dasar.md
│   ├── jaringan-komputer.md
│   ├── database-sql.md
│   ├── algoritma-sorting-searching.md
│   └── pemrograman-oop.md
├── lib/
│   └── markdown.js             # Helper functions
└── package.json
```

## 📝 Menambah Materi Baru

### 1. Buat File Markdown

Buat file baru di folder `/content/` dengan format `.md`:

```markdown
---
title: "Judul Materi"
category: "Kategori"
description: "Deskripsi singkat"
order: 6
duration: "20 menit"
date: "2025-01-20"
---

# Judul Materi

Isi materi dimulai di sini...
```

### 2. Frontmatter Fields

| Field | Required | Deskripsi |
|-------|----------|-----------|
| `title` | ✅ | Judul materi |
| `category` | ✅ | Kategori (Struktur Data, Jaringan, dll) |
| `description` | ❌ | Deskripsi singkat |
| `order` | ✅ | Urutan materi (1, 2, 3, ...) |
| `duration` | ❌ | Estimasi waktu baca |
| `date` | ❌ | Tanggal publikasi |

### 3. Kategori yang Tersedia

- Struktur Data
- Jaringan
- Database
- Pemrograman
- Algoritma
- Umum

## 🎨 Kustomisasi

### Mengubah Warna Kategori

Edit `components/MaterialCard.js`:

```javascript
const categoryColors = {
  'Struktur Data': 'bg-blue-100 text-blue-700',
  'Jaringan': 'bg-green-100 text-green-700',
  // Tambahkan warna baru
};
```

## 📦 Dependencies

- **Next.js** 15 (App Router)
- **Tailwind CSS** untuk styling
- **gray-matter** untuk parsing frontmatter
- **react-markdown** untuk render markdown
- **react-syntax-highlighter** untuk code highlighting
- **lucide-react** untuk icons
- **@tailwindcss/typography** untuk prose

## 🚀 Deployment

```bash
# Deploy ke Vercel (recommended)
npm i -g vercel
vercel
```

## 📄 License

MIT License - Bebas digunakan untuk pembelajaran

---

**Happy Learning! 🎓**
