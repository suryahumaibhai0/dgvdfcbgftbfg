# YaarWin API

API derived from yaarwin.com for domain verification and results loading.

## Setup

```bash
npm install
npm start
```

Server runs on port 3000 (set `PORT` env to override).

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
