/* =========================================================
   TROPICAL MODIFICATIONS — SITE CONFIG
   Every link, price and status on the site reads from here.
   ========================================================= */
window.TM_CONFIG = {
  brand: "Tropical Modifications",

  // Discord invite. Leave "" until your Discord is ready:
  // Discord buttons will show "Discord coming soon".
  discordInvite: "",

  // Commission status badge (home page + request page)
  commissionsOpen: true,

  // Live queue shown under the status badge. Update "filled" as you
  // take on or finish commissions. When filled reaches total, the site
  // shows "Queue full" and the form becomes a waitlist request.
  queue: { filled: 0, total: 5 },

  // Hero slideshow of your real work (home page). Leave empty to show
  // the sample patch card. Example:
  // { image: "assets/img/portfolio/lspd-class-b.webp", title: "LSPD Class B", tag: "EUP" },
  heroShowcase: [
  ],

  // URL of the Cloudflare Worker that relays the request form to Discord
  // (see worker/README.md). Leave "" to show "Requests open soon" instead.
  formEndpoint: "",

  // Optional email shown as a fallback contact. Leave "" to hide.
  contactEmail: "",

  // Project Tropics RP partner link
  ptrpUrl: "https://ohhredicl.github.io/projecttropics/",

  // Tebex (or other) store. Leave "" to hide the Store nav link.
  storeUrl: "",

  // Starting prices in USD. Use null for "Custom quote".
  pricing: {
    eup: null,
    patches: null,
    liveries: null,
    clothing: null,
    fixes: null
  },

  // Typical turnaround shown on the services page
  turnaround: "Most projects deliver in 3–10 days depending on size and queue."
};
