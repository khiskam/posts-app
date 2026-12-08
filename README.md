# Posts App

Эксперимент с авторизацией и API для публикаций. Серверная часть написана на NestJS, хранит данные в PostgreSQL через Drizzle и использует Better Auth для входа по почте и паролю. Во фронтенде на React есть формы регистрации и входа, а список и карточка публикации пока показывают статические данные.

## Запуск локально

Понадобятся Node.js 24, Yarn Classic и Docker Compose. Если PostgreSQL уже запущен, можно использовать отдельную локальную базу вместо контейнера.

### Backend

В папке `backend` создайте файл `.env.local`:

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

Добавьте `BETTER_AUTH_SECRET` со своим случайным значением. Его можно сгенерировать командой `openssl rand -base64 32`.

Из папки `backend` запустите PostgreSQL, примените миграции и запустите API:

```sh
docker compose --env-file .env.local up -d db
yarn install --frozen-lockfile
yarn drizzle-kit migrate
yarn start:dev
```

Swagger доступен по адресу [http://localhost:3000/swagger](http://localhost:3000/swagger).

### Frontend

В папке `frontend` создайте файл `.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:3000
```

Затем запустите интерфейс:

```sh
yarn install --frozen-lockfile
yarn dev
```

Откройте [http://localhost:5173](http://localhost:5173).
