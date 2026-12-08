/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'satoshi': ['Satoshi', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'bone': {
          DEFAULT: '#ECE8DF',
          elevated: '#F5F2EB',
          border: '#D8D3C8',
        },
        'ink': {
          DEFAULT: '#0B0B0C',
          secondary: '#3F3F46',
          muted: '#71717A',
          surface: '#111111',
          card: '#1A1A1D',
        },
        'coral': {
          DEFAULT: '#FF6B45',
          hover: '#E85732',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}