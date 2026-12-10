/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        accent: {
          DEFAULT: '#E85D35',
          hover: '#F16E48',
          deep: '#C64722',
        },
        obsidian: {
          950: '#121212',
          900: '#161616',
          850: '#1B1B1B',
          800: '#212121',
          700: '#2C2C2C',
        },
        alabaster: {
          50: '#FAF9F6',
          100: '#F5F3EF',
          200: '#EBE7E0',
          300: '#DDD7CD',
        },
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'float-subtle': 'floatSubtle 5.5s ease-in-out infinite',
      },
      keyframes: {
        floatSubtle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
