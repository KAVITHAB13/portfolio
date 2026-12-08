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
                    primary: 'rgb(var(--bg-primary) / <alpha-value>)',
                    secondary: 'rgb(var(--bg-secondary) / <alpha-value>)',
                    card: 'rgb(var(--bg-card) / <alpha-value>)',
                    'card-hover': 'rgb(var(--bg-card-hover) / <alpha-value>)',
                    glass: 'var(--bg-glass)',
                },
                accent: {
                    violet: 'rgb(var(--accent-violet) / <alpha-value>)',
                    'violet-light': 'rgb(var(--accent-violet-light) / <alpha-value>)',
                    cyan: 'rgb(var(--accent-cyan) / <alpha-value>)',
                    'cyan-light': 'rgb(var(--accent-cyan-light) / <alpha-value>)',
                },
                text: {
                    primary: 'rgb(var(--text-primary) / <alpha-value>)',
                    secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
                    muted: 'rgb(var(--text-muted) / <alpha-value>)',
                },
                border: {
                    subtle: 'var(--border-subtle)',
                    accent: 'var(--border-accent)',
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
                'card': 'var(--shadow-card)',
                'glow': 'var(--shadow-glow)',
                'cyan': 'var(--shadow-cyan)',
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
