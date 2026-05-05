# GlassmorphismGenerator.com

A production-ready free online Glassmorphism CSS Generator tool. Built with React + Vite + Tailwind CSS.

## Features

- **Live Preview** — Real-time glassmorphism card preview
- **Full Control Panel** — Blur, opacity, border radius, border width, shadow, colors, gradient, card dimensions
- **Code Output** — Auto-generated CSS and HTML with syntax highlighting
- **One-Click Copy** — Copy CSS/HTML with toast notifications
- **Download** — Save CSS or HTML as a file
- **Random Style** — Generate random glassmorphism configurations
- **AdSense Ready** — Clean placeholder ad components
- **SEO Optimized** — Meta tags, OG tags, Twitter cards, schema markup, canonical URLs
- **7 Pages** — Home, Generator, About, Contact, Privacy Policy, Terms, Disclaimer
- **Mobile-First** — Fully responsive with sticky desktop panel
- **Accessible** — Proper aria labels on all form controls

## Tech Stack

- React 18 + Vite
- Tailwind CSS v3
- React Router DOM v6
- react-helmet-async (SEO)
- react-hot-toast (notifications)

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  components/
    Navbar.jsx        — Sticky responsive navbar with mobile menu
    Footer.jsx        — Footer with links + ad placeholder
    Layout.jsx        — Root layout with orb backgrounds
    AdBanner.jsx      — AdSense placeholder component
    SEO.jsx           — Per-page meta management via react-helmet-async
    GlassPreview.jsx  — Live glassmorphism card preview
    ControlPanel.jsx  — Sliders and color pickers
    CodeOutput.jsx    — CSS/HTML display with copy & download
  pages/
    Home.jsx          — Landing page with SEO content sections
    Generator.jsx     — Main tool page
    About.jsx         — About page
    Contact.jsx       — Contact form (Netlify/Formspree/Web3Forms ready)
    PrivacyPolicy.jsx
    Terms.jsx
    Disclaimer.jsx
  data/
    faq.js            — FAQ accordion data
  App.jsx             — Router setup
  main.jsx            — Entry point
  index.css           — Global styles + Tailwind
```

## Contact Form Integration

The contact form is ready for 3 providers. Uncomment the appropriate section in `src/pages/Contact.jsx`:

### Formspree
```javascript
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(form),
})
```

### Web3Forms
```javascript
const res = await fetch('https://api.web3forms.com/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify({ access_key: 'YOUR_KEY', ...form }),
})
```

### Netlify Forms
Add `data-netlify="true"` to the `<form>` element and uncomment the hidden input.

## AdSense Integration

Replace the placeholder div inside `src/components/AdBanner.jsx` with your real `<ins class="adsbygoogle">` tags. Ad slots:

- `top` — 728×90 leaderboard / 320×50 mobile banner
- `sidebar` — 300×250 medium rectangle
- `inline` — 728×90 in-content banner
- `footer` — 728×90 footer leaderboard

## SEO

Each page has its own `<SEO>` component call with unique title, description, and canonical URL. Update domain references from `glassmorphismgenerator.com` to your actual domain if different.

## Deployment

Deploy the `dist/` folder to any static hosting:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop `dist/` or connect GitHub
- **GitHub Pages**: Upload `dist/` contents

## License

MIT — Free to use and modify.
