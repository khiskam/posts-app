auth-generate:
	npx @better-auth/cli generate --config src/lib/auth/auth.ts --output src/database/schema/auth.schema.ts

drizzle-generate:
	npx drizzle-kit generate

drizzle-migrate:
	npx drizzle-kit migrate

install:
	yarn --frozen-lockfile

docker-compose-db-up:
	docker compose --env-file .env.local up -d db