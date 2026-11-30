import { createTheme } from '@mui/material';

/**
 * Design tokens. Contrast (measured): primary #B5501A is 5.1:1 on white / 4.8:1 on the cream
 * background; text.secondary #6B4F32 is 7.2:1 on cream. The old brand orange #E07940 is only
 * 3.0:1 with white, so it is decoration-only (never used for text or button fills).
 */
export const tokens = {
  cream: '#FFF8F2',
  surface: '#FFFFFF',
  track: '#F1E1D1',
  hairline: '#EFDFCE',
  tint: '#FBE6D6',
  ink: '#2D1600',
  inkSoft: '#6B4F32',
  primary: '#B5501A',
  primaryDark: '#8A3A10',
  shadowSm: '0 1px 2px rgba(80,40,0,0.06), 0 2px 8px rgba(80,40,0,0.06)',
  shadowMd: '0 2px 4px rgba(80,40,0,0.06), 0 8px 24px rgba(80,40,0,0.10)',
} as const;

const display = '"Fraunces", Georgia, "Times New Roman", serif';
const body = '"Inter", "Roboto", system-ui, -apple-system, "Segoe UI", sans-serif';

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: tokens.primary, dark: tokens.primaryDark, light: '#D9733A', contrastText: '#FFFFFF' },
    secondary: { main: '#F4A261' },
    background: { default: tokens.cream, paper: tokens.surface },
    text: { primary: tokens.ink, secondary: tokens.inkSoft },
    success: { main: '#3F6B25' },
    error: { main: '#B3380A' },
    divider: tokens.hairline,
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 700, letterSpacing: '-0.015em' },
    h2: { fontFamily: display, fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontFamily: display, fontWeight: 600 },
    h4: { fontFamily: display, fontWeight: 600 },
    h5: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.005em' },
    h6: { fontFamily: display, fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale', textRendering: 'optimizeLegibility' },
        // Visible keyboard focus everywhere (MUI's default ripple-only focus is easy to miss).
        ':focus-visible': { outline: `2px solid ${tokens.ink}`, outlineOffset: 2 },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': { animationDuration: '0.01ms !important', animationIterationCount: '1 !important', transitionDuration: '0.01ms !important', scrollBehavior: 'auto !important' },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 44, paddingInline: 20 },
        sizeSmall: { minHeight: 36 },
        outlined: { borderColor: '#C9AE95', '&:hover': { borderColor: tokens.primary, backgroundColor: tokens.tint } },
      },
    },
    MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 20, boxShadow: tokens.shadowSm, border: `1px solid ${tokens.hairline}` },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: 999, fontWeight: 500 } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 14, backgroundColor: tokens.surface },
        notchedOutline: { borderColor: '#C9AE95' },
      },
    },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 24 } } },
    MuiFab: { styleOverrides: { root: { boxShadow: '0 6px 16px rgba(181,80,26,0.35)' } } },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 999, backgroundColor: tokens.track } } },
    MuiBottomNavigation: { styleOverrides: { root: { backgroundColor: 'transparent' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
});
