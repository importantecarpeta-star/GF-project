import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        leanBlue: '#0099FF',
        momentumBlue: '#006EF2',
        trustNavy: '#002E66',
        midnightCore: '#001F38',
        altitudeWhite: '#E3E8EB',
        paperOffWhite: '#F5F5F7',
        lavenderMist: '#A3A6FA',
        lavenderMistNight: '#170A47',
        aquaBreeze: '#ABE8E5',
        aquaBreezeNight: '#0A3847',
        solarOrange: '#FF8221',
        solarOrangeNight: '#450D0A',
        sandstone: '#D6D1BD',
        sandstoneNight: '#452E0A'
      },
      boxShadow: {
        card: '0 12px 28px rgba(0, 31, 56, 0.12)'
      }
    }
  },
  plugins: []
} satisfies Config;
