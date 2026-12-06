/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F8F5E6',
          soft: '#FDFBF3',
          warm: '#EFEAD6',
          border: '#E5DEC7',
        },
        navy: {
          DEFAULT: '#162336',
          deep: '#0F1A29',
          mid: '#1D2D3D',
          muted: '#4A596D',
        },
        brand: {
          blue: '#0263FF',
          azure: '#009EFF',
          cyan: '#00E4F1',
          turquoise: '#00F8E0',
          purple: '#A855F7',
          lavender: '#C8A2FF',
          pink: '#FF6EC7',
          magenta: '#D11E7B',
        },
      },
      fontFamily: {
        display: [
          '"Plus Jakarta Sans Variable"',
          '"Plus Jakarta Sans"',
          '"Inter Variable"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
        heading: [
          '"Plus Jakarta Sans Variable"',
          '"Plus Jakarta Sans"',
          '"Inter Variable"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Inter Variable"',
          '"Inter"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(22, 35, 54, 0.12)',
        glow: '0 16px 40px -10px rgba(2, 99, 255, 0.25), 0 8px 24px -8px rgba(209, 30, 123, 0.2)',
        card: '0 10px 30px -10px rgba(22, 35, 54, 0.08)',
      },
    },
  },
  plugins: [],
};
