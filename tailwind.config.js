/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                heading: ['"Outfit"', 'sans-serif'],
                tech: ['"Syncopate"', 'sans-serif'],
            },
            colors: {
                background: '#0a0a0a',
                foreground: '#ededed',
                primary: {
                    DEFAULT: '#3b82f6',
                    foreground: '#ffffff',
                },
                secondary: {
                    DEFAULT: '#1e293b',
                    foreground: '#94a3b8',
                },
                accent: {
                    DEFAULT: '#8b5cf6', // Violet neon
                    cyan: '#06b6d4',   // Cyan neon
                },
                muted: {
                    DEFAULT: '#171717',
                    foreground: '#737373',
                },
                card: {
                    DEFAULT: '#171717',
                    foreground: '#ededed',
                },
                border: '#262626',
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px #3b82f6, 0 0 10px #3b82f6' },
                    '100%': { boxShadow: '0 0 10px #8b5cf6, 0 0 20px #8b5cf6' },
                }
            }
        },
    },
    plugins: [],
}
