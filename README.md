# CodeFriend

CodeFriend is a backend platform for coding practice and programming contests. It is built as a set of TypeScript and Express microservices for authentication, problems, contest submissions, leaderboards, and discussions.

The repository includes a lightweight, responsive frontend in `frontend/`.

## Frontend

Open `frontend/index.html` in a browser, or serve the folder locally:

```bash
cd frontend
python -m http.server 5173
```

Then visit `http://localhost:5173`. The dashboard uses the Problems API on port `3000` and Contests API on port `3002` when those services are running; it shows a designed preview when they are unavailable. The frontend is plain HTML, CSS, and JavaScript and has no build step.

## Features

- Manage users and sign in with Google or GitHub OAuth.
- Create and browse coding problems and submit solutions.
- Run contests and track participants and submissions.
- Process code execution jobs in isolated Docker containers.
- Publish submission events through RabbitMQ and Kafka/Debezium.
- Maintain live leaderboard data with Redis.
- Discuss problems with comments and forum-style threads.

## Services

| Service | Default port | Purpose |
| --- | ---: | --- |
| Problems | 3000 | Problems API and code submission flow |
| Discussions | 3001 | Discussions and comments API |
| Contests | 3002 | Contests, participants, and submissions API |
| Leaderboards | 3003 | Leaderboard API and event processing |
| Auth | 3004 | Authentication and OAuth |

Ports can be changed with each service's environment variables.

## Tech stack

- Node.js, TypeScript, and Express
- PostgreSQL with Prisma
- RabbitMQ for message queues
- Kafka and Debezium for event streaming and change data capture
- Redis for leaderboard data
- Docker for local infrastructure and isolated code execution
- Jest and Supertest for service tests

## Requirements

Install Node.js, pnpm, and Docker with Docker Compose. OAuth features also require Google and/or GitHub application credentials. Email delivery requires a Resend API key.

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/mdarkanurl/CodeFriend.git
cd CodeFriend
```

### 2. Start local infrastructure

The compose file expects a Docker network named `devohh-network`. Create it once, then start the dependencies:

```bash
docker network create devohh-network
docker compose -f .Docker/docker-compose.yml up -d
```

This starts PostgreSQL, RabbitMQ, Redis, Kafka, ZooKeeper, and Debezium Connect. The compose file uses local development credentials; do not use them for a deployed environment.

### 3. Configure service environments

Each service has an `.env.example` file in its directory under `app/`. Copy it to `.env` and provide values for secrets, OAuth credentials, and service URLs. For local development, update `REDIS_HOST` in `app/leaderboards/.env` to `localhost` if the service runs directly on your machine rather than inside Docker.

Example (PowerShell):

```powershell
Copy-Item app/auth/.env.example app/auth/.env
```

Repeat for the services you plan to run. Keep `.env` files and real credentials private.

### 4. Install dependencies and start services

Each service is an independent Node.js project. In a separate terminal for each service, install dependencies and start its development server:

```bash
cd app/auth
pnpm install
pnpm dev
```

Repeat for `app/problems`, `app/discussions`, `app/contests`, and `app/leaderboards`. Configure each service's database URL and message broker settings before starting it. The service-specific guides in [`docs/`](docs/) describe their APIs and setup details.

## Repository layout

```text
app/
  auth/          Authentication and OAuth service
  problems/      Problems and code submission service
  contests/      Contest and participant service
  leaderboards/  Leaderboard API and Debezium consumer
  discussions/   Discussion and comments service
.Docker/         Local infrastructure compose files
docs/            Service setup and API guides
tests/           Integration test support
```

## Development commands

Run commands from the relevant service directory. Most services provide:

```bash
pnpm dev       # Start the development server
pnpm build     # Compile TypeScript
pnpm test      # Run the service tests, where configured
```

The leaderboards service also provides `pnpm dev:debezium` to run its Debezium event processor. Check the service's `package.json` for available scripts.

## Documentation

- [Local setup notes](local-setup.md)
- [Authentication service](docs/auth-service.md)
- [Problems service](docs/problems-service.md)
- [Contests service](docs/contests-service.md)
- [Leaderboards service](docs/leaderboards-service.md)
- [Discussions service](docs/discussions-service.md)
- [Contributing](contributing.md)

## Contributing

Issues and pull requests are welcome. Please read [contributing.md](contributing.md) before making changes.

## License

This project is licensed under the MIT License. See [LICENSE.txt](LICENSE.txt).
