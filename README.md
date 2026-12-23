# Tic-Tac-Toe
Pure and Simple - Tic Tac Toe with Javascript

## Deploy

Static files live in `public/`. The Pages project `arshath-tic-tac-toe`, its domain ttt.arshath.me and the CNAME are in `alchemy.run.ts` (Alchemy v2, state in the Cloudflare state store `alchemy-state-store`, so any machine with an `alchemy profile` login can deploy). Deploys are manual; there is no CI.

```bash
bun install
CLOUDFLARE_ACCOUNT_ID=9e844c5a52252b9b8acf442810977400 bun run deploy
```

The upload uses wrangler: `wrangler login`, or set `CLOUDFLARE_API_TOKEN`.
