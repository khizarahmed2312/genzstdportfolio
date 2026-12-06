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
          border: '#E2DCC6',
        },
        navy: {
          DEFAULT: '#1D2D3D',
          deep: '#152230',
          card: '#233548',
          muted: '#4D5E72',
        },
        brand: {
          blue: '#0263FF',
          azure: '#00A8FF',
          cyan: '#00E4F1',
          turquoise: '#12FBDD',
          lavender: '#D6B4E8',
          pink: '#FFB4DF',
          magenta: '#C81D77',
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
        editorial: '0 20px 48px -14px rgba(29, 45, 61, 0.14)',
        glow: '0 14px 34px -10px rgba(2, 99, 255, 0.28), 0 8px 22px -8px rgba(200, 29, 119, 0.22)',
        card: '0 10px 28px -10px rgba(29, 45, 61, 0.09)',
      },
    },
  },
  plugins: [],
};
