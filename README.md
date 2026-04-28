# Docker Express App

A small sample Express application packaged for Docker. This project is ideal for learning how to containerize a Node.js app and run it in a Docker container.

## Project structure

- `index.js` - Express server and API routes
- `package.json` - Node.js dependencies and npm scripts
- `Dockerfile` - Docker image build instructions

## Prerequisites

- Node.js (v22 recommended)
- npm
- Docker

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm start
```

3. Open your browser or API client at:

```
http://localhost:3000
```

## Available API endpoints

- `GET /` - Returns a simple hello message
- `POST /user` - Register a new user
  - Request body must include `username` and `password`
  - Returns `409 Conflict` if the username is already registered
- `GET /users` - Returns the list of registered users

### Example `POST /user` request

```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"secret"}'
```

## Build and run with Docker

1. Build the Docker image:

```bash
docker build -t docker-express-app .
```

2. Run the container:

```bash
docker run -p 3000:3000 docker-express-app
```

3. Visit the app at:

```
http://localhost:3000
```

## Notes

- This app stores users in memory only, so data is lost when the server or container restarts.
- The `Dockerfile` copies the project files and installs dependencies using `npm ci`.
- Use this project as a learning sample to practice Docker build and run workflows.
