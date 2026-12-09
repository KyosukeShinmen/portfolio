/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--c-bg)',
        fg: 'var(--c-fg)',
        muted: 'var(--c-muted)',
        line: 'var(--c-line)',
        panel: 'var(--c-panel)',
        panel2: 'var(--c-panel2)',
        accent: 'var(--c-accent)',
        'accent-soft': 'var(--c-accent-soft)',
        'on-accent': 'var(--c-on-accent)',
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { layout: '1160px' },
    },
  },
  plugins: [],
}
