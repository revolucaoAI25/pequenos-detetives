import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { navy: '#152947', teal: '#007E78', laranja: '#FFAC32', menta: '#85E3D0', creme: '#FFF8E9', verde: '#16A34A' },
      fontFamily: { titulo: ['Fredoka', 'system-ui', 'sans-serif'], corpo: ['"Nunito Sans"', 'system-ui', 'sans-serif'] },
    },
  },
} satisfies Config;
