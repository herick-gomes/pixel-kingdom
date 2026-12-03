# Pixel Kingdom

[![Pixel Kingdom checks](https://github.com/herick-gomes/pixel-kingdom/actions/workflows/ci.yml/badge.svg)](https://github.com/herick-gomes/pixel-kingdom/actions/workflows/ci.yml)

A fantasy streaming landing page inspired by the visual language of classic 16-bit adventures.

Pixel Kingdom combines the structure of a modern streaming platform with an original retro-fantasy interface built with HTML, SCSS and JavaScript.

The project features handcrafted CSS scenery, responsive layouts, interactive content tabs, accessible accordions, fictional subscription plans and a complete fantasy-themed design system.

## Live Demo

**[Explore Pixel Kingdom](https://pixel-kingdom-gamma.vercel.app/)**

---

## About the Project

Pixel Kingdom began as a front-end course exercise focused on recreating a streaming interface.

After completing the original version, the project was completely redesigned and expanded into an independent portfolio experience.

The current version no longer uses the original streaming branding or entertainment artwork. Instead, it introduces an original fantasy universe with its own visual identity, content, components and interaction patterns.

The original course version is preserved separately in the `course-final` branch.

---

## Features

- Persistent EN-US (default), PT-BR and ES language selection, including fictional realm names, pricing labels, FAQ and accessible navigation. Fictional USD prices retain their original currency.

- Original fantasy streaming interface
- Responsive design for desktop, tablet and mobile
- Handcrafted pixel-style scenes built with CSS
- Animated fantasy hero section
- Interactive content tabs
- Three fictional subscription tiers
- Multi-device streaming presentation
- Offline-download interface concept
- Accessible FAQ accordion
- Keyboard navigation for content tabs
- Dynamic navigation header
- Responsive navigation and layout system
- Reduced-motion accessibility support
- Smooth section navigation
- Semantic HTML structure
- Modular SCSS architecture

---

## Main Sections

### Kingdom Hero

The landing experience introduces Pixel Kingdom through a custom fantasy environment featuring:

- Castle
- Mountains
- Forest
- Moon
- Stars
- Pixel-inspired environmental details
- Primary navigation
- Calls to action
- Platform statistics

The entire scene is created with HTML and CSS rather than external fantasy artwork.

### Explore the Realms

An interactive catalog where visitors can switch between:

- Featured Realms
- Epic Quests
- Hidden Legends

Each card represents a fictional world and uses CSS-generated scenery with its own visual theme.

### Adventure Passes

Three fictional membership tiers demonstrate pricing-card design, visual hierarchy and responsive layout:

- Traveler
- Knight
- Royal

The Knight tier is presented as the featured option.

Plan and realm buttons open accessible, translated previews with explicit fictional-product notices. Footer links navigate to the selected category or pricing card. These plans are part of the interface concept only. No real subscription or payment is processed.

### Adventure Everywhere

A responsive feature section demonstrating concepts such as:

- Multi-screen streaming
- 4K content
- Multiple simultaneous devices
- Offline downloads
- Cross-device experiences

The device illustrations and fantasy environments are also built directly with CSS.

### Guild Archives

The FAQ section uses an accessible accordion interface with:

- `aria-expanded`
- `aria-controls`
- Keyboard-accessible buttons
- High-contrast interaction states
- Fantasy archive styling

---

## Technologies

- HTML5
- SCSS / Sass
- JavaScript ES6+
- Gulp
- CSS Grid
- Flexbox
- CSS animations
- Responsive Web Design
- Accessible interface patterns

---

## Project Structure

```text
pixel-kingdom/
├── assets/
│   └── fonts/
├── src/
│   ├── main.js
│   └── styles/
│       ├── _adventure.scss
│       ├── _faq.scss
│       ├── _footer.scss
│       ├── _header.scss
│       ├── _hero.scss
│       ├── _plans.scss
│       ├── _responsive.scss
│       ├── _shows.scss
│       ├── _variaveis.scss
│       └── main.scss
├── gulpfile.js
├── index.html
├── package.json
└── README.md
```

`main.scss` acts as the stylesheet entry point and imports the individual SCSS modules.

The production stylesheet is generated inside:

```text
dist/css/main.css
```

The `dist` directory is generated during the build process and is not tracked by Git.

---

## JavaScript Features

The project uses vanilla JavaScript for its main interactive behavior.

### Content Tabs

The realm categories support:

- Mouse interaction
- Keyboard navigation
- Left and right arrow keys
- Home and End keys
- ARIA tab roles
- Active-panel management

### FAQ Accordion

The Guild Archives accordion supports:

- Accessible buttons
- ARIA state updates
- One open item at a time
- Toggle open and close behavior

### Dynamic Header

The navigation header changes its visual state depending on the user's scroll position relative to the hero section.

---

## Responsive Design

Pixel Kingdom was designed to adapt across multiple viewport sizes.

The interface has been optimized for:

```text
1440px+  Desktop
1024px   Small laptops / large tablets
768px    Tablets
390px    Modern smartphones
320px    Small smartphones
```

The project also includes support for:

```css
@media (prefers-reduced-motion: reduce)
```

This reduces animations and transitions for users who prefer limited motion.

---

## Running the Project Locally

Clone the repository:

```bash
git clone https://github.com/herick-gomes/pixel-kingdom.git
```

Enter the project directory:

```bash
cd pixel-kingdom
```

Install the dependencies:

```bash
npm install
```

Build the production stylesheet:

```bash
npm run build
```

Start the SCSS watcher during development:

```bash
npm run dev
```

In another terminal, start a local HTTP server:

```bash
py -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

If the `py` command is unavailable, use:

```bash
python -m http.server 5500
```

---

## Available Scripts

### Development

```bash
npm run dev
```

Watches SCSS files and recompiles the main stylesheet whenever a style file changes.

### Production Build

```bash
npm run build
```

Compiles and compresses the project's SCSS into the production CSS file.

---

## Design Approach

The objective of Pixel Kingdom was not simply to apply a retro visual filter to an existing streaming interface.

The project was redesigned around an original visual system combining:

- Modern streaming usability
- Fantasy RPG interfaces
- Pixel-inspired environmental design
- Dark cinematic backgrounds
- Royal gold accents
- Purple and blue magical tones
- Game-menu interaction details

Most decorative elements are generated directly with HTML and CSS, helping keep the project visually distinctive without relying on large external image libraries.

---

## Automated checks

GitHub Actions builds the SCSS and runs translation coverage plus Playwright browser tests for tab navigation, FAQ, preview dialogs, and multilingual responsiveness. The browser tests use the actual compiled page, not a mockup.

## Accessibility

Accessibility improvements were added during the redesign.

These include:

- Semantic HTML elements
- Keyboard-accessible buttons
- ARIA attributes for interactive components
- Keyboard-controlled content tabs
- Visible focus states
- High-contrast FAQ content
- Reduced-motion support
- Responsive typography and layouts

---

## Project Evolution

The initial version was developed as a Disney+ interface recreation during a front-end course.

For the portfolio version, the project was substantially reworked:

```text
Course Exercise
      ↓
Streaming Interface Clone
      ↓
Visual Redesign
      ↓
Original Fantasy Concept
      ↓
Pixel Kingdom
```

The redesign included:

- Removal of Disney branding
- Removal of copyrighted entertainment artwork
- Original fictional content
- New visual identity
- New design system
- New responsive behavior
- Improved JavaScript architecture
- Improved accessibility
- New pricing experience
- New device presentation
- New FAQ experience
- CSS-generated fantasy illustrations
- Build workflow cleanup
- Removal of unused image-processing dependencies

This evolution demonstrates the process of taking an educational exercise and transforming it into an independent portfolio project.

---

## Portfolio Context

Pixel Kingdom is a fictional product created to demonstrate front-end development, responsive interface design and JavaScript interaction skills.

It is not a real streaming service.

Pixel Kingdom is not affiliated with Disney or any other entertainment company.

No real subscriptions, payments, video streaming or media downloads are provided by this project.

---

## Author

**Herick Gomes**

Full-Stack Developer — this project demonstrates vanilla JavaScript, responsive design and SCSS.

GitHub:

```text
https://github.com/herick-gomes
```

---

## License

This project is licensed under the MIT License.