/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#080808',
          dark: '#181818',
          card: '#121212',
          orange: '#FF6B00',
          orangeHover: '#FF8533',
          muted: '#A1A1AA',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(255, 107, 0, 0.25)',
      },
    },
  },
  plugins: [],
};
