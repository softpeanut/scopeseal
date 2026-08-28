# ScopeSeal

ScopeSeal is a zero-backend change-order generator for freelancers and small studios. It converts an out-of-scope client request into a priced, client-ready approval message.

## Commercial hypothesis

- **Buyer:** English-speaking freelancers and 1–5 person agencies doing fixed-price client work.
- **Pain:** Small additions are performed for free because asking for approval feels confrontational and preparing paperwork takes too long.
- **Free wedge:** A useful change-order message in under one minute, with transparent scope, price, timeline impact, and approval language.
- **Paid offer:** completed v1.0.0 pack with 12 editable scripts. Personal is 15,000 sats for one user; Studio is 100,000 sats for up to 10 named users in one legal organization. No subscription.
- **Primary CTA:** the live pseudonymous Shopstr listing. Complete license, delivery, privacy, and refund terms are published before payment.
- **Validation signal:** Count unique visitors, completed calculations, CTA clicks, and genuine early-access emails. Do not interpret visits alone as purchase intent.

## Run locally

No build or dependency installation is required.

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/experiments/scope-seal-change-order/` when serving from the repository root, or `http://localhost:8080/` when serving from this directory.

## Verify

Requires Node.js 18 or newer:

```sh
node test.mjs
```

Also inspect the page at mobile and desktop widths and test clipboard/download behavior in a real browser; those browser APIs are not covered by the Node test.

## Privacy and operating cost

- All calculations run in the browser.
- No inputs are transmitted or stored.
- There are no cookies, analytics, API calls, AI services, or third-party assets.
- The static files can be hosted for free on GitHub Pages, Cloudflare Pages, or Netlify.

## Revenue path

1. The completed seller-held ZIP contains 12 templates, a guide, license, and checksum manifest.
2. The Shopstr listing requests only a GitHub username and settles by Lightning under a pseudonymous merchant identity.
3. Verified purchases are delivered through a buyer-only GitHub repository within one business day.
4. `pro-terms.md` defines license, delivery, support, refund, privacy, and non-advice boundaries.

The listing is not revenue. Only settled, withdrawable payment counts as revenue.
