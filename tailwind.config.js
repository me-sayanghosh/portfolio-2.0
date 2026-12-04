/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', '"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['var(--font-serif)', '"Newsreader"', '"Playfair Display"', 'Georgia', 'serif'],
        bricolage: ['var(--font-bricolage)', '"Bricolage Grotesque"', 'sans-serif'],
        urbanist: ['var(--font-urbanist)', '"Urbanist"', 'sans-serif'],
        mono: ['monospace']
      }
    },
  },
  plugins: [],
}
