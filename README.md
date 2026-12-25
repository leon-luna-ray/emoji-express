# Emoji Express

[![Fly Deploy](https://github.com/leon-luna-ray/emoji-express/actions/workflows/fly-deploy.yml/badge.svg?branch=main)](https://github.com/leon-luna-ray/emoji-express/actions/workflows/fly-deploy.yml)

A mood tracker: tap an emoji to record how you feel and look back on your history.

[🚀 https://emoji-express.rayluna.dev/](https://emoji-express.rayluna.dev/)

![Emoji Express](./client/assets/v4.png)

## Features

- **One-tap moods:** pick from 24 emojis, and your choice is saved right away.
- **History:** see your past moods with the date and time, newest first, and delete any you don't want.
- **Accounts:** sign up with an email and password to see your moods on any device.

Moods are stored in MongoDB and are only available to the account that saved them. Logins last an hour.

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

## Technologies

- React
- Vite
- Tailwind CSS
- Node.js and Express
- MongoDB and Mongoose
- Docker
- Fly.io
- GitHub Actions

## Links

- URL: [https://emoji-express.rayluna.dev/](https://emoji-express.rayluna.dev/)
- App: [https://emoji-express.fly.dev/](https://emoji-express.fly.dev/)
- Repo: [https://github.com/leon-luna-ray/emoji-express](https://github.com/leon-luna-ray/emoji-express)

## License

[MIT](https://opensource.org/licenses/MIT)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
