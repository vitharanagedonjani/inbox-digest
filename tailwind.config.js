/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F7F6F3',
          100: '#EDEBE5',
          200: '#D9D5CC',
          300: '#B8B2A4',
          400: '#96907E',
          500: '#7A7365',
          600: '#5E584D',
          700: '#4A453C',
          800: '#3A362F',
          900: '#2A2722',
          950: '#1A1815',
        },
        cream: {
          50: '#FEFDFB',
          100: '#FDF9F3',
          200: '#FAF3E6',
          300: '#F5E8D0',
          400: '#EDD9B3',
          500: '#E2C896',
          600: '#D4B06E',
          700: '#BF954A',
          800: '#9C7A3D',
          900: '#7D6232',
        },
        ember: {
          400: '#FF8A65',
          500: '#FF6B3D',
          600: '#E5522A',
        },
        sage: {
          400: '#81C784',
          500: '#66BB6A',
          600: '#4CAF50',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
