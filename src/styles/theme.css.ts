import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    background: '#050915',
    surface: '#0b1224',
    panel: '#0f172a',
    border: '#1e293b',
    accent: '#22d3ee',
    accentSoft: '#0ea5e9',
    text: '#e2e8f0',
    muted: '#94a3b8'
  },
  space: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2.5rem'
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '18px',
    pill: '999px'
  },
  font: {
    body: "'Space Grotesk', 'Manrope', 'Segoe UI Variable', system-ui, -apple-system, sans-serif"
  },
  shadow: {
    soft: '0 18px 45px rgba(8, 15, 35, 0.45)'
  },
  gradient: {
    accent: 'linear-gradient(135deg, #22d3ee 0%, #0ea5e9 50%, #14b8a6 100%)'
  }
});
