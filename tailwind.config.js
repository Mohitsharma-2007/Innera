/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary palette based on uploaded mockups
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#a67c52', // Main brown from mockup
          600: '#8b6f47',
          700: '#6f5639',
          800: '#583e2a',
          900: '#3d2817',
        },
        olive: {
          50: '#f8faf5',
          100: '#e9f0dc',
          200: '#d4e5b8',
          300: '#b8d293',
          400: '#9aba6f',
          500: '#7ea04b', // Olive green from mockup
          600: '#658338',
          700: '#4d6629',
          800: '#364a1b',
          900: '#1f2e0f',
        },
        sage: {
          50: '#f6f8f6',
          100: '#e8ede8',
          200: '#d1ddd1',
          300: '#a8c5a8', // Sage green from mood tracker
          400: '#85ad85',
          500: '#6a9a6a',
          600: '#537c53',
          700: '#3f5f3f',
          800: '#2c432c',
          900: '#1a281a',
        },
        cream: {
          50: '#fefdfb',
          100: '#fcf9f3',
          200: '#f9f3e9', // Cream background from mockup
          300: '#f5ead6',
          400: '#f0dfc0',
          500: '#e8d4a6',
          600: '#d4b97f',
          700: '#b8995c',
          800: '#8f743b',
          900: '#5c4a24',
        },
        peach: {
          50: '#fef7f3',
          100: '#fdeee5',
          200: '#fbdcc9',
          300: '#f8c3a0', // Soft peach from chat mockup
          400: '#f4a372',
          500: '#ee7f44',
          600: '#d96526',
          700: '#b04e18',
          800: '#853a0f',
          900: '#5a2708',
        },
        // Additional functional colors
        positive: '#7ea04b', // Olive for positive mood
        negative: '#ee7f44', // Peach/orange for negative mood
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(166, 124, 82, 0.05) 0%, rgba(126, 160, 75, 0.05) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'card': '0 4px 16px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'slide-left': 'slideLeft 0.4s ease-out',
        'slide-right': 'slideRight 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        '.glass': {
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        },
        '.glass-dark': {
          background: 'rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}

