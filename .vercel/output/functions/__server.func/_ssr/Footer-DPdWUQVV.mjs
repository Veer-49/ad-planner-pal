import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link, p as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Slot, v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { B as ChevronDown, C as MapPin, H as ChartColumn, L as ChevronUp, M as Cpu, S as Menu, V as Check, W as Calculator, Y as ArrowUpRight, a as User, b as Monitor, c as TrendingUp, h as Radio, i as Users, n as X, o as Tv, s as Trophy, v as Phone, w as Mail, x as MonitorPlay, y as Newspaper } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Footer-DPdWUQVV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOOLS = [
	{
		slug: "ctv-planner",
		route: "/ctv-planner",
		name: "CTV Planner",
		description: "Plan and optimize Connected TV advertising campaigns with advanced targeting options.",
		category: "CTV",
		type: "Planner",
		badges: ["Popular", "Featured"],
		icon: Tv
	},
	{
		slug: "radio-planner",
		route: "/radio-planner",
		name: "Radio Planner",
		description: "Create comprehensive radio advertising strategies with reach and frequency analysis.",
		category: "Radio",
		type: "Planner",
		badges: ["Popular"],
		icon: Radio
	},
	{
		slug: "influencer-planner",
		route: "/influencer-planner",
		name: "Influencer Tool",
		description: "Plan and budget influencer marketing campaigns with ROI projections.",
		category: "Influencer",
		type: "Planner",
		badges: ["New"],
		icon: Users
	},
	{
		slug: "mash-insights",
		route: "/mash-insights",
		name: "MASH Insights",
		description: "Comprehensive media analytics suite with advanced insights and data visualization.",
		category: "Analytics",
		type: "Analytics",
		badges: ["Exclusive"],
		icon: ChartColumn
	},
	{
		slug: "competition-benchmarking",
		route: "/competition-benchmarking",
		name: "Competition Benchmarking",
		description: "Analyze competitor strategies and benchmark your advertising performance.",
		category: "Analytics",
		type: "Benchmarking",
		badges: ["New", "Featured"],
		icon: TrendingUp
	},
	{
		slug: "ipl-budget-estimator",
		route: "/ipl-budget-estimator",
		name: "IPL Budget Estimator",
		description: "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates.",
		category: "Campaign",
		type: "Estimator",
		badges: ["Seasonal", "Popular"],
		icon: Trophy
	},
	{
		slug: "budget-estimator",
		route: "/budget-estimator",
		name: "Budget Estimator",
		description: "Calculate optimal budget allocation across different media channels.",
		category: "Budget",
		type: "Estimator",
		badges: ["Popular"],
		icon: Calculator
	},
	{
		slug: "newspaper-planner",
		route: "/newspaper-planner",
		name: "Newspaper Planner",
		description: "Plan newspaper advertising campaigns with instant rate estimates and expert guidance.",
		category: "Print",
		type: "Planner",
		badges: ["New"],
		icon: Newspaper
	},
	{
		slug: "dooh-planner",
		route: "/dooh-planner",
		name: "DOOH Planner",
		description: "Digital Out-of-Home advertising planner for maximum visibility and impact.",
		category: "DOOH",
		type: "Planner",
		badges: ["New"],
		icon: Monitor
	},
	{
		slug: "programmatic-planner",
		route: "/programmatic-planner",
		name: "Programmatic Planner",
		description: "Automated ad buying and optimization for digital programmatic campaigns.",
		category: "Digital",
		type: "Planner",
		badges: ["New"],
		icon: Cpu
	},
	{
		slug: "tv-planner",
		route: "/tv-planner",
		name: "TV Advertising Tool",
		description: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide.",
		category: "TV",
		type: "Planner",
		badges: ["New", "Featured"],
		icon: MonitorPlay
	}
];
Array.from(new Set(TOOLS.map((t) => t.category)));
Array.from(new Set(TOOLS.map((t) => t.type)));
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-4 sm:p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root.displayName;
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex min-h-11 min-w-0 w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:min-w-0 [&>span]:text-left [&>span]:whitespace-normal [&>svg]:shrink-0", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-w-[calc(100vw-2rem)] max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
function ContactForm({ onSubmit, showTitle = true }) {
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		email: "",
		phone: "",
		tool: ""
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		const message = `Hi I am ${formData.name} want to know my estimate of ${formData.tool} please provide me with the detail plan.\n\nDetail\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nTool: ${formData.tool}`;
		const whatsappUrl = `https://wa.me/919004001000?text=${encodeURIComponent(message)}`;
		window.open(whatsappUrl, "_blank");
		if (onSubmit) onSubmit(formData);
		setFormData({
			name: "",
			email: "",
			phone: "",
			tool: ""
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-6",
		onSubmit: handleSubmit,
		children: [
			showTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-3 text-xs font-bold uppercase text-primary",
					children: "Plan with SmartAds"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-4 text-4xl font-bold md:text-5xl",
					children: "Need a bespoke campaign plan?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-lg mb-8",
					children: "Our specialists have shipped 800+ brand campaigns across India. We'll design one for yours."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-2 gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "name",
							children: "Full Name *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "name",
								type: "text",
								placeholder: "Your full name",
								value: formData.name,
								onChange: (e) => setFormData({
									...formData,
									name: e.target.value
								}),
								className: "pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "email",
							children: "Email *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								placeholder: "your@email.com",
								value: formData.email,
								onChange: (e) => setFormData({
									...formData,
									email: e.target.value
								}),
								className: "pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "phone",
							children: "Phone Number *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "phone",
								type: "tel",
								placeholder: "+91 98765 43210",
								value: formData.phone,
								onChange: (e) => setFormData({
									...formData,
									phone: e.target.value
								}),
								className: "pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "tool",
							children: "Tool Interest *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: formData.tool,
							onValueChange: (value) => setFormData({
								...formData,
								tool: value
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select a tool" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Budget Estimator",
									children: "Budget Estimator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "CTV Planner",
									children: "CTV Planner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "DOOH Planner",
									children: "DOOH Planner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "IPL Budget Estimator",
									children: "IPL Budget Estimator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Influencer Planner",
									children: "Influencer Planner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Newspaper Planner",
									children: "Newspaper Planner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Programmatic Planner",
									children: "Programmatic Planner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Radio Planner",
									children: "Radio Planner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "TV Planner",
									children: "TV Planner"
								})
							] })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					className: "inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-smartads-red-dark hover:shadow-md transition-all",
					children: ["Book consultation ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
				})
			})
		]
	});
}
function ContactModal({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		asChild: true,
		children
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
		className: "max-w-2xl max-h-[90vh] overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, { showTitle: false })
	})] });
}
var buttonVariants = cva("inline-flex min-w-0 max-w-full items-center justify-center gap-2 whitespace-normal text-center rounded-full text-sm font-semibold cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-sm hover:bg-smartads-red-dark hover:shadow-md",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:border-primary hover:text-primary",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "min-h-11 px-4 py-2",
			sm: "min-h-9 rounded-md px-3 py-2 text-xs",
			lg: "min-h-11 rounded-md px-5 py-3 sm:px-8",
			icon: "h-11 w-11 shrink-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var PRIMARY_NAV = [
	{
		label: "About",
		href: "https://smartads.in/about-us"
	},
	{
		label: "Services",
		href: "https://smartads.in/services"
	},
	{
		label: "Blog",
		href: "https://smartads.in/blogs"
	},
	{
		label: "Contact",
		href: "https://smartads.in/contact-us"
	}
];
function Header() {
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [toolsOpen, setToolsOpen] = (0, import_react.useState)(false);
	const location = useLocation();
	const currentTool = TOOLS.find((tool) => tool.route === location.pathname || tool.route === location.pathname.replace(/\/$/, ""));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 w-full border-b border-border bg-smartads-blue shadow-sm backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid grid-cols-[minmax(0,1fr)_auto] max-w-7xl items-center gap-3 px-4 py-3 xl:flex xl:gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-col items-start gap-1 xl:shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://smartads.in/",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/smartadslogo.webp",
							alt: "SmartAds",
							className: "h-auto w-40 sm:w-48"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden max-w-full text-xs font-semibold uppercase text-muted-foreground sm:block",
						children: currentTool ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://smartads.in/",
								className: "hover:text-primary",
								children: "SmartAds"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " / " }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "hover:text-primary",
								children: "Tools"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " / " }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: currentTool.name
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://smartads.in/",
								className: "hover:text-primary",
								children: "SmartAds"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " / " }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: "Tools"
							})
						] })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden xl:flex shrink-0 items-center gap-1 text-xs font-semibold uppercase text-foreground/85",
					children: [PRIMARY_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "rounded-full px-3 py-2 hover:bg-secondary/60 hover:text-primary transition-colors",
						children: item.label
					}, item.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						onMouseEnter: () => setToolsOpen(true),
						onMouseLeave: () => setToolsOpen(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "gap-1.5 px-3 uppercase text-xs",
							onClick: () => setToolsOpen(!toolsOpen),
							"aria-expanded": toolsOpen,
							"aria-controls": "desktop-tools-menu",
							onKeyDown: (event) => {
								if (event.key === "Escape") setToolsOpen(false);
							},
							children: ["Tools", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mono-label text-primary",
								children: TOOLS.length.toString().padStart(2, "0")
							})]
						}), toolsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							id: "desktop-tools-menu",
							className: "absolute right-0 top-full pt-3 w-[min(640px,calc(100vw-2rem))]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-1 rounded-lg border border-border bg-card p-3 shadow-md",
								children: TOOLS.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: t.route,
									onClick: () => setToolsOpen(false),
									className: "group/item flex items-start gap-3 rounded-md p-2.5 hover:bg-secondary/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mono-label text-muted-foreground mt-1 w-6 shrink-0",
											children: (i + 1).toString().padStart(2, "0")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, { className: "h-4 w-4 mt-0.5 text-primary shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-medium text-foreground truncate",
												children: t.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mono-label text-muted-foreground mt-0.5",
												children: [
													t.category,
													" · ",
													t.type
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5 mt-1 text-muted-foreground opacity-0 group-hover/item:opacity-100 transition-opacity" })
									]
								}, t.slug))
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex shrink-0 items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+919004001000",
							className: "hidden md:flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "9004001000"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactModal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "hidden sm:inline-flex gap-2",
							children: ["Get Quote", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							className: "xl:hidden",
							onClick: () => setMobileOpen(!mobileOpen),
							"aria-label": "Menu",
							"aria-expanded": mobileOpen,
							"aria-controls": "mobile-navigation",
							children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
						})
					]
				})
			]
		}), mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			id: "mobile-navigation",
			"aria-label": "Mobile navigation",
			className: "xl:hidden border-t border-border bg-card px-4 py-3 space-y-1 max-h-[calc(100dvh-6rem)] overflow-y-auto",
			children: [
				PRIMARY_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.href,
					className: "block rounded-sm p-3 text-sm hover:bg-muted",
					children: item.label
				}, item.label)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 py-2 sm:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+919004001000",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {}), " Call us"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactModal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: ["Get Quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})] }) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pt-3 pb-1 mono-label text-muted-foreground",
					children: "Tools"
				}),
				TOOLS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: t.route,
					className: "flex min-h-11 items-center gap-2 rounded-sm p-3 hover:bg-muted text-sm",
					onClick: () => setMobileOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, { className: "h-4 w-4 text-primary" }), t.name]
				}, t.slug))
			]
		})]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		id: "contact",
		className: "w-full bg-[var(--footer-background)] text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-4 py-8 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-[1.15fr_0.95fr_1.1fr] xl:gap-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 md:pr-6 md:border-r md:border-background/50 xl:pr-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[18px] font-semibold tracking-wide",
								children: "SMART STUDIO"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 mb-3 h-[2px] w-full bg-[#ff1e2d]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-x-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-[6px] text-[14px] leading-[1.45]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/",
											className: "hover:text-[#ff1e2d]",
											children: "Home"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/about-us",
											className: "text-[#ff1e2d] hover:text-[#ff1e2d]",
											children: "About Us"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/our-services",
											className: "hover:text-[#ff1e2d]",
											children: "Our Services"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/testimonials",
											className: "hover:text-[#ff1e2d]",
											children: "Testimonials"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/contact-us",
											className: "hover:text-[#ff1e2d]",
											children: "Contact Us"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/refund-policy",
											className: "hover:text-[#ff1e2d]",
											children: "Refund Policy"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://tools.smartads.in/",
											className: "hover:text-[#ff1e2d]",
											children: "Tools"
										}) })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-[6px] text-[14px] leading-[1.45]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#",
											className: "hover:text-[#ff1e2d]",
											children: "Sitemap"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/faq",
											className: "hover:text-[#ff1e2d]",
											children: "FAQ's"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/terms-condition",
											className: "hover:text-[#ff1e2d]",
											children: "Terms & Conditions"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/privacy-policy",
											className: "hover:text-[#ff1e2d]",
											children: "Privacy Policy"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/blogs",
											className: "hover:text-[#ff1e2d]",
											children: "Blogs"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/services",
											className: "hover:text-[#ff1e2d]",
											children: "Services"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/announcements",
											className: "hover:text-[#ff1e2d]",
											children: "Announcements"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://smartads.in/showcase",
											className: "hover:text-[#ff1e2d]",
											children: "Showcase"
										}) })
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 xl:px-8 xl:border-r xl:border-background/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[18px] font-semibold tracking-wide",
								children: "GET IN TOUCH"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 mb-3 h-[2px] w-[220px] max-w-full bg-[#ff1e2d]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 break-words text-[14px] leading-[1.45]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CALL: +91 900 400 1000" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Landline: +91 22 4567 0088" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Email: support@smartads.in" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-6",
										children: [
											"B-21, Star Trade Center,",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"Chamunda Circle, Borivali (W),",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"Mumbai - 400092, INDIA."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://maps.app.goo.gl/9RgivzEj8sWFoLpq6",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "mt-6 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-[#ff1e2d] hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-[19px] w-[19px] fill-[#ff1e2d] stroke-[#ff1e2d]" }), "OPEN IN GOOGLE MAPS"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 md:col-span-2 xl:col-span-1 xl:pl-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[18px] font-semibold tracking-wide",
								children: "NEWSLETTER SIGNUP"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 mb-3 h-[2px] w-full bg-[#ff1e2d]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "max-w-[420px] text-[15px] font-medium leading-[1.55]",
								children: [
									"By subscribing to our mailing list you will always be",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"update with the latest news from us."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 grid grid-cols-[minmax(0,1fr)_auto] w-full max-w-[420px] gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									placeholder: "your.address@email.com",
									"aria-label": "Newsletter email",
									className: "min-h-11 min-w-0 w-full border border-primary bg-background px-3 text-base text-foreground outline-none placeholder:text-muted-foreground"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									className: "shrink-0 px-3 text-xs",
									children: "JOIN US"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[14px] font-semibold",
								children: "We never spam!"
							})
						]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-4 py-3 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px]",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" SmartAds. All rights reserved."
					]
				})
			})
		})]
	});
}
//#endregion
export { Header as a, Select as c, SelectTrigger as d, SelectValue as f, Footer as i, SelectContent as l, cn as m, ContactForm as n, Input as o, TOOLS as p, ContactModal as r, Label as s, Button as t, SelectItem as u };
