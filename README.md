# Napoli Cake & Baklava website

A plain HTML/CSS/JS site. You don't need a build step; open `index.html` in a browser to see it.

```
index.html            ← page text: hero, custom cakes, about, hours, address
js/menu-data.js       ← THE MENU: every item, price, story, ingredients, allergens
css/styles.css        ← look & feel; brand colours are at the top (:root)
js/main.js            ← builds the menu, story pop-up, mobile menu
brand/presentation.html ← logo options + design reasoning, to show the owner
brand/logos/          ← every logo version (A to E)
assets/               ← logos + favicon (SVG = sharp at any size)
images/menu/          ← drop food photos here, named as in menu-data.js (baklava.jpg, bamieh.jpg ...)
```

## Logo files

| File | Use it for |
|---|---|
| `assets/logo-mark.svg` | App-icon style mark: Instagram/TikTok profile picture, favicon, stickers |
| `assets/logo-badge.svg` | Round badge (the cleaned-up sign logo): sign, boxes, cups |
| `assets/logo-horizontal.svg` | Wide lockup: website header, menus, Facebook cover, receipts |

Before you send a logo to a printer or sign shop, open it in Figma, Inkscape (free) or Illustrator and use **Convert text to outlines/paths**. Otherwise the printer's computer can swap in a different font.

To get a PNG for social profiles: open the SVG in Chrome, screenshot it, or use Figma/Inkscape → Export PNG at 1080×1080.

---

## Putting it on the internet (GitHub Pages, free)

### 1. Create the repository
1. On github.com, click **New repository**. Name it, for example, `napoli-bakery`, and set it to **Public**. Don't add a README.
2. In this folder, run:

```powershell
git init
git add .
git commit -m "First version of bakery site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/napoli-bakery.git
git push -u origin main
```

### 2. Turn on Pages
On the repo, go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**, then click **Save**.
After about a minute the site is live at `https://YOUR-USERNAME.github.io/napoli-bakery/`.

Every later `git push` updates the live site automatically.

### 3. Give it a real domain (recommended for a business, about $12 to $20 a year)
Your portfolio can stay at `YOUR-USERNAME.github.io`. The shop should have its own name.

1. Buy a domain from Cloudflare, Namecheap, Porkbun or Squarespace Domains, for example `napolicakebaklava.com`.
2. In GitHub, go to **Settings → Pages → Custom domain**, enter `www.napolicakebaklava.com`, and click Save. This adds a `CNAME` file to the repo, so pull it afterwards with `git pull`.
3. At the domain registrar, add these DNS records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-USERNAME.github.io |

4. Wait from a few minutes up to a few hours, then tick **Enforce HTTPS** in Settings → Pages.

### 4. Make it show up when people search
Hosting the site makes it reachable. It doesn't make it appear on Google by itself.

1. **Google Business Profile** (business.google.com) matters most for a bakery. It's what shows up on Google Maps and in "bakery near me" searches. Add the website link, hours, photos and menu.
2. **Google Search Console** (search.google.com/search-console): add the domain, verify it, and submit `https://YOUR-DOMAIN/sitemap.xml`. Indexing takes a few days to a couple of weeks.
3. Link the website from Instagram, TikTok and Facebook bios, and ask happy customers for Google reviews.

---

## Launch checklist

Most launch settings live in one small file, **`js/site-config.js`**. Anything you leave blank is hidden automatically, so the site never shows missing information.

**As soon as you have it**
- [ ] Phone number goes in `phone` (adds "Call to order" buttons and the phone row)
- [ ] Instagram / TikTok links go in `instagram`, `tiktok` (adds buttons, footer links and the "Follow along" band)
- [ ] Google reviews link goes in `googleReviews` (from the Google Business Profile, "Ask for reviews"). Adds "Leave a Google review".
- [ ] Hours are in `hours` (now Mon to Fri 9 to 7, Sat 10 to 6, Sun 10 to 5). Change them there and the tile, table and "Open now" all follow. Also update `openingHours` near the top of `index.html` for Google.
- [ ] Order email goes in `email` (optional)
- [ ] Napoli Members: the Google Form link is in `membershipForm` and the offer in `memberOffer`. Keep `memberOffer` the same as OFFER in `marketing/membership/build-membership-form.gs`.
- [ ] Opening day goes in `openingDate` as `"2026-12-20"` (shows "Opening December 20"; on the day it switches to live "Open now" hours by itself)
- [ ] Final product list: edit `js/menu-data.js` (Pastries, Cakes, Baklava, Drinks tabs; add or remove items freely)
- [ ] Owner confirms prices in `js/menu-data.js`. If they aren't confirmed by launch, set `showPrices: false`.
- [ ] Owner confirms allergens ("contains") for each item in `js/menu-data.js`

**When the professional photos arrive (2 to 3 weeks)**
- [ ] Replace the files in `images/menu/` using the same names (`baklava.jpg`, `croissant.jpg`, ...). The site picks them up automatically.
- [ ] Hero photo: save it as `images/hero.jpg` and change the `src` in the hero section of `index.html`
- [ ] Add a social share image as `assets/og-image.jpg` (1200 x 630) and the `og:image` line in `index.html`

**Launch day**
- [ ] Remove the `noindex` line in `index.html` and replace `robots.txt` as described in it
- [ ] Set up the Google Business Profile (categories: Pastry shop, Dessert shop)
- [ ] After any edit, bump the `?v=` numbers on the CSS and JS links in `index.html` so phones load the new version

**Never upload**: personal files in this folder (for example the resume PDF). Use the provided zip, which only contains website files.
