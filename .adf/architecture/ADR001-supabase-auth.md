# ADR001: Supabase Auth for Login

## Status

Retrospective record of the existing implementation, not a contemporaneous decision.

## Context

The app offers optional Supabase email/password login while retaining guest access.
Integration with UCLL institutional single sign-on is not established.
Login must restore sessions across app launches and expose the current user to
Profile and application state.

## Decision

Use Supabase email/password authentication through a singleton client configured
in `src/services/supabaseClient.ts`. Encapsulate sign-in, sign-out, and auth
state mapping in `src/services/authService.ts`. Expose app-facing state through
`useAuthStore`.

## Consequences

- Login is unavailable when public Supabase environment configuration is absent.
- Guest tour use remains independent of authentication.
- Session persistence is delegated to the Supabase client using AsyncStorage.
- Components receive a small app `User` shape rather than Supabase types.

## Alternatives not selected

- Custom authentication: would add account storage and security responsibilities
  not present in the analysis.
- No authentication: would remove the existing optional login feature.
- Direct Supabase calls from components: rejected by the existing service/data
  access convention.

