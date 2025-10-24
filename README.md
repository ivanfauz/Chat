# UNP Chat - Media Sosial Universitas Negeri Padang

Platform media sosial khusus untuk civitas akademika Universitas Negeri Padang. Dibangun dengan Next.js 14, TypeScript, Tailwind CSS, dan teknologi modern lainnya.

## 🚀 Fitur Utama

- **Autentikasi & Profil Pengguna** - Sistem login/registrasi dengan profil lengkap
- **Timeline Posting** - Berbagi konten dengan teks, gambar, dan video
- **Sistem Komentar** - Interaksi melalui komentar dan balasan
- **Pesan Real-time** - Chat pribadi dan grup
- **Notifikasi** - Pemberitahuan aktivitas terbaru
- **Pencarian** - Cari pengguna, posting, dan hashtag
- **Mode Gelap/Terang** - Tema yang dapat disesuaikan
- **Responsif** - Optimized untuk desktop, tablet, dan mobile

## 🛠️ Teknologi yang Digunakan

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **UI Components**: Shadcn/UI + Radix UI
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **Theme**: next-themes

## 📁 Struktur Proyek

```
src/
├── aplikasi/           # App Router Next.js
│   ├── globals.css     # Global styles & CSS variables
│   ├── layout.tsx      # Root layout dengan providers
│   └── page.tsx        # Halaman utama
├── komponen/           # Komponen reusable
│   ├── ui/            # Base UI components (Button, Input, dll)
│   ├── layout/        # Layout components (Header, Sidebar, dll)
│   └── penyedia/      # Context providers
├── fitur/             # Feature-based modules
│   ├── beranda/       # Homepage feature
│   ├── auth/          # Authentication
│   ├── profil/        # User profiles
│   ├── pesan/         # Messaging
│   └── pencarian/     # Search functionality
├── toko/              # Zustand stores
│   ├── auth.ts        # Authentication state
│   ├── posting.ts     # Posts state
│   └── pesan.ts       # Messages state
├── tipe/              # TypeScript type definitions
├── pustaka/           # Utility functions
└── hooks/             # Custom React hooks
```

## 🎨 Sistem Desain

### Palet Warna UNP
- **Primary Blue**: #2563eb (UNP Brand Color)
- **Blue Variants**: 50-950 shades
- **Support Colors**: Success, Warning, Error variants

### Tipografi
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Tema
- **Mode Terang**: Default dengan background putih
- **Mode Gelap**: Dark theme dengan proper contrast
- **Mode Sistem**: Mengikuti preferensi OS

## ♿ Aksesibilitas (WCAG 2.1 AA)

### Fitur Aksesibilitas:
- **Skip Links** - Navigasi keyboard untuk screen readers
- **Focus Management** - Indikator fokus yang jelas
- **Semantic HTML** - Struktur markup yang benar
- **ARIA Labels** - Label deskriptif untuk elemen interaktif
- **Color Contrast** - Rasio kontras minimum 4.5:1
- **Responsive Text** - Support untuk zoom hingga 200%
- **Screen Reader Support** - Kompatibel dengan pembaca layar
- **Reduced Motion** - Respect prefers-reduced-motion

### Checklist Wajib Aksesibilitas:
- ✅ Semua gambar memiliki alt text
- ✅ Form fields memiliki label yang tepat
- ✅ Button memiliki accessible names
- ✅ Focus indicators terlihat jelas
- ✅ Color tidak menjadi satu-satunya indikator
- ✅ Text memiliki kontras yang cukup
- ✅ Interactive elements ukuran minimal 44px
- ✅ Error messages descriptive dan helpful

## 🔧 Instalasi & Setup

### Prasyarat
- Node.js 18+ 
- npm atau yarn

### Langkah Instalasi

1. **Clone repository**
```bash
git clone https://github.com/unp/unp-chat.git
cd unp-chat
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env.local
```

4. **Jalankan development server**
```bash
npm run dev
```

5. **Buka browser**
```
http://localhost:3000
```

## 📝 Scripts

```bash
npm run dev          # Development server
npm run build        # Build production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🔗 API Endpoints (Mock)

Aplikasi ini menggunakan mock API calls. Dalam implementasi production, ganti dengan endpoint yang sebenarnya:

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user
- `POST /api/auth/logout` - Logout user

### Posts
- `GET /api/posts` - Get timeline posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike post

### Messages
- `GET /api/conversations` - Get conversations
- `GET /api/conversations/:id/messages` - Get messages
- `POST /api/conversations/:id/messages` - Send message

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/search` - Search users

## 🌟 Fitur yang Akan Datang

- [ ] Video calls
- [ ] Stories/Status
- [ ] Grup chat
- [ ] File sharing
- [ ] Emoji reactions
- [ ] Push notifications
- [ ] Admin dashboard
- [ ] Analytics

## 🤝 Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b fitur/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin fitur/AmazingFeature`)
5. Buka Pull Request

## 📄 Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## 👥 Tim Pengembang

- **Frontend Developer** - Implementation UI/UX
- **Backend Developer** - API & Database
- **UI/UX Designer** - Design System
- **DevOps Engineer** - Deployment & Infrastructure

## 📞 Kontak

- **Email**: dev@unp.ac.id
- **Website**: https://unp.ac.id
- **Repository**: https://github.com/unp/unp-chat

---

**UNP Chat** - Menghubungkan Civitas Akademika Universitas Negeri Padang