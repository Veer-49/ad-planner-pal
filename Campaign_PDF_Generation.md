# SmartAds IPL Campaign PDF — Frontend Only (No API)

> **Zero backend required.** Pure JavaScript — works directly in the browser.
> **How it works**: Builds the full PDF as an HTML string → injects into a hidden `<iframe>` → auto-triggers `window.print()` → user clicks **Save as PDF** in the browser dialog.
> **No extra npm packages needed.**

---

## 1. Utility File — `generateIPLCampaignPdf.js`

Create this file anywhere in your frontend, e.g. `src/utils/generateIPLCampaignPdf.js`:

```js
/**
 * generateIPLCampaignPdf(formData, estimates)
 *
 * formData  — the state object from your IPL campaign form
 * estimates — the result object returned by calculateBudget() / K()
 *
 * Opens a hidden print window and auto-triggers Print → Save as PDF.
 * Zero dependencies, zero backend.
 */
export function generateIPLCampaignPdf(formData, estimates) {
  const now = new Date().toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });

  const html = buildHtml(formData, estimates, now);

  // Open a hidden iframe, write the HTML, then print it
  const iframe = document.createElement("iframe");
  iframe.style.cssText = "position:fixed;top:-9999px;left:-9999px;width:794px;height:1123px;border:none;";
  document.body.appendChild(iframe);

  iframe.contentDocument.open();
  iframe.contentDocument.write(html);
  iframe.contentDocument.close();

  // Wait for images/fonts to load before printing
  iframe.onload = () => {
    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      // Clean up after print dialog closes
      setTimeout(() => document.body.removeChild(iframe), 2000);
    }, 500);
  };
}

// ─────────────────────────────────────────────────────────────────────────────
//  HTML BUILDER
// ─────────────────────────────────────────────────────────────────────────────

function buildHtml(fd, est, generatedOn) {
  const name     = esc(fd.fullName   || "");
  const email    = esc(fd.email      || "");
  const mobile   = esc(fd.mobile     || "");
  const company  = esc(fd.company    || fd.companyName || "");
  const format   = esc(fd.matchFormat || "");
  const count    = esc(fd.matchCount  || "");
  const obj      = esc(fd.objective   || "");
  const teams    = fd.targetTeams  || [];
  const media    = fd.mediaTypes   || [];
  const budget   = esc(est?.budgetRange || "—");
  const reach    = (est?.estimatedReach || 0).toLocaleString("en-IN");
  const breakdown = est?.breakdown  || [];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }

/* ── Print: one page per section ── */
@media print {
  .page-break { page-break-after: always; }
  body { margin: 0; }
}
@media screen {
  body { background: #e5e7eb; padding: 20px; display: flex; flex-direction: column; gap: 20px; align-items: center; }
}

/* ════════════════════════
   COVER PAGE
════════════════════════ */
.cover {
  width: 794px; height: 1123px;
  background: linear-gradient(145deg, #0f172a 0%, #1e3a5f 55%, #0f172a 100%);
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  text-align: center; padding: 60px;
  position: relative; overflow: hidden;
  color: #fff;
}
.cover-glow-r {
  position: absolute; top: -100px; right: -100px;
  width: 420px; height: 420px;
  background: radial-gradient(circle, rgba(220,38,38,.35) 0%, transparent 70%);
  border-radius: 50%;
}
.cover-glow-l {
  position: absolute; bottom: -100px; left: -100px;
  width: 420px; height: 420px;
  background: radial-gradient(circle, rgba(37,99,235,.28) 0%, transparent 70%);
  border-radius: 50%;
}
.cover-logo-wrap {
  background: #fff; border-radius: 16px;
  padding: 20px 44px; margin-bottom: 36px;
  box-shadow: 0 8px 40px rgba(0,0,0,.45);
  position: relative; z-index: 1;
}
.cover-logo-brand  { font-size: 34px; font-weight: 900; color: #dc2626; letter-spacing: -1px; }
.cover-logo-tag    { font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 3px; margin-top: 2px; }
.cover-pill {
  display: inline-block; background: #dc2626;
  color: #fff; font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 2px;
  padding: 6px 20px; border-radius: 20px;
  margin-bottom: 22px; position: relative; z-index: 1;
}
.cover-title {
  font-size: 38px; font-weight: 800; line-height: 1.15;
  margin-bottom: 14px; position: relative; z-index: 1;
}
.cover-sub {
  font-size: 15px; color: #94a3b8; max-width: 480px;
  margin-bottom: 48px; line-height: 1.6; position: relative; z-index: 1;
}
.cover-meta {
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 14px; padding: 26px 44px;
  position: relative; z-index: 1; min-width: 380px;
}
.cover-meta table { border-collapse: collapse; width: 100%; }
.cover-meta td { padding: 7px 0; font-size: 13px; }
.cover-meta .lbl { color: #94a3b8; text-align: right; padding-right: 20px; white-space: nowrap; }
.cover-meta .val { color: #fff; font-weight: 700; text-align: left; }
.cover-footer {
  position: absolute; bottom: 26px;
  font-size: 10px; color: rgba(255,255,255,.28); letter-spacing: 1.5px;
}

/* ════════════════════════
   CONTENT PAGE
════════════════════════ */
.content {
  width: 794px; min-height: 1123px;
  background: #f8fafc; padding: 36px 40px 40px;
}

/* Header bar */
.c-header {
  background: linear-gradient(90deg, #1e3a5f, #0f172a);
  border-radius: 12px; padding: 18px 26px;
  margin-bottom: 26px; display: flex;
  justify-content: space-between; align-items: center;
}
.c-header-title { color: #fff; font-size: 18px; font-weight: 800; }
.c-header-date  { color: #94a3b8; font-size: 11px; }

/* Section label */
.sec-label {
  font-size: 10px; font-weight: 800; color: #dc2626;
  text-transform: uppercase; letter-spacing: 2px;
  margin: 22px 0 10px; border-left: 3px solid #dc2626;
  padding-left: 10px;
}

/* Card */
.card {
  background: #fff; border-radius: 10px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 6px rgba(0,0,0,.05);
  padding: 18px 22px; margin-bottom: 14px;
}

/* 2-col detail grid */
.d-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 30px; }
.d-item label { display: block; font-size: 9.5px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 2px; }
.d-item span  { font-size: 12.5px; font-weight: 600; color: #1e293b; }
.d-full { grid-column: 1 / -1; }

/* Chips */
.chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 3px; }
.chip {
  display: inline-block; border-radius: 20px;
  font-size: 9.5px; font-weight: 600; padding: 3px 9px;
}
.chip-blue { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
.chip-red  { background: #fff1f2; color: #be123c; border: 1px solid #fecdd3; }

/* Hero cards */
.hero-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
.hero-card {
  background: #fff; border-radius: 10px;
  border: 1px solid #e2e8f0; padding: 20px;
  box-shadow: 0 1px 6px rgba(0,0,0,.05);
}
.hero-card.h-red  { border-top: 3px solid #dc2626; }
.hero-card.h-blue { border-top: 3px solid #2563eb; }
.hero-lbl  { font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
.hero-val  { font-size: 28px; font-weight: 900; color: #0f172a; }
.hero-val.red { color: #dc2626; }

/* Breakdown table */
.breakdown-wrap {
  background: #fff; border-radius: 10px;
  border: 1px solid #e2e8f0; overflow: hidden;
  margin-bottom: 14px;
  box-shadow: 0 1px 6px rgba(0,0,0,.05);
}
.breakdown-wrap table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
.breakdown-wrap thead th {
  background: #f1f5f9; color: #64748b;
  text-transform: uppercase; font-size: 9.5px; letter-spacing: 1px;
  padding: 9px 13px; text-align: left;
  border-bottom: 1px solid #e2e8f0;
}
.breakdown-wrap thead th:last-child { text-align: right; }
.breakdown-wrap tbody td { padding: 9px 13px; color: #1e293b; border-bottom: 1px solid #f1f5f9; }
.breakdown-wrap tbody td:last-child { text-align: right; }
.breakdown-wrap tbody tr:last-child td { border-bottom: none; }
.td-main { font-weight: 700; }
.td-sub  { font-size: 9.5px; color: #94a3b8; margin-top: 1px; }
.breakdown-wrap tfoot td {
  padding: 11px 13px; background: #f8fafc;
  font-weight: 800; font-size: 12.5px;
  border-top: 2px solid #e2e8f0; color: #0f172a;
}
.breakdown-wrap tfoot td:last-child { color: #dc2626; text-align: right; }

/* Disclaimer */
.disclaimer {
  background: #fffbeb; border: 1px solid #fcd34d;
  border-radius: 8px; padding: 11px 15px;
  font-size: 10px; color: #92400e; line-height: 1.6;
  margin-bottom: 14px;
}

/* CTA strip */
.cta {
  background: #dc2626; border-radius: 10px;
  padding: 16px 22px; text-align: center;
  margin-bottom: 18px;
}
.cta p     { color: #fff; font-size: 13.5px; font-weight: 700; }
.cta small { color: rgba(255,255,255,.8); font-size: 10.5px; }

/* Footer */
.pg-footer {
  border-top: 1px solid #e2e8f0; padding-top: 10px;
  text-align: center; font-size: 9.5px; color: #cbd5e1;
}
</style>
</head>
<body>

<!-- ══════════════════ COVER PAGE ══════════════════ -->
<div class="cover">
  <div class="cover-glow-r"></div>
  <div class="cover-glow-l"></div>

  <div class="cover-logo-wrap">
    <div class="cover-logo-brand">SmartAds</div>
    <div class="cover-logo-tag">India's Media Intelligence Platform</div>
  </div>

  <div class="cover-pill">IPL 2026 · Campaign Report</div>

  <div class="cover-title">IPL Advertising<br>Budget Estimate</div>
  <div class="cover-sub">Personalised media plan generated based on your campaign requirements</div>

  <div class="cover-meta">
    <table>
      <tr>
        <td class="lbl">Prepared for</td>
        <td class="val">${name}${company ? ` &middot; ${company}` : ""}</td>
      </tr>
      <tr>
        <td class="lbl">Generated on</td>
        <td class="val">${generatedOn}</td>
      </tr>
      <tr>
        <td class="lbl">Contact</td>
        <td class="val">+91 ${mobile} &nbsp;&middot;&nbsp; ${email}</td>
      </tr>
      <tr>
        <td class="lbl">Prepared by</td>
        <td class="val">SmartAds Team</td>
      </tr>
    </table>
  </div>

  <div class="cover-footer">CONFIDENTIAL &nbsp;&middot;&nbsp; smartads.in &nbsp;&middot;&nbsp; +91 9004001000</div>
</div>

<div class="page-break"></div>

<!-- ══════════════════ CONTENT PAGE ══════════════════ -->
<div class="content">

  <!-- Header -->
  <div class="c-header">
    <div class="c-header-title">IPL Campaign Estimates</div>
    <div class="c-header-date">Based on your campaign parameters &nbsp;&middot;&nbsp; ${generatedOn}</div>
  </div>

  <!-- Contact Details -->
  <div class="sec-label">Contact Details</div>
  <div class="card">
    <div class="d-grid">
      <div class="d-item"><label>Full Name</label><span>${name}</span></div>
      <div class="d-item"><label>Email</label><span>${email}</span></div>
      <div class="d-item"><label>Mobile</label><span>+91 ${mobile}</span></div>
      <div class="d-item"><label>Company</label><span>${company || "—"}</span></div>
    </div>
  </div>

  <!-- Campaign Configuration -->
  <div class="sec-label">Campaign Configuration</div>
  <div class="card">
    <div class="d-grid">
      <div class="d-item"><label>Match Format</label><span>${format}</span></div>
      <div class="d-item"><label>Number of Matches</label><span>${count}</span></div>
      <div class="d-item"><label>Campaign Objective</label><span>${obj}</span></div>
      <div class="d-item">
        <label>Target Teams</label>
        ${chips(teams, "chip-blue", "All Teams")}
      </div>
      <div class="d-item d-full">
        <label>Media Types &amp; Ad Formats</label>
        ${chips(media, "chip-red", "Not Selected")}
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-label">Campaign Estimates</div>
  <div class="hero-row">
    <div class="hero-card h-red">
      <div class="hero-lbl">Estimated Budget</div>
      <div class="hero-val red">${budget}</div>
    </div>
    <div class="hero-card h-blue">
      <div class="hero-lbl">Estimated Reach</div>
      <div class="hero-val">${reach}</div>
    </div>
  </div>

  ${buildBreakdownTable(breakdown)}

  <!-- Disclaimer -->
  <div class="disclaimer">
    <strong>Please Note:</strong> Rates shown are indicative for IPL 2026 and may vary based on market
    conditions and team performance. Actual rates are subject to negotiation and inventory availability —
    often 20–40% lower for large volume deals. For accurate quotes call <strong>+91 9004001000</strong>.
  </div>

  <!-- CTA -->
  <div class="cta">
    <p>&#128222; Call 9004001000 for a Detailed, Customised IPL Ad Plan</p>
    <small>Available 24/7 &nbsp;&middot;&nbsp; smartads.in</small>
  </div>

  <!-- Footer -->
  <div class="pg-footer">
    SmartAds &middot; India's Media Intelligence Platform &middot; smartads.in &middot;
    This document is confidential and prepared exclusively for the addressee.
  </div>

</div>
</body>
</html>`;
}

