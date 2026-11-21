import { SharePlanButton, ReversePlanner } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useRef, useEffect } from "react";
import { Monitor, Users, TrendingUp, ArrowRight, ArrowLeft, Check, Target, Globe, Smartphone, Tv, MapPin, Award, HelpCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { DownloadEstimatePdfButton } from "@/components/DownloadEstimatePdfButton";
import toolIplImage from "@/assets/tool-ipl.jpg";

const matchFormats = [
  "TV (Star Sports)", "Digital OTT (JioCinema/Hotstar)", "Both TV & Digital", "On-Ground Branding", "Team Jersey Branding"
];

const matchCounts = [
  "Entire Season", "Playoffs Only", "Specific Matches"
];

const objectives = [
  "Brand Awareness", "Product Launch", "Lead Generation", "Customer Engagement"
];

const teams = [
  "Mumbai Indians", "Chennai Super Kings", "Royal Challengers Bangalore", "Kolkata Knight Riders",
  "Delhi Capitals", "Punjab Kings", "Rajasthan Royals", "Sunrisers Hyderabad", "Gujarat Titans", "Lucknow Super Giants"
];

const allMediaTypes = {
  tv: [
    "TV: 10-sec Spot", "TV: 20-sec Spot", "TV: Sponsorships", "TV: Branded Segments"
  ],
  digital: [
    "Digital: Pre-roll ads", "Digital: Mid-roll ads", "Digital: Interactive cards", "Digital: In-app banners", "Digital: Masthead"
  ],
  onGround: [
    "Stadium Branding", "Boundary Rope Branding", "Dugout Branding", "LED Perimeter Boards", "Pitch Mat Branding"
  ]
};

const IPL_RATE_DATA = {
  currency: "INR",
  notes: "Rates based on 2025 IPL advertising market data (asking rates). Actual realized rates subject to negotiation, package volume, and inventory availability, often resulting in 20-40% discount on spot rates for large deals.",
  tv_advertising: {
    star_sports_network: {
      spot_rates_per_10_seconds: {
        opening_ceremony: { cost: 2500000, reach_mn: 22.0, trp: 14.0, notes: "Premium opening ceremony rates." },
        final_match: { cost: 2500000, reach_mn: 235, trp: 16.5, notes: "₹25L per 10-sec spot - final-season rate." },
        qualifier_1: { cost: 1800000, reach_mn: 190, trp: 12.5, notes: "₹18L SD+HD per spot." },
        qualifier_2: { cost: 1800000, reach_mn: 185, trp: 11.5, notes: "₹18L SD+HD per spot." },
        eliminator: { cost: 1800000, reach_mn: 180, trp: 10.5, notes: "₹18L SD+HD per spot." },
        weekend_league_matches: { cost: 1800000, reach_mn: 170, trp: 8.8, notes: "₹18L SD+HD per spot." },
        weekday_prime_time_matches: { cost: 1800000, reach_mn: 150, trp: 7.5, notes: "₹18L SD+HD per spot." },
        weekday_early_matches_regional: { cost: 1500000, reach_mn: 145, trp: 4.5, notes: "₹15L SD per spot." },
        specific_matches_prime: { cost: 1800000, reach_mn: 160, trp: 7.8, notes: "₹18L SD+HD per spot." },
        specific_matches_regular: { cost: 1500000, reach_mn: 145, trp: 6.5, notes: "₹15L SD per spot." }
      },
      sponsorship_packages: {
        co_presenting_sponsor: { season_cost: 1800000000, benefits: ["High-frequency spots", "Exclusive segment ownership", "Extensive branding"], notes: "₹160-200 Cr range - mid estimate." },
        associate_sponsor_package: { season_cost: 900000000, benefits: ["High visibility spots", "In-match integration", "Brand logo on scorecard"], notes: "₹80-100 Cr range - mid estimate." },
        strategic_timeout: { per_match_cost: 25000000, per_season_cost: 500000000, duration_seconds: 120, notes: "₹40-60 Cr per season." },
        powerplay_sponsor: { per_match_cost: 18000000, per_season_cost: 625000000, notes: "₹50-75 Cr per season." },
        toss_sponsor: { per_match_cost: 10000000, per_season_cost: 200000000, visibility_seconds: 180, notes: "₹15-25 Cr per season." }
      }
    }
  },
  digital_ott_advertising: {
    jiocinema_free_stream: {
      video_ads_hh_web: {
        pre_roll_10s_ros: { cpm_rs: 315, min_budget: 1000000, completion_rate: 88, reach_potential_mn: 925, notes: "₹315 CPM live pre-roll - 2025 inventory." },
        mid_roll_10s_ros: { cpm_rs: 315, min_budget: 1000000, completion_rate: 82, reach_potential_mn: 875, notes: "₹315 CPM live mid-roll - 2025 inventory." },
        pre_roll_10s_targeted: { cpm_rs: 340, min_budget: 1500000, completion_rate: 85, reach_potential_mn: 925, notes: "₹340 CPM mobile video targeted." },
        mid_roll_10s_targeted: { cpm_rs: 340, min_budget: 2000000, completion_rate: 78, reach_potential_mn: 875, notes: "₹340 CPM mobile video targeted." },
        vod: { cpm_rs: 190, min_budget: 1000000, completion_rate: 75, reach_potential_mn: 800, notes: "₹190 CPM VOD - 2025 inventory." }
      },
      connected_tv_ads_ctv: {
        spot_10s_per_spot: { cost: 800000, reach_potential_mn: 1.5, completion_rate: 95, notes: "₹7.5-8.5L CTV 10-sec spot - 2025 rate." },
        ctv_mid_roll_10s_cpm: { cpm_rs: 650, min_budget: 5000000, completion_rate: 92, reach_potential_mn: 100, notes: "₹650 CPM CTV - 2025 rate." }
      },
      innovative_formats: {
        interactive_cards_per_match: { cost: 1100000, min_budget: 1100000, completion_rate: 0, reach_potential_mn: 150, notes: "₹7-15L per match interactive features." },
        in_app_banners_cpm: { cpm_rs: 75, min_budget: 500000, completion_rate: 0, reach_potential_mn: 775, notes: "₹75 CPM display/masthead - 2025 inventory." },
        masthead_non_match_day: { cost: 6250000, min_budget: 6250000, completion_rate: 0, reach_potential_mn: 300, notes: "₹50-75L per non-match day." },
        masthead_match_day: { cost: 11250000, min_budget: 11250000, completion_rate: 0, reach_potential_mn: 500, notes: "₹75L-1.5Cr per match day premium." }
      }
    }
  },
  stadium_on_ground_branding: {
    perimeter_advertising: {
      led_perimeter_boards_prime_position: {
        per_match_cost: 1650000,
        season_cost: 500000000,
        visibility_rating: 9.5,
        screen_time_seconds_per_match: 240,
        notes: "₹8-25 lakh/match IPL LED perimeter - 2025 indicative."
      },
      boundary_rope_branding: {
        per_match_cost: 600000,
        season_cost: 325000000,
        visibility_rating: 8.5,
        screen_time_seconds_per_match: 180,
        notes: "₹2-10 lakh/match boundary rope - 2025 indicative."
      },
      sight_screen_static: {
        per_match_cost: 650000,
        season_cost: 100000000,
        visibility_rating: 7.0,
        notes: "₹3-10 lakh/match static perimeter - 2025 indicative."
      }
    },
    player_and_equipment_branding: {
      player_dugout_branding: {
        per_match_cost: 700000,
        season_cost: 200000000,
        visibility_rating: 8.0,
        notes: "₹2-12 lakh/match dugout branding - 2025 indicative."
      },
      pitch_mat_branding: {
        per_match_cost: 1100000,
        season_cost: 400000000,
        visibility_rating: 7.5,
        notes: "₹30-50 Cr exclusive very high visibility."
      }
    }
  },
  team_sponsorships: {
    jersey_sponsorship_front_of_shirt: {
      "Mumbai Indians": { season_cost: 25000000, fan_base_mn: 28, social_reach_mn: 45, popularity_index: 10.0, notes: "₹2.5 Cr - starting from 2 Cr base." },
      "Chennai Super Kings": { season_cost: 24000000, fan_base_mn: 26, social_reach_mn: 40, popularity_index: 9.8, notes: "₹2.4 Cr - starting from 2 Cr base." },
      "Royal Challengers Bangalore": { season_cost: 23000000, fan_base_mn: 24, social_reach_mn: 38, popularity_index: 9.5, notes: "₹2.3 Cr - starting from 2 Cr base." },
      "Kolkata Knight Riders": { season_cost: 22000000, fan_base_mn: 20, social_reach_mn: 30, popularity_index: 8.5, notes: "₹2.2 Cr - starting from 2 Cr base." },
      "Delhi Capitals": { season_cost: 21000000, fan_base_mn: 15, social_reach_mn: 22, popularity_index: 7.5, notes: "₹2.1 Cr - starting from 2 Cr base." },
      "Gujarat Titans": { season_cost: 20500000, fan_base_mn: 12, social_reach_mn: 18, popularity_index: 7.0, notes: "₹2.05 Cr - starting from 2 Cr base." },
      "Lucknow Super Giants": { season_cost: 20000000, fan_base_mn: 10, social_reach_mn: 16, popularity_index: 6.8, notes: "₹2.0 Cr - starting from 2 Cr base." },
      "Rajasthan Royals": { season_cost: 20100000, fan_base_mn: 9, social_reach_mn: 14, popularity_index: 6.5, notes: "₹2.01 Cr - starting from 2 Cr base." },
      "Punjab Kings": { season_cost: 20200000, fan_base_mn: 8, social_reach_mn: 13, popularity_index: 6.0, notes: "₹2.02 Cr - starting from 2 Cr base." },
      "Sunrisers Hyderabad": { season_cost: 20300000, fan_base_mn: 7, social_reach_mn: 12, popularity_index: 5.8, notes: "₹2.03 Cr - starting from 2 Cr base." }
    },
    auxiliary_sponsorships: {
      sleeve_sponsorship_multiplier: 0.30,
      helmet_sponsorship_multiplier: 0.20,
      leading_arm_sponsorship_multiplier: 0.15,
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
      jaipur_sawai: 1.0,
      punjab_home_venue: 1.0,
      pune_mca: 1.0,
      indore_holkar: 1.0
    },
    match_duration_impact: {
      entire_season_74_matches: 0.6,
      playoffs_only_4_matches: 1.08,
      specific_matches_10_default: 0.78
    },
    team_performance_multipliers_for_spot_buys: {
      csk_vs_mi: 1.5,
      csk_vs_rcb: 1.4,
      top_4_team_match: 1.2,
      mid_vs_bottom_team_match: 0.9
    }
  },
  audience_demographics_targeting_costs: {
    premium_targeting_surcharge_percent: 0.25,
    surcharge_applies_to: "Digital CPM/Cost for specific demographic/geographic targeting.",
    age_group_multipliers: {
      "18_25_sec_a_b": 1.4,
      "26_35_sec_a_b": 1.5,
      "36_45_sec_a_b": 1.2,
      "46_plus": 0.9
    },
    language_feed_multipliers: {
      english_hd: 1.25,
      regional_tamil_telugu_kannada: 1.15,
      hindi_sd: 1.0
    }
  },
  budget_and_discount_rules: {
    minimum_spends_inr: {
      tv_broadcast_campaign: 50000000,
      digital_video_campaign: 10000000,
      full_season_stadium_branding: 50000000
    },
    package_discounts_multiplier: {
      full_season_associate_sponsor_tv: 0.88,
      digital_full_season_mid_roll: 0.9,
      multi_platform_tv_digital_bundle: 0.85,
      early_bird_booking_pre_jan: 0.92
    }
  },
  performance_benchmarks: {
    tv_viewership_data: {
      average_match_viewers_mn: 10.5,
      final_match_peak_concurrency_mn: 65,
      total_reach_cumulative_mn: 550,
      average_trp: 7.0
    },
    digital_metrics_jiocinema: {
      total_viewership_cumulative_mn: 650,
      average_ctr_display_percent: 0.7,
      video_completion_rate_percent: 80,
      brand_lift_study_positive_change_percent: 15
    }
  },
  campaign_objective_multipliers: {
    "Brand Awareness": { tv: 1.0, digital: 1.0, reach_boost: 1.05 },
    "Product Launch": { tv: 1.15, digital: 1.2, reach_boost: 1.1 },
    "Lead Generation": { tv: 1.1, digital: 1.3, reach_boost: 0.9 },
    "Customer Engagement": { tv: 1.1, digital: 1.4, reach_boost: 1.05 }
  },
  team_targeting_multipliers: {
    "Mumbai Indians": 1.12,
    "Chennai Super Kings": 1.08,
    "Royal Challengers Bangalore": 1.04,
    "Kolkata Knight Riders": 0.96,
    "Delhi Capitals": 0.88,
    "Punjab Kings": 0.8,
    "Rajasthan Royals": 0.8,
    "Sunrisers Hyderabad": 0.8,
    "Gujarat Titans": 0.92,
    "Lucknow Super Giants": 0.84
  },
  ad_format_costs: {
    "TV: 10-sec Spot": { multiplier: 1.0, base_format: true, notes: "Base rate per match type" },
    "TV: 20-sec Spot": { multiplier: 1.8, base_format: true, notes: "1.8x multiplier vs 10-sec" },
    "TV: Sponsorships": { multiplier: 3.5, base_format: false, fixed_cost: 900000000, notes: "₹80-100 Cr associate sponsor package" },
    "TV: Branded Segments": { multiplier: 2.2, base_format: false, fixed_cost: 250000000, notes: "₹20-30 Cr recurring branded feature" },
    "Digital: Pre-roll ads": { multiplier: 1.0, base_format: true, cpm_base: 300, notes: "₹250-350 CPM ROS" },
    "Digital: Mid-roll ads": { multiplier: 0.9, base_format: true, cpm_base: 270, notes: "₹220-320 CPM - slightly lower than pre-roll" },
    "Digital: Interactive cards": { multiplier: 2.0, base_format: false, fixed_cost: 1100000, notes: "₹7-15L per match interactive features" },
    "Digital: In-app banners": { multiplier: 0.8, base_format: true, cpm_base: 100, notes: "₹75-125 CPM display ads" },
    "Digital: Masthead": { multiplier: 4.0, base_format: false, fixed_cost: 11250000, notes: "₹75L-1.5Cr per match day premium" }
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

function calculateIPLEstimate(formData: any) {
  const { matchFormat, matchCount, mediaTypes: selectedMediaTypes, targetTeams, objective } = formData;

  if (!matchFormat) {
    return {
      estimatedBudget: 0,
      budgetRange: "₹0",
      breakdown: [],
      warning: "Please select match format"
    };
  }

  // Media types not required for Team Jersey Branding
  if (matchFormat !== "Team Jersey Branding" && (!selectedMediaTypes || selectedMediaTypes.length === 0)) {
    return {
      estimatedBudget: 0,
      budgetRange: "₹0",
      breakdown: [],
      warning: "Please select media types"
    };
  }

  // Determine number of matches
  const numMatches = IPL_RATE_DATA.calculation_logic.match_count[matchCount as keyof typeof IPL_RATE_DATA.calculation_logic.match_count] || 10;

  // Get match type for TV rates
  const matchType = IPL_RATE_DATA.calculation_logic.match_type_selection[matchCount as keyof typeof IPL_RATE_DATA.calculation_logic.match_type_selection] || IPL_RATE_DATA.calculation_logic.match_type_selection.default;

  // Calculate objective multiplier (use max if array, or single value)
  let objectiveMultiplier = { tv: 1.0, digital: 1.0, reach_boost: 1.0 };
  if (objective) {
    const objKey = objective as keyof typeof IPL_RATE_DATA.campaign_objective_multipliers;
    if (IPL_RATE_DATA.campaign_objective_multipliers[objKey]) {
      objectiveMultiplier = IPL_RATE_DATA.campaign_objective_multipliers[objKey];
    }
  }

  // Calculate team targeting multiplier (average of selected teams)
  let teamMultiplier = 1.0;
  if (targetTeams && targetTeams.length > 0) {
    const teamFactors = targetTeams.map((team: string) => 
      IPL_RATE_DATA.team_targeting_multipliers[team as keyof typeof IPL_RATE_DATA.team_targeting_multipliers] || 1.0
    );
    teamMultiplier = teamFactors.reduce((sum: number, factor: number) => sum + factor, 0) / teamFactors.length;
  }

  // City multiplier set to 1.0 (no city targeting in current form)
  const cityMultiplier = 1.0;

  // Calculate match duration impact
  const durationMultiplier = IPL_RATE_DATA.multipliers_and_modifiers.match_duration_impact[matchCount as keyof typeof IPL_RATE_DATA.multipliers_and_modifiers.match_duration_impact] || 1.0;

  let totalCost = 0;
  let totalReach = 0;
  const breakdown: any[] = [];

  // Calculate TV Advertising
  const tvOptions = selectedMediaTypes.filter((m: string) => m.startsWith("TV:"));
  if (tvOptions.length > 0 && (matchFormat === "TV (Star Sports)" || matchFormat === "Both TV & Digital")) {
    const tvRates = IPL_RATE_DATA.tv_advertising.star_sports_network.spot_rates_per_10_seconds;
    const baseRate = tvRates[matchType as keyof typeof tvRates]?.cost || 1700000;
    const baseReach = tvRates[matchType as keyof typeof tvRates]?.reach_mn || 150;

    tvOptions.forEach((tvOption: string) => {
      const formatData = IPL_RATE_DATA.ad_format_costs[tvOption as keyof typeof IPL_RATE_DATA.ad_format_costs];
      if (formatData) {
        let tvCost = 0;
        let tvReach = 0;

        if (formatData.base_format) {
          tvCost = baseRate * formatData.multiplier * numMatches;
          tvReach = 235000000; // 235 Million - OTT/CTV industry estimate
        } else {
          tvCost = (formatData as any).fixed_cost || 0;
          tvReach = 235000000; // 235 Million - OTT/CTV industry estimate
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

  // Calculate Digital OTT
  const digitalOptions = selectedMediaTypes.filter((m: string) => m.startsWith("Digital:"));
  if (digitalOptions.length > 0 && (matchFormat === "Digital OTT (JioCinema/Hotstar)" || matchFormat === "Both TV & Digital")) {
    digitalOptions.forEach((digitalOption: string) => {
      const formatData = IPL_RATE_DATA.ad_format_costs[digitalOption as keyof typeof IPL_RATE_DATA.ad_format_costs];
      if (formatData) {
        let digitalCost = 0;
        let digitalReach = 0;

        if (formatData.base_format && (formatData as any).cpm_base) {
          const impressions = numMatches * 1000000;
          digitalCost = (impressions / 1000) * (formatData as any).cpm_base * formatData.multiplier;
          digitalReach = 652000000; // 652 Million - industry estimate
        } else {
          digitalCost = ((formatData as any).fixed_cost || 0) * numMatches;
          digitalReach = 652000000; // 652 Million - industry estimate
        }

        // Enforce minimum spend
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
  }

  // Calculate On-Ground Branding
  const onGroundOptions = selectedMediaTypes.filter((m: string) => !m.startsWith("TV:") && !m.startsWith("Digital:"));
  if (onGroundOptions.length > 0 && matchFormat === "On-Ground Branding") {
    onGroundOptions.forEach((onGroundOption: string) => {
      let onGroundCost = 0;
      const stadiumRates = IPL_RATE_DATA.stadium_on_ground_branding;

      if (onGroundOption === "LED Perimeter Boards") {
        onGroundCost = stadiumRates.perimeter_advertising.led_perimeter_boards_prime_position.season_cost;
      } else if (onGroundOption === "Boundary Rope Branding") {
        onGroundCost = stadiumRates.perimeter_advertising.boundary_rope_branding.season_cost;
      } else if (onGroundOption === "Dugout Branding") {
        onGroundCost = stadiumRates.player_and_equipment_branding.player_dugout_branding.season_cost;
      } else if (onGroundOption === "Pitch Mat Branding") {
        onGroundCost = stadiumRates.player_and_equipment_branding.pitch_mat_branding.season_cost;
      } else {
        onGroundCost = 50000000; // Default
      }

      const onGroundReach = 42500000; // 42.5 Million - average of 25-60 Million range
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
  }

  // Handle Team Jersey Branding
  if (matchFormat === "Team Jersey Branding") {
    // Use selected team's jersey cost if available, otherwise use average
    let jerseyCost = 0;
    let jerseyReach = 0;
    
    if (targetTeams.length > 0) {
      // Calculate cost for selected teams
      const jerseyData = IPL_RATE_DATA.team_sponsorships?.jersey_sponsorship_front_of_shirt || {};
      targetTeams.forEach((team: string) => {
        const teamData = jerseyData[team as keyof typeof jerseyData];
        if (teamData) {
          jerseyCost += teamData.season_cost;
          jerseyReach += 130000000; // 130 Million - average of 80-180 Million range
        }
      });
    } else {
      // Use average jersey cost if no specific team selected
      const jerseyData = IPL_RATE_DATA.team_sponsorships?.jersey_sponsorship_front_of_shirt || {};
      const jerseyCosts = Object.values(jerseyData);
      jerseyCost = jerseyCosts.length > 0 
        ? jerseyCosts.reduce((sum: number, cost: any) => sum + cost.season_cost, 0) / jerseyCosts.length 
        : 500000000;
      
      jerseyReach = 130000000; // 130 Million - average of 80-180 Million range
    }
    
    // Apply objective multiplier for jersey branding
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

  // Apply multi-platform discount if both TV and Digital selected
  if (matchFormat === "Both TV & Digital") {
    totalCost *= IPL_RATE_DATA.budget_and_discount_rules.package_discounts_multiplier.multi_platform_tv_digital_bundle;
  }

  return {
    estimatedBudget: Math.round(totalCost),
    estimatedReach: Math.round(totalReach),
    budgetRange: `₹${(totalCost / 10000000).toFixed(2)}Cr`,
    breakdown,
    warning: null
  };
}

export function IPLPlanner() {
  // Hide scrollbar styles
  useEffect(() => {
    const style = document.createElement('style');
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

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    company: "",
    matchFormat: "",
    matchCount: "",
    objective: "",
    targetTeams: [] as string[],
    mediaTypes: [] as string[]
  });
  const [showEstimate, setShowEstimate] = useState(false);
  const [estimate, setEstimate] = useState<any>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const estimateRef = useRef<HTMLDivElement>(null);

  useShareablePlan(formData, setFormData, () => {
    setEstimate(calculateIPLEstimate(formData));
    setShowEstimate(true);
    setTimeout(() => {
      estimateRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  });

  const handleTeamToggle = (team: string) => {
    setFormData(prev => ({
      ...prev,
      targetTeams: prev.targetTeams.includes(team)
        ? prev.targetTeams.filter(t => t !== team)
        : [...prev.targetTeams, team]
    }));
  };

  const handleMediaTypeToggle = (mediaType: string) => {
    setFormData(prev => ({
      ...prev,
      mediaTypes: prev.mediaTypes.includes(mediaType)
        ? prev.mediaTypes.filter(m => m !== mediaType)
        : [...prev.mediaTypes, mediaType]
    }));
  };

  const handleMatchFormatChange = (value: string) => {
    setFormData(prev => {
      const newFormData = { ...prev, matchFormat: value };
      
      // Handle On-Ground Branding
      if (value === "On-Ground Branding") {
        newFormData.matchCount = "Entire Season";
        newFormData.targetTeams = [];
        newFormData.mediaTypes = prev.mediaTypes.filter(m => allMediaTypes.onGround.includes(m));
      }
      // Handle Team Jersey Branding
      else if (value === "Team Jersey Branding") {
        newFormData.matchCount = "Entire Season";
        // Don't clear targetTeams - allow team selection for jersey branding
        newFormData.mediaTypes = []; // Clear media types as they're not applicable
      }
      // Handle TV only
      else if (value === "TV (Star Sports)") {
        newFormData.mediaTypes = prev.mediaTypes.filter(m => allMediaTypes.tv.includes(m));
      }
      // Handle Digital only
      else if (value === "Digital OTT (JioCinema/Hotstar)") {
        newFormData.mediaTypes = prev.mediaTypes.filter(m => allMediaTypes.digital.includes(m));
      }
      // Handle Both TV & Digital
      else if (value === "Both TV & Digital") {
        newFormData.mediaTypes = prev.mediaTypes.filter(m => 
          allMediaTypes.tv.includes(m) || allMediaTypes.digital.includes(m)
        );
      }
      
      return newFormData;
    });
  };

  const getAvailableMediaOptions = () => {
    switch (formData.matchFormat) {
      case "TV (Star Sports)":
        return allMediaTypes.tv;
      case "Digital OTT (JioCinema/Hotstar)":
        return allMediaTypes.digital;
      case "Both TV & Digital":
        return [...allMediaTypes.tv, ...allMediaTypes.digital];
      case "On-Ground Branding":
        return allMediaTypes.onGround;
      case "Team Jersey Branding":
        return []; // Media types not applicable for jersey branding
      default:
        return [];
    }
  };

  const isMatchCountDisabled = formData.matchFormat === "On-Ground Branding" || formData.matchFormat === "Team Jersey Branding";
  const isTeamTargetingDisabled = formData.matchFormat === "On-Ground Branding";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number
    if (!formData.mobile || formData.mobile.length !== 10) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }
    
    // Validate media types for non-jersey branding formats
    if (formData.matchFormat !== "Team Jersey Branding" && formData.mediaTypes.length === 0) {
      alert("Please select at least one media type");
      return;
    }
    
    const calculatedEstimate = calculateIPLEstimate(formData);
    setEstimate(calculatedEstimate);
    setShowEstimate(true);
    
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="w-full py-8 md:py-12 bg-smartads-blue">
        <div className="px-6 md:px-12 lg:px-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
                SmartAds IPL Advertising Budget Calculator
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-4">
                Plan Your IPL Media Campaign with Precision—Instantly Get Customized Budgets and Media Plans
              </p>
              <Button size="lg" className="gap-2" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Start Planning Your IPL Campaign <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolIplImage} 
                alt="IPL Planning Tool" 
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* IPL Stats */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <h3 className="font-display text-2xl tracking-tight mb-6">SmartAds IPL Dashboard</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">₹6,700Cr</div>
                <div className="text-sm text-muted-foreground mt-1">Total Ad Spend</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">550M+</div>
                <div className="text-sm text-muted-foreground mt-1">Total Viewers</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">74</div>
                <div className="text-sm text-muted-foreground mt-1">Matches</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">3.5x</div>
                <div className="text-sm text-muted-foreground mt-1">Avg ROI</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="text-center mb-4">
            <h3 className="font-display text-3xl tracking-tight mb-4">How SmartAds IPL Planning Tool Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Plan your IPL advertising campaign in 4 simple steps with expert guidance and instant budget estimates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Fill the Details", desc: "Enter your contact information to get started with the IPL campaign planning process.", icon: Users },
              { step: 2, title: "Select Format & Teams", desc: "Choose match format (TV/Digital/On-Ground), number of matches, and target teams.", icon: Tv },
              { step: 3, title: "Choose Media Types", desc: "Select specific advertising formats like TV spots, digital ads, or stadium branding.", icon: Monitor },
              { step: 4, title: "Submit & Get Estimates", desc: "Submit your requirements and receive instant budget estimates and media plan breakdown.", icon: Target }
            ].map((item) => (
              <div key={item.step} className="p-6 rounded-sm border border-border bg-white text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-sm text-muted-foreground mb-2">Step {item.step}</div>
                <h4 className="font-semibold mb-3">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive IPL Campaign Planner */}
      <section ref={formRef}>
        <div className="px-6 md:px-12 lg:px-16 mb-4">
          <h3 className="font-display text-3xl tracking-tight mb-3">Interactive IPL Campaign Planner</h3>
          <p className="text-muted-foreground max-w-2xl">
            Configure your IPL advertising campaign step by step
          </p>
        </div>

        <div className="px-6 md:px-12 lg:px-16">
          <Card className="bg-white max-w-6xl mx-auto">
          <CardHeader>
            <CardTitle>Campaign Configuration</CardTitle>
            <CardDescription>Contact Details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="mobile">Mobile Number *</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium">
                        +91
                      </div>
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="Enter 10-digit phone number"
                        value={formData.mobile}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setFormData({ ...formData, mobile: value });
                        }}
                        required
                        className="rounded-l-none"
                        maxLength={10}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <Input
                      id="company"
                      placeholder="Enter company name (optional)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Campaign Details */}
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="matchFormat">Match Format *</Label>
                    <Select value={formData.matchFormat} onValueChange={handleMatchFormatChange} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        {matchFormats.map((format) => (
                          <SelectItem key={format} value={format}>{format}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="matchCount">Number of Matches *</Label>
                    <Select 
                      value={formData.matchCount} 
                      onValueChange={(value) => setFormData({ ...formData, matchCount: value })} 
                      required
                      disabled={isMatchCountDisabled}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={isMatchCountDisabled ? "Entire Season (Auto-selected)" : "Select matches"} />
                      </SelectTrigger>
                      <SelectContent>
                        {matchCounts.map((count) => (
                          <SelectItem key={count} value={count}>{count}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {isMatchCountDisabled && (
                      <p className="text-xs text-muted-foreground mt-1">{formData.matchFormat === "Team Jersey Branding" ? "Jersey branding requires the entire season" : "On-ground branding requires the entire season"}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="objective">Campaign Objective *</Label>
                  <Select value={formData.objective} onValueChange={(value) => setFormData({ ...formData, objective: value })} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select objective" />
                    </SelectTrigger>
                    <SelectContent>
                      {objectives.map((objective) => (
                        <SelectItem key={objective} value={objective}>{objective}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Target Teams (Optional)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-2">
                    {teams.map((team) => (
                      <div key={team} className="flex items-center space-x-2">
                        <Checkbox
                          id={team}
                          checked={formData.targetTeams.includes(team)}
                          onCheckedChange={() => handleTeamToggle(team)}
                          disabled={isTeamTargetingDisabled}
                        />
                        <Label 
                          htmlFor={team} 
                          className={`cursor-pointer text-sm ${isTeamTargetingDisabled ? 'text-muted-foreground' : ''}`}
                        >
                          {team}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {isTeamTargetingDisabled && (
                    <p className="text-xs text-muted-foreground mt-1">Team targeting not available for on-ground branding</p>
                  )}
                </div>

                <div>
                  <Label>Media Types & Ad Formats *</Label>
                  <div className="grid md:grid-cols-3 gap-3 mt-2">
                    {getAvailableMediaOptions().map((mediaType) => (
                      <div key={mediaType} className="flex items-center space-x-2">
                        <Checkbox
                          id={mediaType}
                          checked={formData.mediaTypes.includes(mediaType)}
                          onCheckedChange={() => handleMediaTypeToggle(mediaType)}
                        />
                        <Label htmlFor={mediaType} className="cursor-pointer text-sm">{mediaType}</Label>
                      </div>
                    ))}
                  </div>
                  {formData.matchFormat && getAvailableMediaOptions().length === 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {formData.matchFormat === "Team Jersey Branding" 
                        ? "Media types not applicable for jersey branding" 
                        : "Select a match format first to see available media types"}
                    </p>
                  )}
                </div>

              </div>

              <Button type="submit" size="lg" className="w-full bg-red-600 hover:bg-red-700 text-white">
                Get My IPL Ad Plan
              </Button>
            </form>

            {/* Estimate Results */}
            {showEstimate && estimate && (
              <div ref={estimateRef} className="mt-8 space-y-6">
                {estimate.warning && (
                  <div className="p-4 rounded-sm border border-red-200 bg-red-50 text-red-800">
                    <div className="text-sm font-medium">{estimate.warning}</div>
                  </div>
                )}
                {!estimate.warning && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 rounded-sm border border-primary/20 bg-primary/5">
                        <div className="text-sm text-primary font-medium mb-2">Estimated Budget</div>
                        <div className="text-3xl font-bold text-foreground">{estimate.budgetRange}</div>
                      </div>
                      <div className="p-6 rounded-sm border border-border bg-blue-50">
                        <div className="text-sm text-primary font-medium mb-2">Estimated Reach</div>
                        <div className="text-3xl font-bold text-foreground">{estimate.estimatedReach?.toLocaleString() || 0}</div>
                      </div>
                    </div>
                    {estimate.breakdown && estimate.breakdown.length > 0 && (
                      <div className="p-4 rounded-sm border border-border bg-blue-50">
                        <div className="text-sm text-primary font-medium mb-3">Budget Breakdown</div>
                        <div className="space-y-3">
                          {estimate.breakdown.map((item: any, index: number) => (
                            <div key={index} className="flex justify-between items-center text-sm border-b border-border pb-2">
                              <div>
                                <div className="font-medium text-foreground">{item.mediaType}</div>
                                <div className="text-muted-foreground">{item.format}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-muted-foreground">₹{(item.cost / 10000000).toFixed(2)}Cr</div>
                                <div className="text-muted-foreground">Reach: {item.reach?.toLocaleString() || 0}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="p-4 rounded-sm border border-yellow-200 bg-yellow-50 text-yellow-800">
                      <div className="text-sm font-medium">Please Note: The rates shown are indicative for IPL 2026 and may vary each year based on market conditions and team performance.</div>
                      <div className="text-sm mt-1">For more accurate and competitive rates, call us at 9004001000 and we'll get you the latest rates with the best deals! 😊</div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                      <DownloadEstimatePdfButton
                        toolType="ipl"
                        formData={formData}
                        estimates={estimate}
                        buttonText="Download PDF"
                        size="lg"
                        className="flex-1"
                      />
                      <SharePlanButton formData={formData} />
                      <div className="col-span-full w-full basis-full"><ReversePlanner cost={estimate?.estimatedBudget || 0} metric={estimate?.estimatedReach || 0} metricLabel="Reach" /></div>
                      <a href="tel:9004001000" className="flex-1">
                        <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                          Call 9004001000 for Detailed Plan
                        </Button>
                      </a>
                    </div>
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>
        </div>
      </section>

      {/* IPL Advertising Guide */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <h3 className="font-display text-3xl tracking-tight mb-4">IPL Advertising Guide</h3>
          <p className="text-muted-foreground max-w-3xl mb-4">
            Learn about IPL advertising options, best practices, and strategies to maximize your campaign ROI
          </p>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="tv">
              <AccordionTrigger className="text-lg">
                <div className="flex items-center gap-3">
                  <Tv className="h-5 w-5 text-primary" />
                  TV Advertising (Star Sports)
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pt-4 space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Ad Formats:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> 10-second spot ads during breaks</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> 20-second spot ads for detailed messaging</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Sponsorship integrations and branded segments</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Benefits:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Massive reach across 500M+ viewers</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> High engagement during live matches</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Premium brand association</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Regional language targeting available</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ground">
              <AccordionTrigger className="text-lg">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  On-Ground Branding
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pt-4 space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Ad Formats:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Ground sponsorships and team sponsorships</li>
                    </ul>
                    <div className="mt-4 p-4 rounded-sm border border-border bg-muted/30">
                      <h5 className="font-medium mb-2">Includes:</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Giant Screens – Logos & Videos</li>
                        <li>• Boundary Ropes – Sponsor Branding</li>
                        <li>• Perimeter LED Boards – Continuous Digital Ads</li>
                      </ul>
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground">Allowed only for: Main Sponsor, Co-Sponsors</p>
                        <p className="text-xs text-muted-foreground">Branding is for the entire season (not per match)</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Benefits:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Premium brand association</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Regional language targeting available</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="digital">
              <AccordionTrigger className="text-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-5 w-5 text-primary" />
                  Digital OTT (JioCinema/Hotstar)
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pt-4 space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Ad Formats:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Pre-roll ads (15-30 seconds)</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Mid-roll ads during strategic timeouts</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Interactive cards and overlays</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> In-app banners and masthead placements</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Benefits:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Precise audience targeting</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Interactive engagement features</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Detailed analytics and insights</li>
                      <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5" /> Mobile-first viewing experience</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* IPL Ad Placement Tips */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <h3 className="font-display text-3xl tracking-tight mb-4">IPL Ad Placement Tips</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Optimal Ad Length</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 10-15 seconds: Quick brand recall and awareness</li>
                  <li>• 20-30 seconds: Product demonstrations and storytelling</li>
                  <li>• Interactive ads: Engagement and lead generation</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Targeting Strategy</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Target team-specific audiences for higher engagement</li>
                  <li>• Leverage regional preferences and languages</li>
                  <li>• Time ads during high-intensity moments</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Interactive Formats</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Use polls and predictions for audience engagement</li>
                  <li>• Leverage shoppable ads for direct conversions</li>
                  <li>• Create contextually relevant content</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* IPL Seasonal Cost Trends */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <h3 className="font-display text-3xl tracking-tight mb-4">IPL Seasonal Cost Trends</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg">TV Advertising Costs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">League Matches (10-sec spot):</span>
                    <span className="font-medium">₹8-12 Lakh</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Playoffs (10-sec spot):</span>
                    <span className="font-medium">₹15-25 Lakh</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Final (10-sec spot):</span>
                    <span className="font-medium">₹25-40 Lakh</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Team Sponsorship:</span>
                    <span className="font-medium">₹50+ Crore</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Digital OTT Costs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pre-roll CPM:</span>
                    <span className="font-medium">₹400-600</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mid-roll CPM:</span>
                    <span className="font-medium">₹600-900</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interactive Cards CPM:</span>
                    <span className="font-medium">₹800-1200</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Masthead (per day):</span>
                    <span className="font-medium">₹10-20 Lakh</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <h3 className="font-display text-3xl tracking-tight mb-4">Frequently Asked Questions</h3>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger className="text-base">
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  How early should I plan my IPL campaign?
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground pt-4">
                  We recommend planning your IPL campaign at least 2-3 months before the season starts. This allows for better inventory availability, competitive pricing, and sufficient time for creative development and campaign optimization.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger className="text-base">
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  What ad formats yield the best results?
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground pt-4">
                  The best ad format depends on your objectives. For brand awareness, 10-second TV spots and pre-roll digital ads work well. For engagement, interactive formats and mid-roll ads perform better. Our experts can recommend the optimal mix based on your goals.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger className="text-base">
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  How is ad cost calculated for IPL?
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground pt-4">
                  IPL ad costs are calculated based on multiple factors: match format (league vs playoffs vs final), number of matches, ad format (spot length, digital format), placement timing, and targeting parameters. Premium placements and high-viewership matches command higher rates.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger className="text-base">
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  Can I change my campaign details later?
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground pt-4">
                  Yes, campaign details can be modified subject to inventory availability and contractual terms. Early changes are easier to accommodate. We recommend finalizing your plan early but allow for some flexibility in execution.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger className="text-base">
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  What's the minimum budget required for IPL advertising?
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground pt-4">
                  Minimum budgets vary by media type. Digital OTT campaigns can start from ₹10-15 lakh for limited placements. TV advertising typically requires higher investment. On-ground branding has significant minimum commitments. Contact us for specific minimums based on your requirements.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Expert Help Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">Want Expert Help?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get personalized guidance from our IPL advertising specialists to maximize your campaign effectiveness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <Award className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">10+ Years IPL Experience</h4>
                <p className="text-sm text-muted-foreground">Our team has managed IPL campaigns since the league's inception, understanding every nuance of the ecosystem.</p>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <Target className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Customized Strategy</h4>
                <p className="text-sm text-muted-foreground">Get tailored recommendations based on your brand, budget, and campaign objectives.</p>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <Globe className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Direct Media Access</h4>
                <p className="text-sm text-muted-foreground">Leverage our direct relationships with Star Sports, JioCinema, and other IPL media partners.</p>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <TrendingUp className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Negotiated Rates</h4>
                <p className="text-sm text-muted-foreground">Access volume discounts and preferential rates that individual advertisers can't secure.</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="pt-6 text-center">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-display text-xl tracking-tight mb-4">What You'll Get:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Comprehensive media plan with optimal mix</span>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Competitive rate negotiations</span>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Creative strategy recommendations</span>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Real-time campaign monitoring</span>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Performance optimization throughout IPL</span>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Post-campaign analysis and insights</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center items-center text-center p-6 bg-white rounded-lg">
                  <Phone className="h-12 w-12 text-primary mb-4" />
                  <h4 className="font-display text-lg tracking-tight mb-2">Need Expert Guidance?</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get personalized consultation from our IPL advertising specialists
                  </p>
                  <a href="tel:9004001000" className="block w-full">
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white" size="lg">
                      Call 9004001000
                    </Button>
                  </a>
                  <p className="text-xs text-muted-foreground mt-3">
                    Available 24/7 for immediate assistance
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Back to All Tools */}
      <section className="text-center py-4">
        <a href="/">
          <Button variant="outline" className="gap-2">
            Back to All Tools <ArrowLeft className="h-4 w-4" />
          </Button>
        </a>
      </section>
    </div>
  );
}
