# RaahSaath

RaahSaath is a student-to-student campus carpool platform for daily university commuters in Lahore. Students can offer empty seats, request a pickup, browse nearby routes, and coordinate through WhatsApp.

The interface is designed for FAST-NUCES Lahore and also supports rides for students from LUMS, UCP, COMSATS, Punjab University, and other institutions.

## Features

- **Ride board:** Browse active offering and requesting posts.
- **Smart filters:** Search by route or name and filter by ride type, direction, day, time, area, and women-only preference.
- **Ride posting:** Publish an offer or request with origin, destination, departure time, seat details, cost, recurring days, and WhatsApp contact.
- **Smart matches:** Match a published ride against compatible routes, days, directions, areas, and schedules.
- **Campus route map:** Explore mapped residential areas and jump directly to matching rides.
- **Fuel cost splitter:** Calculate the estimated cost per person and start a ride post with that amount.
- **My posts:** Edit rides, toggle full-seat status, delete posts, and save a reusable student profile.
- **Safety tools:** Report and hide unsuitable posts, plus in-app community safety guidance.
- **Light and dark themes:** Theme preference is remembered on the current browser.
- **Responsive navigation:** Desktop header and mobile bottom navigation.

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Motion
- Lucide React
- Browser `localStorage`

## Run Locally

**Prerequisites:** Node.js 18 or newer and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`.

No API key or environment variable is required. Ride posts, reports, profile details, and theme settings are stored in the browser's `localStorage`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript type check |

## Project Structure

```text
src/
  App.tsx                 App state and page sections
  components/             Ride board, map, filters, modals, and UI sections
  data/seedRides.ts       Starter ride data
  services/               Browser localStorage repository
  types/                  Shared ride and profile types
  utils/                  Matching and phone-link helpers
```

## Data Behavior

The app currently runs entirely in the browser:

- Seed rides are loaded on the first visit.
- Creating, editing, reporting, deleting, and seat updates persist in `localStorage`.
- Student profile and theme preferences persist separately.
- Data is not synced across devices or browsers.
- The ride repository is structured for a future database integration such as Firebase or Firestore.

## Safety

Use RaahSaath only for lawful, university-related commutes. Share trip details with a trusted person, meet at public landmarks, verify university IDs, and agree on fare contributions before traveling.