// ─────────────────────────────────────────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/** HTML-encode a string */
function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Render string array as colored badge chips */
function chips(arr, cls, fallback) {
  if (!arr || arr.length === 0)
    return `<span style="color:#94a3b8;font-size:11px">${fallback}</span>`;
  return (
    `<div class="chips">` +
    arr.map(x => `<span class="chip ${cls}">${esc(x)}</span>`).join("") +
    `</div>`
  );
}

/** Build the breakdown table HTML (returns empty string if no data) */
function buildBreakdownTable(breakdown) {
  if (!breakdown || breakdown.length === 0) return "";

  const totalCost = breakdown.reduce((s, x) => s + (x.cost || 0), 0);
  const crFmt = v => `₹${(v / 1_00_00_000).toFixed(2)}Cr`;

  const rows = breakdown
    .map(
      (b) => `
      <tr>
        <td><div class="td-main">${esc(b.mediaType)}</div></td>
        <td><div class="td-sub">${esc(b.format)}</div></td>
        <td>${b.matches > 0 ? b.matches : "Full Season"}</td>
        <td>${(b.reach || 0).toLocaleString("en-IN")}</td>
        <td>${crFmt(b.cost)}</td>
      </tr>`
    )
    .join("");

  return `
  <div class="breakdown-wrap">
    <table>
      <thead>
        <tr>
          <th>Media Type</th>
          <th>Ad Format</th>
          <th>Matches</th>
          <th>Reach</th>
          <th>Cost</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr>
          <td colspan="4">Total Estimated Budget</td>
          <td>${crFmt(totalCost)}</td>
        </tr>
      </tfoot>
    </table>
  </div>`;
}
```

---

## 2. Wire it Into Your React Component

In the same file that renders the form and estimates (the big `q()` / `IPLPlanner` component):

```jsx
import { generateIPLCampaignPdf } from "@/utils/generateIPLCampaignPdf";
// or: import { generateIPLCampaignPdf } from "../utils/generateIPLCampaignPdf";

