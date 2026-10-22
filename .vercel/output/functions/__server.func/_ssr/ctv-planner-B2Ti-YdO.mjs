import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Globe, H as ChartColumn, J as Award, V as Check, X as ArrowRight, Z as ArrowLeft, _ as Play, b as Monitor, c as TrendingUp, f as Smartphone, h as Radio, i as Users, t as Zap, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { t as Slider } from "./slider-DbrOXXIZ.mjs";
import { t as Checkbox } from "./checkbox-32OkztLi.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-ul-8h5_d.mjs";
import { t as Separator } from "./separator-B1noE-GR.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-grhXyqPA.mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DATgwLk3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ctv-planner-B2Ti-YdO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_ctv_default = "/assets/tool-ctv-JeCD6fEW.jpg";
var cities = [
	"Mumbai",
	"Delhi",
	"Bangalore",
	"Kolkata",
	"Chennai",
	"Hyderabad",
	"Ahmedabad",
	"Surat",
	"Pune"
];
var platforms = [
	"YouTube",
	"JioHotstar",
	"Amazon Prime Video",
	"SonyLIV",
	"ZEE5",
	"MX Player",
	"Airtel Xstream",
	"Tata Play",
	"Samsung TV Plus",
	"LG Channels"
];
var objectives = [
	"Brand Awareness",
	"Reach",
	"Conversions",
	"App Installs",
	"Website Traffic",
	"Lead Generation",
	"Video Views",
	"Engagement"
];
var ageGroups = [
	"18-24",
	"25-34",
	"35-44",
	"45-54",
	"55+"
];
var genders = [
	"All",
	"Male",
	"Female"
];
var durations = [
	"1 Week",
	"2 Weeks",
	"1 Month",
	"3 Months",
	"6 Months"
];
var DURATION_MULTIPLIERS = {
	"1 Week": {
		weeks: 1,
		cpm_adjustment: 1
	},
	"2 Weeks": {
		weeks: 2,
		cpm_adjustment: .95
	},
	"1 Month": {
		weeks: 4,
		cpm_adjustment: .9
	},
	"3 Months": {
		weeks: 12,
		cpm_adjustment: .85
	},
	"6 Months": {
		weeks: 24,
		cpm_adjustment: .8
	}
};
var PLATFORM_COMPLETION_RATES = {
	"YouTube": .9,
	"JioHotstar": .85,
	"Amazon Prime Video": .95,
	"SonyLIV": .88,
	"ZEE5": .87,
	"MX Player": .82,
	"Airtel Xstream": .8,
	"Tata Play": .83,
	"Samsung TV Plus": .78,
	"LG Channels": .75
};
var CTV_RATE_DATA = {
	platform_rates: {
		"Mumbai": {
			"YouTube": {
				cpm: 110,
				impressions_per_week: 909091,
				reach_per_week: 227273
			},
			"JioHotstar": {
				cpm: 120,
				impressions_per_week: 833333,
				reach_per_week: 208333
			},
			"Amazon Prime Video": {
				cpm: 500,
				impressions_per_week: 2e5,
				reach_per_week: 5e4
			},
			"SonyLIV": {
				cpm: 250,
				impressions_per_week: 4e5,
				reach_per_week: 1e5
			},
			"ZEE5": {
				cpm: 351,
				impressions_per_week: 284900,
				reach_per_week: 71225
			},
			"MX Player": {
				cpm: 220,
				impressions_per_week: 454545,
				reach_per_week: 113636
			},
			"Airtel Xstream": {
				cpm: 580,
				impressions_per_week: 172414,
				reach_per_week: 43103
			},
			"Tata Play": {
				cpm: 500,
				impressions_per_week: 2e5,
				reach_per_week: 5e4
			},
			"Samsung TV Plus": {
				cpm: 510,
				impressions_per_week: 196078,
				reach_per_week: 49020
			},
			"LG Channels": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			}
		},
		"Delhi": {
			"YouTube": {
				cpm: 110,
				impressions_per_week: 909091,
				reach_per_week: 227273
			},
			"JioHotstar": {
				cpm: 120,
				impressions_per_week: 833333,
				reach_per_week: 208333
			},
			"Amazon Prime Video": {
				cpm: 500,
				impressions_per_week: 2e5,
				reach_per_week: 5e4
			},
			"SonyLIV": {
				cpm: 250,
				impressions_per_week: 4e5,
				reach_per_week: 1e5
			},
			"ZEE5": {
				cpm: 351,
				impressions_per_week: 284900,
				reach_per_week: 71225
			},
			"MX Player": {
				cpm: 220,
				impressions_per_week: 454545,
				reach_per_week: 113636
			},
			"Airtel Xstream": {
				cpm: 580,
				impressions_per_week: 172414,
				reach_per_week: 43103
			},
			"Tata Play": {
				cpm: 500,
				impressions_per_week: 2e5,
				reach_per_week: 5e4
			},
			"Samsung TV Plus": {
				cpm: 510,
				impressions_per_week: 196078,
				reach_per_week: 49020
			},
			"LG Channels": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			}
		},
		"Bangalore": {
			"YouTube": {
				cpm: 115,
				impressions_per_week: 869565,
				reach_per_week: 217391
			},
			"JioHotstar": {
				cpm: 125,
				impressions_per_week: 8e5,
				reach_per_week: 2e5
			},
			"Amazon Prime Video": {
				cpm: 520,
				impressions_per_week: 192308,
				reach_per_week: 48077
			},
			"SonyLIV": {
				cpm: 260,
				impressions_per_week: 384615,
				reach_per_week: 96154
			},
			"ZEE5": {
				cpm: 360,
				impressions_per_week: 277778,
				reach_per_week: 69445
			},
			"MX Player": {
				cpm: 225,
				impressions_per_week: 444444,
				reach_per_week: 111111
			},
			"Airtel Xstream": {
				cpm: 600,
				impressions_per_week: 166667,
				reach_per_week: 41667
			},
			"Tata Play": {
				cpm: 510,
				impressions_per_week: 196078,
				reach_per_week: 49020
			},
			"Samsung TV Plus": {
				cpm: 530,
				impressions_per_week: 188679,
				reach_per_week: 47170
			},
			"LG Channels": {
				cpm: 470,
				impressions_per_week: 212766,
				reach_per_week: 53192
			}
		},
		"Kolkata": {
			"YouTube": {
				cpm: 100,
				impressions_per_week: 1e6,
				reach_per_week: 25e4
			},
			"JioHotstar": {
				cpm: 115,
				impressions_per_week: 869565,
				reach_per_week: 217391
			},
			"Amazon Prime Video": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			},
			"SonyLIV": {
				cpm: 230,
				impressions_per_week: 434783,
				reach_per_week: 108696
			},
			"ZEE5": {
				cpm: 320,
				impressions_per_week: 312500,
				reach_per_week: 78125
			},
			"MX Player": {
				cpm: 200,
				impressions_per_week: 5e5,
				reach_per_week: 125e3
			},
			"Airtel Xstream": {
				cpm: 520,
				impressions_per_week: 192308,
				reach_per_week: 48077
			},
			"Tata Play": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			},
			"Samsung TV Plus": {
				cpm: 400,
				impressions_per_week: 25e4,
				reach_per_week: 62500
			},
			"LG Channels": {
				cpm: 350,
				impressions_per_week: 285714,
				reach_per_week: 71429
			}
		},
		"Chennai": {
			"YouTube": {
				cpm: 105,
				impressions_per_week: 952381,
				reach_per_week: 238095
			},
			"JioHotstar": {
				cpm: 120,
				impressions_per_week: 833333,
				reach_per_week: 208333
			},
			"Amazon Prime Video": {
				cpm: 470,
				impressions_per_week: 212766,
				reach_per_week: 53192
			},
			"SonyLIV": {
				cpm: 240,
				impressions_per_week: 416667,
				reach_per_week: 104167
			},
			"ZEE5": {
				cpm: 330,
				impressions_per_week: 303030,
				reach_per_week: 75758
			},
			"MX Player": {
				cpm: 210,
				impressions_per_week: 476190,
				reach_per_week: 119048
			},
			"Airtel Xstream": {
				cpm: 550,
				impressions_per_week: 181818,
				reach_per_week: 45455
			},
			"Tata Play": {
				cpm: 470,
				impressions_per_week: 212766,
				reach_per_week: 53192
			},
			"Samsung TV Plus": {
				cpm: 430,
				impressions_per_week: 232558,
				reach_per_week: 58140
			},
			"LG Channels": {
				cpm: 380,
				impressions_per_week: 263158,
				reach_per_week: 65790
			}
		},
		"Hyderabad": {
			"YouTube": {
				cpm: 110,
				impressions_per_week: 909091,
				reach_per_week: 227273
			},
			"JioHotstar": {
				cpm: 120,
				impressions_per_week: 833333,
				reach_per_week: 208333
			},
			"Amazon Prime Video": {
				cpm: 480,
				impressions_per_week: 208333,
				reach_per_week: 52083
			},
			"SonyLIV": {
				cpm: 250,
				impressions_per_week: 4e5,
				reach_per_week: 1e5
			},
			"ZEE5": {
				cpm: 340,
				impressions_per_week: 294118,
				reach_per_week: 73530
			},
			"MX Player": {
				cpm: 215,
				impressions_per_week: 465116,
				reach_per_week: 116279
			},
			"Airtel Xstream": {
				cpm: 560,
				impressions_per_week: 178571,
				reach_per_week: 44643
			},
			"Tata Play": {
				cpm: 480,
				impressions_per_week: 208333,
				reach_per_week: 52083
			},
			"Samsung TV Plus": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			},
			"LG Channels": {
				cpm: 400,
				impressions_per_week: 25e4,
				reach_per_week: 62500
			}
		},
		"Ahmedabad": {
			"YouTube": {
				cpm: 100,
				impressions_per_week: 1e6,
				reach_per_week: 25e4
			},
			"JioHotstar": {
				cpm: 110,
				impressions_per_week: 909091,
				reach_per_week: 227273
			},
			"Amazon Prime Video": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			},
			"SonyLIV": {
				cpm: 220,
				impressions_per_week: 454545,
				reach_per_week: 113636
			},
			"ZEE5": {
				cpm: 310,
				impressions_per_week: 322581,
				reach_per_week: 80645
			},
			"MX Player": {
				cpm: 195,
				impressions_per_week: 512821,
				reach_per_week: 128205
			},
			"Airtel Xstream": {
				cpm: 500,
				impressions_per_week: 2e5,
				reach_per_week: 5e4
			},
			"Tata Play": {
				cpm: 450,
				impressions_per_week: 222222,
				reach_per_week: 55556
			},
			"Samsung TV Plus": {
				cpm: 400,
				impressions_per_week: 25e4,
				reach_per_week: 62500
			},
			"LG Channels": {
				cpm: 350,
				impressions_per_week: 285714,
				reach_per_week: 71429
			}
		},
		"Surat": {
			"YouTube": {
				cpm: 95,
				impressions_per_week: 1052632,
				reach_per_week: 263158
			},
			"JioHotstar": {
				cpm: 105,
				impressions_per_week: 952381,
				reach_per_week: 238095
			},
			"Amazon Prime Video": {
				cpm: 430,
				impressions_per_week: 232558,
				reach_per_week: 58140
			},
			"SonyLIV": {
				cpm: 210,
				impressions_per_week: 476190,
				reach_per_week: 119048
			},
			"ZEE5": {
				cpm: 300,
				impressions_per_week: 333333,
				reach_per_week: 83333
			},
			"MX Player": {
				cpm: 185,
				impressions_per_week: 540541,
				reach_per_week: 135135
			},
			"Airtel Xstream": {
				cpm: 480,
				impressions_per_week: 208333,
				reach_per_week: 52083
			},
			"Tata Play": {
				cpm: 430,
				impressions_per_week: 232558,
				reach_per_week: 58140
			},
			"Samsung TV Plus": {
				cpm: 380,
				impressions_per_week: 263158,
				reach_per_week: 65790
			},
			"LG Channels": {
				cpm: 340,
				impressions_per_week: 294118,
				reach_per_week: 73530
			}
		},
		"Pune": {
			"YouTube": {
				cpm: 105,
				impressions_per_week: 952381,
				reach_per_week: 238095
			},
			"JioHotstar": {
				cpm: 115,
				impressions_per_week: 869565,
				reach_per_week: 217391
			},
			"Amazon Prime Video": {
				cpm: 470,
				impressions_per_week: 212766,
				reach_per_week: 53192
			},
			"SonyLIV": {
				cpm: 240,
				impressions_per_week: 416667,
				reach_per_week: 104167
			},
			"ZEE5": {
				cpm: 330,
				impressions_per_week: 303030,
				reach_per_week: 75758
			},
			"MX Player": {
				cpm: 205,
				impressions_per_week: 487805,
				reach_per_week: 121951
			},
			"Airtel Xstream": {
				cpm: 540,
				impressions_per_week: 185185,
				reach_per_week: 46296
			},
			"Tata Play": {
				cpm: 470,
				impressions_per_week: 212766,
				reach_per_week: 53192
			},
			"Samsung TV Plus": {
				cpm: 430,
				impressions_per_week: 232558,
				reach_per_week: 58140
			},
			"LG Channels": {
				cpm: 380,
				impressions_per_week: 263158,
				reach_per_week: 65790
			}
		}
	},
	objective_multipliers: {
		"brand-awareness": { cpm_factor: 1 },
		"reach": { cpm_factor: 1.05 },
		"conversions": { cpm_factor: 1.4 },
		"app-installs": { cpm_factor: 1.35 },
		"website-traffic": { cpm_factor: 1.2 },
		"lead-generation": { cpm_factor: 1.45 },
		"video-views": { cpm_factor: 1.1 },
		"engagement": { cpm_factor: 1.15 }
	},
	audience_age_multipliers: {
		"18-24": { cpm_factor: .85 },
		"25-34": { cpm_factor: 1.1 },
		"35-44": { cpm_factor: 1.1 },
		"45-54": { cpm_factor: .95 },
		"55+": { cpm_factor: .9 }
	},
	audience_gender_multipliers: {
		"male": { cpm_factor: 1.1 },
		"female": { cpm_factor: .95 },
		"all": { cpm_factor: 1 }
	}
};
function calculateCTVEstimate(formData) {
	const { targetCities, platforms, budget, objective, ageGroup, gender, duration } = formData;
	const frequency = 4;
	if (!budget || budget[0] <= 0) return {
		estimatedImpressions: 0,
		estimatedReach: 0,
		estimatedCPM: 0,
		platformBreakdown: [],
		cityPlatformBreakdown: [],
		warning: "Please enter a valid budget"
	};
	if (!platforms || platforms.length === 0) return {
		estimatedImpressions: 0,
		estimatedReach: 0,
		estimatedCPM: 0,
		platformBreakdown: [],
		cityPlatformBreakdown: [],
		warning: "Please select at least one platform"
	};
	if (!targetCities || targetCities.length === 0) return {
		estimatedImpressions: 0,
		estimatedReach: 0,
		estimatedCPM: 0,
		platformBreakdown: [],
		cityPlatformBreakdown: [],
		warning: "Please select at least one city"
	};
	if (!duration) return {
		estimatedImpressions: 0,
		estimatedReach: 0,
		estimatedCPM: 0,
		platformBreakdown: [],
		cityPlatformBreakdown: [],
		warning: "Please select campaign duration"
	};
	const objectiveKey = objective.toLowerCase().replace(/\s+/g, "-");
	const objectiveMultiplier = CTV_RATE_DATA.objective_multipliers[objectiveKey]?.cpm_factor || 1;
	const ageMultiplier = CTV_RATE_DATA.audience_age_multipliers[ageGroup]?.cpm_factor || 1;
	const genderMultiplier = CTV_RATE_DATA.audience_gender_multipliers[gender.toLowerCase()]?.cpm_factor || 1;
	const durationMultiplier = DURATION_MULTIPLIERS[duration] || DURATION_MULTIPLIERS["1 Week"];
	const totalCombinations = targetCities.length * platforms.length;
	const budgetPerCombination = budget[0] / totalCombinations;
	const cityPlatformBreakdown = [];
	targetCities.forEach((city) => {
		platforms.forEach((platform) => {
			const cityRates = CTV_RATE_DATA.platform_rates[city];
			if (cityRates && cityRates[platform]) {
				const baseCPM = cityRates[platform].cpm;
				const finalCPM = Math.round(baseCPM * objectiveMultiplier * ageMultiplier * genderMultiplier * durationMultiplier.cpm_adjustment);
				const impressions = Math.round(budgetPerCombination / finalCPM * 1e3);
				const estimatedGrossReach = Math.round(impressions / frequency);
				const completionRate = PLATFORM_COMPLETION_RATES[platform] || .85;
				const completedViews = Math.round(impressions * completionRate);
				cityPlatformBreakdown.push({
					city,
					platform,
					allocatedBudget: budgetPerCombination,
					cpm: finalCPM,
					baseCPM,
					impressions,
					frequency,
					estimatedGrossReach,
					completionRate,
					completedViews,
					multipliers: {
						objective: objectiveMultiplier,
						age: ageMultiplier,
						gender: genderMultiplier,
						duration: durationMultiplier.cpm_adjustment
					}
				});
			}
		});
	});
	const totalImpressions = cityPlatformBreakdown.reduce((sum, cp) => sum + cp.impressions, 0);
	const totalCompletedViews = cityPlatformBreakdown.reduce((sum, cp) => sum + cp.completedViews, 0);
	const effectiveCPM = totalImpressions > 0 ? Math.round(budget[0] / totalImpressions * 1e3) : 0;
	const citySummary = targetCities.map((city) => {
		const cityCombinations = cityPlatformBreakdown.filter((cp) => cp.city === city);
		const cityBudget = cityCombinations.reduce((sum, cp) => sum + cp.allocatedBudget, 0);
		const cityImpressions = cityCombinations.reduce((sum, cp) => sum + cp.impressions, 0);
		const cityCompletedViews = cityCombinations.reduce((sum, cp) => sum + cp.completedViews, 0);
		const cityGrossReach = cityCombinations.reduce((sum, cp) => sum + cp.estimatedGrossReach, 0);
		return {
			city,
			budget: cityBudget,
			effectiveCPM: cityImpressions > 0 ? Math.round(cityBudget / cityImpressions * 1e3) : 0,
			impressions: cityImpressions,
			estimatedGrossReach: cityGrossReach,
			completionRate: cityCombinations.length > 0 ? cityCombinations.reduce((sum, cp) => sum + cp.completionRate, 0) / cityCombinations.length : 0,
			completedViews: cityCompletedViews
		};
	});
	const platformSummary = platforms.map((platform) => {
		const platformCombinations = cityPlatformBreakdown.filter((cp) => cp.platform === platform);
		const platformBudget = platformCombinations.reduce((sum, cp) => sum + cp.allocatedBudget, 0);
		const platformImpressions = platformCombinations.reduce((sum, cp) => sum + cp.impressions, 0);
		const platformCompletedViews = platformCombinations.reduce((sum, cp) => sum + cp.completedViews, 0);
		const platformGrossReach = platformCombinations.reduce((sum, cp) => sum + cp.estimatedGrossReach, 0);
		return {
			platform,
			budget: platformBudget,
			effectiveCPM: platformImpressions > 0 ? Math.round(platformBudget / platformImpressions * 1e3) : 0,
			impressions: platformImpressions,
			estimatedGrossReach: platformGrossReach,
			completionRate: platformCombinations.length > 0 ? platformCombinations.reduce((sum, cp) => sum + cp.completionRate, 0) / platformCombinations.length : 0,
			completedViews: platformCompletedViews
		};
	});
	const totalGrossReach = cityPlatformBreakdown.reduce((sum, cp) => sum + cp.estimatedGrossReach, 0);
	const avgCompletionRate = cityPlatformBreakdown.length > 0 ? cityPlatformBreakdown.reduce((sum, cp) => sum + cp.completionRate, 0) / cityPlatformBreakdown.length : 0;
	return {
		estimatedImpressions: totalImpressions,
		estimatedReach: totalGrossReach,
		estimatedCPM: effectiveCPM,
		platformBreakdown: platforms.map((platform) => {
			const platformCombinations = cityPlatformBreakdown.filter((cp) => cp.platform === platform);
			const platformImpressions = platformCombinations.reduce((sum, cp) => sum + cp.impressions, 0);
			const platformBudget = platformCombinations.reduce((sum, cp) => sum + cp.allocatedBudget, 0);
			const platformCPM = platformImpressions > 0 ? Math.round(platformBudget / platformImpressions * 1e3) : 0;
			const platformReach = Math.round(platformImpressions / frequency);
			const avgBaseCPM = platformCombinations.length > 0 ? platformCombinations.reduce((sum, cp) => sum + cp.baseCPM, 0) / platformCombinations.length : 0;
			return {
				platform,
				baseRate: Math.round(avgBaseCPM),
				finalCPM: platformCPM,
				platformBudget,
				platformImpressions,
				platformReach
			};
		}),
		cityPlatformBreakdown,
		citySummary,
		platformSummary,
		campaignSummary: {
			totalBudget: budget[0],
			selectedCities: targetCities,
			selectedPlatforms: platforms,
			campaignDuration: duration,
			totalImpressions,
			estimatedGrossReach: totalGrossReach,
			effectiveCPM,
			frequency,
			completionRate: avgCompletionRate,
			completedViews: totalCompletedViews
		}
	};
}
function useCountUp(end, duration = 2e3, decimals = 0) {
	const [count, setCount] = (0, import_react.useState)(0);
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) setIsVisible(true);
		}, { threshold: .1 });
		if (ref.current) observer.observe(ref.current);
		return () => {
			if (ref.current) observer.unobserve(ref.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isVisible) return;
		let startTime;
		let animationFrame;
		const animate = (currentTime) => {
			if (!startTime) startTime = currentTime;
			const progress = Math.min((currentTime - startTime) / duration, 1);
			const currentCount = end * (1 - Math.pow(1 - progress, 4));
			setCount(currentCount);
			if (progress < 1) animationFrame = requestAnimationFrame(animate);
		};
		animationFrame = requestAnimationFrame(animate);
		return () => {
			if (animationFrame) cancelAnimationFrame(animationFrame);
		};
	}, [
		isVisible,
		end,
		duration
	]);
	return {
		count,
		ref
	};
}
function CTVPlanner() {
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
	const activeCampaigns = useCountUp(12, 2e3);
	const totalImpressions = useCountUp(2.4, 2e3);
	const completionRate = useCountUp(87, 2e3);
	const roas = useCountUp(4.2, 2e3);
	const [formData, setFormData] = (0, import_react.useState)({
		fullName: "",
		email: "",
		phone: "",
		company: "",
		targetCities: [],
		platforms: [],
		budget: [5e5],
		objective: "",
		ageGroup: "",
		gender: "",
		duration: ""
	});
	const [showEstimates, setShowEstimates] = (0, import_react.useState)(false);
	const [estimate, setEstimate] = (0, import_react.useState)(null);
	const estimatesRef = (0, import_react.useRef)(null);
	const formRef = (0, import_react.useRef)(null);
	const handleCityToggle = (city) => {
		setFormData((prev) => ({
			...prev,
			targetCities: prev.targetCities.includes(city) ? prev.targetCities.filter((c) => c !== city) : [...prev.targetCities, city]
		}));
	};
	const handlePlatformToggle = (platform) => {
		setFormData((prev) => ({
			...prev,
			platforms: prev.platforms.includes(platform) ? prev.platforms.filter((p) => p !== platform) : [...prev.platforms, platform]
		}));
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!formData.duration) {
			alert("Please select campaign duration");
			return;
		}
		if (!formData.objective) {
			alert("Please select campaign objective");
			return;
		}
		if (!formData.ageGroup) {
			alert("Please select age group");
			return;
		}
		if (!formData.gender) {
			alert("Please select gender");
			return;
		}
		if (!formData.phone || formData.phone.length !== 10) {
			alert("Please enter a valid 10-digit phone number");
			return;
		}
		try {
			const calculatedEstimate = calculateCTVEstimate(formData);
			setEstimate(calculatedEstimate);
			setShowEstimates(true);
			setTimeout(() => {
				estimatesRef.current?.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}, 100);
		} catch (error) {
			console.error("Calculation error:", error);
			alert("An error occurred during calculation. Please try again.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full py-8 md:py-12 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 gap-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6",
								children: "Plan Your Connected TV Advertising Campaign with SmartAds"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-4",
								children: "Create interactive, highly targeted CTV ad campaigns that engage viewers and drive real results across India's 300+ million connected TV audience."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "gap-2",
								onClick: () => formRef.current?.scrollIntoView({
									behavior: "smooth",
									block: "start"
								}),
								children: ["Start Planning Your Campaign ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3 mt-10 lg:gap-8 lg:mt-16",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-2xl lg:text-4xl xl:text-5xl font-bold text-primary mb-2",
											children: "300M+"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground",
											children: "CTV Viewers"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-2xl lg:text-4xl xl:text-5xl font-bold text-primary mb-2",
											children: "85%"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground",
											children: "Completion Rate"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-2xl lg:text-4xl xl:text-5xl font-bold text-primary mb-2",
											children: "3x"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground",
											children: "Better ROI"
										})]
									})
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_ctv_default,
								alt: "CTV Planning Tool",
								className: "rounded-lg shadow-lg max-w-full h-auto"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl tracking-tight mb-6",
					children: "SmartAds CTV Dashboard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 md:grid-cols-4 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									ref: activeCampaigns.ref,
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: Math.round(activeCampaigns.count)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Active Campaigns"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: totalImpressions.ref,
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: [totalImpressions.count.toFixed(1), "M"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Total Impressions"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: completionRate.ref,
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: [Math.round(completionRate.count), "%"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Completion Rate"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: roas.ref,
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: [roas.count.toFixed(1), "x"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "ROAS"
								})]
							})
						})
					]
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-3xl tracking-tight mb-4",
						children: "How SmartAds CTV Planning Tool Works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-2xl mx-auto",
						children: "Our intelligent platform simplifies CTV campaign planning with automated recommendations and expert optimization to maximize your advertising ROI."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
					children: [
						{
							step: 1,
							title: "Fill the Details",
							desc: "Enter your contact information to get started with the CTV campaign planning process.",
							icon: Users
						},
						{
							step: 2,
							title: "Target Cities & Platforms",
							desc: "Select your target cities and CTV platforms for your advertising campaign.",
							icon: Globe
						},
						{
							step: 3,
							title: "Objectives & Audience",
							desc: "Set campaign objectives, duration, budget, and target audience demographics.",
							icon: Target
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
								className: "text-sm text-muted-foreground mb-2",
								children: ["Step ", item.step]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-semibold mb-3",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: item.desc
							})
						]
					}, item.step))
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				ref: formRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-3",
							children: "Interactive Campaign Planning Tool"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl",
							children: "Plan your CTV campaign with our intelligent tool. Get instant recommendations and connect with our experts for a detailed media plan."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid lg:grid-cols-2 gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Campaign Details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Contact Information" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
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
											placeholder: "your@email.com",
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
											children: "Company Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "company",
											placeholder: "Your company",
											value: formData.company,
											onChange: (e) => setFormData({
												...formData,
												company: e.target.value
											})
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target Cities *" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 md:grid-cols-3 gap-3 mt-2",
												children: cities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														id: city,
														checked: formData.targetCities.includes(city),
														onCheckedChange: () => handleCityToggle(city)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: city,
														className: "cursor-pointer",
														children: city
													})]
												}, city))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-3",
												children: "Note: If your target city is not listed above, please contact our team directly. Our media experts will help you plan campaigns for any location across India."
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Select Platform *" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 md:grid-cols-3 gap-3 mt-2",
												children: platforms.map((platform) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														id: platform,
														checked: formData.platforms.includes(platform),
														onCheckedChange: () => handlePlatformToggle(platform)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: platform,
														className: "cursor-pointer",
														children: platform
													})]
												}, platform))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-2",
												children: "Select one or more platforms for your campaign estimate. Rates vary by city and platform."
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign Budget" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
												value: formData.budget,
												onValueChange: (value) => setFormData({
													...formData,
													budget: value
												}),
												min: 1e5,
												max: 5e6,
												step: 1e5,
												className: "w-full"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-sm text-muted-foreground mt-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹1L" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold text-foreground",
														children: [
															"₹",
															(formData.budget[0] / 1e5).toFixed(0),
															"L"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹50L" })
												]
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "objective",
											children: "Campaign Objective *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: formData.objective,
											onValueChange: (value) => setFormData({
												...formData,
												objective: value
											}),
											required: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select your primary objective" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: objectives.map((objective) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: objective,
												children: objective
											}, objective)) })]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Audience Demographics" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-4 mt-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "ageGroup",
												className: "text-sm",
												children: "Age Group"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.ageGroup,
												onValueChange: (value) => setFormData({
													...formData,
													ageGroup: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													className: "mt-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select age group" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ageGroups.map((age) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: age,
													children: age
												}, age)) })]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "gender",
												className: "text-sm",
												children: "Gender"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.gender,
												onValueChange: (value) => setFormData({
													...formData,
													gender: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													className: "mt-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select gender" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: genders.map((gender) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: gender,
													children: gender
												}, gender)) })]
											})] })]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "duration",
											children: "Campaign Duration"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: formData.duration,
											onValueChange: (value) => setFormData({
												...formData,
												duration: value
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												className: "mt-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select campaign duration" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: durations.map((duration) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: duration,
												children: duration
											}, duration)) })]
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									size: "lg",
									className: "w-full",
									children: "Generate My Campaign Plan"
								})
							]
						}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							ref: estimatesRef,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Campaign Estimates" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: showEstimates ? "Based on your campaign parameters" : "Submit the form to see your campaign estimates" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: showEstimates ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [estimate?.warning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-sm border border-red-200 bg-red-50 text-red-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium",
										children: estimate.warning
									})
								}), !estimate?.warning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-card/40",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Estimated Impressions"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: estimate?.estimatedImpressions?.toLocaleString() || 0
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-card/40",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Estimated Reach"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: estimate?.estimatedReach?.toLocaleString() || 0
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-card/40",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Average CPM"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: ["₹", estimate?.estimatedCPM || 0]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-card/40",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Completion Rate"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: "85-95%"
												})]
											})
										]
									}),
									estimate?.platformBreakdown && estimate.platformBreakdown.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-sm border border-border bg-card/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm text-primary font-medium mb-3",
											children: [
												"Platform Breakdown (Across ",
												formData.targetCities.length,
												" Cities)"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-3",
											children: estimate.platformBreakdown.map((pb) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between items-center text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: pb.platform
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-muted-foreground",
															children: ["Estimated CPM: ₹", pb.finalCPM?.toLocaleString() || "0"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-muted-foreground",
															children: ["Estimated Budget: ₹", pb.platformBudget?.toLocaleString() || "0"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-muted-foreground",
															children: ["Estimated Impressions: ", pb.platformImpressions?.toLocaleString() || "0"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-muted-foreground",
															children: ["Estimated Reach: ", pb.platformReach?.toLocaleString() || "0"]
														})
													]
												})]
											}, pb.platform))
										})]
									}),
									estimate?.cityPlatformBreakdown && estimate.cityPlatformBreakdown.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-sm border border-border bg-card/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm text-primary font-medium mb-3",
											children: "Detailed Estimates"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-4",
											children: formData.targetCities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border-l-2 border-primary/20 pl-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm font-semibold text-foreground mb-2",
													children: city
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-2",
													children: estimate.cityPlatformBreakdown.filter((cp) => cp.city === city).map((cp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex justify-between items-center text-xs bg-muted/30 p-2 rounded",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-foreground font-medium",
															children: cp.platform
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-muted-foreground ml-2",
															children: ["Estimated CPM: ₹", cp.cpm]
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-right",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-muted-foreground",
																children: ["Budget: ₹", cp.allocatedBudget?.toLocaleString() || "0"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-foreground",
																children: [
																	cp.impressions?.toLocaleString() || "0",
																	" impressions / ",
																	cp.estimatedGrossReach?.toLocaleString() || "0",
																	" reach"
																]
															})]
														})]
													}, `${cp.city}-${cp.platform}`))
												})]
											}, city))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-4 rounded-sm border border-red-200 bg-red-50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-red-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-red-900",
												children: "Note:"
											}), " These are approximate estimates based on current market data and may vary based on actual campaign execution, seasonality, and market conditions. Reach is calculated as 60% of impressions. For precise planning, please consult with our media experts."]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 gap-3 xl:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
											toolType: "ctv",
											formData: {
												...formData,
												budget: formData.budget[0]
											},
											estimates: estimate,
											buttonText: "Download PDF",
											size: "lg",
											className: "flex-1"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "tel:9004001000",
											className: "flex-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												className: "w-full",
												variant: "outline",
												children: "Call 9004001000 for Detailed Plan"
											})
										})]
									})
								] })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-center h-64 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-12 w-12 mx-auto mb-3 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fill out the form to generate estimates" })]
								})
							}) })]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "What is Connected TV (CTV)?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-3xl mb-4",
							children: "Connected TV refers to internet-enabled television sets and devices that allow viewers to stream content from various platforms. CTV advertising combines the premium big-screen experience of traditional television with the precision targeting capabilities of digital advertising."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-3 gap-6 mb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-10 w-10 mx-auto mb-4 text-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "Smart TVs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Internet-enabled television sets with built-in streaming capabilities"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-10 w-10 mx-auto mb-4 text-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "Streaming Devices"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "External devices like Fire TV Stick, Chromecast, and Apple TV"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-10 w-10 mx-auto mb-4 text-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "OTT Platforms"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Streaming apps and services delivering content over the internet"
										})
									]
								}) })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-2xl tracking-tight mb-3",
						children: "SmartAds CTV Dashboard"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-4 gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: activeCampaigns.ref,
										className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
										children: Math.round(activeCampaigns.count)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground mt-1",
										children: "Active Campaigns"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										ref: totalImpressions.ref,
										className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
										children: [totalImpressions.count.toFixed(1), "M"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground mt-1",
										children: "Total Impressions"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										ref: completionRate.ref,
										className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
										children: [Math.round(completionRate.count), "%"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground mt-1",
										children: "Completion Rate"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										ref: roas.ref,
										className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
										children: [roas.count.toFixed(1), "x"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground mt-1",
										children: "ROAS"
									})]
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-2xl tracking-tight mb-3",
						children: "Why CTV Advertising?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-8 w-8 text-primary mb-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: "Premium viewing environment"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Undivided attention on the big screen"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-8 w-8 text-primary mb-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: "Advanced targeting"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Beyond traditional TV demographics"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-8 w-8 text-primary mb-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: "Real-time optimization"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Detailed analytics and campaign adjustments"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-8 w-8 text-primary mb-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: "Higher completion rates"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Compared to mobile/desktop video"
									})
								]
							}) })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-2xl tracking-tight mb-3",
							children: "Indian Market Context"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-3xl mb-4",
							children: "With over 300 million CTV viewers and rapid adoption of streaming services like Hotstar, JioCinema, and YouTube, India presents unprecedented opportunities for targeted television advertising."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 gap-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-10 w-10 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "Big Screen Experience"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Leverage the premium viewing experience of large screens with digital precision targeting"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-10 w-10 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "Precise Targeting"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Combine traditional TV reach with digital advertising's targeting capabilities"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-10 w-10 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "Engaged Audience"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Reach highly engaged viewers in a lean-back, premium viewing environment"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-10 w-10 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "Growing Market"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Tap into India's rapidly expanding CTV market with 300+ million viewers"
										})
									]
								}) })
							]
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-3xl tracking-tight mb-4",
						children: "Types of CTV Advertising"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-3xl mb-8",
						children: "Choose from three powerful CTV advertising approaches to reach your target audience across India's diverse connected TV ecosystem."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						type: "single",
						collapsible: true,
						className: "w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
								value: "entertainment",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
									className: "text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-5 w-5 text-primary" }), "Entertainment Platform CTV"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: "Advertise on popular streaming platforms and video services"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-3",
											children: "Popular Platforms"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											children: platforms.map((platform) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-3 py-1 rounded-full border border-border bg-card/40 text-sm",
												children: platform
											}, platform))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Key Benefits"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-1 text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Premium content environment"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " High engagement rates"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Advanced audience targeting"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Multiple format options"]
													})
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Market Reach"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-1 text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "250M+"
													}), " monthly active users"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "85-95%"
													}), " Completion Rate"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "90%+"
													}), " Viewability"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "Premium"
													}), " Brand Safety"] })
												]
											})] })]
										})
									]
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
								value: "oem",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
									className: "text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-5 w-5 text-primary" }), "OEM-Based CTV Advertising"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: "Target users through smart TV manufacturers and device home screens"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-3",
											children: "Popular Platforms"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												"Samsung TV Plus",
												"LG Channels",
												"Roku Channel",
												"Mi TV",
												"Fire TV",
												"OnePlus TV"
											].map((platform) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-3 py-1 rounded-full border border-border bg-card/40 text-sm",
												children: platform
											}, platform))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Key Benefits"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-1 text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " First-party TV data"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Home screen prominence"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Device-level targeting"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Premium inventory"]
													})
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Market Reach"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-1 text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "150M+"
													}), " smart TV households"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "85-95%"
													}), " Completion Rate"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "90%+"
													}), " Viewability"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "Premium"
													}), " Brand Safety"] })
												]
											})] })]
										})
									]
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
								value: "broadband",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
									className: "text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-5 w-5 text-primary" }), "Broadband/Telecom CTV"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: "Reach audiences through ISP set-top boxes and telecom streaming apps"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-3",
											children: "Popular Platforms"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												"Jio TV",
												"Airtel Xstream",
												"Tata Play",
												"Vi Movies & TV",
												"BSNL Cinema Plus"
											].map((platform) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-3 py-1 rounded-full border border-border bg-card/40 text-sm",
												children: platform
											}, platform))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Key Benefits"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-1 text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " ISP-level targeting"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Geographic precision"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Bundled service reach"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " High frequency exposure"]
													})
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Market Reach"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "space-y-1 text-sm text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "180M+"
													}), " broadband subscribers"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "85-95%"
													}), " Completion Rate"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "90%+"
													}), " Viewability"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: "Premium"
													}), " Brand Safety"] })
												]
											})] })]
										})
									]
								}) })]
							})
						]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Want Expert Help?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Get personalized guidance from our CTV advertising specialists to maximize your campaign effectiveness"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "10+ Years CTV Experience"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Our team has managed CTV campaigns across India, understanding every nuance of connected TV advertising."
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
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
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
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
											children: "Leverage our direct relationships with CTV platforms for better rates and placements."
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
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
						className: "bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "pt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xl tracking-tight mb-4",
									children: "What You'll Get:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Comprehensive media plan with optimal mix" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Competitive rate negotiations" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Creative strategy recommendations" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Real-time campaign monitoring" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Performance optimization throughout campaign" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Post-campaign analysis and insights" })]
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-center items-center text-center p-6 bg-white rounded-lg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-12 w-12 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-lg tracking-tight mb-2",
											children: "Need Expert Guidance?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mb-4",
											children: "Get personalized consultation from our CTV advertising specialists"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "tel:9004001000",
											className: "block w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												className: "w-full bg-red-600 hover:bg-red-700 text-white",
												size: "lg",
												children: "Call 9004001000"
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
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "text-center py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "gap-2",
						children: ["Back to All Tools ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })]
					})
				})
			})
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTVPlanner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
