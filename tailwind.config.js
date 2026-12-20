/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderColor: { hair: 'rgb(var(--hair))' },
      divideColor: { hair: 'rgb(var(--hair))' },
      colors: Object.fromEntries(
        ['outer', 'panel', 'card', 'hover', 'line', 'ink', 'muted', 'accent'].map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`])
      ),
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        serif: ['var(--font-display)', 'Georgia', 'serif'],
        urbanist: ['var(--font-urbanist)', 'sans-serif'],
        hero: ['var(--font-hero-display)', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace']
      }
    },
  },
  plugins: [],
}
