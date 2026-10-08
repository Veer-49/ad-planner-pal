import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Globe, J as Award, N as Clock, V as Check, X as ArrowRight, _ as Play, c as TrendingUp, i as Users, k as Eye, o as Tv, t as Zap, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, i as Footer, t as Button } from "./Footer-DPdWUQVV.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-ul-8h5_d.mjs";
import { t as Badge } from "./badge-BQy8t27D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tv-planner-BoWCcp_b.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_tv_default = "/assets/tool-tv-CShmMMh-.jpg";
function Page() {
	const [selectedAdType, setSelectedAdType] = (0, import_react.useState)("fct");
	const adFormats = [
		{
			id: "fct",
			name: "Video Ad (FCT)",
			category: "Standard",
			duration: "10s - 60s",
			impact: "High (Audio + Video)",
			intrusiveness: "High (Interrupts content)",
			description: "The classic commercial break. Known as Free Commercial Time (FCT). The content stops, and the video ad plays full screen with audio.",
			price: "Starting from ₹50,000 per 30s",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-black rounded-lg overflow-hidden aspect-video",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-white text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tv, { className: "h-16 w-16 mx-auto mb-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-semibold",
								children: "TVC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm opacity-75",
								children: "Full Screen Commercial"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs mt-2 opacity-60",
								children: "(Content Paused)"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-2 left-2 right-2 bg-white/10 backdrop-blur-sm rounded p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-white text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0:15" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 mx-2 bg-white/20 rounded-full h-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white h-1 rounded-full w-1/3" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0:30" })
						]
					})
				})]
			})
		},
		{
			id: "lband",
			name: "L-Band (Two-Part Overlay)",
			category: "Overlay",
			duration: "10s - 15s",
			impact: "High",
			intrusiveness: "Medium",
			description: "An L-shaped graphic that squeezes the live content. It occupies the left and bottom of the screen. Highly visible as it appears during the show.",
			price: "Starting from ₹25,000 per 10s",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-slate-900 rounded-lg overflow-hidden aspect-video",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 text-white text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-red-600 px-3 py-1 rounded text-sm font-bold",
									children: "LIVE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm",
									children: "BREAKING NEWS"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Market hits all-time high as advertising revenue surges..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sports updates: India wins series..." })]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-0 top-0 bottom-6 w-1/4 bg-yellow-500 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-black font-bold text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg",
										children: "YOUR"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg",
										children: "BRAND"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm mt-2",
										children: "Special Offer"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-0 bottom-6 right-0 h-1/4 bg-yellow-500 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-black font-bold text-lg",
								children: "Limited Time - 50% OFF All Products!"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-0 left-0 right-0 bg-red-700 h-6 flex items-center px-2 z-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white font-bold text-xs mr-2",
							children: "BREAKING:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white text-xs",
							children: "Market hits all-time high as advertising revenue surges... Sports updates: India wins series..."
						})]
					})
				]
			})
		},
		{
			id: "aston",
			name: "Aston Band / Strip",
			category: "Overlay",
			duration: "10s - 20s",
			impact: "Medium",
			intrusiveness: "Medium",
			description: "A flash band that appears at the bottom of the screen (typically above the news ticker). Often animated to catch the eye.",
			price: "Starting from ₹15,000 per 10s",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-slate-900 rounded-lg overflow-hidden aspect-video",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-red-600 px-3 py-1 rounded text-sm font-bold",
									children: "LIVE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm",
									children: "BREAKING NEWS"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Market analysis shows positive trends..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Weather updates for major cities..." })]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-8 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 h-12 flex items-center px-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white font-bold",
							children: "FLASH SALE: 50% OFF - Your Brand"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-0 left-0 right-0 bg-black/80 h-6 flex items-center px-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white text-xs",
							children: "Latest updates scroll across the bottom of the screen..."
						})
					})
				]
			})
		},
		{
			id: "scroller",
			name: "Scroller / Ticker Ad",
			category: "Overlay",
			duration: "Continuous",
			impact: "Low",
			intrusiveness: "Low",
			description: "A strip running at the very bottom of the screen. Can be a simple text scroll or a branded strip. Offers high frequency.",
			price: "Starting from ₹10,000 per hour",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-slate-900 rounded-lg overflow-hidden aspect-video",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-red-600 px-3 py-1 rounded text-sm font-bold",
								children: "LIVE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm",
								children: "BREAKING NEWS"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Comprehensive news coverage continues..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Expert analysis on current events..." })]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 h-6 flex items-center px-2 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center animate-marquee",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white font-bold text-xs mr-4 whitespace-nowrap",
								children: "YOUR BRAND:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white text-xs whitespace-nowrap",
								children: "Special promotional message scrolling continuously across the screen with important information..."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white font-bold text-xs mr-4 ml-8 whitespace-nowrap",
								children: "YOUR BRAND:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white text-xs whitespace-nowrap",
								children: "Special promotional message scrolling continuously across the screen with important information..."
							})
						]
					})
				})]
			})
		},
		{
			id: "logo",
			name: "Logo Bug / Channel Identity",
			category: "Branding",
			duration: "Segment / Show",
			impact: "Low",
			intrusiveness: "Very Low",
			description: "A small brand logo placed constantly in a corner of the screen (usually top right or left) during a specific show.",
			price: "Starting from ₹20,000 per show",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-slate-900 rounded-lg overflow-hidden aspect-video",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-red-600 px-3 py-1 rounded text-sm font-bold",
								children: "LIVE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm",
								children: "BREAKING NEWS"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "News content continues uninterrupted..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Brand presence maintained subtly..." })]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-4 right-4 bg-white/90 rounded p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white font-bold text-xs",
							children: "LOGO"
						})
					})
				})]
			})
		},
		{
			id: "laptop",
			name: "Laptop / Property Branding",
			category: "Integration",
			duration: "Show Duration",
			impact: "Medium",
			intrusiveness: "Very Low",
			description: "Stickers or digital logos placed on the physical properties used by news anchors (e.g., laptops, cups, desk panels). Provides subtle, authoritative association.",
			price: "Starting from ₹30,000 per episode",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-gray-900 rounded-lg overflow-hidden aspect-video",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-0 left-0 right-0 bg-gray-800 px-4 py-2 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-red-600 text-white text-xs font-bold px-2 py-1 rounded",
							children: "NEWS CHANNEL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center space-x-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative flex h-2 w-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-red-500" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white text-xs font-bold",
								children: "LIVE"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gray-700 rounded-full flex items-center justify-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-8 w-16 h-16 bg-gray-400 rounded-full" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 w-40 h-40 bg-gray-600 rounded-t-full" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-8 w-32 h-24 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-orange-500 text-white text-sm font-bold px-4 py-2 rounded",
										children: "STICKER"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-0 left-0 right-0 bg-red-600 text-white text-xs px-4 py-2 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "animate-marquee whitespace-nowrap",
							children: "BREAKING: Market hits all-time high as advertising revenue surges... Sports updates: India wins series..."
						})
					})
				]
			})
		},
		{
			id: "teleshopping",
			name: "Teleshopping / Long Form",
			category: "Long Form",
			duration: "10m - 30m",
			impact: "Medium",
			intrusiveness: "Medium",
			description: "Dedicated slots for product demonstrations, often looking like editorial content. Usually played during non-peak hours.",
			price: "Starting from ₹75,000 per 30 minutes",
			visual: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative bg-black rounded-lg overflow-hidden aspect-video",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 bg-gradient-to-br from-gray-900 to-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-red-600 px-3 py-1 rounded text-sm font-bold",
										children: "BREAKING"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-bold",
										children: "NEWS 24"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-gray-800 rounded-lg h-48 flex items-center justify-center mb-4 border-2 border-gray-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-3 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-12 w-12 text-white" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-lg font-bold",
											children: "Product Demo Video"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-bold mb-2",
										children: "Amazing Product Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-gray-300",
										children: "Limited Time Offer - Don't Miss Out!"
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-0 left-0 right-0 bg-gradient-to-r from-red-600 to-orange-600 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white font-bold text-lg",
								children: "CALL NOW"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white text-2xl font-bold",
								children: "50% OFF"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-0 left-0 right-0 bg-black/90 py-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center px-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-red-600 px-2 py-1 rounded text-xs font-bold text-white mr-3",
								children: "BREAKING"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white text-xs",
								children: "Latest news updates scroll across the screen with important information..."
							})]
						})
					})
				]
			})
		}
	];
	const selectedFormat = adFormats.find((format) => format.id === selectedAdType);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full py-16 md:py-24 bg-smartads-blue",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 md:px-6 lg:px-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-12 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6",
										children: "Master Indian TV Advertising Formats"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg text-muted-foreground max-w-3xl mb-8",
										children: "Television in India offers a complex ecosystem of advertising formats beyond the standard commercial. From aggressive \"L-Bands\" to subtle \"Laptop Branding,\" use this interactive guide to visualize and understand every format available."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										className: "gap-2 bg-red-600 hover:bg-red-700 text-white",
										onClick: () => document.getElementById("tv-form")?.scrollIntoView({ behavior: "smooth" }),
										children: ["Explore TV Formats ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: tool_tv_default,
										alt: "TV Advertising Tool",
										className: "rounded-lg shadow-lg max-w-full h-auto"
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 md:px-6 lg:px-8 py-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-7xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center mb-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl tracking-tight",
									children: "Why Choose TV Advertising?"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
								children: [
									{
										title: "Mass Audience Reach",
										desc: "Reach millions of viewers across cities, regions, and diverse audience groups.",
										icon: Users
									},
									{
										title: "High Brand Visibility",
										desc: "Build strong brand awareness through impactful video, sound, and visual storytelling.",
										icon: Eye
									},
									{
										title: "Targeted Advertising",
										desc: "Choose specific channels, programs, time slots, and audience segments to reach relevant viewers.",
										icon: Target
									},
									{
										title: "High Impact & Recall",
										desc: "Combine audio and visuals to create memorable advertisements that strengthen brand recall.",
										icon: TrendingUp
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
							})]
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 md:px-6 lg:px-8 py-8 bg-smartads-blue",
						id: "tv-form",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-7xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl tracking-tight",
									children: "Ad Format Visualizer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground",
									children: "Select an ad type from the list to preview how it appears on a typical Indian News Channel layout"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lg:col-span-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
										className: "pt-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-2",
											children: adFormats.map((format) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: selectedAdType === format.id ? "default" : "outline",
												className: "w-full justify-center h-auto p-3",
												onClick: () => {
													setSelectedAdType(format.id);
													if (window.innerWidth < 1024) document.getElementById("visual-preview")?.scrollIntoView({
														behavior: "smooth",
														block: "start"
													});
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-medium",
														children: format.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														variant: "secondary",
														className: "text-xs mt-1",
														children: format.category
													})]
												})
											}, format.id))
										})
									}) })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lg:col-span-2",
									id: "visual-preview",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-5 w-5" }), selectedFormat?.name]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-4 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											children: selectedFormat?.category
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedFormat?.duration })]
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "relative",
												children: selectedFormat?.visual
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 text-yellow-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium",
															children: "Impact"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: selectedFormat?.impact
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4 text-blue-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium",
															children: "Intrusiveness"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: selectedFormat?.intrusiveness
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "font-medium mb-2",
													children: "Description"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm text-muted-foreground",
													children: [selectedFormat?.description, selectedFormat?.price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block mt-2 font-semibold text-foreground",
														children: selectedFormat.price
													})]
												}),
												selectedFormat?.price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-4 p-3 bg-red-50 border border-red-200 rounded-lg",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-5 h-5 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0 mt-0.5",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-white text-xs font-bold",
																children: "!"
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm font-medium text-red-900",
															children: "Please Note:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-red-700 mt-1",
															children: "The television advertising rates listed are indicative starting rates. Actual rates may vary based on availability, timing, and other factors. For precise pricing, please get in touch with us — we'd love to assist you!"
														})] })]
													})
												})
											] })
										]
									}) })] })
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 md:px-6 lg:px-8 py-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-7xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center mb-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-2xl tracking-tight flex items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-5 w-5" }), "Choosing the Right TV Advertising Format"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full border-collapse border border-primary/20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b bg-primary/5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-4 font-semibold",
												children: "Objective"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-4 font-semibold",
												children: "Recommended Format"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-4 font-semibold",
												children: "Why"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-medium",
													children: "Maximum Reach"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Video Ad (FCT)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Reaches a broad TV audience with strong audio-visual impact"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-medium",
													children: "Brand Awareness"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "L-Band / Aston"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Keeps the brand visible while the program continues"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-medium",
													children: "Product Promotion"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "FCT + L-Band"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Combines storytelling with additional on-screen visibility"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-medium",
													children: "Offers & Announcements"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Scroller / Ticker"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Communicates short promotional messages repeatedly"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-medium",
													children: "Premium Branding"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Logo Bug / Channel Identity"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: "Maintains continuous brand presence during selected programming"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4 font-medium",
												children: "Detailed Product Demo"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4",
												children: "Teleshopping / Long Form"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4",
												children: "Provides more time to explain the product and its benefits"
											})
										] })
									] })]
								})
							})]
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 md:px-6 lg:px-8 py-6 bg-smartads-blue",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-7xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl tracking-tight",
									children: "Comprehensive Ad Type Glossary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground",
									children: "Master all TV advertising formats with detailed specifications and best practices"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
								children: adFormats.map((format) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "hover:shadow-lg transition-all duration-300",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between mb-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold",
													children: format.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "outline",
													className: "text-xs",
													children: format.category
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-4",
												children: format.description
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-xs text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: format.duration })]
											})
										]
									})
								}, format.id))
							})]
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 md:px-6 lg:px-8 py-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-7xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center mb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-3xl tracking-tight mb-4",
										children: "Want Expert Help?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground max-w-2xl mx-auto",
										children: "Get personalized guidance from our TV advertising specialists to maximize your campaign effectiveness"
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
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8 text-primary mb-4" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "font-semibold mb-2",
														children: "10+ Years Experience"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: "Our team has managed TV campaigns since the inception, understanding every nuance of the ecosystem."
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
														children: "Leverage our direct relationships with TV channels and networks across India."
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
