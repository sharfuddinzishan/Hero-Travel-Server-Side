# Hero Travel Server

Server side of Hero Travel tour booking website.
Made with Node, Express and MongoDB.

## Live Link

- Server API: https://hero-travel-server.netlify.app/api/packages
- Website: https://hero-travel-client.netlify.app

## Client Repo

Frontend code is in this repo: https://github.com/sharfuddinzishan/Hero-Travel-Client-Side

## Technology

- Node.js
- Express 5
- MongoDB Atlas
- Netlify Functions (deploy)

## API

- `GET /api/packages` - all tour packages
- `POST /api/packages` - add new package
- `GET /api/packages/:tourPackageID` - single package
- `GET /api/titles` - only title of all packages
- `POST /api/booking` - insert new booking
- `GET /api/tours` - all booking
- `GET /api/user/tour?bookingid=` - single booking
- `GET /api/user/bookingshistory?q=email` - booking list by user email
- `PUT /api/user/tour/:bookingID?action=` - update booking status
- `DELETE /api/user/tour/:bookingID` - delete booking
- `PUT /api/admin/package/update/:packageID` - update package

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
