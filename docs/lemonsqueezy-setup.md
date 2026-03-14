# LemonSqueezy Store Setup Guide

Step-by-step instructions to create your Corex OS store and wire payments into the CLI installer.

## 1. Create Your Store

1. Go to [lemonsqueezy.com](https://lemonsqueezy.com) and sign up
2. Create a new store called **Corex OS**
3. Set your payout method (Stripe Connect or PayPal)

## 2. Create Products

Create 6 products with these exact settings:

### Product 1: Agency Ops Pack
- **Name:** Agency Ops Pack
- **Price:** $399 USD (one-time)
- **License key:** Enabled
- **Activation limit:** 3 (allows install on 3 machines)
- **Description:** Pipeline tracking, invoicing, contracts, client management, strategy frameworks, and financial dashboards. 20 skills for creative agencies.

### Product 2: Content Engine Pack
- **Name:** Content Engine Pack
- **Price:** $299 USD (one-time)
- **License key:** Enabled
- **Activation limit:** 3
- **Description:** Social content, email sequences, editorial systems, video funnels, SEO, and content strategy. 23 skills for content-driven businesses.

### Product 3: Lead Gen Pack
- **Name:** Lead Gen Pack
- **Price:** $299 USD (one-time)
- **License key:** Enabled
- **Activation limit:** 3
- **Description:** Lead scraping, cold email sequences, prospecting, competitive intelligence, battle cards, and sales enablement. 7 skills to fill your pipeline.

### Product 4: CRO Suite Pack
- **Name:** CRO Suite Pack
- **Price:** $249 USD (one-time)
- **License key:** Enabled
- **Activation limit:** 3
- **Description:** Page optimization, form CRO, A/B testing, analytics, churn prevention, and conversion rate optimization. 14 skills across your entire funnel.

### Product 5: Brand Studio Pack
- **Name:** Brand Studio Pack
- **Price:** $299 USD (one-time)
- **License key:** Enabled
- **Activation limit:** 3
- **Description:** Ad creative, campaign planning, case studies, image generation, sound generation, and website building. 7 skills to turn strategy into assets.

### Product 6: Full Library Bundle
- **Name:** Full Library Bundle
- **Price:** $1,799 USD (one-time)
- **License key:** Enabled
- **Activation limit:** 3
- **Description:** All 5 paid packs. Every skill. Maximum leverage. Save $545 vs. buying individually.

## 3. Get Your API Key

1. Go to **Settings > API** in your LemonSqueezy dashboard
2. Create a new API key
3. Save it somewhere safe. You'll need it for the CLI installer's license validation.

## 4. Collect Product IDs and Checkout URLs

After creating all 6 products, note down:
- Each product's **checkout URL** (for the landing page buy buttons)
- Each product's **variant ID** (for license validation in the CLI)

## 5. Wire Into the CLI

Add your API key to the CLI's environment:

```bash
export LEMONSQUEEZY_API_KEY="your-api-key-here"
```

The CLI's `validate-license.mjs` already calls the LemonSqueezy validation endpoint. It will work once you have real license keys from purchases.

## 6. Wire Into the Landing Page

Replace the placeholder `#purchase-*` links in the landing page with your actual LemonSqueezy checkout URLs:

| Pack | Placeholder | Replace With |
|------|-------------|--------------|
| Agency Ops | `#purchase-agency-ops` | `https://corexos.lemonsqueezy.com/buy/xxxxx` |
| Content Engine | `#purchase-content-engine` | `https://corexos.lemonsqueezy.com/buy/xxxxx` |
| Lead Gen | `#purchase-lead-gen` | `https://corexos.lemonsqueezy.com/buy/xxxxx` |
| CRO Suite | `#purchase-cro-suite` | `https://corexos.lemonsqueezy.com/buy/xxxxx` |
| Brand Studio | `#purchase-brand-studio` | `https://corexos.lemonsqueezy.com/buy/xxxxx` |
| Full Bundle | `#purchase-bundle` | `https://corexos.lemonsqueezy.com/buy/xxxxx` |

## 7. Test

1. Use LemonSqueezy's **test mode** to generate a test purchase
2. Copy the license key from the test order
3. Run: `npx corex-os install --pack agency-ops --key YOUR_TEST_KEY`
4. Verify skills are installed to `~/.claude/skills/`
