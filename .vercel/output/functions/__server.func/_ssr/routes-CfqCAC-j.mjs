import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Q as Activity, Y as ArrowUpRight, g as Radar, m as Search, t as Zap } from "../_libs/lucide-react.mjs";
import { a as Header, i as Footer, n as ContactForm, p as TOOLS, r as ContactModal, t as Button } from "./Footer-DPdWUQVV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CfqCAC-j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BADGE_STYLES = {
	New: "border-primary/60 text-primary",
	Popular: "border-foreground/40 text-foreground",
	Featured: "border-primary/40 text-primary",
	Seasonal: "border-smartads-gold/60 text-smartads-gold",
	Exclusive: "border-smartads-blue-dark/40 text-smartads-blue-dark"
};
function ToolCard({ tool, index }) {
	const Icon = tool.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: tool.route,
		className: "group relative flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-x-6 top-0 h-1 rounded-b-full bg-primary opacity-0 transition-opacity group-hover:opacity-100"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-12 w-12 place-items-center rounded-lg bg-secondary text-smartads-blue-dark transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "h-5 w-5",
							strokeWidth: 1.75
						})
					}), typeof index === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mono-label text-muted-foreground",
						children: (index + 1).toString().padStart(3, "0")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1 justify-end",
					children: tool.badges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `mono-label rounded-sm border px-1.5 py-0.5 bg-background/40 ${BADGE_STYLES[b]}`,
						children: b
					}, b))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg font-semibold leading-tight text-foreground",
				children: tool.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mono-label text-muted-foreground mt-1.5",
				children: [
					tool.category,
					" · ",
					tool.type
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground mt-4 flex-1 leading-relaxed",
				children: tool.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center justify-between border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-semibold text-primary",
					children: "Explore tool"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" })]
			})
		]
	});
}
var smartads_hero_default = "/assets/smartads-hero-BiaXsNEH.jpg";
function HomePage() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [selectedTool, setSelectedTool] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return TOOLS.filter((t) => {
			if (selectedTool && t.name !== selectedTool) return false;
			if (!q) return true;
			return t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
		});
	}, [query, selectedTool]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-b border-border bg-smartads-blue",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-5 text-xs font-bold uppercase text-smartads-blue-dark",
										children: "India’s media planning platform"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "max-w-3xl text-5xl font-bold leading-[1.05] md:text-7xl",
										children: ["Smarter media plans. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											children: "Stronger campaigns."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl",
										children: "Plan, price and pace campaigns across every major Indian media channel with practical tools built by experienced media specialists."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 flex flex-wrap gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											size: "lg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "#tools",
												children: ["Explore tools ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactModal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											size: "lg",
											children: "Book a consultation"
										}) })]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-hidden rounded-lg border border-background/70 bg-background shadow-md",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: smartads_hero_default,
										alt: "SmartAds team planning campaigns across Indian media channels",
										width: 1200,
										height: 900,
										className: "aspect-[4/3] h-auto w-full object-cover"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 overflow-hidden rounded-lg border border-border bg-background shadow-sm lg:col-span-2 md:grid-cols-4",
									children: [
										["800+", "Brands planned"],
										["11", "Live planners"],
										["14yr", "In market"],
										["₹1200Cr", "Media handled"]
									].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border-b border-r border-border p-5 last:border-r-0 md:border-b-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-2xl font-bold text-foreground md:text-3xl",
											children: v
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-xs font-semibold uppercase text-muted-foreground",
											children: l
										})]
									}, l))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "tools",
						className: "bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-7xl px-4 py-20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mb-3 text-xs font-bold uppercase text-primary",
											children: "Media planning tools"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-3xl font-bold md:text-4xl",
											children: "Choose the right tool for your campaign"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-muted-foreground max-w-xl",
											children: "Search by channel or planner type. Every tool is free to use and gives you an immediate planning estimate."
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm font-medium text-muted-foreground",
										children: [
											"Showing ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-foreground",
												children: filtered.length
											}),
											" of ",
											TOOLS.length,
											" tools"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 md:grid-cols-[1fr_auto] mb-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: query,
											onChange: (e) => setQuery(e.target.value),
											placeholder: "Search tools by name, channel or use case",
											className: "w-full rounded-md border border-border bg-card py-3 pl-10 pr-4 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: selectedTool,
										onChange: (e) => setSelectedTool(e.target.value),
										className: "rounded-md border border-border bg-card px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "All tools"
										}), TOOLS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t.name }, t.slug))]
									})]
								}),
								filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-dashed border-border p-16 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-2 text-xs font-bold uppercase text-muted-foreground",
										children: "No matches"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: "Try clearing a filter or changing the query."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
									children: filtered.map((tool, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolCard, {
										tool,
										index: i
									}, tool.slug))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-y border-border bg-smartads-blue-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-7xl px-4 py-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-14 max-w-2xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 text-xs font-bold uppercase text-primary",
									children: "How it works"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-3xl font-bold md:text-4xl",
									children: "From brief to media plan in four simple steps"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
								children: [
									{
										n: "01",
										i: Radar,
										t: "Pick a channel",
										d: "Choose the medium you want to plan for."
									},
									{
										n: "02",
										i: Zap,
										t: "Enter the brief",
										d: "Budget, audience, geography, timing."
									},
									{
										n: "03",
										i: Activity,
										t: "Get estimates",
										d: "Instant reach, frequency and cost projections."
									},
									{
										n: "04",
										i: ArrowUpRight,
										t: "Ship it",
										d: "Refine with our specialists and go live."
									}
								].map(({ n, i: Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "group rounded-lg border border-border bg-background p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-bold text-primary",
												children: n
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-lg",
											children: t
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted-foreground leading-relaxed",
											children: d
										})
									]
								}, n))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-background px-4 py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-5xl rounded-lg border border-border bg-muted p-8 shadow-sm md:p-14",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {}) })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { HomePage as component };
