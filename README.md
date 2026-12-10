# Vastra60 — Belagavi clothes in 60 minutes

Online clothing store. Customers browse, pay by UPI and send their order to the shop on WhatsApp.

## Features
- Product grid with categories, search, sizes and discount labels
- Cart saved in the customer's browser
- Belagavi pincode check (60-minute zone) and live open/closed sign
- "See it on video call" and "Share" buttons on WhatsApp for every product
- Coupon codes (FIRST10, WELCOME50)
- Filters (price, size, colour) and sorting
- Size guide popup for each product
- Real product photos (`site/img/`), with drawn pictures as fallback
- Cash on Delivery (on/off and limit in settings)
- Order ID on every order
- Orders saved to Google Sheets, and sold-out items/sizes marked from the sheet — see `google-sheets/SETUP.md`
- UPI QR code, UPI app button and UPI ID copy
- Full order sent to the shop's WhatsApp in one tap

## Change your shop details
Open `site/index.html` and edit the `STORE` settings near the top of the script:

```js
const STORE={name:"Vastra60",whatsapp:"919999999999",upi:"vastra60@upi", ...
```

- `whatsapp` — your number with 91 in front, no + or spaces
- `upi` — your UPI ID
- `open` / `close` — shop hours (24-hour clock)
- `areas` — pincodes you can reach in 60 minutes
- `coupons` — discount codes
- `cod` / `codMax` — Cash on Delivery on/off and the largest COD order
- `sheetUrl` — your Google Apps Script web app URL (see `google-sheets/SETUP.md`)

Products are in the `P` list just below (add `img:"img/name.jpg"` for a photo). Size charts are in `SG`.

## Live website (free)
Every push to `main` deploys `site/` to GitHub Pages through `.github/workflows/pages.yml`.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Run with Python
```bash
python app.py          # http://localhost:8080  (health check: /health)
```

## Run with Docker
```bash
docker compose up -d --build
# or the image built by GitHub Actions:
docker run -p 8080:8080 ghcr.io/<owner>/vasthra:latest
```

Every push to `main` also tests the server and publishes a Docker image to GitHub Container Registry (`.github/workflows/docker.yml`).
