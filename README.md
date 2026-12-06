# IronPulse Fitness

A full-stack fitness gym and ecommerce demo built with React, Vite, Tailwind CSS, Express, and MongoDB-ready configuration.

## Features

- Responsive fitness and gym homepage
- Services, membership, and contact pages
- Product catalog, product details, filtering, and search
- Cart, checkout demo, authentication demo, and member dashboard
- Express API health, product, authentication, membership, and contact endpoints
- MongoDB configuration and Razorpay environment placeholders

## Run locally

Start the API:

```powershell
cd server
npm install
npm run dev
```

Start the client:

```powershell
cd client
npm install
npm run dev
```

Open http://127.0.0.1:5173

## Environment

Copy `server/.env.example` to `server/.env` and add:

- MongoDB Atlas URI
- JWT secret
- Razorpay test keys
- Cloudinary credentials

Demo accounts, cart state, memberships, and contact submissions run locally until the database and integrations are configured.
