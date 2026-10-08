import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as MapPin, D as Globe, F as CircleQuestionMark, J as Award, V as Check, X as ArrowRight, b as Monitor, c as TrendingUp, f as Smartphone, i as Users, o as Tv, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { t as Checkbox } from "./checkbox-32OkztLi.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-ul-8h5_d.mjs";
import { t as Separator } from "./separator-B1noE-GR.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-CN6bgZ7I.mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DATgwLk3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ipl-budget-estimator-DUXpR5bH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_ipl_default = "/assets/tool-ipl-Bc85-Ljb.jpg";
var matchFormats = [
	"TV (Star Sports)",
	"Digital OTT (JioCinema/Hotstar)",
	"Both TV & Digital",
	"On-Ground Branding",
	"Team Jersey Branding"
];
var matchCounts = [
	"Entire Season",
	"Playoffs Only",
	"Specific Matches"
];
var objectives = [
	"Brand Awareness",
	"Product Launch",
	"Lead Generation",
	"Customer Engagement"
];
var teams = [
	"Mumbai Indians",
	"Chennai Super Kings",
	"Royal Challengers Bangalore",
	"Kolkata Knight Riders",
	"Delhi Capitals",
	"Punjab Kings",
	"Rajasthan Royals",
	"Sunrisers Hyderabad",
	"Gujarat Titans",
	"Lucknow Super Giants"
];
var allMediaTypes = {
	tv: [
		"TV: 10-sec Spot",
		"TV: 20-sec Spot",
		"TV: Sponsorships",
		"TV: Branded Segments"
	],
	digital: [
		"Digital: Pre-roll ads",
		"Digital: Mid-roll ads",
		"Digital: Interactive cards",
		"Digital: In-app banners",
		"Digital: Masthead"
	],
	onGround: [
		"Stadium Branding",
		"Boundary Rope Branding",
		"Dugout Branding",
		"LED Perimeter Boards",
		"Pitch Mat Branding"
	]
};
var IPL_RATE_DATA = {
	currency: "INR",
	notes: "Rates based on 2025 IPL advertising market data (asking rates). Actual realized rates subject to negotiation, package volume, and inventory availability, often resulting in 20-40% discount on spot rates for large deals.",
	tv_advertising: { star_sports_network: {
		spot_rates_per_10_seconds: {
			opening_ceremony: {
				cost: 25e5,
				reach_mn: 22,
				trp: 14,
				notes: "Premium opening ceremony rates."
			},
			final_match: {
				cost: 25e5,
				reach_mn: 235,
				trp: 16.5,
				notes: "₹25L per 10-sec spot - final-season rate."
			},
			qualifier_1: {
				cost: 18e5,
				reach_mn: 190,
				trp: 12.5,
				notes: "₹18L SD+HD per spot."
			},
			qualifier_2: {
				cost: 18e5,
				reach_mn: 185,
				trp: 11.5,
				notes: "₹18L SD+HD per spot."
			},
			eliminator: {
				cost: 18e5,
				reach_mn: 180,
				trp: 10.5,
				notes: "₹18L SD+HD per spot."
			},
			weekend_league_matches: {
				cost: 18e5,
				reach_mn: 170,
				trp: 8.8,
				notes: "₹18L SD+HD per spot."
			},
			weekday_prime_time_matches: {
				cost: 18e5,
				reach_mn: 150,
				trp: 7.5,
				notes: "₹18L SD+HD per spot."
			},
			weekday_early_matches_regional: {
				cost: 15e5,
				reach_mn: 145,
				trp: 4.5,
				notes: "₹15L SD per spot."
			},
			specific_matches_prime: {
				cost: 18e5,
				reach_mn: 160,
				trp: 7.8,
				notes: "₹18L SD+HD per spot."
			},
			specific_matches_regular: {
				cost: 15e5,
				reach_mn: 145,
				trp: 6.5,
				notes: "₹15L SD per spot."
			}
		},
		sponsorship_packages: {
			co_presenting_sponsor: {
				season_cost: 18e8,
				benefits: [
					"High-frequency spots",
					"Exclusive segment ownership",
					"Extensive branding"
				],
				notes: "₹160-200 Cr range - mid estimate."
			},
			associate_sponsor_package: {
				season_cost: 9e8,
				benefits: [
					"High visibility spots",
					"In-match integration",
					"Brand logo on scorecard"
				],
				notes: "₹80-100 Cr range - mid estimate."
			},
			strategic_timeout: {
				per_match_cost: 25e6,
				per_season_cost: 5e8,
				duration_seconds: 120,
				notes: "₹40-60 Cr per season."
			},
			powerplay_sponsor: {
				per_match_cost: 18e6,
				per_season_cost: 625e6,
				notes: "₹50-75 Cr per season."
			},
			toss_sponsor: {
				per_match_cost: 1e7,
				per_season_cost: 2e8,
				visibility_seconds: 180,
				notes: "₹15-25 Cr per season."
			}
		}
	} },
	digital_ott_advertising: { jiocinema_free_stream: {
		video_ads_hh_web: {
			pre_roll_10s_ros: {
				cpm_rs: 315,
				min_budget: 1e6,
				completion_rate: 88,
				reach_potential_mn: 925,
				notes: "₹315 CPM live pre-roll - 2025 inventory."
			},
			mid_roll_10s_ros: {
				cpm_rs: 315,
				min_budget: 1e6,
				completion_rate: 82,
				reach_potential_mn: 875,
				notes: "₹315 CPM live mid-roll - 2025 inventory."
			},
			pre_roll_10s_targeted: {
				cpm_rs: 340,
				min_budget: 15e5,
				completion_rate: 85,
				reach_potential_mn: 925,
				notes: "₹340 CPM mobile video targeted."
			},
			mid_roll_10s_targeted: {
				cpm_rs: 340,
				min_budget: 2e6,
				completion_rate: 78,
				reach_potential_mn: 875,
				notes: "₹340 CPM mobile video targeted."
			},
			vod: {
				cpm_rs: 190,
				min_budget: 1e6,
				completion_rate: 75,
				reach_potential_mn: 800,
				notes: "₹190 CPM VOD - 2025 inventory."
			}
		},
		connected_tv_ads_ctv: {
			spot_10s_per_spot: {
				cost: 8e5,
				reach_potential_mn: 1.5,
				completion_rate: 95,
				notes: "₹7.5-8.5L CTV 10-sec spot - 2025 rate."
			},
			ctv_mid_roll_10s_cpm: {
				cpm_rs: 650,
				min_budget: 5e6,
				completion_rate: 92,
				reach_potential_mn: 100,
				notes: "₹650 CPM CTV - 2025 rate."
			}
		},
		innovative_formats: {
			interactive_cards_per_match: {
				cost: 11e5,
				min_budget: 11e5,
				completion_rate: 0,
				reach_potential_mn: 150,
				notes: "₹7-15L per match interactive features."
			},
			in_app_banners_cpm: {
				cpm_rs: 75,
				min_budget: 5e5,
				completion_rate: 0,
				reach_potential_mn: 775,
				notes: "₹75 CPM display/masthead - 2025 inventory."
			},
			masthead_non_match_day: {
				cost: 625e4,
				min_budget: 625e4,
				completion_rate: 0,
				reach_potential_mn: 300,
				notes: "₹50-75L per non-match day."
			},
			masthead_match_day: {
				cost: 1125e4,
				min_budget: 1125e4,
				completion_rate: 0,
				reach_potential_mn: 500,
				notes: "₹75L-1.5Cr per match day premium."
			}
		}
	} },
	stadium_on_ground_branding: {
		perimeter_advertising: {
			led_perimeter_boards_prime_position: {
				per_match_cost: 165e4,
				season_cost: 5e8,
				visibility_rating: 9.5,
				screen_time_seconds_per_match: 240,
				notes: "₹8-25 lakh/match IPL LED perimeter - 2025 indicative."
			},
			boundary_rope_branding: {
				per_match_cost: 6e5,
				season_cost: 325e6,
				visibility_rating: 8.5,
				screen_time_seconds_per_match: 180,
				notes: "₹2-10 lakh/match boundary rope - 2025 indicative."
			},
			sight_screen_static: {
				per_match_cost: 65e4,
				season_cost: 1e8,
				visibility_rating: 7,
				notes: "₹3-10 lakh/match static perimeter - 2025 indicative."
			}
		},
		player_and_equipment_branding: {
			player_dugout_branding: {
				per_match_cost: 7e5,
				season_cost: 2e8,
				visibility_rating: 8,
				notes: "₹2-12 lakh/match dugout branding - 2025 indicative."
			},
			pitch_mat_branding: {
				per_match_cost: 11e5,
				season_cost: 4e8,
				visibility_rating: 7.5,
				notes: "₹30-50 Cr exclusive very high visibility."
			}
		}
	},
	team_sponsorships: {
		jersey_sponsorship_front_of_shirt: {
			"Mumbai Indians": {
				season_cost: 25e6,
				fan_base_mn: 28,
				social_reach_mn: 45,
				popularity_index: 10,
				notes: "₹2.5 Cr - starting from 2 Cr base."
			},
			"Chennai Super Kings": {
				season_cost: 24e6,
				fan_base_mn: 26,
				social_reach_mn: 40,
				popularity_index: 9.8,
				notes: "₹2.4 Cr - starting from 2 Cr base."
			},
			"Royal Challengers Bangalore": {
				season_cost: 23e6,
				fan_base_mn: 24,
				social_reach_mn: 38,
				popularity_index: 9.5,
				notes: "₹2.3 Cr - starting from 2 Cr base."
			},
			"Kolkata Knight Riders": {
				season_cost: 22e6,
				fan_base_mn: 20,
				social_reach_mn: 30,
				popularity_index: 8.5,
				notes: "₹2.2 Cr - starting from 2 Cr base."
			},
			"Delhi Capitals": {
				season_cost: 21e6,
				fan_base_mn: 15,
				social_reach_mn: 22,
				popularity_index: 7.5,
				notes: "₹2.1 Cr - starting from 2 Cr base."
			},
			"Gujarat Titans": {
				season_cost: 205e5,
				fan_base_mn: 12,
				social_reach_mn: 18,
				popularity_index: 7,
				notes: "₹2.05 Cr - starting from 2 Cr base."
			},
			"Lucknow Super Giants": {
				season_cost: 2e7,
				fan_base_mn: 10,
				social_reach_mn: 16,
				popularity_index: 6.8,
				notes: "₹2.0 Cr - starting from 2 Cr base."
			},
			"Rajasthan Royals": {
				season_cost: 201e5,
				fan_base_mn: 9,
				social_reach_mn: 14,
				popularity_index: 6.5,
				notes: "₹2.01 Cr - starting from 2 Cr base."
			},
			"Punjab Kings": {
				season_cost: 202e5,
				fan_base_mn: 8,
				social_reach_mn: 13,
				popularity_index: 6,
				notes: "₹2.02 Cr - starting from 2 Cr base."
			},
			"Sunrisers Hyderabad": {
				season_cost: 203e5,
				fan_base_mn: 7,
				social_reach_mn: 12,
				popularity_index: 5.8,
				notes: "₹2.03 Cr - starting from 2 Cr base."
			}
		},
		auxiliary_sponsorships: {
			sleeve_sponsorship_multiplier: .3,
			helmet_sponsorship_multiplier: .2,
			leading_arm_sponsorship_multiplier: .15,
			base_rate_application: "₹0.6 Cr/year each sleeve sponsorship - 30% of jersey.",
			notes: "Sleeve: 0.30x of front shirt. Helmet: 0.20x of front shirt. Back: ~₹0.4-0.5 Cr/year."
		}
	},
	multipliers_and_modifiers: {
		city_venue_multipliers: {
			mumbai_wankhede: 1.2,
			chennai_chepauk: 1.15,
			bangalore_chinnaswamy: 1.25,
			delhi_kotla: 1.15,
			kolkata_eden: 1.1,
			ahmedabad_narendra_modi: 1.1,
			hyderabad_uppal: 1.05,
			lucknow_ekana: 1.05,
			jaipur_sawai: 1,
			punjab_home_venue: 1,
			pune_mca: 1,
			indore_holkar: 1
		},
		match_duration_impact: {
			entire_season_74_matches: .6,
			playoffs_only_4_matches: 1.08,
			specific_matches_10_default: .78
		},
		team_performance_multipliers_for_spot_buys: {
			csk_vs_mi: 1.5,
			csk_vs_rcb: 1.4,
			top_4_team_match: 1.2,
			mid_vs_bottom_team_match: .9
		}
	},
	audience_demographics_targeting_costs: {
		premium_targeting_surcharge_percent: .25,
		surcharge_applies_to: "Digital CPM/Cost for specific demographic/geographic targeting.",
		age_group_multipliers: {
			"18_25_sec_a_b": 1.4,
			"26_35_sec_a_b": 1.5,
			"36_45_sec_a_b": 1.2,
			"46_plus": .9
		},
		language_feed_multipliers: {
			english_hd: 1.25,
			regional_tamil_telugu_kannada: 1.15,
			hindi_sd: 1
		}
	},
	budget_and_discount_rules: {
		minimum_spends_inr: {
			tv_broadcast_campaign: 5e7,
			digital_video_campaign: 1e7,
			full_season_stadium_branding: 5e7
		},
		package_discounts_multiplier: {
			full_season_associate_sponsor_tv: .88,
			digital_full_season_mid_roll: .9,
			multi_platform_tv_digital_bundle: .85,
			early_bird_booking_pre_jan: .92
		}
	},
	performance_benchmarks: {
		tv_viewership_data: {
			average_match_viewers_mn: 10.5,
			final_match_peak_concurrency_mn: 65,
			total_reach_cumulative_mn: 550,
			average_trp: 7
		},
		digital_metrics_jiocinema: {
			total_viewership_cumulative_mn: 650,
			average_ctr_display_percent: .7,
			video_completion_rate_percent: 80,
			brand_lift_study_positive_change_percent: 15
		}
	},
	campaign_objective_multipliers: {
		"Brand Awareness": {
			tv: 1,
			digital: 1,
			reach_boost: 1.05
		},
		"Product Launch": {
			tv: 1.15,
			digital: 1.2,
			reach_boost: 1.1
		},
		"Lead Generation": {
			tv: 1.1,
			digital: 1.3,
			reach_boost: .9
		},
		"Customer Engagement": {
			tv: 1.1,
			digital: 1.4,
			reach_boost: 1.05
		}
	},
	team_targeting_multipliers: {
		"Mumbai Indians": 1.12,
		"Chennai Super Kings": 1.08,
		"Royal Challengers Bangalore": 1.04,
		"Kolkata Knight Riders": .96,
		"Delhi Capitals": .88,
		"Punjab Kings": .8,
		"Rajasthan Royals": .8,
		"Sunrisers Hyderabad": .8,
		"Gujarat Titans": .92,
		"Lucknow Super Giants": .84
	},
	ad_format_costs: {
		"TV: 10-sec Spot": {
			multiplier: 1,
			base_format: true,
			notes: "Base rate per match type"
		},
		"TV: 20-sec Spot": {
			multiplier: 1.8,
			base_format: true,
			notes: "1.8x multiplier vs 10-sec"
		},
		"TV: Sponsorships": {
			multiplier: 3.5,
			base_format: false,
			fixed_cost: 9e8,
			notes: "₹80-100 Cr associate sponsor package"
		},
		"TV: Branded Segments": {
			multiplier: 2.2,
			base_format: false,
			fixed_cost: 25e7,
			notes: "₹20-30 Cr recurring branded feature"
		},
		"Digital: Pre-roll ads": {
			multiplier: 1,
			base_format: true,
			cpm_base: 300,
			notes: "₹250-350 CPM ROS"
		},
		"Digital: Mid-roll ads": {
			multiplier: .9,
			base_format: true,
			cpm_base: 270,
			notes: "₹220-320 CPM - slightly lower than pre-roll"
		},
		"Digital: Interactive cards": {
			multiplier: 2,
			base_format: false,
			fixed_cost: 11e5,
			notes: "₹7-15L per match interactive features"
		},
		"Digital: In-app banners": {
			multiplier: .8,
			base_format: true,
			cpm_base: 100,
			notes: "₹75-125 CPM display ads"
		},
		"Digital: Masthead": {
			multiplier: 4,
			base_format: false,
			fixed_cost: 1125e4,
			notes: "₹75L-1.5Cr per match day premium"
		}
	},
	calculation_logic: {
		match_count: {
			"Entire Season": 70,
			"Playoffs Only": 4,
			"Specific Matches": 10
		},
		match_type_selection: {
			"Entire Season": "weekend_league_matches",
			"Playoffs Only": "qualifier_1",
			"default": "weekday_prime_time_matches"
		}
	}
};
function calculateIPLEstimate(formData) {
	const { matchFormat, matchCount, mediaTypes: selectedMediaTypes, targetTeams, objective } = formData;
	if (!matchFormat) return {
		estimatedBudget: 0,
		budgetRange: "₹0",
		breakdown: [],
		warning: "Please select match format"
	};
	if (matchFormat !== "Team Jersey Branding" && (!selectedMediaTypes || selectedMediaTypes.length === 0)) return {
		estimatedBudget: 0,
		budgetRange: "₹0",
		breakdown: [],
		warning: "Please select media types"
	};
	const numMatches = IPL_RATE_DATA.calculation_logic.match_count[matchCount] || 10;
	const matchType = IPL_RATE_DATA.calculation_logic.match_type_selection[matchCount] || IPL_RATE_DATA.calculation_logic.match_type_selection.default;
	let objectiveMultiplier = {
		tv: 1,
		digital: 1,
		reach_boost: 1
	};
	if (objective) {
		const objKey = objective;
		if (IPL_RATE_DATA.campaign_objective_multipliers[objKey]) objectiveMultiplier = IPL_RATE_DATA.campaign_objective_multipliers[objKey];
	}
	let teamMultiplier = 1;
	if (targetTeams && targetTeams.length > 0) {
		const teamFactors = targetTeams.map((team) => IPL_RATE_DATA.team_targeting_multipliers[team] || 1);
		teamMultiplier = teamFactors.reduce((sum, factor) => sum + factor, 0) / teamFactors.length;
	}
	const cityMultiplier = 1;
	const durationMultiplier = IPL_RATE_DATA.multipliers_and_modifiers.match_duration_impact[matchCount] || 1;
	let totalCost = 0;
	let totalReach = 0;
	const breakdown = [];
	const tvOptions = selectedMediaTypes.filter((m) => m.startsWith("TV:"));
	if (tvOptions.length > 0 && (matchFormat === "TV (Star Sports)" || matchFormat === "Both TV & Digital")) {
		const tvRates = IPL_RATE_DATA.tv_advertising.star_sports_network.spot_rates_per_10_seconds;
		const baseRate = tvRates[matchType]?.cost || 17e5;
		tvRates[matchType]?.reach_mn;
		tvOptions.forEach((tvOption) => {
			const formatData = IPL_RATE_DATA.ad_format_costs[tvOption];
			if (formatData) {
				let tvCost = 0;
				let tvReach = 0;
				if (formatData.base_format) {
					tvCost = baseRate * formatData.multiplier * numMatches;
					tvReach = 235e6;
				} else {
					tvCost = formatData.fixed_cost || 0;
					tvReach = 235e6;
				}
				tvCost *= objectiveMultiplier.tv * teamMultiplier * cityMultiplier * durationMultiplier;
				tvReach *= objectiveMultiplier.reach_boost;
				totalCost += tvCost;
				totalReach += tvReach;
				breakdown.push({
					mediaType: "TV Advertising",
					format: tvOption,
					matches: numMatches,
					cost: tvCost,
					reach: tvReach
				});
			}
		});
	}
	const digitalOptions = selectedMediaTypes.filter((m) => m.startsWith("Digital:"));
	if (digitalOptions.length > 0 && (matchFormat === "Digital OTT (JioCinema/Hotstar)" || matchFormat === "Both TV & Digital")) digitalOptions.forEach((digitalOption) => {
		const formatData = IPL_RATE_DATA.ad_format_costs[digitalOption];
		if (formatData) {
			let digitalCost = 0;
			let digitalReach = 0;
			if (formatData.base_format && formatData.cpm_base) {
				digitalCost = numMatches * 1e6 / 1e3 * formatData.cpm_base * formatData.multiplier;
				digitalReach = 652e6;
			} else {
				digitalCost = (formatData.fixed_cost || 0) * numMatches;
				digitalReach = 652e6;
			}
			const minSpend = IPL_RATE_DATA.budget_and_discount_rules.minimum_spends_inr.digital_video_campaign;
			if (digitalCost < minSpend) digitalCost = minSpend;
			digitalCost *= objectiveMultiplier.digital * teamMultiplier * cityMultiplier * durationMultiplier;
			totalCost += digitalCost;
			totalReach += digitalReach;
			breakdown.push({
				mediaType: "Digital OTT",
				format: digitalOption,
				matches: numMatches,
				cost: digitalCost,
				reach: digitalReach
			});
		}
	});
	const onGroundOptions = selectedMediaTypes.filter((m) => !m.startsWith("TV:") && !m.startsWith("Digital:"));
	if (onGroundOptions.length > 0 && matchFormat === "On-Ground Branding") onGroundOptions.forEach((onGroundOption) => {
		let onGroundCost = 0;
		const stadiumRates = IPL_RATE_DATA.stadium_on_ground_branding;
		if (onGroundOption === "LED Perimeter Boards") onGroundCost = stadiumRates.perimeter_advertising.led_perimeter_boards_prime_position.season_cost;
		else if (onGroundOption === "Boundary Rope Branding") onGroundCost = stadiumRates.perimeter_advertising.boundary_rope_branding.season_cost;
		else if (onGroundOption === "Dugout Branding") onGroundCost = stadiumRates.player_and_equipment_branding.player_dugout_branding.season_cost;
		else if (onGroundOption === "Pitch Mat Branding") onGroundCost = stadiumRates.player_and_equipment_branding.pitch_mat_branding.season_cost;
		else onGroundCost = 5e7;
		const onGroundReach = 425e5;
		onGroundCost *= cityMultiplier;
		totalCost += onGroundCost;
		totalReach += onGroundReach;
		breakdown.push({
			mediaType: "On-Ground Branding",
			format: onGroundOption,
			duration: "Full Season",
			cost: onGroundCost,
			reach: onGroundReach
		});
	});
	if (matchFormat === "Team Jersey Branding") {
		let jerseyCost = 0;
		let jerseyReach = 0;
		if (targetTeams.length > 0) {
			const jerseyData = IPL_RATE_DATA.team_sponsorships?.jersey_sponsorship_front_of_shirt || {};
			targetTeams.forEach((team) => {
				const teamData = jerseyData[team];
				if (teamData) {
					jerseyCost += teamData.season_cost;
					jerseyReach += 13e7;
				}
			});
		} else {
			const jerseyData = IPL_RATE_DATA.team_sponsorships?.jersey_sponsorship_front_of_shirt || {};
			const jerseyCosts = Object.values(jerseyData);
			jerseyCost = jerseyCosts.length > 0 ? jerseyCosts.reduce((sum, cost) => sum + cost.season_cost, 0) / jerseyCosts.length : 5e8;
			jerseyReach = 13e7;
		}
		jerseyCost *= objectiveMultiplier.tv;
		totalCost += jerseyCost;
		totalReach += jerseyReach;
		breakdown.push({
			mediaType: "Team Jersey Branding",
			format: targetTeams.length > 0 ? `Jersey Sponsorship (${targetTeams.join(", ")})` : "Jersey Sponsorship",
			duration: "Full Season",
			cost: jerseyCost,
			reach: jerseyReach
		});
	}
	if (matchFormat === "Both TV & Digital") totalCost *= IPL_RATE_DATA.budget_and_discount_rules.package_discounts_multiplier.multi_platform_tv_digital_bundle;
	return {
		estimatedBudget: Math.round(totalCost),
		estimatedReach: Math.round(totalReach),
		budgetRange: `₹${(totalCost / 1e7).toFixed(2)}Cr`,
		breakdown,
		warning: null
	};
}
function IPLPlanner() {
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
		mobile: "",
		company: "",
		matchFormat: "",
		matchCount: "",
		objective: "",
		targetTeams: [],
		mediaTypes: []
	});
	const [showEstimate, setShowEstimate] = (0, import_react.useState)(false);
	const [estimate, setEstimate] = (0, import_react.useState)(null);
	const formRef = (0, import_react.useRef)(null);
	const handleTeamToggle = (team) => {
		setFormData((prev) => ({
			...prev,
			targetTeams: prev.targetTeams.includes(team) ? prev.targetTeams.filter((t) => t !== team) : [...prev.targetTeams, team]
		}));
	};
	const handleMediaTypeToggle = (mediaType) => {
		setFormData((prev) => ({
			...prev,
			mediaTypes: prev.mediaTypes.includes(mediaType) ? prev.mediaTypes.filter((m) => m !== mediaType) : [...prev.mediaTypes, mediaType]
		}));
	};
	const handleMatchFormatChange = (value) => {
		setFormData((prev) => {
			const newFormData = {
				...prev,
				matchFormat: value
			};
			if (value === "On-Ground Branding") {
				newFormData.matchCount = "Entire Season";
				newFormData.targetTeams = [];
				newFormData.mediaTypes = prev.mediaTypes.filter((m) => allMediaTypes.onGround.includes(m));
			} else if (value === "Team Jersey Branding") {
				newFormData.matchCount = "Entire Season";
				newFormData.mediaTypes = [];
			} else if (value === "TV (Star Sports)") newFormData.mediaTypes = prev.mediaTypes.filter((m) => allMediaTypes.tv.includes(m));
			else if (value === "Digital OTT (JioCinema/Hotstar)") newFormData.mediaTypes = prev.mediaTypes.filter((m) => allMediaTypes.digital.includes(m));
			else if (value === "Both TV & Digital") newFormData.mediaTypes = prev.mediaTypes.filter((m) => allMediaTypes.tv.includes(m) || allMediaTypes.digital.includes(m));
			return newFormData;
		});
	};
	const getAvailableMediaOptions = () => {
		switch (formData.matchFormat) {
			case "TV (Star Sports)": return allMediaTypes.tv;
			case "Digital OTT (JioCinema/Hotstar)": return allMediaTypes.digital;
			case "Both TV & Digital": return [...allMediaTypes.tv, ...allMediaTypes.digital];
			case "On-Ground Branding": return allMediaTypes.onGround;
			case "Team Jersey Branding": return [];
			default: return [];
		}
	};
	const isMatchCountDisabled = formData.matchFormat === "On-Ground Branding" || formData.matchFormat === "Team Jersey Branding";
	const isTeamTargetingDisabled = formData.matchFormat === "On-Ground Branding";
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!formData.mobile || formData.mobile.length !== 10) {
			alert("Please enter a valid 10-digit phone number");
			return;
		}
		if (formData.matchFormat !== "Team Jersey Branding" && formData.mediaTypes.length === 0) {
			alert("Please select at least one media type");
			return;
		}
		const calculatedEstimate = calculateIPLEstimate(formData);
		setEstimate(calculatedEstimate);
		setShowEstimate(true);
		setTimeout(() => {
			formRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 100);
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
								children: "SmartAds IPL Advertising Budget Calculator"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-4",
								children: "Plan Your IPL Media Campaign with Precision—Instantly Get Customized Budgets and Media Plans"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "gap-2",
								onClick: () => formRef.current?.scrollIntoView({
									behavior: "smooth",
									block: "start"
								}),
								children: ["Start Planning Your IPL Campaign ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_ipl_default,
								alt: "IPL Planning Tool",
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
					children: "SmartAds IPL Dashboard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 md:grid-cols-4 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: "₹6,700Cr"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Total Ad Spend"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: "550M+"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Total Viewers"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: "74"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Matches"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-3xl font-bold text-foreground group-hover:text-primary transition-colors",
									children: "3.5x"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Avg ROI"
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
						children: "How SmartAds IPL Planning Tool Works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-2xl mx-auto",
						children: "Plan your IPL advertising campaign in 4 simple steps with expert guidance and instant budget estimates."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
					children: [
						{
							step: 1,
							title: "Fill the Details",
							desc: "Enter your contact information to get started with the IPL campaign planning process.",
							icon: Users
						},
						{
							step: 2,
							title: "Select Format & Teams",
							desc: "Choose match format (TV/Digital/On-Ground), number of matches, and target teams.",
							icon: Tv
						},
						{
							step: 3,
							title: "Choose Media Types",
							desc: "Select specific advertising formats like TV spots, digital ads, or stadium branding.",
							icon: Monitor
						},
						{
							step: 4,
							title: "Submit & Get Estimates",
							desc: "Submit your requirements and receive instant budget estimates and media plan breakdown.",
							icon: Target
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				ref: formRef,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-3xl tracking-tight mb-3",
						children: "Interactive IPL Campaign Planner"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-2xl",
						children: "Configure your IPL advertising campaign step by step"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "bg-white max-w-6xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Campaign Configuration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Contact Details" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid md:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "fullName",
											children: "Full Name *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "fullName",
											placeholder: "Enter your full name",
											value: formData.fullName,
											onChange: (e) => setFormData({
												...formData,
												fullName: e.target.value
											}),
											required: true
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "email",
											children: "Email *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "email",
											type: "email",
											placeholder: "Enter your email",
											value: formData.email,
											onChange: (e) => setFormData({
												...formData,
												email: e.target.value
											}),
											required: true
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid md:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "mobile",
											children: "Mobile Number *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium",
												children: "+91"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "mobile",
												type: "tel",
												placeholder: "Enter 10-digit phone number",
												value: formData.mobile,
												onChange: (e) => {
													const value = e.target.value.replace(/\D/g, "").slice(0, 10);
													setFormData({
														...formData,
														mobile: value
													});
												},
												required: true,
												className: "rounded-l-none",
												maxLength: 10
											})]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "company",
											children: "Company Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "company",
											placeholder: "Enter company name (optional)",
											value: formData.company,
											onChange: (e) => setFormData({
												...formData,
												company: e.target.value
											})
										})] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "matchFormat",
												children: "Match Format *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.matchFormat,
												onValueChange: handleMatchFormatChange,
												required: true,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select format" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: matchFormats.map((format) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: format,
													children: format
												}, format)) })]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "matchCount",
													children: "Number of Matches *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.matchCount,
													onValueChange: (value) => setFormData({
														...formData,
														matchCount: value
													}),
													required: true,
													disabled: isMatchCountDisabled,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: isMatchCountDisabled ? "Entire Season (Auto-selected)" : "Select matches" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: matchCounts.map((count) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: count,
														children: count
													}, count)) })]
												}),
												isMatchCountDisabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: formData.matchFormat === "Team Jersey Branding" ? "Jersey branding requires the entire season" : "On-ground branding requires the entire season"
												})
											] })]
										}),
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select objective" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: objectives.map((objective) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: objective,
												children: objective
											}, objective)) })]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target Teams (Optional)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 md:grid-cols-5 gap-3 mt-2",
												children: teams.map((team) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														id: team,
														checked: formData.targetTeams.includes(team),
														onCheckedChange: () => handleTeamToggle(team),
														disabled: isTeamTargetingDisabled
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: team,
														className: `cursor-pointer text-sm ${isTeamTargetingDisabled ? "text-muted-foreground" : ""}`,
														children: team
													})]
												}, team))
											}),
											isTeamTargetingDisabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-1",
												children: "Team targeting not available for on-ground branding"
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Media Types & Ad Formats *" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid md:grid-cols-3 gap-3 mt-2",
												children: getAvailableMediaOptions().map((mediaType) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														id: mediaType,
														checked: formData.mediaTypes.includes(mediaType),
														onCheckedChange: () => handleMediaTypeToggle(mediaType)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: mediaType,
														className: "cursor-pointer text-sm",
														children: mediaType
													})]
												}, mediaType))
											}),
											formData.matchFormat && getAvailableMediaOptions().length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-1",
												children: formData.matchFormat === "Team Jersey Branding" ? "Media types not applicable for jersey branding" : "Select a match format first to see available media types"
											})
										] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									size: "lg",
									className: "w-full bg-red-600 hover:bg-red-700 text-white",
									children: "Get My IPL Ad Plan"
								})
							]
						}), showEstimate && estimate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 space-y-6",
							children: [estimate.warning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-4 rounded-sm border border-red-200 bg-red-50 text-red-800",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-medium",
									children: estimate.warning
								})
							}), !estimate.warning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-6 rounded-sm border border-primary/20 bg-primary/5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm text-primary font-medium mb-2",
											children: "Estimated Budget"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-3xl font-bold text-foreground",
											children: estimate.budgetRange
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-6 rounded-sm border border-border bg-blue-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm text-primary font-medium mb-2",
											children: "Estimated Reach"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-3xl font-bold text-foreground",
											children: estimate.estimatedReach?.toLocaleString() || 0
										})]
									})]
								}),
								estimate.breakdown && estimate.breakdown.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-sm border border-border bg-blue-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-primary font-medium mb-3",
										children: "Budget Breakdown"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: estimate.breakdown.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center text-sm border-b border-border pb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-foreground",
												children: item.mediaType
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-muted-foreground",
												children: item.format
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-muted-foreground",
													children: [
														"₹",
														(item.cost / 1e7).toFixed(2),
														"Cr"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-muted-foreground",
													children: ["Reach: ", item.reach?.toLocaleString() || 0]
												})]
											})]
										}, index))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-sm border border-yellow-200 bg-yellow-50 text-yellow-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium",
										children: "Please Note: The rates shown are indicative for IPL 2026 and may vary each year based on market conditions and team performance."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm mt-1",
										children: "For more accurate and competitive rates, call us at 9004001000 and we'll get you the latest rates with the best deals! 😊"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 xl:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
										toolType: "ipl",
										formData,
										estimates: estimate,
										buttonText: "Download PDF",
										size: "lg",
										className: "flex-1"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "tel:9004001000",
										className: "flex-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											className: "w-full bg-red-600 hover:bg-red-700 text-white",
											children: "Call 9004001000 for Detailed Plan"
										})
									})]
								})
							] })]
						})] })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-3xl tracking-tight mb-4",
						children: "IPL Advertising Guide"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-3xl mb-4",
						children: "Learn about IPL advertising options, best practices, and strategies to maximize your campaign ROI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						type: "single",
						collapsible: true,
						className: "w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
								value: "tv",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
									className: "text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tv, { className: "h-5 w-5 text-primary" }), "TV Advertising (Star Sports)"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 space-y-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-3",
										children: "Ad Formats:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " 10-second spot ads during breaks"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " 20-second spot ads for detailed messaging"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Sponsorship integrations and branded segments"]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-3",
										children: "Benefits:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Massive reach across 500M+ viewers"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " High engagement during live matches"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Premium brand association"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Regional language targeting available"]
											})
										]
									})] })]
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
								value: "ground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
									className: "text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-primary" }), "On-Ground Branding"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 space-y-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-3",
											children: "Ad Formats:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Ground sponsorships and team sponsorships"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 p-4 rounded-sm border border-border bg-muted/30",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: "font-medium mb-2",
													children: "Includes:"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
													className: "space-y-1 text-sm text-muted-foreground",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Giant Screens – Logos & Videos" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Boundary Ropes – Sponsor Branding" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Perimeter LED Boards – Continuous Digital Ads" })
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-3 pt-3 border-t border-border",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground",
														children: "Allowed only for: Main Sponsor, Co-Sponsors"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground",
														children: "Branding is for the entire season (not per match)"
													})]
												})
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-3",
										children: "Benefits:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Premium brand association"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Regional language targeting available"]
										})]
									})] })]
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
								value: "digital",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
									className: "text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-5 w-5 text-primary" }), "Digital OTT (JioCinema/Hotstar)"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-4 space-y-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-3",
										children: "Ad Formats:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Pre-roll ads (15-30 seconds)"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Mid-roll ads during strategic timeouts"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Interactive cards and overlays"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " In-app banners and masthead placements"]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-3",
										children: "Benefits:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Precise audience targeting"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Interactive engagement features"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Detailed analytics and insights"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5" }), " Mobile-first viewing experience"]
											})
										]
									})] })]
								}) })]
							})
						]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-3xl tracking-tight mb-4",
					children: "IPL Ad Placement Tips"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-3 gap-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-lg",
								children: "Optimal Ad Length"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• 10-15 seconds: Quick brand recall and awareness" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• 20-30 seconds: Product demonstrations and storytelling" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Interactive ads: Engagement and lead generation" })
								]
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-lg",
								children: "Targeting Strategy"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Target team-specific audiences for higher engagement" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Leverage regional preferences and languages" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Time ads during high-intensity moments" })
								]
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-lg",
								children: "Interactive Formats"
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Use polls and predictions for audience engagement" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Leverage shoppable ads for direct conversions" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Create contextually relevant content" })
								]
							}) })]
						})
					]
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-3xl tracking-tight mb-4",
					children: "IPL Seasonal Cost Trends"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-2 gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "bg-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-lg",
							children: "TV Advertising Costs"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "League Matches (10-sec spot):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹8-12 Lakh"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Playoffs (10-sec spot):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹15-25 Lakh"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Final (10-sec spot):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹25-40 Lakh"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Team Sponsorship:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹50+ Crore"
									})]
								})
							]
						}) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "bg-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-lg",
							children: "Digital OTT Costs"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Pre-roll CPM:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹400-600"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Mid-roll CPM:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹600-900"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Interactive Cards CPM:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹800-1200"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Masthead (per day):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: "₹10-20 Lakh"
									})]
								})
							]
						}) })]
					})]
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-3xl tracking-tight mb-4",
					children: "Frequently Asked Questions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
					type: "single",
					collapsible: true,
					className: "w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: "q1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "text-base",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-primary" }), "How early should I plan my IPL campaign?"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground pt-4",
								children: "We recommend planning your IPL campaign at least 2-3 months before the season starts. This allows for better inventory availability, competitive pricing, and sufficient time for creative development and campaign optimization."
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: "q2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "text-base",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-primary" }), "What ad formats yield the best results?"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground pt-4",
								children: "The best ad format depends on your objectives. For brand awareness, 10-second TV spots and pre-roll digital ads work well. For engagement, interactive formats and mid-roll ads perform better. Our experts can recommend the optimal mix based on your goals."
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: "q3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "text-base",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-primary" }), "How is ad cost calculated for IPL?"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground pt-4",
								children: "IPL ad costs are calculated based on multiple factors: match format (league vs playoffs vs final), number of matches, ad format (spot length, digital format), placement timing, and targeting parameters. Premium placements and high-viewership matches command higher rates."
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: "q4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "text-base",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-primary" }), "Can I change my campaign details later?"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground pt-4",
								children: "Yes, campaign details can be modified subject to inventory availability and contractual terms. Early changes are easier to accommodate. We recommend finalizing your plan early but allow for some flexibility in execution."
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: "q5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "text-base",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-primary" }), "What's the minimum budget required for IPL advertising?"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground pt-4",
								children: "Minimum budgets vary by media type. Digital OTT campaigns can start from ₹10-15 lakh for limited placements. TV advertising typically requires higher investment. On-ground branding has significant minimum commitments. Contact us for specific minimums based on your requirements."
							}) })]
						})
					]
				})]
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
							children: "Get personalized guidance from our IPL advertising specialists to maximize your campaign effectiveness"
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
											children: "10+ Years IPL Experience"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Our team has managed IPL campaigns since the league's inception, understanding every nuance of the ecosystem."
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
											children: "Leverage our direct relationships with Star Sports, JioCinema, and other IPL media partners."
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Performance optimization throughout IPL" })]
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
											children: "Get personalized consultation from our IPL advertising specialists"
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IPLPlanner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
