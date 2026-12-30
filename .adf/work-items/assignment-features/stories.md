# Stories: assignment-features

These stories document existing behavior retrospectively. Test scenarios are
proposed checks, not claims that each scenario has passed; see
[test results](test-results.md) for executed checks and limitations.

## MVP

### Epic: Supabase account login

**Purpose:** Describe the existing optional login and logout behavior.

**Scope:** Profile entry to login, email/password sign-in, session restoration,
logout, and current guest/login state.

**Relevant requirements:** Analysis Login scope; README login feature.

#### Story_001: Log in with an app account

- **Epic:** Supabase account login
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, API, Security
- **Dependencies:** Supabase configuration and an existing account.
- **Description:**  
  As a guest visitor, I want to enter my app account email and password so that the app
  can identify me in my profile.
- **Deliverables:** Existing login form, loading/error feedback, Supabase
  email/password sign-in, and navigation to the Tour screen after success.
- **Business Rules:**
  - Login is optional.
  - Email is trimmed before sign-in.
  - Invalid credentials, invalid email, missing Supabase configuration, and
    unknown login errors produce the existing local feedback.
- **Acceptance Criteria:**
  - Given the login form, when valid Supabase credentials are submitted, then
    the app identifies the user and navigates to Tour.
  - Given invalid credentials, when sign-in fails, then invalid-login feedback
    is shown.
  - Given missing Supabase configuration or an unknown error, when sign-in
    fails, then the corresponding existing feedback is shown.
- **Test Scenarios:**
  - Happy flow and session restoration: **mocked Cypress only** when
    `CYPRESS_SUPABASE_E2E=true`; live Supabase credentials remain unverified.
  - Invalid credential response.
  - Missing Supabase configuration.
  - Login form rendering.
- **Regression Suite:** Yes. Login is a feature-level behavior and should retain
  the mocked Cypress success/error coverage.
- **Requirement Traceability:** Analysis Login scope and dependencies.
- **Demo Scope:** Open Profile, select login, submit credentials, and show the
  authenticated name or an existing error state.
- **Business Value:** Provides optional account identity for visitors.
- **Out of Scope:** Registration, password recovery, verification, and roles.
- **Open Questions:** The intended privileges or features beyond profile identity
  are not documented. UCLL institutional single sign-on is not established.

#### Story_002: Restore and display an existing login session

- **Epic:** Supabase account login
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, API, Security, Persistency
- **Dependencies:** Story_001
- **Description:**  
  As a previously authenticated visitor, I want my session to be restored so
  that I am recognized after reopening or reloading the app.
- **Deliverables:** Supabase auth-state subscription, persisted session support,
  and Profile display of the authenticated name.
- **Business Rules:**
  - Auth initialization occurs only when Supabase is configured.
  - The Profile shows the Supabase full name/name metadata or a fallback from
    email; if neither exists, it uses “UCLL student”.
  - A visitor with no session remains a guest.
- **Acceptance Criteria:**
  - Given a persisted valid session, when auth state is restored, then Profile
    identifies the authenticated user.
  - Given no persisted or active session, when auth state is observed, then the
    Profile remains in guest mode.
- **Test Scenarios:**
  - Session restoration: **verified by mocked Cypress test only**.
  - Reload while authenticated.
  - Reload without a session.
- **Regression Suite:** Yes, for auth-state restoration and guest fallback.
- **Requirement Traceability:** Analysis Login scope; architecture ADR001.
- **Demo Scope:** Reload an authenticated browser session and show the Profile
  greeting.
- **Business Value:** Avoids repeated sign-in and preserves recognized profile
  state.
- **Open Questions:** Native iOS and Android session restoration is unverified.

#### Story_003: Log out from Profile

- **Epic:** Supabase account login
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, API, Security
- **Dependencies:** Story_002
- **Description:**  
  As an authenticated visitor, I want to log out so that I return to guest mode.
- **Deliverables:** Existing logout action and visible logout error state.
- **Business Rules:**
  - Successful logout removes the app user and Supabase session.
  - Logout failure leaves an existing error message in the Profile.
