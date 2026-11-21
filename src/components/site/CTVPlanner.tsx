import { SharePlanButton, ReversePlanner } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useEffect, useRef } from "react";
import { Play, Users, TrendingUp, ArrowRight, Check, Target, Zap, BarChart3, Globe, Smartphone, Monitor, Radio, ArrowLeft, Phone, Award } from "lucide-react";
import toolCtvImage from "@/assets/tool-ctv.jpg";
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

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Kolkata", "Chennai", "Hyderabad", "Ahmedabad", "Surat", "Pune"
];

const platforms = [
  "YouTube", "JioHotstar", "Amazon Prime Video", "SonyLIV", "ZEE5",
  "MX Player", "Airtel Xstream", "Tata Play", "Samsung TV Plus", "LG Channels"
];

const objectives = [
  "Brand Awareness", "Reach", "Conversions", "App Installs", "Website Traffic", "Lead Generation", "Video Views", "Engagement"
];

const ageGroups = [
  "18-24", "25-34", "35-44", "45-54", "55+"
];

const genders = [
  "All", "Male", "Female"
];

const durations = [
  "1 Week", "2 Weeks", "1 Month", "3 Months", "6 Months"
];

const DURATION_MULTIPLIERS: Record<string, { weeks: number; cpm_adjustment: number }> = {
  "1 Week": { weeks: 1, cpm_adjustment: 1.0 },
  "2 Weeks": { weeks: 2, cpm_adjustment: 0.95 },
  "1 Month": { weeks: 4, cpm_adjustment: 0.90 },
  "3 Months": { weeks: 12, cpm_adjustment: 0.85 },
  "6 Months": { weeks: 24, cpm_adjustment: 0.80 }
};

const PLATFORM_COMPLETION_RATES: Record<string, number> = {
  "YouTube": 0.90,
  "JioHotstar": 0.85,
  "Amazon Prime Video": 0.95,
  "SonyLIV": 0.88,
  "ZEE5": 0.87,
  "MX Player": 0.82,
  "Airtel Xstream": 0.80,
  "Tata Play": 0.83,
  "Samsung TV Plus": 0.78,
  "LG Channels": 0.75
};

