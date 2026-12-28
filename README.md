## Setup

You need Node.js, pnpm and Docker.

**1. Start the database**

```bash
docker run -d --name hello-app-postgres -e POSTGRES_PASSWORD=postgres -p 127.0.0.1:5432:5432 -v hello-app-pgdata:/var/lib/postgresql postgres:18-alpine
```

**2. Set up the app**

```bash
pnpm install
cp .env.example .env
pnpm db:migrate
pnpm db:seed
```

**3. Start the app**

```bash
pnpm dev
```

Open http://localhost:3000.

## Next time

```bash
docker start hello-app-postgres
pnpm dev
```

## Tests

```bash
pnpm test
```
