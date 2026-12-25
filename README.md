# Cooli — Early Full-Stack Web Application

A full-stack Cooli web repository containing an earlier frontend and backend implementation, centered on registration and sign-in.

## Features

- Login, sign-up, email verification and password recovery screens
- Protected and public frontend routes
- Backend auth endpoints, user model and health route
- React frontend with Firebase and Express backend

## Technology

React, Tailwind CSS, Vite, Firebase Authentication, Node.js, Express, MongoDB/Mongoose and JWT.

## Getting started

```sh
git clone https://github.com/lokeshkumarrongali/Cooliwebsite.git
cd Cooliwebsite
cd Cooli/backend
npm ci
cp .env.example .env
# Supply your own configuration
npm run dev
```

In a separate terminal: from the repository root, run `cd Cooli/frontend`, `npm ci`, copy `.env.example` to `.env`, configure Firebase and `VITE_API_URL`, and run `npm run dev`. API health route: `/api/v1/health`. Do not commit actual credentials.

## Project structure

- `Cooli/backend/` — API and database logic
- `Cooli/frontend/` — frontend code and pages
- `Cooli/test_firebase.html` — Firebase integration experiment

## Notes

For the current interface, see the [live Cooli dashboard](https://cooli-frontends.vercel.app/dashboard) and [frontend repository](https://github.com/lokeshkumarrongali/cooli-frontend). This repository is an earlier version, not necessarily the deployed source.
