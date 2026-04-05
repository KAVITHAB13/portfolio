/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: {
                    primary: '#080b14',
                    secondary: '#0d1117',
                    card: '#111827',
                    'card-hover': '#1a2332',
                    glass: 'rgba(17,24,39,0.6)',
                },
                accent: {
                    violet: '#7c3aed',
                    'violet-light': '#a78bfa',
                    cyan: '#06b6d4',
                    'cyan-light': '#67e8f9',
                },
                text: {
                    primary: '#f1f5f9',
                    secondary: '#94a3b8',
                    muted: '#64748b',
                },
                border: {
                    subtle: 'rgba(255,255,255,0.06)',
                    accent: 'rgba(124,58,237,0.3)',
                }
            },
            backgroundImage: {
                'accent-gradient': 'linear-gradient(135deg,#7c3aed,#06b6d4)',
                'accent-gradient-hover': 'linear-gradient(135deg,#6d28d9,#0891b2)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'Inter', 'sans-serif'],
            },
            boxShadow: {
                'card': '0 4px 24px rgba(0,0,0,0.4)',
                'glow': '0 0 40px rgba(124,58,237,0.15)',
                'cyan': '0 0 30px rgba(6,182,212,0.15)',
            },
            animation: {
                'pulse-glow': 'pulse-glow 2s infinite',
                'float-up': 'float-up 15s linear infinite',
                'rotate-cw': 'rotate-cw 20s linear infinite',
                'rotate-ccw': 'rotate-ccw 15s linear infinite',
                'blob': 'blob-animate 8s ease-in-out infinite alternate',
            },
            keyframes: {
                'pulse-glow': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(124,58,237,0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(124,58,237,0.6)' },
                },
                'float-up': {
                    '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0' },
                    '10%': { opacity: '0.6' },
                    '90%': { opacity: '0.2' },
                    '100%': { transform: 'translateY(-120vh) rotate(720deg)', opacity: '0' },
                },
                'rotate-cw': {
                    'from': { transform: 'rotate(0)' },
                    'to': { transform: 'rotate(360deg)' },
                },
                'rotate-ccw': {
                    'from': { transform: 'rotate(0)' },
                    'to': { transform: 'rotate(-360deg)' },
                },
                'blob-animate': {
                    '0%': { borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
                    '100%': { borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%' },
                }
            }
        },
    },
    plugins: [],
}
