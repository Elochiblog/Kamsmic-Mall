# kamsmicmall.com

Website for Kamsmic Shopping Mall, Onitsha. Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4, and hosted on Cloudflare Workers through the OpenNext adapter.

## What is on the site

| Page | Address | Built from |
| --- | --- | --- |
| Home: hero, quick facts, shop directory, facilities, gallery, how to get a shop, location map, enquiry form, FAQ | `/` | `src/app/page.tsx` |
| Blog list and posts | `/blog`, `/blog/<name>` | Markdown files in `content/blog/` |
| Privacy notice | `/privacy` | `src/app/privacy/page.tsx` |
| Enquiry form handler | `POST /api/enquiry` | `src/app/api/enquiry/route.ts` |
| Sitemap and robots | `/sitemap.xml`, `/robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` |

Every page has search metadata, social preview images, and structured data for Google (`ShoppingCenter` and `BlogPosting`). A WhatsApp button stays in the corner of every page.

## Change the content

**Nearly all the text, prices, contacts and photos live in one file: `src/content/site.ts`.** Search it for `TODO` to find what still needs confirming before launch:

- Shop sizes, prices, and whether ₦1.5m is rent or purchase price
- Exact map coordinates of the gate
- Social page links and inspection hours

**Colours and fonts** are set once at the top of `src/app/globals.css`. They come from the building itself: cocoa roof, brick walls, gold signage.

**Photos** are in `public/images/`. The current ones are stills taken from the David Bells Media videos. Replace them with the new shoot photos, keeping the same file names, or update the paths in `site.ts`. Save photos as WebP, about 1600px wide, under 200 KB each.

```bash
# Example: convert a JPG for the site
ffmpeg -i photo.jpg -vf scale=1600:-1 -c:v libwebp -quality 72 public/images/photo.webp
```

**Blog posts:** add a Markdown file to `content/blog/`. The file name becomes the address. Start the file with:

```markdown
---
title: "Post title"
description: "One sentence for Google and social previews"
date: "2026-12-20"
image: "/images/front-signage.webp"
---
```

Add `draft: true` to hide a post. Posts are converted to data automatically before every `dev` and `build` run.

## Run it on your computer

Needs Node.js 20 or later and pnpm (`npm install -g pnpm`).

```bash
pnpm install
cp .dev.vars.example .dev.vars    # optional: email settings for the form
pnpm dev                          # http://localhost:3000
pnpm run preview                  # the real Cloudflare build, at http://localhost:8787
```

## Deploy to Cloudflare

1. Create a free Cloudflare account, then log in from the project folder:
   ```bash
   pnpm exec wrangler login
   ```
2. Deploy:
   ```bash
   pnpm run deploy
   ```
   The site goes live at `https://kamsmicmall.<your-subdomain>.workers.dev`.

To publish any later change, run `pnpm run deploy` again.

**Automatic deploys from GitHub (optional):** push the project to a GitHub repo. In Cloudflare, go to **Workers & Pages → kamsmicmall → Settings → Builds** and connect the repo. Set the build command to `pnpm exec opennextjs-cloudflare build` and the deploy command to `pnpm exec opennextjs-cloudflare deploy`. Every push to `main` then goes live by itself.

## Connect the domain (Namecheap → Cloudflare)

1. In Cloudflare: **Add a domain → kamsmicmall.com → Free plan**. Cloudflare shows two nameservers.
2. In Namecheap: **Domain List → kamsmicmall.com → Manage → Nameservers → Custom DNS**. Paste the two Cloudflare nameservers and save.
3. Wait until Cloudflare shows the domain as **Active**. This usually takes under an hour, sometimes up to 24 hours.
4. The `routes` block in `wrangler.jsonc` attaches `kamsmicmall.com` and `www.kamsmicmall.com` to the site; Cloudflare creates their DNS records and SSL certificate on deploy. `www` redirects to the main address (see `next.config.ts`).

## Email

**Receive mail at shop@kamsmicmall.com for free:** this is set up with Cloudflare Email Routing (**Email Service → Email Routing → kamsmicmall.com**), which forwards `shop@` to kamsmicmall@gmail.com. `shop@kamsmicmall.com` is the only address in use; it is set as `email` in `src/content/site.ts`.

**Get form enquiries by email:**

1. Sign up at [resend.com](https://resend.com) (the free tier is enough). Add and verify `kamsmicmall.com`; Resend gives DNS records to add in Cloudflare.
2. Create an API key and save it as a secret:
   ```bash
   pnpm exec wrangler secret put RESEND_API_KEY
   ```
3. Optional: enquiries go to `shop@kamsmicmall.com` by default. To change that, set `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL` under **Workers & Pages → kamsmicmall → Settings → Variables and Secrets**.

Until the key is set, the form still works: after sending, it offers to continue on WhatsApp with the visitor's details already typed in.

## Analytics and ads tracking

Add these as build-time variables. Locally, put them in `.env.production`; with GitHub deploys, add them under **Settings → Builds → Variables**.

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=000000000000000
```

Form submissions are recorded as a `generate_lead` event in Google Analytics and a `Lead` event in Meta, so ads can optimise for enquiries.

## Adding features later

- **New page:** create a folder in `src/app/` with a `page.tsx` (for example `src/app/about/page.tsx` → `/about`), then add it to `nav` in `site.ts`.
- **New section on the home page:** add a component in `src/components/` and place it in `src/app/page.tsx`.
- **Data that changes without redeploying** (a tenant directory, available units, an admin area): add a Cloudflare D1 database or KV namespace in `wrangler.jsonc` and read it in a page or route with `getCloudflareContext()` from `@opennextjs/cloudflare`.

**Technical notes:**
- Pages are built ahead of time and served from Cloudflare's static asset storage (`open-next.config.ts`). To get pages that refresh on a timer (ISR), switch to the R2 cache described in the OpenNext docs.
- Next.js Cache Components is turned off, because Cloudflare doesn't fully support it yet.
- Images are pre-sized WebP files, so Next's image optimisation is switched off (`images.unoptimized`). This avoids paid Cloudflare Images.
