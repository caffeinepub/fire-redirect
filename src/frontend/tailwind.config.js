import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                'fire-orange': 'oklch(var(--fire-orange) / <alpha-value>)',
                'fire-yellow': 'oklch(var(--fire-yellow) / <alpha-value>)',
                'fire-dark': 'oklch(var(--fire-dark) / <alpha-value>)',
                'fire-glow': 'oklch(var(--fire-glow) / <alpha-value>)'
            },
            fontFamily: {
                sans: ['Rajdhani', 'sans-serif'],
                display: ['Bebas Neue', 'sans-serif']
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                'fire-glow': '0 0 20px oklch(var(--fire-orange) / 0.5), 0 0 40px oklch(var(--fire-orange) / 0.3)',
                'fire-glow-lg': '0 0 30px oklch(var(--fire-orange) / 0.6), 0 0 60px oklch(var(--fire-orange) / 0.4), 0 0 90px oklch(var(--fire-orange) / 0.2)'
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
                    '50%': { opacity: '0.8', filter: 'brightness(1.2)' }
                },
                'fire-flicker': {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '25%': { opacity: '0.9', transform: 'scale(1.02)' },
                    '50%': { opacity: '1', transform: 'scale(0.98)' },
                    '75%': { opacity: '0.95', transform: 'scale(1.01)' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'fire-flicker': 'fire-flicker 1.5s ease-in-out infinite'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
