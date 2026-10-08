import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Globe, F as CircleQuestionMark, H as ChartColumn, K as Brain, N as Clock, O as FileText, V as Check, _ as Play, a as User, b as Monitor, c as TrendingUp, r as Volume2, t as Zap, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { t as Slider } from "./slider-DbrOXXIZ.mjs";
import { t as Checkbox } from "./checkbox-32OkztLi.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-ul-8h5_d.mjs";
import { t as Separator } from "./separator-B1noE-GR.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-D7TyWdOb.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-CN6bgZ7I.mjs";
import { t as Badge } from "./badge-BQy8t27D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/programmatic-planner-Cn_r085w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_programmatic_default = "/assets/tool-programmatic-DMNkHI2O.jpg";
var channels = [
	{
		id: "display",
		name: "Display",
		icon: Monitor,
		description: "Banner and rich media ads"
	},
	{
		id: "video",
		name: "Video",
		icon: Play,
		description: "Video advertising across platforms"
	},
	{
		id: "native",
		name: "Native",
		icon: FileText,
		description: "Seamlessly integrated content"
	},
	{
		id: "audio",
		name: "Audio",
		icon: Volume2,
		description: "Digital audio and podcast ads"
	}
];
var cpmRates = {
	"Mumbai": {
		display: 180,
		video: 500,
		native: 250,
		audio: 350
	},
	"Delhi": {
		display: 180,
		video: 500,
		native: 250,
		audio: 350
	},
	"Bangalore": {
		display: 170,
		video: 475,
		native: 240,
		audio: 325
	},
	"Chennai": {
		display: 150,
		video: 400,
		native: 220,
		audio: 300
	},
	"Kolkata": {
		display: 140,
		video: 350,
		native: 200,
		audio: 275
	},
	"Hyderabad": {
		display: 150,
		video: 400,
		native: 220,
		audio: 300
	},
	"Pune": {
		display: 140,
		video: 350,
		native: 200,
		audio: 275
	},
	"Ahmedabad": {
		display: 130,
		video: 325,
		native: 180,
		audio: 250
	},
	"Jaipur": {
		display: 120,
		video: 300,
		native: 170,
		audio: 225
	},
	"Lucknow": {
		display: 120,
		video: 300,
		native: 170,
		audio: 225
	}
};
var articles = [
	{
		level: "Beginner",
		featured: true,
		title: "Understanding Programmatic Advertising: The Basics",
		description: "A comprehensive guide to programmatic advertising fundamentals, DSPs, SSPs, and how automated buying works.",
		readTime: "8 min read"
	},
	{
		level: "Intermediate",
		featured: false,
		title: "DSP vs SSP: What's the Difference?",
		description: "Learn the key differences between Demand-Side Platforms and Supply-Side Platforms in programmatic advertising.",
		readTime: "6 min read"
	},
	{
		level: "Advanced",
		featured: true,
		title: "How to Optimize Your Programmatic Budget",
		description: "Advanced strategies for budget allocation, bid optimization, and maximizing ROI in programmatic campaigns.",
		readTime: "12 min read"
	},
	{
		level: "Intermediate",
		featured: false,
		title: "Avoiding Common Targeting Mistakes in Programmatic",
		description: "Common pitfalls in programmatic targeting and how to avoid them for better campaign performance.",
		readTime: "7 min read"
	}
];
function ProgrammaticPlanner() {
	(0, import_react.useEffect)(() => {
		const style = document.createElement("style");
		style.textContent = `
      ::-webkit-scrollbar {
        width: 0px;
        background: transparent;
      }
      body {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `;
		document.head.appendChild(style);
		return () => {
			document.head.removeChild(style);
		};
	}, []);
	const [formData, setFormData] = (0, import_react.useState)({
		fullName: "",
		email: "",
		phone: "",
		company: "",
		selectedChannels: [],
		location: "",
		duration: "",
		budget: [5e5],
		ageGroup: "",
		gender: "",
		interests: [],
		contextualKeywords: "",
		audienceSegments: []
	});
	const [showResults, setShowResults] = (0, import_react.useState)(false);
	const [results, setResults] = (0, import_react.useState)(null);
	const handleInterestToggle = (interest) => {
		setFormData((prev) => ({
			...prev,
			interests: prev.interests.includes(interest) ? prev.interests.filter((i) => i !== interest) : [...prev.interests, interest]
		}));
	};
	const handleSegmentToggle = (segment) => {
		setFormData((prev) => ({
			...prev,
			audienceSegments: prev.audienceSegments.includes(segment) ? prev.audienceSegments.filter((s) => s !== segment) : [...prev.audienceSegments, segment]
		}));
	};
	const calculateEstimates = (0, import_react.useMemo)(() => {
		if (!formData.selectedChannels[0] || !formData.location || formData.audienceSegments.length === 0) return null;
		const totalBudget = formData.budget[0];
		const channel = formData.selectedChannels[0];
		const weeklyCPM = cpmRates[formData.location]?.[channel] || 0;
		if (weeklyCPM === 0) return null;
		let durationWeeks = 1;
		if (formData.duration.includes("week")) durationWeeks = parseInt(formData.duration) || 1;
		else if (formData.duration.includes("month")) durationWeeks = (parseInt(formData.duration) || 1) * 4;
		let ageMultiplier = 1;
		if (formData.ageGroup === "18-24") ageMultiplier = .9;
		else if (formData.ageGroup === "25-34") ageMultiplier = 1.1;
		else if (formData.ageGroup === "35-44") ageMultiplier = 1;
		else if (formData.ageGroup === "45-54") ageMultiplier = .95;
		else if (formData.ageGroup === "55+") ageMultiplier = .85;
		let genderMultiplier = 1;
		if (formData.gender === "female") genderMultiplier = 1.05;
		else if (formData.gender === "male") genderMultiplier = .95;
		let interestsMultiplier = 1;
		if (formData.interests.includes("Finance")) interestsMultiplier += .15;
		if (formData.interests.includes("Technology")) interestsMultiplier += .1;
		if (formData.interests.includes("Health")) interestsMultiplier += .05;
		if (formData.interests.includes("Education")) interestsMultiplier += .08;
		if (formData.interests.includes("Travel")) interestsMultiplier += .12;
		if (formData.interests.includes("Sports")) interestsMultiplier += .07;
		if (formData.interests.includes("Entertainment")) interestsMultiplier += .06;
		if (formData.interests.includes("Food")) interestsMultiplier += .04;
		let keywordsMultiplier = 1;
		if (formData.contextualKeywords.toLowerCase().includes("finance") || formData.contextualKeywords.toLowerCase().includes("investment") || formData.contextualKeywords.toLowerCase().includes("banking")) keywordsMultiplier += .15;
		if (formData.contextualKeywords.toLowerCase().includes("technology") || formData.contextualKeywords.toLowerCase().includes("tech")) keywordsMultiplier += .1;
		if (formData.contextualKeywords.toLowerCase().includes("health") || formData.contextualKeywords.toLowerCase().includes("medical")) keywordsMultiplier += .08;
		const totalCPM = weeklyCPM * durationWeeks * ageMultiplier * genderMultiplier * interestsMultiplier * keywordsMultiplier;
		const totalImpressions = totalBudget * 1e3 / totalCPM;
		const totalReach = Math.floor(totalImpressions / 3);
		let estimatedCTR = .5;
		if (formData.audienceSegments.includes("Young adults (18-34)")) estimatedCTR += .3;
		if (formData.audienceSegments.includes("Tech enthusiasts")) estimatedCTR += .2;
		if (formData.audienceSegments.includes("Business decision makers")) estimatedCTR -= .1;
		if (formData.interests.includes("Technology")) estimatedCTR += .15;
		if (formData.interests.includes("Finance")) estimatedCTR += .1;
		if (formData.interests.includes("Sports")) estimatedCTR += .05;
		estimatedCTR = Math.max(.3, Math.min(3, estimatedCTR));
		const totalClicks = Math.floor(totalImpressions * (estimatedCTR / 100));
		const conversionRate = 2;
		const totalConversions = Math.floor(totalClicks * (conversionRate / 100));
		return {
			totalImpressions,
			totalReach,
			avgCPM: totalCPM,
			channelBreakdown: [{
				channel,
				cpm: totalCPM,
				impressions: totalImpressions,
				reach: totalReach,
				percentage: 100,
				ctr: estimatedCTR,
				conversionRate,
				estimatedClicks: totalClicks,
				estimatedConversions: totalConversions
			}],
			estimatedCTR,
			totalClicks,
			totalConversions
		};
	}, [
		formData,
		formData.selectedChannels,
		formData.location,
		formData.duration,
		formData.budget,
		formData.audienceSegments,
		formData.ageGroup,
		formData.gender,
		formData.interests,
		formData.contextualKeywords
	]);
	const handleGeneratePlan = () => {
		const estimates = calculateEstimates;
		if (estimates) {
			setResults(estimates);
			setShowResults(true);
		}
	};
	const formatBudget = (value) => {
		if (value >= 1e7) return `₹${(value / 1e7).toFixed(2)}Cr`;
		if (value >= 1e5) return `₹${(value / 1e5).toFixed(2)}L`;
		return `₹${value.toLocaleString("en-IN")}`;
	};
	const formatNumber = (num) => {
		if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
		else if (num >= 1e3) return (num / 1e3).toFixed(1) + "K";
		return num.toString();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full py-8 md:py-12 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 gap-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "mb-4 bg-primary/10 text-primary border-primary/20",
								children: "AI-Powered"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6",
								children: "Programmatic Media Planning"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-6",
								children: "Plan smarter, reach wider—Optimize your omnichannel campaigns with data-driven insights."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "lg",
									onClick: () => document.getElementById("campaign-config")?.scrollIntoView({ behavior: "smooth" }),
									children: "Start Your Programmatic Plan"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "lg",
									variant: "outline",
									children: "View Sample Report"
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_programmatic_default,
								alt: "Programmatic Planning Tool",
								className: "rounded-lg shadow-lg max-w-full h-auto"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-6xl mx-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
						children: [
							{
								title: "AI-Powered Optimization",
								desc: "Automated bid optimization for maximum ROI",
								icon: Brain
							},
							{
								title: "Real-Time Analytics",
								desc: "Track performance with live dashboards",
								icon: ChartColumn
							},
							{
								title: "Multi-Channel Reach",
								desc: "Display, video, native, and audio ads",
								icon: Target
							},
							{
								title: "Smart Targeting",
								desc: "Precise audience segmentation",
								icon: Zap
							}
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-white hover:shadow-lg transition-all duration-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-6 w-6 text-primary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: item.desc
									})
								]
							})
						}, index))
					})
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "How Programmatic Planning Works"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Plan your programmatic campaign in minutes with AI-powered recommendations"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
						children: [
							{
								step: 1,
								title: "Fill Details",
								desc: "Enter your contact information to get started with the programmatic campaign planning process.",
								icon: User
							},
							{
								step: 2,
								title: "Select Channels",
								desc: "Choose programmatic channels like display, video, native, and audio for your campaign.",
								icon: Target
							},
							{
								step: 3,
								title: "Audience & Budget",
								desc: "Set campaign budget, target audience demographics, and campaign objectives.",
								icon: Clock
							},
							{
								step: 4,
								title: "Submit & Get Estimates",
								desc: "Submit your requirements and receive instant cost estimates and campaign projections.",
								icon: ChartColumn
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-8 w-8 text-primary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm font-semibold text-primary mb-2",
									children: ["Step ", item.step]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-2",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: item.desc
								})
							]
						}, item.step))
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "campaign-config",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl tracking-tight text-foreground mb-4",
								children: "Design Your Programmatic Campaign"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-2xl mx-auto",
								children: "Configure your campaign parameters for AI-powered optimization and forecasting."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "max-w-6xl mx-auto bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Campaign Configuration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Set up your programmatic advertising campaign parameters" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "space-y-4 p-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										handleGeneratePlan();
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-base font-semibold mb-2 block",
												children: "Contact Information"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-3",
												children: "Enter your details to get started"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid md:grid-cols-2 gap-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "fullName",
														children: "Full Name *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "fullName",
														placeholder: "Your full name",
														value: formData.fullName,
														onChange: (e) => setFormData({
															...formData,
															fullName: e.target.value
														}),
														required: true
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "email",
														children: "Email Address *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "email",
														type: "email",
														placeholder: "Your work email",
														value: formData.email,
														onChange: (e) => setFormData({
															...formData,
															email: e.target.value
														}),
														required: true
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "phone",
														children: "Phone Number *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium",
															children: "+91"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "phone",
															placeholder: "Enter 10-digit phone number",
															value: formData.phone,
															onChange: (e) => {
																const value = e.target.value.replace(/\D/g, "").slice(0, 10);
																setFormData({
																	...formData,
																	phone: value
																});
															},
															required: true,
															className: "rounded-l-none",
															maxLength: 10
														})]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "company",
														children: "Company Name (Optional)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "company",
														placeholder: "Enter company name (optional)",
														value: formData.company,
														onChange: (e) => setFormData({
															...formData,
															company: e.target.value
														})
													})] })
												]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Select Channel *" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.selectedChannels[0] || "",
													onValueChange: (value) => setFormData((prev) => ({
														...prev,
														selectedChannels: [value]
													})),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select programmatic channel" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: channels.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: channel.id,
														children: channel.name
													}, channel.id)) })]
												}),
												formData.selectedChannels[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mt-2",
													children: channels.find((c) => c.id === formData.selectedChannels[0])?.description
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Location *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.location,
												onValueChange: (value) => setFormData((prev) => ({
													...prev,
													location: value
												})),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select target location" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Mumbai",
														children: "Mumbai"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Delhi",
														children: "Delhi"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Bangalore",
														children: "Bangalore"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Chennai",
														children: "Chennai"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Kolkata",
														children: "Kolkata"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Hyderabad",
														children: "Hyderabad"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Pune",
														children: "Pune"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Ahmedabad",
														children: "Ahmedabad"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Jaipur",
														children: "Jaipur"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Lucknow",
														children: "Lucknow"
													})
												] })]
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign Duration *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: formData.duration,
											onValueChange: (value) => setFormData((prev) => ({
												...prev,
												duration: value
											})),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select campaign duration" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "1 week",
													children: "1 Week"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "2 weeks",
													children: "2 Weeks"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "1 month",
													children: "1 Month"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "3 months",
													children: "3 Months"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "6 months",
													children: "6 Months"
												})
											] })]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-base font-semibold mb-4 block",
											children: "Total Budget (INR)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
												value: formData.budget,
												onValueChange: (value) => setFormData((prev) => ({
													...prev,
													budget: value
												})),
												max: 5e6,
												step: 5e4,
												className: "py-4"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹50,000" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-2xl font-bold text-foreground",
														children: formatBudget(formData.budget[0])
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹50,00,000" })
												]
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-base font-semibold mb-2 block",
											children: "Audience Targeting"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Age Group" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.ageGroup,
												onValueChange: (value) => setFormData((prev) => ({
													...prev,
													ageGroup: value
												})),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select age group" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "18-24",
														children: "18-24"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "25-34",
														children: "25-34"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "35-44",
														children: "35-44"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "45-54",
														children: "45-54"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "55+",
														children: "55+"
													})
												] })]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Gender" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.gender,
												onValueChange: (value) => setFormData((prev) => ({
													...prev,
													gender: value
												})),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select gender" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "all",
														children: "All"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "male",
														children: "Male"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "female",
														children: "Female"
													})
												] })]
											})] })]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-base font-semibold mb-2 block",
											children: "Interests & Behaviors"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												"Technology",
												"Finance",
												"Sports",
												"Entertainment",
												"Health",
												"Education",
												"Travel",
												"Food"
											].map((interest) => {
												const isSelected = formData.interests.includes(interest);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													variant: isSelected ? "default" : "outline",
													className: `cursor-pointer transition-all ${isSelected ? "bg-primary text-primary-foreground" : "hover:border-primary"}`,
													onClick: () => handleInterestToggle(interest),
													children: [isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 mr-1" }), interest]
												}, interest);
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-base font-semibold mb-2 block",
											children: "Contextual Keywords (optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "e.g., finance, investment, banking",
											value: formData.contextualKeywords,
											onChange: (e) => setFormData((prev) => ({
												...prev,
												contextualKeywords: e.target.value
											}))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-base font-semibold mb-2 block",
											children: "Pre-defined Audience Segments *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid md:grid-cols-2 gap-3",
											children: [
												"High-income professionals",
												"Young adults (18-34)",
												"Business decision makers",
												"Tech enthusiasts",
												"Online shoppers"
											].map((segment) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center space-x-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													id: segment,
													checked: formData.audienceSegments.includes(segment),
													onCheckedChange: () => handleSegmentToggle(segment)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: segment,
													className: "cursor-pointer",
													children: segment
												})]
											}, segment))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "submit",
											size: "lg",
											className: "w-full bg-red-600 hover:bg-red-700 text-white",
											disabled: !formData.selectedChannels[0] || !formData.location || !formData.duration || formData.audienceSegments.length === 0 || !formData.fullName || !formData.email || !formData.phone || formData.phone.length !== 10,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-4 w-4 mr-2" }), "Generate AI-Powered Plan"]
										})
									]
								})
							})]
						}),
						showResults && results && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "max-w-6xl mx-auto mt-8 bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-5 w-5 text-primary" }), "Campaign Estimates"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "AI-powered calculations based on your selected parameters" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-3 gap-6 mb-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center p-4 bg-muted/50 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-3xl font-bold text-primary mb-2",
												children: formatNumber(results.totalImpressions)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground",
												children: "Total Impressions"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center p-4 bg-muted/50 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-3xl font-bold text-primary mb-2",
												children: formatNumber(results.totalReach)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground",
												children: "Estimated Reach"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center p-4 bg-muted/50 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-3xl font-bold text-primary mb-2",
												children: ["₹", results.avgCPM.toFixed(2)]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground",
												children: "Average CPM"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-3 gap-6 mb-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center p-4 bg-muted/50 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-3xl font-bold text-primary mb-2",
												children: [results.estimatedCTR.toFixed(2), "%"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground",
												children: "Est. CTR"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center p-4 bg-muted/50 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-3xl font-bold text-primary mb-2",
												children: formatNumber(results.totalClicks)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground",
												children: "Est. Clicks"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center p-4 bg-muted/50 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-3xl font-bold text-primary mb-2",
												children: formatNumber(results.totalConversions)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground",
												children: "Est. Conversions"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold mb-4",
									children: "Channel Breakdown"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4",
									children: results.channelBreakdown.map((channel, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 border rounded-lg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold capitalize",
												children: channel.channel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												variant: "outline",
												children: [channel.percentage, "%"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 md:grid-cols-4 gap-4 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground",
													children: "CPM"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-medium",
													children: ["₹", channel.cpm.toFixed(2)]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground",
													children: "Impressions"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-medium",
													children: formatNumber(channel.impressions)
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground",
													children: "CTR"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-medium",
													children: [channel.ctr.toFixed(2), "%"]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground",
													children: "Conversions"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-medium",
													children: formatNumber(channel.estimatedConversions)
												})] })
											]
										})]
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-amber-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Note:" }), " These estimates are based on industry benchmarks and historical data. Actual performance may vary based on market conditions, creative quality, and campaign execution."]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex gap-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
										toolType: "programmatic",
										formData: {
											...formData,
											budget: formData.budget[0]
										},
										estimates: results,
										buttonText: "Download PDF",
										size: "lg",
										className: "flex-1"
									})
								})
							] })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Programmatic Advertising Education Hub"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Master programmatic advertising with our comprehensive guides, tips, and resources."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "articles",
						className: "w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "grid w-full max-w-4xl mx-auto grid-cols-1 sm:grid-cols-3 mb-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "articles",
										children: "Articles & Guides"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "tips",
										children: "Practical Tips"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "faqs",
										children: "FAQs & Glossary"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "articles",
								className: "space-y-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: articles.map((article, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
										className: `hover:shadow-lg transition-shadow bg-white ${article.featured ? "border-primary/50" : ""}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 mb-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: article.featured ? "default" : "secondary",
													children: article.level
												}), article.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													className: "bg-yellow-500 text-yellow-900 border-yellow-600",
													children: "Featured"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
												className: "text-xl",
												children: article.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: article.description })
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-sm text-muted-foreground flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), article.readTime]
										}) })]
									}, index))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "tips",
								className: "space-y-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "hover:shadow-lg transition-shadow bg-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center gap-2 mb-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														className: "bg-purple-500 text-purple-900 border-purple-600",
														children: "Creative"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
													className: "text-xl",
													children: "Creative Optimization by Format"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Different ad formats require different creative approaches. Display ads should be visually striking, video ads need compelling opening frames, native ads must blend seamlessly with content." })
											] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "hover:shadow-lg transition-shadow bg-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center gap-2 mb-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														className: "bg-blue-500 text-blue-900 border-blue-600",
														children: "Strategy"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
													className: "text-xl",
													children: "Frequency Capping Best Practices"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Set frequency caps between 3-5 impressions per user per day for brand awareness campaigns, and 1-2 for direct response campaigns to avoid ad fatigue." })
											] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "hover:shadow-lg transition-shadow bg-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center gap-2 mb-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														className: "bg-green-500 text-green-900 border-green-600",
														children: "Bidding"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
													className: "text-xl",
													children: "Bid and CPM Management"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Start with automated bidding, then gradually move to manual bidding as you gather performance data. Monitor CPMs regularly and adjust bids based on performance metrics." })
											] })
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "faqs",
								className: "space-y-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "bg-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
												className: "text-lg flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" }), "What is CPM in programmatic advertising?"]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "CPM (Cost Per Mille) is the cost advertisers pay for 1,000 ad impressions. It's a key metric in programmatic advertising for measuring the cost efficiency of campaigns."
											}) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "bg-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
												className: "text-lg flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" }), "How does real-time bidding (RTB) work?"]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "RTB is an auction-based system where advertisers bid on ad inventory in real-time. When a user visits a webpage, an auction occurs in milliseconds, and the highest bidder's ad is displayed."
											}) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "bg-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
												className: "text-lg flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" }), "What are lookalike audiences?"]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "Lookalike audiences are groups of users who share similar characteristics with your existing customers or target audience, helping you expand reach to potentially interested users."
											}) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "bg-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
												className: "text-lg flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" }), "What is contextual targeting?"]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "Contextual targeting places ads on websites or content that's relevant to your product or service, based on keywords, topics, or content themes rather than user behavior."
											}) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "bg-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
												className: "text-lg flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" }), "How do I measure programmatic campaign success?"]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "Key metrics include CTR (Click-Through Rate), conversion rate, CPM, CPC (Cost Per Click), viewability rate, and overall ROAS (Return on Ad Spend)."
											}) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "bg-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
												className: "text-lg flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" }), "What's the difference between programmatic guaranteed and open auction?"]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "Programmatic guaranteed involves direct deals with publishers at fixed prices, while open auction is real-time bidding where prices fluctuate based on demand and competition."
											}) })]
										})
									]
								})
							})
						]
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-3xl tracking-tight mb-4",
								children: "Want Expert Help?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground max-w-2xl mx-auto",
								children: "Get personalized guidance from our programmatic advertising specialists to maximize your campaign effectiveness"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "10+ Years Experience"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Our team has managed programmatic campaigns since the inception, understanding every nuance of the ecosystem."
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Customized Strategy"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Get tailored recommendations based on your brand, budget, and campaign objectives."
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Direct Media Access"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Leverage our direct relationships with DSPs and publishers across India."
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Negotiated Rates"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Access volume discounts and preferential rates that individual advertisers can't secure."
											})
										]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "p-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-4",
										children: "What You'll Get:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Comprehensive media plan with optimal mix"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Competitive rate negotiations"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Creative strategy recommendations"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Real-time campaign monitoring"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Performance optimization throughout campaign"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Post-campaign analysis and insights"
												})]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col justify-center items-center text-center p-6 bg-white rounded-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-12 w-12 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Expert Consultation"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-4",
												children: "Get personalized guidance from our specialists"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												size: "lg",
												className: "w-full",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "tel:9004001000",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 mr-2" }), "Call 9004001000"]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-3",
												children: "Available 24/7 for immediate assistance"
											})
										]
									})]
								})
							})
						})
					]
				})
			}) })
		]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgrammaticPlanner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
