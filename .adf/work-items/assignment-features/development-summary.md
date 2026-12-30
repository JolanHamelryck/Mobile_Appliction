# Development Summary: assignment-features

## Summary

The login, QR room booking, and language/dark-mode features were already present
in the application. This summary records where the existing implementation
satisfies the approved stories and which behaviors remain unverified. No application
code was changed.

## Story traceability

| Story | Existing implementation | Verification evidence | Status |
| --- | --- | --- | --- |
| Story_001 - Log in with an app account | [LoginScreenContent.tsx](../../../src/components/LoginScreenContent.tsx), [useAuthStore.ts](../../../src/state/useAuthStore.ts), [authService.ts](../../../src/services/authService.ts), [supabaseClient.ts](../../../src/services/supabaseClient.ts) | [login.cy.ts](../../../cypress/e2e/login.cy.ts) checks form rendering, error feedback, and mocked success in the optional mode | Implemented; live Supabase login unverified |
| Story_002 - Restore and display an existing login session | [app/_layout.tsx](../../../app/_layout.tsx), [useAuthStore.ts](../../../src/state/useAuthStore.ts), [authService.ts](../../../src/services/authService.ts), [ProfileScreenContent.tsx](../../../src/components/profile/ProfileScreenContent.tsx) | Mocked login/session restoration is present in [login.cy.ts](../../../cypress/e2e/login.cy.ts) | Implemented; real and native restoration unverified |
| Story_003 - Log out from Profile | [useAuthStore.ts](../../../src/state/useAuthStore.ts), [authService.ts](../../../src/services/authService.ts), [ProfileScreenContent.tsx](../../../src/components/profile/ProfileScreenContent.tsx) | Logout UI and error handling exist; no dedicated Cypress logout test was found | Delivered; logout behavior is unverified in automated tests |
| Story_004 - Open the UCLL room-booking page | [BookRoomContent.tsx](../../../src/components/booking/BookRoomContent.tsx), [links.ts](../../../src/constants/links.ts) | [booking.cy.ts](../../../cypress/e2e/booking.cy.ts) checks a stubbed browser open and entry points | Browser invocation verified; native external navigation and UCLL availability unverified |
| Story_005 - Scan an approved UCLL room QR code | [QrScanner.tsx](../../../src/components/scan/QrScanner.tsx), [BookRoomContent.tsx](../../../src/components/booking/BookRoomContent.tsx), [bookingLink.ts](../../../src/services/bookingLink.ts) | Parser accept/reject and timestamp behavior are checked in [booking.cy.ts](../../../cypress/e2e/booking.cy.ts) | Delivered; physical QR/camera capture unverified |
| Story_006 - Control QR scanner permissions and lifecycle | [QrScanner.tsx](../../../src/components/scan/QrScanner.tsx), [BookRoomContent.tsx](../../../src/components/booking/BookRoomContent.tsx) | Tab-leave scanner lifecycle is checked in [booking.cy.ts](../../../cypress/e2e/booking.cy.ts); native permission states are not browser-tested | Delivered; native permission outcomes and camera startup unverified |
| Story_007 - Switch app language | [LanguageScreenContent.tsx](../../../src/components/profile/LanguageScreenContent.tsx), [HomeScreenContent.tsx](../../../src/components/HomeScreenContent.tsx), [useSettingsStore.ts](../../../src/state/useSettingsStore.ts), [useAppearance.ts](../../../src/state/useAppearance.ts), [en.ts](../../../src/i18n/en.ts), [nl.ts](../../../src/i18n/nl.ts) | [settings.cy.ts](../../../cypress/e2e/settings.cy.ts) checks Welcome/Profile switching and translated UI across page visits | Browser switching verified; native persistence unverified |
| Story_008 - Switch and persist dark mode | [ProfileScreenContent.tsx](../../../src/components/profile/ProfileScreenContent.tsx), [useSettingsStore.ts](../../../src/state/useSettingsStore.ts), [useAppearance.ts](../../../src/state/useAppearance.ts), [colors.ts](../../../src/constants/colors.ts) | [settings.cy.ts](../../../cypress/e2e/settings.cy.ts) checks toggle, persistence, contrast, and cross-screen dark rendering | Browser behavior and persistence verified |

## Shared implementation

- Expo Router connects Profile to `/login`, `/profile/language`, and `/book`.
- Root initialization in [app/_layout.tsx](../../../app/_layout.tsx) initializes Supabase Auth when public configuration exists and waits for settings hydration before rendering normal app UI.
- The navigation shell is [app/(app)/_layout.tsx](../../../app/(app)/_layout.tsx); tab UI is composed by [NavigationBar.tsx](../../../src/components/NavigationBar.tsx).
- Zustand auth/settings state owns cross-screen state. Settings persist through AsyncStorage; authentication persists through the Supabase client configured with AsyncStorage.
- Booking is external. It does not maintain a room database or in-app reservation.

## Verification summary

- Cypress login form/error and optional mocked Supabase success/session restoration
  are present.
- Cypress directly verifies UCLL-domain URL rejection/acceptance, room extraction,
  past-start normalization, direct booking navigation, and tab-leave scanner
  lifecycle.
- Cypress verifies language switching, dark-mode switching, contrast, reload
  persistence, and Profile navigation.
- No automated test was found for successful/logout native auth, real camera
  permissions, real QR capture, or external UCLL navigation.

## Unverified items

- Real Supabase account credentials and native session restoration.
- Logout success against a live Supabase session.
- Physical-phone camera permission, startup, QR capture, and external linking.
- Live UCLL host/parameter compatibility and room availability.
- The exact app account privileges beyond Profile identity.

## Retrospective result

The existing code implements the documented paths, with partial browser test
coverage. The unverified items above remain open; passing browser tests alone
does not establish native or live-service behavior.
