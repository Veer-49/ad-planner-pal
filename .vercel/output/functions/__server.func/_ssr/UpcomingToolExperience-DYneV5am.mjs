import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as MapPin, E as Lightbulb, H as ChartColumn, P as Clock3, V as Check, X as ArrowRight, Z as ArrowLeft, c as TrendingUp, d as Sparkles, i as Users, m as Search, z as ChevronLeft } from "../_libs/lucide-react.mjs";
import { c as Select, d as SelectTrigger, f as SelectValue, l as SelectContent, m as cn, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { t as Checkbox } from "./checkbox-32OkztLi.mjs";
import { n as objectType, r as stringType, t as literalType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/UpcomingToolExperience-DYneV5am.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var configs = {
	influencer: {
		eyebrow: "Influencer campaign planning",
		title: "Plan Your Next Influencer Campaign",
		description: "Our Influencer Planner is coming soon. Until then, our media team can identify relevant creator opportunities based on your audience, location, budget and campaign goals.",
		image: "/assets/tool-influencer-BcLecNsQ.jpg",
		imageAlt: "Creator presenting content for an influencer campaign",
		icon: Users,
		benefits: [
			"Recommended influencer categories",
			"Location-wise creator opportunities",
			"Estimated campaign investment",
			"Expected reach and engagement",
			"Suggested campaign approach"
		],
		cta: "Get My Influencer Plan",
		previewTitle: "Influencer Planner",
		previewSubtitle: "Sample campaign outlook",
		previewRows: [
			{
				label: "Location",
				value: "Mumbai"
			},
			{
				label: "Audience",
				value: "18–34"
			},
			{
				label: "Budget",
				value: "₹5,00,000"
			}
		],
		stats: [
			{
				label: "Estimated reach",
				value: "1.2M+"
			},
			{
				label: "Creator mix",
				value: "25+"
			},
			{
				label: "Engagement",
				value: "4.8%"
			}
		],
		objectiveLabel: "Campaign objective",
		objectives: [
			"Brand awareness",
			"Product launch",
			"Lead generation",
			"Sales and conversions",
			"Event promotion"
		]
	},
	insights: {
		eyebrow: "Media and audience intelligence",
		title: "Turn Your Market Data Into Actionable Insights",
		description: "MASH Insights is currently being prepared. Share your requirements and our team can explore the audience, market and campaign insights most relevant to your business.",
		image: "/assets/tool-analytics-PFbexvlA.jpg",
		imageAlt: "Media analytics charts and campaign performance insights",
		icon: ChartColumn,
		benefits: [
			"Audience insights",
			"Market trends",
			"Location-level analysis",
			"Campaign opportunities",
			"Actionable recommendations"
		],
		cta: "Request My Insights",
		previewTitle: "MASH Insights",
		previewSubtitle: "Sample market snapshot",
		previewRows: [
			{
				label: "Market",
				value: "Urban India"
			},
			{
				label: "Category",
				value: "Consumer"
			},
			{
				label: "Period",
				value: "Last 90 days"
			}
		],
		stats: [
			{
				label: "Audience signals",
				value: "48+"
			},
			{
				label: "Markets",
				value: "12"
			},
			{
				label: "Opportunities",
				value: "High"
			}
		],
		objectiveLabel: "Insight required",
		objectives: [
			"Audience understanding",
			"Market opportunity",
			"Campaign performance",
			"Media planning",
			"Consumer trends"
		]
	},
	benchmarking: {
		eyebrow: "Competitive intelligence",
		title: "See Where Your Brand Stands",
		description: "Competition Benchmarking is coming soon. Tell us about your market and competitors, and our team can help you understand the competitive landscape while the automated tool is being developed.",
		image: "/assets/tool-benchmarking-BoT3Ph_k.jpg",
		imageAlt: "Competitive marketing performance and comparison dashboard",
		icon: TrendingUp,
		benefits: [
			"Competitor comparison",
			"Market positioning",
			"Media presence",
			"Campaign activity",
			"Key opportunities"
		],
		cta: "Request Benchmarking",
		previewTitle: "Competition Benchmarking",
		previewSubtitle: "Sample category comparison",
		previewRows: [
			{
				label: "Category",
				value: "Your market"
			},
			{
				label: "Competitors",
				value: "Top 5"
			},
			{
				label: "Region",
				value: "India"
			}
		],
		stats: [
			{
				label: "Brands compared",
				value: "5"
			},
			{
				label: "Media signals",
				value: "32+"
			},
			{
				label: "Opportunity",
				value: "Strong"
			}
		],
		objectiveLabel: "Benchmarking goal",
		objectives: [
			"Brand positioning",
			"Competitor media activity",
			"Share of voice",
			"Campaign comparison",
			"Market entry"
		]
	}
};
var campaignSchema = objectType({
	location: stringType().trim().min(2, "Enter a target location").max(100, "Location is too long"),
	budget: stringType().trim().min(1, "Select an estimated budget"),
	duration: stringType().trim().min(1, "Select a campaign duration"),
	objective: stringType().trim().min(1, "Select an objective"),
	requirements: stringType().trim().max(750, "Please keep this under 750 characters")
});
var contactSchema = objectType({
	name: stringType().trim().min(2, "Enter your name").max(100, "Name is too long"),
	company: stringType().trim().max(120, "Company name is too long"),
	phone: stringType().trim().regex(/^\+?[0-9][0-9\s()-]{7,18}$/, "Enter a valid phone number"),
	email: stringType().trim().email("Enter a valid email address").max(255, "Email is too long"),
	consent: literalType(true, { errorMap: () => ({ message: "Please agree before submitting" }) })
});
var initialForm = {
	location: "",
	budget: "",
	duration: "",
	objective: "",
	requirements: "",
	name: "",
	company: "",
	phone: "",
	email: "",
	consent: false
};
function errorsFrom(result) {
	if (result.success) return {};
	return Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
}
function FieldError({ message }) {
	return message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm font-medium text-primary",
		role: "alert",
		children: message
	}) : null;
}
function UpcomingToolExperience({ kind }) {
	const config = configs[kind];
	const Icon = config.icon;
	const [step, setStep] = (0, import_react.useState)(1);
	const [form, setForm] = (0, import_react.useState)(initialForm);
	const [errors, setErrors] = (0, import_react.useState)({});
	const update = (key, value) => {
		setForm((current) => ({
			...current,
			[key]: value
		}));
		setErrors((current) => ({
			...current,
			[key]: void 0
		}));
	};
	const continueToContact = () => {
		const result = campaignSchema.safeParse(form);
		if (!result.success) {
			setErrors(errorsFrom(result));
			return;
		}
		setErrors({});
		setStep(2);
		window.setTimeout(() => document.getElementById("enquiry-form")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		}), 0);
	};
	const handleSubmit = (event) => {
		event.preventDefault();
		const campaignResult = campaignSchema.safeParse(form);
		const contactResult = contactSchema.safeParse(form);
		if (!campaignResult.success || !contactResult.success) {
			setErrors({
				...errorsFrom(campaignResult),
				...errorsFrom(contactResult)
			});
			if (!campaignResult.success) setStep(1);
			return;
		}
		const lines = [
			`Hi SmartAds, I would like to request a ${config.previewTitle} plan.`,
			"",
			`Name: ${form.name.trim()}`,
			`Company: ${form.company.trim() || "Not provided"}`,
			`Phone: ${form.phone.trim()}`,
			`Email: ${form.email.trim()}`,
			`Target location: ${form.location.trim()}`,
			`Estimated budget: ${form.budget}`,
			`Duration: ${form.duration}`,
			`${config.objectiveLabel}: ${form.objective}`,
			`Additional requirements: ${form.requirements.trim() || "None"}`
		];
		window.open(`https://wa.me/919004001000?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-b border-border bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-[1.05fr_0.95fr] md:py-16 lg:gap-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase text-smartads-blue-dark",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary" }),
								" ",
								config.eyebrow
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "max-w-3xl text-4xl leading-tight md:text-6xl",
							children: config.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-lg leading-8 text-foreground/75",
							children: config.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								onClick: () => document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" }),
								children: [
									config.cta,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "lg",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#preview",
									children: "See a sample"
								})
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-lg border border-border bg-card shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: config.image,
							alt: config.imageAlt,
							className: "aspect-[4/3] w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-x-0 bottom-0 bg-background/95 p-4 backdrop-blur-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-foreground",
								children: "Personalised by our media planning team"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "A useful alternative while the self-serve tool is being prepared."
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-b border-border bg-background py-14 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mono-label mb-3 text-primary",
							children: "Prepared for your brief"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl md:text-4xl",
							children: "What you’ll receive"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl leading-7 text-muted-foreground",
							children: "Share a few details and our specialists will shape a practical starting point around your market and budget."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1",
							children: config.benefits.map((benefit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-6 w-6 shrink-0 place-items-center rounded-full bg-smartads-blue-soft text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" })
								}), benefit]
							}, benefit))
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "preview",
						className: "scroll-mt-24 overflow-hidden rounded-lg border border-border bg-card shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-smartads-blue-soft px-5 py-4 md:px-7",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold uppercase text-foreground",
										children: config.previewTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: config.previewSubtitle
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary",
									children: "Preview"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-0 md:grid-cols-[0.9fr_1.1fr]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-b border-border p-5 md:border-b-0 md:border-r md:p-7",
									children: config.previewRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-3 last:border-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-muted-foreground",
											children: row.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold",
											children: row.value
										})]
									}, row.label))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 md:p-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-6 flex h-28 items-end gap-3",
										"aria-label": "Sample performance chart",
										children: [
											44,
											68,
											55,
											82,
											72,
											94
										].map((height, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-full flex-1 items-end rounded-sm bg-smartads-blue-soft",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-full rounded-sm bg-smartads-blue-dark",
												style: { height: `${height}%` }
											})
										}, height + index))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
										children: config.stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-t-2 border-primary pt-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-lg font-bold text-foreground md:text-xl",
												children: stat.value
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-1 text-xs leading-4 text-muted-foreground",
												children: stat.label
											})]
										}, stat.label))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-t border-border bg-muted px-5 py-4 text-center text-sm font-medium md:px-7",
								children: "Your plan could look like this — tailored to your actual requirements."
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-smartads-blue-soft py-14 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-2xl text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mono-label mb-3 text-primary",
							children: "A simple expert-led process"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl md:text-4xl",
							children: "Why request it now?"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4",
						children: [
							{
								icon: Lightbulb,
								number: "01",
								title: "Understand",
								text: "Share your campaign requirements."
							},
							{
								icon: Search,
								number: "02",
								title: "Analyse",
								text: "We review your market, audience and budget."
							},
							{
								icon: Sparkles,
								number: "03",
								title: "Recommend",
								text: "We prepare relevant opportunities and estimates."
							},
							{
								icon: Clock3,
								number: "04",
								title: "Connect",
								text: "Our media team gets in touch with you."
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-card p-6 md:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-muted-foreground",
										children: item.number
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-8 text-lg",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-6 text-muted-foreground",
									children: item.text
								})
							]
						}, item.number))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "enquiry-form",
				className: "scroll-mt-24 border-t border-border bg-background py-14 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mono-label mb-3 text-primary",
							children: "Get your insights now"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl md:text-4xl",
							children: "Tell us about your requirements"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 leading-7 text-muted-foreground",
							children: "Two short steps are all we need to understand your brief and connect you with the right specialist."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex items-start gap-3 border-t border-border pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-5 w-5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-6 text-muted-foreground",
								children: "Serving campaign requirements across India with location-specific media recommendations."
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						className: "rounded-lg border border-border bg-card p-5 shadow-sm md:p-8",
						noValidate: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-8 flex items-center gap-3",
							"aria-label": `Step ${step} of 2`,
							children: [1, 2].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${step >= number ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
										children: step > number ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : number
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold uppercase text-foreground",
											children: number === 1 ? "Campaign" : "Contact"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "hidden text-xs text-muted-foreground sm:block",
											children: number === 1 ? "Your brief" : "Your details"
										})]
									}),
									number === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `ml-auto h-px flex-1 ${step === 2 ? "bg-primary" : "bg-border"}` })
								]
							}, number))
						}), step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl",
									children: "What are you planning?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "Tell us enough to make our first conversation useful."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-5 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `${kind}-location`,
													children: "Target location *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: `${kind}-location`,
													value: form.location,
													onChange: (event) => update("location", event.target.value),
													placeholder: "City, state or pan India",
													maxLength: 100,
													"aria-invalid": Boolean(errors.location)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.location })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Estimated budget *" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: form.budget,
													onValueChange: (value) => update("budget", value),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "h-10",
														"aria-invalid": Boolean(errors.budget),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select a range" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Under ₹2 lakh",
															children: "Under ₹2 lakh"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "₹2–5 lakh",
															children: "₹2–5 lakh"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "₹5–10 lakh",
															children: "₹5–10 lakh"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "₹10–25 lakh",
															children: "₹10–25 lakh"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "₹25 lakh+",
															children: "₹25 lakh+"
														})
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.budget })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign duration *" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: form.duration,
													onValueChange: (value) => update("duration", value),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "h-10",
														"aria-invalid": Boolean(errors.duration),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select duration" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Up to 2 weeks",
															children: "Up to 2 weeks"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "1 month",
															children: "1 month"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "2–3 months",
															children: "2–3 months"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "3–6 months",
															children: "3–6 months"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Ongoing",
															children: "Ongoing"
														})
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.duration })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [config.objectiveLabel, " *"] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: form.objective,
													onValueChange: (value) => update("objective", value),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "h-10",
														"aria-invalid": Boolean(errors.objective),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select objective" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: config.objectives.map((objective) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: objective,
														children: objective
													}, objective)) })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.objective })
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: `${kind}-requirements`,
											children: "Additional requirements"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: `${kind}-requirements`,
											value: form.requirements,
											onChange: (event) => update("requirements", event.target.value),
											placeholder: "Tell us about your audience, competitors, timing or expected outcomes",
											maxLength: 750,
											className: "min-h-24"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.requirements }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-auto text-xs text-muted-foreground",
												children: [form.requirements.length, "/750"]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "lg",
										onClick: continueToContact,
										children: ["Continue ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl",
									children: "How can we reach you?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "A SmartAds specialist will use these details only for this enquiry."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-5 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `${kind}-name`,
													children: "Name *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: `${kind}-name`,
													value: form.name,
													onChange: (event) => update("name", event.target.value),
													autoComplete: "name",
													placeholder: "Your full name",
													maxLength: 100,
													"aria-invalid": Boolean(errors.name)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.name })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `${kind}-company`,
													children: "Company"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: `${kind}-company`,
													value: form.company,
													onChange: (event) => update("company", event.target.value),
													autoComplete: "organization",
													placeholder: "Company name",
													maxLength: 120,
													"aria-invalid": Boolean(errors.company)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.company })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `${kind}-phone`,
													children: "Phone *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: `${kind}-phone`,
													type: "tel",
													value: form.phone,
													onChange: (event) => update("phone", event.target.value),
													autoComplete: "tel",
													placeholder: "+91 98765 43210",
													maxLength: 20,
													"aria-invalid": Boolean(errors.phone)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.phone })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `${kind}-email`,
													children: "Email *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: `${kind}-email`,
													type: "email",
													value: form.email,
													onChange: (event) => update("email", event.target.value),
													autoComplete: "email",
													placeholder: "you@company.com",
													maxLength: 255,
													"aria-invalid": Boolean(errors.email)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.email })
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											id: `${kind}-consent`,
											checked: form.consent,
											onCheckedChange: (checked) => update("consent", checked === true),
											"aria-invalid": Boolean(errors.consent)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: `${kind}-consent`,
											className: "cursor-pointer text-sm font-normal leading-5",
											children: "I agree to be contacted regarding my enquiry."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldError, { message: errors.consent })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col-reverse gap-3 sm:flex-row sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "lg",
										onClick: () => setStep(1),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {}), " Back"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										size: "lg",
										children: [
											config.cta,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
										]
									})]
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-border bg-muted py-8 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), " Back to All Tools"]
					})
				})
			})
		]
	});
}
//#endregion
export { UpcomingToolExperience as t };
