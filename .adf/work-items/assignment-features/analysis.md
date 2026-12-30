# Analysis: assignment-features

## Objective

Retrospectively describe the implemented requirements for Supabase account login,
room-booking QR handling, and language/dark-mode settings.

## In scope

### Login

- A hidden Login route is available from the Profile screen for guests.
- The login form accepts an email and password.
- Login uses Supabase email/password authentication.
- A UCLL-branded login screen does not by itself establish integration with
  UCLL's institutional identity system.
- Successful login displays the Supabase user name or a fallback name derived
  from the email, then routes the user to the Tour screen.
- Supabase auth sessions are persisted and restored through auth state changes.
- Logout removes the authenticated user and session state.
- The login flow has local handling for invalid credentials, invalid email,
  missing Supabase configuration, and other login errors.
- Login is optional: guest tour and profile access remain available.

### QR room booking

- The Book tab and welcome/map/profile links open a room-booking area.
- The area can open the configured UCLL room-booking system directly.
- The area can activate the device camera and scan QR codes.
- The scanner can check and request camera permission, display denied state,
  open settings, and retry after errors.
- A QR value is accepted only as an HTTPS URL on `ucll.be` or a subdomain.
- The parser extracts the `rooms` query parameter for display.
- For a valid past `start` timestamp, the parser updates it to the next
  half-hour; future and invalid start values remain unchanged.
- Other query parameters are retained.
- Foreign, HTTP, malformed, and invalid booking links are rejected.
- Opening an accepted booking link is user-initiated.
- Scanning stops when leaving the Book tab.

### Language and dark mode

- English and Dutch are supported.
- A language chooser is available on the welcome screen and Profile subpage.
- Changing language updates navigation, app copy, and translated stop fields
  without restarting.
- The settings store allows only `en` or `nl`.
- A dark-mode switch is available on the Profile screen.
- Dark mode replaces light app colours with the dark palette and does not
  follow the operating-system setting automatically.
- Language and dark mode are persisted in AsyncStorage through Zustand.

## Out of scope

- Account creation, password reset, email verification, role management, and
  account administration.
- Creating or editing room bookings inside the app.
- General QR scanning; only UCLL-domain booking links are accepted.
- Verifying the accuracy or availability of real UCLL room URLs.
- System-theme synchronization.
- Additional languages.
- Real-campus floor-layout changes.

## Constraints

- Login and remote tour stop retrieval require public Supabase environment
  configuration.
- Credentials and service-role secrets must not be stored in the app or
  project context.
- QR parsing is hostname and protocol constrained, not a general URL allowlist.
- Camera permission is required for native QR scanning.
- Booking opens UCLL web content; the app does not embed or reserve a room.
- Language and theme state use AsyncStorage; persistence depends on hydration.
- Native iOS and Android are targets; browser preview and Cypress remain supported.

## Dependencies

- Supabase Auth and Supabase client configuration.
- Expo Camera and native camera permissions.
- UCLL room-booking URLs and their `rooms`/`start` query conventions.
- AsyncStorage for settings and session persistence.
- Existing English and Dutch dictionaries.
- Zustand auth/settings stores.

## Current limitations

- Supabase configuration is not a guest-tour dependency, but it is required for
  login and remote stop retrieval.
- The app does not validate that an accepted UCLL URL is an actual booking
  endpoint or that a room exists.
- A past timestamp is adjusted using device-local or URL-offset logic, but the
  exact UCLL booking system response is not known.
- Native physical-camera behaviour is not fully verified.
- Web/Cypress can present and test the flow, but browser camera behavior is
  not the native implementation evidence.
- The user interface has no explicit account registration or recovery flow.
- Android and iOS camera and login behavior still require physical-device
  verification for the intended submission device.
- Dark mode and language persistence rely on successful local hydration.

## Risks

- A valid UCLL subdomain may stop being accepted if the hostname allowlist is
  not kept aligned with UCLL's actual booking domain.
- Camera permission-denial or native startup failures can block QR use.
- UCLL booking-link parameters or URL structure may change.
- Session or settings persistence may differ after storage or configuration
  failures.
- Existing content not represented in both dictionaries may display in English
  or use the catalog fallback.

## Assumptions

- No new requirements were assumed. This retrospective is based on the
  existing code, README, schema, documentation, and Cypress tests.

## Source evidence

- [Project context](../../project-context.md)
- [README](../../../README.md)
- [Login component](../../../src/components/LoginScreenContent.tsx)
- [Auth store](../../../src/state/useAuthStore.ts)
- [Auth service](../../../src/services/authService.ts)
- [Supabase client](../../../src/services/supabaseClient.ts)
- [Booking component](../../../src/components/booking/BookRoomContent.tsx)
- [QR scanner](../../../src/components/scan/QrScanner.tsx)
- [Booking parser](../../../src/services/bookingLink.ts)
- [Booking QR documentation](../../../docs/booking-qr.md)
- [Settings store](../../../src/state/useSettingsStore.ts)
- [Appearance store](../../../src/state/useAppearance.ts)
- [Profile component](../../../src/components/profile/ProfileScreenContent.tsx)
- [Language component](../../../src/components/profile/LanguageScreenContent.tsx)
- [English dictionary](../../../src/i18n/en.ts)
- [Dutch dictionary](../../../src/i18n/nl.ts)
- [Login tests](../../../cypress/e2e/login.cy.ts)
- [Booking tests](../../../cypress/e2e/booking.cy.ts)
- [Settings tests](../../../cypress/e2e/settings.cy.ts)
