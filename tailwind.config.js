/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        arctic: {
          slate: '#58788B',     // Fundo principal azul acinzentado
          ice: '#B9D2E1',       // Fundo claro azul gelo
          dark: '#172A35',      // Fundo escuro
          coldwhite: '#F2F7F9', // Branco frio
          textmain: '#F7FAFC',  // Texto principal
          textdark: '#17242C',  // Texto escuro
          deepblue: '#294F66',  // Azul profundo para detalhes
          greyblue: '#829EAE',  // Cinza azulado
        }
      },
      fontFamily: {
        condensed: ['"Bebas Neue"', '"Oswald"', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Bebas Neue"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest: '0.2em',
        ultra: '0.35em',
      },
      boxShadow: {
        'ice-glow': '0 0 25px rgba(185, 210, 225, 0.15)',
        'dark-glow': '0 10px 30px rgba(23, 42, 53, 0.4)',
      }
    },
  },
  plugins: [],
}
