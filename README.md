# True East Mining Portal

Internal AI assistant for True East employees. Powered by Primus technology.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Design:** Bio-Digital Nexus (Tailwind CSS v4)
- **Auth:** Auth.js (NextAuth v5)
- **Database:** SQLite + Drizzle ORM
- **AI:** Vercel AI SDK + Ollama (Mistral Nemo 12b)
- **I18n:** next-intl (EN/AR)

## Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Copy `.env.example` to `.env` and fill in the secrets.
   ```bash
   cp .env.example .env
   ```

3. **Database Setup:**
   ```bash
   npm run db:push
   ```

4. **Bootstrap Admin User:**
   ```bash
   npx tsx scripts/bootstrap-admin.ts
   ```

## Development
```bash
npm run dev
```

## Deployment (Docker)
The app is configured for deployment via Traefik.
```bash
docker-compose up -d --build
```

## License
Proprietary - True East Mining / we-primus.
