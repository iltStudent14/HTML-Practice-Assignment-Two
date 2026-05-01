# Design Rationale

## HTML Structure

The website uses semantic HTML5 elements such as `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` to create a logical document hierarchy. Each page starts with a header and navigation, followed by a main content area divided into sections and articles where appropriate. This structure improves readability for both users and assistive technologies.

## CSS Layout & Organization

All styles are grouped in a single `assets/styles.css` file, organized by component (navigation, main, forms, etc.) and using CSS custom properties for color theming. Flexbox is used for layout, providing flexible and maintainable alignment for navigation, main content, and forms. The naming convention is consistent and descriptive, making the stylesheet easy to maintain.

## Accessibility

Accessibility is addressed by using proper heading hierarchies, and associating `<label>` elements with form inputs. The navigation is keyboard-accessible, and the form uses `aria-label` for clarity. These choices ensure the site would be usable by people with disabilities.

## Responsive Design

A mobile-first approach is used, with base styles optimized for small screens and media queries enhancing layout for larger screens (700px and up). Flexbox adapts navigation and main content for desktop, ensuring usability and aesthetics across devices.

## Dark Mode Implementation

Dark mode is implemented using CSS custom properties and the `[data-theme="dark"]` attribute, as well as the `prefers-color-scheme: dark` media query for automatic system detection. Color variables are defined for both light and dark themes, ensuring consistent and accessible contrast. The dark mode toggle is accessible and updates the theme without reloading the page. Special attention was given to link colors and card backgrounds to maintain readability and visual hierarchy in both modes.

## Card Design Implementation

Main content sections are visually grouped using a `.card` class, which applies padding, border-radius, box-shadow, and a distinct background. In dark mode, the card background is set to a lighter shade than the page background for clear separation and improved readability. This card approach creates a modern, focused look and ensures consistency across all main pages (index, about, contact). The card design adapts responsively and maintains accessibility standards.
