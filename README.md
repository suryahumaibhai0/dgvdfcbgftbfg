# YaarWin API

API derived from yaarwin.com for domain verification and results loading.

## Setup

```bash
npm install
npm start
```

Server runs on port 3000 (set `PORT` env to override).

## Deploy

This API is deployable on **Railway**, **Render**, **Vercel**, and **Netlify**. Pick any platform below.

---

### Railway

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project** > **Deploy from GitHub repo**
3. Select this repository (`dgvdfcbgftbfg`)
4. Railway auto-detects Node.js via Nixpacks and deploys
5. Go to **Settings** > **Networking** > click **Generate Domain**
6. API live at `https://your-app.up.railway.app/api/results`

**Or use the CLI:**
```bash
npm i -g @railway/cli
railway login
railway init
railway up
railway domain
```

---

### Render

1. Go to [render.com](https://render.com) and sign in with GitHub
2. Click **New** > **Web Service**
3. Connect this repository
4. Render auto-detects from `render.yaml` — or set manually:
   - **Build Command:** `npm install`
   - **Start Command:** `node src/server.js`
5. Choose **Free** plan
6. Click **Create Web Service**
7. API live at `https://your-app.onrender.com/api/results`

> Note: Free tier spins down after 15 min of inactivity. First request after spin-down takes ~30s.

---

### Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New** > **Project**
3. Import this repository
4. Vercel detects `vercel.json` automatically — no config needed
5. Click **Deploy**
6. API live at `https://your-app.vercel.app/api/results`

**Or use the CLI:**
```bash
npm i -g vercel
vercel login
vercel          # follow prompts
```

> Vercel runs the API as serverless functions via `api/index.js`. All `/api/*` routes work the same.

---

### Netlify

1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click **Add new site** > **Import an existing project**
3. Connect this repository
4. Netlify detects `netlify.toml` automatically — or set manually:
   - **Build Command:** `npm install`
   - **Publish directory:** leave empty
5. Click **Deploy site**
6. API live at `https://your-app.netlify.app/api/results`

**Or use the CLI:**
```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod
```

> Netlify wraps the Express app as a serverless function via `serverless-http`. All `/api/*` routes are redirected to the function.

---

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Port (Railway/Render set this automatically; Vercel/Netlify ignore it) |

No other env vars needed.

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
