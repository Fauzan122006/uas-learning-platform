# 🚀 Panduan Instalasi dan Penggunaan Platform E-Learning

## 📋 Prerequisites

Pastikan sudah terinstall:
- **Node.js** versi 18 atau lebih baru ([Download](https://nodejs.org/))
- **npm** (otomatis terinstall bersama Node.js)
- Text editor (VS Code, Sublime, dll)

## 🎯 Langkah Instalasi

### 1️⃣ Verifikasi Node.js dan npm

```bash
node --version
# Harus menampilkan v18.x.x atau lebih

npm --version
# Harus menampilkan versi npm
```

### 2️⃣ Masuk ke Folder Project

```bash
cd uas-learning-platform
```

### 3️⃣ Install Dependencies

Dependencies sudah terinstall, tetapi jika perlu install ulang:

```bash
npm install
```

Libraries yang terinstall:
- ✅ `next` - Framework Next.js
- ✅ `react` & `react-dom` - React library
- ✅ `gray-matter` - Parse Markdown frontmatter
- ✅ `react-markdown` - Render Markdown ke HTML
- ✅ `react-syntax-highlighter` - Syntax highlighting
- ✅ `lucide-react` - Icon library
- ✅ `@tailwindcss/typography` - Typography plugin
- ✅ `remark-gfm` - GitHub Flavored Markdown
- ✅ `rehype-raw` - Support HTML dalam Markdown

### 4️⃣ Jalankan Development Server

```bash
npm run dev
```

Tunggu hingga muncul:
```
✓ Ready in X.Xs
- Local: http://localhost:3000
```

### 5️⃣ Buka di Browser

Buka browser dan akses: **http://localhost:3000**

## 🎨 Struktur Project

```
uas-learning-platform/
│
├── 📁 app/                      # Next.js App Router
│   ├── page.js                  # ✨ Landing Page (Daftar Materi)
│   ├── layout.js                # Layout global
│   ├── globals.css              # Global styles
│   └── learning/
│       └── [slug]/
│           └── page.js          # 📖 Halaman Baca Materi
│
├── 📁 components/               # React Components
│   ├── MaterialCard.js          # 🎴 Card untuk setiap materi
│   ├── Sidebar.js               # 📋 Sidebar navigasi
│   └── MarkdownRenderer.js      # 🔄 Render Markdown
│
├── 📁 content/                  # ⭐ Folder Materi (Markdown)
│   ├── struktur-data-dasar.md
│   ├── jaringan-komputer.md
│   ├── database-sql.md
│   ├── algoritma-sorting-searching.md
│   └── pemrograman-oop.md
│
├── 📁 lib/                      # Helper Functions
│   └── markdown.js              # Read & parse Markdown
│
└── package.json                 # Dependencies
```

## ✍️ Cara Menambah Materi Baru

### Step 1: Buat File Markdown

Di folder `content/`, buat file baru, misal: `sistem-operasi.md`

### Step 2: Tulis Frontmatter

Di awal file, tulis metadata:

```markdown
---
title: "Sistem Operasi"
category: "Pemrograman"
description: "Memahami konsep dasar sistem operasi"
order: 6
duration: "20 menit"
date: "2025-01-20"
---
```

### Step 3: Tulis Konten

Setelah frontmatter, tulis materi dengan Markdown:

```markdown
# Judul Materi

## Sub Judul

Ini adalah paragraf biasa.

### Code Example

\`\`\`javascript
function hello() {
    console.log("Hello World!");
}
\`\`\`

### List

- Item 1
- Item 2
- Item 3

### Tabel

| Header 1 | Header 2 |
|----------|----------|
| Data 1   | Data 2   |

> Ini adalah quote
```

### Step 4: Reload Browser

Setelah save, refresh browser. Materi baru otomatis muncul!

## 🎯 Fitur Markdown yang Didukung

| Fitur | Syntax | Contoh |
|-------|--------|--------|
| **Bold** | `**text**` | **Bold Text** |
| *Italic* | `*text*` | *Italic Text* |
| Inline Code | `` `code` `` | `const x = 10;` |
| Link | `[text](url)` | [Google](https://google.com) |
| Image | `![alt](url)` | ![Logo](logo.png) |
| Heading | `# H1` | # Heading |
| Quote | `> quote` | > Quote |
| List | `- item` | - Item |
| Table | `| A | B |` | Tabel |

## 🎨 Kustomisasi Tampilan

### Mengubah Warna Hero

Edit `app/page.js` baris 20:

```javascript
className="bg-gradient-to-r from-blue-600 to-green-500"
// Ubah: from-purple-600 to-pink-500
```

### Menambah Kategori Warna

Edit `components/MaterialCard.js`:

```javascript
const categoryColors = {
  'Struktur Data': 'bg-blue-100 text-blue-700',
  'Jaringan': 'bg-green-100 text-green-700',
  'Database': 'bg-purple-100 text-purple-700',
  'Pemrograman': 'bg-orange-100 text-orange-700',
  'Algoritma': 'bg-red-100 text-red-700',
  'Sistem Operasi': 'bg-yellow-100 text-yellow-700', // ✨ Tambah baru
};
```

## 🚀 Build untuk Production

### Step 1: Build Project

```bash
npm run build
```

Output akan masuk ke folder `.next/`

### Step 2: Start Production Server

```bash
npm start
```

### Step 3: Deploy

**Deploy ke Vercel (Gratis & Mudah):**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, pilih project settings
```

**Deploy ke Netlify:**

1. Buat account di [Netlify](https://netlify.com)
2. Connect dengan GitHub
3. Pilih repository
4. Deploy!

## 📝 Tips & Tricks

### 1. Format Code dengan Prettier

```bash
npm install -D prettier
```

Buat `.prettierrc`:

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2
}
```

### 2. Gunakan VS Code Extensions

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Markdown All in One

### 3. Hot Reload

Setiap perubahan pada file akan otomatis reload browser!

## ❗ Troubleshooting

### Error: Module not found

```bash
# Hapus node_modules dan reinstall
rm -rf node_modules
npm install
```

### Port 3000 sudah digunakan

```bash
# Gunakan port lain
npm run dev -- -p 3001
```

### Build error

```bash
# Clear cache Next.js
rm -rf .next
npm run build
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Markdown Guide](https://www.markdownguide.org/)
- [React Documentation](https://react.dev/)

## 🎓 Kontribusi Materi

Jika ingin menambah/edit materi:

1. Edit file `.md` di folder `content/`
2. Save file
3. Refresh browser
4. Done! ✨

## 🔧 Commands Cheat Sheet

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build untuk production
npm start            # Start production server

# Linting
npm run lint         # Check code issues
```

## 💡 Best Practices

1. ✅ Gunakan frontmatter lengkap di setiap materi
2. ✅ Beri `order` berurutan (1, 2, 3, ...)
3. ✅ Tulis deskripsi yang jelas
4. ✅ Gunakan code blocks untuk contoh kode
5. ✅ Tambahkan image jika perlu (simpan di `public/images/`)

## 📞 Support

Jika ada pertanyaan atau issue, buka file `PROJECT_README.md` untuk dokumentasi lengkap.

---

**Selamat Belajar! 🚀📚**

Platform ini dibuat dengan ❤️ untuk memudahkan pembelajaran persiapan UAS.
