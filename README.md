# Drone Security Command System

A full-stack command center concept for law-enforcement drone teams. The system pairs a Node/Express backend that simulates live drones, targets, officer comms, and audit logs with a Vite + React dashboard that keeps every control, page, and button interactive.

## Features

- **Real-time drone telemetry** with active/standby/offline states, battery, altitude, and live map positions that refresh every five seconds.
- **Tracking dashboard** to add vehicles or persons, set threat levels, and jump to the map focus instantly.
- **Secure communications hub** with encrypted messaging workflow, officer pings, broadcast controls, and video/voice channel toggles.
- **Emergency tooling** including confirmation modal, reason capture, and simulated 95% success shutdown API with audit logging.
- **Operational audit trail** surfaces every command, search, broadcast, and shutdown in the right-panel log and backend `/api/operations` endpoint.

## Tech Stack

- Frontend: React 18 + TypeScript + Vite
- Backend: Node.js 20, Express 5, CORS, UUID
- Tooling: npm, Vite dev server, Nodemon for the API

## Prerequisites

- Node.js 20+ and npm 10+

## Setup

```bash
# from repo root install both apps
yarn install # optional; or run the commands below separately

# backend deps
cd server && npm install

# frontend deps
cd ../client && npm install
```

> Tip: the repo already has `node_modules` ignored globally, so you can work from the root folder without noise.

## Running Locally

Use two terminals so the API and UI stay in sync.

```bash
# Terminal 1 - backend API
cd server
npm run dev
# serves http://localhost:4000 with REST endpoints

# Terminal 2 - frontend dashboard
cd client
npm run dev -- --host
# open the Vite URL (default http://localhost:5173)
```

The dashboard points to `http://localhost:4000` by default. If you need to target another host/port, create `client/.env` with `VITE_API_URL=https://your-host:port`.

## Useful Scripts

| Location | Script | Description |
| --- | --- | --- |
| `server` | `npm run dev` | Nodemon-powered Express server |
| `server` | `npm start` | Production server run |
| `client` | `npm run dev` | Vite dev server with HMR |
| `client` | `npm run build` | Type checks + production bundle |

## Interaction Checklist

Every button and call-to-action triggers something real:

- Drone action buttons issue API commands (`navigate`, `start_tracking`, `return_base`, `record`, `snapshot`).
- Shutdown buttons open the modal and call the backend with audit logging.
- Map markers, tracker cards, and alert chips all update selection state with toasts.
- Tracking form persists new targets through `/api/targets`.
- Comms page sends encrypted messages, toggles channels, pings officers, and broadcasts alerts.
- Toasts, video feed selectors, filters, and quick actions all respond immediately for tactile feedback.

You can explore API data directly at:

- `GET http://localhost:4000/api/state`
- `GET http://localhost:4000/api/operations`

Have fun running the command center locally! 🚁
