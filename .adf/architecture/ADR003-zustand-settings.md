# ADR003: Zustand and AsyncStorage for Settings

## Status

Retrospective record of the existing implementation, not a contemporaneous decision.

## Context

Language and dark mode must update immediately and remain selected across app
sessions. The settings also need to be available to components throughout the
screen hierarchy.

## Decision

Store `language` and `darkMode` in `useSettingsStore` using Zustand persist
middleware with AsyncStorage. Read translations and derived theme values through
`useAppearance`, `useTranslation`, and `useColors`.

## Consequences

- Settings update without navigation or account synchronization.
- Persisted values require successful store hydration before normal rendering.
- Settings are local to the device/browser and are not associated with a
  Supabase account.
- English and Dutch dictionaries must remain aligned for complete UI coverage.

## Alternatives not selected

- React component-local state: would not provide cross-screen persistence.
- Account-backed preference storage: outside the implemented scope.
- Automatic OS theme synchronization: not part of the existing behavior.

