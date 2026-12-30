Login
Email : r1234567@ucll.be Password : r1234567

https://ucll-tour-app.vercel.app/

# UCLL Virtual Tour

A mobile-friendly campus guide for students at UCLL (UC Leuven-Limburg). The
app introduces students to campus places through a simple virtual tour.

## Target audience

- Prospective students visiting UCLL for the first time
- New and current students who want to find useful places and feel at home on
  campus

## Features

- Guided campus stops with student tips, photos or neutral placeholders.
- A schematic floor map and a list of stops.
- Persistent progress, favourites, English/Dutch and light/dark settings.
- Tap the Tour tab to return to the welcome screen without clearing progress.
- Optional Supabase login; guests can explore without an account.
- A Book navigation tab with UCLL room booking links and room QR scanning.
- iOS and Android apps and a browser preview for development and Cypress.

## Roadmap

- [x] Create the welcome, campus tour, and guest profile screens
- [x] Add Supabase email/password sign-in
- [x] Add a schematic map, favourites, languages and dark mode
- [x] Add room QR scanning and school booking links
- [ ] Add and verify real campus location data and photos
- [ ] Test the app and camera on an iPhone
- [ ] Test the app and camera on an Android device

## Alternatives and competitors

- **Google Maps** — provides general maps and directions, but not a UCLL-focused
  introduction or student tips.
- **UCLL website** — provides official school information, but is not a guided,
  mobile campus tour.
- **Other campus guide and virtual tour apps** — may offer campus navigation,
  but this app is focused on UCLL students and campus-specific information.

## Run locally

Install dependencies and start Expo:

```sh
npm install
npm start
```

Press `i` to open the iOS Simulator, or use Expo Go on an iPhone. The web
target is kept for browser preview and Cypress tests:

```sh
npm run web
```

The app icon appears in a new native build, not in Expo Go.

The room QR scanner needs camera permission. Start a new Expo Go session after
adding the camera dependency. The custom iOS permission message requires a new
native build; Expo Go uses its own permission message. Test QR scanning on a
physical device.

### Build an Android APK

Install a JDK and the Android SDK, then generate the Android project and
build a standalone APK:

```sh
npx expo prebuild --platform android --no-install
cd android
./gradlew assembleRelease --no-daemon --max-workers=2 \
  '-Dorg.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=768m'
```

The APK is at `android/app/build/outputs/apk/release/app-release.apk`.
The generated project uses Expo's debug signing key: this is suitable for a
school submission but not for publishing to Google Play. The APK embeds the
configured `EXPO_PUBLIC_` values; never put secrets in them.

## Configuration and Supabase

Set these public values in a local `.env` file and in the Vercel environment:

```text
EXPO_PUBLIC_SUPABASE_URL=<your-supabase-project-url>
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-supabase-publishable-key>
```

Do not put secrets or service-role keys in client environment variables. With
Supabase unconfigured, the tour uses the included sample stops; login requires
Supabase.

For a new database, run `supabase/schema.sql` in the Supabase SQL editor, then
run `supabase/stops_nl.sql`. For an existing `tour_stops` table, run only the
second file. It adds Dutch columns, seeds the six sample translations, updates
the sample stop texts, floors and photos, and removes the old duplicated library
placeholder.
The existing read-only RLS policy remains in place. Upload real stop photos to
Supabase Storage and update their image URLs separately.

For an existing database, run `supabase/map_layout.sql` to update the six
sample stops' floors and schematic map coordinates. It overwrites those
fields, so back up any custom positions first. The map is not a real floor plan.
The app also updates unchanged legacy sample positions when reading them;
customized positions are left as stored.

## Tests and Storybook

Start `npm run web` on port 8081, then in another terminal run:

```sh
npx tsc --noEmit
npm run build-storybook
npm run cypress:run
```

Use `npm run storybook` for the interactive component catalog.

To run the mocked login and session-restore test, provide test values through
Cypress environment variables:

```sh
CYPRESS_SUPABASE_E2E=true \
CYPRESS_TEST_EMAIL=your-test-account@example.com \
CYPRESS_TEST_PASSWORD=your-test-password \
npx cypress run
```

Keep real credentials out of the repository and README.

## Web deployment

Build the static web app with:

```sh
npx expo export --platform web
```

Deploy the generated `dist/` folder to a host that provides HTTPS. The PWA
manifest and service worker support installation and offline access to the
app shell and previously visited screens.

## Known limits

- The map is not based on the real layout i cannot do that at this moment.
- Room booking happens on UCLL's site, not in this app. See
  [booking QR codes](docs/booking-qr.md).
- If the scanning of the QR code does not work it means the allowed link is wrong and would be an easy fix.
