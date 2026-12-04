# Mt. Lovely Missionary Baptist Church — website

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Sanity CMS (admin panel at `/admin`) · hosted on Netlify.

```
npm install
cp .env.example .env.local   # fill in, see below
npm run dev                  # http://localhost:3000, admin at /admin
```

The site works **without** Sanity configured: it renders the built-in content in
`src/content/fallback.js`. Any field an editor leaves blank also falls back to that text.

## Where content lives

| Edited in the admin panel (Sanity)                     | Edited in code                          |
| ------------------------------------------------------ | --------------------------------------- |
| Events, sermons                                        | Ministers list, ministries (`src/content/static.js`) |
| Service times, address, phone, email, office hours     | "Plan your visit" FAQ (`src/content/static.js`) |
| Facebook / YouTube / livestream / giving links         | Page layouts & design                   |
| Announcement banner                                    |                                         |
| Home page hero + welcome text, About page (history, pastor's letter, mission) | |

## One-time setup

1. **Create the Sanity project.** Run `npx sanity init --bare` (or create one at
   sanity.io/manage). Copy the project ID into `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`.
   Dataset `production`.
2. **Allow the site to talk to Sanity.** At sanity.io/manage → API → CORS origins, add
   `http://localhost:3000` and your Netlify URL(s) (e.g. `https://mtlovely.netlify.app` and
   the custom domain), **with "Allow credentials" checked**. Without this, `/admin` can't log in.
3. **Copy the current content in.** Create an *Editor* API token (manage → API → Tokens), put it
   in `.env.local` as `SANITY_API_WRITE_TOKEN`, then run `npm run seed`. It only creates documents
   that don't exist yet, so it's safe to re-run. You can delete the token afterwards.
4. **Netlify.** Connect the repo (build settings come from `netlify.toml`). Under Site configuration →
   Environment variables add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and
   `SANITY_REVALIDATE_SECRET` (any long random string, e.g. `openssl rand -hex 32`).
5. **Instant updates.** In Sanity manage → API → Webhooks, create a webhook:
   URL `https://<your-site>/api/revalidate`, dataset `production`, trigger on create/update/delete,
   HTTP method POST, and set **Secret** to the same `SANITY_REVALIDATE_SECRET`. Without it, changes
   still appear, just within ~60 seconds instead of ~5.
6. **Contact form.** Uses Netlify Forms (registered by `public/__forms.html`). After the first deploy,
   go to Netlify → Forms → *contact* → Form notifications and add the church's email address.
   (The form only works on Netlify, not in `npm run dev`.)
7. **Invite the church member.** sanity.io/manage → Members → Invite, role *Editor*. They log in at
   `https://<your-site>/admin` with Google, GitHub or email. Send them [EDITING.md](EDITING.md).

## Notes

- Old URLs (`/About`, `/Mission`, `/Auxilliary`, `/Events`, `/Contact`) redirect to the new pages.
  `/About` and `/Events` are handled in `src/proxy.js` because Next.js redirects are case-insensitive.
- All event times display in Central time (`src/lib/format.js`).
- Sermons: YouTube links play inline; any other link (e.g. Facebook) opens in a new tab.
- `npm run lint` · `npx sanity schema validate`
