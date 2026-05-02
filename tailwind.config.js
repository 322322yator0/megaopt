/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette: industrial trust
        ink: {
          DEFAULT: '#1A1F26',
          900: '#0F1318',
          800: '#1A1F26',
          700: '#2A3038',
          600: '#3A4048'
        },
        cream: {
          DEFAULT: '#F7F4EF',
          50: '#FBFAF7',
          100: '#F7F4EF',
          200: '#F2EEE6',
          300: '#EAE5DB',
          400: '#E5E0D8'
        },
        copper: {
          DEFAULT: '#B8723A',
          50: '#FAF1E8',
          100: '#F2D9BD',
          400: '#C8843E',
          500: '#B8723A',
          600: '#8A5328',
          700: '#6D4220'
        },
        forest: {
          DEFAULT: '#2D4A3E',
          50: '#E6EDE9',
          500: '#2D4A3E',
          600: '#1F3329'
        },
        muted: {
          DEFAULT: '#5A6068',
          400: '#8A8580',
          500: '#5A6068',
          600: '#3F4147'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'display': ['clamp(2.25rem, 4vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }]
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
        xl: '16px'
      },
      maxWidth: {
        container: '1280px'
      }
    }
  },
  plugins: []
};
