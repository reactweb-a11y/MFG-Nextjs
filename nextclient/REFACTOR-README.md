# Mind Frame Global — Functional React refactor

## Installation

Back up or commit your existing project first. Merge the `app/` and `components/` directories into your existing Next.js project, overwriting corresponding files. Keep all other project directories, including `data/`, `public/`, dependencies and configuration. Delete the two old class files manually if you are merging rather than replacing directories:

- `components/creative/CreativeBase.jsx`
- `components/it-solutions/ITBase.jsx`

These have been replaced by `useCreative.js` and `useIT.js`. The shared header hook is in `components/common/useHeaderNavigation.js`.

## Scope

All 14 inherited page/section/footer components converted to functional components. Both parent classes removed. Three existing functional headers now share responsive/menu state logic while retaining their individual styles and thresholds. Other already-functional pages, layouts, work sections and forms were retained; no design rewrite. Static consumers use plain value helpers without React state or browser listeners. Interactive consumers use hooks. AI planners use cleaned-up timers, and portfolio/service filters retain their existing data and behavior. Contact API calls and form payloads are unchanged.

## Verification

- All 40 JavaScript/JSX files parsed with the TypeScript JSX parser: zero syntax errors.
- Mock-hook tests passed for Creative filtering, both AI planners, IT service tabs, responsive layout, shared header menu and timer/listener cleanup. The missing portfolio data was represented by a temporary fixture only in the test; no sample portfolio data is included in the delivery.
- All internal source imports resolved except the pre-existing `../../data/creativeWork` references. The original ZIP did not include that module. Retain it from your full project.
- Full Next.js build, visual/browser regression tests, SMTP delivery and live backend integration were not run: the ZIP contains only `app/` and `components/`, without package.json, installed app dependencies, data/ or public/ assets.

## Local checks after merging

Run `npm run dev`, visit `/`, `/creative`, `/creative/services`, `/creative/work`, `/creative/contact`, `/it-solutions` and its child pages. Check mobile navigation, filter buttons, AI planner, and contact submissions. Then run `npm run build` from the Next.js project root. Preserve your existing `.env.local` (including `NEXT_PUBLIC_API_URL`). No additional npm packages required for this refactor.

## File changes

### Modified
- `app/creative/about/page.jsx`
- `app/creative/industries/page.jsx`
- `app/creative/page.jsx`
- `app/creative/services/page.jsx`
- `app/creative/work/page.jsx`
- `components/HomeHeader.jsx`
- `components/creative/Footer.jsx`
- `components/creative/GrowthCta.jsx`
- `components/creative/Header.jsx`
- `components/creative/PillarDetail.jsx`
- `components/it-solutions/AIScopeSection.jsx`
- `components/it-solutions/ContactSection.jsx`
- `components/it-solutions/Footer.jsx`
- `components/it-solutions/GovernmentSection.jsx`
- `components/it-solutions/Header.jsx`
- `components/it-solutions/HeroSection.jsx`
- `components/it-solutions/ProcessSection.jsx`
- `components/it-solutions/ServicesSection.jsx`

### Added
- `components/common/useHeaderNavigation.js`
- `components/creative/useCreative.js`
- `components/it-solutions/useIT.js`

### Removed
- `components/creative/CreativeBase.jsx`
- `components/it-solutions/ITBase.jsx`
