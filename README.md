# Gushwork Assignment — Mangalam HDPE Pipes Product Page

A responsive product detail page built with **vanilla HTML, CSS, and JavaScript** (no frameworks, no libraries).

## 🚀 Run Locally

Just open `index.html` in any modern browser — no build step required.

```bash
# Or serve with any static server, e.g.
npx serve .
```

## 📁 Project Structure

```
gushwork-assignment/
├── index.html      # Semantic HTML5 markup
├── styles.css      # Responsive styles (Flexbox + Grid)
├── script.js       # Interactive logic (vanilla JS)
└── README.md
```

## ✨ Features Implemented

### Sticky Header
- Appears when the user scrolls beyond the first fold (hero section)
- Slides in **above** the main navigation bar
- Disappears when scrolling back up
- Throttled with `requestAnimationFrame` for smooth performance

### Image Carousel with Zoom
- 5-image carousel with prev/next arrows and thumbnail navigation
- **Hover zoom**: a magnifier lens follows the cursor, and a 2.5× zoomed preview renders on the side
- Keyboard arrow support and touch-swipe for mobile

### Other Sections
- Technical specifications table
- 6 feature cards
- FAQ accordion (single-open behavior)
- Versatile-applications carousel
- Manufacturing process tabs (8 steps with dynamic content)
- Testimonials, portfolio, downloads, contact form, footer

## 📱 Responsive Breakpoints

| Device  | Width        |
| ------- | ------------ |
| Desktop | > 1024px     |
| Tablet  | 768–1024px   |
| Mobile  | < 768px      |
| Small   | < 480px      |

## ♿ Accessibility

- Semantic HTML5 landmarks (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`)
- ARIA labels and live state attributes
- Keyboard navigation supported on the carousel
- Honors `prefers-reduced-motion`

## 🛠 Tech Notes

- Inter font from Google Fonts
- Placeholder imagery from Unsplash CDN
- CSS custom properties for theming
- Zero third-party JavaScript
