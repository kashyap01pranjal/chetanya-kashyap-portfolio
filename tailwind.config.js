/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dev: {
          bg: "#070A0F",
          secondary: "#0B1018",
          tertiary: "#0E1520",
          surface: "#0E1520",
          surfaceHover: "#131C2B",
          surfaceElevated: "#152030",
          border: "rgba(0, 229, 255, 0.18)",
          borderActive: "rgba(0, 229, 255, 0.45)",
          cyan: "#00E5FF",
          blue: "#4D7CFE",
          green: "#00FF9C",
          yellow: "#FFB84D",
          amber: "#FFB84D",
          red: "#FF5C7A",
          textPrimary: "#EAF2FF",
          textSecondary: "#8EA3BD",
          textMuted: "#52657D"
        },
        studio: {
          bg: "#070A0F",
          card: "#0E1520",
          border: "rgba(0, 229, 255, 0.18)",
          blue: "#00E5FF",
          blueHover: "#00B4D8",
          violet: "#4D7CFE",
          purple: "#4D7CFE",
          dark: "#EAF2FF",
          muted: "#8EA3BD",
          softBg: "#0E1520",
          emerald: "#00FF9C"
        }
      },
      fontFamily: {
        sans: ['"Inter"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
        'float-soft': 'floatSoft 4s infinite ease-in-out',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      boxShadow: {
        'dev-glow': '0 0 25px -3px rgba(0, 229, 255, 0.25), 0 0 10px rgba(0, 255, 156, 0.15)',
        'dev-cyan': '0 0 20px -3px rgba(0, 229, 255, 0.3)',
        'studio-soft': '0 10px 30px -5px rgba(0, 229, 255, 0.15), 0 4px 12px rgba(0, 0, 0, 0.6)',
        'studio-hover': '0 20px 40px -10px rgba(0, 255, 156, 0.25)',
      }
    },
  },
  plugins: [],
}
