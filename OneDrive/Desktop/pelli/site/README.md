# Hemanth & Uma Lakshmi Sai · Wedding website

Static site (plain HTML/CSS/JS, no build step) + one Vercel serverless function for the guest book.

## Deploy on Vercel
1. Put this folder in a GitHub repo (or run `npx vercel` inside it).
2. Vercel > Add New Project > import the repo. Framework preset: **Other**. No build command, no output directory.
3. Add environment variables (below), then redeploy.

## Guest book backend (Supabase)
1. Create a free project at supabase.com. SQL Editor > run `supabase.sql`.
2. Settings > API: copy the **Project URL** and the **service_role** key.
3. Vercel > Settings > Environment Variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (optionally `WISHES_MODERATION=on`).
Until these are set the site runs in "preview mode" (wishes saved only in the visitor's own browser).
Other backend (Firebase, Mongo, Airtable)? Change only `listWishes()` and `insertWish()` in `api/wishes.js`.

## Editing content
Everything (dates, times, venues, dress codes, memes, videos) is in `js/data.js`.
- **Engagement**: fill `date`, `time`, `timeLabel`, `venue` in the first event. Until then it shows "To be announced".
- **New video**: drop the mp4 in `videos/`, a jpg in `posters/`, add one line to `videos` in `js/data.js`.
- Replace the domain-less links by deploying; share links are built automatically from the live URL.

## Pages
`/` home · `/invitations` all invitation videos (watch, download, share on WhatsApp).
