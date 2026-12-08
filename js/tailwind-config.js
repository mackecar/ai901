tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                azure: {
                    50: '#f0f7ff',
                    100: '#e0effe',
                    200: '#bae0fd',
                    500: '#0078d4', // Microsoft Azure Primary Blue
                    600: '#106ebe',
                    700: '#005a9e',
                    800: '#004578',
                    900: '#002050', // Deep Navy
                },
                fluent: {
                    bg: '#f5f7fa',
                    surface: '#ffffff',
                    border: '#e1dfdd',
                    text: '#242424',
                    muted: '#616161'
                }
            }
        }
    }
}
