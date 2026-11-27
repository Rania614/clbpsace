# Collabspace

Frontend for Collabspace, a workspace where remote teams manage projects, tasks, chat, files and meetings in one place. Built from the Team C Figma design against the CollabSpace AI REST API.

## Stack

- React 19 + TypeScript (strict) + Vite
- Tailwind CSS v4, with design tokens taken from the Figma design system
- React Router for routing (pages are code-split)
- TanStack Query for server state, axios for HTTP
- React Hook Form + Zod for forms and validation

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

| Script           | What it does                        |
| ---------------- | ----------------------------------- |
| `npm run dev`    | Start the dev server                |
| `npm run build`  | Type-check and build for production |
| `npm run lint`   | Run ESLint                          |
| `npm run format` | Format the source with Prettier     |

### Environment

| Variable            | Example                                     |
| ------------------- | ------------------------------------------- |
| `VITE_API_BASE_URL` | `https://collabspace.huma-volve.com/api/v1` |

### Demo accounts

| Role            | Email                  | Password      |
| --------------- | ---------------------- | ------------- |
| Administrator   | `admin@collabspace.ai` | `password123` |
| Project Manager | `pm@collabspace.ai`    | `password123` |

## Project structure

```
src/
  app/          App shell: providers, router, layout and navigation
  components/   Shared, presentational UI kit with no business logic
  features/     One folder per domain (auth, dashboard, projects, tasks…)
    <feature>/
      api.ts         Calls to the REST API
      hooks.ts       Query and mutation hooks
      components/    UI that belongs to this feature only
      pages/         Route-level screens
  lib/          Framework-agnostic helpers (API client, hooks, utils)
  styles/       Global styles and design tokens
```

Two rules keep the structure predictable:

1. A feature only reaches into another feature through its public `index.ts` (for example, the dashboard renders `AskAiCard` from `features/assistant`). Anything more general moves down into `components/` or `lib/`.
2. Components never call the API directly. Data flows `page → hook → api.ts → apiClient`, so swapping or mocking the backend only touches `api.ts`.

## API integration

- One `apiClient` attaches the Sanctum bearer token and unwraps the `{ success, message, data }` envelope.
- A `401` response clears the session and sends the user back to sign in.
- Laravel `422` validation errors are mapped onto the matching form fields.
- With **Remember me** checked, the token goes in `localStorage`; otherwise it lives in `sessionStorage` for the tab session only.
"# collabpspace" 
"# clbpsace" 
