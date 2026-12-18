# Tropical Modifications — Website

The website for **Tropical Modifications**, a FiveM development and commission studio for custom EUP, patches, liveries and clothing. Official partner of Project Tropics RP.

It's a plain HTML/CSS/JS site with no build step, hosted on GitHub Pages like the PTRP site.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services & pricing (with FAQ) | `services.html` |
| Process & terms of service | `process.html` |
| Portfolio (filterable, with detail view) | `portfolio.html` |
| Page not found (shown by GitHub Pages for broken links) | `404.html` |
| Request a commission (form) | `request.html` |

The header and footer are shared by every page. They're built in `assets/js/main.js`.

## Quick setup: `assets/js/config.js`

Everything you'll change regularly lives in this one file:

- `discordInvite`: paste your Discord invite when the server is ready. Until then, Discord buttons say "coming soon".
- `commissionsOpen`: `true` or `false`. Controls the green/pink status badge and disables the form when closed.
- `formEndpoint`: the Cloudflare Worker URL that sends form requests to Discord. See [`worker/README.md`](worker/README.md). Until it's set, the form shows "opening soon" and can't be submitted.
- `queue`: `{ filled, total }`. Shows "Commissions open · 2 of 5 slots filled" with a progress bar on Home and Request. Update `filled` as you take on and finish work. When it reaches `total`, the site shows "Queue full" and the form becomes a waitlist request (marked as a waitlist request in Discord).
- `heroShowcase`: slides for the Home page hero. Add `{ image, title, tag }` entries (e.g. `{ image: "assets/img/portfolio/lspd-b.webp", title: "LSPD Class B", tag: "EUP" }`) to replace the sample patch card with a rotating slideshow of your real work. Images about 1200×900 look best.
- `announcement`: a dismissible banner across the top of every page. Set `enabled: true` and write the `text` (with an optional link). Change `id` for each new announcement so people who closed the last one see it.
- `creator`: the "Meet the creator" section on Home: name, handle, role, bio, stats, specialties and an optional square `avatar` image. Set `show: false` to hide it.
- `pricing`: starting prices per service (numbers, e.g. `15`). `null` shows "Custom quote".
- `turnaround`: the delivery-time sentence shown on the services page and FAQ.
- `storeUrl`: add your Tebex store link later. A "Store" link then appears in the menu.
- `contactEmail`: optional fallback contact.

## Adding portfolio work

1. Save the images (ideally `.webp`, about 1600px wide) in `assets/img/portfolio/`.
2. Add an entry to the `PORTFOLIO` list at the top of `assets/js/portfolio.js`:

```js
{
  title: "LSPD Class B Uniform",
  category: "eup",
  client: "Project Tropics RP",
  images: ["assets/img/portfolio/lspd-b-1.webp", "assets/img/portfolio/lspd-b-2.webp"],
  description: "Short-sleeve duty uniform with custom shoulder patches and name tapes.",
  delivered: ["Male & female variants", "4 rank variants", "EUP menu config"]
},
```

Only `title`, `category` and `images` are required. `category` is one of `eup`, `patches`, `liveries` or `other`. Clicking a piece opens a detail view with every photo, the delivered list, and a **Request something similar** button that pre-fills the request form. The "coming soon" placeholder for a category disappears once it has a real item.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Repo **Settings → Pages → Build and deployment**: Source "Deploy from a branch", Branch `main`, folder `/ (root)`. The site appears at `https://ohhredicl.github.io/tropicalmodifications/`.

## Brand

Colors are shared with Project Tropics RP: `#F6B057` · `#FCBD3D` · `#000000` · `#DE5FB9`, defined as CSS variables at the top of `assets/css/style.css`. Fonts: Barlow Condensed (headings), Chakra Petch (UI), Inter (body).

Logo files in `assets/img/`:
- `logo.svg`: the shield-and-palm mark (menu bar and footer)
- `favicon.svg`: the "TM" shield monogram (browser tab)
- `logo-wordmark.svg`: the mark plus "TROPICAL MODIFICATIONS", for Discord banners and social posts
- `apple-touch-icon.png`: the icon used when someone saves the site to a phone's home screen
- `og-image.png`: the preview card shown when the site's link is shared in Discord or on social media
