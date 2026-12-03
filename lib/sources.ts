export type Severity = "High" | "Medium" | "Low" | "Open question";

export type Finding = {
  title: string;
  severity: Severity;
  heuristic: string;
  proto?: string;
};

/* 22 findings from the heuristic walkthrough (Figma, "Heuristic findings"). */
export const HEURISTIC: Finding[] = [
  { title: "No bulk way to switch on stock tracking", severity: "High", heuristic: "Flexibility, error prevention", proto: "Bulk Add to stock on Products" },
  { title: "The empty Stock page contradicts the Product library", severity: "High", heuristic: "System status, real world", proto: "Empty state with a way to import products" },
  { title: "Problems only show after “Import 48 products”", severity: "High", heuristic: "Error prevention", proto: "Duplicates flagged in review. Other errors still open" },
  { title: "Errors give no way to fix them", severity: "High", heuristic: "Recover from errors", proto: "Not built" },
  { title: "Negative stock shows as a plain number", severity: "High", heuristic: "System status, error prevention", proto: "Negative allowed, Out of stock badge, and the POS warns at the till" },
  { title: "Remove can take stock below zero", severity: "High", heuristic: "Error prevention", proto: "Allowed on purpose. The modal says the POS will warn and let the sale through" },
  { title: "“In stock” shows a dash on every product", severity: "Medium", heuristic: "System status", proto: "Stock column removed from Products" },
  { title: "48 individual errors, no summary by cause", severity: "Medium", heuristic: "Minimalist design, efficiency", proto: "Not built" },
  { title: "Names are probably matched exactly", severity: "Medium", heuristic: "Error prevention, real world", proto: "Matched by name only. Barcode match is open" },
  { title: "No template or example for the spreadsheet", severity: "Medium", heuristic: "Help and documentation", proto: "Template download" },
  { title: "Import has no Reason, unlike manual adjustments", severity: "Medium", heuristic: "Consistency" },
  { title: "The editable-looking number is the threshold, not the count", severity: "Medium", heuristic: "Recognition, real world", proto: "Alert and quantity are separate, with Save changes or Discard" },
  { title: "A negative quantity is locked until you click Adjust stock", severity: "Medium", heuristic: "System status, error prevention" },
  { title: "Stock settings sit at the bottom of a long page", severity: "Medium", heuristic: "Recognition" },
  { title: "Reason defaults to “Correction”", severity: "Medium", heuristic: "Data quality", proto: "Optional, defaults to Adjustment. Still open" },
  { title: "Delete is a one-click icon on every row", severity: "Low", heuristic: "Error prevention" },
  { title: "The category filter looks different on Products and on Stock", severity: "Low", heuristic: "Consistency" },
  { title: "Labels differ, and “Scan with AI” is unexplained", severity: "Low", heuristic: "Consistency, real world" },
  { title: "Changing the count hides behind an unlabelled icon", severity: "Low", heuristic: "Recognition" },
  { title: "Low stock alert is a grey “0” here and “-” on the Stock page", severity: "Low", heuristic: "Consistency" },
  { title: "It is unclear what “Save changes” covers", severity: "Low", heuristic: "System status" },
  { title: "How is total stock value calculated?", severity: "Open question", heuristic: "System status (trust in numbers)", proto: "Still open" },
];

export type Merchant = {
  emoji: string;
  name: string;
  strength: "Strong" | "Thin" | "None";
  chips: string[];
  heard: string;
  insight: string;
};

