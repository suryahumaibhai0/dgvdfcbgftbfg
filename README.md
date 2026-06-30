# YaarWin API

API derived from yaarwin.com for domain verification and results loading.

## Setup

```bash
npm install
npm start
```

Server runs on port 3000 (set `PORT` env to override).

## Deploy on Railway

### Option 1: Deploy from GitHub (Recommended)

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project** > **Deploy from GitHub repo**
3. Select this repository (`dgvdfcbgftbfg`)
4. Railway auto-detects Node.js via Nixpacks and deploys
5. Go to **Settings** > **Networking** > click **Generate Domain** to get a public URL
6. Your API will be live at `https://your-app.up.railway.app/api/results`

### Option 2: Deploy with Dockerfile

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project** > **Deploy from GitHub repo**
3. Select this repository
4. Railway will detect the `Dockerfile` and use it to build
5. Generate a public domain in **Settings** > **Networking**

### Option 3: Deploy with Railway CLI

1. Install the CLI:
   ```bash
   npm i -g @railway/cli
   ```
2. Login:
   ```bash
   railway login
   ```
3. Initialize (from project root):
   ```bash
   railway init
   ```
4. Deploy:
   ```bash
   railway up
   ```
5. Add a public domain:
   ```bash
   railway domain
   ```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Port to listen on (Railway sets this automatically) |

No other env vars are needed — Railway injects `PORT` automatically.

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/results` | Load all verified domains with redirect URLs |
| GET | `/api/domains` | List all verified domains |
| GET | `/api/domains?random=true` | Random subset of domains |
| GET | `/api/domains/verify/:domain` | Verify a domain |
| POST | `/api/domains/verify` | Verify a domain (body: `{"domain":"..."}`) |
| GET | `/api/domains/visit/:domain` | Get redirect URL for a domain |
| GET | `/api/links` | Telegram, service, and official links |
| GET | `/api/brand` | Brand info |
| GET | `/api/config` | Display config and invitation code |
| GET | `/api/health` | Health check |
