# Project Context

## Business context

UCLL Tour is a mobile-friendly campus guide for prospective, new, and current
students at UC Leuven-Limburg. It introduces visitors to campus locations and
helps students find useful places and feel at home.

## Functional context

- The app includes welcome, campus tour, and guest profile experiences.
- Email/password sign-in is implemented.
- Planned work includes verifying live campus location data, floor navigation,
  adding campus locations, and polishing/testing on phones.
- See [README.md](../README.md) and [Project-req.md](../Project-req.md) for the
  existing project description and requirements.

## Technical context

- React Native and Expo SDK 52 with TypeScript; Expo Router provides app routes.
- `app/` contains route/layout files. Reusable UI is in `src/components/`,
  with service, type, constant, and state modules under `src/`.
- Supabase is used for authentication. Configuration is read from
  `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in the
  local `.env`; never copy their values into project context or generated
  artifacts.
- Zustand manages shared authentication state; Supabase session persistence
  uses AsyncStorage.
- Storybook is used for component development and Cypress for browser tests.
  Run locally with `npm start`; use `npx cypress run` for browser tests and
  `npx expo export --platform web` for a web export.
- Dependencies and scripts are defined in [package.json](../package.json).

## Development conventions and constraints

- Preserve the existing folder names and overall project structure.
- Keep route composition in `app/` and reusable UI in `src/components/`.
- Use shared state for data that must persist across application screens.
- Only make assumptions when there is a good reason, and document them.
- Update relevant boilerplate when changing project setup or starter behavior.
- The root README and `Project-req.md` are the source documentation; refer to
  them rather than duplicating their full contents here.

## Context gaps

- The intended source and ownership of live campus-location data are not
  established in the current project context.
- The specific campus/floor navigation data and supported mobile devices still
  need confirmation before related delivery work.
