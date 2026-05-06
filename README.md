# Project Magang

Dokumen ini berisi informasi mengenai versi *environment*, dependensi utama, dan *tools* yang digunakan dalam pengembangan **Project Magang**.

## 📦 Informasi Versi (Version Information)

Berikut adalah rincian spesifikasi versi dari *library* yang terpasang di dalam proyek:

### 🛠 Core (Dependensi Utama)
*   **React:** `^19.2.5`
*   **React DOM:** `^19.2.5`

### ⚡ Build Tool & Server
*   **Vite:** `^8.0.10`
*   **Vite Plugin React:** `^6.0.1`

### 🎨 Styling
*   **Tailwind CSS:** `^4.2.4`
*   **Tailwind CSS Vite Plugin** (`@tailwindcss/vite`): `^4.2.4`

### ⌨️ Type Definitions (Dukungan TypeScript)
*   **Types React:** `^19.2.14`
*   **Types React DOM:** `^19.2.3`

### 🔍 Linting & Code Quality
*   **ESLint:** `^10.2.1`
*   **ESLint Core JS** (`@eslint/js`): `^10.0.1`
*   **ESLint Plugin React Hooks:** `^7.1.1`
*   **ESLint Plugin React Refresh:** `^0.5.2`

---

## 🚀 Panduan Menjalankan Proyek (Scripts)


| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server *development* lokal menggunakan Vite dengan *Hot Module Replacement* (HMR). |
| `npm run build` | Melakukan proses *compile* dan *bundling* aplikasi untuk persiapan rilis ke tahap *production*. |
| `npm run lint` | Menjalankan ESLint untuk mendeteksi dan melaporkan masalah atau inkonsistensi pada kode. |
| `npm run preview` | Membuka server *preview* lokal untuk melihat hasil akhir dari folder *build* production. |

> **Catatan:** Proyek ini dikonfigurasi sebagai ES Module (`"type": "module"`).



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
