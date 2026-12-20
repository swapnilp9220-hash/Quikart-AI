# QUICKKART AI

Responsive quick-commerce grocery MVP built with React, Vite, Express, and optional MongoDB.

## Demo mode

The API runs in temporary in-memory demo mode when `MONGODB_URI` is absent or unreachable. Demo accounts, products, carts and orders are temporary and reset when the server restarts. MongoDB mode is enabled by setting a valid URI.

## Run

```powershell
cd client
npm install
npm run dev
```

```powershell
cd server
npm install
npm start
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000  
Health: http://localhost:5000/api/health

## Environment variables

Copy `.env.example` to `.env`:

- `PORT`: API port, default 5000
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret
- `OPENAI_API_KEY`: optional; without it the assistant clearly runs in demo mode
- `CLIENT_URL`: frontend origin

## Demo accounts

- Customer: `demo@quickkart.ai` / `Demo@123`
- Admin: `admin@quickkart.ai` / `Admin@123`

Logout is implemented by clearing the JWT and user data from browser local storage.

## MongoDB seed

Configure `MONGODB_URI`, copy `.env.example` to `.env`, then:

```powershell
cd server
npm run seed
```
