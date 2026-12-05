/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--c-bg)',
        surface: 'var(--c-surface)',
        ink: 'var(--c-text)',
        muted: 'var(--c-muted)',
        faint: 'var(--c-faint)',
        line: 'var(--c-border)',
        gold: {
          DEFAULT: 'var(--c-gold)',
          soft: 'var(--c-gold-soft)',
          deep: 'var(--c-gold-deep)',
        },
        blood: 'var(--c-blood)',
      },
      fontFamily: {
        display: [
          'Georgia',
          'Songti SC',
          'Source Han Serif SC',
          'Noto Serif CJK SC',
          'Noto Serif SC',
          'SimSun',
          'serif',
        ],
        body: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      maxWidth: {
        content: '68rem',
      },
      boxShadow: {
        glow: '0 0 0 1px var(--c-gold-line), 0 14px 40px -18px var(--c-gold-shadow)',
        'glow-lg': '0 0 0 1px var(--c-gold-line), 0 26px 60px -24px var(--c-gold-shadow)',
        moon: '0 0 70px -8px var(--c-gold-shadow), 0 0 140px -20px var(--c-blood-shadow)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        caret: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        slowPulse: {
          '0%, 100%': { opacity: '.55', transform: 'scale(1)' },
          '50%': { opacity: '.9', transform: 'scale(1.03)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp .6s cubic-bezier(.16,.84,.36,1) both',
        caret: 'caret 1s step-end infinite',
        slowPulse: 'slowPulse 9s ease-in-out infinite',
        floaty: 'floaty 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
