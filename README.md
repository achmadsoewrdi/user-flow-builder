# Userflow Builder

Aplikasi untuk membuat dan mengelola user flow diagrams secara interaktif. Dengan fitur drag-and-drop, export, dan autosave, Userflow Builder memudahkan visualisasi alur pengguna dalam aplikasi Anda.

## Fitur Utama

- 📊 **Visual Flow Editor** - Editor drag-and-drop untuk membuat flow diagrams
- 🔄 **Multiple Node Types** - Dukungan untuk Start, End, Decision, dan Process nodes
- 💾 **Auto Save** - Penyimpanan otomatis ke local storage
- 📥 **Export Functionality** - Export flow diagram ke berbagai format
- ⌨️ **Keyboard Shortcuts** - Navigasi cepat dengan keyboard shortcuts
- 🎨 **Responsive Design** - Interface yang responsif dan user-friendly

## Teknologi yang Digunakan

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.2.4
- **State Management**: Zustand 5.0.10
- **Flow Diagram**: XYFlow (@xyflow/react) 12.10.0
- **Styling**: Tailwind CSS 4.1.18
- **Export**: html-to-image 1.11.11, file-saver 2.0.5
- **Code Quality**: ESLint 9.39.1

## Dependencies

### Production Dependencies
```json
{
  "@tailwindcss/vite": "^4.1.18",
  "@xyflow/react": "^12.10.0",
  "file-saver": "^2.0.5",
  "html-to-image": "^1.11.11",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "tailwindcss": "^4.1.18",
  "zustand": "^5.0.10"
}
```

### Development Dependencies
```json
{
  "@eslint/js": "^9.39.1",
  "@types/file-saver": "^2.0.7",
  "@types/node": "^24.10.1",
  "@types/react": "^19.2.5",
  "@types/react-dom": "^19.2.3",
  "@vitejs/plugin-react": "^5.1.1",
  "eslint": "^9.39.1",
  "eslint-plugin-react-hooks": "^7.0.1",
  "eslint-plugin-react-refresh": "^0.4.24",
  "globals": "^16.5.0",
  "typescript": "~5.9.3",
  "typescript-eslint": "^8.46.4",
  "vite": "^7.2.4"
}
```

## Persyaratan Sistem

- Node.js versi 18 atau lebih tinggi
- npm atau yarn sebagai package manager

## Instalasi & Cara Menjalankan

### 1. Clone Repository
```bash
git clone <repository-url>
cd userflow-builder
```

### 2. Install Dependencies
Menggunakan npm:
```bash
npm install
```

Atau menggunakan yarn:
```bash
yarn install
```

### 3. Jalankan Development Server
```bash
npm run dev
```
atau
```bash
yarn dev
```

Aplikasi akan berjalan di `http://localhost:5173` (default Vite port)

### 4. Build untuk Production
```bash
npm run build
```
atau
```bash
yarn build
```

Output production akan disimpan di folder `dist/`

### 5. Preview Production Build
```bash
npm run preview
```
atau
```bash
yarn preview
```

### 6. Linting Code
Untuk memeriksa code quality:
```bash
npm run lint
```
atau
```bash
yarn lint
```

## Struktur Project

```
userflow-builder/
├── src/
│   ├── components/       # Reusable UI components
│   ├── features/         # Feature modules (export, flow)
│   │   ├── export/       # Export functionality
│   │   └── flow/         # Flow diagram editor
│   ├── hooks/            # Custom React hooks
│   ├── layouts/          # Layout components
│   ├── pages/            # Page components
│   ├── services/         # Services (analytics, etc.)
│   ├── store/            # Zustand store (state management)
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   └── main.tsx          # Entry point
├── public/               # Static assets
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript config
├── vite.config.ts        # Vite configuration
└── eslint.config.js      # ESLint configuration
```

## Pengembangan

### Available Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Menjalankan development server dengan hot reload |
| `npm run build` | Build aplikasi untuk production |
| `npm run preview` | Preview production build |
| `npm run lint` | Linting code dengan ESLint |

## Troubleshooting

### Port 5173 sudah digunakan
Jika port default sudah digunakan, Vite akan otomatis menggunakan port yang tersedia berikutnya.

### Module not found error
Pastikan semua dependencies sudah terinstall dengan menjalankan:
```bash
npm install
```

### Build error
Bersihkan cache dan build ulang:
```bash
npm run build
```

## Contributing

Kontribusi sangat diterima! Silakan buat pull request untuk perbaikan atau fitur baru.

## Lisensi

Project ini tersedia di bawah lisensi MIT.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
