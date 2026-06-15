# TAIL.TRADE Whitelist — page build contract

We're shipping a premium **3-page whitelist site** (deploys to GitHub Pages). The header menu links
the three pages; **chrome is shared** so they feel like one product. Your job: build ONE page's
`<main>` content + its page-specific premium animations, against the shared design system.

TAIL.TRADE = "The First Perp for Sports" — a perpetuals DEX where sports teams trade like crypto
assets. Dark, precise, a little audacious. Brand: lime `#B2ED68` = THE accent (LONG/win/CTA, scarce),
crimson `#B30F43` = short/loss, ~90% dark `#0C0E12`. Space Mono = numbers/tickers/hero display
(uppercase, periods, tabular-nums); Space Grotesk = UI/body.

## The chrome is AUTO-INJECTED — do NOT build it

`app.js` injects the animated background, the **header + nav** (Join / Your Spot / Invite +
"Join Whitelist" CTA), the **footer**, the **connect modal**, and the toast on every page. You only
write `<main class="page">…</main>`. Don't add your own header/footer/nav/modal/background.

### Exact page skeleton (use verbatim; change title/description + data-page)

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>TAIL.TRADE — Join the Whitelist</title>
<meta name="description" content="…" />
<link rel="stylesheet" href="styles.css" />
</head>
<body data-page="join">
  <main class="page">
    <!-- YOUR CONTENT -->
  </main>
  <!-- scripts LAST, in THIS order: -->
  <script src="assets/match-data.js"></script>  <!-- ONLY the Join page (hero gates chart) -->
  <script src="app.js"></script>                <!-- injects chrome + window.Tail -->
  <script>
    /* page-specific JS — app.js has already run, so window.Tail and the DOM exist */
  </script>
</body>
</html>
```

`data-page` must be `join` (index.html), `spot` (spot.html), or `invite` (invite.html) so the right
nav item highlights.

## Shared CSS classes you SHOULD reuse (in styles.css — read it)

Layout: `.wrap` (max-width container), `.section` (vertical rhythm), `.hero` (full-viewport, offsets
header), `.divider`. Type: `h1`/`.display-xl`/`.display-lg`, `h2`, `.eyebrow` (+ `.dot`), `.kicker`,
`.lead`, `.stat-num`, helpers `.mono .lime .tnum .up .down`. Surfaces: `.card` (hover-lift),
`.glass` (frosted), `.tag`, `.badge` (+ `.dot`). Buttons: `.btn .btn-lime`, `.btn .btn-ghost`,
sizes `.btn-sm`/`.btn-lg`. Entrance: add class **`.reveal`** to anything that should animate in on
scroll (stagger via inline `style="--d:.12s"`); app.js handles it and respects reduced-motion.

## window.Tail API (from app.js)

- `Tail.openConnect()` — open the connect modal. **Any button with `data-action="join"` opens it
  automatically** — so your CTAs just need that attribute (e.g. `<button class="btn btn-lime"
  data-action="join">Join Whitelist</button>`). Submitting the modal routes to `spot.html`.
- `Tail.copy(text, msg?)` — copy + toast. `Tail.toast(msg, ok?)`.
- `Tail.countTo(node, to, {dur,dp,prefix,suffix,commas})` — springy number count-up (call when the
  node scrolls into view).
- `Tail.bindReveals(root?)` — re-scan for `.reveal` you add dynamically.
- `Tail.MARK` / `Tail.LOGO` — inline brand SVGs (currentColor). `Tail.joined()` — has the user joined.

## Premium motion — reuse the techniques we already built

You may lift + adapt animation techniques from these (read what's relevant to your page):
- `/Users/future/Desktop/taildesign/lab/motion-lab/index.html` — price-line draw, odometer reels,
  candle growth, live pulse, orderbook, split-flap, radar, aurora, sparkline canvas, marquee.
- `/Users/future/Desktop/TAIL.TRADE Gitbook/launch-videos/videos/` — e.g. `03-cinematic-candle-chart`,
  `07-bento-grid-reveal`, `12-split-flap-board`, `17-odometer-price-storm`, `11-live-dashboard-orchestra`.
Keep effects performant (transform/opacity/canvas rAF), 60fps, and on-brand. Premium = restraint +
one confident lime hit, not clutter. Everything must be **self-contained** in your file (only shared
deps: styles.css, app.js, and assets/match-data.js for the Join page). No external libs, no images.

## Real copy bank (use this — don't invent product claims)

- Hero: `THE FIRST PERP FOR SPORTS.` · `LONG ARSENAL.` (lime) · `SHORT PSG.` (crimson)
- Eyebrow: `System Status: Revolution` / `WHITELIST NOW OPEN`
- Body: *"Your position stays open across every match, every transfer, every season. The Perp DEX
  architecture you already know — for a totally new asset class."*
- Protocol specs (4): **01 Sports with leverage** — "Go long or short on a football club with
  leverage. Not a bet — a position. Hold it for a season, hedge at halftime, or trade the transfer
  window." · `30X LEVERAGE`. **02 Real-time risk engine** — "Multi-layer oracle protection:
  confidence-weighted signals, capped settlement moves, a hard cause-effect invariant. Bad data gets
  attenuated; correct data amplified." · `CIRCUIT BREAKERS`. **03 Non-custodial settlement** — "Funds
  settle to your wallet. Cross-margined perpetuals. Trustless, verifiable, transparent." · `0 WITHDRAWAL DELAYS`.
  **04 Every club, one oracle** — "One rating engine prices every team in every league. Add a league —
  every club in it gets a tradeable index." · `6+ LEAGUES`.
- CTA band: `THE HYPERLIQUID OF SPORTS. JOIN US.` · "Prove your knowledge and win."
- Proof: `Non-custodial settlement on Solana · Audited by Trail of Bits, OpenZeppelin, Halborn & Sherlock.`
- Stat chips: `30X` Leverage · `0%` Slippage · `6+` Leagues · `23` Markets Live · `$0` Gas.
- Tickers: `ARS LIV AVL CHE BAR RMA NEW PSG MCI BAY MUN` (long=lime, short=crimson).
- Waitlist facts (spot/invite): Queue `#973` · Free starter position **ARSENAL · LONG · $100 @ $2.65**
  · Starter NP `3,500` · referral link `tail.trade/r/3KLPVXQ` · referral reward `10% fee share`.

