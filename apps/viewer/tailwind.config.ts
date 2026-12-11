import type { Config } from 'tailwindcss';
import sharedConfig from '@kephale/ui/tailwind.config';

const config: Config = {
  // On reprend la config partagée mais on remplace content et darkMode
  ...sharedConfig,
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    ...(sharedConfig.theme ?? {}),
    extend: {
      ...(sharedConfig.theme?.extend ?? {}),
      colors: {
        // Couleurs KÉPHALÉ
        kephale: {
          gold: '#D4A64A',
          'gold-dark': '#B8903D',
          'gold-light': '#E5C574',
          violet: '#671E84',
          'violet-dark': '#4F1665',
          'violet-light': '#8B2BAD',
          // alias purple pour compatibilité
          purple: '#671E84',
          'purple-dark': '#4F1665',
          'purple-light': '#8B2BAD',
          'purple-darker': '#1a0a2e',
          black: '#101010',
          'black-light': '#1A1A1A',
          ivory: '#F5F3EF',
        },
        // Couleurs AES (Alliance des États du Sahel)
        aes: {
          green: '#009A00',   // vert drapeaux sahéliens
          red: '#CE1126',     // rouge mali/burkina
          gold: '#FCD116',    // or niger/mali
          dark: '#0a1a0a',    // fond sombre vert nuit
          sand: '#C8A96E',    // sable saharien
        },
        // Couleurs FESPACO
        fespaco: {
          bronze: '#8B4513',    // bronze étalon
          terracotta: '#C1440E',// terre cuite burkinabè
          savane: '#6B8E23',    // savane africaine
          nuit: '#0d0a1a',      // nuit tropicale
          or: '#FFB300',        // or étalon de Yennenga
        },
        // Nuances de gris streaming
        gray: {
          950: '#0A0A0A',
          900: '#141414',
          850: '#181818',
          800: '#1F1F1F',
          700: '#2A2A2A',
          600: '#3D3D3D',
          500: '#6B6B6B',
          400: '#9B9B9B',
          300: '#C4C4C4',
          200: '#E0E0E0',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-gold': 'linear-gradient(135deg, #D4A64A 0%, #B8903D 100%)',
        'gradient-purple': 'linear-gradient(135deg, #671E84 0%, #4F1665 100%)',
        'gradient-dark': 'linear-gradient(180deg, transparent 0%, #101010 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
