import { createTheme } from '@mui/material';

/**
 * Design tokens (forest palette). Contrast (measured): primary #1F6F54 is 6.1:1 with white and
 * 5.6:1 on the #F4F7F2 background; text.secondary #4A5F54 is 6.4:1 on it; the outline colour
 * #7C9A8B is 3.1:1 on white (non-text UI). The amber accent is decorative, never text.
 */
export const tokens = {
  cream: '#F4F7F2',
  surface: '#FFFFFF',
  track: '#DCE7DF',
  hairline: '#E1EAE3',
  tint: '#DCEBE2',
  ink: '#10231A',
  inkSoft: '#4A5F54',
  primary: '#1F6F54',
  primaryDark: '#0E3A2B',
  accent: '#E9A23B',
  accentSoft: '#F3C26B',
  outline: '#7C9A8B',
  shadowSm: '0 1px 2px rgba(16,35,26,0.06), 0 2px 8px rgba(16,35,26,0.06)',
  shadowMd: '0 2px 4px rgba(16,35,26,0.06), 0 8px 24px rgba(16,35,26,0.12)',
} as const;

const display = '"Fraunces", Georgia, "Times New Roman", serif';
const body = '"Inter", "Roboto", system-ui, -apple-system, "Segoe UI", sans-serif';

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: tokens.primary, dark: tokens.primaryDark, light: '#3F9A7A', contrastText: '#FFFFFF' },
    secondary: { main: '#E9A23B' },
    background: { default: tokens.cream, paper: tokens.surface },
    text: { primary: tokens.ink, secondary: tokens.inkSoft },
    success: { main: '#2E7D32' },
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
        outlined: { borderColor: tokens.outline, '&:hover': { borderColor: tokens.primary, backgroundColor: tokens.tint } },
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
        notchedOutline: { borderColor: tokens.outline },
      },
    },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 24 } } },
    MuiFab: { styleOverrides: { root: { boxShadow: '0 6px 16px rgba(31,111,84,0.35)' } } },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 999, backgroundColor: tokens.track } } },
    MuiBottomNavigation: { styleOverrides: { root: { backgroundColor: 'transparent' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
});
