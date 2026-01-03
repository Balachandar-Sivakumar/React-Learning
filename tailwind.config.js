/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        saffron: '#FF9933',
        green: '#138808',
        navy: '#000080',
      },
      screens: {
        sm: '415px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      }
    },
  },
  plugins: [
     require('tailwind-scrollbar-hide')
  ],
};
