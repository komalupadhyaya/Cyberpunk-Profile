/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'grid-move': 'grid-move 20s linear infinite',
        'data-flow': 'data-flow 2s linear infinite',
        'hologram-flicker': 'hologram-flicker 4s ease-in-out infinite',
        'neon-glow': 'neon-glow 2s ease-in-out infinite alternate',
        'circuit-pulse': 'circuit-pulse 3s ease-in-out infinite',
        'power-surge': 'power-surge 3s ease-in-out infinite',
        'scan-line': 'scan-line 3s linear infinite',
        'matrix-rain': 'matrix-rain linear infinite',
        'glitch': 'glitch 2s infinite',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 212, 255, 0.5)',
        'glow-purple': '0 0 20px rgba(179, 71, 217, 0.5)',
        'glow-green': '0 0 20px rgba(0, 255, 136, 0.5)',
        'glow-red': '0 0 20px rgba(255, 51, 102, 0.5)',
        'glow-cyan': '0 0 20px rgba(0, 255, 255, 0.5)',
      },
      colors: {
        'cyber-blue': '#00D4FF',
        'cyber-purple': '#B347D9',
        'cyber-green': '#00FF88',
        'cyber-red': '#FF3366',
        'cyber-cyan': '#00FFFF',
      },
      fontFamily: {
        'cyber': ['Orbitron', 'monospace'],
        'matrix': ['Courier New', 'monospace'],
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
