# Monetization & Deployment Checklist for GearBench

Your website is built in `/home/antigravity/tech-gear-site/` as a fast, zero-dependency static site ready for **Affiliate Marketing** and **Google AdSense**.

## 1. Connect Your Affiliate Programs
1. **Amazon Associates**: Open `app.js` and replace `amazonTag: 'gearbench-20'` with your real Amazon Associates tracking ID (e.g., `yourname-20`). Every `amazon.com` link with `data-affiliate="true"` will automatically append `?tag=yourname-20`.
2. **Direct / SaaS Affiliates (Notion, 1Password, VPNs, Impact, PartnerStack)**: Replace the `href` on those buttons in `index.html` and `guide-software.html` with your unique referral URLs.

## 2. Connect Google AdSense
1. Deploy your site to a custom domain (e.g., using **Cloudflare Pages**, **Netlify**, or **Vercel** — all have generous free tiers).
2. Sign up at [Google AdSense](https://adsense.google.com/) and submit your domain.
3. Update `ads.txt` with your real `pub-XXXXXXXXXXXXXXXX` Publisher ID.
4. Uncomment the AdSense `<script>` tag in `<head>` of your HTML files and replace the `<aside class="ad-slot">` placeholders with your `<ins class="adsbygoogle">` unit codes.

## 3. SEO & Traffic Growth
- Submit `sitemap.xml` to **Google Search Console**.
- Add **Google Analytics 4 (`gtag.js`)** — `app.js` already fires `affiliate_click` events whenever a visitor clicks an affiliate CTA.
- Connect the newsletter form (`#newsletterForm`) to **Beehiiv**, **ConvertKit**, or **Mailchimp** to build an email list for recurring deal roundups.
