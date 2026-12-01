/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: "#2D231E",
        ember: "#C9821E",
        leaf: "#0F9D76",
        oro: {
          50: "#FFFDF7",
          100: "#FFF6E3",
          200: "#FCE8BC",
          300: "#F7D384",
          400: "#EBB84D",
          500: "#D49524",
          600: "#AD7213",
        },
      },
      keyframes: {
        micPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.22)', opacity: '0.72' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        'mic-pulse': 'micPulse 1.1s ease-in-out infinite',
        'float-slow': 'floatSlow 4.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
