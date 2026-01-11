/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'float-medium': 'float-medium 4s ease-in-out infinite',
        'float-fast': 'float-fast 3s ease-in-out infinite',
        'cube-rotate': 'cube-rotate 8s linear infinite',
        'cube-rotate-reverse': 'cube-rotate-reverse 10s linear infinite',
        'float-tech': 'float-tech 4s ease-in-out infinite',
        'float-tech-reverse': 'float-tech-reverse 5s ease-in-out infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        'spin-reverse': 'spin-reverse 6s linear infinite',
        'gradient-x': 'gradient-x 3s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(-3deg)' },
        },
        'float-fast': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(8deg)' },
        },
        'cube-rotate': {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' },
          '33%': { transform: 'rotateX(180deg) rotateY(0deg) rotateZ(90deg)' },
          '66%': { transform: 'rotateX(180deg) rotateY(180deg) rotateZ(180deg)' },
          '100%': { transform: 'rotateX(360deg) rotateY(360deg) rotateZ(270deg)' },
        },
        'cube-rotate-reverse': {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' },
          '33%': { transform: 'rotateX(-120deg) rotateY(90deg) rotateZ(-90deg)' },
          '66%': { transform: 'rotateX(-240deg) rotateY(180deg) rotateZ(-180deg)' },
          '100%': { transform: 'rotateX(-360deg) rotateY(270deg) rotateZ(-270deg)' },
        },
        'float-tech': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg) scale(1)' },
          '25%': { transform: 'translateY(-5px) rotate(5deg) scale(1.1)' },
          '50%': { transform: 'translateY(-10px) rotate(0deg) scale(1)' },
          '75%': { transform: 'translateY(-5px) rotate(-5deg) scale(1.1)' },
        },
        'float-tech-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg) scale(1)' },
          '25%': { transform: 'translateY(5px) rotate(-5deg) scale(0.9)' },
          '50%': { transform: 'translateY(10px) rotate(0deg) scale(1)' },
          '75%': { transform: 'translateY(5px) rotate(5deg) scale(0.9)' },
        },
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          'from': { transform: 'rotate(360deg)' },
          'to': { transform: 'rotate(0deg)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}