/* POS Customer Visits Report, Copenhagen, 18 Nov 2026. First draft, not reviewed. */
export const MERCHANTS: Merchant[] = [
  {
    emoji: "🧶",
    name: "Roam Retail",
    strength: "Strong",
    chips: ["Retail, cashmere", "Uses Flatpay inventory", "Counts take hours", "Stock goes negative", "Manager distrusts numbers", "Scroll bug", "Liked CSV import and low-stock emails", "Was promised a template"],
    heard: "Counts take hours, discrepancies appear and stock goes negative. No direct number entry in the table view, a confusing count modal, and threshold vs count confusion.",
    insight: "The only visited merchant using Flatpay inventory, so everything strong rests on them. Not stated: which screen they count on, how negatives arose, whether they hit import errors.",
  },
  {
    emoji: "💍",
    name: "OTHMAR",
    strength: "Thin",
    chips: ["Retail, fine jewellery", "No catalogue", "Shopify-to-POS sync"],
    heard: "Wants stock visibility alongside Shopify-to-POS sync.",
    insight: "A wish, not use. Thin evidence.",
  },
  {
    emoji: "🕶️",
    name: "Flatlist Eyewear",
    strength: "Thin",
    chips: ["Retail, sunglasses", "Third-party POS (IPOS)", "Low-stock alerts", "Stock filters", "Log broken or gifted items"],
    heard: "Wants low-stock alerts, stock filters and a way to log broken or gifted items.",
    insight: "Shows what merchants compare us with, not how they use Flatpay. Thin evidence.",
  },
  {
    emoji: "📷",
    name: "One of Many Cameras",
    strength: "None",
    chips: ["Retail, second-hand cameras", "No catalogue"],
    heard: "Inventory integration wouldn’t change their workflow.",
    insight: "No evidence for Flatpay inventory.",
  },
  {
    emoji: "🎨",
    name: "Studio Arhoj",
    strength: "None",
    chips: ["Art and craft, 2 stores", "Keeps no stock in store", "Adds or refunds by hand"],
    heard: "When they sell something that is out of stock, staff add or refund items by hand.",
    insight: "No evidence for Flatpay inventory.",
  },
  {
    emoji: "💐",
    name: "Tableau",
    strength: "None",
    chips: ["Wholesale, flowers and art", "No catalogue", "Stock in Shopify or not tracked"],
    heard: "Stock is in Shopify or not tracked. The report doesn’t say which.",
    insight: "No evidence for Flatpay inventory.",
  },
];

/* Tebi back office, captured 19 and 20 Nov 2026 (Figma, "Inspo"). */
export const COMPETITOR: { step: string; flow: string; note: string; compare?: string }[] = [
  { step: "Products and import", flow: "Choose import source", note: "Import from a menu PDF or image, or bring products from Tebi, Lightspeed or Zettle.", compare: "Ours accepts a spreadsheet." },
  { step: "Products and import", flow: "Review import results", note: "Assign reporting categories, tags and prep stations before importing." },
  { step: "Products and import", flow: "Products awaiting review", note: "Approve or remove imported products in bulk. Open a product to edit it.", compare: "Our import errors give no way to fix them." },
  { step: "Inventory", flow: "Start inventory tracking", note: "Start from an empty inventory and pick the products whose stock should be tracked.", compare: "Our Stock page starts empty too, and tracking can’t be switched on in bulk." },
  { step: "Inventory", flow: "Tracked inventory", note: "See quantities, units, purchase prices and values. Choose which columns show." },
  { step: "Inventory", flow: "Item inventory details", note: "Edit stock and count units, keep selling when out of stock, or hide the item in sales.", compare: "Relates to our POS warning at zero stock. We warn and let the sale through." },
  { step: "Inventory", flow: "Inventory counts", note: "Add purchases or create counts. Upload or download spreadsheets from the action menus.", compare: "Our import has no template (Roam Retail was promised one)." },
];

export type Peer = {
  emoji: string;
  name: string;
  tag: "Review first" | "Second pass";
  chips: string[];
  look: string;
  insight: string;
  links: { label: string; href: string }[];
};

