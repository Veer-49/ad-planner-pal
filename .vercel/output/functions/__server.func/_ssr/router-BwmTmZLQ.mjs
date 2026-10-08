import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BwmTmZLQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C95GemgX.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "rounded-md border px-4 py-2 text-sm",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "SmartAds Tools — Media Planning & Campaign Tools" },
			{
				name: "description",
				content: "Free media planning and campaign tools by SmartAds — CTV, Radio, Newspaper, DOOH, Programmatic, TV, Influencer, IPL and more."
			},
			{
				name: "author",
				content: "SmartAds"
			},
			{
				property: "og:title",
				content: "SmartAds Tools — Media Planning & Campaign Tools"
			},
			{
				property: "og:description",
				content: "Comprehensive suite of advertising planning tools."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/Samrtads.png",
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$11 = () => import("./routes-DcKaaGPA.mjs");
var Route$11 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "smartads/lab — Media Planning Systems" },
		{
			name: "description",
			content: "Precision media planning tools by SmartAds: CTV, Radio, Newspaper, DOOH, Programmatic, TV, Influencer, IPL and more."
		},
		{
			property: "og:title",
			content: "smartads/lab — Media Planning Systems"
		},
		{
			property: "og:description",
			content: "A precision toolkit for planning, pricing and pacing campaigns across every Indian channel."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./budget-estimator-DXJqYACJ.mjs");
var Route$10 = createFileRoute("/budget-estimator")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "Budget Estimator — SmartAds Tools" },
		{
			name: "description",
			content: "Calculate optimal budget allocation across different media channels."
		},
		{
			property: "og:title",
			content: "Budget Estimator — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Calculate optimal budget allocation across different media channels."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./competition-benchmarking-BsQFGnHi.mjs");
var Route$9 = createFileRoute("/competition-benchmarking")({
	head: () => ({ meta: [
		{ title: "Competition Benchmarking — SmartAds Tools" },
		{
			name: "description",
			content: "Understand your competitive media landscape, market position and growth opportunities."
		},
		{
			property: "og:title",
			content: "Competition Benchmarking — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Understand your competitive media landscape, market position and growth opportunities."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./ctv-planner-CkmMICu5.mjs");
var Route$8 = createFileRoute("/ctv-planner")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "CTV Planner — SmartAds Tools" },
		{
			name: "description",
			content: "Plan Your Connected TV Advertising Campaign with SmartAds. Create interactive, highly targeted CTV ad campaigns across India's 300+ million connected TV audience."
		},
		{
			property: "og:title",
			content: "CTV Planner — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Plan Your Connected TV Advertising Campaign with SmartAds. Create interactive, highly targeted CTV ad campaigns across India's 300+ million connected TV audience."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./dooh-planner-SSle4X8V.mjs");
var Route$7 = createFileRoute("/dooh-planner")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "DOOH Planner — SmartAds Tools" },
		{
			name: "description",
			content: "Plan & Estimate Your DOOH Campaign in Minutes. SmartAds DOOH Planner lets you target by city, venue, screen type, and more."
		},
		{
			property: "og:title",
			content: "DOOH Planner — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Plan & Estimate Your DOOH Campaign in Minutes. SmartAds DOOH Planner lets you target by city, venue, screen type, and more."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./influencer-planner-CgqYrlqT.mjs");
var Route$6 = createFileRoute("/influencer-planner")({
	head: () => ({ meta: [
		{ title: "Influencer Tool — SmartAds Tools" },
		{
			name: "description",
			content: "Plan your next influencer campaign with tailored creator, reach and budget recommendations."
		},
		{
			property: "og:title",
			content: "Influencer Tool — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Plan your next influencer campaign with tailored creator, reach and budget recommendations."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./ipl-budget-estimator-t24TyACe.mjs");
var Route$5 = createFileRoute("/ipl-budget-estimator")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "IPL Budget Estimator — SmartAds Tools" },
		{
			name: "description",
			content: "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates."
		},
		{
			property: "og:title",
			content: "IPL Budget Estimator — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./mash-insights-BsW72cFB.mjs");
var Route$4 = createFileRoute("/mash-insights")({
	head: () => ({ meta: [
		{ title: "MASH Insights — SmartAds Tools" },
		{
			name: "description",
			content: "Turn market and audience data into actionable media and campaign insights."
		},
		{
			property: "og:title",
			content: "MASH Insights — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Turn market and audience data into actionable media and campaign insights."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./newspaper-planner-Bh06JMKI.mjs");
var Route$3 = createFileRoute("/newspaper-planner")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "Newspaper Planner — SmartAds Tools" },
		{
			name: "description",
			content: "Plan newspaper advertising campaigns with instant rate estimates and expert guidance."
		},
		{
			property: "og:title",
			content: "Newspaper Planner — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Plan newspaper advertising campaigns with instant rate estimates and expert guidance."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./programmatic-planner-DtyArQjW.mjs");
var Route$2 = createFileRoute("/programmatic-planner")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "Programmatic Planner — SmartAds Tools" },
		{
			name: "description",
			content: "AI-powered programmatic media planning with data-driven insights for omnichannel campaigns."
		},
		{
			property: "og:title",
			content: "Programmatic Planner — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "AI-powered programmatic media planning with data-driven insights for omnichannel campaigns."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./radio-planner-B6R0Cpvm.mjs");
var Route$1 = createFileRoute("/radio-planner")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "Radio Planner — SmartAds Tools" },
		{
			name: "description",
			content: "Plan optimized radio campaigns in minutes, powered by AI and industry experts."
		},
		{
			property: "og:title",
			content: "Radio Planner — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Plan optimized radio campaigns in minutes, powered by AI and industry experts."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./tv-planner-BH68bMEB.mjs");
var Route = createFileRoute("/tv-planner")({
	head: () => ({ meta: [
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{ title: "TV Advertising Tool — SmartAds Tools" },
		{
			name: "description",
			content: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide."
		},
		{
			property: "og:title",
			content: "TV Advertising Tool — SmartAds Tools"
		},
		{
			property: "og:description",
			content: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$11.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$12
	}),
	BudgetEstimatorRoute: Route$10.update({
		id: "/budget-estimator",
		path: "/budget-estimator",
		getParentRoute: () => Route$12
	}),
	CompetitionBenchmarkingRoute: Route$9.update({
		id: "/competition-benchmarking",
		path: "/competition-benchmarking",
		getParentRoute: () => Route$12
	}),
	CtvPlannerRoute: Route$8.update({
		id: "/ctv-planner",
		path: "/ctv-planner",
		getParentRoute: () => Route$12
	}),
	DoohPlannerRoute: Route$7.update({
		id: "/dooh-planner",
		path: "/dooh-planner",
		getParentRoute: () => Route$12
	}),
	InfluencerPlannerRoute: Route$6.update({
		id: "/influencer-planner",
		path: "/influencer-planner",
		getParentRoute: () => Route$12
	}),
	IplBudgetEstimatorRoute: Route$5.update({
		id: "/ipl-budget-estimator",
		path: "/ipl-budget-estimator",
		getParentRoute: () => Route$12
	}),
	MashInsightsRoute: Route$4.update({
		id: "/mash-insights",
		path: "/mash-insights",
		getParentRoute: () => Route$12
	}),
	NewspaperPlannerRoute: Route$3.update({
		id: "/newspaper-planner",
		path: "/newspaper-planner",
		getParentRoute: () => Route$12
	}),
	ProgrammaticPlannerRoute: Route$2.update({
		id: "/programmatic-planner",
		path: "/programmatic-planner",
		getParentRoute: () => Route$12
	}),
	RadioPlannerRoute: Route$1.update({
		id: "/radio-planner",
		path: "/radio-planner",
		getParentRoute: () => Route$12
	}),
	TvPlannerRoute: Route.update({
		id: "/tv-planner",
		path: "/tv-planner",
		getParentRoute: () => Route$12
	})
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