const CTV_RATE_DATA = {
  // Specific platform rates by city (in INR)
  platform_rates: {
    "Mumbai": {
      "YouTube": { cpm: 110, impressions_per_week: 909091, reach_per_week: 227273 },
      "JioHotstar": { cpm: 120, impressions_per_week: 833333, reach_per_week: 208333 },
      "Amazon Prime Video": { cpm: 500, impressions_per_week: 200000, reach_per_week: 50000 },
      "SonyLIV": { cpm: 250, impressions_per_week: 400000, reach_per_week: 100000 },
      "ZEE5": { cpm: 351, impressions_per_week: 284900, reach_per_week: 71225 },
      "MX Player": { cpm: 220, impressions_per_week: 454545, reach_per_week: 113636 },
      "Airtel Xstream": { cpm: 580, impressions_per_week: 172414, reach_per_week: 43103 },
      "Tata Play": { cpm: 500, impressions_per_week: 200000, reach_per_week: 50000 },
      "Samsung TV Plus": { cpm: 510, impressions_per_week: 196078, reach_per_week: 49020 },
      "LG Channels": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 }
    },
    "Delhi": {
      "YouTube": { cpm: 110, impressions_per_week: 909091, reach_per_week: 227273 },
      "JioHotstar": { cpm: 120, impressions_per_week: 833333, reach_per_week: 208333 },
      "Amazon Prime Video": { cpm: 500, impressions_per_week: 200000, reach_per_week: 50000 },
      "SonyLIV": { cpm: 250, impressions_per_week: 400000, reach_per_week: 100000 },
      "ZEE5": { cpm: 351, impressions_per_week: 284900, reach_per_week: 71225 },
      "MX Player": { cpm: 220, impressions_per_week: 454545, reach_per_week: 113636 },
      "Airtel Xstream": { cpm: 580, impressions_per_week: 172414, reach_per_week: 43103 },
      "Tata Play": { cpm: 500, impressions_per_week: 200000, reach_per_week: 50000 },
      "Samsung TV Plus": { cpm: 510, impressions_per_week: 196078, reach_per_week: 49020 },
      "LG Channels": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 }
    },
    "Bangalore": {
      "YouTube": { cpm: 115, impressions_per_week: 869565, reach_per_week: 217391 },
      "JioHotstar": { cpm: 125, impressions_per_week: 800000, reach_per_week: 200000 },
      "Amazon Prime Video": { cpm: 520, impressions_per_week: 192308, reach_per_week: 48077 },
      "SonyLIV": { cpm: 260, impressions_per_week: 384615, reach_per_week: 96154 },
      "ZEE5": { cpm: 360, impressions_per_week: 277778, reach_per_week: 69445 },
      "MX Player": { cpm: 225, impressions_per_week: 444444, reach_per_week: 111111 },
      "Airtel Xstream": { cpm: 600, impressions_per_week: 166667, reach_per_week: 41667 },
      "Tata Play": { cpm: 510, impressions_per_week: 196078, reach_per_week: 49020 },
      "Samsung TV Plus": { cpm: 530, impressions_per_week: 188679, reach_per_week: 47170 },
      "LG Channels": { cpm: 470, impressions_per_week: 212766, reach_per_week: 53192 }
    },
    "Kolkata": {
      "YouTube": { cpm: 100, impressions_per_week: 1000000, reach_per_week: 250000 },
      "JioHotstar": { cpm: 115, impressions_per_week: 869565, reach_per_week: 217391 },
      "Amazon Prime Video": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 },
      "SonyLIV": { cpm: 230, impressions_per_week: 434783, reach_per_week: 108696 },
      "ZEE5": { cpm: 320, impressions_per_week: 312500, reach_per_week: 78125 },
      "MX Player": { cpm: 200, impressions_per_week: 500000, reach_per_week: 125000 },
      "Airtel Xstream": { cpm: 520, impressions_per_week: 192308, reach_per_week: 48077 },
      "Tata Play": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 },
      "Samsung TV Plus": { cpm: 400, impressions_per_week: 250000, reach_per_week: 62500 },
      "LG Channels": { cpm: 350, impressions_per_week: 285714, reach_per_week: 71429 }
    },
    "Chennai": {
      "YouTube": { cpm: 105, impressions_per_week: 952381, reach_per_week: 238095 },
      "JioHotstar": { cpm: 120, impressions_per_week: 833333, reach_per_week: 208333 },
      "Amazon Prime Video": { cpm: 470, impressions_per_week: 212766, reach_per_week: 53192 },
      "SonyLIV": { cpm: 240, impressions_per_week: 416667, reach_per_week: 104167 },
      "ZEE5": { cpm: 330, impressions_per_week: 303030, reach_per_week: 75758 },
      "MX Player": { cpm: 210, impressions_per_week: 476190, reach_per_week: 119048 },
      "Airtel Xstream": { cpm: 550, impressions_per_week: 181818, reach_per_week: 45455 },
      "Tata Play": { cpm: 470, impressions_per_week: 212766, reach_per_week: 53192 },
      "Samsung TV Plus": { cpm: 430, impressions_per_week: 232558, reach_per_week: 58140 },
      "LG Channels": { cpm: 380, impressions_per_week: 263158, reach_per_week: 65790 }
    },
    "Hyderabad": {
      "YouTube": { cpm: 110, impressions_per_week: 909091, reach_per_week: 227273 },
      "JioHotstar": { cpm: 120, impressions_per_week: 833333, reach_per_week: 208333 },
      "Amazon Prime Video": { cpm: 480, impressions_per_week: 208333, reach_per_week: 52083 },
      "SonyLIV": { cpm: 250, impressions_per_week: 400000, reach_per_week: 100000 },
      "ZEE5": { cpm: 340, impressions_per_week: 294118, reach_per_week: 73530 },
      "MX Player": { cpm: 215, impressions_per_week: 465116, reach_per_week: 116279 },
      "Airtel Xstream": { cpm: 560, impressions_per_week: 178571, reach_per_week: 44643 },
      "Tata Play": { cpm: 480, impressions_per_week: 208333, reach_per_week: 52083 },
      "Samsung TV Plus": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 },
      "LG Channels": { cpm: 400, impressions_per_week: 250000, reach_per_week: 62500 }
    },
    "Ahmedabad": {
      "YouTube": { cpm: 100, impressions_per_week: 1000000, reach_per_week: 250000 },
      "JioHotstar": { cpm: 110, impressions_per_week: 909091, reach_per_week: 227273 },
      "Amazon Prime Video": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 },
      "SonyLIV": { cpm: 220, impressions_per_week: 454545, reach_per_week: 113636 },
      "ZEE5": { cpm: 310, impressions_per_week: 322581, reach_per_week: 80645 },
      "MX Player": { cpm: 195, impressions_per_week: 512821, reach_per_week: 128205 },
      "Airtel Xstream": { cpm: 500, impressions_per_week: 200000, reach_per_week: 50000 },
      "Tata Play": { cpm: 450, impressions_per_week: 222222, reach_per_week: 55556 },
      "Samsung TV Plus": { cpm: 400, impressions_per_week: 250000, reach_per_week: 62500 },
      "LG Channels": { cpm: 350, impressions_per_week: 285714, reach_per_week: 71429 }
    },
    "Surat": {
      "YouTube": { cpm: 95, impressions_per_week: 1052632, reach_per_week: 263158 },
      "JioHotstar": { cpm: 105, impressions_per_week: 952381, reach_per_week: 238095 },
      "Amazon Prime Video": { cpm: 430, impressions_per_week: 232558, reach_per_week: 58140 },
      "SonyLIV": { cpm: 210, impressions_per_week: 476190, reach_per_week: 119048 },
      "ZEE5": { cpm: 300, impressions_per_week: 333333, reach_per_week: 83333 },
      "MX Player": { cpm: 185, impressions_per_week: 540541, reach_per_week: 135135 },
      "Airtel Xstream": { cpm: 480, impressions_per_week: 208333, reach_per_week: 52083 },
      "Tata Play": { cpm: 430, impressions_per_week: 232558, reach_per_week: 58140 },
      "Samsung TV Plus": { cpm: 380, impressions_per_week: 263158, reach_per_week: 65790 },
      "LG Channels": { cpm: 340, impressions_per_week: 294118, reach_per_week: 73530 }
    },
    "Pune": {
      "YouTube": { cpm: 105, impressions_per_week: 952381, reach_per_week: 238095 },
      "JioHotstar": { cpm: 115, impressions_per_week: 869565, reach_per_week: 217391 },
      "Amazon Prime Video": { cpm: 470, impressions_per_week: 212766, reach_per_week: 53192 },
      "SonyLIV": { cpm: 240, impressions_per_week: 416667, reach_per_week: 104167 },
      "ZEE5": { cpm: 330, impressions_per_week: 303030, reach_per_week: 75758 },
      "MX Player": { cpm: 205, impressions_per_week: 487805, reach_per_week: 121951 },
      "Airtel Xstream": { cpm: 540, impressions_per_week: 185185, reach_per_week: 46296 },
      "Tata Play": { cpm: 470, impressions_per_week: 212766, reach_per_week: 53192 },
      "Samsung TV Plus": { cpm: 430, impressions_per_week: 232558, reach_per_week: 58140 },
      "LG Channels": { cpm: 380, impressions_per_week: 263158, reach_per_week: 65790 }
    }
  },

  objective_multipliers: {
    "brand-awareness": { cpm_factor: 1.0 },
    "reach": { cpm_factor: 1.05 },
    "conversions": { cpm_factor: 1.4 },
    "app-installs": { cpm_factor: 1.35 },
    "website-traffic": { cpm_factor: 1.2 },
    "lead-generation": { cpm_factor: 1.45 },
    "video-views": { cpm_factor: 1.1 },
    "engagement": { cpm_factor: 1.15 }
  },

  audience_age_multipliers: {
    "18-24": { cpm_factor: 0.85 },
    "25-34": { cpm_factor: 1.10 },
    "35-44": { cpm_factor: 1.10 },
    "45-54": { cpm_factor: 0.95 },
    "55+": { cpm_factor: 0.90 }
  },

  audience_gender_multipliers: {
    "male": { cpm_factor: 1.10 },
    "female": { cpm_factor: 0.95 },
    "all": { cpm_factor: 1.0 }
  }
};

