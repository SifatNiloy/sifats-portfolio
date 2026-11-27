/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#fbfaf6',
          cream: '#f4efe6',
          ruled: '#e2d9cc',
        },
        ink: {
          DEFAULT: '#1e293b',
          faded: '#475569',
          light: '#64748b',
          pencil: '#94a3b8',
        },
        blueprint: {
          DEFAULT: '#2563eb',
          light: '#3b82f6',
          dark: '#1d4ed8',
        },
        highlighter: {
          yellow: '#fef08a',
          green: '#bbf7d0',
          orange: '#fed7aa',
          pink: '#fbcfe8',
          cyan: '#bae6fd',
        },
      },
      fontFamily: {
        handwriting: ['Caveat', 'cursive'],
        sketch: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 2px 8px -2px rgba(15, 23, 42, 0.06)',
        lift: '0 2px 4px -1px rgba(15, 23, 42, 0.04), 0 18px 36px -14px rgba(15, 23, 42, 0.18)',
        float: '0 30px 60px -24px rgba(15, 23, 42, 0.28), 0 10px 20px -10px rgba(15, 23, 42, 0.10)',
        glow: '0 1px 2px rgba(15, 23, 42, 0.12), 0 8px 20px -8px rgba(37, 99, 235, 0.55)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(24px) scale(0.98)' },
          to: { opacity: '1', transform: 'none' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(5px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
        'modal-in': 'modal-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'bounce-slow': 'bounce-slow 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
