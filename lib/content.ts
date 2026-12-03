export type DecisionKind = "Import" | "Stock rules" | "Alerts" | "Interface" | "Scope";

export const DECISIONS: { kind: DecisionKind; emoji: string; decision: string; why: string; gave: string }[] = [
  { kind: "Import", emoji: "📥", decision: "No stock column on Products or on the import review", why: "The uploaded file usually has no stock counts. Showing the column creates confusion.", gave: "Merchants can’t see counts while importing." },
  { kind: "Import", emoji: "🚫", decision: "No “track these products?” question at import", why: "Same reason. Import never tracks. Tracking is a separate, explicit step.", gave: "One more step before stock works." },
  { kind: "Import", emoji: "👯", decision: "Warn about duplicate names at import", why: "Matching names are flagged in review, and Import asks: skip duplicates or import anyway.", gave: "Matching is by name only for now." },
  { kind: "Stock rules", emoji: "➖", decision: "Negative stock is allowed", why: "Merchants sell before they count, so stock can go below zero.", gave: "Counts can drift until someone fixes them." },
  { kind: "Stock rules", emoji: "⚠️", decision: "The POS warns at zero and lets the sale through", why: "Same as Lightspeed. No setting to keep selling, warn or block. One behaviour is simpler, and never stops a sale.", gave: "No way to block selling at zero." },
  { kind: "Alerts", emoji: "📧", decision: "One daily email for low stock", why: "One digest for all low stock products, not one email per product. Fewer emails, one place to look.", gave: "Not instant. A product can sell out before the email." },
  { kind: "Interface", emoji: "🙈", decision: "No low or out of stock banner", why: "Badges, sorting and the status filter already say it.", gave: "Nothing shouts at the top of the page." },
  { kind: "Interface", emoji: "🍞", decision: "Toasts for confirmations", why: "Light, no layout shift.", gave: "A toast can be missed." },
  { kind: "Scope", emoji: "🧩", decision: "No modifiers", why: "Keeps scope to products and quantities. Modifiers and per size stock come later.", gave: "Sized items need one product per size." },
];

export const NOT_DOING_TEXT =
  "Modifiers (options such as size) and stock per modifier option. Multi-location stock. Online store stock sync. Import error resolution and a summary by cause. A loss by reason report. Bundles, open products and weighed products in inventory.";

export type Question = { id: string; q: string; detail: string; who: string[]; blocks?: boolean; changed?: boolean; source?: string };

export const QUESTIONS: Question[] = [
  { id: "Q1", q: "Do we need a zero-stock rule at all?", detail: "We removed the keep selling, warn or block setting. The POS always warns and lets the sale through, as Lightspeed does. Does any merchant need to block selling at zero? A café selling cakes might. Revisit if research says so.", who: ["Product", "Design"], changed: true },
  { id: "Q2", q: "Can the POS show the warning?", detail: "Can the POS app warn when a sale takes stock to zero or below, and still let it through? How do negative quantities show in stock value and reports?", who: ["Product", "Engineering"], blocks: true, changed: true },
  { id: "Q3", q: "Online sales", detail: "Do online orders decrement stock? Do POS and Online share one pool?", who: ["Product", "Engineering"] },
  { id: "Q4", q: "Refunds and returns", detail: "Does a refund add the item back to stock? Always, or by choice?", who: ["Product"] },
  { id: "Q5", q: "Stock column in the imported file", detail: "The prototype assumes the file has no stock counts. If it does: import the counts and offer to track those products, or ignore the column? And if only some rows have a count?", who: ["Product"] },
  { id: "Q6", q: "Staff permissions", detail: "Who can adjust stock or change alerts? Who receives the daily digest?", who: ["Product"] },
  { id: "Q7", q: "Success metrics", detail: "Adoption of tracking, products with an alert set, stockouts caught. Needs a baseline and events.", who: ["Product", "Data"] },
  { id: "Q8", q: "Scroll bug within input field", detail: "A Roam Retail pain point. Fix it as part of this work, or handle it separately?", who: ["Product"] },
  { id: "Q9", q: "Where can stock be edited?", detail: "Our prototype lets merchants adjust stock in the back office. SumUp only allows editing in the POS app and keeps the back office view-only. Which do we want, and does it change by role?", who: ["Product", "Design"], source: "Competitor review" },
  { id: "Q10", q: "One stock setting, or separate modules?", detail: "SumUp splits stock into two modules, one-day tracking and standard tracking, switched on in settings. Do we keep stock as one feature, or let merchants turn parts on?", who: ["Product", "Design"], source: "Competitor review" },
];

