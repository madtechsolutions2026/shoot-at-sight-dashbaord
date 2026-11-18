/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF9F6",
        surface: "#FFFFFF",
        gold: {
          DEFAULT: "#C5A46D",
          light: "#F7F2E9",
          hover: "#B6935B",
          dark: "#967844"
        },
        blush: "#EBDCD7",
        charcoal: "#282828",
        'warm-grey': "#85817B",
        'border-luxury': "#EDEAE4",
        sage: {
          DEFAULT: "#7A9A83",
          light: "#EEF3EF"
        },
        coral: {
          DEFAULT: "#D97368",
          light: "#FDF1F0"
        },
        amber: {
          DEFAULT: "#D99B52",
          light: "#FDF6ED"
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.03)',
        'luxury': '0 4px 20px -2px rgba(197, 164, 109, 0.08), 0 2px 6px -1px rgba(40, 40, 40, 0.04)',
      }
    },
  },
  plugins: [],
}
