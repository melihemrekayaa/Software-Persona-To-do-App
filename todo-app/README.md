# Görev Yöneticisi (Todo App)

React + TypeScript + Tailwind CSS ile geliştirilmiş modern bir görev yönetimi uygulaması.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)

## 🚀 Özellikler

- ✅ **Ekleme** – Yeni görev oluşturma (başlık + açıklama)
- ✅ **Listeleme** – Tüm görevleri listeleme, arama ve filtreleme
- ✅ **Güncelleme** – Mevcut görevleri düzenleme ve tamamlandı işaretleme
- ✅ **Silme** – Görev kaldırma
- ✅ LocalStorage ile kalıcı veri saklama
- ✅ Responsive (mobil uyumlu) tasarım
- ✅ Netlify'a deploy edilebilir

## 📁 Proje Yapısı

```
src/
├── Components/
│   ├── TodoForm.tsx      # Görev ekleme/düzenleme formu
│   ├── TodoCard.tsx      # Tek görev kartı bileşeni
│   └── TodoList.tsx      # Görev listesi, arama ve filtre
├── Pages/
│   └── HomePage.tsx      # Ana sayfa
├── Interfaces/
│   └── Todo.ts           # TypeScript arayüzleri
├── hooks/
│   └── useTodos.ts       # CRUD custom hook
├── App.tsx               # Uygulama kökü
├── main.tsx              # Giriş noktası
└── index.css             # Tailwind CSS + stiller
```

## 📦 Kurulum

### Ön Gereksinimler
- Node.js (v18 veya üzeri)
- npm

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama [http://localhost:5173](http://localhost:5173) adresinde çalışacaktır.

## 🏗️ Build

```bash
npm run build
```

## 🌐 Deploy (Netlify)

1. GitHub'a push et
2. Netlify'da "New site from Git" seç
3. GitHub reposunu bağla
4. **Build komutu:** `npm run build`
5. **Publish dizini:** `dist`

## 🔧 Teknolojiler

- **React 19** – UI kütüphanesi
- **TypeScript** – Tip güvenliği
- **Tailwind CSS v4** – Utility-first CSS
- **Vite** – Build tool
- **LocalStorage** – Veri saklama

## 👨‍💻 Geliştirici

Web Geliştirme Eğitim Projesi
