# workflow test

Production-ready boilerplate using Next.js, React, PostgreSQL, Python microservices, Docker, and Clean Architecture.

## Features
- Next.js web application
- Clean Architecture layering under `src/`
- PostgreSQL repository implementation
- Python microservice scaffold
- Docker Compose for local development
- TypeScript, ESLint, and Prettier configuration

## Project Structure
- `src/domain/` — entities, value objects, repository interfaces, domain services
- `src/application/` — use cases and DTOs
- `src/infrastructure/` — database adapters and external service implementations
- `src/interfaces/` — Next.js route handlers, controllers, and UI entry points
- `services/python-worker/` — Python microservice scaffold

## Setup
1. Copy `.env.example` to `.env` and adjust values.
2. Start services with Docker Compose:
   - `docker compose up --build`
3. For local Node.js development:
   - `npm install`
   - `npm run dev`
4. For local Python service development:
   - `cd services/python-worker`
   - `python -m venv .venv && source .venv/bin/activate`
   - `pip install -r requirements.txt`
   - `uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload`

## Clean Architecture Notes
- `domain` imports nothing outside itself.
- `application` depends only on `domain`.
- `infrastructure` implements ports from inner layers.
- `interfaces` translates external requests into use case calls.

## Example Flow
A request to create a workflow enters through `src/interfaces/http/controllers/create-workflow-controller.ts`, is validated in the interface layer, dispatched to the application use case, and persisted through a PostgreSQL repository implementation in infrastructure.
