export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        ink: '#25312d',
        moss: '#4f6f52',
        clay: '#a05a3f',
        parchment: '#f5f0e6',
      },
      boxShadow: {
        soft: '0 16px 40px rgb(37 49 45 / 0.12)',
      },
    },
  },
  plugins: [],
};
