# Traveller

Traveller is a small Express API serving destination data.

## Run locally

Requires Node.js 20 or newer.

```powershell
npm install
npm start
```

The API is available at:

- `http://localhost:3000/api/destinations`
- `http://localhost:3000/health`

This project currently serves JSON endpoints; it does not include a browser-based frontend.

## Run end-to-end tests

Start the app in one terminal, then in another run:

```powershell
npx playwright install chromium
npm run test:e2e
```
