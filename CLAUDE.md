# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server (Next.js)
- `npm run build` - Build the production application
- `npm run start` - Start production server
- `npm run lint` - Run linting with Next.js ESLint configuration

## Architecture

This is a Next.js 15 application with TypeScript that provides job seeker tools and CV building features. The project uses:

- **Next.js App Router** with TypeScript strict mode
- **Tailwind CSS v4** for styling (configured with PostCSS)
- **Path alias**: `@/*` maps to root directory

### Key Components

1. **Subscription System** (`lib/subscription.ts`)
   - Multi-tier subscription model (free, professional, premium, enterprise)
   - Feature gating and usage limit tracking
   - JWT-based authentication via cookies
   - Server-side subscription checks for API routes

2. **CV Generation API** (`app/api/cv/generate/route.ts`)
   - PDF generation with template system
   - Rate limiting and subscription-based access control
   - Template permission checks (free vs premium)
   - Usage tracking for download limits

3. **Component Structure**
   - `components/features/` - Feature-specific components (CV builder, template system)
   - `components/layouts/` - Layout components including RTL support
   - `lib/` - Core utilities (i18n, PDF generator, subscription management)

### Business Logic

The application implements a freemium model with:
- Feature limits per subscription tier
- Usage tracking (CV downloads, ATS scans, cover letters)
- Premium template access control
- Watermarking for free tier PDFs
- Rate limiting on API endpoints

### Development Considerations

- The app supports Arabic RTL layouts (see `job-seeker-tools.md` for feature roadmap)
- Authentication uses JWT tokens stored in HTTP-only cookies
- API routes include comprehensive error handling and status codes
- Subscription checks are performed server-side before resource access