# Deploy guide (automated)

## Docker Compose (local)
```bash
docker compose up --build
```

- Frontend will be on http://localhost:3000
- Backend on http://localhost:8080

## Deploy to Fly.io (example)
1. Install flyctl: https://fly.io/docs/hands-on/install-flyctl/
2. Login: `flyctl auth login`
3. Create app: `flyctl apps create rust-clan-farm-tracker`
4. Build and deploy backend:
   ```bash
   flyctl deploy --remote-only --build-arg RUST_ENV=production --config fly.toml
   ```
5. Set secrets (Steam API keys, DATABASE_URL):
   ```bash
   flyctl secrets set DATABASE_URL=postgres://... STEAM_API_KEY=... STEAM_RETURN_URL=https://your-app.fly.dev/auth/steam/callback
   ```

## Deploy to Railway
- Create project, link GitHub repo, set environment variables (DATABASE_URL, STEAM_RETURN_URL).
- Define services: backend (cargo run), frontend (static build).

## Note about Steam OpenID
- You must register domain/return URL for Steam OpenID callback and set STEAM_RETURN_URL env var.
- The backend's `/auth/steam` should redirect users to Steam OpenID endpoint and `/auth/steam/callback` must validate response and fetch SteamID via Steam Web API.
