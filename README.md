# Emoji Express

## Description

A mood tracking app using emojis. The app will let the user click on how they're feeling and store a record of each emoji.

This is a full-stack MERN application with user authentication. Users can create an account to store and view their posts from anywhere.


[🚀 https://emoji-express.fly.dev/](https://emoji-express.fly.dev/)

![Fly Deploy](https://github.com/leon-luna-ray/emoji-express/actions/workflows/fly-deploy.yml/badge.svg)
![GitHub last commit](https://img.shields.io/github/last-commit/leon-luna-ray/emoji-express)
## Table of Contents

- [Image](#image)
- [Technologies](#technologies)
- [Known-Bugs](#known-bugs)
- [Next-Steps](#next-steps)
- [License](#license)
- [Contact](#contact)
- [Links](#links)


## Technologies

### Language
- JavaScript

### Frontend
- React.js
- CSS3
- HTML5
- Tailwind CSS
- Vite.js

### Backend
- Express.js
- Node.js
- Fly.io
- MongoDB
- Docker

## Run locally with Docker

Starts the client, the server, and a local MongoDB with hot reload. No `.env` file is needed.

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

### Images
![Screenshot 1](./client/assets/v4.png)

## License

This project is licensed under the [MIT](https://opensource.org/licenses/MIT) license.
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Contact

Author: Ray Luna

If you have any questions about the repo, open an issue or contact me directly at:

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray)

## Links

- [Deployed Project](https://emoji-express.fly.dev/)

- [Project Repository](https://github.com/leon-luna-ray/emoji-express/)
