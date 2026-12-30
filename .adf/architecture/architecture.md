# Architecture: assignment-features

## Baseline

The app uses Expo Router with React Native UI components. Route files select
screen components; reusable UI, state, services, constants, and types live under
`src/`. The three features in this work item connect as follows:

- Login is initiated from the Profile screen and routed to
  `LoginScreenContent`. The component calls `useAuthStore`; the store calls
  `authService`; the service uses `getSupabaseClient()` for Supabase Auth.
- QR room booking is owned by `BookRoomContent` and `QrScanner`. The booking
  component invokes `parseBookingLink` and `Linking.openURL`. Camera access uses
  Expo Camera. No room booking data is stored in the app.
- Language and dark mode are owned by `useSettingsStore`. UI components read
  language and theme through `useAppearance`, dictionaries, and `useColors`.
  AsyncStorage persists settings and is the source for store hydration.

## Runtime composition

`app/_layout.tsx` is the provider and initialization shell. It initializes
Supabase Auth only when public configuration exists, loads tour stops after
tour-state hydration, and applies the selected theme to the status bar. It
waits for settings and tour-state hydration before rendering the app.
`app/(app)/_layout.tsx` delegates navigation to `NavigationBar`. Expo Router
provides Tour, Map, Book, Profile, and a hidden Login route.

The app supports iOS, Android, and browser execution. Expo Router,
React Native, and shared TypeScript code run across these targets. Expo Camera is relevant
on native QR flows; browser preview and Cypress exercise the surrounding UI and
URL parser. Supabase Auth is external and optional in guest mode.

## Component responsibilities

### Login

- `LoginScreenContent`: email/password form, loading/error UI, and post-login
  navigation.
- `useAuthStore`: authenticated user, loading state, login/logout actions, and
  auth subscription lifecycle.
- `authService`: Supabase sign-in/sign-out and auth-state mapping to app `User`.
- `supabaseClient`: creates one configured Supabase client with AsyncStorage
  session persistence.

### Room booking

- `BookRoomContent`: direct UCLL booking entry, scanner state, and result/error
  presentation.
- `QrScanner`: camera permission, `CameraView`, and QR capture.
- `BookRoomContent` stops scanning when the Book screen loses focus.
- `bookingLink`: URL validation and past-start normalization.
- `Linking` / UCLL website: external booking execution.

### Settings

- `useSettingsStore`: stores `en|nl` and `darkMode`, plus persisted hydration
  state.
- `useAppearance`: exposes the active translation and theme-derived styles.
- `i18n/en.ts` and `i18n/nl.ts`: UI dictionaries.
- `constants/colors.ts` and `useColors.ts`: light/dark palette selection.
- Profile/Welcome components: user entry points for language and theme changes.

## Data and control flows

### Login flow

1. Profile opens `/login`.
2. The login component calls `useAuthStore.login`.
3. The store delegates to `authService.login`.
4. Supabase Auth validates the submitted email and password and returns a session/user.
5. The auth store updates Zustand state and the route returns to Tour.
6. Supabase session changes are observed by `onAuthStateChange`; logout clears
   the app user and Supabase session.

### QR booking flow

1. Book opens `/book` or another in-app link navigates there.
2. The direct booking button opens the configured UCLL URL.
3. The scan button mounts `QrScanner`.
4. Expo Camera captures a QR string.
5. `parseBookingLink` checks HTTPS and UCLL hostname, extracts `rooms`, and
   normalizes past `start` values.
6. Accepted links are displayed; only a tap opens the URL externally.
7. Leaving the screen or tab stops scanning.

### Language/theme flow

1. The Welcome or Profile UI calls a settings action.
2. `useSettingsStore` updates language or theme.
3. `useTranslation`, `useT`, and `useColors` cause component re-rendering.
4. Zustand persist middleware writes the values to AsyncStorage.
5. The next app startup hydrates the values before normal app rendering.

## Interfaces

- Supabase Auth: public client API for sign-in, sign-out, and auth state.
- AsyncStorage: local persistence interface for settings and session/state data.
- Expo Camera: native camera and barcode permission API.
- React Native Linking: external UCLL browser navigation.
- Expo Router: typed navigation and tab routing.

## Constraints and limits

- Public Supabase configuration is required for login; guest mode has no account
  dependency.
- Data access belongs in services; components and stores do not call Supabase
  directly.
- QR acceptance is limited to HTTPS URLs on `ucll.be` or a subdomain.
- The app does not validate that an accepted room URL exists or can be booked.
- Native camera behavior needs verification on the intended physical device.
- Settings are browser/device-local and are not synchronized to an account.
- An Android APK is available; iOS and Android share the app code.

## Risks

- Supabase public configuration or storage failures can prevent login/session
  restoration.
- UCLL hostname, camera permission, or booking URL behavior may change.
- Past booking timestamps use local/device timezone conventions.
- Missing translations or stop translation fields may show fallback content.
- Auth hydration and settings hydration timing must remain coordinated.

## Retrospective architecture records

- [ADR001](ADR001-supabase-auth.md): Supabase Auth for optional email/password login.
- [ADR002](ADR002-ucll-qr-validation.md): local UCLL-host validation for QR links.
- [ADR003](ADR003-zustand-settings.md): Zustand plus AsyncStorage for settings.

