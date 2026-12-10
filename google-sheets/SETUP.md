# Save orders to Google Sheets + mark items sold out (free, ~5 minutes)

Works best on a computer. On a phone, open sheets.google.com in Chrome and use "Desktop site" from the ⋮ menu.

## 1. Create the sheet
1. Go to **sheets.google.com** and create a blank spreadsheet. Name it **Vastra60 Orders**.
2. Menu **Extensions → Apps Script**.
3. Delete everything in the editor and paste the whole of `google-sheets/Code.gs` from this repository.
4. Click **Save** (disk icon).

## 2. Create the Orders and Stock tabs
1. In the function list at the top, choose **setup** and click **Run**.
2. Google asks for permission: **Review permissions → your account → Advanced → Go to project → Allow**.
   (The script only touches this one spreadsheet.)
3. Back in the sheet you'll see two tabs: **Orders** and **Stock**.

## 3. Publish it as a web app
1. In Apps Script click **Deploy → New deployment**.
2. Gear icon → **Web app**.
3. Execute as: **Me**. Who has access: **Anyone**.
4. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Send that URL to Claude, or paste it into `site/index.html`:
   ```js
   sheetUrl:"https://script.google.com/macros/s/XXXX/exec",
   ```

## Daily use
- **Orders tab:** every order appears as a new row with status **New**. Change the Status dropdown as you go: Confirmed → Packed → Out for delivery → Delivered.
- **Stock tab:** in column C type
  - nothing → in stock
  - `ALL` → whole item sold out
  - `L, XL` → only those sizes sold out

  The website shows the change the next time a customer opens or refreshes the page.

## Good to know
- Anyone who finds the web app URL could send fake rows, so always match orders with the WhatsApp message (same Order ID) before dispatching.
- If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
