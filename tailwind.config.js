/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f9',
          100: '#ebedf2',
          200: '#d3d7e0',
          300: '#adb4c2',
          400: '#7f899d',
          500: '#5c6881',
          600: '#47526a',
          700: '#394259',
          800: '#232a3d',
          900: '#141a2b',
          950: '#0b1020'
        },
        brand: {
          50: '#eef4ff',
          100: '#dae7ff',
          200: '#bdd3ff',
          300: '#8eb5ff',
          400: '#5a8eff',
          500: '#3468f0',
          600: '#1f4bd6',
          700: '#1a3cae',
          800: '#1a348c',
          900: '#1b3072',
          950: '#111c46'
        },
        gold: {
          400: '#e6c671',
          500: '#d4a93a',
          600: '#b28a22'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace']
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,26,43,0.04), 0 1px 3px rgba(20,26,43,0.06)',
        pop: '0 10px 30px -10px rgba(20,26,43,0.25), 0 4px 8px rgba(20,26,43,0.08)',
        ring: '0 0 0 1px rgba(20,26,43,0.06)'
      },
      borderRadius: {
        xl2: '1rem'
      }
    }
  },
  plugins: []
}