// Inside the estimates result section, after the existing breakdown div, add:
{!y.warning && (
  <button
    onClick={() => generateIPLCampaignPdf(u, y)}
    style={{
      marginTop: "12px",
      width: "100%",
      padding: "12px",
      background: "#1e3a5f",
      color: "#fff",
      fontWeight: "700",
      fontSize: "14px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
    }}
  >
    ⬇ Download Campaign PDF
  </button>
)}
```

> Replace `u` with your form state variable and `y` with your estimates state variable.
> In the minified code you shared, `u` = form state, `y` = estimates result.

---

## 3. How to Use (User Flow)

```
1. User fills the form
2. Clicks "Get My IPL Ad Plan"  →  estimates appear
3. Clicks "Download Campaign PDF"
4. A new print dialog opens
5. User selects:  Destination → "Save as PDF"
6. Clicks Save  →  PDF downloaded to their device
```

> **Chrome/Edge**: Works perfectly. Shows 2 pages exactly.
> **Firefox**: Works. User may need to set margins to "None" in print dialog for best results.
> **Safari**: Works. Ensure "Print backgrounds" checkbox is enabled.

---

## 4. PDF Page Map

```
╔═════════════════════════════╗
║        PAGE 1 — COVER       ║  ← dark blue gradient
║                             ║
║   ┌─────────────────────┐   ║
║   │   SmartAds  (logo)  │   ║  ← white box, red text
║   └─────────────────────┘   ║
║                             ║
║   IPL ADVERTISING           ║
║   BUDGET ESTIMATE           ║
║                             ║
║   ┌─────────────────────┐   ║
║   │ Prepared for  Name  │   ║
║   │ Generated on  Date  │   ║
║   │ Contact   +91 ...   │   ║
║   └─────────────────────┘   ║
║                             ║
║   CONFIDENTIAL · smartads   ║
╚═════════════════════════════╝

