import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep supporting the browsers Vite 6 did. Vite 8 starts at Safari 16.4, and its
    // media query syntax would drop the responsive layout on older iPhones.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    // No 'es2020' or Chrome 87 here: they rewrite :is() as :-webkit-any(), which has
    // a different specificity and changes the project archive table.
    cssTarget: ['edge88', 'firefox78', 'chrome88', 'safari14'],
  },
})
