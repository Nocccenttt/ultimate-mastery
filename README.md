# Ultimate Mastery

Separate, buildless membership website preview. Does not modify Power Talks.

Serve `dist` with `python -m http.server 8796 --directory dist`.
For Vercel, import this directory; `vercel.json` serves `dist` without a build.

Sources: MJ LOPEZ PRORAMS document https://docs.google.com/document/d/1kRMwbToFxNOtMlbm-UWlwDMKixeXnRK-YGKtrKLl9fQ/edit and https://mjlopez.ph/ (accessed November 22, 2026). The supplied document takes precedence for current prices and plan access. Currency confirmed USD by user. Course descriptions are editorial summaries, not a detailed syllabus. Existing authorized MJ assets reused locally.

Membership: Ultimate Mastery $199/month; Plus $399/month; Platinum $1,499/month. Success Blueprint $99/month appears in comparison. Event admission is separate for basic memberships. Platinum travel/hotels are excluded.

Checkout is a clearly labeled browser-only design preview. It never submits contact details, charges a card, enrolls a member or creates an account. No backend, subscription terms, renewal policy or payment gateway is implied. Supabase and payment integration require a future server implementation. No credentials belong in `dist`.
