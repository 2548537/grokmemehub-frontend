/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enable manual dark mode via class
    theme: {
        extend: {
            colors: {
                primary: '#646cff', // Example primary color
                secondary: '#535bf2',
            }
        },
    },
    plugins: [],
}