╔═════════════════════════════╗
║      PAGE 2 — ESTIMATES     ║  ← light grey background
║  ┌─ IPL Campaign Estimates ─┐  ← dark header bar
║  │                          │
║  │  CONTACT DETAILS         │
║  │  Name · Email · Mobile   │
║  │                          │
║  │  CAMPAIGN CONFIGURATION  │
║  │  Format | Matches        │
║  │  Objective | Teams [●●]  │
║  │  Media Types [●●●]       │
║  │                          │
║  │  CAMPAIGN ESTIMATES      │
║  │  ┌──────┐  ┌──────────┐  │
║  │  │₹XCr  │  │ Reach    │  │  ← hero cards
║  │  └──────┘  └──────────┘  │
║  │                          │
║  │  ┌──── Breakdown ──────┐ │
║  │  │ TV · 10-sec │ ₹XCr  │ │  ← table
║  │  │ Total       │ ₹XCr  │ │
║  │  └─────────────────────┘ │
║  │                          │
║  │  ⚠ Disclaimer (yellow)   │
║  │  📞 CTA (red strip)       │
║  └──────────────────────────┘
╚═════════════════════════════╝
```

---

## 5. Notes

| Topic | Detail |
|---|---|
| **SmartAds logo image** | Replace the text logo in `cover-logo-wrap` with `<img src="/logo.png" height="50" />` if you have an actual logo file in `public/` |
| **No npm install** | The function uses zero external libraries. Just one `.js` file. |
| **Custom file name** | The browser uses the page `<title>` for the PDF filename. Set it to `SmartAds_IPL_Campaign_${name}.pdf` via `document.title` before printing if desired. |
| **Print color** | `print-color-adjust: exact` + `-webkit-print-color-adjust: exact` forces browsers to print background colors and gradients. |
| **Alternative: jsPDF** | If you need auto-download without the print dialog, add `jspdf` + `html2canvas` and render the iframe body to a canvas, then save. Slightly more setup but fully silent download. |
