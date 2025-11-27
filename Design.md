# Design System Specifications

This document serves as the reference for the application's design system, inspired by a premium, dark-mode aesthetic.

## 1. Color Palette

### Backgrounds
-   **Primary Background**: Linear Gradient
    -   Start: `#000000` (Pure Black)
    -   Mid: `#1a1a1a` (Dark Grey)
    -   End: `#000000` (Pure Black)
    -   Direction: Diagonal (Top-Left to Bottom-Right)
-   **Surface/Card Background**: `rgba(255, 255, 255, 0.08)` (8% White transparency)

### Accents
-   **Primary Brand Color**: `#4ADE80` (Vibrant Green)
-   **Gradient Accent**: `#4ADE80` to `#22c55e`

### Typography Colors
-   **Primary Text**: `#FFFFFF` (White)
-   **Secondary Text**: `#aaaaaa` (Light Grey)
-   **Placeholder Text**: `#666666` (Darker Grey)
-   **Error Text**: `#ff4d4d` (Soft Red)

## 2. Typography

-   **Headings**: Bold weight, large size (32px+).
-   **Body**: Regular weight, medium size (16px).
-   **Labels**: Semi-bold, small size (14px).

## 3. UI Components

### Inputs (`PremiumInput`)
-   **Background**: `rgba(255, 255, 255, 0.08)`
-   **Border**: 1px solid `rgba(255, 255, 255, 0.1)`
-   **Border Radius**: `16px`
-   **Padding**: `16px`
-   **Text Color**: White
-   **Label**: White, positioned above input.

### Buttons (`PremiumButton`)

#### Primary Button
-   **Background**: Linear Gradient (`#4ADE80` -> `#22c55e`)
-   **Text Color**: Black (`#000000`)
-   **Border Radius**: `16px`
-   **Height/Padding**: `~50px` / `16px` vertical
-   **Weight**: Bold

#### Secondary Button
-   **Background**: `rgba(255, 255, 255, 0.1)`
-   **Border**: 1px solid `rgba(255, 255, 255, 0.2)`
-   **Text Color**: White
-   **Border Radius**: `16px`

### Cards
-   **Background**: `rgba(255, 255, 255, 0.08)`
-   **Border**: 1px solid `rgba(255, 255, 255, 0.1)`
-   **Border Radius**: `24px`
-   **Padding**: `24px`

## 4. Layout & Spacing

-   **Screen Padding**: `24px` horizontal.
-   **Element Spacing**: `20px` vertical margin between major blocks.
-   **Safe Area**: All screens must respect safe area boundaries (notch/home indicator).

## 5. Visual Effects

-   **Transparency**: Heavy use of semi-transparent backgrounds to create depth against the dark gradient.
-   **Borders**: Subtle, low-opacity white borders to define edges without being harsh.
-   **Glassmorphism**: The combination of transparency and subtle borders mimics a glass-like effect.