function calculateCTVEstimate(formData: any) {
  const { targetCities, platforms, budget, objective, ageGroup, gender, duration } = formData;

  // Default frequency
  const frequency = 4;

  // Validation
  if (!budget || budget[0] <= 0) {
    return {
      estimatedImpressions: 0,
      estimatedReach: 0,
      estimatedCPM: 0,
      platformBreakdown: [],
      cityPlatformBreakdown: [],
      warning: "Please enter a valid budget"
    };
  }

  if (!platforms || platforms.length === 0) {
    return {
      estimatedImpressions: 0,
      estimatedReach: 0,
      estimatedCPM: 0,
      platformBreakdown: [],
      cityPlatformBreakdown: [],
      warning: "Please select at least one platform"
    };
  }

  if (!targetCities || targetCities.length === 0) {
    return {
      estimatedImpressions: 0,
      estimatedReach: 0,
      estimatedCPM: 0,
      platformBreakdown: [],
      cityPlatformBreakdown: [],
      warning: "Please select at least one city"
    };
  }

  if (!duration) {
    return {
      estimatedImpressions: 0,
      estimatedReach: 0,
      estimatedCPM: 0,
      platformBreakdown: [],
      cityPlatformBreakdown: [],
      warning: "Please select campaign duration"
    };
  }

  // Get objective multiplier
  const objectiveKey = objective.toLowerCase().replace(/\s+/g, "-") as keyof typeof CTV_RATE_DATA.objective_multipliers;
  const objectiveMultiplier = CTV_RATE_DATA.objective_multipliers[objectiveKey]?.cpm_factor || 1.0;

  // Get age multiplier
  const ageMultiplier = CTV_RATE_DATA.audience_age_multipliers[ageGroup as keyof typeof CTV_RATE_DATA.audience_age_multipliers]?.cpm_factor || 1.0;

  // Get gender multiplier
  const genderMultiplier = CTV_RATE_DATA.audience_gender_multipliers[gender.toLowerCase() as keyof typeof CTV_RATE_DATA.audience_gender_multipliers]?.cpm_factor || 1.0;

  // Get duration multiplier
  const durationMultiplier = DURATION_MULTIPLIERS[duration as keyof typeof DURATION_MULTIPLIERS] || DURATION_MULTIPLIERS["1 Week"];

  // STEP 1: CREATE CITY × PLATFORM COMBINATIONS
  const totalCombinations = targetCities.length * platforms.length;
  const budgetPerCombination = budget[0] / totalCombinations;

  // STEP 2-7: CALCULATE FOR EACH COMBINATION
  const cityPlatformBreakdown: any[] = [];
  
  targetCities.forEach((city: string) => {
    platforms.forEach((platform: string) => {
      const cityRates = CTV_RATE_DATA.platform_rates[city as keyof typeof CTV_RATE_DATA.platform_rates];
      if (cityRates && cityRates[platform as keyof typeof cityRates]) {
        const platformData = cityRates[platform as keyof typeof cityRates];
        const baseCPM = platformData.cpm;
        
        // STEP 3: CPM - Apply multipliers
        const finalCPM = Math.round(baseCPM * objectiveMultiplier * ageMultiplier * genderMultiplier * durationMultiplier.cpm_adjustment);
        
        // STEP 4: IMPRESSIONS - Based on budget and CPM
        const impressions = Math.round((budgetPerCombination / finalCPM) * 1000);
        
        // STEP 5: FREQUENCY - Use default frequency of 4
        const estimatedGrossReach = Math.round(impressions / frequency);
        
        // STEP 6: REACH
        const completionRate = PLATFORM_COMPLETION_RATES[platform as keyof typeof PLATFORM_COMPLETION_RATES] || 0.85;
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

  // STEP 8: TOTAL IMPRESSIONS
  const totalImpressions = cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.impressions, 0);

  // STEP 9: TOTAL COMPLETED VIEWS
  const totalCompletedViews = cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.completedViews, 0);

  // STEP 10: EFFECTIVE CPM
  const effectiveCPM = totalImpressions > 0 ? Math.round((budget[0] / totalImpressions) * 1000) : 0;

  // STEP 11: CITY SUMMARY
  const citySummary = targetCities.map((city: string) => {
    const cityCombinations = cityPlatformBreakdown.filter((cp: any) => cp.city === city);
    const cityBudget = cityCombinations.reduce((sum: number, cp: any) => sum + cp.allocatedBudget, 0);
    const cityImpressions = cityCombinations.reduce((sum: number, cp: any) => sum + cp.impressions, 0);
    const cityCompletedViews = cityCombinations.reduce((sum: number, cp: any) => sum + cp.completedViews, 0);
    const cityGrossReach = cityCombinations.reduce((sum: number, cp: any) => sum + cp.estimatedGrossReach, 0);
    const cityEffectiveCPM = cityImpressions > 0 ? Math.round((cityBudget / cityImpressions) * 1000) : 0;
    const avgCompletionRate = cityCombinations.length > 0 
      ? cityCombinations.reduce((sum: number, cp: any) => sum + cp.completionRate, 0) / cityCombinations.length 
      : 0;

    return {
      city,
      budget: cityBudget,
      effectiveCPM: cityEffectiveCPM,
      impressions: cityImpressions,
      estimatedGrossReach: cityGrossReach,
      completionRate: avgCompletionRate,
      completedViews: cityCompletedViews
    };
  });

  // STEP 12: PLATFORM SUMMARY
  const platformSummary = platforms.map((platform: string) => {
    const platformCombinations = cityPlatformBreakdown.filter((cp: any) => cp.platform === platform);
    const platformBudget = platformCombinations.reduce((sum: number, cp: any) => sum + cp.allocatedBudget, 0);
    const platformImpressions = platformCombinations.reduce((sum: number, cp: any) => sum + cp.impressions, 0);
    const platformCompletedViews = platformCombinations.reduce((sum: number, cp: any) => sum + cp.completedViews, 0);
    const platformGrossReach = platformCombinations.reduce((sum: number, cp: any) => sum + cp.estimatedGrossReach, 0);
    const platformEffectiveCPM = platformImpressions > 0 ? Math.round((platformBudget / platformImpressions) * 1000) : 0;
    const avgCompletionRate = platformCombinations.length > 0 
      ? platformCombinations.reduce((sum: number, cp: any) => sum + cp.completionRate, 0) / platformCombinations.length 
      : 0;

    return {
      platform,
      budget: platformBudget,
      effectiveCPM: platformEffectiveCPM,
      impressions: platformImpressions,
      estimatedGrossReach: platformGrossReach,
      completionRate: avgCompletionRate,
      completedViews: platformCompletedViews
    };
  });

  // STEP 13: CAMPAIGN SUMMARY
  const totalGrossReach = cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.estimatedGrossReach, 0);
  const avgCompletionRate = cityPlatformBreakdown.length > 0 
    ? cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.completionRate, 0) / cityPlatformBreakdown.length 
    : 0;

  // Platform breakdown for display (simplified)
  const platformBreakdown = platforms.map((platform: string) => {
    const platformCombinations = cityPlatformBreakdown.filter((cp: any) => cp.platform === platform);
    const platformImpressions = platformCombinations.reduce((sum: number, cp: any) => sum + cp.impressions, 0);
    const platformBudget = platformCombinations.reduce((sum: number, cp: any) => sum + cp.allocatedBudget, 0);
    const platformCPM = platformImpressions > 0 ? Math.round((platformBudget / platformImpressions) * 1000) : 0;
    const platformReach = Math.round(platformImpressions / frequency);
    const avgBaseCPM = platformCombinations.length > 0 
      ? platformCombinations.reduce((sum: number, cp: any) => sum + cp.baseCPM, 0) / platformCombinations.length 
      : 0;

    return {
      platform,
      baseRate: Math.round(avgBaseCPM),
      finalCPM: platformCPM,
      platformBudget,
      platformImpressions,
      platformReach
    };
  });

  return {
    estimatedImpressions: totalImpressions,
    estimatedReach: totalGrossReach,
    estimatedCPM: effectiveCPM,
    platformBreakdown,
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

// Custom hook for counting animation
function useCountUp(end: number, duration: number = 2000, decimals: number = 0) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = end * easeOutQuart;
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isVisible, end, duration]);

  return { count, ref };
}

