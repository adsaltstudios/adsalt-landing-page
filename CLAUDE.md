# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is the website of Adsalt Studios, a marketing studio for solo entrepreneurs. It is a React/TypeScript application built with Vite, shadcn/ui, and Tailwind CSS. 

- **Audience:** solo entrepreneurs
- **Services:** marketing, brand identity, go-to-market launches, AI training, AI workflows
- **What sets it apart:** the founder is an AI product builder with experience at Google, Amazon, Deloitte, Chase and Capital One
- **Voice:** the site speaks as "I" (Adam), not "we"

## Development Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Build for development (useful for debugging)
npm run build:dev

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Architecture Overview

### Core Stack
- **React 18.3.1** with TypeScript - Main framework
- **Vite** - Build tool and dev server with SWC compiler
- **shadcn/ui** - Complete component library (40+ components)
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching (prepared for future API integration)

### Project Structure
```
src/
├── components/
│   ├── studio/       # The live homepage: one file per section, plus the logo
│   ├── sections/     # Previous homepage sections (no longer used by any route)
│   └── ui/          # shadcn/ui component library
├── content/         # site.ts holds the words and links, work.ts the projects
├── styles/          # studio.css: color and font tokens at the top, then all homepage styles
├── hooks/           # Custom React hooks (entrances, smooth scroll, mobile detection)
├── lib/            # Utility functions (motion.ts sets up GSAP and reduced-motion checks)
├── pages/          # Route components (Index, NotFound)
├── main.tsx        # Application entry point
├── App.tsx         # Main app with providers
└── index.css       # Global styles and CSS variables
```

### Key Sections Architecture
The homepage (`src/pages/Index.tsx`) stacks these from `src/components/studio/`:
- Loader (a ribbon handwrites the "s", then the logo pops in), Header, Hero (headline over one quiet ribbon)
- About (statement that darkens as you read; shows a portrait when `work.ts` has one), Services (large type, thin lines)
- Work (real projects), Testimonials (one quote at a time), Faq, Footer
- ContactPanel (full-screen, opened by every "Let's talk" button)

To change copy, edit `src/content/site.ts`. To change colors, edit the tokens at the top of `src/styles/studio.css`.

**Projects:** `src/content/work.ts` holds them, with marked empty spots until Adam approves each one. This repository is public, so never commit a client's name, picture or results without his yes. Don't invent projects, results or quotes.

**Keep it calm:** Adam found an earlier version "too busy and too childish". No cartoons, stickers, tilted elements or looping motion. One entrance (`src/hooks/use-rise.ts`) for everything.

Homepage layout is sized in `em`, so it scales with the screen. Motion uses GSAP and Lenis, and every effect must stay off for `prefers-reduced-motion`.

### Component Patterns
- Each section is a self-contained component
- Uses custom hooks for shared logic (scroll animations, mobile detection)
- Minimal state management appropriate for a landing page
- Design system implemented through CSS custom properties and Tailwind utilities

## Brand Guidelines

### Voice & Tone
- **Plainspoken** - No jargon, talk like a real person
- **Warm and direct** - Kind but clear, respect people's time
- **Helpful, not salesy** - Teach first, let results do the selling
- **Confident, not cocky** - Say what you know simply

### Color Palette
- Primary: `#305A72` (dusty steel blue)
- Secondary: `#E9ECEF` (light stone gray)
- Accent 1: `#A4B9C7` (soft denim)
- Accent 2: `#D9B6A3` (soft clay)
- Support: `#7D9BA6` (slate blue-gray)
- Tertiary: `#D7EAFB` (airy sky blue)
- Text: `#1E1E1E` (rich charcoal)

### Typography
- Homepage, headings and body: Trueno (300, 400, 700, 800 in `src/assets/fonts/`)
- Headings elsewhere: Inter (clean, modern structure)
- Body: Inter/Open Sans (highly readable)
- CTA Buttons: Inter Bold (clear and accessible)

## Important Configuration

### Path Aliases
- `@/` maps to `src/` directory (configured in tsconfig.json and vite.config.ts)

### Key Dependencies
- **Radix UI** - Extensive collection of headless UI primitives
- **Lucide React** - Icon library
- **React Hook Form** + Zod - Form handling and validation
- **next-themes** - Theme switching support
- **Sonner** - Toast notifications

## Development Notes

### Current Status
- Landing page is production-ready for static deployment
- Contact goes through Calendly, email and phone; there is no email form on the homepage
- No testing framework configured
- Designed for Lovable platform integration

### Known Limitations
- No analytics integration
- Missing error boundaries
- No automated testing setup

### Design Philosophy
Balance emotion and clarity:
- Function must serve story
- Microinteractions should feel alive
- Animations should be soft and intentional
- Use whitespace to create calm
- Design for solo entrepreneurs

### Code Style
- Follow existing TypeScript and React patterns
- Use shadcn/ui components consistently
- Maintain responsive design patterns with Tailwind
- Keep components focused and modular
- Follow the established design system tokens

## Integration Points

### External Services
- **Calendly** - Booking links in the contact panel and the footer
- **Lovable Platform** - Development and deployment platform

### Future Enhancements
- Backend integration for email capture
- Analytics implementation
- Error boundary implementation
- Testing framework setup (Jest, React Testing Library recommended)
- Performance monitoring