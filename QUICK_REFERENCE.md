# ⚡ Quick Reference - Platform E-Learning

## 🚀 Commands

```bash
# Development
npm run dev              # http://localhost:3000

# Production
npm run build           # Build project
npm start               # Run production server

# Linting
npm run lint            # Check issues
```

## 📝 Frontmatter Template

```yaml
---
title: "Judul Materi"           # Required
category: "Kategori"            # Required
description: "Deskripsi"        # Optional
order: 1                        # Required (urutan: 1,2,3...)
duration: "20 menit"            # Optional
date: "2025-01-20"              # Optional
---
```

## 🎨 Kategori Default

| Kategori | Warna | Kode Warna |
|----------|-------|------------|
| Struktur Data | Biru | `bg-blue-100 text-blue-700` |
| Jaringan | Hijau | `bg-green-100 text-green-700` |
| Database | Ungu | `bg-purple-100 text-purple-700` |
| Pemrograman | Orange | `bg-orange-100 text-orange-700` |
| Algoritma | Merah | `bg-red-100 text-red-700` |
| Umum | Abu | `bg-gray-100 text-gray-700` |

## 🎯 File Locations

| Yang | Lokasi |
|------|--------|
| Materi Markdown | `content/*.md` |
| Landing Page | `app/page.js` |
| Material Page | `app/learning/[slug]/page.js` |
| Components | `components/*.js` |
| Helper Functions | `lib/markdown.js` |
| Global Styles | `app/globals.css` |

## 💻 Markdown Syntax Quick

```markdown
# H1
## H2
### H3

**bold** *italic* ~~strikethrough~~

[Link](https://url.com)

![Image](path/to/image.jpg)

`inline code`

> Quote

- List item
  - Sub item

1. Ordered
2. List

| Table | Header |
|-------|--------|
| Data  | Value  |
```

## 🎨 Code Blocks

````markdown
```javascript
function hello() {
    console.log("Hello!");
}
```

```python
def hello():
    print("Hello!")
```

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}
```
````

## 📁 Struktur Cepat

```
app/
├── page.js              → Landing
├── layout.js            → Layout
└── learning/[slug]/
    └── page.js          → Material reader

components/
├── MaterialCard.js      → Card
├── Sidebar.js           → Nav
└── MarkdownRenderer.js  → Render

content/
└── *.md                 → Your materials

lib/
└── markdown.js          → Helpers
```

## 🔧 Menambah Materi Baru

1. Buat `content/nama-file.md`
2. Tulis frontmatter
3. Tulis konten
4. Save
5. Refresh browser ✨

## 🎯 URLs

| Page | URL |
|------|-----|
| Home | `http://localhost:3000/` |
| Material | `http://localhost:3000/learning/slug-name` |

Slug = filename tanpa extension `.md`

## 🚀 Deploy Cepat

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
1. Push ke GitHub
2. Import di Netlify
3. Deploy!

## 💡 Tips

- Order dimulai dari 1
- Filename jadi URL slug
- Gunakan kebab-case: `struktur-data.md`
- Test di dev sebelum build
- Clear `.next` jika ada error

## 🎨 Tailwind Classes Berguna

```javascript
// Text
text-xs, text-sm, text-base, text-lg, text-xl, text-2xl

// Colors
text-blue-600, bg-blue-100, border-blue-500

// Spacing
p-4, px-6, py-8, m-4, mx-auto

// Layout
flex, grid, grid-cols-3, gap-4

// Responsive
md:grid-cols-2, lg:grid-cols-3

// Effects
hover:shadow-xl, transition-all, rounded-lg
```

## 📦 Package.json Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

## 🐛 Common Issues

**Port 3000 used?**
```bash
npm run dev -- -p 3001
```

**Module not found?**
```bash
rm -rf node_modules && npm install
```

**Build error?**
```bash
rm -rf .next && npm run build
```

## 📚 Import Paths

```javascript
// Components
import MaterialCard from '@/components/MaterialCard';

// Lib
import { getAllMaterials } from '@/lib/markdown';
```

`@/` = root directory

## 🎯 Component Props

### MaterialCard
```javascript
<MaterialCard material={{
  slug: "slug-name",
  title: "Title",
  category: "Category",
  description: "Desc",
  order: 1,
  duration: "20 menit"
}} />
```

### Sidebar
```javascript
<Sidebar 
  materials={allMaterials}
  currentSlug="current-slug"
/>
```

### MarkdownRenderer
```javascript
<MarkdownRenderer content={markdownString} />
```

## 🔥 Hot Tips

1. ✨ Auto-reload saat save
2. 🎨 Tailwind IntelliSense di VS Code
3. 📝 Markdown preview di editor
4. 🚀 Build cepat dengan Turbopack
5. ⚡ Static generation = super fast

---

**Simpan file ini untuk referensi cepat!** 🚀
