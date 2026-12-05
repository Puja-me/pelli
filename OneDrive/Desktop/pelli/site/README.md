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
- **Engagement** is marked as completed (22 Nov 2026). Add `venue`/`time` in `js/data.js` if you want to show them.
- **New video**: drop the mp4 in `videos/`, a jpg in `posters/`, add one line to `videos` in `js/data.js`.
- The live address (https://pelli-seven.vercel.app) is set in `js/data.js` (`siteUrl`) and in the `<head>` of each page for link previews. Change it there if the domain changes.

## Pages
`/` home · `/venues` both venues with maps, day-by-day schedule and directions · `/invitations` the full invitation, the traditional wedding invitation and the event clips (watch, download, share on WhatsApp).
