import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { A as Download, T as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Footer-DPdWUQVV.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { t as html2canvas } from "../_libs/html2canvas-pro.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/DownloadEstimatePdfButton-grhXyqPA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_jspdf_node_min = /* @__PURE__ */ __toESM(require_jspdf_node_min());
/** Paginate measured DOM blocks before rasterising; canvas slicing ignores CSS breaks. */
function paginatePdfContent(content, pageHeight) {
	const page = content.cloneNode(false);
	page.style.minHeight = "0";
	page.style.height = "auto";
	const probe = page.cloneNode(false);
	content.parentElement?.appendChild(probe);
	const styles = getComputedStyle(content);
	const capacity = pageHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
	const measure = (node) => {
		probe.replaceChildren(node);
		const bounds = node.getBoundingClientRect();
		const css = getComputedStyle(node);
		return bounds.height + parseFloat(css.marginTop || "0") + parseFloat(css.marginBottom || "0");
	};
	const copy = (node) => node.cloneNode(true);
	const isAvoidBreak = (el) => {
		if (el.matches(".card, .hero-card, .hero-row, .sec-wrapper, .breakdown-wrap, .note, .note-yellow")) return true;
		const css = getComputedStyle(el);
		return css.breakInside === "avoid" || css.pageBreakInside === "avoid" || el.style.breakInside === "avoid" || el.style.pageBreakInside === "avoid";
	};
	function split(node, limit) {
		const whole = copy(node);
		const height = measure(whole);
		if (height <= limit) return [whole];
		if (height <= capacity && isAvoidBreak(node)) return [whole];
		if (node.tagName === "TABLE") {
			const table = node;
			const rows = Array.from(table.tBodies).flatMap((body) => Array.from(body.rows));
			const chunks = [];
			const makeTable = () => {
				const result = table.cloneNode(false);
				for (const child of Array.from(table.children)) if (["COLGROUP", "THEAD"].includes(child.tagName)) result.appendChild(copy(child));
				result.appendChild(document.createElement("tbody"));
				return result;
			};
			let current = makeTable();
			for (const row of rows) {
				const rowCopy = copy(row);
				current.tBodies[0]?.appendChild(rowCopy);
				if (measure(current) > limit && (current.tBodies[0]?.rows.length ?? 0) > 1) {
					rowCopy.remove();
					chunks.push(current);
					current = makeTable();
					current.tBodies[0]?.appendChild(rowCopy);
				}
			}
			if (table.tFoot) {
				const footer = copy(table.tFoot);
				current.appendChild(footer);
				if (measure(current) > limit && (current.tBodies[0]?.rows.length ?? 0) > 0) {
					footer.remove();
					chunks.push(current);
					current = makeTable();
					current.appendChild(footer);
				}
			}
			chunks.push(current);
			return chunks.map((chunk) => fitLeaf(chunk, limit));
		}
		const children = Array.from(node.children);
		if (!children.length) return [fitLeaf(whole, limit)];
		const first = children[0];
		const heading = first && (first.matches(".sec-label, label") || node.matches(".card") && first.tagName === "DIV" && !first.children.length) ? first : void 0;
		const shell = () => {
			const result = node.cloneNode(false);
			if (heading) result.appendChild(copy(heading));
			return result;
		};
		const headingCss = heading ? getComputedStyle(heading) : void 0;
		const headingMargins = headingCss ? parseFloat(headingCss.marginTop || "0") + parseFloat(headingCss.marginBottom || "0") : 0;
		const overhead = measure(shell()) + headingMargins;
		const childLimit = Math.max(40, limit - overhead - 2);
		const parts = children.filter((child) => child !== heading).flatMap((child) => split(child, childLimit));
		const chunks = [];
		let current = shell();
		let count = 0;
		for (const part of parts) {
			current.appendChild(part);
			if (measure(current) > limit && count > 0) {
				part.remove();
				chunks.push(current);
				current = shell();
				current.appendChild(part);
				count = 0;
			}
			count++;
		}
		chunks.push(current);
		return chunks.map((chunk) => fitLeaf(chunk, limit));
	}
	function fitLeaf(node, limit) {
		const height = measure(node);
		if (height <= limit) return node;
		const ratio = limit / height;
		const wrapper = document.createElement("div");
		wrapper.style.height = `${limit}px`;
		wrapper.style.position = "relative";
		node.style.transformOrigin = "top left";
		node.style.transform = `scale(${ratio})`;
		node.style.width = `${probe.clientWidth}px`;
		wrapper.appendChild(node);
		return wrapper;
	}
	try {
		const blocks = Array.from(content.children).flatMap((node) => split(node, capacity));
		const pages = [];
		let current = page.cloneNode(false);
		probe.replaceChildren(current);
		for (const block of blocks) {
			current.appendChild(block);
			if (current.getBoundingClientRect().height > pageHeight && current.children.length > 1) {
				block.remove();
				pages.push(current);
				current = page.cloneNode(false);
				probe.replaceChildren(current);
				current.appendChild(block);
			}
		}
		if (current.children.length) pages.push(current);
		return pages.map((result) => {
			content.parentElement?.appendChild(result);
			const height = result.getBoundingClientRect().height;
			if (height <= pageHeight) {
				result.remove();
				return result;
			}
			const ratio = pageHeight / height;
			const frame = document.createElement("div");
			frame.style.width = `${content.getBoundingClientRect().width}px`;
			frame.style.height = `${pageHeight}px`;
			frame.style.position = "relative";
			result.style.transformOrigin = "top left";
			result.style.transform = `scale(${ratio})`;
			frame.appendChild(result);
			return frame;
		});
	} finally {
		probe.remove();
	}
}
/**
* generateCampaignPdf(toolType, formData, estimates)
*
* toolType  - 'newspaper' | 'radio' | 'ctv' | 'dooh' | 'programmatic' | 'ipl' | 'budget'
* formData  - the state object from your form
* estimates - the result object with calculations
*
* Generates and downloads the PDF directly using html2canvas and jsPDF.
* No print dialog - automatic download.
*/
async function generateCampaignPdf(toolType, formData, estimates) {
	const html = buildHtml(toolType, formData, estimates, (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	}));
	const pdf = new import_jspdf_node_min.default("p", "mm", "a4");
	const pageWidth = pdf.internal.pageSize.getWidth();
	const pageHeight = pdf.internal.pageSize.getHeight();
	try {
		const logoImg = await loadImage("/images.png");
		const logoAspectRatio = logoImg.width / logoImg.height;
		const logoHeight = pageHeight;
		const logoWidth = logoHeight * logoAspectRatio;
		const logoX = (pageWidth - logoWidth) / 2;
		pdf.addImage(logoImg.src, "PNG", logoX, 0, logoWidth, logoHeight);
	} catch (error) {
		console.warn("Could not load logo image:", error);
		pdf.setFontSize(24);
		pdf.setFont("helvetica", "bold");
		pdf.setTextColor(220, 38, 38);
		pdf.text("SmartAds", pageWidth / 2, pageHeight / 2, { align: "center" });
		pdf.setFontSize(12);
		pdf.setTextColor(100, 100, 100);
		pdf.text("We Promote Your Brand...!!", pageWidth / 2, pageHeight / 2 + 10, { align: "center" });
	}
	let bgImg = null;
	try {
		bgImg = await loadImage("/pdf-bg.png");
	} catch (error) {
		console.warn("Could not load pdf-bg image:", error);
	}
	const container = document.createElement("div");
	container.style.cssText = "position:fixed;top:-9999px;left:-9999px;width:794px;height:auto;background:transparent;";
	container.innerHTML = html;
	document.body.appendChild(container);
	try {
		await document.fonts.ready;
		const content = container.querySelector(".content");
		if (!content) throw new Error("Estimate content is missing");
		const pages = paginatePdfContent(content, Math.floor(pageHeight * 794 / pageWidth));
		content.remove();
		for (const page of pages) {
			container.appendChild(page);
			const canvas = await html2canvas(page, {
				scale: 2,
				useCORS: true,
				logging: false,
				backgroundColor: null,
				windowWidth: 794
			});
			pdf.addPage();
			if (bgImg) pdf.addImage(bgImg.src, "PNG", 0, 0, pageWidth, pageHeight);
			pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, pageWidth, pageHeight);
			page.remove();
		}
	} finally {
		document.body.removeChild(container);
	}
	pdf.addPage();
	try {
		const thankYouImg = await loadImage("/thankyou.png");
		const tyAspectRatio = thankYouImg.width / thankYouImg.height;
		const tyHeight = pageHeight;
		const tyWidth = tyHeight * tyAspectRatio;
		const tyX = (pageWidth - tyWidth) / 2;
		pdf.addImage(thankYouImg.src, "PNG", tyX, 0, tyWidth, tyHeight);
	} catch (error) {
		console.warn("Could not load thank you image:", error);
		pdf.setFontSize(28);
		pdf.setFont("helvetica", "bold");
		pdf.setTextColor(220, 38, 38);
		pdf.text("THANK YOU", pageWidth / 2, pageHeight / 2, { align: "center" });
	}
	const fileName = `SmartAds_${toolType}_${(formData.fullName || formData.name || "Campaign").replace(/\s+/g, "_")}_${Date.now()}.pdf`;
	pdf.save(fileName);
}
function loadImage(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = reject;
		img.src = src;
	});
}
function buildHtml(toolType, fd, est, generatedOn) {
	const name = esc(fd.contactName || fd.fullName || fd.name || "");
	const email = esc(fd.contactEmail || fd.email || "");
	const mobile = esc(fd.contactPhone || fd.mobile || fd.phone || "");
	const company = esc(fd.companyName || fd.company || "");
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${getToolTitle(toolType)} - Campaign Estimate</title>
<style>
/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; background: #ffffff; }

/* ════════════════════════
   CONTENT PAGE
════════════════════════ */
.content {
  width: 794px; min-height: 1123px;
  background: transparent; padding: 130px 48px 140px 48px;
}

/* Section with label and content - prevent breaking */
.sec-wrapper {
  page-break-inside: avoid;
  break-inside: avoid;
  margin-bottom: 24px;
}

/* Section label */
.sec-label {
  font-size: 13px; font-weight: 800; color: #0f172a;
  text-transform: uppercase; letter-spacing: 1px;
  margin: 16px 0 12px; border-left: 4px solid #dc2626;
  padding-left: 12px;
}

/* Card */
.card {
  background: rgba(255, 255, 255, 0.95); border-radius: 10px;
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  padding: 20px 24px; margin-bottom: 16px;
  page-break-inside: avoid;
  break-inside: avoid;
}

/* 2-col detail grid */
.d-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 40px; }
.d-item label { display: block; font-size: 10px; color: #475569; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
.d-item span  { font-size: 13px; font-weight: 700; color: #0f172a; }
.d-item { min-width: 0; overflow-wrap: anywhere; }
.d-full { grid-column: 1 / -1; }

/* Chips */
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
.chip {
  display: inline-block; border-radius: 16px;
  font-size: 10px; font-weight: 600; padding: 4px 10px;
}
.chip-blue { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
.chip-red  { background: #fff1f2; color: #be123c; border: 1px solid #fecdd3; }

/* Hero cards */
.hero-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; page-break-inside: avoid; break-inside: avoid; }
.hero-card {
  background: rgba(255, 255, 255, 0.95); border-radius: 10px;
  border: 1px solid rgba(226, 232, 240, 0.9); padding: 24px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  page-break-inside: avoid;
  break-inside: avoid;
}
.hero-card.h-red  { border-top: 4px solid #dc2626; }
.hero-card.h-blue { border-top: 4px solid #2563eb; }
.hero-lbl  { font-size: 11px; color: #475569; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
.hero-val  { font-size: 32px; font-weight: 900; color: #0f172a; }
.hero-val.red { color: #dc2626; }

/* Breakdown table */
.breakdown-wrap {
  background: rgba(255, 255, 255, 0.95); border-radius: 10px;
  border: 1px solid rgba(226, 232, 240, 0.9); overflow: hidden;
  margin-bottom: 16px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  page-break-inside: avoid;
  break-inside: avoid;
}
.breakdown-wrap table { width: 100%; border-collapse: collapse; font-size: 12px; }
.breakdown-wrap thead th {
  background: rgba(248, 250, 252, 0.95); color: #334155;
  text-transform: uppercase; font-size: 10px; font-weight: 700; letter-spacing: 0.5px;
  padding: 12px 16px; text-align: left;
  border-bottom: 2px solid #e2e8f0;
}
.breakdown-wrap thead th:last-child { text-align: right; }
.breakdown-wrap tbody td { padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #f1f5f9; }
.breakdown-wrap tbody td:last-child { text-align: right; }
.breakdown-wrap tbody tr:last-child td { border-bottom: none; }
.td-main { font-weight: 700; color: #0f172a; }
.td-sub  { font-size: 10px; color: #64748b; margin-top: 2px; }
.breakdown-wrap tfoot td {
  padding: 14px 16px; background: rgba(248, 250, 252, 0.95);
  font-weight: 800; font-size: 13px;
  border-top: 2px solid #e2e8f0; color: #0f172a;
}
.breakdown-wrap tfoot td:last-child { color: #dc2626; text-align: right; }

/* Note */
.note {
  background: rgba(255, 251, 235, 0.95); border: 1px solid #fcd34d;
  border-radius: 10px; padding: 14px 18px;
  font-size: 10px; color: #92400e; line-height: 1.6;
  margin-top: 16px;
  page-break-inside: avoid;
  break-inside: avoid;
}
.note-yellow {
  background: rgba(254, 249, 195, 0.95); border: 1px solid #fde047;
  border-radius: 10px; padding: 14px 18px;
  font-size: 10px; color: #854d0e; line-height: 1.6;
  margin-top: 16px;
  page-break-inside: avoid;
}
</style>
</head>
<body>

<!-- ══════════════════ CONTENT PAGE ══════════════════ -->
<div class="content">

  <!-- Contact Details -->
  <div class="sec-wrapper">
    <div class="sec-label">Contact Details</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Full Name</label><span>${name}</span></div>
        <div class="d-item"><label>Email</label><span>${email}</span></div>
        <div class="d-item"><label>Mobile</label><span>+91 ${mobile}</span></div>
        <div class="d-item"><label>Company</label><span>${company || "—"}</span></div>
      </div>
    </div>
  </div>

  ${buildToolSpecificSection(toolType, fd, est)}

  <!-- Note -->
  <div class="sec-wrapper">
    <div class="${toolType === "ipl" ? "note-yellow" : "note"}">
      <strong>Please Note:</strong> ${getToolSpecificNote(toolType)} For accurate quotes call <strong>+91 9004001000</strong>.
    </div>
  </div>

</div>
</body>
</html>`;
}
function buildToolSpecificSection(toolType, fd, est) {
	switch (toolType) {
		case "newspaper": return buildNewspaperSection(fd, est);
		case "radio": return buildRadioSection(fd, est);
		case "ctv": return buildCTVSection(fd, est);
		case "dooh": return buildDOOHSection(fd, est);
		case "programmatic": return buildProgrammaticSection(fd, est);
		case "ipl": return buildIPLSection(fd, est);
		case "budget": return buildBudgetSection(fd, est);
		default: return "";
	}
}
function getToolSpecificNote(toolType) {
	switch (toolType) {
		case "newspaper": return "Rates shown are indicative and may vary based on publication, edition, date, placement, and availability. Contact SmartAds for the latest confirmed rate and final quotation.";
		case "radio": return "These rates are approximate estimates and may vary based on specific factors including location, time slots, seasonality, and current market conditions. For accurate rate quotations and exclusive offers, please contact our media experts directly.";
		case "ctv": return "These are approximate estimates based on current market data and may vary based on actual campaign execution, seasonality, and market conditions. Reach is calculated as 60% of impressions. For precise planning, please consult with our media experts.";
		case "dooh": return "Rates shown are indicative and may vary based on location, screen type, and duration. Actual rates are subject to negotiation and volume commitments.";
		case "programmatic": return "These estimates are based on industry benchmarks and historical data. Actual performance may vary based on market conditions, creative quality, and campaign execution.";
		case "ipl": return "The rates shown are indicative for IPL 2026 and may vary each year based on market conditions and team performance. For more accurate and competitive rates, call us at 9004001000 and we'll get you the latest rates with the best deals!";
		case "budget": return "Budget allocations shown are based on industry benchmarks and historical data. Actual spend may vary based on specific requirements, timing, and negotiated rates.";
		default: return "Rates shown are indicative and may vary based on market conditions, inventory availability, and timing. Actual rates are subject to negotiation.";
	}
}
function buildNewspaperSection(fd, est) {
	const publisher = esc(fd.publisher || "");
	const newspaperType = esc(fd.newspaperType || "");
	const adType = esc(fd.adType || "");
	const adFormat = esc(fd.adFormat || "");
	const category = esc(fd.category || "");
	const language = esc(fd.language || "");
	const colorPref = esc(fd.colorPreference || "");
	const finalCost = formatRupees(est.finalCost);
	const reach = formatEstimateNumber(est.estimatedReach);
	const cpt = formatRupees(est.costPerThousand);
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Publisher</label><span>${publisher}</span></div>
        <div class="d-item"><label>Language</label><span>${language}</span></div>
        <div class="d-item"><label>Newspaper Type</label><span>${newspaperType}</span></div>
        <div class="d-item"><label>Ad Type</label><span>${adType}</span></div>
        <div class="d-item"><label>Ad Format</label><span>${adFormat || "—"}</span></div>
        <div class="d-item"><label>Category</label><span>${category || "—"}</span></div>
        <div class="d-item"><label>Color Preference</label><span>${colorPref || "—"}</span></div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Estimates</div>
    <div class="hero-row">
      <div class="hero-card h-red">
        <div class="hero-lbl">Estimated Cost</div>
        <div class="hero-val red">${finalCost}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Estimated Reach</div>
        <div class="hero-val">${reach} readers</div>
      </div>
    </div>

    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Cost Per Thousand (CPT)</label><span>${cpt}</span></div>
      </div>
    </div>
  </div>

  ${buildBreakdownTable(est.breakdown)}`;
}
function buildRadioSection(fd, est) {
	const targetCity = esc(fd.targetCity || "");
	const radioStation = esc(fd.radioStation || "");
	const duration = esc(fd.duration || "");
	const slots = fd.slots || 0;
	const audience = esc(fd.audience || "");
	const budget = formatRupees(fd.budget);
	const totalSlots = est.totalSlots || slots * 30;
	const impressions = est.radioEstimatedReach || 0;
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>City</label><span>${targetCity}</span></div>
        <div class="d-item"><label>Radio Station</label><span>${radioStation}</span></div>
        <div class="d-item"><label>Duration</label><span>${duration}</span></div>
        <div class="d-item"><label>Slots Per Day</label><span>${slots}</span></div>
        <div class="d-item d-full"><label>Target Audience</label><span>${audience}</span></div>
      </div>
    </div>
  </div>

  <!-- Selected Station & City -->
  <div class="sec-wrapper">
    <div class="sec-label">Selected Station & City</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item d-full"><label>Station & City</label><span>${radioStation} - ${targetCity}</span></div>
        <div class="d-item d-full"><label>Estimated Cost</label><span>${budget}</span></div>
        <div class="d-item d-full"><label>Average Cost Per Slot</label><span>${totalSlots > 0 && typeof fd.budget === "number" ? formatRupees(fd.budget / totalSlots, 2) : "—"}</span></div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Estimates</div>
    <div class="hero-row">
      <div class="hero-card h-red">
        <div class="hero-lbl">Estimated Cost</div>
        <div class="hero-val red">${budget}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Total Slots</div>
        <div class="hero-val">${totalSlots}</div>
      </div>
    </div>

    <div class="hero-row">
      <div class="hero-card h-blue">
        <div class="hero-lbl">Slots Per Day</div>
        <div class="hero-val">${slots}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Campaign Duration</div>
        <div class="hero-val">${duration}</div>
      </div>
    </div>

    ${impressions > 0 ? `
    <div class="card">
      <div class="d-grid">
        <div class="d-item d-full"><label>Total Campaign Impressions</label><span>${impressions >= 1e6 ? (impressions / 1e6).toFixed(1) + "M" : (impressions / 1e3).toFixed(0) + "K"}</span></div>
      </div>
    </div>` : ""}
  </div>

  ${buildBreakdownTable(est.breakdown)}`;
}
function buildCTVSection(fd, est) {
	const cities = fd.targetCities || [];
	const platforms = fd.platforms || [];
	const duration = esc(fd.duration || "");
	const ageGroup = esc(fd.ageGroup || "");
	const gender = esc(fd.gender || "");
	const objective = esc(fd.objective || "");
	const budget = formatRupees(est.budget ?? fd.budget);
	const impressions = formatEstimateNumber(est.totalImpressions ?? est.estimatedImpressions);
	const reach = formatEstimateNumber(est.estimatedReach);
	const cpm = formatRupees(est.estimatedCPM);
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item d-full"><label>Target Cities</label>${chips(cities, "chip-blue", "Not selected")}</div>
        <div class="d-item d-full"><label>Platforms</label>${chips(platforms, "chip-red", "Not selected")}</div>
        <div class="d-item"><label>Duration</label><span>${duration}</span></div>
        <div class="d-item"><label>Objective</label><span>${objective}</span></div>
        <div class="d-item"><label>Age Group</label><span>${ageGroup}</span></div>
        <div class="d-item"><label>Gender</label><span>${gender}</span></div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Estimates</div>
    <div class="hero-row">
      <div class="hero-card h-red">
        <div class="hero-lbl">Campaign Budget</div>
        <div class="hero-val red">${budget}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Estimated Impressions</div>
        <div class="hero-val">${impressions}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Estimated Reach</div>
        <div class="hero-val">${reach}</div>
      </div>
    </div>

    <div class="hero-row">
      <div class="hero-card h-blue">
        <div class="hero-lbl">Average CPM</div>
        <div class="hero-val">${cpm}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Completion Rate</div>
        <div class="hero-val">85-95%</div>
      </div>
    </div>
  </div>

  ${buildPlatformBreakdown(est.platformBreakdown, cities.length)}

  ${buildCityPlatformBreakdown(est.cityPlatformBreakdown, cities)}`;
}
function buildDOOHSection(fd, est) {
	const cities = fd.locations || [];
	const venueType = esc(fd.venueType || "");
	const screenType = esc(fd.screenType || "");
	const screenSize = esc(fd.screenSize || "");
	const duration = esc(fd.duration || "");
	const cost = formatRupees(est.estimatedCost);
	const reach = formatEstimateNumber(est.estimatedReach);
	const cpt = formatRupees(est.costPerThousand);
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item d-full"><label>Cities</label>${chips(cities, "chip-blue", "Not selected")}</div>
        <div class="d-item"><label>Venue Type</label><span>${venueType}</span></div>
        <div class="d-item"><label>Screen Type</label><span>${screenType}</span></div>
        <div class="d-item"><label>Screen Size</label><span>${screenSize}</span></div>
        <div class="d-item"><label>Duration</label><span>${duration}</span></div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Estimates</div>
    <div class="hero-row">
      <div class="hero-card h-red">
        <div class="hero-lbl">Campaign Cost</div>
        <div class="hero-val red">${cost}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Estimated Reach</div>
        <div class="hero-val">${reach}</div>
      </div>
    </div>

    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Cost Per Thousand (CPT)</label><span>${cpt}</span></div>
      </div>
    </div>
  </div>

  ${buildBreakdownTable(est.breakdown)}`;
}
function buildProgrammaticSection(fd, est) {
	const location = esc(fd.location || "");
	const channels = fd.selectedChannels || [];
	const duration = esc(fd.duration || "");
	const ageGroup = esc(fd.ageGroup || "");
	const gender = esc(fd.gender || "");
	const interests = fd.interests || [];
	const segments = fd.audienceSegments || [];
	const budget = formatRupees(fd.budget);
	const impressions = formatEstimateNumber(est.totalImpressions);
	const reach = formatEstimateNumber(est.totalReach);
	const cpm = typeof est.avgCPM === "number" && Number.isFinite(est.avgCPM) ? formatRupees(est.avgCPM, 2) : "—";
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Location</label><span>${location}</span></div>
        <div class="d-item d-full"><label>Channels</label>${chips(channels, "chip-red", "Not selected")}</div>
        <div class="d-item"><label>Duration</label><span>${duration}</span></div>
        <div class="d-item"><label>Age Group</label><span>${ageGroup}</span></div>
        <div class="d-item"><label>Gender</label><span>${gender}</span></div>
        <div class="d-item d-full"><label>Interests</label>${chips(interests, "chip-blue", "Not specified")}</div>
        <div class="d-item d-full"><label>Audience Segments</label>${chips(segments, "chip-blue", "Not specified")}</div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Estimates</div>
    <div class="hero-row">
      <div class="hero-card h-red">
        <div class="hero-lbl">Budget</div>
        <div class="hero-val red">${budget}</div>
      </div>
      <div class="hero-card h-blue">
        <div class="hero-lbl">Estimated Reach</div>
        <div class="hero-val">${reach}</div>
      </div>
    </div>

    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Total Impressions</label><span>${impressions}</span></div>
        <div class="d-item"><label>Average CPM</label><span>${cpm}</span></div>
      </div>
    </div>
  </div>

  ${buildChannelBreakdown(est.channelBreakdown)}`;
}
function buildIPLSection(fd, est) {
	const matchFormat = esc(fd.matchFormat || "");
	const matchCount = esc(fd.matchCount || "");
	const objective = esc(fd.objective || "");
	const teams = fd.targetTeams || [];
	const mediaTypes = fd.iplMediaTypes || [];
	const budget = esc(est.budgetRange || "—");
	const reach = est.estimatedReach ? est.estimatedReach.toLocaleString("en-IN") : "—";
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item"><label>Match Format</label><span>${matchFormat}</span></div>
        <div class="d-item"><label>Number of Matches</label><span>${matchCount}</span></div>
        <div class="d-item"><label>Campaign Objective</label><span>${objective}</span></div>
        <div class="d-item d-full"><label>Target Teams</label>${chips(teams, "chip-blue", "All Teams")}</div>
        <div class="d-item d-full"><label>Media Types & Ad Formats</label>${chips(mediaTypes, "chip-red", "Not Selected")}</div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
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
  </div>

  ${buildBudgetBreakdown(est.breakdown)}`;
}
function buildBudgetSection(fd, est) {
	const mediaTypes = fd.budgetMediaTypes || [];
	const locations = fd.locations || [];
	const weeklyDuration = fd.weeklyDuration || 0;
	const monthlyDuration = fd.monthlyDuration || 0;
	const brandStage = esc(fd.brandStage || "");
	const objective = esc(fd.objective || "");
	const targetReach = fd.targetReach ? fd.targetReach.toLocaleString("en-IN") : "—";
	const ageGroup = esc(fd.budgetAgeGroup === "all" ? "All Ages" : fd.budgetAgeGroup || "");
	const budget = fd.budget ? `₹${fd.budget.toLocaleString("en-IN")}` : "—";
	return `
  <!-- Campaign Configuration -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Configuration</div>
    <div class="card">
      <div class="d-grid">
        <div class="d-item d-full"><label>Media Types</label>${chips(mediaTypes, "chip-red", "Not selected")}</div>
        <div class="d-item d-full"><label>Target Locations</label>${chips(locations, "chip-blue", "Not selected")}</div>
        <div class="d-item"><label>Weekly Duration</label><span>${weeklyDuration} weeks</span></div>
        <div class="d-item"><label>Monthly Duration</label><span>${monthlyDuration} months</span></div>
        <div class="d-item"><label>Brand Stage</label><span>${brandStage}</span></div>
        <div class="d-item"><label>Campaign Objective</label><span>${objective}</span></div>
        <div class="d-item"><label>Target Reach</label><span>${targetReach}</span></div>
        <div class="d-item"><label>Age Group</label><span>${ageGroup}</span></div>
      </div>
    </div>
  </div>

  <!-- Estimates -->
  <div class="sec-wrapper">
    <div class="sec-label">Campaign Estimates</div>
    <div class="hero-row">
      <div class="hero-card h-red">
        <div class="hero-lbl">Total Budget</div>
        <div class="hero-val red">${budget}</div>
      </div>
    </div>
  </div>

  ${buildBudgetAllocation(est.budgetAllocation, est.budgetRanges, fd)}`;
}
function getToolTitle(toolType) {
	return {
		newspaper: "Newspaper Advertising",
		radio: "Radio Advertising",
		ctv: "Connected TV",
		dooh: "Digital Out-of-Home",
		programmatic: "Programmatic Advertising",
		ipl: "IPL Advertising",
		budget: "Media Budget"
	}[toolType] || "Campaign";
}
/** HTML-encode a string */
function esc(str = "") {
	return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/** Render string array as colored badge chips */
function chips(arr, cls, fallback) {
	if (!arr || arr.length === 0) return `<span style="color:#94a3b8;font-size:11px">${fallback}</span>`;
	return `<div class="chips">` + arr.map((x) => `<span class="chip ${cls}">${esc(x)}</span>`).join("") + `</div>`;
}
function formatEstimateNumber(value) {
	return typeof value === "number" && Number.isFinite(value) ? value.toLocaleString("en-IN") : "—";
}
function formatRupees(value, decimalPlaces = 0) {
	return typeof value === "number" && Number.isFinite(value) ? `₹${value.toLocaleString("en-IN", {
		minimumFractionDigits: decimalPlaces,
		maximumFractionDigits: decimalPlaces
	})}` : "—";
}
/** Build the breakdown table HTML (returns empty string if no data) */
function buildBreakdownTable(breakdown) {
	if (!breakdown || breakdown.length === 0) return "";
	const totalCost = breakdown.reduce((s, x) => s + (x.cost || 0), 0);
	const crFmt = (v) => `₹${(v / 1e7).toFixed(2)}Cr`;
	return `
  <div class="sec-wrapper">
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
        <tbody>${breakdown.map((b) => `
      <tr>
        <td><div class="td-main">${esc(b.mediaType)}</div></td>
        <td><div class="td-sub">${esc(b.format)}</div></td>
        <td>${b.matches > 0 ? b.matches : "Full Season"}</td>
        <td>${(b.reach || 0).toLocaleString("en-IN")}</td>
        <td>${crFmt(b.cost)}</td>
      </tr>`).join("")}</tbody>
        <tfoot>
          <tr>
            <td colspan="4">Total Estimated Budget</td>
            <td>${crFmt(totalCost)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>`;
}
/** Build budget breakdown as shown in IPL UI */
function buildBudgetBreakdown(breakdown) {
	if (!breakdown || breakdown.length === 0) return "";
	breakdown.reduce((s, x) => s + (x.cost || 0), 0);
	const crFmt = (v) => `₹${(v / 1e7).toFixed(2)}Cr`;
	return `
  <div class="sec-wrapper">
    <div class="sec-label">Budget Breakdown</div>
    <div class="breakdown-wrap">
      <table>
        <thead>
          <tr>
            <th>Media Type</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>${breakdown.map((b) => `
      <tr>
        <td>
          <div class="td-main">${esc(b.mediaType)}</div>
          <div class="td-sub">${esc(b.format)}</div>
        </td>
        <td>
          <div class="td-sub">${crFmt(b.cost)}</div>
          <div class="td-sub">Reach: ${(b.reach || 0).toLocaleString()}</div>
        </td>
      </tr>`).join("")}</tbody>
      </table>
    </div>
  </div>`;
}
function buildPlatformBreakdown(platformBreakdown, cityCount) {
	if (!platformBreakdown || platformBreakdown.length === 0) return "";
	const rows = platformBreakdown.map((pb) => `
      <tr>
        <td><div class="td-main">${esc(pb.platform)}</div></td>
        <td>
          <div class="td-sub">Estimated CPM: ₹${pb.finalCPM?.toLocaleString() || "0"}</div>
          <div class="td-sub">Estimated Budget: ₹${pb.platformBudget?.toLocaleString() || "0"}</div>
          <div class="td-sub">Estimated Impressions: ${pb.platformImpressions?.toLocaleString() || "0"}</div>
          <div class="td-sub">Estimated Reach: ${pb.platformReach?.toLocaleString() || "0"}</div>
        </td>
      </tr>`).join("");
	return `
  <div class="sec-wrapper">
    <div class="sec-label">Platform Breakdown (Across ${cityCount || 0} Cities)</div>
    <div class="breakdown-wrap">
      <table>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
}
function buildChannelBreakdown(channelBreakdown) {
	if (!channelBreakdown || channelBreakdown.length === 0) return "";
	return `
  <div class="sec-wrapper">
    <div class="sec-label">Channel Breakdown</div>
    <div class="breakdown-wrap">
      <table>
        <thead>
          <tr>
            <th>Channel</th>
            <th>CPM</th>
            <th>Impressions</th>
            <th>Reach</th>
            <th>Allocation</th>
            <th>CTR</th>
            <th>Conversions</th>
          </tr>
        </thead>
        <tbody>${channelBreakdown.map((cb) => `
      <tr>
        <td><div class="td-main">${esc(cb.channel)}</div></td>
        <td>${cb.cpm ? `₹${cb.cpm.toFixed(2)}` : "—"}</td>
        <td>${cb.impressions ? cb.impressions.toLocaleString("en-IN") : "—"}</td>
        <td>${cb.reach ? cb.reach.toLocaleString("en-IN") : "—"}</td>
        <td>${cb.percentage}%</td>
        <td>${cb.ctr ? `${cb.ctr.toFixed(2)}%` : "—"}</td>
        <td>${cb.estimatedConversions ? cb.estimatedConversions.toLocaleString("en-IN") : "—"}</td>
      </tr>`).join("")}</tbody>
      </table>
    </div>
  </div>`;
}
var PLATFORM_NOTICES = {
	digital: {
		title: "Digital Media Rates Notice",
		content: "The digital media rates and reach estimates provided are indicative and subject to change based on market conditions, audience targeting parameters, and campaign specifications. For precise pricing and a customized media plan tailored to your specific requirements, we recommend consulting with our digital media experts."
	},
	radio: {
		title: "Note on Radio Rates",
		content: "The rates provided are indicative and may vary based on factors such as prime-time slots, choice of popular stations, campaign duration, and frequency. For a customized media plan with exact pricing, please consult with our media planning team who can provide tailored recommendations based on your specific campaign requirements and objectives."
	},
	ooh: {
		title: "Note on DOOH Rates",
		content: "The DOOH rates provided are indicative and may vary based on factors such as location, screen size, visibility, duration, and market conditions. For precise budget planning and to get the most accurate rates, please consult with our DOOH media planning experts."
	},
	print: {
		title: "Important Note on Print Rates",
		content: [
			"The rates shown are weekly rates and may vary based on:",
			"Ad type & format",
			"Category & placement",
			"Publisher & circulation",
			"Market conditions",
			"Campaign duration",
			"Brand name",
			"For exact rates and special corporate discounts, our media experts are ready to assist you."
		]
	},
	tv: {
		title: "Note on TV Rates",
		content: "The rates provided are indicative and may vary based on factors such as number of slots, duration (in seconds), time of airing, channel selection, and other market conditions. For precise budget planning and to get the most accurate rates, we recommend consulting with our media planning experts."
	},
	airport: {
		title: "Airport Advertising Notice",
		content: [
			"Note: These rates are indicative and may vary based on various factors such as:",
			"Airport location and terminal",
			"Display size and location within the airport",
			"Campaign duration and timing",
			"Seasonal demand and availability",
			"For exact rates and availability, please contact our expert team."
		]
	},
	cinema: {
		title: "Cinema Advertising Notice",
		content: [
			"The rates shown are monthly rates based on 72 plays per day per screen and may vary based on:",
			"Theater location and type (multiplex vs single screen)",
			"Screen size and placement within the theater",
			"Movie release timing and footfall",
			"Campaign duration and frequency",
			"Seasonal demand and blockbuster releases",
			"For exact rates and optimal screen selection, please consult our cinema advertising experts."
		]
	}
};
function buildBudgetAllocation(budgetAllocation, budgetRanges, fd) {
	if (!budgetAllocation || budgetAllocation.length === 0) return "";
	const cardsHtml = budgetAllocation.map((ba, index) => {
		const media = (ba.media || "").toLowerCase();
		const mediaName = esc(ba.media ? ba.media.charAt(0).toUpperCase() + ba.media.slice(1) : "");
		const isMonthly = [
			"radio",
			"ooh",
			"cinema",
			"airport"
		].includes(media);
		const durationVal = isMonthly ? fd?.monthlyDuration || 1 : fd?.weeklyDuration || 1;
		const durationStr = `${durationVal} ${isMonthly ? `month${durationVal > 1 ? "s" : ""}` : `week${durationVal > 1 ? "s" : ""}`}`;
		const focus = esc(ba.campaignFocus || "Performance & Awareness");
		const rangeObj = budgetRanges?.[index];
		const rangeDesc = esc(rangeObj?.description || rangeObj?.totalDescription || (fd?.locations && fd.locations.length === 0 ? "Select a location" : "Market estimate"));
		const spend = ba.suggestedSpend ? `₹${Math.round(ba.suggestedSpend).toLocaleString("en-IN")}` : "—";
		const alloc = ba.allocation ? `${ba.allocation}%` : "—";
		return `
      <div class="card" style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
          <div style="font-size: 15px; font-weight: 700; color: #0f172a;">
            <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #2563eb; margin-right: 8px;"></span>
            ${mediaName}
          </div>
          <div style="font-size: 11px; font-weight: 700; color: #2563eb; background: #eff6ff; padding: 4px 10px; border-radius: 12px; border: 1px solid #bfdbfe;">
            ${alloc} of budget
          </div>
        </div>

        <div class="d-grid" style="grid-template-columns: 1fr 1fr; gap: 10px 24px; margin-bottom: 14px;">
          <div class="d-item">
            <label>Campaign Focus</label>
            <span>${focus}</span>
          </div>
          <div class="d-item">
            <label>Duration</label>
            <span>${durationStr}</span>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px;">
            <div style="font-size: 9px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Estimated Cost Range</div>
            <div style="font-size: 12px; font-weight: 700; color: #0f172a;">${rangeDesc}</div>
          </div>

          <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 10px;">
            <div style="font-size: 9px; font-weight: 700; color: #1d4ed8; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Suggested Spend</div>
            <div style="font-size: 13px; font-weight: 800; color: #2563eb;">${spend}</div>
            <div style="font-size: 9px; color: #3b82f6; margin-top: 2px;">${alloc} allocation</div>
          </div>

          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 10px;">
            <div style="font-size: 9px; font-weight: 700; color: #15803d; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">CPM &amp; Reach</div>
            <div style="font-size: 12px; font-weight: 700; color: #166534;">${ba.costPerThousand ? `₹${Math.round(ba.costPerThousand).toLocaleString("en-IN")}` : "—"} CPM</div>
            <div style="font-size: 9px; color: #16a34a; margin-top: 2px;">Reach: ${ba.estimatedReach ? ba.estimatedReach.toLocaleString("en-IN") : "—"} (ROI: ${ba.roi ? `${ba.roi}x` : "—"})</div>
          </div>
        </div>
      </div>`;
	}).join("");
	const noticesHtml = (fd?.budgetMediaTypes || budgetAllocation.map((ba) => (ba.media || "").toLowerCase())).map((m) => {
		const notice = PLATFORM_NOTICES[m.toLowerCase()];
		if (!notice) return "";
		const contentHtml = Array.isArray(notice.content) ? `<ul style="margin-top: 4px; padding-left: 16px; font-size: 10px; color: #854d0e;">${notice.content.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : `<p style="margin-top: 4px; font-size: 10px; color: #854d0e;">${esc(notice.content)}</p>`;
		return `
      <div class="note-yellow" style="margin-bottom: 12px;">
        <strong style="color: #854d0e;">${esc(notice.title)}</strong>
        ${contentHtml}
      </div>`;
	}).join("");
	return `
  <div class="sec-wrapper">
    <div class="sec-label">Budget Allocation Results</div>
    ${cardsHtml}
  </div>

  ${noticesHtml ? `
  <div class="sec-wrapper">
    <div class="sec-label">Platform-Specific Notes</div>
    ${noticesHtml}
  </div>` : ""}`;
}
function buildCityPlatformBreakdown(cityPlatformBreakdown, cities) {
	if (!cityPlatformBreakdown || cityPlatformBreakdown.length === 0 || !cities || cities.length === 0) return "";
	return `
  <div class="sec-wrapper">
    <div class="sec-label">Detailed Estimates</div>
    ${cities.map((city) => {
		const cityData = cityPlatformBreakdown.filter((cp) => cp.city === city);
		if (cityData.length === 0) return "";
		const platformRows = cityData.map((cp) => `
      <tr>
        <td><div class="td-main">${esc(cp.platform)}</div><div class="td-sub">Estimated CPM: ₹${cp.cpm}</div></td>
        <td>
          <div class="td-sub">Budget: ₹${cp.allocatedBudget?.toLocaleString() || "0"}</div>
          <div class="td-sub">${cp.impressions?.toLocaleString() || "0"} impressions / ${cp.estimatedGrossReach?.toLocaleString() || "0"} reach</div>
        </td>
      </tr>
    `).join("");
		return `
      <div class="sec-wrapper">
        <div class="card" style="margin-bottom: 16px;">
          <div style="font-size: 14px; font-weight: 700; color: #0f172a; margin-bottom: 12px; border-left: 4px solid #dc2626; padding-left: 12px;">${esc(city)}</div>
          <div class="breakdown-wrap">
            <table>
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>${platformRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
	}).join("")}
  </div>`;
}
function DownloadEstimatePdfButton({ toolType, formData, estimates, disabled = false, className, buttonText = "Download Estimate PDF", size = "lg" }) {
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const handleDownload = async () => {
		try {
			setIsGenerating(true);
			await generateCampaignPdf(toolType, formData, estimates);
		} catch (error) {
			console.error("Error generating PDF:", error);
			alert("Failed to generate PDF. Please try again.");
		} finally {
			setIsGenerating(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		onClick: handleDownload,
		disabled: disabled || isGenerating,
		className,
		size,
		children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Generating PDF..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), buttonText] })
	});
}
//#endregion
export { DownloadEstimatePdfButton as t };
