# Hero Travel Server

Server side of Hero Travel tour booking website.
Made with Node, Express and MongoDB.
Tour package and booking data are saved in MongoDB Atlas.

## Live Link

- Server API: https://hero-travel-server.netlify.app/api/packages
- Website: https://hero-travel-client.netlify.app

## Client Repo

Frontend code is in this repo: https://github.com/sharfuddinzishan/Hero-Travel-Client-Side

## Demo Account

Demo account is for the website login, not for this server.
Demo account info is also shown below the login and register form in the website.
Type it manually in the form. There is no one-click login.

- Demo Admin: `admin@herotravel.com` / `123456`
- Demo User: `user@herotravel.com` / `123456`

## Features

- Tour package API: add package, see all package, see single package, update and delete package
- Booking API: insert new booking, see all booking, see booking by user email
- Booking status update: approve and cancel booking from admin dashboard
- User can cancel, update and delete own pending booking from My Tours page
- Sample tour package seed for new database

## Technology

- Node.js
- Express 5
- MongoDB Atlas
- Netlify Functions (deploy)

## API

Package:

- `GET /api/packages` - all tour packages
- `POST /api/packages` - add new package
- `GET /api/packages/:tourPackageID` - single package
- `GET /api/titles` - only title of all packages
- `PUT /api/admin/package/update/:packageID` - update package
- `DELETE /api/admin/package/:packageID` - delete package

Booking:

- `POST /api/booking` - insert new booking
- `POST /api/user/tour` - insert new booking from user
- `GET /api/tours` - all booking
- `GET /api/user/tour?bookingid=` - single booking
- `GET /api/user/bookingshistory?q=email` - booking list by user email
- `PUT /api/user/tour/:bookingID?action=` - update booking status.
  `action=confirm` for approve, `action=cancel` for cancel
- `PUT /api/user/tour/update/:bookingID` - update booking information
- `DELETE /api/user/tour/:bookingID` - delete booking
- `DELETE /api/admin/tour/:bookingID` - delete booking from admin

## Run in Local

```
npm install
npm start
```

Before run, copy `.env.example` to `.env` and put your own values.
Then open `http://localhost:4000/api/` - it will show `Welcome Hero Travel App`.

For sample tour package in new database:

```
npm run seed
```

## Env

- `MONGODB_URI` - MongoDB Atlas connection link. Database name is `herotravel`.
- `PORT` - only for local run. Default 4000.

## Deploy in Netlify

1. Add this repo in Netlify. Function and redirect setting are in `netlify.toml`.
2. Add the env variables above in Netlify site settings.
3. Deploy. API link will be like `https://your-server-site.netlify.app/api/packages`.
4. Put that server link + `/api` in client site `VITE_API_URL`.
   Client repo: https://github.com/sharfuddinzishan/Hero-Travel-Client-Side
