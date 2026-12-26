/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#071B33',
        royal: '#174EA6',
        electric: '#2563EB',
        cyanbrand: '#06B6D4',
        turquoise: '#14B8A6',
        purplebrand: '#7C3AED',
        violetbrand: '#8B5CF6',
        orangebrand: '#F97316',
        amberbrand: '#F59E0B',
        ice: '#EFF6FF',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 50px -15px rgba(7, 27, 51, 0.16)',
        glow: '0 10px 30px -10px rgba(37, 99, 235, 0.45)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        waveMove: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(2.1)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        floatSlow: 'floatSlow 5s ease-in-out infinite',
        waveMove: 'waveMove 18s linear infinite',
        ripple: 'ripple 3.2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
