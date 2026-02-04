# AI Session Manager

A small “production-quality” front-end system built with **Next.js (App Router)** and **TypeScript** that lets users **view, create, and manage AI conversation sessions**.

---

### Session List
- View all sessions (conversations)
- Create a new session
- Navigate to a session detail view
- Delete a session

### Session Detail
- View message history for a session
- Send a new message
- The “AI reply” is mocked
- The API intentionally simulates:
  - random delay
  - random failures (to test reliability + error states)

---

## Tech Stack
- **Next.js (App Router)** + **TypeScript**
- **TanStack React Query** for client data fetching + caching + loading/error states
- **Route Handlers** (`/app/api/...`) to implement mock API endpoints
- **next-themes** for dark mode
- **Zod** for runtime validation of API responses (type safety)
- **Vitest** for unit testing
- **Sentry-like monitoring simulation** via a `reportError()` helper + `/api/monitoring`
