/**
 * Design Tokens
 * Auto-extracted from Figma file
 */

// ============================================
// COLORS
// ============================================

export const colors = {
  light: {
    50: '#F9F9F9',
    200: '#E5E5EA',
    300: '#D1D1D6',
    700: '#48484A',
    900: '#2C2C2E',
  },
  dark: {
    200: '#2C2C2E',
  },
} as const;

// ============================================
// TYPOGRAPHY
// ============================================

export const fontFamily = {
  display: 'Epilogue',
  body: 'SF Pro',
} as const;

export const fontWeight = {
  regular: 400,
  semibold: 590,
  bold: 700,
} as const;

export const fontSize = {
  display: {
    display: 30,
  },
  body: {
    sm: 15,
  },
  heading: {
    h1: 24,
  },
} as const;

export const lineHeight = {
  display: {
    display: 40,
  },
  body: {
    sm: 20,
  },
  heading: {
    h1: 30,
  },
} as const;

// Composite typography styles
export const typography = {
  display: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.display.display,
    fontWeight: fontWeight.bold,
    lineHeight: `${lineHeight.display.display}px`,
  },
  'body/sm': {
    fontFamily: fontFamily.body,
    fontSize: fontSize.body.sm,
    fontWeight: fontWeight.semibold,
    lineHeight: `${lineHeight.body.sm}px`,
    letterSpacing: 0,
  },
  'heading/h1': {
    fontFamily: fontFamily.body,
    fontSize: fontSize.heading.h1,
    fontWeight: fontWeight.semibold,
    lineHeight: `${lineHeight.heading.h1}px`,
    letterSpacing: -0.25,
  },
} as const;

// ============================================
// SPACING
// ============================================

export const spacing = {
  none: 0,
  'sp-4': 4,
  'sp-8': 8,
  'sp-12': 12,
  'sp-16': 16,
  'sp-32': 32,
  'sp-80': 80,
} as const;

// ============================================
// BORDER RADIUS
// ============================================

export const radius = {
  'rd-12': 12,
  'rd-16': 16,
  'rd-80': 80,
} as const;

// ============================================
// EFFECTS
// ============================================

export const effects = {
  blurAndShadow: {
    backgroundBlur: 42,
    innerShadow1: {
      color: 'rgba(255, 255, 255, 0.1)',
      offset: { x: 5, y: 5 },
      radius: 4,
      spread: 0,
    },
    innerShadow2: {
      color: 'rgba(255, 255, 255, 0.02)',
      offset: { x: -5, y: -5 },
      radius: 250,
      spread: 0,
    },
  },
} as const;

// CSS Box Shadow helper
export const boxShadow = {
  blurAndShadow: `
    inset 5px 5px 4px 0px rgba(255, 255, 255, 0.1),
    inset -5px -5px 250px 0px rgba(255, 255, 255, 0.02)
  `.trim(),
} as const;

// ============================================
// CSS CUSTOM PROPERTIES (for use in globals.css)
// ============================================

export const cssVariables = `
  :root {
    /* Colors - Light */
    --color-light-50: ${colors.light[50]};
    --color-light-200: ${colors.light[200]};
    --color-light-300: ${colors.light[300]};
    --color-light-700: ${colors.light[700]};
    --color-light-900: ${colors.light[900]};
    
    /* Colors - Dark */
    --color-dark-200: ${colors.dark[200]};
    
    /* Font Family */
    --font-display: '${fontFamily.display}', sans-serif;
    --font-body: '${fontFamily.body}', -apple-system, BlinkMacSystemFont, sans-serif;
    
    /* Font Size */
    --font-size-display: ${fontSize.display.display}px;
    --font-size-body-sm: ${fontSize.body.sm}px;
    --font-size-heading-h1: ${fontSize.heading.h1}px;
    
    /* Line Height */
    --line-height-display: ${lineHeight.display.display}px;
    --line-height-body-sm: ${lineHeight.body.sm}px;
    --line-height-heading-h1: ${lineHeight.heading.h1}px;
    
    /* Spacing */
    --spacing-none: ${spacing.none}px;
    --spacing-4: ${spacing['sp-4']}px;
    --spacing-8: ${spacing['sp-8']}px;
    --spacing-12: ${spacing['sp-12']}px;
    --spacing-16: ${spacing['sp-16']}px;
    --spacing-32: ${spacing['sp-32']}px;
    --spacing-80: ${spacing['sp-80']}px;
    
    /* Border Radius */
    --radius-12: ${radius['rd-12']}px;
    --radius-16: ${radius['rd-16']}px;
    --radius-80: ${radius['rd-80']}px;
    
    /* Effects */
    --blur-background: ${effects.blurAndShadow.backgroundBlur}px;
    --shadow-blur-and-shadow: ${boxShadow.blurAndShadow};
  }
`;

// ============================================
// TYPE EXPORTS
// ============================================

export type ColorLight = keyof typeof colors.light;
export type ColorDark = keyof typeof colors.dark;
export type FontFamily = keyof typeof fontFamily;
export type FontWeight = keyof typeof fontWeight;
export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radius;
export type Typography = keyof typeof typography;