/* Shortlist from public help-centre pages. Not tested hands-on in a live account. */
export const PEERS: Peer[] = [
  {
    emoji: "🛍️",
    name: "Shopify POS",
    tag: "Review first",
    chips: ["CSV import and export", "Bulk stock edit", "Adjustment reasons", "Adjustment history", "Purchase orders", "Keep selling when out of stock"],
    look: "Failed import rows are emailed back to fix and re-import. Reasons: Received, Correction, Count, Return restock, Damaged, Theft or loss, Promotion or donation. The reason is optional in POS. Purchase orders sit inside Inventory.",
    insight: "Closest to our scope, and it shapes what retailers expect. Our own screens show a per-product “Sell when out of stock” setting. Unverified: whether stock goes negative, and low-stock alerts.",
    links: [
      { label: "Inventory CSV", href: "https://help.shopify.com/en/manual/inventory-and-locations/setup/inventory-csv" },
      { label: "Adjustment history", href: "https://help.shopify.com/en/manual/inventory-and-locations/adjusting-inventory/adjustment-history" },
    ],
  },
  {
    emoji: "⚡",
    name: "Lightspeed Retail",
    tag: "Review first",
    chips: ["Negative inventory report", "Reorder points", "Low-stock alerts", "Stocktake and counts", "Purchase orders"],
    look: "You can’t type a negative number on the product page. A negative inventory report lists affected items. Counts work differently for items with negative stock. Purchase orders sit inside Inventory. At the till, a banner warns that the sale will make stock negative, and the merchant can still complete it.",
    insight: "The clearest negative-stock handling, so the best reference for our POS warning. X-Series is the former Vend.",
    links: [
      { label: "Negative stock", href: "https://x-series-support.lightspeedhq.com/hc/en-us/articles/25534294854939-Why-can-t-I-manually-edit-stock-to-a-negative-value" },
      { label: "Negative inventory report", href: "https://www.lightspeedhq.com/blog/negative-inventory-report-find-stock-discrepancies-fast/" },
    ],
  },
  {
    emoji: "⬛",
    name: "Square for Retail",
    tag: "Review first",
    chips: ["Daily low-stock email", "Template import", "Per-item history", "Track by availability or count", "Refunds don’t restore stock"],
    look: "Alerts per item or in bulk, sent as a daily email, set in the web dashboard. Import: download a template with your whole library, edit quantities, upload (.xlsx or .csv).",
    insight: "Nearest to our design, including the daily digest. The one idea we don’t have: per item, track by stock count or just by availability. Unverified: negative stock, and availability in our markets.",
    links: [
      { label: "Inventory alerts", href: "https://squareup.com/help/article/8333-create-inventory-alerts" },
      { label: "Basic inventory", href: "https://square.com/help/ie/en/article/5228-basic-inventory-management" },
    ],
  },
  {
    emoji: "💳",
    name: "Zettle by PayPal",
    tag: "Second pass",
    chips: ["Tracking per product", "Low stock limit", "Alert in the cart", "Stock can go negative", "CSV or Excel import"],
    look: "Selling is never blocked, so stock can reach -1. The low-stock alert shows in the cart, not by email. The web inventory page can update stock and filter for low stock.",
    insight: "Closest peer for our merchant size and sets a low bar. Unverified: stock history.",
    links: [
      { label: "Inventory", href: "https://www.zettle.com/gb/help/articles/2771896-inventory" },
      { label: "Import and export", href: "https://www.zettle.com/gb/help/articles/2399581-import-and-export-your-products" },
    ],
  },
  {
    emoji: "➕",
    name: "SumUp",
    tag: "Second pass",
    chips: ["Two stock modules", "One-day tracking", "Standard stock tracking", "CSV import template", "Sold out at zero", "Edit stock in POS only"],
    look: "The import template has track yes or no, initial quantity and SKU. Items show Sold out at zero. Untracked items count as unlimited stock.",
    insight: "A direct competitor in our segments, with lighter inventory. Worth a look for how it splits stock into modules. Unverified: selling at zero, history and reasons.",
    links: [
      { label: "Use stock", href: "https://help.sumup.com/en-GB/pos/articles/75000113849-stock-how-do-i-use-stock-" },
    ],
  },
];

export const LIGHTSPEED_SHOT = {
  src: "/competitors/lightspeed-negative-warning.webp",
  alt: "Lightspeed register with a banner: Very Popular Item doesn't have enough in stock. If you complete the sale, inventory will become negative.",
  w: 2000,
  h: 637,
};

