import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:        '#f5f0e8',
        surface:   '#ede8de',
        surface2:  '#e3ddd1',
        border:    '#c8c0b0',
        text:      '#1a1510',
        muted:     '#7a7060',
        accent:    '#2d5a27',
        accentLight:'#4a8f42',
        accentBg:  '#e8f0e6',
        cost:      '#8b4513',
        costLight: '#c4692a',
        costBg:    '#f5ede6',
        protein:   '#2c4a8c',
        carbs:     '#6b4a00',
        fat:       '#7a1f3d',
        fiber:     '#2d6b5a',
        danger:    '#c0392b',
        success:   '#27ae60',
      },
      fontFamily: {
        serif:  ['var(--font-fraunces)', 'Georgia', 'serif'],
        mono:   ['var(--font-dm-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
