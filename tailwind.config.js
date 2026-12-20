/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // anciennes pages (non routées)
        bg: '#0F0D0C', surface: '#171412',
        text: { DEFAULT: '#F3EEE7', 2: '#C9C1B7', 3: '#A39B91' },
        accent: { DEFAULT: '#5B2EFF', soft: '#AD96FF' },
        // refonte 2027
        aris: { fond: '#FFFFFF', encre: '#212121', violet: '#A141AF', jaune: '#FFD338', gris: '#6E6A70', perle: '#E5E3E3', prune: '#2A1530', lilas: '#EBDDF0' },
        ldj: { fond: '#0B0B0B', rouge: '#E0251B', creme: '#F6F1EB', gris: '#8C8680', surface: '#1A1717', kraft: '#CDBFA8' },
      },
      fontFamily: {
        display: ['"Clash Display"', 'system-ui', 'sans-serif'],
        sans: ['"Excon"', 'system-ui', 'sans-serif'],
        narrow: ['"Archivo Narrow"', '"Arial Narrow"', 'sans-serif'],
        mono: ['"Syne Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { container: '1440px' },
    },
  },
  plugins: [],
};
