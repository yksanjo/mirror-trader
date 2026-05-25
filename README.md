# 🪞 mirror-trader

Public on-chain track record for every pump.fun trader. Mirror family #2 —
sequence after [mirror-deployer](https://github.com/yksanjo/mirror-deployer).

## What it does (v0.1.0 — scaffold)

- Reads the Kolscan top-50 monthly leaderboard from `~/kol-tracker/out/` and
  renders it as a single public page
- Per-trader API: `GET /api/trader/<wallet>` returns daily/weekly/monthly rows
- Leaderboard API: `GET /api/leaderboard?tf=monthly&limit=50`

## What it does NOT do (yet)

- Thesis publishing — traders posting calls + AI-generated thesis review
- Cross-reference into mirror-deployer (token-being-called deployer rep)
- Subscriptions / paywall / x402 micropay
- Real-time updates — relies on kol-tracker's cron-driven refresh

The thesis layer + AI review + token cross-ref are post-validation work. Ship
the leaderboard first; validate that real traffic shows up before building the
thesis marketplace on top.

## Why this exists

Same pattern as `mirror-deployer` for tokens: every pump.fun trader is
publicly traceable, but their multi-timeframe track record + visible identity
is scattered across Kolscan, Cielo, Photon, Twitter. Mirror Trader is the
single normalized leaderboard, MIT-licensed and free, that becomes the
substrate for #3 (streamer/community layer).

Sequence:
1. ✅ mirror-deployer — deployer reputation
2. 🟢 mirror-trader — trader track record (this repo)
3. ⏳ mirror-stream — streamer/community layer

## Run locally

```bash
cd ~/mirror-trader
npm install
npm run dev   # http://localhost:3033
```

The page reads `~/kol-tracker/out/kols_monthly.json`. If that file isn't
there, the page shows an empty-state with refresh instructions.

Override the path with `KOL_TRACKER_DIR=/some/other/path npm run dev`.

## Deploy (Pi reverse-proxy pattern)

Pi-hosted alongside the other Mirror family services. Reverse-proxy at
`:8084` → app at `:3033`.

```bash
# 1. Copy code to Pi
rsync -av --exclude node_modules ~/mirror-trader/ yojinbot@100.109.137.47:~/mirror-trader/

# 2. Build standalone bundle on Pi
ssh yojinbot@100.109.137.47 "cd ~/mirror-trader && npm install && npm run build"

# 3. Install systemd unit
sudo cp deploy/mirror-trader.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now mirror-trader.service

# 4. Wire Caddy
sudo cat deploy/Caddyfile.snippet >> /etc/caddy/Caddyfile
# IMPORTANT: Pi Caddyfile has `admin off` — restart, don't reload.
sudo systemctl restart caddy

# 5. Route Cloudflare tunnel CNAME → port 8084
cloudflared tunnel route dns <tunnel-id> mirror-trader.musicailab.com
```

Expected live URL: **https://mirror-trader.musicailab.com**
(or under `agentsoag.com` once the canonical-host rebrand finishes)

## Data refresh

`mirror-trader` reads kol-tracker JSON files at request time — no separate
cron needed inside this repo. Refresh upstream:

```bash
cd ~/kol-tracker && node index.js
```

That writes `kols_daily.json`, `kols_weekly.json`, `kols_monthly.json` into
`out/` and the next page load picks them up.

## License

MIT. See [LICENSE](./LICENSE).
