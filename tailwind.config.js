/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#10221F', 2: '#16302B', 3: '#1D3B34' },
        gold: { DEFAULT: '#C9A63C', light: '#E0C670', deep: '#A6842A' },
        mint: { DEFAULT: '#7FB69E', light: '#A4CDBA' },
        paper: '#F1EEE4',
        muted: '#9FB0AC',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