export function CTVPlanner() {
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

  // Animated counters for dashboard stats
  const activeCampaigns = useCountUp(12, 2000);
  const totalImpressions = useCountUp(2.4, 2000);
  const completionRate = useCountUp(87, 2000);
  const roas = useCountUp(4.2, 2000);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    targetCities: [] as string[],
    platforms: [] as string[],
    budget: [500000],
    objective: "",
    ageGroup: "",
    gender: "",
    duration: ""
  });
  const [showEstimates, setShowEstimates] = useState(false);
  const [estimate, setEstimate] = useState<any>(null);
  const estimatesRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useShareablePlan(formData, setFormData, () => {
    try {
      setEstimate(calculateCTVEstimate(formData));
      setShowEstimates(true);
      setTimeout(() => {
        estimatesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (error) {
      console.error("Hydration calculation error:", error);
    }
  });

  const handleCityToggle = (city: string) => {
    setFormData(prev => ({
      ...prev,
      targetCities: prev.targetCities.includes(city)
        ? prev.targetCities.filter(c => c !== city)
        : [...prev.targetCities, city]
    }));
  };

  const handlePlatformToggle = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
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
    
    // Validate phone number
    if (!formData.phone || formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }
    
    try {
      const calculatedEstimate = calculateCTVEstimate(formData);
      setEstimate(calculatedEstimate);
      setShowEstimates(true);
      
      // Scroll to estimates section after a short delay to allow state update
      setTimeout(() => {
        estimatesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (error) {
      console.error("Calculation error:", error);
      alert("An error occurred during calculation. Please try again.");
    }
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
                Plan Your Connected TV Advertising Campaign with SmartAds
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-4">
                Create interactive, highly targeted CTV ad campaigns that engage viewers and drive real results across India's 300+ million connected TV audience.
              </p>
              <Button size="lg" className="gap-2" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Start Planning Your Campaign <ArrowRight className="h-4 w-4" />
              </Button>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mt-10 lg:gap-8 lg:mt-16">
                <div className="text-center">
                  <div className="font-display text-2xl lg:text-4xl xl:text-5xl font-bold text-primary mb-2">300M+</div>
                  <div className="text-muted-foreground">CTV Viewers</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-2xl lg:text-4xl xl:text-5xl font-bold text-primary mb-2">85%</div>
                  <div className="text-muted-foreground">Completion Rate</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-2xl lg:text-4xl xl:text-5xl font-bold text-primary mb-2">3x</div>
                  <div className="text-muted-foreground">Better ROI</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolCtvImage} 
                alt="CTV Planning Tool" 
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Stats */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <h3 className="font-display text-2xl tracking-tight mb-6">SmartAds CTV Dashboard</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div ref={activeCampaigns.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(activeCampaigns.count)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Active Campaigns</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div ref={totalImpressions.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {totalImpressions.count.toFixed(1)}M
                </div>
                <div className="text-sm text-muted-foreground mt-1">Total Impressions</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div ref={completionRate.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(completionRate.count)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Completion Rate</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div ref={roas.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {roas.count.toFixed(1)}x
                </div>
                <div className="text-sm text-muted-foreground mt-1">ROAS</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="text-center mb-4">
            <h3 className="font-display text-3xl tracking-tight mb-4">How SmartAds CTV Planning Tool Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our intelligent platform simplifies CTV campaign planning with automated recommendations and expert optimization to maximize your advertising ROI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Fill the Details", desc: "Enter your contact information to get started with the CTV campaign planning process.", icon: Users },
              { step: 2, title: "Target Cities & Platforms", desc: "Select your target cities and CTV platforms for your advertising campaign.", icon: Globe },
              { step: 3, title: "Objectives & Audience", desc: "Set campaign objectives, duration, budget, and target audience demographics.", icon: Target },
              { step: 4, title: "Submit & Get Estimates", desc: "Submit your requirements and receive instant cost estimates and campaign projections.", icon: BarChart3 }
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

      {/* Interactive Campaign Planning Tool */}
      <section ref={formRef}>
        <div className="px-6 md:px-12 lg:px-16">
          <div className="mb-4">
            <h3 className="font-display text-3xl tracking-tight mb-3">Interactive Campaign Planning Tool</h3>
            <p className="text-muted-foreground max-w-2xl">
              Plan your CTV campaign with our intelligent tool. Get instant recommendations and connect with our experts for a detailed media plan.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Details</CardTitle>
              <CardDescription>Contact Information</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium">
                        +91
                      </div>
                      <Input
                        id="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setFormData({ ...formData, phone: value });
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
                      placeholder="Your company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div>
                    <Label>Target Cities *</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {cities.map((city) => (
                        <div key={city} className="flex items-center space-x-2">
                          <Checkbox
                            id={city}
                            checked={formData.targetCities.includes(city)}
                            onCheckedChange={() => handleCityToggle(city)}
                          />
                          <Label htmlFor={city} className="cursor-pointer">{city}</Label>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      Note: If your target city is not listed above, please contact our team directly. Our media experts will help you plan campaigns for any location across India.
                    </p>
                  </div>

                  <div>
                    <Label>Select Platform *</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {platforms.map((platform) => (
                        <div key={platform} className="flex items-center space-x-2">
                          <Checkbox
                            id={platform}
                            checked={formData.platforms.includes(platform)}
                            onCheckedChange={() => handlePlatformToggle(platform)}
                          />
                          <Label htmlFor={platform} className="cursor-pointer">{platform}</Label>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Select one or more platforms for your campaign estimate. Rates vary by city and platform.
                    </p>
                  </div>

                  <div>
                    <Label>Campaign Budget</Label>
                    <div className="mt-2">
                      <Slider
                        value={formData.budget}
                        onValueChange={(value) => setFormData({ ...formData, budget: value })}
                        min={100000}
                        max={5000000}
                        step={100000}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>₹1L</span>
                        <span className="font-semibold text-foreground">₹{(formData.budget[0] / 100000).toFixed(0)}L</span>
                        <span>₹50L</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="objective">Campaign Objective *</Label>
                    <Select value={formData.objective} onValueChange={(value) => setFormData({ ...formData, objective: value })} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your primary objective" />
                      </SelectTrigger>
                      <SelectContent>
                        {objectives.map((objective) => (
                          <SelectItem key={objective} value={objective}>{objective}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Audience Demographics</Label>
                    <div className="grid md:grid-cols-2 gap-4 mt-2">
                      <div>
                        <Label htmlFor="ageGroup" className="text-sm">Age Group</Label>
                        <Select value={formData.ageGroup} onValueChange={(value) => setFormData({ ...formData, ageGroup: value })}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select age group" />
                          </SelectTrigger>
                          <SelectContent>
                            {ageGroups.map((age) => (
                              <SelectItem key={age} value={age}>{age}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="gender" className="text-sm">Gender</Label>
                        <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            {genders.map((gender) => (
                              <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="duration">Campaign Duration</Label>
                    <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select campaign duration" />
                      </SelectTrigger>
                      <SelectContent>
                        {durations.map((duration) => (
                          <SelectItem key={duration} value={duration}>{duration}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Generate My Campaign Plan
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Estimates */}
          <Card ref={estimatesRef}>
            <CardHeader>
              <CardTitle>Campaign Estimates</CardTitle>
              <CardDescription>
                {showEstimates ? "Based on your campaign parameters" : "Submit the form to see your campaign estimates"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showEstimates ? (
                <div className="space-y-6">
                  {estimate?.warning && (
                    <div className="p-4 rounded-sm border border-red-200 bg-red-50 text-red-800">
                      <div className="text-sm font-medium">{estimate.warning}</div>
                    </div>
                  )}
                  {!estimate?.warning && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-sm border border-border bg-card/40">
                          <div className="text-sm text-muted-foreground">Estimated Impressions</div>
                          <div className="text-2xl font-bold text-foreground mt-1">
                            {estimate?.estimatedImpressions?.toLocaleString() || 0}
                          </div>
                        </div>
                        <div className="p-4 rounded-sm border border-border bg-card/40">
                          <div className="text-sm text-muted-foreground">Estimated Reach</div>
                          <div className="text-2xl font-bold text-foreground mt-1">
                            {estimate?.estimatedReach?.toLocaleString() || 0}
                          </div>
                        </div>
                        <div className="p-4 rounded-sm border border-border bg-card/40">
                          <div className="text-sm text-muted-foreground">Average CPM</div>
                          <div className="text-2xl font-bold text-foreground mt-1">₹{estimate?.estimatedCPM || 0}</div>
                        </div>
                        <div className="p-4 rounded-sm border border-border bg-card/40">
                          <div className="text-sm text-muted-foreground">Completion Rate</div>
                          <div className="text-2xl font-bold text-foreground mt-1">85-95%</div>
                        </div>
                      </div>

                      {estimate?.platformBreakdown && estimate.platformBreakdown.length > 0 && (
                        <div className="p-4 rounded-sm border border-border bg-card/40">
                          <div className="text-sm text-primary font-medium mb-3">Platform Breakdown (Across {formData.targetCities.length} Cities)</div>
                          <div className="space-y-3">
                            {estimate.platformBreakdown.map((pb: any) => (
                              <div key={pb.platform} className="flex justify-between items-center text-sm">
                                <span className="text-foreground font-medium">{pb.platform}</span>
                                <div className="text-right">
                                  <div className="text-muted-foreground">Estimated CPM: ₹{pb.finalCPM?.toLocaleString() || '0'}</div>
                                  <div className="text-muted-foreground">Estimated Budget: ₹{pb.platformBudget?.toLocaleString() || '0'}</div>
                                  <div className="text-muted-foreground">Estimated Impressions: {pb.platformImpressions?.toLocaleString() || '0'}</div>
                                  <div className="text-muted-foreground">Estimated Reach: {pb.platformReach?.toLocaleString() || '0'}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {estimate?.cityPlatformBreakdown && estimate.cityPlatformBreakdown.length > 0 && (
                        <div className="p-4 rounded-sm border border-border bg-card/40">
                          <div className="text-sm text-primary font-medium mb-3">
                            Detailed Estimates
                          </div>
                          <div className="space-y-4">
                            {formData.targetCities.map((city: string) => (
                              <div key={city} className="border-l-2 border-primary/20 pl-3">
                                <div className="text-sm font-semibold text-foreground mb-2">{city}</div>
                                <div className="space-y-2">
                                  {estimate.cityPlatformBreakdown
                                    .filter((cp: any) => cp.city === city)
                                    .map((cp: any) => (
                                      <div key={`${cp.city}-${cp.platform}`} className="flex justify-between items-center text-xs bg-muted/30 p-2 rounded">
                                        <div>
                                          <span className="text-foreground font-medium">{cp.platform}</span>
                                          <span className="text-muted-foreground ml-2">Estimated CPM: ₹{cp.cpm}</span>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-muted-foreground">Budget: ₹{cp.allocatedBudget?.toLocaleString() || '0'}</div>
                                          <div className="text-foreground">{cp.impressions?.toLocaleString() || '0'} impressions / {cp.estimatedGrossReach?.toLocaleString() || '0'} reach</div>
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="p-4 rounded-sm border border-red-200 bg-red-50">
                        <p className="text-xs text-red-800">
                          <span className="font-medium text-red-900">Note:</span> These are approximate estimates based on current market data and may vary based on actual campaign execution, seasonality, and market conditions. For precise planning, please consult with our media experts.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                        <DownloadEstimatePdfButton
                          toolType="ctv"
                          formData={{
                            ...formData,
                            budget: formData.budget[0]
                          }}
                          estimates={estimate}
                          buttonText="Download PDF"
                          size="lg"
                          className="flex-1"
                        />
                        <SharePlanButton formData={formData} />
                        <div className="col-span-full w-full basis-full"><ReversePlanner cost={formData.budget[0]} metric={estimate?.estimatedImpressions || 0} metricLabel="Impressions" /></div>
                        <a href="tel:9004001000" className="flex-1">
                          <Button className="w-full" variant="outline">
                            Call 9004001000 for Detailed Plan
                          </Button>
                        </a>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-center">
                  <div className="text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Fill out the form to generate estimates</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        </div>
      </section>

      {/* What is CTV & Market Overview */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <h3 className="font-display text-3xl tracking-tight mb-4">What is Connected TV (CTV)?</h3>
          <p className="text-muted-foreground max-w-3xl mb-4">
            Connected TV refers to internet-enabled television sets and devices that allow viewers to stream content from various platforms. CTV advertising combines the premium big-screen experience of traditional television with the precision targeting capabilities of digital advertising.
          </p>
          
          {/* CTV Types */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <Monitor className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">Smart TVs</h4>
                <p className="text-sm text-muted-foreground">Internet-enabled television sets with built-in streaming capabilities</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Radio className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">Streaming Devices</h4>
                <p className="text-sm text-muted-foreground">External devices like Fire TV Stick, Chromecast, and Apple TV</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Smartphone className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">OTT Platforms</h4>
                <p className="text-sm text-muted-foreground">Streaming apps and services delivering content over the internet</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTV Key Benefits - White Background */}
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <h4 className="font-display text-2xl tracking-tight mb-3">Key Benefits of CTV Advertising</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Monitor className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">Big Screen Impact</h4>
                <p className="text-sm text-muted-foreground">Premium viewing experience on large screens with high-quality video</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Target className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">Precise Targeting</h4>
                <p className="text-sm text-muted-foreground">Advanced audience targeting based on demographics, interests, and behavior</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <BarChart3 className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">Real-Time Analytics</h4>
                <p className="text-sm text-muted-foreground">Track performance with detailed metrics and campaign optimization</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h4 className="font-semibold mb-2">High Engagement</h4>
                <p className="text-sm text-muted-foreground">85-95% completion rates compared to traditional TV and digital video</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Why CTV Advertising - Blue Background */}
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <h4 className="font-display text-2xl tracking-tight mb-3">Why CTV Advertising?</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <Target className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Premium viewing environment</h4>
                <p className="text-sm text-muted-foreground">Undivided attention on the big screen</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Zap className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Advanced targeting</h4>
                <p className="text-sm text-muted-foreground">Beyond traditional TV demographics</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <BarChart3 className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Real-time optimization</h4>
                <p className="text-sm text-muted-foreground">Detailed analytics and campaign adjustments</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <TrendingUp className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Higher completion rates</h4>
                <p className="text-sm text-muted-foreground">Compared to mobile/desktop video</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Indian Market Context - White Background */}
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <h4 className="font-display text-2xl tracking-tight mb-3">Indian Market Context</h4>
          <p className="text-muted-foreground max-w-3xl mb-4">
            With over 300 million CTV viewers and rapid adoption of streaming services like Hotstar, JioCinema, and YouTube, India presents unprecedented opportunities for targeted television advertising.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <Monitor className="h-10 w-10 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Big Screen Experience</h4>
                <p className="text-sm text-muted-foreground">Leverage the premium viewing experience of large screens with digital precision targeting</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Target className="h-10 w-10 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Precise Targeting</h4>
                <p className="text-sm text-muted-foreground">Combine traditional TV reach with digital advertising's targeting capabilities</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Users className="h-10 w-10 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Engaged Audience</h4>
                <p className="text-sm text-muted-foreground">Reach highly engaged viewers in a lean-back, premium viewing environment</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <TrendingUp className="h-10 w-10 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Growing Market</h4>
                <p className="text-sm text-muted-foreground">Tap into India's rapidly expanding CTV market with 300+ million viewers</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Types of CTV Advertising */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <h3 className="font-display text-3xl tracking-tight mb-4">Types of CTV Advertising</h3>
        <p className="text-muted-foreground max-w-3xl mb-8">
          Choose from three powerful CTV advertising approaches to reach your target audience across India's diverse connected TV ecosystem.
        </p>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="entertainment">
            <AccordionTrigger className="text-lg">
              <div className="flex items-center gap-3">
                <Play className="h-5 w-5 text-primary" />
                Entertainment Platform CTV
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pt-4 space-y-6">
                <p className="text-muted-foreground">Advertise on popular streaming platforms and video services</p>
                
                <div>
                  <h4 className="font-semibold mb-3">Popular Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    {platforms.map((platform) => (
                      <span key={platform} className="px-3 py-1 rounded-full border border-border bg-card/40 text-sm">
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Benefits</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Premium content environment</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> High engagement rates</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Advanced audience targeting</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Multiple format options</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Market Reach</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li><span className="font-semibold text-foreground">250M+</span> monthly active users</li>
                      <li><span className="font-semibold text-foreground">85-95%</span> Completion Rate</li>
                      <li><span className="font-semibold text-foreground">90%+</span> Viewability</li>
                      <li><span className="font-semibold text-foreground">Premium</span> Brand Safety</li>
                    </ul>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="oem">
            <AccordionTrigger className="text-lg">
              <div className="flex items-center gap-3">
                <Monitor className="h-5 w-5 text-primary" />
                OEM-Based CTV Advertising
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pt-4 space-y-6">
                <p className="text-muted-foreground">Target users through smart TV manufacturers and device home screens</p>
                
                <div>
                  <h4 className="font-semibold mb-3">Popular Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Samsung TV Plus", "LG Channels", "Roku Channel", "Mi TV", "Fire TV", "OnePlus TV"].map((platform) => (
                      <span key={platform} className="px-3 py-1 rounded-full border border-border bg-card/40 text-sm">
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Benefits</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> First-party TV data</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Home screen prominence</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Device-level targeting</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Premium inventory</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Market Reach</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li><span className="font-semibold text-foreground">150M+</span> smart TV households</li>
                      <li><span className="font-semibold text-foreground">85-95%</span> Completion Rate</li>
                      <li><span className="font-semibold text-foreground">90%+</span> Viewability</li>
                      <li><span className="font-semibold text-foreground">Premium</span> Brand Safety</li>
                    </ul>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="broadband">
            <AccordionTrigger className="text-lg">
              <div className="flex items-center gap-3">
                <Radio className="h-5 w-5 text-primary" />
                Broadband/Telecom CTV
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pt-4 space-y-6">
                <p className="text-muted-foreground">Reach audiences through ISP set-top boxes and telecom streaming apps</p>
                
                <div>
                  <h4 className="font-semibold mb-3">Popular Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Jio TV", "Airtel Xstream", "Tata Play", "Vi Movies & TV", "BSNL Cinema Plus"].map((platform) => (
                      <span key={platform} className="px-3 py-1 rounded-full border border-border bg-card/40 text-sm">
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Benefits</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> ISP-level targeting</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Geographic precision</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Bundled service reach</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> High frequency exposure</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Market Reach</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li><span className="font-semibold text-foreground">180M+</span> broadband subscribers</li>
                      <li><span className="font-semibold text-foreground">85-95%</span> Completion Rate</li>
                      <li><span className="font-semibold text-foreground">90%+</span> Viewability</li>
                      <li><span className="font-semibold text-foreground">Premium</span> Brand Safety</li>
                    </ul>
                  </div>
                </div>
              </div>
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
              Get personalized guidance from our CTV advertising specialists to maximize your campaign effectiveness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <Award className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">10+ Years CTV Experience</h4>
                <p className="text-sm text-muted-foreground">Our team has managed CTV campaigns across India, understanding every nuance of connected TV advertising.</p>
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
                <p className="text-sm text-muted-foreground">Leverage our direct relationships with CTV platforms for better rates and placements.</p>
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
                      <span>Performance optimization throughout campaign</span>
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
                    Get personalized consultation from our CTV advertising specialists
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
