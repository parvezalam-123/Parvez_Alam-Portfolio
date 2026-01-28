// =====================================================
// THEME CONSTANTS
// =====================================================

export const COLORS = {
    light: {
        primary: '#00c853',
        secondary: '#f29f67',
        tertiary: '#00e676',
        background: '#f5f7fa',
        surface: '#ffffff',
        card: '#ffffff',
        text: {
            primary: '#1a237e',
            secondary: '#37474f',
            muted: '#78909c',
        },
        border: '#e0e0e0',
        shadow: {
            sm: '0 2px 8px rgba(0, 0, 0, 0.08)',
            md: '0 4px 16px rgba(0, 0, 0, 0.12)',
            lg: '0 8px 30px rgba(0, 0, 0, 0.15)',
            xl: '0 12px 35px rgba(0, 200, 83, 0.25)',
        },
    },
    dark: {
        primary: '#00e676',
        secondary: '#ff9800',
        tertiary: '#00c853',
        background: '#0a0e27',
        surface: '#1e1e2f',
        card: '#252538',
        text: {
            primary: '#e0f2f1',
            secondary: '#b0bec5',
            muted: '#78909c',
        },
        border: '#37474f',
        shadow: {
            sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
            md: '0 4px 16px rgba(0, 0, 0, 0.4)',
            lg: '0 8px 30px rgba(0, 0, 0, 0.5)',
            xl: '0 12px 35px rgba(0, 230, 118, 0.35)',
        },
    },
};

export const BREAKPOINTS = {
    xs: '480px',
    sm: '768px',
    md: '1024px',
    lg: '1440px',
    xl: '1920px',
};

export const SPACING = {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
};

export const TYPOGRAPHY = {
    fontFamily: {
        primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        code: 'source-code-pro, Menlo, Monaco, Consolas, monospace',
    },
    fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
    },
    fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
    },
};

export const ANIMATION = {
    duration: {
        fast: '0.15s',
        normal: '0.3s',
        slow: '0.5s',
        slower: '0.8s',
    },
    easing: {
        default: 'cubic-bezier(0.4, 0, 0.2, 1)',
        in: 'cubic-bezier(0.4, 0, 1, 1)',
        out: 'cubic-bezier(0, 0, 0.2, 1)',
        inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
};

export const ZINDEX = {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
};