export type EdgeRow = { c: string; p: string; d: string; decided: boolean };
const e = (c: string, p: string, d: string): EdgeRow => ({ c, p, d, decided: d.startsWith("Decided") });

export const EDGE: { group: string; emoji: string; rows: EdgeRow[] }[] = [
  {
    group: "Import",
    emoji: "📥",
    rows: [
      e("File has no stock column", "Imported with stock 0, not tracked", "Decided"),
      e("File has a stock column", "Column is ignored", "Import the counts, or ignore them? (Q5)"),
      e("Same file twice, or a name already exists", "Flagged “Already in Products”, skip or import anyway", "Decided"),
      e("Name matches, different price or barcode", "Still a duplicate, matched by name only", "Match on barcode too?"),
      e("Placeholder barcode (all zeros)", "Shown as is, editable", "Validate?"),
      e("Unreadable file, partial detection", "Not built", "Needs error resolution, listed in v2"),
    ],
  },
  {
    group: "Quantities and alerts",
    emoji: "🔢",
    rows: [
      e("Remove or Set to below zero", "Allowed. The modal says the POS will warn at the till", "Decided"),
      e("Alert equals current stock", "Counts as Low stock (at or below)", "Confirm wording"),
      e("Unsaved alert edits, then navigate away", "Edits are lost silently", "Warn before leaving"),
      e("Product stays low for several days", "Not designed", "Listed every day, or only the first day?"),
      e("No low stock products on a given day", "Not designed", "Decided: no email is sent"),
    ],
  },
  {
    group: "Live data and the POS",
    emoji: "🧾",
    rows: [
      e("A sale happens while Adjust is open", "Not modelled, Set to could overwrite it", "Show live stock, or warn"),
      e("Offline POS sales sync later", "Not modelled", "History order, negative balance"),
      e("Refund or return", "Not modelled", "Add the item back to stock? (Q4)"),
      e("Tracked product becomes untracked", "Count and history kept, re-adding restores the number", "Keep it, or reset to 0?"),
    ],
  },
  {
    group: "History, money and access",
    emoji: "💶",
    rows: [
      e("Reason is optional", "Defaults to “Adjustment”", "Required for removals?"),
      e("Cost price missing", "Stock value shows 0", "Warn on the tiles?"),
      e("Negative stock in totals", "Stock value shows a negative amount", "Show as 0 in totals?"),
      e("Currency", "Euro placeholder", "Use the merchant’s currency"),
    ],
  },
];

export const RESOURCES: { emoji: string; title: string; text: string; href: string }[] = [
  { emoji: "🎨", title: "Figma: Inventory V1", text: "The screens, the heuristic walkthrough and the Tebi inspiration notes.", href: "https://www.figma.com/design/E3w5DjPDePL6LJff9lU0XY/?node-id=15528-93" },
  { emoji: "📝", title: "Notion: Stock prototype (v2)", text: "The full write-up: decisions, edge cases and open questions.", href: "https://www.notion.so/42a6960cc98681e7b89dfe6b952cc4a1" },
  { emoji: "⚡", title: "Lightspeed: negative inventory report", text: "The reference for how stock below zero is flagged and reported.", href: "https://www.lightspeedhq.com/blog/negative-inventory-report-find-stock-discrepancies-fast/" },
  { emoji: "🛍️", title: "Shopify: inventory CSV", text: "How a large retailer handles import and export of stock.", href: "https://help.shopify.com/en/manual/inventory-and-locations/setup/inventory-csv" },
  { emoji: "⬛", title: "Square: inventory alerts", text: "The daily low-stock email that ours is closest to.", href: "https://squareup.com/help/article/8333-create-inventory-alerts" },
  { emoji: "➕", title: "SumUp: how to use stock", text: "Standard tracking, one-day tracking and the two stock modules.", href: "https://help.sumup.com/en-GB/pos/articles/75000113849-stock-how-do-i-use-stock-" },
  { emoji: "💳", title: "Zettle: inventory", text: "Low stock limit and alert, in the web and the app.", href: "https://www.zettle.com/gb/help/articles/2771896-inventory" },
];
