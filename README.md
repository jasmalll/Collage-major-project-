# TripFlow — Travel booking and management demo

TripFlow is a static HTML/CSS/JavaScript application designed for GitHub Pages. This upgraded package keeps the existing vanilla-JS project and its trip discovery, trip details, booking, demo-payment, organizer trip management, theme, and browser persistence features, and adds a login-first entry point plus a separate Admin workspace.

## Demo sign-in

| Role | Email | Password |
|---|---|---|
| Traveler | `user@gmail.com` | `user@123` |
| Organizer | `organiser@gmail.com` | `organiser@123` |
| Admin | `admin@gmail.com` | `admin@123` |

**Security warning:** These credentials are intentionally implemented in client-side JavaScript for demonstration. Anyone who downloads the website can inspect them, modify local storage, or bypass the UI. This is not secure authentication and must not be used for real users, private data, or real payments. The Admin area is also a local demo control surface, not a trusted security boundary.

## Included demo workflows

- Login-first screen, show/hide password, validation feedback, and role-specific dashboard navigation.
- Traveler: featured and searchable trips, category filters, sorting, trip details, seat-checked booking, simulated payment, booking history, and profile editing.
- Organizer: dashboard, create/edit/delete trips, booking list and local booking status updates. New trips start as `Pending`; Admin can approve them before they appear in Traveler Explore.
- Admin: overview metrics, user blocking/unblocking, organizer status controls, trip approval/rejection/suspension, booking overview, and local activity history.
- Light/dark theme and localStorage persistence.

## Current architecture and limitations

The supplied project had no Supabase client, backend, authentication service, database migrations, storage bucket, or server-side authorization. This package therefore remains in clearly labelled **demo mode**. Data is saved in the current browser's `localStorage`; it is not shared between devices or different users/browsers. Demo payment does not charge money. Password recovery is not connected. Organizer approval, account blocking, trip approval and role checks only affect this browser's demo interface.

For production, configure Supabase Auth and a database before collecting real user information. A production implementation must:

1. Use Supabase Auth sessions; never store passwords or role claims in frontend code.
2. Put authoritative roles and account status in protected database records, and enforce permissions with Row Level Security (RLS).
3. Add relational `profiles`, `trips`, `bookings`, `organizer_applications`, `notifications`, and `admin_activity_logs` tables with foreign keys and constraints.
4. Add transactional booking logic to prevent duplicate bookings and seat over-allocation; do not rely on browser-side counts.
5. Keep the Supabase service-role key on a trusted server only. A publishable/anon key may be exposed in the frontend only when RLS is correctly configured.
6. Configure Storage policies for trip images and a real payment provider if real payments are needed.

No Supabase project or credentials were present in the supplied ZIP, so no production schema has been applied and no claim of secure Supabase authentication is made.

## Run locally

Because this project uses JavaScript ES modules, serve the folder over HTTP rather than opening the HTML file directly. For example:

```bash
cd TripFlow
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Upload the **contents** of this `TripFlow` folder to the repository root (so `index.html` is at the root).
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
4. Wait for the Pages deployment to complete. The project uses relative asset paths and is suitable for a project Pages URL.

An optional GitHub Actions workflow is included at `.github/workflows/pages.yml` to deploy the repository root using the official Pages actions. Enable **Settings → Pages → Build and deployment → GitHub Actions** if you use it.

## Project structure

```text
TripFlow/
├── index.html
├── README.md
├── .github/workflows/pages.yml
├── css/style.css
└── js/
    ├── app.js
    ├── data.js
    ├── storage.js
    ├── traveler.js
    ├── organizer.js
    └── booking.js
```

## Reset demo data

Use browser developer tools to clear this site's local storage, then reload. This restores the sample trips and sample bookings.
