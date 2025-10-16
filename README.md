# Walmart State Product Search

A web-based GUI to input a U.S. state and a product query, then fetch and display Walmart search results scoped by representative ZIP codes in that state. Responsive, mobile-friendly UI with grouped results per location.

## Features
- Input a U.S. state and a search term
- Aggregates results for representative ZIP codes per state
- Clean, responsive layout (desktop and mobile)
- Works without API credentials via deterministic mock data

## Stack
- Backend: Node.js (Express), `undici` for HTTP, `cors`, `dotenv`
- Frontend: React + Vite + TypeScript

## Quick start

Prerequisites: Node 18+.

1. Install server deps:
   ```bash
   npm install
   ```
2. Install client deps and build:
   ```bash
   cd client
   npm install
   npm run build
   cd ..
   ```
3. Run server:
   ```bash
   PORT=3000 node server.js
   ```
   Visit http://localhost:3000

## Configuration (optional)
To use real Walmart data via RapidAPI, create a `.env` file in the project root:
```bash
RAPIDAPI_KEY=your-rapidapi-key
RAPIDAPI_HOST=walmart-data.p.rapidapi.com
PORT=3000
```
Without a key, mock results are shown (consistent per state/query for easy testing).

## API
- `GET /api/states` → list of states `{ code, name }`
- `GET /api/search?state=CA&q=laptop` → grouped results by representative ZIPs in the state

## Notes
- The backend serves the production build from `client/dist` if present; otherwise a simple placeholder page.
- You can develop the frontend via `npm run dev` inside `client` and use the proxy to the server at port 3000.
