# 🎬 Chill — Movie & Series Streaming Platform

Chill adalah aplikasi web katalog film dan serial yang dirancang dengan pengalaman menjelajah konten bergaya platform streaming. Pengguna dapat menemukan film dan serial, melihat informasi detail, mencari berdasarkan judul, menjelajahi genre, menyimpan konten ke playlist, serta melanjutkan dan melihat riwayat tontonan.

Project ini dikembangkan menggunakan **React + Vite** sebagai frontend dan terhubung dengan REST API terpisah yang dibangun menggunakan **Node.js, Express.js, Sequelize, dan PostgreSQL**.

<p align="center">
  <a href="https://web-chill-react.vercel.app/">
    <strong>🚀 Live Demo — Chill</strong>
  </a>
  &nbsp; | &nbsp;
  <a href="https://github.com/PamongDev/web-chill-react">
    <strong>Frontend Repository</strong>
  </a>
  &nbsp; | &nbsp;
  <a href="https://github.com/PamongDev/rest-api-chill-v1">
    <strong>Backend Repository</strong>
  </a>
</p>

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [Frontend Structure](#-frontend-structure)
- [Application Routes](#-application-routes)
- [Authentication & Authorization](#-authentication--authorization)
- [API Integration](#-api-integration)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Related Repository](#-related-repository)
- [Notes](#-notes)

---

## 🎯 Project Overview

Chill menggabungkan katalog film dan serial dalam satu aplikasi dengan antarmuka bertema gelap dan nuansa sinematik.

Aplikasi frontend menggunakan pendekatan **Single Page Application (SPA)**. Navigasi halaman dikelola oleh React Router, sedangkan data aplikasi diambil dari backend melalui REST API.

Beberapa bagian utama aplikasi:

- **Home** — halaman utama untuk menemukan konten pilihan dan rekomendasi.
- **Movies** — katalog khusus film.
- **Series** — katalog khusus serial.
- **Genre** — penjelajahan konten berdasarkan kategori genre.
- **Content Detail** — halaman informasi lengkap film atau serial.
- **Playlist** — koleksi konten yang disimpan pengguna.
- **Watch History** — riwayat tontonan pengguna.
- **Profile** — informasi dan pengaturan profil pengguna.

untuk uji coba jalankan Frontend(`https://web-chill-react.vercel.app/`).
login dengan : 
`username : mfahmia`
`password : akuadmin123`

## 🌐 Live Demo

| Service | URL |
|---|---|
| Frontend | `https://web-chill-react.vercel.app/` |
| Backend API | `https://rest-api-chill-v1.onrender.com/` |
| API Base Path | `https://rest-api-chill-v1.onrender.com/api/v1` |

> Backend dan frontend merupakan dua aplikasi terpisah. Frontend mengakses backend melalui URL API yang ditentukan pada environment variable `VITE_API_URL`.

---

## ✨ Features

### 1. Authentication

Pengguna dapat mengelola akses akun melalui fitur autentikasi yang terhubung ke backend.

- Register akun baru.
- Login menggunakan akun terdaftar.
- Logout.
- Forgot password.
- Reset password menggunakan token.
- Proteksi halaman berdasarkan status login.
- Penggunaan access token JWT untuk request API yang membutuhkan autentikasi.

### 2. Home & Content Discovery

Halaman Home menjadi pusat untuk menemukan berbagai konten yang tersedia.

- Hero section untuk menampilkan konten unggulan.
- Featured content.
- Bagian Continue Watching.
- Barisan katalog film dan serial.
- Kartu konten dengan informasi dan artwork.
- Navigasi menuju halaman detail konten.

### 3. Movie & Series Catalog

Katalog dibagi menjadi dua jenis konten.

- Menampilkan daftar film.
- Menampilkan daftar serial.
- Menjelajahi katalog berdasarkan genre.
- Menampilkan informasi konten berdasarkan data dari API.
- Navigasi ke halaman detail berdasarkan ID konten.

### 4. Search

Pengguna dapat mencari konten melalui fitur pencarian.

- Pencarian judul konten.
- Hasil pencarian ditampilkan melalui antarmuka pencarian.
- Integrasi pencarian dengan backend API.

### 5. Content Detail

Halaman detail menyajikan informasi lebih lengkap mengenai konten yang dipilih.

- Informasi judul dan sinopsis.
- Poster dan backdrop.
- Metadata konten.
- Genre.
- Informasi cast dan crew.
- Trailer atau media video yang tersedia.
- Rekomendasi konten terkait.
- Aksi untuk menyimpan atau menghapus konten dari playlist.

Untuk serial, halaman detail juga mendukung informasi season dan episode.

### 6. Playlist / Watchlist

Pengguna dapat menyimpan konten yang ingin ditonton.

- Menambahkan film atau serial ke playlist.
- Menghapus konten dari playlist.
- Menampilkan koleksi playlist milik pengguna.
- Data playlist terhubung dengan akun pengguna melalui backend.

### 7. Watch History & Continue Watching

Aktivitas tontonan pengguna dikelola melalui fitur riwayat.

- Menyimpan progres tontonan.
- Menampilkan riwayat tontonan.
- Menghapus item dari riwayat.
- Menampilkan konten yang dapat dilanjutkan melalui Continue Watching.

### 8. Profile

Pengguna dapat melihat dan mengelola informasi profil.

- Menampilkan informasi akun.
- Mengubah informasi profil melalui fitur edit profile.
- Menampilkan avatar atau foto profil apabila tersedia.
- Mengakses menu akun dan logout.

### 9. Responsive & Interactive Interface

- Dark theme dengan tampilan sinematik.
- Navigasi dan dropdown interaktif.
- Modal pencarian.
- Horizontal content slider.
- Komponen kartu untuk katalog.
- Layout halaman yang disusun berdasarkan komponen reusable.

---

## 🧰 Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Library untuk membangun antarmuka pengguna |
| Vite | Development server dan build tool |
| React Router DOM 7 | Client-side routing dan navigasi |
| Axios | HTTP client untuk komunikasi dengan REST API |
| React Player | Komponen pemutar media |
| JavaScript (ES Modules) | Bahasa pemrograman utama |
| CSS | Styling dan layout antarmuka |

### Backend & Database

Backend dikembangkan dan dikelola pada repository terpisah.

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| Sequelize | ORM untuk pengelolaan database |
| PostgreSQL | Relational database |
| JSON Web Token (JWT) | Autentikasi berbasis token |

### Deployment

| Platform | Purpose |
|---|---|
| Vercel | Hosting frontend |
| Render | Hosting backend API |
| Neon | Managed PostgreSQL database |

---

## 🏗️ Application Architecture

Chill menggunakan arsitektur frontend dan backend yang terpisah.

```text
┌──────────────────────────────────────┐
│              USER / BROWSER          │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│           FRONTEND — VERCEL          │
│                                      │
│  React + Vite                        │
│  React Router                        │
│  Pages / Components / Hooks          │
│  Axios API Services                  │
└──────────────────┬───────────────────┘
                   │
                   │ HTTP Request
                   │ JSON Response
                   │ Bearer JWT (protected API)
                   ▼
┌──────────────────────────────────────┐
│           BACKEND — RENDER           │
│                                      │
│  Node.js + Express.js                │
│  Routes / Controllers / Services     │
│  Middleware / Sequelize Models       │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│          DATABASE — NEON             │
│                                      │
│              PostgreSQL              │
└──────────────────────────────────────┘
```

### Frontend Responsibilities

Frontend bertanggung jawab untuk:

1. Menampilkan halaman dan komponen antarmuka.
2. Mengelola navigasi aplikasi.
3. Mengelola state UI dan interaksi pengguna.
4. Mengirim request ke backend melalui Axios.
5. Menampilkan data dan response dari API.
6. Menyertakan access token pada request yang membutuhkan autentikasi.

### Backend Responsibilities

Backend bertanggung jawab untuk:

1. Menyediakan REST API.
2. Memvalidasi request dan autentikasi pengguna.
3. Mengelola proses bisnis aplikasi.
4. Mengakses dan memanipulasi data PostgreSQL.
5. Mengelola data akun, konten, playlist, dan watch history.

---

## 📁 Frontend Structure

Struktur utama repository frontend:

```text
web-chill-react/
│
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── bg-movies/
│   │   │   ├── bg-series/
│   │   │   └── main/
│   │   └── videos/
│   │       ├── movies/
│   │       └── trailer-movies/
│   │
│   └── data/
│       ├── dummy-movie.json
│       ├── film-series-by-genre.json
│       ├── mockUserData.json
│       └── users.json
│
├── src/
│   ├── api/
│   │   ├── axiosInstance.jsx
│   │   ├── forgotPasswordService.jsx
│   │   ├── profileService.jsx
│   │   ├── searchService.jsx
│   │   ├── userDataService.jsx
│   │   └── watchHistoryService.jsx
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── catalog/
│   │   ├── common/
│   │   ├── detail/
│   │   ├── featured/
│   │   ├── genre/
│   │   ├── header/
│   │   ├── hero/
│   │   ├── layout/
│   │   ├── playlist/
│   │   ├── profile/
│   │   ├── search/
│   │   └── sections/
│   │
│   ├── data/
│   │   ├── moviePageConfig.jsx
│   │   └── seriesPageConfig.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.jsx
│   │   ├── useContinueWatching.jsx
│   │   ├── useDropdown.jsx
│   │   ├── useForgotPassword.jsx
│   │   ├── useGenrePage.jsx
│   │   ├── useLogin.jsx
│   │   ├── useMovieDetail.jsx
│   │   ├── useMovies.jsx
│   │   ├── useMoviesPage.jsx
│   │   ├── useMyList.jsx
│   │   ├── usePageContentData.jsx
│   │   ├── usePlaylistPage.jsx
│   │   ├── useProfilePage.jsx
│   │   ├── useRegister.jsx
│   │   ├── useResetPassword.jsx
│   │   ├── useScroll.jsx
│   │   ├── useSearchModal.jsx
│   │   ├── useSeriesDetail.jsx
│   │   ├── useSeriesPage.jsx
│   │   ├── useSliderScroll.jsx
│   │   └── useUserData.jsx
│   │
│   ├── pages/
│   │   ├── auth/
│   │   ├── error/
│   │   └── home/
│   │
│   ├── routes/
│   │   ├── ProtectedRoute.jsx
│   │   ├── PublicRoute.jsx
│   │   └── router.jsx
│   │
│   ├── script/
│   │   └── main.js
│   │
│   ├── styles/
│   │   ├── auth.css
│   │   ├── base.css
│   │   ├── catalog.css
│   │   ├── components.css
│   │   ├── detail.css
│   │   ├── EditProfileModal.css
│   │   ├── GenreSection.css
│   │   ├── home.css
│   │   ├── landscapeCard.css
│   │   ├── mobile.css
│   │   ├── NotFound.css
│   │   ├── ProfilePage.css
│   │   ├── search.css
│   │   └── tokens.css
│   │
│   ├── utils/
│   │   ├── MovieHelper.jsx
│   │   └── shareHelper.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

### Folder Responsibilities

| Folder | Responsibility |
|---|---|
| `public/assets/` | Menyimpan aset gambar, logo, poster, backdrop, dan video |
| `public/data/` | Menyimpan data JSON pendukung atau data mock |
| `src/api/` | Berisi konfigurasi Axios dan fungsi komunikasi dengan endpoint backend |
| `src/components/` | Komponen UI reusable yang dikelompokkan berdasarkan fitur |
| `src/data/` | Konfigurasi halaman katalog |
| `src/hooks/` | Custom hooks untuk memisahkan state dan logika fitur dari komponen |
| `src/pages/` | Komponen halaman utama aplikasi |
| `src/routes/` | Konfigurasi route dan route guard |
| `src/styles/` | Styling global dan styling berdasarkan bagian aplikasi |
| `src/utils/` | Helper dan fungsi utilitas |

> Struktur di atas merupakan gambaran direktori utama frontend. Beberapa file pendukung dan aset dapat bertambah seiring pengembangan.

---

## 🧭 Application Routes

Routing dikelola menggunakan `createBrowserRouter` dari React Router DOM. Halaman dibagi menjadi public routes dan protected routes.

### Public Routes

Halaman yang tersedia untuk pengguna yang belum login.

| Route | Page | Description |
|---|---|---|
| `/sign-in` | Login | Halaman login pengguna |
| `/register` | Register | Halaman pendaftaran akun |
| `/forgot-password` | Forgot Password | Memulai proses pemulihan password |
| `/reset-password` | Reset Password | Mengatur password baru menggunakan token |

### Protected Routes

Halaman yang membutuhkan sesi pengguna.

| Route | Page | Description |
|---|---|---|
| `/` | Home | Beranda dan konten pilihan |
| `/playlist` | Playlist | Koleksi konten pengguna |
| `/profile` | Profile | Informasi dan pengaturan profil |
| `/movies` | Movies | Katalog film |
| `/series` | Series | Katalog serial |
| `/movies/detail/:id` | Movie Detail | Detail film berdasarkan ID |
| `/series/detail/:id` | Series Detail | Detail serial berdasarkan ID |
| `/movies/genre/:genreName` | Movie Genre | Film berdasarkan genre |
| `/series/genre/:genreName` | Series Genre | Serial berdasarkan genre |
| `/a/genre/:genreName` | All Genre | Film dan serial berdasarkan genre |
| `/h/` | History | Riwayat tontonan |

### Fallback Route

| Route | Page | Description |
|---|---|---|
| `*` | Not Found | Halaman untuk URL yang tidak ditemukan |

---

## 🔐 Authentication & Authorization

Chill menggunakan autentikasi berbasis JWT yang dikelola oleh backend.

### Authentication Flow

```text
User
 │
 ├── Register ────────► Backend API
 │                         │
 │                         ▼
 │                    Create Account
 │
 ├── Login ───────────► Backend API
 │                         │
 │                         ▼
 │                    Verify Credentials
 │                         │
 │                         ▼
 │                    Return Token
 │                         │
 │                         ▼
 │                 Store Session Data
 │
 └── Access Protected Page
                           │
                           ▼
                    Protected Route
                           │
                           ▼
                   Access API Endpoint
                           │
                           ▼
                  Attach Bearer Token
```

### Token Handling

File `src/api/axiosInstance.jsx` membuat instance Axios menggunakan base URL dari environment variable.

Sebelum request dikirim, request interceptor akan:

1. Membaca `accessToken` dari `localStorage`.
2. Memeriksa apakah token tersedia.
3. Menambahkan token ke header `Authorization`.
4. Mengirim request ke backend.

Format header autentikasi:

```http
Authorization: Bearer <access_token>
```

### Route Protection

- `PublicRoute` mengatur akses halaman autentikasi.
- `ProtectedRoute` membatasi halaman yang hanya boleh dibuka setelah pengguna login.
- `ProtectedRoute` juga menyediakan `UserDataProvider` untuk kebutuhan data pengguna pada halaman yang dilindungi.

> Route guard pada frontend mengatur pengalaman navigasi. Validasi autentikasi dan otorisasi endpoint tetap menjadi tanggung jawab backend.

---

## 🔌 API Integration

Frontend berkomunikasi dengan backend menggunakan Axios.

### Axios Instance

Lokasi file:

```text
src/api/axiosInstance.jsx
```

Konfigurasi utama:

```jsx
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});
```

Base URL tidak ditulis langsung di setiap service. Nilainya diatur melalui environment variable `VITE_API_URL`.

### API Service Modules

| File | Responsibility |
|---|---|
| `axiosInstance.jsx` | Konfigurasi instance Axios dan request interceptor |
| `forgotPasswordService.jsx` | Request untuk alur forgot dan reset password |
| `profileService.jsx` | Request terkait profil pengguna |
| `searchService.jsx` | Request pencarian konten |
| `userDataService.jsx` | Request data pengguna seperti playlist |
| `watchHistoryService.jsx` | Request riwayat dan progres tontonan |

Custom hooks menggunakan service tersebut agar pemanggilan API dan pengelolaan state UI lebih terorganisasi.

---

## ⚙️ Getting Started

Ikuti langkah berikut untuk menjalankan frontend Chill di lingkungan lokal.

### Prerequisites

Pastikan perangkat sudah memiliki:

- Node.js yang kompatibel dengan versi Vite yang digunakan.
- npm.
- Git.
- Backend Chill yang dapat diakses, baik melalui deployment maupun lingkungan lokal.

### 1. Clone Repository

```bash
git clone https://github.com/PamongDev/web-chill-react.git
```

Masuk ke direktori project:

```bash
cd web-chill-react
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Buat file `.env` pada root project:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Jika ingin menggunakan backend production:

```env
VITE_API_URL=https://rest-api-chill-v1.onrender.com/api/v1
```

Sesuaikan URL dengan alamat backend yang sedang digunakan.

### 4. Run Development Server

```bash
npm run dev
```

Vite akan menjalankan development server. Buka alamat lokal yang ditampilkan pada terminal, biasanya:

```text
http://localhost:5173
```

### 5. Build for Production

Untuk membuat production build:

```bash
npm run build
```

Hasil build akan disimpan di direktori:

```text
dist/
```

Untuk menjalankan preview hasil build secara lokal:

```bash
npm run preview
```

---

## 🔑 Environment Variables

Frontend menggunakan environment variable berikut:

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL REST API backend | `https://rest-api-chill-v1.onrender.com/api/v1` |

Contoh file `.env`:

```env
VITE_API_URL=https://rest-api-chill-v1.onrender.com/api/v1
```

**Important:**

- Semua environment variable yang diawali `VITE_` akan terekspos ke kode frontend/browser.
- Jangan menyimpan password database, JWT secret, API secret, atau credential backend di frontend.
- File `.env` berisi konfigurasi lokal dan tidak seharusnya berisi secret.
- Untuk deployment Vercel, atur `VITE_API_URL` melalui Project Settings → Environment Variables.
- Setelah mengubah environment variable di Vercel, jalankan deployment ulang agar nilai baru digunakan oleh build.

---

## 📜 Available Scripts

Perintah yang tersedia di `package.json`:

| Command | Description |
|---|---|
| `npm run dev` | Menjalankan development server Vite |
| `npm run build` | Membuat production build |
| `npm run lint` | Menjalankan ESLint |
| `npm run preview` | Menjalankan preview production build |

---

## 🚀 Deployment

Frontend Chill di-deploy menggunakan Vercel.

### Vercel Configuration

Repository menyediakan `vercel.json` untuk mengarahkan request route aplikasi ke `index.html`.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Konfigurasi ini diperlukan agar halaman yang menggunakan client-side routing tetap dapat diakses ketika URL dibuka secara langsung atau halaman di-refresh.

### Deployment Environment Variable

Tambahkan variable berikut pada Vercel:

```env
VITE_API_URL=https://rest-api-chill-v1.onrender.com/api/v1
```

### Backend CORS

Backend perlu mengizinkan origin frontend yang digunakan.

Origin frontend production:

```text
https://web-chill-react.vercel.app
```

Pastikan konfigurasi CORS backend sesuai dengan domain deployment frontend.

---

## 🔗 Related Repository

Chill dikembangkan sebagai dua repository yang saling terhubung.

| Repository | Description |
|---|---|
| [web-chill-react](https://github.com/PamongDev/web-chill-react) | Frontend application — React + Vite |
| [rest-api-chill-v1](https://github.com/PamongDev/rest-api-chill-v1) | Backend REST API — Express.js, Sequelize, PostgreSQL |

---

## 📝 Notes

- Project ini merupakan aplikasi pengembangan/portfolio, bukan layanan streaming komersial.
- Ketersediaan fitur dan data bergantung pada backend API yang terhubung.
- Beberapa file JSON di direktori `public/data` merupakan data pendukung atau mock dan tidak berarti seluruh aplikasi berjalan menggunakan data statis.
- Konten video, poster, gambar, dan metadata mengikuti aset serta data yang tersedia pada project.
- Jangan mengunggah file `.env` yang berisi konfigurasi sensitif ke repository publik.

---

<p align="center">
  Built with ❤️ using React, Vite, and REST API.
  <br />
  <strong>Chill — Discover. Save. Continue Watching.</strong>
</p>
