import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        accent: {
          DEFAULT: '#185FA5',
          light: '#E6F1FB',
          mid: '#B5D4F4',
          dark: '#0C447C',
          text: '#042C53',
        },
        green: {
          light: '#EAF3DE',
          mid: '#C0DD97',
          DEFAULT: '#639922',
          dark: '#3B6D11',
        },
        amber: {
          light: '#FAEEDA',
          DEFAULT: '#BA7517',
          dark: '#854F0B',
        },
        red: {
          light: '#FCEBEB',
          DEFAULT: '#E24B4A',
          dark: '#A32D2D',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease forwards',
        'slide-in': 'slideIn 0.4s cubic-bezier(0.4,0,0.2,1) forwards',
        'highlight-pulse': 'highlightPulse 1.5s ease',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        highlightPulse: {
          '0%': { backgroundColor: '#B5D4F4' },
          '60%': { backgroundColor: '#E6F1FB' },
          '100%': { backgroundColor: '#E6F1FB' },
        },
      },
    },
  },
  plugins: [],
}
export default config
