# Tropical Modifications — Website

The website for **Tropical Modifications**, a FiveM development and commission studio for custom EUP, patches, liveries and clothing. Official partner of Project Tropics RP.

It's a plain HTML/CSS/JS site with no build step, hosted on GitHub Pages like the PTRP site.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services & pricing (with FAQ) | `services.html` |
| Process & terms of service | `process.html` |
| Portfolio (filterable, with lightbox) | `portfolio.html` |
| Request a commission (form) | `request.html` |

The header and footer are shared by every page. They're built in `assets/js/main.js`.

## Quick setup: `assets/js/config.js`

Everything you'll change regularly lives in this one file:

- `discordInvite`: paste your Discord invite when the server is ready. Until then, Discord buttons say "coming soon".
- `commissionsOpen`: `true` or `false`. Controls the green/pink status badge and disables the form when closed.
- `formEndpoint`: the Cloudflare Worker URL that sends form requests to Discord. See [`worker/README.md`](worker/README.md). Until it's set, the form shows "opening soon" and can't be submitted.
- `pricing`: starting prices per service (numbers, e.g. `15`). `null` shows "Custom quote".
- `turnaround`: the delivery-time sentence shown on the services page and FAQ.
- `storeUrl`: add your Tebex store link later. A "Store" link then appears in the menu.
- `contactEmail`: optional fallback contact.

## Adding portfolio work

1. Save the image (ideally `.webp`, about 1600px wide) in `assets/img/portfolio/`.
2. Add an entry to the `PORTFOLIO` list at the top of `assets/js/portfolio.js`:

```js
{ title: "LSPD Class B Uniform", category: "eup", client: "Project Tropics RP", image: "assets/img/portfolio/lspd-class-b.webp" },
```

`category` is one of `eup`, `patches`, `liveries` or `other`. The "coming soon" placeholder for a category disappears once it has a real item.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Repo **Settings → Pages → Build and deployment**: Source "Deploy from a branch", Branch `main`, folder `/ (root)`. The site appears at `https://ohhredicl.github.io/tropicalmodifications/`.

## Brand

Colors are shared with Project Tropics RP: `#F6B057` · `#FCBD3D` · `#000000` · `#DE5FB9`, defined as CSS variables at the top of `assets/css/style.css`. Fonts: Barlow Condensed (headings), Chakra Petch (UI), Inter (body).

The logo in `assets/img/logo.svg` is a placeholder patch-and-palm mark. Replace it (and `favicon.svg`) with your final logo when you have one.
