/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    `./src/pages/**/*.{js,jsx,ts,tsx}`,
    `./src/components/**/*.{js,jsx,ts,tsx}`,
  ],
  darkMode: ['class', '[data-mode="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#38bdf8'
        },
        secondary: {
          DEFAULT: '#F0F9FE'
        },
        background: {
          DEFAULT: '#FFFFFF',
          dark: '#1F2222',
          light: '#F6F6F2'
        },
        border: {
          DEFAULT: '#e5e7eb',
          dark: '#3f4344',
        },
      },
      animation: {
        "slide-left": "slide-left 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both",
        "slide-out-right": "slide-out-right 0.5s cubic-bezier(0.550, 0.085, 0.680, 0.530) both",
        "slide-bottom": "slide-bottom 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940)   both",
        "slide-out-top": "slide-out-top 0.5s cubic-bezier(0.550, 0.085, 0.680, 0.530)   both",
        "fade-in": "fade-in 1s cubic-bezier(0.390, 0.575, 0.565, 1.000) both",
        "fade-out": "fade-out 0.5s ease both"
      },
      keyframes: {
          "slide-left": {
              "0%": {
                  transform: "translateX(100px)"
              },
              to: {
                  transform: "translateX(0)"
              }
          },
          "slide-out-right": {
            "0%": {
                transform: "translateX(0)",
                opacity: "1"
            },
            to: {
                transform: "translateX(1000px)",
                opacity: "0"
            }
          },
          "slide-bottom": {
            "0%": {
              opacity: "0",
              transform: "translateY(-50px)",
              maxHeight: "0"
            },
            to: {
              opacity: "1",
              transform: "translateY(0)",
              maxHeight: "100vh"
            }
          },
          "slide-out-top": {
            "0%": {
                transform: "translateY(0)",
                opacity: "1",
                maxHeight: "100vh"
            },
            to: {
                transform: "translateY(-100px)",
                opacity: "0",
                maxHeight: "0"
            }
          },
          "fade-in": {
            "0%": {
                opacity: "0"
            },
            to: {
                opacity: "1"
            }
          },
          "fade-out": {
            "0%": {
                opacity: "1"
            },
            to: {
                opacity: "0"
            },
        }
      }
    },
  },
  plugins: [],
}
