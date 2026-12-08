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
    decals: null,
    clothing: null,
    fixes: null
  },

  // Typical turnaround shown on the services page
  turnaround: "Most projects deliver in 3–10 days depending on size and queue."
};