- **Acceptance Criteria:**
  - Given an authenticated visitor, when logout succeeds, then Profile returns
    to guest state.
  - Given logout fails, when the error is returned, then an existing logout error
    is shown.
- **Test Scenarios:**
  - Successful logout: **implemented but native/session behavior unverified**.
  - Logout failure.
- **Regression Suite:** Yes.
- **Requirement Traceability:** Analysis Login scope.
- **Demo Scope:** Select Log out and show guest mode.
- **Business Value:** Lets a visitor end account use on a shared device.
- **Open Questions:** Account-level sign-out semantics for Supabase/Supabase
  session revocation are not independently verified.

### Epic: UCLL room booking

**Purpose:** Describe the existing external room-booking entry and QR flow.

**Scope:** Direct UCLL booking access, camera permission, UCLL URL validation,
and scanned room-link opening.

**Relevant requirements:** Analysis QR scope; README room booking feature.

#### Story_004: Open the UCLL room-booking page

- **Epic:** UCLL room booking
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, Integration
- **Dependencies:** None
- **Description:**  
  As a visitor, I want to open the UCLL booking page so that I can reserve a
  room outside the app.
- **Deliverables:** Direct booking button and external link opening.
- **Business Rules:**
  - Booking is not completed inside the app.
  - The app may display a login reminder for UCLL account access.
- **Acceptance Criteria:**
  - Given the Book screen, when Open booking page is selected, then the
    configured UCLL booking URL is opened externally.
  - Given external navigation fails, then existing retry feedback is shown.
- **Test Scenarios:**
  - Direct open from Book tab.
  - Direct open from welcome/map/profile entry points.
  - Navigation failure.
- **Regression Suite:** Yes.
- **Requirement Traceability:** Analysis QR scope.
- **Demo Scope:** Open the configured UCLL booking page from the app.
- **Business Value:** Provides access to official UCLL room reservation.
- **Out of Scope:** In-app booking or room availability data.

#### Story_005: Scan an approved UCLL room QR code

- **Epic:** UCLL room booking
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, Integration, Security
- **Dependencies:** None
- **Description:**  
  As a visitor, I want to scan a room QR code so that I can open its UCLL
  booking details.
- **Deliverables:** Camera activation, permission states, QR capture, UCLL URL
  validation, and room display.
- **Business Rules:**
  - Only HTTPS URLs on `ucll.be` or a subdomain are accepted.
  - HTTP, malformed, foreign-domain, and fake-suffix URLs are rejected.
  - The `rooms` parameter is displayed when present.
  - A past valid `start` value is moved to the next half-hour; future or invalid
    values remain unchanged.
- **Acceptance Criteria:**
  - Given an allowed UCLL URL, when scanned, then the app accepts it and shows
    the room when `rooms` exists.
  - Given a malformed, HTTP, or foreign URL, when scanned, then invalid-code
    feedback is shown.
  - Given a past valid start timestamp, when parsed, then it is updated to the
    next half-hour while other parameters remain.
- **Test Scenarios:**
  - Accepted HTTPS UCLL URL.
  - Rejected HTTP, malformed, and foreign-host examples.
  - Past, future, invalid, timezone-bearing, and date-only `start` values.
- **Regression Suite:** Yes. Parser behavior is verified by Cypress unit-style
  tests; native camera capture is **unverified**.
- **Requirement Traceability:** Analysis QR scope; ADR002.
- **Demo Scope:** Scan a printed UCLL test QR and show accepted or invalid
  feedback.
- **Business Value:** Shortens navigation from a physical room to booking details.
- **Open Questions:** The exact UCLL host and parameter formats remain open.

#### Story_006: Control QR scanner permissions and lifecycle

- **Epic:** UCLL room booking
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, Integration
- **Dependencies:** None
- **Description:**  
  As a visitor, I want clear camera permission feedback and scanning to stop
  when I leave the Book tab.
