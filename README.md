# TripFlow — Mobile-first Trip Management & Booking Prototype

TripFlow is a static, mobile-first travel booking and organizer management frontend built with **HTML5, CSS3 and Vanilla JavaScript ES modules**. It is designed to run directly in a browser and deploy to GitHub Pages without a build step.

## Features

### Traveler
- Home page with featured trips, destinations and upcoming booking preview
- Explore approved trips with destination/name search, category filter and price/date sorting
- Trip detail view with itinerary information, included/excluded services and organizer contact
- Booking form with seat validation and automatic total calculation
- Clearly labelled demo payment flow (no real payment is taken)
- Booking list with status filters
- Editable local demo profile

### Organizer
- Compact dashboard statistics and booking activity
- Create, edit, view and delete trips
- New trips start in **Pending** status
- Demo approval controls for Pending, Approved, Rejected and Completed
- Only Approved trips are visible in Traveler Explore
- Booking management and local booking-status updates
- Trip history and organizer profile

### Shared
- Traveler / Organizer demo role switcher
- Light and dark themes
- Toast messages, form validation, responsive modal sheets
- Local browser persistence with `localStorage`
- Mobile bottom navigation and desktop-friendly layouts

## Important demo limitations
This project has **no backend, authentication, real Admin panel, server-side approval, or payment gateway**. Data is stored in the current browser only. The demo payment action changes the local booking status and does not charge money. Approval controls are explicitly demo controls and are not secure admin permissions.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. If your browser blocks JavaScript ES modules on `file://`, use a simple static preview server (for example VS Code Live Server) or publish to GitHub Pages. No project build is required.

## Upload to GitHub
1. Sign in to GitHub and create a new repository, for example `tripflow`.
2. Extract the ZIP on your computer or phone.
3. Upload the contents of the `TripFlow` folder to the repository root. Ensure `index.html` is at the root (not nested inside another folder).
4. Commit the files to the `main` branch.

## Deploy with GitHub Pages
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for the Pages deployment to finish. GitHub will show the published website URL in Settings → Pages.

The URL normally looks like `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Project structure

```text
TripFlow/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── data.js
│   ├── traveler.js
│   ├── organizer.js
│   ├── booking.js
│   └── storage.js
└── assets/
    └── images/
```

## Customization
- Edit sample trips in `js/data.js`.
- Change colors, spacing and breakpoints in `css/style.css`.
- Traveler UI is in `js/traveler.js`; organizer UI is in `js/organizer.js`.
- Booking calculations are in `js/booking.js`; persistence is in `js/storage.js`.
- External demo photos use Unsplash URLs with placeholder fallbacks. Replace these URLs with your own licensed images if desired.
