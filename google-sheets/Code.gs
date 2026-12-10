/**
 * Vastra60 — Google Sheets connector (free).
 *
 * What it does
 *  - Saves every order from the website into the "Orders" sheet.
 *  - Lets you mark items sold out in the "Stock" sheet; the website reads it.
 *
 * Setup (once): see google-sheets/SETUP.md
 */

const ORDERS = 'Orders';
const STOCK = 'Stock';
const STATUSES = ['New', 'Confirmed', 'Packed', 'Out for delivery', 'Delivered', 'Cancelled'];
const ORDER_HEADERS = ['Time', 'Order ID', 'Status', 'Name', 'Phone', 'Address', 'Landmark', 'Pincode',
  'Items', 'Item total', 'Discount', 'Coupon', 'Delivery', 'Total', 'Payment', 'UTR', 'Expected by'];
const STOCK_HEADERS = ['Product ID', 'Product name', 'Sold out (blank = in stock, ALL = whole item, or sizes like L, XL)'];

// Products on the website — used only to fill the Stock sheet the first time.
const PRODUCTS = [
  ['p1', 'Indigo block-print kurta'], ['p2', 'Marigold cotton tee'], ['p3', 'Oxford white shirt'],
  ['p4', 'Rani pink midi dress'], ['p5', 'Slim fit blue jeans'], ['p6', 'Chanderi silk saree'],
  ['p7', 'Kids cosy hoodie'], ['p8', 'Olive utility jacket'], ['p9', 'Kids printed tee'],
  ['p10', "Women's straight kurta"]
];

/** Run this once from the editor (select "setup" → Run) to create both sheets. */
function setup() {
  const orders = sheet_(ORDERS, ORDER_HEADERS);
  orders.getRange('C2:C').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  const stock = sheet_(STOCK, STOCK_HEADERS);
  if (stock.getLastRow() < 2) stock.getRange(2, 1, PRODUCTS.length, 2).setValues(PRODUCTS);
  stock.setColumnWidth(3, 420);
}

/** Website sends each order here. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const row = [new Date(), d.oid, 'New', d.name, d.phone, d.address, d.landmark, d.pincode,
      d.items, d.subtotal, d.discount, d.coupon, d.delivery, d.total, d.payment, d.utr, d.eta].map(safe_);
    sheet_(ORDERS, ORDER_HEADERS).appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Website reads the sold-out list from here. */
function doGet(e) {
  const sh = sheet_(STOCK, STOCK_HEADERS);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues() : [];
  const soldOut = [];
  rows.forEach(([id, , out]) => {
    id = String(id).trim();
    out = String(out).trim();
    if (!id || !out) return;
    if (out.toUpperCase() === 'ALL') soldOut.push(id);
    else out.split(/[,\s]+/).filter(Boolean).forEach(size => soldOut.push(id + ':' + size.toUpperCase()));
  });
  return json_({ soldOut: soldOut });
}

function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Stops text like "=..." from a website form being run as a spreadsheet formula.
function safe_(v) {
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v === undefined || v === null ? '' : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
