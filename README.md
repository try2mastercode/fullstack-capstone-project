# GiftLink

Give away household items you no longer need, and find free ones.
IBM Full Stack JavaScript Developer capstone project.

## Parts

- `giftlink-backend`: Express and MongoDB API (gifts, search, auth), port 3060
- `giftlink-frontend`: React app, port 3000 in development
- `sentiment`: sentiment analysis service using `natural`, port 3000
- `deployment`: Kubernetes manifests
- `.github`: lint and build workflow, user story template

## Run locally

- Start MongoDB: `docker run -d --name giftlink-mongo -p 27017:27017 mongo:7`
- Copy each `.env.sample` to `.env` and fill it in
- Backend: `cd giftlink-backend`, `npm install`, `npm start` (loads the sample gifts on first run)
- Frontend: `cd giftlink-frontend`, `npm install`, `npm start`
- Sentiment: `cd sentiment`, `npm install`, `PORT=3001 npm start` (port 3000 is taken by the frontend)

## API

- `GET /api/gifts`
- `GET /api/gifts/:id`
- `POST /api/gifts`
- `GET /api/search?name=&category=&condition=&age_years=`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `PUT /api/auth/update` (needs `Authorization` and `email` headers)
- `POST /sentiment` with `{ "sentence": "..." }` (sentiment service)

## Build one deployable app

- `cd giftlink-frontend`
- Build with an empty `REACT_APP_BACKEND_URL`, so the app calls the same server
- Copy `build/` into `giftlink-backend/public/`
- `docker build -t giftlink giftlink-backend`
