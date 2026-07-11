# Jeopardy Trivia Generator

A full-stack Docker-based Jeopardy trivia question generator with a Flask API, Node.js frontend, PostgreSQL database, Redis cache, and Nginx reverse proxy.

## Features

- **Single Clue Mode** — Generate individual trivia questions with category and difficulty filters
- **Full Game Mode** — Generate complete multi-round games with configurable questions per round
- **Guaranteed Categories** — Specify categories that must appear at least once across all rounds
- **Export Options** — Download games as CSV or PDF for offline use
- **Mixed/Single Category Mode** — Either all questions in a round from one category, or random categories per question
- **Final Question Option** — Make the last question of each round higher difficulty

## Tech Stack

- **Backend**: Flask API (Python 3.9)
- **Frontend**: Node.js/Express (Node 18)
- **Database**: PostgreSQL 11.2
- **Cache**: Redis 5.0.5
- **Web Server**: Nginx 1.15.9
- **Orchestration**: Docker Compose

## Quick Start

### Prerequisites
- Docker & Docker Compose installed

### Running Locally

```bash
git clone https://github.com/yourusername/jeopardy-trivia-generator.git
cd jeopardy-trivia-generator
docker compose up -d
```

Then visit `http://localhost:3000` in your browser.

### Services

- **Website**: http://localhost:3000
- **Flask API**: http://localhost:5000
- **PostgreSQL**: localhost:5432 (postgres/postgres)
- **Redis**: localhost:6379
- **Nginx**: http://localhost:80

## Project Structure

```
├── flask/                 # Flask API backend
│   ├── app/
│   │   ├── api/
│   │   │   └── endpoints/
│   │   │       └── clues.py
│   │   └── config.py
│   ├── requirements.txt
│   └── Dockerfile
├── website/               # Node.js frontend
│   ├── public/
│   │   └── index.html
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── postgres/              # Database initialization
│   ├── init/
│   │   ├── jeopardy201908021145.sql
│   │   └── create.sql
│   └── Dockerfile
├── redis/                 # Redis configuration
│   ├── redis.conf
│   └── Dockerfile
├── nginx/                 # Nginx reverse proxy
│   ├── prod.conf
│   └── Dockerfile-prod
└── docker-compose.yml
```

## API Endpoints

### GET `/categories`
Returns list of all available categories.

### GET `/clues/random`
Generate random trivia clues.

**Query Parameters:**
- `limit` (int, 1-100): Number of clues to return (default: 1)
- `category` (str): Filter by category (case-insensitive)
- `difficulty` (int, 1-5): Filter by difficulty level

**Example:**
```bash
curl "http://localhost:5000/clues/random?limit=5&category=Sports&difficulty=3"
```

## Environment Variables

Create a `.env` file in the root directory (optional, defaults provided):

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
FLASK_ENV=development
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/jeopardy
REDIS_URL=redis://redis:6379/0
```

## CI/CD

This project uses GitHub Actions to automatically build and push Docker images to GitHub Container Registry (GHCR) on every push to `main`.

Images are built for each service:
- `ghcr.io/yourusername/jeopardy-trivia-generator/flask:latest`
- `ghcr.io/yourusername/jeopardy-trivia-generator/website:latest`
- `ghcr.io/yourusername/jeopardy-trivia-generator/postgres:latest`
- `ghcr.io/yourusername/jeopardy-trivia-generator/redis:latest`
- `ghcr.io/yourusername/jeopardy-trivia-generator/nginx:latest`

## Deployment

To deploy to a Mini PC or remote server:

1. Install Docker & Docker Compose on target machine
2. Pull the repository:
   ```bash
   git clone https://github.com/yourusername/jeopardy-trivia-generator.git
   cd jeopardy-trivia-generator
   ```
3. Configure port forwarding on your router (external port 80 → internal port 3000)
4. Set up dynamic DNS (Cloudflare/No-IP) to map your domain to your home IP
5. Run:
   ```bash
   docker compose up -d
   ```

## License

MIT

## Author

Your Name
