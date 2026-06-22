# TN Travels - நம்பகமான தமிழ் பயண சேவை

A modern, professional marketing website for TN Travels, a Tamil Nadu-based travel agency serving Tamil families for over 15 years.

## 🎨 Design Philosophy

**Warm Traditional + Modern Trust** — Combining traditional South Indian warmth (temple architecture inspired colors) with contemporary, clean design. Built specifically for Tamil-speaking families who value clarity, trust, and cultural understanding.

### Color Palette
- **Primary (Terracotta):** `#C84B31` - Temple brick warmth and trust
- **Secondary (Navy):** `#2D4263` - Stability and professionalism  
- **Accent (Temple Gold):** `#D4A259` - Prosperity and highlights
- **Background:** `#FAF7F2` - Warm sandstone off-white
- **Surface:** `#FFFFFF` - Clean white for cards
- **Text:** `#1A1A1A` - Near-black primary text
- **Muted:** `#6B6B6B` - Secondary text

### Typography
- **Headings:** Playfair Display (Traditional, editorial, dignified)
- **Body:** DM Sans (Clean, modern, highly readable)
- **Tamil:** Noto Sans Tamil (Excellent Tamil script rendering)

## 🚀 Features

- ✅ Fully responsive mobile-first design
- ✅ Tamil language throughout with proper Unicode rendering
- ✅ Smooth scroll navigation with IntersectionObserver animations
- ✅ 6 travel packages with detailed information
- ✅ Trust indicators (testimonials, stats, guarantees)
- ✅ Contact form with split layout
- ✅ Horizontal scroll destination gallery
- ✅ Sticky header with scroll state
- ✅ Mobile hamburger menu with full-screen overlay
- ✅ SEO optimized with Tamil meta descriptions
- ✅ Accessibility focused (semantic HTML, ARIA labels)

## 📦 Tech Stack

- **Framework:** Vite + React 18
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with custom design tokens
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, DM Sans, Noto Sans Tamil)
- **i18n:** react-i18next (configured for Tamil)

## 🏗️ Project Structure

```
src/
├── components/          # Section components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── PackagesSection.tsx
│   ├── WhyUsSection.tsx
│   ├── DestinationsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── index.ts
├── lib/
│   └── siteContent.ts   # All site copy and data (typed)
├── i18n/                # Internationalization setup
├── App.tsx              # Main application component
├── index.css            # Global styles + design tokens
└── main.tsx             # Entry point
```

## 🎯 Content Structure

All site content is centralized in `src/lib/siteContent.ts` for easy maintenance:

- Brand information (name, contact details)
- Hero section copy
- 6 travel packages with pricing
- 4 "Why Choose Us" pillars
- 6 featured destinations
- 3 customer testimonials
- Contact form labels and info
- Footer content and links

## 🎨 Design System Implementation

### Components
- **Cards:** `rounded-2xl` with `shadow-lg` that lifts on hover
- **Buttons:** Pill-shaped (`rounded-full`) with accent color
- **Spacing:** Consistent `py-16 md:py-24` between sections
- **Container:** `max-w-7xl mx-auto px-4 md:px-8`

### Interactions
- Scale transform on hover: `hover:scale-[1.02]`
- Shadow lift: `hover:shadow-2xl`
- Smooth transitions: `transition-all duration-300`
- Scroll-triggered fade-ups with stagger

### Accessibility
- Semantic HTML5 elements
- Proper heading hierarchy
- ARIA labels on icon buttons
- Focus states on all interactive elements
- Alt text on all images
- Keyboard navigation support

## 🚦 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📱 Responsive Breakpoints

- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

All components are mobile-first and scale gracefully across devices.

## 🌐 SEO & Meta

- Tamil language set on `<html lang="ta">`
- Comprehensive meta descriptions in Tamil
- Open Graph tags for social sharing
- Twitter Card support
- Semantic markup for search engines

## 🎭 Animation System

Using IntersectionObserver for scroll-triggered animations:
- Elements marked with `data-reveal` attribute
- Fade-up animation with configurable delay
- Respects `prefers-reduced-motion`
- Progressive enhancement approach

## 📞 Contact Information

**Note:** All contact details in the site are placeholder values. Update `src/lib/siteContent.ts` with actual business information before deployment.

## 🚀 Deployment

This site is optimized for deployment on:
- Vercel (recommended)
- Netlify
- Any static hosting service

Build command: `npm run build`  
Output directory: `dist/`

## 📄 License

Built with ❤️ for TN Travels

---

**Built with MonstarX Template** 🚀
