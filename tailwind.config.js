/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        hazard: {
          yellow: '#F5C500',
          yellowDeep: '#E0B400',
        },
        ink: {
          black: '#0D0D0D',
          charcoal: '#1A1A1A',
          charcoal2: '#242424',
        },
      },
      fontFamily: {
        display: ['Archivo', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.4)', opacity: '0.7' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        pulseRing: 'pulseRing 2.6s cubic-bezier(0.2,0.6,0.4,1) infinite',
        fadeIn: 'fadeIn 0.2s ease',
      },
    },
  },
  plugins: [],
}
