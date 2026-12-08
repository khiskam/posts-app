# Posts App

An experiment with authentication and a posts API. The NestJS backend stores data in PostgreSQL through Drizzle and uses Better Auth for email and password sign-in. The React frontend has registration and sign-in forms. The post list and detail view currently display static data.

## Run locally

You need Node.js 24, Yarn Classic, and Docker Compose. If PostgreSQL is already running, you can use a separate local database instead of the container.

### Backend

Create a `.env.local` file in the `backend` directory.

```dotenv
PORT=3000
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=posts
POSTGRES_PASSWORD=posts_local
POSTGRES_DB=posts
CLIENT_ORIGINS=http://localhost:5173
BETTER_AUTH_URL=http://localhost:3000
```

Set `BETTER_AUTH_SECRET` to a random value generated with `openssl rand -base64 32`.

From the `backend` directory, start PostgreSQL, apply the migrations, and start the API.

```sh
docker compose --env-file .env.local up -d db
yarn install --frozen-lockfile
yarn drizzle-kit migrate
yarn start:dev
```

Swagger is available at [http://localhost:3000/swagger](http://localhost:3000/swagger).

### Frontend

Create a `.env.local` file in the `frontend` directory.

```dotenv
VITE_API_BASE_URL=http://localhost:3000
```

Install the frontend dependencies and start the development server.

```sh
yarn install --frozen-lockfile
yarn dev
```

Open [http://localhost:5173](http://localhost:5173).
