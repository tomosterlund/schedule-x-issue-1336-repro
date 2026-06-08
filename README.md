# Schedule-X issue 1336 repro attempt

Minimal Next.js / React app for checking
[schedule-x/schedule-x#1336](https://github.com/schedule-x/schedule-x/issues/1336).

## What it does

The app mounts `ScheduleXCalendar` with `useNextCalendarApp` and the Schedule-X
versions from the issue:

- `@schedule-x/calendar@4.6.0`
- `@schedule-x/react@4.1.0`
- `@schedule-x/events-service@4.6.0`
- `@schedule-x/theme-default@4.6.0`
- `@schedule-x/drag-and-drop@3.7.3`
- `next@16.2.1`
- React 19

The Playwright test clicks the internal Schedule-X view selector and date input,
then asserts that the corresponding popup DOM appears.

## Run

```sh
npm install
npm run test:repro
```

For manual testing:

```sh
npm run dev
```

Then open `http://localhost:3000` and click `View` or `Date`.

## Current local result

I could not reproduce the broken dropdown state in this minimal app. The
dropdowns opened successfully in Chromium with:

- `react@19.2.7` / `react-dom@19.2.7`
- `react@19.0.0` / `react-dom@19.0.0`
- `react@19.1.0` / `react-dom@19.1.0`

The checked-in `package.json` currently pins `react` and `react-dom` to
`19.1.0`.
