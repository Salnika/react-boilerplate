import { globalStyle, style } from '@vanilla-extract/css';

import { vars } from './theme.css';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box'
});

globalStyle('body', {
  margin: 0,
  minHeight: '100vh',
  backgroundColor: vars.color.background,
  backgroundImage:
    'radial-gradient(120% 100% at 10% 10%, rgba(34, 211, 238, 0.14), transparent), radial-gradient(100% 80% at 90% 0%, rgba(14, 165, 233, 0.18), transparent)',
  color: vars.color.text,
  fontFamily: vars.font.body,
  lineHeight: 1.5,
  letterSpacing: '-0.01em',
  WebkitFontSmoothing: 'antialiased'
});

globalStyle('#root', {
  minHeight: '100vh'
});

globalStyle('button', {
  fontFamily: vars.font.body
});

globalStyle('::selection', {
  backgroundColor: 'rgba(34, 211, 238, 0.35)',
  color: vars.color.text
});

export const app = style({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: vars.space.xl
});

export const panel = style({
  width: 'min(640px, 100%)',
  background: `linear-gradient(135deg, ${vars.color.panel}, #0b132b)`,
  borderRadius: vars.radius.lg,
  border: `1px solid ${vars.color.border}`,
  boxShadow: vars.shadow.soft,
  padding: vars.space.lg
});

export const tag = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.xs,
  padding: `${vars.space.xs} ${vars.space.sm}`,
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.border}`,
  color: vars.color.accent,
  background: 'rgba(34, 211, 238, 0.08)',
  fontWeight: 700,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  fontSize: '0.75rem'
});

export const heading = style({
  fontSize: '1.9rem',
  margin: `${vars.space.md} 0 ${vars.space.sm}`,
  letterSpacing: '-0.025em'
});

export const description = style({
  margin: 0,
  color: vars.color.muted,
  maxWidth: '46ch'
});

export const counterWrapper = style({
  marginTop: vars.space.lg,
  padding: `${vars.space.md} ${vars.space.md}`,
  borderRadius: vars.radius.md,
  border: `1px solid ${vars.color.border}`,
  background:
    'linear-gradient(120deg, rgba(14, 165, 233, 0.08), rgba(34, 211, 238, 0.04) 60%, rgba(14, 165, 233, 0.06))'
});

export const counterLabel = style({
  color: vars.color.muted,
  margin: `0 0 ${vars.space.xs}`,
  fontSize: '0.9rem'
});

export const counterValue = style({
  fontSize: '3rem',
  fontWeight: 700,
  margin: 0,
  color: vars.color.text
});

export const controls = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: vars.space.sm,
  marginTop: vars.space.md
});

const buttonBase = style({
  borderRadius: vars.radius.md,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: 'rgba(255, 255, 255, 0.02)',
  color: vars.color.text,
  padding: `${vars.space.sm} ${vars.space.md}`,
  fontWeight: 700,
  cursor: 'pointer',
  transition: 'transform 160ms ease, box-shadow 160ms ease, background-color 160ms ease, border-color 160ms ease',
  selectors: {
    '&:hover': {
      transform: 'translateY(-1px)',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderColor: vars.color.accent
    },
    '&:active': {
      transform: 'translateY(0)'
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '2px'
    }
  }
});

export const ghostButton = style([
  buttonBase,
  {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    color: vars.color.text
  }
]);

export const resetButton = style([
  buttonBase,
  {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    color: vars.color.muted
  }
]);

export const primaryButton = style([
  buttonBase,
  {
    background: vars.gradient.accent,
    color: '#041322',
    borderColor: 'transparent',
    boxShadow: '0 12px 30px rgba(34, 211, 238, 0.35)',
    selectors: {
      '&:hover': {
        boxShadow: '0 16px 36px rgba(14, 165, 233, 0.45)'
      }
    }
  }
]);
