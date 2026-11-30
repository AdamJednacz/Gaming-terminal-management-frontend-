# GTMS – Frontend

Web dashboard for **GTMS (Gaming Terminal Management System)**, a multi-tenant application for companies that operate gaming terminals. Admins manage their organization, locations, terminals and team; technicians handle terminals and incidents in the field.

Built with **React**, **TypeScript** and **Vite**.

---

## Features

- **Sign-up and sign-in**: account creation with a role (Admin or Technician) and JWT-based sessions.
- **Onboarding**: after signing up, an Admin creates their organization (company name and NIP) before entering the app.
- **Role-based views**: navigation and actions depend on the user's role.
- **Dashboard**: fleet KPIs, availability and open incidents at a glance.
- **Locations**: list of venues with total, online and offline terminals; location details with its terminals, open incidents and recent events.
- **Terminals**: searchable and filterable list, status badges, terminal details with events, telemetry and heartbeat.
- **Incidents**: report, prioritize, assign and resolve terminal problems.
- **Members**: the Admin adds technicians and assigns terminals to them.
- **Settings**: organization and account settings.
- **Responsive design**: dedicated desktop and mobile layouts.
- **Loading, empty and error states** for every data view.

### Roles

| Role | Sees |
|---|---|
| **Admin** | Everything in their organization, including members and organization settings |
| **Operator** | Dashboard, locations, terminal statuses and events; reports and assigns incidents |
| **Technician** | Terminals and incidents of the organization they were added to |

Operators and technicians are added to the organization by its Admin.
---

## Tech stack

- React + TypeScript
- Vite
- Ant Design v5
- SCSS Modules
- TanStack Query (server state, caching, mutations)
- lucide-react (icons)

---

## Getting started

### Prerequisites

- Node.js 20+
- The GTMS backend running locally (see the `backend`)

### 1. Configure the environment

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000
```

### 2. Install and run

```bash
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint the code
```

---

## How it talks to the API

- Every request sends the JWT as a `Bearer` token.
- Server data is fetched and cached with **TanStack Query**: queries for reading, mutations for creating and editing, with cache invalidation after changes.
- The current user (`/auth/me`) provides the role and organization, which drive routing and what is shown in the sidebar.

---

## Project status

- [X] Sign-in and sign-up
- [ ] Organization onboarding
- [ ] Layout (sidebar, top bar, mobile navigation, sign-out)
- [ ] Dashboard
- [ ] Locations and location details
- [ ] Terminals and terminal details
- [ ] Incidents
- [ ] Members
- [ ] Settings
- [ ] Notifications

---



## Author

Adam Jednacz

