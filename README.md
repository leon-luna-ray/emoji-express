# Emoji Express

[![Deploy to Fly.io](https://github.com/leon-luna-ray/emoji-express/actions/workflows/fly-deploy.yml/badge.svg?branch=main)](https://github.com/leon-luna-ray/emoji-express/actions/workflows/fly-deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Femoji-express.rayluna.app&label=website)](https://emoji-express.rayluna.app/)
[![Last commit](https://img.shields.io/github/last-commit/leon-luna-ray/emoji-express/main)](https://github.com/leon-luna-ray/emoji-express/commits/main)
[![Node version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleon-luna-ray%2Femoji-express%2Fmain%2Fserver%2Fpackage.json&query=%24.engines.node&label=node&color=339933)](./server/package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow)](https://opensource.org/licenses/MIT)

A mood tracker: tap an emoji to record how you feel and look back on your history.

[🚀 https://emoji-express.rayluna.app/](https://emoji-express.rayluna.app/)

![Dashboard with the mood picker, the latest mood, a streak and charts of feelings](./docs/images/dashboard.png)

## Screenshots

### Home

![Home page with links to sign up, log in or try the demo](./docs/images/home.png)

### On a phone

| Log | History | Stats |
|---|---|---|
| ![Log tab with favorite moods to tap](./docs/images/phone-log.png) | ![History tab with filters and past moods](./docs/images/phone-history.png) | ![Stats tab with a streak and feeling charts](./docs/images/phone-stats.png) |

## Features

- **One-tap moods:** pick from 40 emojis, and your choice is saved right away. Search for a mood or keep the ones you use most as favorites.
- **Details:** add a short note, if you want to.
- **History:** see your past moods, newest first, filter them by date and feeling, and delete any you don't want.
- **Charts:** see which feelings you log most, how strong they are over time, and your streak.
- **Accounts:** sign up with an email and password to see your moods on any device.

Moods are stored in MongoDB and are only available to the account that saved them. Logins last an hour.

## Project structure

- [client/](client): the React app
- [server/](server): the Express API, which also serves the built client in production
- [docs/images/](docs/images): README images

## Setup

You need [Docker](https://docs.docker.com/get-docker/). This starts the client, the server and a local MongoDB with hot reload. No `.env` file is needed.

```sh
docker compose up --build
```

- App: http://localhost:5173
- API: http://localhost:8090/api/v1

| Task | Command |
|---|---|
| Stop | `docker compose down` |
| Stop and erase the local database | `docker compose down -v` |
| Pick up dependency changes | `docker compose up --build -V` |
| Run tests | `pnpm test`, in `server/` and in `client/` (run `pnpm install` in each first) |
| Check types | `pnpm typecheck`, in `server/` and in `client/` (run `pnpm install` in each first) |

## Tests

Tests use [Vitest](https://vitest.dev/). The server tests send real requests to the API with a temporary in-memory MongoDB, so they never touch your database. MongoDB is downloaded the first time they run. Use `pnpm test:watch` to rerun them as you work.

Pushing to `main` deploys the app to Fly.io only if the type checks and all tests pass.

## Technologies

- TypeScript
- React.js
- Tailwind CSS
- Vite.js
- Node.js and Express
- MongoDB and Mongoose
- Docker
- Fly.io
- GitHub Actions

## License

[MIT](https://opensource.org/licenses/MIT)

## Links

- URL: [https://emoji-express.rayluna.app/](https://emoji-express.rayluna.app/)
- App: [https://emoji-express.fly.dev/](https://emoji-express.fly.dev/)
- Repo: [https://github.com/leon-luna-ray/emoji-express/](https://github.com/leon-luna-ray/emoji-express/)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray/)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