export const LIGHTSPEED_MORE = [
  { src: "/competitors/lightspeed-negative-list.png", alt: "Lightspeed item list with Very Popular Item at quantity -8", caption: "The item list shows the count as -8. Nothing else changes.", w: 1518, h: 456 },
  { src: "/competitors/lightspeed-negative-report.png", alt: "Lightspeed report Items with negative stock listing Very Popular Item, quantity on hand -8, reason Sale, source Sale 7", caption: "Reports › Items with negative stock: item, quantity on hand, reason (Sale), the sale it came from, quantity removed, employee and time.", w: 1382, h: 360 },
];

export const SQUARE_SHOT = {
  src: "/competitors/square-change-tracking.png",
  alt: "Square Edit item page, Manage inventory, with a Change tracking menu offering Track by availability or Track by stock count",
  w: 1150,
  h: 540,
};

export const SUMUP_POINTS = [
  { title: "Two modules, switched on in the back office", text: "Settings › Modules › Store settings. One module for one-day tracking, one for standard stock management. A merchant turns on only what they need." },
  { title: "Standard stock tracking", text: "Shows the exact amount left while taking orders, helps avoid over- and understocking, and sends an alert when an item runs low or sells out." },
  { title: "One-day tracking", text: "For perishable or limited items, for example “only 4 beef fillets left, just for today”. It resets to “Sold out” when the till is closed." },
  { title: "Where you can edit", text: "Stock levels can be viewed from the back office on any device (Products › Stocks). Quantities can only be added or edited in the POS Pro app (Settings › Stock)." },
];

export const ZETTLE_SHOTS = [
  { src: "/competitors/zettle-pos-cart.png", alt: "Zettle POS cart showing 3 left in stock and Last in stock", caption: "POS cart: “3 left in stock” and “Last in stock”.", w: 800, h: 613 },
  { src: "/competitors/zettle-inventory-web.png", alt: "Zettle product inventory section on the web", caption: "Web: tracking, In stock, Low stock limit, Low stock alert.", w: 1016, h: 466 },
  { src: "/competitors/zettle-inventory-app.png", alt: "Zettle product inventory section in the app", caption: "App: the same settings as switches.", w: 681, h: 741 },
];

/* Captured by the team in a Shopify admin demo store. */
export const SHOPIFY_SHOTS = [
  { src: "/competitors/shopify-products-list.webp", alt: "Shopify Products list with an Inventory column", caption: "Products list: stock is shown per product as “14 in stock”, and a low number shows in red.", w: 2000, h: 1132 },
  { src: "/competitors/shopify-product-inventory.png", alt: "Shopify product page Inventory section", caption: "Product page: Inventory tracked switch, quantity per location with minus and plus, and a “Sell when out of stock” setting (Off).", w: 1568, h: 474 },
  { src: "/competitors/shopify-inventory-list.webp", alt: "Shopify Inventory page with stock columns", caption: "Inventory page: Unavailable, Committed, Available, On hand and Incoming, with Stock counts, Export and Import.", w: 2000, h: 1122 },
  { src: "/competitors/shopify-adjustment-history.png", alt: "Shopify product inventory with a View adjustment history link", caption: "Per product: the same four numbers, and a “View adjustment history” link.", w: 1560, h: 538 },
  { src: "/competitors/shopify-stock-counts.webp", alt: "Shopify Stock counts empty state", caption: "Stock counts: “Count and identify discrepancies in inventory”.", w: 2000, h: 1119 },
  { src: "/competitors/shopify-inventory-views.png", alt: "Shopify inventory views menu: All, Incoming, Not Fulfillable", caption: "Saved views: All, Incoming, Not Fulfillable.", w: 414, h: 314 },
  { src: "/competitors/shopify-import-modal.png", alt: "Shopify Import products modal", caption: "Import: a CSV in Shopify’s template with a sample to download (.csv, .txt, .xls), or import from another platform.", w: 1288, h: 1368 },
  { src: "/competitors/shopify-import-options.png", alt: "Shopify import options with overwrite checkbox", caption: "Before upload: overwrite products with matching handles (off), and publish new products to all sales channels (on).", w: 1302, h: 726 },
  { src: "/competitors/shopify-import-preview.png", alt: "Shopify import preview of the first product", caption: "Preview your first product, and a plain summary: “approximately 48 products”, existing products with the same handle are not overwritten.", w: 1308, h: 1406 },
  { src: "/competitors/shopify-import-progress.png", alt: "Shopify import in progress dialog", caption: "Import in progress: you can close the dialog and keep working.", w: 1342, h: 450 },
  { src: "/competitors/shopify-days-remaining.png", alt: "Shopify tooltip explaining days of inventory remaining", caption: "A tooltip shows the formula: ending inventory units divided by units sold per day.", w: 588, h: 392 },
];

