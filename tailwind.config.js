/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1120',
          900: '#0B1120',
          800: '#0E1729',
          700: '#131f38',
          600: '#1b2a47',
        },
        gold: {
          DEFAULT: '#F59E0B',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          glow: '#FCD34D',
        },
        blueprint: {
          DEFAULT: '#8CE1FF',
          line: '#5AB8E8',
          deep: '#091436',
        },
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      boxShadow: {
        gold: '0 10px 40px -12px rgba(245, 158, 11, 0.45)',
        'gold-lg': '0 24px 80px -20px rgba(245, 158, 11, 0.5)',
        glass: '0 8px 40px -8px rgba(0, 0, 0, 0.6)',
        blueprint: '0 0 40px -6px rgba(90, 184, 232, 0.55)',
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(ellipse at center, rgba(11,17,32,0) 0%, rgba(11,17,32,0.9) 75%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-18px) translateX(8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'draw-line': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        drift: 'drift 9s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
