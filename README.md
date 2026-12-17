# Ultimate Mastery

Single-price membership page for MJ Lopez: Ultimate Mastery at $199 USD/month. Apple.com is the design reference (Apple TV+ / Apple Music single-subscription pattern for pricing). Buildless static site in `dist/`.

Visual direction: the premium tier above Success Blueprint. Black and graphite surfaces with a single champagne accent (Success Blueprint uses Apple blue on light), and an "Everything in Success Blueprint, plus" comparison near the top so members see what they gain.

Preview locally:

```
python -m http.server 8796 --bind 127.0.0.1 --directory dist
```

For Vercel, import this directory; `vercel.json` serves `dist` without a build.

## Notes
- Type: SF Pro on Apple devices, Inter (loaded from Google Fonts) everywhere else.
- What the membership includes lives in one list, `inclusions` in `dist/app.js`; the pricing section and the checkout review both read it.
- Checkout is a clearly labeled browser-only design preview. It never submits details, charges a card or creates an account. Payment (Xendit planned), renewal and cancellation terms are not decided yet.
- `og:image` points at `assets/og-image.jpg` with a relative URL. Facebook needs an absolute URL: change it to the full address once the page has its final domain.
- `tests/browser-smoke.mjs` exports a Playwright check (single price, form validation, checkout steps) to run against the served page.

## Still open
- Privacy, terms and refund links (refund policy on mjlopez.ph is unresolved).
- Distinct photos for each course (four course cards reuse photos from elsewhere on the page) and a real one-line summary per course.

Source: imported from the Codex four-tier preview (first commit), built from the MJ LOPEZ PROGRAMS document and https://mjlopez.ph/.
