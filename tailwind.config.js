/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
  ],
  theme: {
    extend: {
      colors: {
        bg:      '#0d0d0f',
        surface: '#141416',
        border:  '#2a2a30',
        accent:  '#7cfc5e',
        cyan:    '#5ef0fc',
        text:    '#e8e8ec',
        muted:   '#6b6b7a',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
