/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        panas: {
          primary: '#2563eb',
          'primary-dark': '#1d4ed8',
          'primary-light': '#3b82f6',
          secondary: '#7c3aed',
          'secondary-dark': '#6d28d9',
          'secondary-light': '#8b5cf6',
          accent: '#06b6d4',
          'accent-dark': '#0891b2',
          'accent-light': '#22d3ee',
          success: '#10b981',
          'success-dark': '#059669',
          'success-light': '#34d399',
          warning: '#f59e0b',
          'warning-dark': '#d97706',
          'warning-light': '#fbbf24',
          error: '#ef4444',
          'error-dark': '#dc2626',
          'error-light': '#f87171',
          gray: {
            50: '#f9fafb',
            100: '#f3f4f6',
            200: '#e5e7eb',
            300: '#d1d5db',
            400: '#9ca3af',
            500: '#6b7280',
            600: '#4b5563',
            700: '#374151',
            800: '#1f2937',
            900: '#111827',
          }
        },
        solana: {
          primary: '#9945ff',
          secondary: '#14f195',
        },
        algorand: {
          primary: '#000000',
          secondary: '#00d4ff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
      },
      boxShadow: {
        'panas-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'panas': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'panas-md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'panas-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'panas-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        'panas-sm': '0.375rem',
        'panas': '0.5rem',
        'panas-md': '0.75rem',
        'panas-lg': '1rem',
        'panas-xl': '1.5rem',
      },
      spacing: {
        'panas-xs': '0.25rem',
        'panas-sm': '0.5rem',
        'panas': '1rem',
        'panas-md': '1.5rem',
        'panas-lg': '2rem',
        'panas-xl': '3rem',
        'panas-2xl': '4rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'panas-gradient-primary': 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
        'panas-gradient-success': 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
        'panas-gradient-warning': 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
        'panas-gradient-error': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        'solana-gradient': 'linear-gradient(135deg, #9945ff 0%, #14f195 100%)',
        'algorand-gradient': 'linear-gradient(135deg, #000000 0%, #00d4ff 100%)',
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
  darkMode: 'class',
}
