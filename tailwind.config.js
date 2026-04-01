/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./js/**/*.js",
    ],
    theme: {
        extend: {
            colors: {
                'netflix-red': '#E50914',
                'netflix-red-dark': '#B20710',
                'slate-dark': '#0f172a',
                'card-dark': '#1e293b',
            },
            fontFamily: {
                'sans': ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
            },
            keyframes: {
                'pulse-glow': {
                    '0%, 100%': { boxShadow: '0 0 5px rgba(255, 215, 0, 0.5)' },
                    '50%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.8)' },
                },
            },
        },
    },
    plugins: [],
}
