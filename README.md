# PlayArena — Frontend

**Tagline:** Book Your Ground. Build Your Team. Play Your Game.

A modern, responsive React + Vite + Tailwind CSS frontend for the PlayArena sports ground booking platform. This repository contains **only frontend code**, structured with separated mock preview data and API-ready Axios service modules for future Spring Boot backend integration.

## Tech Stack

- **React 19** + **Vite** (JavaScript)
- **Tailwind CSS v4**
- **React Router DOM**
- **Axios** (pre-configured with `VITE_API_BASE_URL` and JWT interceptor)
- **Lucide React** icons
- **Recharts** analytics charts

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:8080/api` | Base URL for your Spring Boot REST API |
| `VITE_USE_MOCK_DATA` | `true` | Set to `false` once the live backend is connected |

## Preview Login Accounts

Use the quick-fill buttons on `/login` or enter manually:

- **Player:** `player@playarena.in` / `Password@123`
- **Ground Owner:** `owner@playarena.in` / `Password@123`
- **Admin:** `admin@playarena.in` / `Password@123`

Public registration (`/register`) allows only **Player** and **Ground Owner** accounts.

## Project Structure

```
src/
  assets/images/      # Local high-resolution sports venue photographs
  components/         # Reusable UI (GroundCard, MediaFrame, Modal, StatusText, StatBlock)
  context/            # AuthContext, ToastContext, AppDataContext
  data/               # Separated mock dataset (mockData.js)
  hooks/              # useAuth, useToast
  layouts/            # PublicLayout, DashboardLayout
  pages/
    public/           # Home, About, Explore Grounds, Ground Details, Sports, Tournaments, Contact
    auth/             # Login, Register
    player/           # Player Overview, Bookings, Teams, Tournaments, Reviews
    owner/            # Owner Overview, My Grounds, Add Ground, Availability, Requests/History, Revenue
    admin/            # Admin Overview, Users, Owners, Approvals, Grounds, Bookings, Tournaments, Reviews, Complaints, Reports
    shared/           # Profile & Password Settings
  routes/             # ProtectedRoute, RoleBasedRoute
  services/           # api.js, authService, groundService, bookingService, teamService, tournamentService, reviewService, adminService
  utils/              # Constants and formatting helpers
  App.jsx
  main.jsx
  index.css
```

## Notes

- No backend, database, or SQL files are included.
- Bookings, approvals, team actions, and reviews update client-side preview state only until connected to the live backend API.

<!-- milestone-31 -->

<!-- milestone-32 -->

<!-- milestone-33 -->

<!-- milestone-34 -->

<!-- milestone-35 -->

<!-- milestone-36 -->

<!-- milestone-37 -->

<!-- milestone-38 -->

<!-- milestone-39 -->

<!-- milestone-40 -->

<!-- milestone-41 -->

<!-- milestone-42 -->

<!-- milestone-43 -->

<!-- milestone-44 -->

<!-- milestone-45 -->

- PR 25 checklist item
