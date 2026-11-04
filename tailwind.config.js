/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#fbfaf6',
          cream: '#f4efe6',
          ruled: '#e2d9cc',
          border: 'rgba(180, 165, 140, 0.35)',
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
        marker: {
          dark: '#1e2436',
        },
      },
      fontFamily: {
        display: ['"Architects Daughter"', 'Caveat', 'cursive'],
        handwriting: ['Caveat', '"Architects Daughter"', 'cursive'],
        sketch: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      boxShadow: {
        sketch: '3px 3px 0px rgba(30, 41, 59, 0.85)',
        'sketch-lg': '6px 6px 0px rgba(30, 41, 59, 0.9)',
        'sketch-blue': '4px 4px 0px rgba(37, 99, 235, 0.85)',
        'sketch-yellow': '4px 4px 0px #fef08a',
        'paper-sheet': '0 10px 30px -10px rgba(50, 45, 35, 0.15), 0 2px 8px -2px rgba(50, 45, 35, 0.1)',
      },
    },
  },
  plugins: [],
}

