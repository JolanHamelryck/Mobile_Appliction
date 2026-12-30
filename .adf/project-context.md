# Project Context

## Business context

UCLL Virtual Tour is a campus guide for prospective, new, and current students
at UC Leuven-Limburg. It helps visitors explore Campus Proximus through guided
stops, a schematic floor map, student tips, images, and room-booking links.
Guests can use the tour without an account.

## Functional context

- The welcome screen starts or resumes the guided tour and provides access to
  free map exploration and room booking.
- Tour stops include visit progress, descriptions, categories, buildings,
  floors, map positions, images or placeholders, and student tips.
- The profile area includes favourites, language settings, dark mode, sign-in,
  and help/reset-progress actions.
- English and Dutch content are supported. Light and dark themes are supported.
- A schematic three-floor map lists stops and lets users select stops and floors;
  it is not a real floor plan.
- Tour progress, favourites, active stop, selected floor, language, theme, and
  auth session are persisted across app sessions where storage is available.
- The Book tab opens the UCLL room-booking site and can scan allowed UCLL
  booking QR codes with the device camera.
- Optional Supabase email/password authentication is implemented. Supabase is
  not required to explore the bundled sample tour.
- Planned work is to verify real campus location data and photos and complete
  physical-device camera testing.
- See [README.md](../README.md) and [Project-req.md](../Project-req.md) for
  additional project description and requirements.

## Technical context

- Expo SDK 52, React Native 0.76.9, React 18.3.1, Expo Router 4, and strict
  TypeScript. Expo typed routes are enabled.
- Native targets are iOS and Android. The user explicitly requested Android
  support and an APK; web remains available for browser preview and Cypress.
- `app/` contains route and layout shells only; screen UI belongs in
  `src/components/`. Shared primitives live in `src/components/primitives/`.
- `src/constants/` contains colours, translations, and links;
  `src/services/` contains data access and integrations;
  `src/state/` contains Zustand stores; `src/types/` contains shared types.
- Zustand persists tour and settings state with AsyncStorage. Authentication
  state is also shared through Zustand, with Supabase session persistence via
  AsyncStorage.
- Supabase data access is isolated in services. Tour stops are read from the
  `tour_stops` table and fall back to bundled sample stops when Supabase is
  unavailable or a request fails.
- Public Supabase configuration is read from Expo environment variables.
  Authentication and remote stops require valid public configuration; never
  document environment values or service-role credentials in project context.
- The database schema and seed/migration scripts are in `supabase/`. The current
  RLS policy allows public read access to tour stops.
- Storybook component stories are maintained beside components. Cypress browser
  tests cover static screens, tour progress, map, settings, login, booking, and PWA.
- Run `npm start` for Expo, `npm run web` for browser preview on port 8081,
  `npx tsc --noEmit` for type checking, and `npm run cypress:run` for browser tests.
  Scripts and dependency versions are defined in [package.json](../package.json).
- The brand primary colour is UCLL red `#E30046`; components should use
  `src/constants/colors.ts`, shared primitives, and no application hex colours.
- PWA manifest and service worker files are in `public/`; web builds can be
  exported with `npx expo export --platform web`.

## Development conventions and constraints

- Preserve existing folder names and the overall app structure.
- Keep route files limited to one component import and navigation layouts; the
  root layout may also configure providers and initialize auth.
- Build UI in named exported components, one component per file, with
  `Component.stories.tsx` beside each component and `testID` values on interactive
  elements.
- Use primitive Screen, Stack, Row, Card, Text, Tag, Badge, Spinner,
  and EmptyState patterns where applicable.
- Use Zustand selectors that return a single value, persist useful cross-screen
  state with AsyncStorage, and keep data access in `src/services/`.
- Components and stores must call services rather than Supabase directly.
- Reuse the existing i18n, theme, and `COLORS`/`DARK_COLORS` patterns.
- Update existing boilerplate rather than introducing duplicate implementations.
- Cypress selectors use `data-testid` and run against `http://localhost:8081`.
- Only make assumptions with a good reason and document them. Keep credentials
  and secret values out of source, README, tests, and project context.
- The root [README.md](../README.md), [Project-req.md](../Project-req.md), and
  existing schema/scripts are source references; this file is a concise summary.

## Context gaps

- Ownership and approval of the final live campus stop content, photos, and
  real floor-layout data are not established.
- Real-phone camera and native-device behaviour still need verification.
