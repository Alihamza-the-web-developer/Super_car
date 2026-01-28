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
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        'primary-black': 'hsl(var(--primary-black))',
        'charcoal': 'hsl(var(--charcoal))',
        'luxury-gold': 'hsl(var(--luxury-gold))',
        'light-gray': 'hsl(var(--light-gray))',
        'medium-gray': 'hsl(var(--medium-gray))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
}
