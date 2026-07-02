# TechON 345 API

Backend API for TechON 345, built with Node.js, Express, TypeScript, Prisma, and MongoDB.

## Prerequisites

- Node.js and npm (the current LTS version is recommended)
- A MongoDB database, such as MongoDB Atlas
- Credentials for DigitalOcean Spaces, Stripe, and Gmail if you use the related features

## Local setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   macOS/Linux:

   ```bash
   cp .env.example .env
   ```

   Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Replace the placeholder values in `.env` with your own credentials. Never commit this file.

4. Generate the Prisma client and synchronize the schema with MongoDB:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

By default, the server runs at `http://localhost:5000`. The health response is available at `/`, and API routes use the `/api/v1` prefix.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Runtime environment, normally `development` or `production` |
| `PORT` | HTTP server port |
| `BASE_URL` | Public base URL of the API |
| `CLIENT_NAME` | Application name shown in the root API response |
| `DATABASE_URL` | MongoDB connection string used by Prisma and the MongoDB client |
| `TOKEN_SECRET` | Secret used to sign authentication tokens |
| `ADMIN_EMAIL` | Administrator email configuration |
| `ADMIN_PASS` | Password used when creating the initial administrator |
| `MAIL_PASS` | Gmail app password used by the contact email service |
| `DO_SPACE_ENDPOINT` | DigitalOcean Spaces endpoint |
| `DO_SPACE_REGION` | DigitalOcean Spaces region |
| `DO_SPACE_ACCESS_KEY` | DigitalOcean Spaces access key |
| `DO_SPACE_SECRET_KEY` | DigitalOcean Spaces secret key |
| `DO_SPACE_BUCKET` | DigitalOcean Spaces bucket name |
| `STRIPE_SECRET_KEY` | Stripe server-side secret key |

The application currently checks for an administrator account at startup and creates it when it does not exist, using `ADMIN_PASS` for the password.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run the API in development mode with automatic restarts |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Run the compiled production server |
| `npm run lint` | Check the TypeScript source with ESLint |
| `npm run lint:fix` | Automatically fix supported ESLint issues |
| `npm run prettier` | Format source files with Prettier |

## Production

Set production environment values, then build and start the compiled server:

```bash
npm run build
npm start
```
