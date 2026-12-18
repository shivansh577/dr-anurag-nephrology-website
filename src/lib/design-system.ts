/**
 * Design System for Nephrology Website
 * Premium healthcare brand identity
 * Colors: Navy #102C3C, Emerald #16876A, Mint #E7F5EF, White #FFFFFF, Light Grey #F5F7F7, Charcoal #333333
 * Typography: Inter - clean, readable, professional
 */

// Color tokens
export const colors = {
  navy: "#102C3C",
  emerald: "#16876A",
  mint: "#E7F5EF",
  white: "#FFFFFF",
  lightGrey: "#F5F7F7",
  charcoal: "#333333",
  charcoalLight: "#666666",
  subtitleGrey: "#888888",
  borderGrey: "#E2E8E8",
  feedbackSuccess: "#22C55E",
  feedbackWarning: "#F59E0B",
  feedbackError: "#EF4444",
} as const

// Typography scale
export const typography = {
  h1: {
    fontSize: "4xl", // 32px
    fontWeight: 800 as const,
    lineHeight: "1.1",
  },
  h2: {
    fontSize: "3xl", // 24px
    fontWeight: 700 as const,
    lineHeight: "1.2",
  },
  h3: {
    fontSize: "2xl", // 20px
    fontWeight: 600 as const,
    lineHeight: "1.3",
  },
  body: {
    fontSize: ["1rem", "1.5rem"], // responsive: 16px on mobile, 18px on larger screens
    lineHeight: 1.6,
    fontWeight: 400 as const,
  },
  bodySmall: {
    fontSize: ["0.875rem", "1.25rem"],
    lineHeight: 1.5,
    fontWeight: 400 as const,
  },
  button: {
    fontWeight: 600 as const,
    textTransform: "none" as const,
  },
}

// Spacing scale
export const spacing = {
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.5rem",
  6: "2rem",
  8: "3rem",
  10: "4rem",
  12: "6rem",
  16: "8rem",
  20: "10rem",
  24: "12rem",
}

// Border radius
export const radius = {
  sm: "0.125rem",
  md: "0.375rem",
  lg: "0.5rem",
  full: "9999px",
}

// Shadow
export const shadows = {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  neon: "0 0 30px rgba(22, 135, 106, 0.15)",
}

// Transition
export const transitions = {
  fast: "all 0.2s ease-in-out",
  medium: "all 0.3s ease-in-out",
  slow: "all 0.5s ease-in-out",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
}

// Z-index
export const zIndex = {
  header: 100,
  section: 1,
  modal: 1000,
  tooltip: 100,
}