/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rag-bg': '#080B12',
        'rag-surface': '#0E131D',
        'rag-secondary': '#121925',
        'rag-border': '#202938',
        'rag-text': '#F5F7FA',
        'rag-muted': '#8B96A8',
        'rag-purple': '#7C6CFF',
        'rag-green': '#35D39A',
        'rag-amber': '#F5B94C',
        'rag-red': '#FF6678',
        'rag-blue': '#49A7FF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