export const SHOPIFY_TAKEAWAYS = [
  "Stock is a column on the Products list, and the Inventory page is separate.",
  "“Sell when out of stock” is a per-product setting, Shopify lets each product decide. We have one warning for all.",
  "Duplicates are handled by matching on handle, with an overwrite choice, before upload.",
  "The import preview shows a count and one sample product, not every row.",
  "Stock counts and adjustment history have their own places, with an empty state for counts.",
  "Purchase orders live inside Inventory, as they do in Lightspeed. Ordering stock sits next to counting it.",
];

/* Patterns across the competitor material. From help pages and screens, not hands-on testing. */
export type PatternFit = "We match" | "Gap" | "Later";
export const PATTERNS: { title: string; text: string; seen: string[]; fit: PatternFit; forUs: string }[] = [
  {
    title: "Negative stock is allowed, and the till warns",
    text: "Selling past zero isn’t blocked. The merchant is told, and the negative count is easy to find afterwards.",
    seen: ["Lightspeed", "Shopify"],
    fit: "We match",
    forUs: "Our POS warning follows this. Lightspeed adds a report of items with negative stock. We have no equivalent yet.",
  },
  {
    title: "Tracking is per item, and optional",
    text: "Merchants choose which items to count. Everything else is treated as unlimited.",
    seen: ["Square", "SumUp", "Zettle", "Shopify"],
    fit: "We match",
    forUs: "Our tracked toggle is the same idea.",
  },
  {
    title: "Two ways to track: a count, or just “available”",
    text: "For prepared food nobody counts units. They mark it sold out, or set a number for today.",
    seen: ["Square", "SumUp"],
    fit: "Gap",
    forUs: "We only count. Worth testing with hospitality merchants. Listed in v2.",
  },
  {
    title: "Every change has a reason and a history",
    text: "Adjustments ask why, and each product keeps a log of what changed.",
    seen: ["Shopify", "Square", "Lightspeed"],
    fit: "We match",
    forUs: "Reasons and history are already in the prototype.",
  },
  {
    title: "Low-stock alerts, per item",
    text: "A limit on each item, and a message when it’s reached. Square sends it as a daily email.",
    seen: ["Square", "Zettle", "SumUp"],
    fit: "We match",
    forUs: "Our daily digest is closest to Square’s.",
  },
  {
    title: "Getting products in with a spreadsheet",
    text: "Download a template, fill it in, upload. Stock is often a separate step from the product import.",
    seen: ["Square", "SumUp", "Shopify"],
    fit: "We match",
    forUs: "We accept a spreadsheet too, and detect rows with AI. Whether stock counts come in with the file is still open (Q5).",
  },
  {
    title: "Buying stock lives next to counting it",
    text: "Purchase orders sit inside Inventory, so receiving stock updates the count.",
    seen: ["Shopify", "Lightspeed"],
    fit: "Later",
    forUs: "Not for v1 or v2. A candidate for v3.",
  },
  {
    title: "Stock is switched on, not always there",
    text: "SumUp makes stock modules the merchant turns on. Shopify keeps stock on its own Inventory page, apart from Products.",
    seen: ["SumUp", "Shopify"],
    fit: "Gap",
    forUs: "Open question Q10. We have a separate Stock page and a POS setting.",
  },
];
