'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#F26522',
            light: '#FF8A50',
            dark: '#D45A1E',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#0047CC',
            light: '#3366D6',
            dark: '#003399',
            contrastText: '#FFFFFF',
        },
        background: {
            default: '#FFFFFF',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1D1D1F', // Apple's exact dark grey
            secondary: '#86868B', // Apple's secondary text color
        },
        divider: 'rgba(0,0,0,0.05)',
    },
    typography: {
        fontFamily: '"Plus Jakarta Sans", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',
        h1: {
            fontWeight: 800,
            fontSize: '4.5rem',
            lineHeight: 1.05,
            letterSpacing: '-0.045em',
        },
        h2: {
            fontWeight: 700,
            fontSize: '3rem',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
        },
        h3: {
            fontWeight: 700,
            fontSize: '1.85rem',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
        },
        h4: {
            fontWeight: 600,
            fontSize: '1.25rem',
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
        },
        body1: {
            fontSize: '1.05rem',
            lineHeight: 1.6,
            color: '#86868B',
            fontWeight: 400,
            letterSpacing: '0.01em',
        },
        body2: {
            fontSize: '0.95rem',
            lineHeight: 1.5,
            color: '#86868B',
            letterSpacing: '0.015em',
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: '0.01em',
        },
    },
    shape: {
        borderRadius: 20,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 100,
                    padding: '12px 28px',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    boxShadow: 'none',
                    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)', // Apple-like easing
                    '&:hover': {
                        boxShadow: 'none',
                        transform: 'scale(1.02)', // Subtle scale instead of Y translation
                    },
                },
                containedPrimary: {
                    background: '#F26522',
                    '&:hover': {
                        background: '#E05A1A',
                        boxShadow: '0 4px 14px rgba(242, 101, 34, 0.3)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 24, // Softer radius
                    boxShadow: 'none',
                    border: '1px solid rgba(0,0,0,0.04)',
                    background: '#FFFFFF',
                    transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                    '&:hover': {
                        transform: 'scale(1.01)',
                        // Multi-layered Apple shadow
                        boxShadow: '0 4px 12px rgba(0,0,0,0.02), 0 16px 48px rgba(0,0,0,0.06)',
                        borderColor: 'rgba(0,0,0,0.08)',
                    },
                },
            },
        },
    },
});

export default theme;
