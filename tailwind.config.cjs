module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5fbf6',
          100: '#ecf7ee',
          500: '#15803D',
        },
        accent: {
          danger: '#DC2626',
          warn: '#D97706'
        },
        bg: {
          warm: '#FAFAF9',
          cream: '#F5F5F4',
          secondary: '#E7E5E4'
        },
        text: {
          primary: '#1C1917',
          secondary: '#57534E'
        },
        border: '#D6D3D1'
      },
      boxShadow: {
        warm: '0 6px 18px rgba(28,25,23,0.06)'
      },
      maxWidth: {
        'content': '1400px'
      },
      borderRadius: {
        lg: '8px'
      }
    }
  },
  plugins: [],
}
