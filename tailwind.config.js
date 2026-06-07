/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          red:         '#8B1A1A',
          'red-dark':  '#6B1111',
          'red-light': '#1a0808',
          gold:        '#F5A623',
          'gold-dark': '#D4891A',
          'gold-light':'#2a1f08',
        },
        // ── Dark surfaces (default, sin prefijo dark:) ──
        surface: {
          DEFAULT: '#0a0a0a',
          1:       '#111111',
          2:       '#1a1a1a',
          3:       '#242424',
          4:       '#2e2e2e',
          border:        '#2a2a2a',
          'border-soft': '#1f1f1f',
        },
        ink: {
          DEFAULT: '#ffffff',
          muted:   '#a0a0a0',
          subtle:  '#606060',
          ghost:   '#383838',
        },
        // ── Light surfaces (usar con dark: prefix en clases) ──
        light: {
          surface: {
            DEFAULT: '#f8f8f8',
            1:       '#ffffff',
            2:       '#f2f2f2',
            3:       '#e8e8e8',
            4:       '#dedede',
            border:        '#e0e0e0',
            'border-soft': '#ececec',
          },
          ink: {
            DEFAULT: '#0a0a0a',
            muted:   '#404040',
            subtle:  '#707070',
            ghost:   '#b0b0b0',
          },
        },
        primary: {
          DEFAULT: '#8B1A1A',
          hover:   '#6B1111',
          light:   '#1a0808',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'noise':            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
        'gold-gradient':    'linear-gradient(135deg, #F5A623 0%, #D4891A 100%)',
        'red-gradient':     'linear-gradient(135deg, #8B1A1A 0%, #6B1111 100%)',
        'surface-gradient': 'linear-gradient(180deg, #111111 0%, #0a0a0a 100%)',
      },
      boxShadow: {
        'gold-sm':   '0 0 0 1px rgba(245,166,35,0.15), 0 2px 8px rgba(245,166,35,0.08)',
        'gold-md':   '0 0 0 1px rgba(245,166,35,0.2), 0 4px 24px rgba(245,166,35,0.12)',
        'gold-glow': '0 0 32px rgba(245,166,35,0.2)',
        'red-sm':    '0 0 0 1px rgba(139,26,26,0.3), 0 2px 8px rgba(139,26,26,0.15)',
        'red-md':    '0 0 0 1px rgba(139,26,26,0.4), 0 4px 24px rgba(139,26,26,0.25)',
        'red-glow':  '0 0 32px rgba(139,26,26,0.3)',
        'inner-sm':  'inset 0 1px 0 rgba(255,255,255,0.04)',
        'inner-sm-light': 'inset 0 1px 0 rgba(0,0,0,0.04)',
        'luxury':    '0 8px 32px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04)',
        'luxury-lg': '0 24px 64px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.06)',
        'luxury-light':    '0 8px 32px rgba(0,0,0,0.1), 0 1px 0 rgba(255,255,255,0.8)',
        'luxury-lg-light': '0 24px 64px rgba(0,0,0,0.15), 0 1px 0 rgba(255,255,255,0.9)',
      },
      animation: {
        'fade-in':       'fadeIn 0.4s ease forwards',
        'fade-up':       'fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-in-left': 'slideInLeft 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'shimmer':       'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};