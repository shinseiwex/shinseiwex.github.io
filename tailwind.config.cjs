module.exports = {
    content: ['./index.html', './about.html', './main.js', './i18n.js'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace']
            },
            colors: {
                darkbg: '#0b0d12',
                surface: 'rgba(17, 24, 39, 0.55)',
                accentCyan: '#38bdf8',
                accentIndigo: '#818cf8'
            }
        }
    }
};
