# Commission form relay (Cloudflare Worker)

The website's request form sends its data here, and this Worker posts it to a Discord channel as an embed.
The form doesn't post to Discord directly because anyone can read a website's JavaScript. If the webhook URL sat in the page, anyone could spam or delete it. Cloudflare keeps it secret here.

It also:
- checks required fields and length limits
- blocks `@everyone` and role pings
- rate-limits each IP to 3 requests per 10 minutes
- drops bots caught by the hidden honeypot field
- only accepts requests from your site (`ALLOWED_ORIGIN`)

## Setup (one time, about 10 minutes, free)

1. **Create the webhook in Discord:** Server Settings → Integrations → Webhooks → New Webhook. Pick your staff/commissions channel, then **Copy Webhook URL**.
2. **Install Node.js** (if you don't have it), then from this `worker` folder run:

```bash
npx wrangler login
```

```bash
npx wrangler secret put DISCORD_WEBHOOK_URL
```

Paste the webhook URL when asked.

3. **Deploy:**

```bash
npx wrangler deploy
```

Wrangler prints a URL like `https://tropical-modifications-requests.<your-subdomain>.workers.dev`.

4. **Connect the site:** put that URL in `assets/js/config.js` as `formEndpoint`, then commit and push.

If you move the site to a custom domain, add it to `ALLOWED_ORIGIN` in `wrangler.toml` and run `npx wrangler deploy` again.

## Testing locally

```bash
npx wrangler dev
```

Create a `.dev.vars` file containing `DISCORD_WEBHOOK_URL=...` (it is git-ignored). Don't commit it.
