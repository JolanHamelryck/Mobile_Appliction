# Test Results: assignment-features

## Automated verification

On 2026-12-30, the assistant ran these checks against the existing application
at commit `92836bd`, using an isolated web server on port 8082:

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Passed |
| `npm run build-storybook` | Passed |
| `CYPRESS_baseUrl=http://localhost:8082 npm run cypress:run` | 36 tests passed across seven browser specs |
| Login spec with `CYPRESS_SUPABASE_E2E=true` and placeholder test values | 2 tests passed, including mocked success and browser session restoration |

The two login tests were a separate run; form rendering was also included in
the 36-test suite. No live credentials were used. In the optional login mode,
the test intercepts the Supabase token request and returns a synthetic session:
despite the environment variable's name, this is **not a live login test**.

An earlier testing-agent attempt reported that it could not run tests in its
environment. The results above are from the subsequent assistant-run checks.
The tests are browser-based; they do not prove physical-device behavior.

## Results by story

| Story | Evidence and limitations |
| --- | --- |
| Story_001: Login | Form and error scenario passed in the full suite; mocked success passed separately. Real Supabase login was not tested. |
| Story_002: Session restoration | Mocked browser session restoration passed. Real and native sessions were not tested. |
| Story_003: Logout | Implementation exists, but no dedicated automated success or failure test was found. |
| Story_004: Booking page | Browser navigation and a stubbed external-open request passed. The external site and native opening were not tested. |
| Story_005: QR code | URL validation, room extraction, and timestamp parser tests passed. Physical camera capture was not tested. |
| Story_006: Scanner lifecycle | Leaving and reopening the Book tab passed in the browser. Physical camera permission, startup, and shutdown were not tested. |
| Story_007: Language | English/Dutch switching and translated UI across page visits passed in browser tests. Native persistence was not tested. |
| Story_008: Dark mode | Browser switching, selected contrast checks, and reload persistence passed. Native persistence was not tested. |

See [login tests](../../../cypress/e2e/login.cy.ts),
[booking tests](../../../cypress/e2e/booking.cy.ts), and
[settings tests](../../../cypress/e2e/settings.cy.ts) for exact coverage.

## Remaining verification

- Sign in and out using a dedicated test account against the live Supabase
  project, and verify session restoration. Never put real or reused passwords
  in test logs or committed documentation.
- On the intended physical phone, allow camera access, scan a real UCLL room
  QR code, inspect the result, and open the booking link. Test denied
  permission and leaving the Book tab where practical.
- Confirm actual UCLL QR URL formats and whether the external booking page is
  available. Accepted UCLL-domain URLs are not proof that a room exists.
- Verify language and dark-mode persistence on the intended native device.
