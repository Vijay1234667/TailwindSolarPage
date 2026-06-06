/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./dist/*.{html,js}","./node_modules/tw-elements/js/*.js"],
  theme: {
    extend: {
      screens: {
        'ab': {'min': '300px', 'max': '639px'},
      },
    },
  },
  plugins: [require("./node_modules/tw-elements/plugin.cjs")],
}

