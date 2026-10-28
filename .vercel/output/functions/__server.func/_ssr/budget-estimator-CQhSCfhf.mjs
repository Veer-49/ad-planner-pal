import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Globe, F as CircleQuestionMark, H as ChartColumn, J as Award, V as Check, W as Calculator, X as ArrowRight, c as TrendingUp, d as Sparkles, i as Users, j as DollarSign, q as BookOpen, t as Zap, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { t as Slider } from "./slider-DbrOXXIZ.mjs";
import { t as Checkbox } from "./checkbox-32OkztLi.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-ul-8h5_d.mjs";
import { t as Separator } from "./separator-B1noE-GR.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-D7TyWdOb.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-DSF401rl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/budget-estimator-CQhSCfhf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_budget_default = "/assets/tool-budget-DzstJ_Ds.jpg";
var formatNumber = (num) => {
	if (num === void 0 || num === null || isNaN(Number(num))) return "0";
	const numberValue = Number(num);
	return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(numberValue);
};
var cityToConfigKey = {
	"Mumbai": "mumbai",
	"Delhi": "delhi",
	"Bangalore": "bangalore",
	"Chennai": "chennai",
	"Kolkata": "kolkata",
	"Pune": "pune",
	"Hyderabad": "hyderabad",
	"Ahmedabad": "ahmedabad",
	"Other": "other"
};
var MEDIA_BUDGET_DATA = {
	digital: {
		campaignFocus: "Basic Visibility / Leads",
		weeklyBudget: {
			min: 5e3,
			max: 1e4
		},
		coverage: "The actual ad spend (money paid directly to Facebook/Google/etc.) for impressions/clicks. Excludes agency fee/management charges.",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const baseRates = {
				mumbai: 1e4,
				delhi: 1e4,
				bangalore: 9e3,
				hyderabad: 7500,
				chennai: 7e3,
				kolkata: 6500,
				pune: 6e3,
				ahmedabad: 5500,
				other: 5e3
			};
			const brandStageMultipliers = {
				"Startup": 1.2,
				"Growing": 1.1,
				"Established": 1,
				"Enterprise": .9
			};
			const objectiveMultipliers = {
				"Brand Awareness": 1,
				"Engagement": 1.1,
				"Sales": 1.3,
				"Traffic": 1.1
			};
			const ageGroupMultipliers = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			};
			const locations = Array.isArray(location) ? location : [location];
			const ageMultiplier = ageGroupMultipliers[ageGroup || "all"] || 1;
			const locationDetails = locations.map((loc) => {
				const baseRate = baseRates[loc] || baseRates.other;
				const brandMultiplier = brandStageMultipliers[brandStage] || 1;
				const objectiveMultiplier = objectiveMultipliers[objective] || 1;
				const baseAdjusted = Math.round(baseRate * brandMultiplier * objectiveMultiplier);
				const ageAdjusted = Math.round(baseAdjusted * ageMultiplier);
				return {
					name: loc,
					min: ageAdjusted,
					max: ageAdjusted,
					description: `₹${ageAdjusted.toLocaleString("en-IN")} per week`
				};
			});
			const weeklyRate = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
			const totalBudget = Math.round(weeklyRate * weeks);
			return {
				weeklyMin: weeklyRate,
				weeklyMax: weeklyRate,
				totalMin: totalBudget,
				totalMax: totalBudget,
				description: `₹${totalBudget.toLocaleString("en-IN")} for ${weeks} week${weeks > 1 ? "s" : ""}`,
				totalDescription: `₹${totalBudget.toLocaleString("en-IN")} total`,
				locationDetails,
				appliedFactors: {
					ageGroup: ageGroup || "all",
					ageMultiplier
				}
			};
		}
	},
	radio: {
		campaignFocus: "Regional/Local Market Reach",
		weeklyBudget: {
			min: 1e5,
			max: 3e5
		},
		coverage: "Playing a 10-20 second jingle 2-4 times a day on a popular station in one major city for 7 days.",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const baseRates = {
				mumbai: {
					min: 25e4,
					max: 3e5
				},
				delhi: {
					min: 25e4,
					max: 3e5
				},
				bangalore: {
					min: 2e5,
					max: 25e4
				},
				hyderabad: {
					min: 2e5,
					max: 25e4
				},
				chennai: {
					min: 2e5,
					max: 25e4
				},
				kolkata: {
					min: 15e4,
					max: 2e5
				},
				pune: {
					min: 15e4,
					max: 2e5
				},
				ahmedabad: {
					min: 15e4,
					max: 2e5
				},
				other: {
					min: 1e5,
					max: 15e4
				}
			};
			const ageGroupMultipliers = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			};
			const brandStageFactors = {
				"Startup": {
					minFactor: .8,
					maxFactor: .9
				},
				"Growing": {
					minFactor: .9,
					maxFactor: 1
				},
				"Established": {
					minFactor: 1.1,
					maxFactor: 1.2
				},
				"Enterprise": {
					minFactor: 1.2,
					maxFactor: 1.3
				}
			};
			const objectiveFactors = {
				"Brand Awareness": {
					minFactor: 1,
					maxFactor: 1.1
				},
				"Sales": {
					minFactor: 1.2,
					maxFactor: 1.3
				},
				"Engagement": {
					minFactor: .9,
					maxFactor: 1
				},
				"Traffic": {
					minFactor: .85,
					maxFactor: .95
				}
			};
			const stageFactors = brandStageFactors[brandStage] || {
				minFactor: 1,
				maxFactor: 1
			};
			const objFactors = objectiveFactors[objective] || {
				minFactor: 1,
				maxFactor: 1
			};
			const ageMultiplier = ageGroupMultipliers[ageGroup || "all"] || 1;
			const locationDetails = (Array.isArray(location) ? location : [location]).map((loc) => {
				const baseRate = baseRates[loc] || baseRates.other;
				const stageAdjustedMin = Math.round(baseRate.min * stageFactors.minFactor);
				const stageAdjustedMax = Math.round(baseRate.max * stageFactors.maxFactor);
				const objAdjustedMin = Math.round(stageAdjustedMin * objFactors.minFactor);
				const objAdjustedMax = Math.round(stageAdjustedMax * objFactors.maxFactor);
				const ageAdjustedMin = Math.round(objAdjustedMin * ageMultiplier);
				const ageAdjustedMax = Math.round(objAdjustedMax * ageMultiplier);
				return {
					name: loc,
					min: ageAdjustedMin,
					max: ageAdjustedMax,
					factor: (ageAdjustedMin + ageAdjustedMax) / 2 / 1e4,
					description: `₹${ageAdjustedMin.toLocaleString("en-IN")} - ₹${ageAdjustedMax.toLocaleString("en-IN")} per week`
				};
			});
			const totalMin = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
			const totalMax = locationDetails.reduce((sum, loc) => sum + loc.max, 0);
			const weeklyMin = totalMin;
			const weeklyMax = totalMax;
			const totalMinBudget = Math.round(weeklyMin * weeks);
			const totalMaxBudget = Math.round(weeklyMax * weeks);
			return {
				weeklyMin,
				weeklyMax,
				totalMin: totalMinBudget,
				totalMax: totalMaxBudget,
				description: `₹${totalMinBudget.toLocaleString("en-IN")} - ₹${totalMaxBudget.toLocaleString("en-IN")} for ${weeks} week${weeks > 1 ? "s" : ""}`,
				totalDescription: `₹${totalMinBudget.toLocaleString("en-IN")} - ₹${totalMaxBudget.toLocaleString("en-IN")} total`,
				locationDetails,
				appliedFactors: {
					ageGroup: ageGroup || "all",
					ageMultiplier
				}
			};
		}
	},
	tv: {
		campaignFocus: "Regional to National Coverage",
		weeklyBudget: {
			min: 28e3,
			max: 14e4
		},
		coverage: "",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const baseRates = {
				mumbai: {
					min: 28e3,
					max: 14e4
				},
				delhi: {
					min: 26e3,
					max: 13e4
				},
				bangalore: {
					min: 25e3,
					max: 12e4
				},
				hyderabad: {
					min: 23e3,
					max: 11e4
				},
				chennai: {
					min: 23e3,
					max: 11e4
				},
				kolkata: {
					min: 22e3,
					max: 1e5
				},
				pune: {
					min: 2e4,
					max: 9e4
				},
				ahmedabad: {
					min: 2e4,
					max: 9e4
				},
				other: {
					min: 2e4,
					max: 8e4
				}
			};
			const brandStageFactors = {
				"Startup": 1,
				"Growing": 1,
				"Established": 1.1,
				"Enterprise": 1.2
			};
			const objectiveFactors = {
				"Brand Awareness": 1,
				"Sales": 1.2,
				"Engagement": 1,
				"Traffic": 1
			};
			const ageMultiplier = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			}[ageGroup || "all"] || 1;
			const locations = Array.isArray(location) ? location : [location];
			const locationDetails = locations.map((loc) => {
				const locRates = baseRates[loc] || baseRates.other;
				const brandFactor = brandStageFactors[brandStage] || 1;
				const objectiveFactor = objectiveFactors[objective] || 1;
				const minRate = Math.round(locRates.min * brandFactor * objectiveFactor * ageMultiplier);
				const maxRate = Math.round(locRates.max * brandFactor * objectiveFactor * ageMultiplier);
				return {
					name: loc,
					min: minRate,
					max: maxRate,
					description: `₹${minRate.toLocaleString("en-IN")} - ₹${maxRate.toLocaleString("en-IN")} per week`
				};
			});
			const totalMin = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
			const totalMax = locationDetails.reduce((sum, loc) => sum + loc.max, 0);
			return {
				min: totalMin * weeks,
				max: totalMax * weeks,
				description: locations.length > 1 ? `Total for ${weeks} ${weeks === 1 ? "week" : "weeks"} (${locations.length} locations): ₹${(totalMin * weeks).toLocaleString("en-IN")} - ₹${(totalMax * weeks).toLocaleString("en-IN")}` : `Total for ${weeks} ${weeks === 1 ? "week" : "weeks"}: ₹${(totalMin * weeks).toLocaleString("en-IN")} - ₹${(totalMax * weeks).toLocaleString("en-IN")}`,
				totalDescription: `₹${(totalMin * weeks).toLocaleString("en-IN")} - ₹${(totalMax * weeks).toLocaleString("en-IN")} total`,
				factors: {
					location: locationDetails[0]?.name || "other",
					brandStage: brandStageFactors[brandStage] || 1,
					objective: objectiveFactors[objective] || 1
				},
				locationDetails
			};
		}
	},
	print: {
		campaignFocus: "Single City / High Impact",
		weeklyBudget: {
			min: 14e3,
			max: 21e3
		},
		coverage: "A single, modest-sized advertisement (e.g., 1/4 page or 1/8 page) in a single edition of a major national or regional daily newspaper. Rates are provided as weekly rates.",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const baseDailyRates = {
				mumbai: 2e3,
				delhi: 2e3,
				bangalore: 2e3,
				hyderabad: 2500,
				chennai: 2500,
				kolkata: 2500,
				pune: 3e3,
				ahmedabad: 3e3,
				other: 500
			};
			const brandStageMultipliers = {
				"Startup": .9,
				"Growing": 1,
				"Established": 1.1,
				"Enterprise": 1.2
			};
			const objectiveMultipliers = {
				"Brand Awareness": 1,
				"Sales": 1.1,
				"Engagement": 1,
				"Traffic": 1
			};
			const ageMultiplier = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			}[ageGroup || "all"] || 1;
			const locations = Array.isArray(location) ? location : [location];
			let totalDailyRate = 0;
			locations.forEach((loc) => {
				const dailyRate = baseDailyRates[loc] || baseDailyRates.other;
				totalDailyRate += dailyRate;
			});
			const effectiveDailyRate = locations.length > 0 ? totalDailyRate : baseDailyRates.other;
			const brandStageMultiplier = brandStageMultipliers[brandStage] || 1;
			const objectiveMultiplier = objectiveMultipliers[objective] || 1;
			const weeklyRate = Math.round(effectiveDailyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier) * 7;
			const total = Math.round(weeklyRate * weeks);
			const locationDetails = locations.map((loc) => {
				const locDailyRate = baseDailyRates[loc] || baseDailyRates.other;
				const adjustedLocWeeklyRate = Math.round(locDailyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier) * 7;
				return {
					name: loc,
					min: adjustedLocWeeklyRate,
					max: adjustedLocWeeklyRate,
					description: `₹${adjustedLocWeeklyRate.toLocaleString("en-IN")} per week`
				};
			});
			return {
				min: total,
				max: total,
				description: `₹${total.toLocaleString("en-IN")} for ${weeks} week${weeks > 1 ? "s" : ""}`,
				totalDescription: `₹${total.toLocaleString("en-IN")} total`,
				locationDetails
			};
		}
	},
	ooh: {
		campaignFocus: "Fixed Location Dominance",
		weeklyBudget: {
			min: 4e4,
			max: 12e4
		},
		coverage: "Monthly rental cost for premium outdoor advertising locations including hoardings, billboards, and other OOH media. Rates vary by city, location prominence, and display size.",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const baseRates = {
				mumbai: 1e5,
				delhi: 12e4,
				bangalore: 1e5,
				hyderabad: 8e4,
				chennai: 72e3,
				kolkata: 72e3,
				pune: 6e4,
				ahmedabad: 6e4,
				other: 4e4
			};
			const audienceRates = {
				mumbai: 1e6,
				delhi: 12e5,
				bangalore: 1e6,
				hyderabad: 8e5,
				chennai: 72e4,
				kolkata: 72e4,
				pune: 6e5,
				ahmedabad: 6e5,
				other: 4e5
			};
			const brandStageMultipliers = {
				"Startup": 1,
				"Growing": 1,
				"Established": 1.1,
				"Enterprise": 1.2
			};
			const objectiveMultipliers = {
				"Brand Awareness": 1,
				"Sales": 1.2,
				"Engagement": 1,
				"Traffic": 1
			};
			const ageMultiplier = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			}[ageGroup || "all"] || 1;
			const locations = Array.isArray(location) ? location : [location];
			let totalRate = 0;
			let totalAudience = 0;
			locations.forEach((loc) => {
				const rate = baseRates[loc] || baseRates.other;
				const audience = audienceRates[loc] || audienceRates.other;
				totalRate += rate;
				totalAudience += audience;
			});
			const effectiveRate = locations.length > 0 ? totalRate : baseRates.other;
			const effectiveAudience = locations.length > 0 ? totalAudience : audienceRates.other;
			const brandStageMultiplier = brandStageMultipliers[brandStage] || 1;
			const objectiveMultiplier = objectiveMultipliers[objective] || 1;
			const monthlyRate = Math.round(effectiveRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
			const total = Math.round(monthlyRate * weeks);
			const cpm = effectiveAudience > 0 ? Math.round(monthlyRate / effectiveAudience * 1e3) : 100;
			const totalImpressions = effectiveAudience * weeks;
			const locationDetails = locations.map((loc) => {
				const locRate = baseRates[loc] || baseRates.other;
				const locAudience = audienceRates[loc] || audienceRates.other;
				const adjustedRate = Math.round(locRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
				const locCpm = locAudience > 0 ? Math.round(adjustedRate / locAudience * 1e3) : 100;
				const adjustedImpressions = locAudience;
				return {
					name: loc,
					min: adjustedRate,
					max: adjustedRate,
					description: `₹${adjustedRate.toLocaleString("en-IN")} per month`,
					impressions: adjustedImpressions,
					cpm: locCpm
				};
			});
			return {
				min: total,
				max: total,
				audience: {
					min: totalImpressions,
					max: totalImpressions
				},
				cpm,
				description: `₹${total.toLocaleString("en-IN")} for ${weeks} month${weeks > 1 ? "s" : ""}`,
				totalDescription: `₹${total.toLocaleString("en-IN")} total`,
				locationDetails
			};
		}
	},
	cinema: {
		campaignFocus: "Premium Audience Engagement",
		weeklyBudget: {
			min: 12e3,
			max: 21e3
		},
		coverage: "Running ads in multiplexes across major cities, reaching a premium audience during movie screenings. Rates based on 72 plays per day per screen, provided as monthly rates.",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const baseMonthlyRates = {
				mumbai: 21e3,
				delhi: 19e3,
				bangalore: 19500,
				hyderabad: 19500,
				chennai: 17e3,
				kolkata: 15e3,
				pune: 15500,
				ahmedabad: 15700,
				other: 12e3
			};
			const monthlyImpressions = {
				mumbai: 15e4,
				delhi: 15e4,
				bangalore: 13e4,
				hyderabad: 12e4,
				chennai: 11e4,
				kolkata: 1e5,
				pune: 9e4,
				ahmedabad: 9e4,
				other: 7e4
			};
			const brandStageMultipliers = {
				"Startup": .9,
				"Growing": 1,
				"Established": 1.1,
				"Enterprise": 1.2
			};
			const objectiveMultipliers = {
				"Brand Awareness": 1,
				"Sales": 1.1,
				"Engagement": 1,
				"Traffic": 1
			};
			const ageMultiplier = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			}[ageGroup || "all"] || 1;
			const locations = Array.isArray(location) ? location : [location];
			let totalMonthlyRate = 0;
			let totalMonthlyImpressions = 0;
			locations.forEach((loc) => {
				const monthlyRate = baseMonthlyRates[loc] || baseMonthlyRates.other;
				const impressions = monthlyImpressions[loc] || monthlyImpressions.other;
				totalMonthlyRate += monthlyRate;
				totalMonthlyImpressions += impressions;
			});
			const effectiveMonthlyRate = locations.length > 0 ? totalMonthlyRate : baseMonthlyRates.other;
			const effectiveImpressions = locations.length > 0 ? totalMonthlyImpressions : monthlyImpressions.other;
			const brandStageMultiplier = brandStageMultipliers[brandStage] || 1;
			const objectiveMultiplier = objectiveMultipliers[objective] || 1;
			const adjustedMonthlyRate = Math.round(effectiveMonthlyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
			const total = Math.round(adjustedMonthlyRate * weeks);
			const cpm = effectiveImpressions > 0 ? Math.round(adjustedMonthlyRate / effectiveImpressions * 1e3) : 100;
			const totalImpressions = effectiveImpressions * weeks;
			const locationDetails = locations.map((loc) => {
				const locMonthlyRate = baseMonthlyRates[loc] || baseMonthlyRates.other;
				const locImpressions = monthlyImpressions[loc] || monthlyImpressions.other;
				const adjustedLocMonthlyRate = Math.round(locMonthlyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
				const locCpm = locImpressions > 0 ? Math.round(adjustedLocMonthlyRate / locImpressions * 1e3) : 100;
				return {
					name: loc,
					min: adjustedLocMonthlyRate,
					max: adjustedLocMonthlyRate,
					description: `₹${adjustedLocMonthlyRate.toLocaleString("en-IN")} per month`,
					impressions: locImpressions,
					cpm: locCpm
				};
			});
			return {
				min: total,
				max: total,
				audience: {
					min: totalImpressions,
					max: totalImpressions
				},
				cpm,
				description: `₹${total.toLocaleString("en-IN")} for ${weeks} month${weeks > 1 ? "s" : ""}`,
				totalDescription: `₹${total.toLocaleString("en-IN")} total`,
				locationDetails
			};
		}
	},
	airport: {
		campaignFocus: "Affluent Travelers",
		weeklyBudget: {
			min: 8e5,
			max: 1e6
		},
		coverage: "Premium advertising space in airports targeting business and leisure travelers with high purchasing power.",
		getBudgetRange: function(weeks, location, brandStage, objective, ageGroup) {
			const primaryLocation = Array.isArray(location) ? location[0] : location;
			const locationRates = {
				mumbai: { min: 1e6 },
				delhi: { min: 1e6 },
				bangalore: { min: 1e6 },
				hyderabad: { min: 9e5 },
				chennai: { min: 9e5 },
				kolkata: { min: 8e5 },
				pune: { min: 8e5 },
				ahmedabad: { min: 8e5 },
				other: { min: 8e5 }
			};
			const locationReach = {
				mumbai: { reach: 37e5 },
				delhi: { reach: 52e5 },
				bangalore: { reach: 3e6 },
				hyderabad: { reach: 19e5 },
				chennai: { reach: 14e5 },
				kolkata: { reach: 13e5 },
				pune: { reach: 65e4 },
				ahmedabad: { reach: 85e4 },
				other: { reach: 89e5 }
			};
			const locRate = locationRates[primaryLocation] || locationRates.other;
			const locMin = locRate.min;
			locationReach[primaryLocation] || locationReach.other;
			const brandStageMultipliers = {
				"Startup": 1,
				"Growing": 1.1,
				"Established": 1.2,
				"Enterprise": 1.3
			};
			const objectiveMultipliers = {
				"Brand Awareness": 1.2,
				"Sales": 1.3,
				"Engagement": 1,
				"Traffic": 1
			};
			const ageMultiplier = {
				"18-24": 1.1,
				"25-34": 1.2,
				"35-44": 1,
				"45-54": .9,
				"55+": .8,
				"all": 1
			}[ageGroup || "all"] || 1;
			const brandStageMultiplier = brandStageMultipliers[brandStage] || 1;
			const objectiveMultiplier = objectiveMultipliers[objective] || 1;
			let finalRate = locMin * brandStageMultiplier * objectiveMultiplier * ageMultiplier;
			const total = Math.round(finalRate * weeks);
			return {
				min: total,
				max: total,
				description: `₹${formatNumber(total)} for ${weeks} month${weeks > 1 ? "s" : ""}`,
				locationRate: locRate,
				brandStageMultiplier,
				objectiveMultiplier
			};
		}
	}
};
var mediaTypes = [
	{
		id: "digital",
		label: "Digital",
		color: "bg-blue-500",
		weight: 40
	},
	{
		id: "tv",
		label: "Television",
		color: "bg-purple-500",
		weight: 35
	},
	{
		id: "radio",
		label: "Radio",
		color: "bg-green-500",
		weight: 25
	},
	{
		id: "print",
		label: "Print",
		color: "bg-amber-500",
		weight: 30
	},
	{
		id: "ooh",
		label: "Out of Home",
		color: "bg-red-500",
		weight: 25
	},
	{
		id: "cinema",
		label: "Cinema",
		color: "bg-pink-500",
		weight: 30
	},
	{
		id: "airport",
		label: "Airport",
		color: "bg-indigo-500",
		weight: 10
	}
];
var locations = [
	"Mumbai",
	"Delhi",
	"Bangalore",
	"Hyderabad",
	"Chennai",
	"Kolkata",
	"Pune",
	"Ahmedabad",
	"Other"
];
var brandStages = [
	"Startup",
	"Growing",
	"Established",
	"Enterprise"
];
var objectives = [
	"Brand Awareness",
	"Sales",
	"Engagement",
	"Traffic"
];
var educationTips = [
	{
		icon: Sparkles,
		title: "Start with Clear Objectives",
		description: "Define whether you're focusing on awareness, conversions, or brand building before allocating budget."
	},
	{
		icon: Calculator,
		title: "Follow the 70-20-10 Rule",
		description: "Allocate 70% to proven channels, 20% to promising opportunities, and 10% to experimental channels."
	},
	{
		icon: Zap,
		title: "Consider Seasonality",
		description: "Adjust your budget allocation based on seasonal trends and consumer behavior patterns."
	},
	{
		icon: ArrowRight,
		title: "Test and Optimize",
		description: "Start with smaller budgets to test channel effectiveness before scaling up investments."
	}
];
var platformNotices = {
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
		title: "Important Note",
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
var mediaCosts = [
	{
		name: "Digital",
		costRange: "₹5,000 - ₹10,000/week",
		bestUse: "Precise targeting, measurable results, lead generation",
		minBudget: "₹5,000",
		icon: TrendingUp
	},
	{
		name: "Television",
		costRange: "₹28,000 - ₹1,40,000/week",
		bestUse: "Broad reach, brand awareness, premium positioning",
		minBudget: "₹1,00,000",
		icon: Target
	},
	{
		name: "Radio",
		costRange: "₹1,00,000 - ₹3,00,000/week",
		bestUse: "Local markets, cost-effective frequency, jingle campaigns",
		minBudget: "₹1,00,000",
		icon: DollarSign
	},
	{
		name: "Print",
		costRange: "₹14,000 - ₹21,000/week",
		bestUse: "Specific demographics, credibility, local markets",
		minBudget: "₹14,000",
		icon: BookOpen
	},
	{
		name: "Out of Home",
		costRange: "₹40,000 - ₹1,20,000/month",
		bestUse: "High-traffic locations, 24/7 visibility, geographic targeting",
		minBudget: "₹40,000",
		icon: ChartColumn
	},
	{
		name: "Cinema",
		costRange: "₹12,000 - ₹21,000/screen/month",
		bestUse: "Premium audience, immersive experience, youth targeting",
		minBudget: "₹12,000",
		icon: Sparkles
	},
	{
		name: "Airport",
		costRange: "₹8,00,000 - ₹10,00,000/month",
		bestUse: "Affluent travelers, business professionals, long dwell time",
		minBudget: "₹8,00,000",
		icon: Zap
	}
];
var glossaryTerms = [
	{
		term: "CPM",
		definition: "Cost Per Mille - Cost per 1,000 impressions. Measures advertising cost efficiency."
	},
	{
		term: "Reach",
		definition: "The total number of unique people who see your advertisement at least once."
	},
	{
		term: "Frequency",
		definition: "The average number of times each person is exposed to your advertisement."
	},
	{
		term: "GRP",
		definition: "Gross Rating Points - Reach × Frequency. Standard metric for TV and radio campaigns."
	},
	{
		term: "Share of Voice",
		definition: "Your brand's advertising spend compared to total category advertising spend."
	},
	{
		term: "ROAS",
		definition: "Return on Ad Spend - Revenue generated for every rupee spent on advertising."
	}
];
var faqItems = [
	{
		question: "How accurate are the budget estimates?",
		answer: "Our estimates are based on current market rates and industry benchmarks. Actual costs may vary based on specific requirements, timing, and negotiations with media owners."
	},
	{
		question: "What's the minimum budget for multi-channel campaigns?",
		answer: "We recommend a minimum of ₹2-3 lakhs for effective multi-channel campaigns. This allows for meaningful presence across 2-3 channels with sufficient frequency."
	},
	{
		question: "Should I focus on awareness or performance marketing?",
		answer: "It depends on your objectives. New brands typically need 70% awareness/30% performance, while established brands can focus 50/50 or lean more towards performance marketing."
	},
	{
		question: "When should I increase my advertising budget?",
		answer: "Consider increasing budget during peak seasons, when launching new products, entering new markets, or when current campaigns are showing positive ROI with room to scale."
	},
	{
		question: "How do I measure campaign effectiveness?",
		answer: "Track metrics relevant to your objectives: brand lift studies for awareness, conversion rates for performance, reach/frequency for brand building, and ROAS for direct response campaigns."
	}
];
function BudgetEstimator() {
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		email: "",
		phone: "",
		company: "",
		mediaTypes: [],
		budget: 5e6,
		duration: 4,
		weeklyDuration: 4,
		monthlyDuration: 1,
		locations: [],
		brandStage: "Established",
		objective: "Brand Awareness",
		targetReach: 5e6,
		ageGroup: "all"
	});
	const [showResults, setShowResults] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({
		mediaTypes: "",
		contact: ""
	});
	const [isCalculating, setIsCalculating] = (0, import_react.useState)(false);
	const budgetRanges = (0, import_react.useMemo)(() => {
		const locationKeys = formData.locations.map((loc) => cityToConfigKey[loc] || "other");
		locationKeys[0];
		return formData.mediaTypes.map((mediaType) => {
			const mediaData = MEDIA_BUDGET_DATA[mediaType];
			if (mediaData?.getBudgetRange) {
				const duration = [
					"radio",
					"ooh",
					"cinema",
					"airport"
				].includes(mediaType) ? formData.monthlyDuration : formData.weeklyDuration;
				return mediaData.getBudgetRange(duration, locationKeys, formData.brandStage, formData.objective, formData.ageGroup);
			}
			return null;
		});
	}, [
		formData.mediaTypes,
		formData.locations,
		formData.weeklyDuration,
		formData.monthlyDuration,
		formData.brandStage,
		formData.objective,
		formData.ageGroup
	]);
	const budgetAllocation = (0, import_react.useMemo)(() => {
		const defaultAllocations = {
			digital: 40,
			tv: 35,
			radio: 25,
			print: 30,
			ooh: 25,
			cinema: 30,
			airport: 10
		};
		const totalAllocation = formData.mediaTypes.reduce((sum, media) => sum + (defaultAllocations[media] || 0), 0);
		if (totalAllocation === 0) return [];
		return formData.mediaTypes.map((mediaType, index) => {
			const allocation = (defaultAllocations[mediaType] || 0) / totalAllocation * 100;
			const suggestedSpend = formData.budget * (allocation / 100);
			const mediaData = MEDIA_BUDGET_DATA[mediaType];
			const budgetRangeData = budgetRanges[index];
			const actualSpend = budgetRangeData && "totalMin" in budgetRangeData ? budgetRangeData.totalMin : suggestedSpend;
			let estimatedReach;
			let cpm;
			if (mediaType === "digital") {
				const locationKeys = formData.locations.map((loc) => cityToConfigKey[loc] || "other");
				estimatedReach = 1e5 * Math.max(1, locationKeys.length);
				cpm = Math.round(actualSpend / (estimatedReach / 1e3));
			} else if (budgetRangeData && "audience" in budgetRangeData && "cpm" in budgetRangeData) {
				estimatedReach = budgetRangeData.audience.max;
				cpm = Math.round(actualSpend / (estimatedReach / 1e3));
			} else if (budgetRangeData && "audience" in budgetRangeData) {
				estimatedReach = budgetRangeData.audience.max;
				cpm = Math.round(actualSpend / (estimatedReach / 1e3));
			} else {
				const baseCpm = {
					tv: 300,
					radio: 175,
					print: 150,
					airport: 500
				}[mediaType] || 200;
				const brandStageMultiplier = formData.brandStage === "Startup" ? 1.2 : formData.brandStage === "Growing" ? 1.1 : formData.brandStage === "Established" ? 1 : .9;
				const objectiveMultiplier = formData.objective === "Sales" ? 1.2 : formData.objective === "Brand Awareness" ? 1 : 1.1;
				cpm = Math.round(baseCpm * brandStageMultiplier * objectiveMultiplier);
				estimatedReach = Math.round(actualSpend / cpm * 1e3);
			}
			return {
				media: mediaType,
				allocation: parseFloat(allocation.toFixed(1)),
				estimatedReach,
				costPerThousand: cpm,
				roi: {
					digital: 2.5,
					tv: 2,
					radio: 1.8,
					print: 1.3,
					ooh: 1.7,
					cinema: 2.2,
					airport: 2.5
				}[mediaType] || 1.5,
				suggestedSpend: actualSpend,
				weeklyBudget: mediaData?.weeklyBudget,
				campaignFocus: mediaData?.campaignFocus,
				coverage: mediaData?.coverage
			};
		});
	}, [
		formData.budget,
		formData.mediaTypes,
		formData.locations,
		formData.ageGroup,
		formData.brandStage,
		formData.objective,
		formData.weeklyDuration,
		formData.monthlyDuration,
		budgetRanges
	]);
	const handleMediaTypeChange = (media, checked) => {
		setFormData((prev) => {
			const newMediaTypes = checked ? [...prev.mediaTypes, media] : prev.mediaTypes.filter((type) => type !== media);
			return {
				...prev,
				mediaTypes: newMediaTypes
			};
		});
	};
	const handleLocationChange = (location, checked) => {
		setFormData((prev) => ({
			...prev,
			locations: checked ? [...prev.locations, location] : prev.locations.filter((loc) => loc !== location)
		}));
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		const newErrors = {
			mediaTypes: "",
			contact: ""
		};
		if (formData.mediaTypes.length === 0) newErrors.mediaTypes = "Please select at least one media type";
		if (!formData.name || !formData.email || !formData.phone || formData.phone.length !== 10) newErrors.contact = "Please fill in all required contact fields with valid 10-digit phone number";
		setErrors(newErrors);
		if (newErrors.mediaTypes || newErrors.contact) return;
		setIsCalculating(true);
		setTimeout(() => {
			setIsCalculating(false);
			setShowResults(true);
		}, 1500);
	};
	const formatCurrency = (value) => {
		return new Intl.NumberFormat("en-IN", {
			style: "currency",
			currency: "INR",
			minimumFractionDigits: 0,
			maximumFractionDigits: 0
		}).format(value);
	};
	const formatNumberSimple = (value) => {
		return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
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
								children: "SmartAds Advertising Budget Estimator"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-8",
								children: "Plan your campaign budget instantly across all media channels—get expert recommendations, cost breakdowns, and download-ready reports in seconds."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									className: "gap-2 bg-red-600 hover:bg-red-700 text-white",
									onClick: () => document.getElementById("campaign-form")?.scrollIntoView({ behavior: "smooth" }),
									children: ["Start Your Estimate ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "lg",
									variant: "outline",
									children: "View Sample Report"
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_budget_default,
								alt: "Budget Estimator Tool",
								className: "rounded-lg shadow-lg max-w-full h-auto"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-6xl mx-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-3 gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Smart Allocation"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "AI-powered budget distribution across optimal media channels"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-6 w-6 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Instant Results"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Get comprehensive estimates and recommendations in real-time"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-6 w-6 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Expert Insights"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Professional recommendations based on industry benchmarks"
										})
									]
								})
							})
						]
					})
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-3xl tracking-tight mb-4",
						children: "How Budget Estimator Works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-2xl mx-auto",
						children: "Plan your advertising budget in 4 simple steps with AI-powered allocation and expert insights."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
					children: [
						{
							step: 1,
							title: "Fill Details",
							desc: "Enter your contact information to get started with the budget planning process.",
							icon: Users
						},
						{
							step: 2,
							title: "Media Type Location & Duration",
							desc: "Choose media types, campaign duration, and target locations for your budget.",
							icon: Calculator
						},
						{
							step: 3,
							title: "Goals",
							desc: "Define campaign objectives and budget range for optimal allocation.",
							icon: Target
						},
						{
							step: 4,
							title: "Submit & Get Rates",
							desc: "Receive instant budget breakdown and media allocation recommendations.",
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
				id: "campaign-form",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16 py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-6xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-3xl tracking-tight mb-3",
								children: "Budget Estimator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground max-w-2xl",
								children: "Campaign Details"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid lg:grid-cols-1 gap-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Contact Information" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Enter your details to get started" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSubmit,
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "name",
													children: "Name *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "name",
													placeholder: "Your name",
													value: formData.name,
													onChange: (e) => setFormData({
														...formData,
														name: e.target.value
													}),
													required: true,
													className: "mt-2"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "email",
													children: "Email *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "email",
													type: "email",
													placeholder: "your.email@example.com",
													value: formData.email,
													onChange: (e) => setFormData({
														...formData,
														email: e.target.value
													}),
													required: true,
													className: "mt-2"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "phone",
													children: "Phone *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex mt-2",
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
													children: "Company"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "company",
													placeholder: "Your company name",
													value: formData.company,
													onChange: (e) => setFormData({
														...formData,
														company: e.target.value
													}),
													className: "mt-2"
												})] })
											]
										}),
										errors.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-red-500",
											children: errors.contact
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Media Types *" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 md:grid-cols-4 gap-4 mt-2",
												children: mediaTypes.map((media) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														id: `media-${media.id}`,
														checked: formData.mediaTypes.includes(media.id),
														onCheckedChange: (checked) => handleMediaTypeChange(media.id, checked)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `media-${media.id}`,
														className: "cursor-pointer",
														children: media.label
													})]
												}, media.id))
											}),
											errors.mediaTypes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-red-500 mt-2",
												children: errors.mediaTypes
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-between mb-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["Budget: ", formatCurrency(formData.budget)] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
												min: 1e5,
												max: 1e7,
												step: 1e5,
												value: [formData.budget],
												onValueChange: ([value]) => setFormData({
													...formData,
													budget: value
												}),
												className: "w-full"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-sm text-muted-foreground mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹1L" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹1Cr" })]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [formData.mediaTypes.some((m) => [
											"digital",
											"tv",
											"print"
										].includes(m)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex justify-between mb-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
														"Weekly Duration: ",
														formData.weeklyDuration,
														" week",
														formData.weeklyDuration > 1 ? "s" : "",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs text-muted-foreground ml-2",
															children: "(Digital, TV, Print)"
														})
													] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
													min: 1,
													max: 12,
													step: 1,
													value: [formData.weeklyDuration],
													onValueChange: ([value]) => setFormData({
														...formData,
														weeklyDuration: value
													}),
													className: "w-full"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between text-sm text-muted-foreground mt-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1 week" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12 weeks" })]
												})
											]
										}), formData.mediaTypes.some((m) => [
											"radio",
											"ooh",
											"cinema",
											"airport"
										].includes(m)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-between mb-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
													"Monthly Duration: ",
													formData.monthlyDuration,
													" month",
													formData.monthlyDuration > 1 ? "s" : "",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-muted-foreground ml-2",
														children: "(Radio, OOH, Cinema, Airport)"
													})
												] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
												min: 1,
												max: 36,
												step: 1,
												value: [formData.monthlyDuration],
												onValueChange: ([value]) => setFormData({
													...formData,
													monthlyDuration: value
												}),
												className: "w-full"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-sm text-muted-foreground mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1 month" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "36 months" })]
											})
										] })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Select Locations" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2",
											children: locations.map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center space-x-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													id: `location-${location}`,
													checked: formData.locations.includes(location),
													onCheckedChange: (checked) => handleLocationChange(location, checked)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `location-${location}`,
													className: "cursor-pointer",
													children: location
												})]
											}, location))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-3 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Brand Stage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.brandStage,
													onValueChange: (value) => setFormData({
														...formData,
														brandStage: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "mt-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select brand stage" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: brandStages.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: stage,
														children: stage
													}, stage)) })]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign Objective" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.objective,
													onValueChange: (value) => setFormData({
														...formData,
														objective: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "mt-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select objective" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: objectives.map((obj) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: obj,
														children: obj
													}, obj)) })]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target Reach" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													value: formData.targetReach,
													onChange: (e) => setFormData({
														...formData,
														targetReach: Number(e.target.value)
													}),
													placeholder: "Enter target reach",
													className: "mt-2"
												})] })
											]
										}),
										formData.mediaTypes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4 p-4 bg-muted/30 rounded-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold",
												children: "Target Demographics"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Age Group" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.ageGroup,
												onValueChange: (value) => setFormData({
													...formData,
													ageGroup: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													className: "mt-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select age group" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "all",
														children: "All Ages"
													}),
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
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											size: "lg",
											className: "w-full bg-red-600 hover:bg-red-700 text-white",
											disabled: formData.mediaTypes.length === 0 || isCalculating,
											children: isCalculating ? "Calculating..." : "Calculate Budget Allocation"
										})
									]
								}) })]
							})
						})]
					})
				})
			}),
			showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Budget Allocation Results"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Optimized media plan based on your requirements"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							budgetAllocation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "hover:shadow-lg transition-all duration-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "pt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col md:flex-row md:justify-between md:items-start gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-3 mb-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-3 h-3 rounded-full ${item.media === "tv" ? "bg-blue-500" : item.media === "digital" ? "bg-green-500" : item.media === "radio" ? "bg-purple-500" : item.media === "ooh" ? "bg-red-500" : item.media === "print" ? "bg-amber-500" : item.media === "cinema" ? "bg-pink-500" : item.media === "airport" ? "bg-indigo-500" : "bg-gray-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-lg font-semibold text-foreground capitalize",
														children: item.media
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mb-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-medium text-foreground",
														children: "Campaign Focus"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: item.campaignFocus
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mb-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-medium text-foreground",
														children: "Duration"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: [
															"radio",
															"ooh",
															"cinema",
															"airport"
														].includes(item.media) ? `${formData.monthlyDuration} month${formData.monthlyDuration > 1 ? "s" : ""}` : `${formData.weeklyDuration} week${formData.weeklyDuration > 1 ? "s" : ""}`
													})]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full md:w-3/4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white border rounded-lg p-3 h-full",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1",
														children: "Estimated Cost Range"
													}), (() => {
														const mediaIndex = formData.mediaTypes.indexOf(item.media);
														const rangeData = budgetRanges[mediaIndex];
														if (rangeData && "description" in rangeData) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-lg font-semibold text-foreground",
															children: rangeData.description
														});
														else if (rangeData && "totalDescription" in rangeData) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-lg font-semibold text-foreground",
															children: String(rangeData.totalDescription)
														});
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-gray-500",
															children: "Select a location"
														});
													})()]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-blue-50 border border-blue-100 rounded-lg p-3 h-full",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-medium text-blue-700 uppercase tracking-wider mb-1",
															children: "Suggested Spend"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xl font-bold text-blue-600",
															children: formatCurrency(item.suggestedSpend)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs text-blue-500 mt-1",
															children: [item.allocation, "% of budget"]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-green-50 border border-green-100 rounded-lg p-3 h-full",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-medium text-green-700 uppercase tracking-wider mb-2",
															children: "CPM"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xl font-bold text-green-600",
															children: ["₹", formatNumberSimple(item.costPerThousand)]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-green-500 mt-1",
															children: "Cost per 1,000"
														})
													]
												})
											]
										})]
									})
								})
							}, item.media)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 pt-3 border-t",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total Budget:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCurrency(formData.budget) })]
								})
							}),
							formData.mediaTypes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold text-foreground",
									children: "Platform-Specific Notes"
								}), formData.mediaTypes.map((mediaType) => {
									const notice = platformNotices[mediaType];
									if (!notice) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "bg-yellow-50 border-yellow-200",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "pt-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
												className: "font-semibold text-yellow-800 mb-2",
												children: notice.title
											}), Array.isArray(notice.content) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "text-sm text-yellow-700 space-y-1 list-disc list-inside",
												children: notice.content.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, idx))
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-yellow-700",
												children: notice.content
											})]
										})
									}, mediaType);
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
									toolType: "budget",
									formData: {
										budgetMediaTypes: formData.mediaTypes,
										budgetAgeGroup: formData.ageGroup,
										budgetDuration: `${formData.weeklyDuration} weeks / ${formData.monthlyDuration} months`,
										name: formData.name,
										email: formData.email,
										phone: formData.phone,
										company: formData.company,
										locations: formData.locations,
										weeklyDuration: formData.weeklyDuration,
										monthlyDuration: formData.monthlyDuration,
										brandStage: formData.brandStage,
										objective: formData.objective,
										targetReach: formData.targetReach,
										budget: formData.budget
									},
									estimates: {
										budgetAllocation,
										budgetRanges: budgetRanges.filter((r) => r !== null).map((r) => ({ description: r.description })),
										budget: formData.budget
									},
									buttonText: "Download Budget Estimate PDF",
									size: "lg",
									className: "w-full"
								})
							})
						]
					})]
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
							children: "Budget Planning Education Center"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Master the art of advertising budget allocation with expert insights and industry best practices"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "tips",
						className: "w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "grid w-full grid-cols-2 sm:grid-cols-4 max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "tips",
										children: "Tips"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "media-costs",
										children: "Media Costs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "glossary",
										children: "Glossary"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "faq",
										children: "FAQ"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "tips",
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
									children: educationTips.map((tip, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "hover:shadow-lg transition-all duration-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "pt-6",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tip.icon, { className: "h-6 w-6 text-primary" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold mb-2",
													children: tip.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground",
													children: tip.description
												})
											]
										})
									}, index))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "media-costs",
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6",
									children: mediaCosts.map((media, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "hover:shadow-lg transition-all duration-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "pt-6",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(media.icon, { className: "h-6 w-6 text-primary" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold mb-2",
													children: media.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between text-sm",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-muted-foreground",
																children: "Cost Range:"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium",
																children: media.costRange
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between text-sm",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-muted-foreground",
																children: "Best Use:"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium text-right text-xs",
																children: media.bestUse
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between text-sm",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-muted-foreground",
																children: "Min Budget:"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium",
																children: media.minBudget
															})]
														})
													]
												})
											]
										})
									}, index))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "glossary",
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: glossaryTerms.map((term, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "hover:shadow-lg transition-all duration-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
											className: "pt-6",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5 text-primary" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold mb-2",
													children: term.term
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground",
													children: term.definition
												})] })]
											})
										})
									}, index))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "faq",
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: faqItems.map((faq, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "hover:shadow-lg transition-all duration-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
											className: "pt-6",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-primary" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold mb-2",
													children: faq.question
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground",
													children: faq.answer
												})] })]
											})
										})
									}, index))
								})
							})
						]
					})]
				})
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
							children: "Get personalized guidance from our advertising specialists to maximize your campaign effectiveness"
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
											children: "10+ Years Experience"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Our team has managed advertising campaigns across India, understanding every nuance of the media landscape."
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
											children: "Leverage our direct relationships with media partners for better rates and placements."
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
											children: "Get personalized consultation from our advertising specialists"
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetEstimator, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
