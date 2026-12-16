import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const REACT_VENDOR_PACKAGES = [
  'react',
  'react-dom',
  'scheduler',
  'react-router',
  'react-router-dom',
  'react-helmet-async',
  'nuqs',
];

const I18N_VENDOR_PACKAGES = [
  'i18next',
  'i18next-browser-languagedetector',
  'i18next-http-backend',
  'react-i18next',
];

function getPackageName(id: string): string | null {
  const normalized = id.replace(/\\/g, '/');
  const marker = '/node_modules/';
  const index = normalized.lastIndexOf(marker);
  if (index === -1) {
    return null;
  }
  const rest = normalized.slice(index + marker.length);
  const parts = rest.split('/');
  if (parts[0]?.startsWith('@') && parts[1]) {
    return `${parts[0]}/${parts[1]}`;
  }
  return parts[0] ?? null;
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  assetsInclude: ['**/*.md'],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const pkg = getPackageName(id);
          if (!pkg) {
            return undefined;
          }
          if (REACT_VENDOR_PACKAGES.includes(pkg)) {
            return 'vendor-react';
          }
          if (I18N_VENDOR_PACKAGES.includes(pkg)) {
            return 'vendor-i18n';
          }
          return undefined;
        },
      },
    },
  },
});