## The three pages

**index.html — JOIN (`data-page="join"`)** — the showcase landing.
- Full-viewport hero: eyebrow `WHITELIST NOW OPEN`; a kinetic Space-Mono headline
  `THE FIRST PERP FOR SPORTS.` (animate it in — masked/per-letter reveal, one lime word); the body
  line; primary CTA `<button class="btn btn-lime btn-lg" data-action="join">Join Whitelist</button>`
  + a ghost `View Docs` (→ https://docs.tail.trade). **Hero centerpiece = a LIVE PRICE + GATES chart**
  built from real data in `assets/match-data.js` (`window.MATCHES`, helpers `MATCHES_priceAt`,
  `MATCHES_oddsAt`): a compact canvas/SVG chart where a team's price draws as the match clock runs,
  a goal fires and moves it, and the W/D/L **gates** (target $ + %) sit on the right with the price
  resolving into the winning gate — loop it. Use `forest` (clean 89' snap to the WIN gate) or `everton`.
  This shows the product in one glance.
- Live proof strip of count-up stats (`Tail.countTo`): 30X / 0% / 6+ / 23.
- "Why join" — the 4 protocol-spec cards in a bento grid, each with a small canvas motion (sparkline,
  candles, radar, gauge), staggered `.reveal`.
- A skewed ticker marquee of team tickers.
- Closing CTA band: `THE HYPERLIQUID OF SPORTS. JOIN US.` + a `data-action="join"` button.

**spot.html — YOUR SPOT (`data-page="spot"`)** — the "you're in" status page.
- Hero: `YOU'RE IN.` (lime) + subhead "Your spot is reserved." A big **split-flap / odometer QUEUE
  NUMBER `#973`** that animates on load (split-flap or reel). 
- **Free starter position** card (`.glass`): `ARSENAL · LONG · $100 @ $2.65` with a small lime
  sparkline drawing + a live-ticking price and a lime PnL — make it feel alive.
- **Starter NP** `3,500` as a `Tail.countTo` count-up with label.
- **At-launch benefits**: rows with lime arrows (Early access · Priority queue · Leaderboard
  inclusion · Referral rewards), staggered `.reveal`.
- **Mini leaderboard** (`.glass` table): rank · trader · weekly NP, with the user's row (`#973 · YOU`)
  lime-tinted.
- CTA: ghost "Invite friends to climb →" (→ invite.html) + `.btn-lime` "Launch App".

**invite.html — INVITE (`data-page="invite"`)** — referrals / share-to-earn.
- Hero: `YOUR REFERRAL POWER.` + subhead "Earn 10% on every trader you bring."
- **Referral link** card (`.glass`): big mono `tail.trade/r/3KLPVXQ` + a Copy button that calls
  `Tail.copy('https://tail.trade/r/3KLPVXQ', 'Referral link copied')` with a checkmark flash.
  Two count-up stat tiles: `0` Referrals · `$0.00` Earned (10% fee share).
- **How it works**: 3 steps (Copy your link → Share it → Earn 10% on every trade) with icons + `.reveal`.
- **Share** buttons: Share on X (prefilled intent URL) + Discord.
- **Referral leaderboard** (`.glass` table): rank · referrer · referrals · earned (user row lime).
- **FAQ accordion** (spring open/close): "How do referrals work?", "When do I earn?", "Can I share on
  social?", "What happens at launch?" — answers grounded in the copy bank.

Build only your assigned page. Make it premium, cohesive with the shared chrome, fully responsive,
and smooth (60fps). Verify by re-reading your file: correct `data-page`, scripts in the right order,
no own-chrome, CTAs use `data-action="join"`, animations autoplay, and it degrades for reduced-motion.
