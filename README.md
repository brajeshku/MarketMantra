# MarketMantra

Responsive landing page for **Market Mantra WealthOrbit**, built from the
supplied visual reference.

## Technology

- Next.js App Router 16 and React 19
- TypeScript
- Tailwind CSS 4 with a small custom global design system
- Radix UI Slot and Class Variance Authority for the reusable button

## Project layout

~~~text
public/                  Supplied logo, course/classroom photos, and trading-floor hero
src/
  app/
    globals.css          Global styles, design tokens, and responsive rules
    layout.tsx           Root HTML shell and site metadata
    page.tsx             Home route composition
  components/
    sections/            Page sections, including the market ticker
    contact-form.tsx     Client component for form preview state
    site-header.tsx      Client component for mobile navigation
    site-footer.tsx      Site footer
    course-card.tsx      Reusable course card and artwork
    ui/button.tsx        Reusable button primitive
  data/
    site-content.ts      Typed course, navigation, and contact content
  lib/
    utils.ts             Class-name merge helper
~~~

## Run locally

Use the Node.js version in .nvmrc, then run:

~~~sh
npm install
npm run dev
~~~

Open http://localhost:3000.

## Current prototype limits

- The market ticker embeds TradingView's free widget for NIFTY 50, SENSEX, and
  Bank Nifty. It needs no API key or server endpoint and retains TradingView's
  attribution. NSE and BSE data is delayed by 15 minutes on the free feed; this
  is not an exact five-minute-delay or real-time feed.
- The widget loads from TradingView, so it needs an internet connection and may
  be affected by browser content blockers. Real-time data for a public website
  requires an exchange-authorized data arrangement.
- The enquiry form only displays a local confirmation. It does not send or
  store submissions.
- Course names, prices, durations, contact details, testimonials, and institute
  copy should be confirmed by Market Mantra before launch.
- There is no authentication, payment, or investment advice functionality.