- **Deliverables:** Camera permission check/request/open-settings states, retry,
  and scanner deactivation on route leave.
- **Business Rules:**
  - Camera permission is required for native scanning.
  - The app stops scanning when leaving the Book tab.
  - There is no separate scanner cancel button.
  - Accepted QR links open externally only after a student taps Open room booking.
- **Acceptance Criteria:**
  - Given camera permission is not determined, when the visitor allows it, then
    the scanner starts.
  - Given permission is denied, when denied state is shown, then the visitor can
    open device settings; a separate retry action is shown for scanner errors.
  - Given the visitor leaves Book, then the scanner becomes inactive.
- **Test Scenarios:**
  - Permission undetermined, granted, and denied.
  - Camera start/retry/check errors.
  - Leaving and reopening the Book tab.
- **Regression Suite:** Yes for UI/lifecycle; native permission outcomes are
  **unverified on a physical phone**.
- **Requirement Traceability:** Analysis QR scope and constraints.
- **Demo Scope:** Deny, allow, and reopen camera access; leave and return to
  the Book tab.
- **Business Value:** Makes QR scanning understandable and prevents unexpected
  camera use.

### Epic: Language and appearance settings

**Purpose:** Describe the existing local language and dark-mode preferences.

**Scope:** English/Dutch selection and light/dark palette switching.

**Relevant requirements:** Analysis settings scope; README settings feature.

#### Story_007: Switch app language

- **Epic:** Language and appearance settings
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, Persistency
- **Dependencies:** None
- **Description:**  
  As a visitor, I want to switch between English and Dutch so that app copy and
  stop information match my language.
- **Deliverables:** Welcome and Profile language controls, English/Dutch
  dictionaries, and persisted Zustand setting.
- **Business Rules:**
  - Supported values are `en` and `nl`.
  - The welcome/home can switch immediately.
  - Translated stop fields are used when available.
- **Acceptance Criteria:**
  - Given Dutch is selected, when screens rerender, then navigation and app copy
    use Dutch.
  - Given English is selected, when screens rerender, then navigation and app copy
    use English.
  - Given the app reloads, then the persisted selected language remains active.
- **Test Scenarios:**
  - Welcome quick switch.
  - Profile radio selection and back navigation.
  - Persisted Dutch/English reload.
- **Regression Suite:** Yes.
- **Requirement Traceability:** Analysis settings scope; ADR003.
- **Demo Scope:** Switch language on Welcome or Profile and show immediate copy
  changes.
- **Business Value:** Supports the primary English/Dutch student audiences.
- **Out of Scope:** Additional locales and remote translation management.
- **Open Questions:** Translation ownership and completeness are not assigned.

#### Story_008: Switch and persist dark mode

- **Epic:** Language and appearance settings
- **Delivery Context:** MVP
- **Layer Tags:** Front-End, Persistency
- **Dependencies:** None
- **Description:**  
  As a visitor, I want to switch dark mode on or off so that I can read the app
  in my preferred appearance.
- **Deliverables:** Profile switch, light/dark palettes, status-bar theme
  update, and persisted Zustand setting.
- **Business Rules:**
  - Dark mode is user-controlled and does not follow the device automatically.
  - Light and dark palettes must maintain the existing readable contrast.
- **Acceptance Criteria:**
  - Given the Profile switch, when dark mode is enabled, then app screens use the
    dark palette and status bar style.
  - Given dark mode is disabled, then app screens use the light palette.
  - Given the app reloads, then the persisted appearance remains active.
- **Test Scenarios:**
  - Toggle both directions.
  - Verify key card, text, and switch contrast.
  - Reload with dark mode enabled.
- **Regression Suite:** Yes.
- **Requirement Traceability:** Analysis settings scope; ADR003.
- **Demo Scope:** Toggle dark mode, navigate across screens, and reload.
- **Business Value:** Gives visitors control over readable app appearance.
- **Out of Scope:** Automatic operating-system theme synchronization.
- **Open Questions:** A future device-synchronized theme mode is not approved.
