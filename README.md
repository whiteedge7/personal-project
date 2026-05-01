# TypeScript training — full-stack app

This repository contains a **Vite + React** client and an **Express** API with session login and SQLite. Use the steps below to run everything locally.

## Prerequisites

- **Node.js** (LTS recommended)
- **npm** (comes with Node.js)

## Initial setup

### 1. Install dependencies

From the **repository root** (where this `README.md` lives):

```bash
npm install
```

This installs dependencies for the root workspace and for the `client` and `server` packages.

### 2. Create environment variables

1. Copy the example env file:

   ```bash
   copy .env.example .env
   ```

   On macOS or Linux, use:

   ```bash
   cp .env.example .env
   ```

2. Open `.env` and set **`SESSION_SECRET`** to a long random string. This value signs session cookies and must be kept private.

3. Optional: change **`PORT`** (API default is `3001`), **`SEED_USERNAME`**, and **`SEED_PASSWORD`**.

The first time the database is empty, the server creates one user from **`SEED_USERNAME`** and **`SEED_PASSWORD`**.

## Run the app (development)

Start **both** the API and the Vite dev server with one command from the repository root:

```bash
npm run dev
```

What starts:

| Process | Role | URL |
|--------|------|-----|
| Server workspace | Express API | `http://localhost:3001` |
| Client workspace | Vite + React | `http://localhost:5173` |

Open **`http://localhost:5173`** in your browser. The Vite dev server **proxies** requests under `/api` to the API on port 3001, so cookies and login work without extra CORS setup.

### Sign in

Use the seeded credentials from your `.env` (defaults if unchanged):

- **Username:** value of `SEED_USERNAME` (often `demo`)
- **Password:** value of `SEED_PASSWORD` (often `demo123`)

Then open **Dashboard** from the landing flow or go to `/dashboard` after logging in.

### Run client or server alone (optional)

From the repository root:

```bash
npm run dev -w client
```

```bash
npm run dev -w server
```

For normal development, prefer **`npm run dev`** so both run together.

## Production build and start

1. Build the client and compile the server:

   ```bash
   npm run build
   ```

2. Set **`NODE_ENV=production`** in `.env` (or your host environment) so session cookies use `Secure` and the API can serve the built SPA.

3. Start the API (which serves **`client/dist`** when production mode and the folder exist):

   ```bash
   npm start
   ```

Point users at the URL where the Express app listens (by default **`http://localhost:3001`** if `PORT` is unchanged).

## Troubleshooting

- **`SESSION_SECRET is required`** — Add `SESSION_SECRET` to `.env` at the **repository root**.
- **Cannot log in / wrong password** — Delete the SQLite database folder **`server/data/`**, restart the server, and let it seed again from `.env`, or update the user in the database.
- **Port already in use** — Change **`PORT`** in `.env` or stop the other process using that port.

## Project layout

- **`client/`** — React app (Vite)
- **`server/`** — Express API and SQLite under `server/data/` (gitignored)
- **`src/`** — Optional standalone TypeScript exercises (separate from the client build)
