/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FAFAFF',
          pure: '#FFFFFF',
          mist: '#F3F0FA',
          border: '#E3DCF2',
        },
        ink: {
          DEFAULT: '#120D2B',
          deep: '#0B081C',
          card: '#1A1338',
          muted: '#595373',
          soft: '#6D6788',
        },
        brand: {
          violet: '#7E3DF0',
          purple: '#963DDE',
          orchid: '#B93DC3',
          pink: '#ED3D9C',
          lime: '#C8FF3C',
          limeDark: '#99CF14',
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
        editorial: '0 24px 56px -18px rgba(18, 13, 43, 0.2)',
        glow: '0 16px 38px -12px rgba(126, 61, 240, 0.38), 0 8px 24px -10px rgba(237, 61, 156, 0.3)',
        lime: '0 12px 28px -10px rgba(200, 255, 60, 0.45)',
        card: '0 10px 30px -12px rgba(18, 13, 43, 0.1)',
      },
    },
  },
  plugins: [],
};
