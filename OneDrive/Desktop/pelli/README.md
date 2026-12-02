# Hemanth & Uma Lakshmi Sai · Wedding website

Static site (plain HTML/CSS/JS, no build step) + one Vercel serverless function for the guest book.

## Deploy on Vercel
1. Put this folder in a GitHub repo (or run `npx vercel` inside it).
2. Vercel > Add New Project > import the repo. Framework preset: **Other**. No build command, no output directory.
3. Add environment variables (below), then redeploy.

## Backend: Aiven MySQL (guest book + RSVP + admin)
1. Aiven console > your MySQL service > copy the **Service URI** (click to reveal the password).
2. Vercel > Settings > Environment Variables: `DATABASE_URL` (the URI), `ADMIN_TOKEN` (long random string). Optional: `DB_CA` (Aiven CA certificate text), `WISHES_MODERATION=on`.
3. Redeploy. Tables (`wishes`, `rsvps`) are created automatically on first use.
4. Open `/admin.html`, enter the token: see RSVP totals, hide/approve/delete wishes.
Never commit the password to GitHub or put it in front-end files. Until `DATABASE_URL` is set the site runs in "preview mode" and RSVP still goes to WhatsApp.

## Before sharing the link
Replace `https://YOUR-SITE.vercel.app` in `index.html` and `invitations.html` with your real domain (WhatsApp link previews need absolute URLs).

## Editing content
Everything (dates, times, venues, dress codes, memes, videos) is in `js/data.js`.
- **Engagement**: fill `date`, `time`, `timeLabel`, `venue` in the first event. Until then it shows "To be announced".
- **New video**: drop the mp4 in `videos/`, a jpg in `posters/`, add one line to `videos` in `js/data.js`.
- Replace the domain-less links by deploying; share links are built automatically from the live URL.

## Pages
`/` home · `/invitations` all invitation videos (watch, download, share on WhatsApp).

## If Vercel does not deploy / shows 404
1. `index.html` must be at the **top level of the repo** (or set Vercel > Settings > General > **Root Directory** to the folder that holds it).
2. Framework Preset **Other**; leave Build Command and Output Directory empty.
3. Check the failed deployment's **Build Logs** (Vercel > Deployments > click it). Hobby plan only deploys commits made by the account owner's linked GitHub user.
4. Never commit `.env` (it holds your DB password). Add the values in Vercel > Settings > Environment Variables instead.
