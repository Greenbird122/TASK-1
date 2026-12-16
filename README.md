# MaziwaHub

Delivery and payout system for Elgon Valley Dairy Cooperative (BIT 3120 CAT).

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create your environment file:
   ```
   cp .env.example .env
   ```
   Open `.env` and set a strong value for `JWT_SECRET`.

## Run the server

```
npm start
```

The API listens on `http://localhost:3000`.

For auto-reload while developing:

```
npm run dev
```

## Test token

Create a Bearer token for Postman or curl:

```
node scripts/make-token.js 1 clerk
```

The first argument is the user id. The second is the role. The token is signed with `JWT_SECRET` from `.env`.

## API routes

- `GET /api/deliveries` - list all deliveries (login required)
- `POST /api/deliveries` - save a delivery (login required)

Send the token as `Authorization: Bearer <token>`.

## Troubleshooting

- If `POST /api/deliveries` returns `401` with a fresh token, a stale `node server.js` may still be running on port 3000. Stop it and start again:
  ```
  taskkill /PID <pid> /F
  npm start
  ```
  Find the pid with `netstat -ano | findstr :3000`.
- If the token script prints an error about `JWT_SECRET`, copy `.env.example` to `.env` and set `JWT_SECRET`.

## Old behaviour (demo)

To see the previous version on port 3001:

```
node demo/legacy-app.js
```

Make a token for it with:

```
node demo/legacy-token.js
```