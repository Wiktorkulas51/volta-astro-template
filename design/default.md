---
name: Volta
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#e7eaec"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#eef0f1"
  surface-container: "#e2e5e8"
  surface-container-high: "#c8cdd2"
  surface-container-highest: "#8b9198"
  on-surface: "#121417"
  on-surface-variant: "#4a5058"
  outline: "#8b9198"
  outline-variant: "#dde0e4"
  surface-tint: "#1d2125"

  # Semantic Tokens (Volta: grafit + elektryczny żółty)
  primary: "#1d2125"
  accent: "#f2d21b"
  on-primary: "#ffffff"
  primary-container: "#e3e6e9"
  on-primary-container: "#121417"
  secondary: "#121417"
  on-secondary: "#ffffff"
  secondary-container: "#eceef0"
  on-secondary-container: "#15181c"
  tertiary: "#f2d21b"
  on-tertiary: "#121417"
  tertiary-container: "#fbf3c4"
  on-tertiary-container: "#3d3505"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#2563eb"
  on-info: "#ffffff"
  info-container: "#dbeafe"
  on-info-container: "#1e3a8a"
  background: "#ffffff"
  on-background: "#121417"
  
  # Brand Compatibility Tokens (Volta)
  brand-primary: "#1d2125"
  brand-accent: "#f2d21b"
  brand-dark: "#121417"
  brand-light: "#eef0f1"
  brand-cream: "#ffffff"

typography:
  display:
    fontFamily: 'Barlow Condensed, sans-serif'
    fontSize: 48px
    fontWeight: "700"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Barlow Condensed, sans-serif'
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 1.2
  title:
    fontFamily: 'Onest Variable, sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: 'Onest Variable, sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: 'Onest Variable, sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.125rem
  DEFAULT: 0.1875rem
  md: 0.25rem
  lg: 0.25rem
  xl: 0.375rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 0 rgb(21 24 28 / 0.06)"
  strong: "0 2px 4px rgb(21 24 28 / 0.06), 0 24px 48px -20px rgb(21 24 28 / 0.3)"

ui:
  text-on-light: "#15181c"
  text-on-light-subtle: "rgba(21, 24, 28, 0.72)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.005em"
  button-radius: "0.25rem"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: 'Onest Variable, sans-serif'
  heading: 'Barlow Condensed, sans-serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Volta Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional ("nei nawidze czegos takiego").
