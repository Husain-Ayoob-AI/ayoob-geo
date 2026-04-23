import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#050510',
        'void-light': '#0a0a1f',
        'earth-ancient': '#8B4513',
        'earth-classical': '#C4832A',
        'earth-medieval': '#6B7C5E',
        'earth-renaissance': '#7C5CBF',
        'earth-industrial': '#4A6D8C',
        'earth-modern': '#2E8B57',
        'earth-contemporary': '#00F0FF',
      },
      fontFamily: {
        clash: ['Clash Display', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'time-warp': 'timeWarp 1.5s ease-in-out',
        'region-pulse': 'regionPulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        timeWarp: {
          '0%': { opacity: '0', filter: 'blur(0px)' },
          '50%': { opacity: '1', filter: 'blur(8px)' },
          '100%': { opacity: '0', filter: 'blur(0px)' },
        },
        regionPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}

export default config
