/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: '#0B3D5D',
                teal: '#5DADE2',
                gold: '#D4AF37',
                midnight: '#081f2e',
                cloudWhite: '#FAF9F6',
                slateGrey: '#6B7280',
                /* Temporary legacy colors to prevent breaking other sections while redesigning hero */
                void: '#0A0A14',
                graphite: '#18181B',
                ghost: '#F0EFF4',
                plasma: '#7B61FF',
            },
            fontFamily: {
                heading: ['"Space Grotesk"', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '3rem',
            },
            transitionTimingFunction: {
                'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }
        },
    },
    plugins: [],
}
