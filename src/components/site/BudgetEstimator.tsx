import { SharePlanButton } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useMemo } from "react";
import { Calculator, Sparkles, Zap, BookOpen, HelpCircle, ArrowRight, ArrowLeft, Check, TrendingUp, Target, BarChart3, DollarSign, Users, Phone, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DownloadEstimatePdfButton } from "@/components/DownloadEstimatePdfButton";
import toolBudgetImage from "@/assets/tool-budget.jpg";

// Helper function to format numbers with Indian numbering system
const formatNumber = (num: number | undefined): string => {
  if (num === undefined || num === null || isNaN(Number(num))) return '0';
  const numberValue = Number(num);
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(numberValue);
};

// Types
type MediaType = 'digital' | 'tv' | 'radio' | 'print' | 'ooh' | 'cinema' | 'airport';
type Location = 'mumbai' | 'delhi' | 'bangalore' | 'hyderabad' | 'chennai' | 'kolkata' | 'pune' | 'ahmedabad' | 'other';
type BrandStage = 'Startup' | 'Growing' | 'Established' | 'Enterprise';
type CampaignObjective = 'Brand Awareness' | 'Sales' | 'Engagement' | 'Traffic';

// Location mapping
const cityToConfigKey: Record<string, Location> = {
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

// Media Budget Data
const MEDIA_BUDGET_DATA = {
  digital: {
    campaignFocus: 'Basic Visibility / Leads',
    weeklyBudget: { min: 5000, max: 10000 },
    coverage: 'The actual ad spend (money paid directly to Facebook/Google/etc.) for impressions/clicks. Excludes agency fee/management charges.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Base weekly rates per location (in INR) - using only minimum values
      const baseRates: Record<Location, number> = {
        mumbai: 10000,
        delhi: 10000,
        bangalore: 9000,
        hyderabad: 7500,
        chennai: 7000,
        kolkata: 6500,
        pune: 6000,
        ahmedabad: 5500,
        other: 5000
      };
      
      // Brand stage multipliers
      const brandStageMultipliers: Record<BrandStage, number> = {
        'Startup': 1.2,
        'Growing': 1.1,
        'Established': 1.0,
        'Enterprise': 0.9
      };

      // Objective multipliers
      const objectiveMultipliers: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.0,
        'Engagement': 1.1,
        'Sales': 1.3,
        'Traffic': 1.1
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      // Apply multipliers to a value based on brand stage and objective
      const applyMultipliers = (value: number): number => {
        const brandMultiplier = brandStageMultipliers[brandStage] || 1;
        const objectiveMultiplier = objectiveMultipliers[objective] || 1;
        return Math.round(value * brandMultiplier * objectiveMultiplier);
      };

      // Handle single location or multiple locations
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate base rate adjustments
      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;
      
      // Calculate location details with all factors applied
      const locationDetails = locations.map(loc => {
        const baseRate = baseRates[loc] || baseRates.other;
        
        // Apply brand stage and objective multipliers
        const brandMultiplier = brandStageMultipliers[brandStage] || 1;
        const objectiveMultiplier = objectiveMultipliers[objective] || 1;
        
        // Apply base multipliers
        const baseAdjusted = Math.round(baseRate * brandMultiplier * objectiveMultiplier);
        
        // Apply age group multiplier
        const ageAdjusted = Math.round(baseAdjusted * ageMultiplier);
        
        return {
          name: loc,
          min: ageAdjusted,
          max: ageAdjusted,
          description: `₹${ageAdjusted.toLocaleString('en-IN')} per week` 
        };
      });
      
      // Calculate total across all locations
      const total = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
      
      // Calculate weekly rate (base rates are already per week)
      const weeklyRate = total;
      
      // Calculate total for the campaign duration
      const totalBudget = Math.round(weeklyRate * weeks);

      const rateDescription = `₹${totalBudget.toLocaleString('en-IN')} for ${weeks} week${weeks > 1 ? 's' : ''}`;
        
      return {
        weeklyMin: weeklyRate,
        weeklyMax: weeklyRate,
        totalMin: totalBudget,
        totalMax: totalBudget,
        description: rateDescription,
        totalDescription: `₹${totalBudget.toLocaleString('en-IN')} total`,
        locationDetails: locationDetails,
        appliedFactors: {
          ageGroup: ageGroup || 'all',
          ageMultiplier: ageMultiplier
        }
      };
    }
  },
  radio: {
    campaignFocus: 'Regional/Local Market Reach',
    weeklyBudget: { min: 100000, max: 300000 },
    coverage: 'Playing a 10-20 second jingle 2-4 times a day on a popular station in one major city for 7 days.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Base rates per location (in INR per week) - based on 8-10 lakh per month starting point
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 250000, max: 300000 },   // 10-12 lakh per month
        delhi: { min: 250000, max: 300000 },    // 10-12 lakh per month
        bangalore: { min: 200000, max: 250000 }, // 8-10 lakh per month
        hyderabad: { min: 200000, max: 250000 }, // 8-10 lakh per month
        chennai: { min: 200000, max: 250000 },   // 8-10 lakh per month
        kolkata: { min: 150000, max: 200000 },   // 6-8 lakh per month
        pune: { min: 150000, max: 200000 },      // 6-8 lakh per month
        ahmedabad: { min: 150000, max: 200000 }, // 6-8 lakh per month
        other: { min: 100000, max: 150000 }      // 4-6 lakh per month
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      // Brand stage factors
      const brandStageFactors: Record<BrandStage, { minFactor: number; maxFactor: number }> = {
        'Startup': { minFactor: 0.8, maxFactor: 0.9 },
        'Growing': { minFactor: 0.9, maxFactor: 1.0 },
        'Established': { minFactor: 1.1, maxFactor: 1.2 },
        'Enterprise': { minFactor: 1.2, maxFactor: 1.3 }
      };

      // Campaign objective factors
      const objectiveFactors: Record<CampaignObjective, { minFactor: number; maxFactor: number }> = {
        'Brand Awareness': { minFactor: 1.0, maxFactor: 1.1 },
        'Sales': { minFactor: 1.2, maxFactor: 1.3 },
        'Engagement': { minFactor: 0.9, maxFactor: 1.0 },
        'Traffic': { minFactor: 0.85, maxFactor: 0.95 }
      };

      // Calculate base rate adjustments
      const stageFactors = brandStageFactors[brandStage] || { minFactor: 1.0, maxFactor: 1.0 };
      const objFactors = objectiveFactors[objective] || { minFactor: 1.0, maxFactor: 1.0 };
      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;

      // Handle single location or multiple locations
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate location details with all factors applied
      const locationDetails = locations.map(loc => {
        const baseRate = baseRates[loc] || baseRates.other;
        
        // Apply brand stage factors (different for min and max)
        const stageAdjustedMin = Math.round(baseRate.min * stageFactors.minFactor);
        const stageAdjustedMax = Math.round(baseRate.max * stageFactors.maxFactor);
        
        // Apply objective factors (different for min and max)
        const objAdjustedMin = Math.round(stageAdjustedMin * objFactors.minFactor);
        const objAdjustedMax = Math.round(stageAdjustedMax * objFactors.maxFactor);
        
        // Apply age group multiplier
        const ageAdjustedMin = Math.round(objAdjustedMin * ageMultiplier);
        const ageAdjustedMax = Math.round(objAdjustedMax * ageMultiplier);
        
        return {
          name: loc,
          min: ageAdjustedMin,
          max: ageAdjustedMax,
          factor: (ageAdjustedMin + ageAdjustedMax) / 2 / 10000,
          description: `₹${ageAdjustedMin.toLocaleString('en-IN')} - ₹${ageAdjustedMax.toLocaleString('en-IN')} per week` 
        };
      });
      
      // Calculate total min and max across all locations
      const totalMin = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
      const totalMax = locationDetails.reduce((sum, loc) => sum + loc.max, 0);
      
      // Calculate weekly rates (base rates are already per week)
      const weeklyMin = totalMin;
      const weeklyMax = totalMax;
      
      // Calculate total for the campaign duration
      const totalMinBudget = Math.round(weeklyMin * weeks);
      const totalMaxBudget = Math.round(weeklyMax * weeks);

      const rateDescription = `₹${totalMinBudget.toLocaleString('en-IN')} - ₹${totalMaxBudget.toLocaleString('en-IN')} for ${weeks} week${weeks > 1 ? 's' : ''}`;
        
      return {
        weeklyMin,
        weeklyMax,
        totalMin: totalMinBudget,
        totalMax: totalMaxBudget,
        description: rateDescription,
        totalDescription: `₹${totalMinBudget.toLocaleString('en-IN')} - ₹${totalMaxBudget.toLocaleString('en-IN')} total`,
        locationDetails: locationDetails,
        appliedFactors: {
          ageGroup: ageGroup || 'all',
          ageMultiplier: ageMultiplier
        }
      };
    }
  },
  tv: {
    campaignFocus: 'Regional to National Coverage',
    weeklyBudget: { min: 28000, max: 140000 },
    coverage: '',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Base rates per location (in INR)
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 28000, max: 140000 },
        delhi: { min: 26000, max: 130000 },
        bangalore: { min: 25000, max: 120000 },
        hyderabad: { min: 23000, max: 110000 },
        chennai: { min: 23000, max: 110000 },
        kolkata: { min: 22000, max: 100000 },
        pune: { min: 20000, max: 90000 },
        ahmedabad: { min: 20000, max: 90000 },
        other: { min: 20000, max: 80000 }
      };

      // Brand stage factors
      const brandStageFactors: Record<BrandStage, number> = {
        'Startup': 1.0,
        'Growing': 1.0,
        'Established': 1.1,
        'Enterprise': 1.2
      };
      
      // Campaign objective factors
      const objectiveFactors: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.0,
        'Sales': 1.2,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;

      // Convert single location to array for consistent processing
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate rates for each location
      const locationDetails = locations.map(loc => {
        const locRates = baseRates[loc] || baseRates.other;
        const brandFactor = brandStageFactors[brandStage] || 1;
        const objectiveFactor = objectiveFactors[objective] || 1;
        
        const minRate = Math.round(locRates.min * brandFactor * objectiveFactor * ageMultiplier);
        const maxRate = Math.round(locRates.max * brandFactor * objectiveFactor * ageMultiplier);
        
        return {
          name: loc,
          min: minRate,
          max: maxRate,
          description: `₹${minRate.toLocaleString('en-IN')} - ₹${maxRate.toLocaleString('en-IN')} per week` 
        };
      });
      
      // Calculate total min and max across all locations
      const totalMin = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
      const totalMax = locationDetails.reduce((sum, loc) => sum + loc.max, 0);
      
      return {
        min: totalMin * weeks,
        max: totalMax * weeks,
        description: locations.length > 1 
          ? `Total for ${weeks} ${weeks === 1 ? 'week' : 'weeks'} (${locations.length} locations): ₹${(totalMin * weeks).toLocaleString('en-IN')} - ₹${(totalMax * weeks).toLocaleString('en-IN')}` 
          : `Total for ${weeks} ${weeks === 1 ? 'week' : 'weeks'}: ₹${(totalMin * weeks).toLocaleString('en-IN')} - ₹${(totalMax * weeks).toLocaleString('en-IN')}`,
        totalDescription: `₹${(totalMin * weeks).toLocaleString('en-IN')} - ₹${(totalMax * weeks).toLocaleString('en-IN')} total`,
        factors: {
          location: locationDetails[0]?.name || 'other',
          brandStage: brandStageFactors[brandStage] || 1,
          objective: objectiveFactors[objective] || 1
        },
        locationDetails
      };
    }
  },
  print: {
    campaignFocus: 'Single City / High Impact',
    weeklyBudget: { min: 14000, max: 21000 },
    coverage: 'A single, modest-sized advertisement (e.g., 1/4 page or 1/8 page) in a single edition of a major national or regional daily newspaper. Rates are provided as weekly rates.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Base daily rates per location (in INR) - converted to weekly rates
      const baseDailyRates: Record<Location, number> = {
        mumbai: 2000,
        delhi: 2000,
        bangalore: 2000,
        hyderabad: 2500,
        chennai: 2500,
        kolkata: 2500,
        pune: 3000,
        ahmedabad: 3000,
        other: 500
      };

      // Brand stage multipliers
      const brandStageMultipliers: Record<BrandStage, number> = {
        'Startup': 0.9,
        'Growing': 1.0,
        'Established': 1.1,
        'Enterprise': 1.2
      };

      // Campaign objective multipliers
      const objectiveMultipliers: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.0,
        'Sales': 1.1,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;

      // Convert single location to array for consistent processing
      const locations = Array.isArray(location) ? location : [location];

      // Calculate total rates across all selected locations
      let totalDailyRate = 0;

      locations.forEach(loc => {
        const dailyRate = baseDailyRates[loc] || baseDailyRates.other;
        totalDailyRate += dailyRate;
      });

      // If no locations selected, use 'other' as default
      const effectiveDailyRate = locations.length > 0 ? totalDailyRate : baseDailyRates.other;

      // Apply brand stage, objective, and age multipliers
      const brandStageMultiplier = brandStageMultipliers[brandStage] || 1.0;
      const objectiveMultiplier = objectiveMultipliers[objective] || 1.0;

      const adjustedDailyRate = Math.round(effectiveDailyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);

      // Calculate weekly rate (7 days)
      const weeklyRate = adjustedDailyRate * 7;

      // Calculate total for the campaign duration (weeks)
      const total = Math.round(weeklyRate * weeks);

      // Calculate location details
      const locationDetails = locations.map(loc => {
        const locDailyRate = baseDailyRates[loc] || baseDailyRates.other;
        const adjustedLocDailyRate = Math.round(locDailyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
        const adjustedLocWeeklyRate = adjustedLocDailyRate * 7;

        return {
          name: loc,
          min: adjustedLocWeeklyRate,
          max: adjustedLocWeeklyRate,
          description: `₹${adjustedLocWeeklyRate.toLocaleString('en-IN')} per week`
        };
      });

      // Calculate weekly budget range
      return {
        min: total,
        max: total,
        description: `₹${total.toLocaleString('en-IN')} for ${weeks} week${weeks > 1 ? 's' : ''}`,
        totalDescription: `₹${total.toLocaleString('en-IN')} total`,
        locationDetails
      };
    }
  },
  ooh: {
    campaignFocus: 'Fixed Location Dominance',
    weeklyBudget: { min: 40000, max: 120000 },
    coverage: 'Monthly rental cost for premium outdoor advertising locations including hoardings, billboards, and other OOH media. Rates vary by city, location prominence, and display size.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Base monthly rates per location (in INR)
      const baseRates: Record<Location, number> = {
        mumbai: 100000,
        delhi: 120000,
        bangalore: 100000,
        hyderabad: 80000,
        chennai: 72000,
        kolkata: 72000,
        pune: 60000,
        ahmedabad: 60000,
        other: 40000
      };
      
      // Monthly impressions per location
      const audienceRates: Record<Location, number> = {
        mumbai: 1000000,    // 1.0M
        delhi: 1200000,     // 1.2M
        bangalore: 1000000, // 1.0M
        hyderabad: 800000,  // 800K
        chennai: 720000,    // 720K
        kolkata: 720000,    // 720K
        pune: 600000,       // 600K
        ahmedabad: 600000,  // 600K
        other: 400000       // 400K
      };

      // Brand stage multipliers
      const brandStageMultipliers: Record<BrandStage, number> = {
        'Startup': 1.0,
        'Growing': 1.0,
        'Established': 1.1,
        'Enterprise': 1.2
      };

      // Campaign objective multipliers
      const objectiveMultipliers: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.0,
        'Sales': 1.2,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;

      // Handle single location or multiple locations
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate total rates across all selected locations
      let totalRate = 0;
      let totalAudience = 0;
      
      locations.forEach(loc => {
        const rate = baseRates[loc] || baseRates.other;
        const audience = audienceRates[loc] || audienceRates.other;
        totalRate += rate;
        totalAudience += audience;
      });
      
      // If no locations selected, use 'other' as default
      const effectiveRate = locations.length > 0 ? totalRate : baseRates.other;
      const effectiveAudience = locations.length > 0 ? totalAudience : audienceRates.other;

      // Apply brand stage, objective, and age multipliers
      const brandStageMultiplier = brandStageMultipliers[brandStage] || 1.0;
      const objectiveMultiplier = objectiveMultipliers[objective] || 1.0;
      
      const monthlyRate = Math.round(effectiveRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
      
      // Calculate total for the campaign duration (months)
      const total = Math.round(monthlyRate * weeks);

      // Calculate CPM dynamically based on adjusted rate and audience data
      // CPM = (Cost / Impressions) × 1,000
      const cpm = effectiveAudience > 0 ? Math.round((monthlyRate / effectiveAudience) * 1000) : 100;

      // Calculate impressions using the audience data
      const monthlyImpressions = effectiveAudience;
      const totalImpressions = monthlyImpressions * weeks;
      
      // Calculate location details
      const locationDetails = locations.map(loc => {
        const locRate = baseRates[loc] || baseRates.other;
        const locAudience = audienceRates[loc] || audienceRates.other;
        const adjustedRate = Math.round(locRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);
        
        // Calculate CPM for this specific location using adjusted rate
        const locCpm = locAudience > 0 ? Math.round((adjustedRate / locAudience) * 1000) : 100;
        const adjustedImpressions = locAudience;
        
        return {
          name: loc,
          min: adjustedRate,
          max: adjustedRate,
          description: `₹${adjustedRate.toLocaleString('en-IN')} per month`,
          impressions: adjustedImpressions,
          cpm: locCpm
        };
      });
      
      // Calculate monthly budget range
      return {
        min: total,
        max: total,
        audience: {
          min: totalImpressions,
          max: totalImpressions
        },
        cpm: cpm,
        description: `₹${total.toLocaleString('en-IN')} for ${weeks} month${weeks > 1 ? 's' : ''}`,
        totalDescription: `₹${total.toLocaleString('en-IN')} total`,
        locationDetails
      };
    }
  },
  cinema: {
    campaignFocus: 'Premium Audience Engagement',
    weeklyBudget: { min: 12000, max: 21000 }, // Display purposes only - actual rates are monthly
    coverage: 'Running ads in multiplexes across major cities, reaching a premium audience during movie screenings. Rates based on 72 plays per day per screen, provided as monthly rates.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Base monthly rates per screen (in INR) - 72 plays per day
      const baseMonthlyRates: Record<Location, number> = {
        mumbai: 21000,
        delhi: 19000,
        bangalore: 19500,
        hyderabad: 19500,
        chennai: 17000,
        kolkata: 15000,
        pune: 15500,
        ahmedabad: 15700,
        other: 12000
      };

      // Monthly impressions per location
      const monthlyImpressions: Record<Location, number> = {
        mumbai: 150000,
        delhi: 150000,
        bangalore: 130000,
        hyderabad: 120000,
        chennai: 110000,
        kolkata: 100000,
        pune: 90000,
        ahmedabad: 90000,
        other: 70000
      };

      // Brand stage multipliers
      const brandStageMultipliers: Record<BrandStage, number> = {
        'Startup': 0.9,
        'Growing': 1.0,
        'Established': 1.1,
        'Enterprise': 1.2
      };

      // Campaign objective multipliers
      const objectiveMultipliers: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.0,
        'Sales': 1.1,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;

      // Convert single location to array for consistent processing
      const locations = Array.isArray(location) ? location : [location];

      // Calculate total rates and impressions across all selected locations
      let totalMonthlyRate = 0;
      let totalMonthlyImpressions = 0;

      locations.forEach(loc => {
        const monthlyRate = baseMonthlyRates[loc] || baseMonthlyRates.other;
        const impressions = monthlyImpressions[loc] || monthlyImpressions.other;
        totalMonthlyRate += monthlyRate;
        totalMonthlyImpressions += impressions;
      });

      // If no locations selected, use 'other' as default
      const effectiveMonthlyRate = locations.length > 0 ? totalMonthlyRate : baseMonthlyRates.other;
      const effectiveImpressions = locations.length > 0 ? totalMonthlyImpressions : monthlyImpressions.other;

      // Apply brand stage, objective, and age multipliers
      const brandStageMultiplier = brandStageMultipliers[brandStage] || 1.0;
      const objectiveMultiplier = objectiveMultipliers[objective] || 1.0;

      const adjustedMonthlyRate = Math.round(effectiveMonthlyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);

      // Calculate total for the campaign duration (months)
      const total = Math.round(adjustedMonthlyRate * weeks);

      // Calculate CPM dynamically based on adjusted rate and impressions data
      // CPM = (Cost / Impressions) × 1,000
      const cpm = effectiveImpressions > 0 ? Math.round((adjustedMonthlyRate / effectiveImpressions) * 1000) : 100;

      // Calculate total impressions for the campaign duration
      const totalImpressions = effectiveImpressions * weeks;

      // Calculate location details
      const locationDetails = locations.map(loc => {
        const locMonthlyRate = baseMonthlyRates[loc] || baseMonthlyRates.other;
        const locImpressions = monthlyImpressions[loc] || monthlyImpressions.other;
        const adjustedLocMonthlyRate = Math.round(locMonthlyRate * brandStageMultiplier * objectiveMultiplier * ageMultiplier);

        // Calculate CPM for this specific location using adjusted monthly rate
        const locCpm = locImpressions > 0 ? Math.round((adjustedLocMonthlyRate / locImpressions) * 1000) : 100;

        return {
          name: loc,
          min: adjustedLocMonthlyRate,
          max: adjustedLocMonthlyRate,
          description: `₹${adjustedLocMonthlyRate.toLocaleString('en-IN')} per month`,
          impressions: locImpressions,
          cpm: locCpm
        };
      });

      // Calculate monthly budget range
      return {
        min: total,
        max: total,
        audience: {
          min: totalImpressions,
          max: totalImpressions
        },
        cpm: cpm,
        description: `₹${total.toLocaleString('en-IN')} for ${weeks} month${weeks > 1 ? 's' : ''}`,
        totalDescription: `₹${total.toLocaleString('en-IN')} total`,
        locationDetails
      };
    }
  },
  airport: {
    campaignFocus: 'Affluent Travelers',
    weeklyBudget: { min: 800000, max: 1000000 },
    coverage: 'Premium advertising space in airports targeting business and leisure travelers with high purchasing power.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective, ageGroup?: string) {
      // Airport uses single location - take the first one if array provided
      const primaryLocation = Array.isArray(location) ? location[0] : location;
      
      // Location-wise monthly rates (in INR) - 8-10 lakh per month range
      
      const locationRates: Record<Location, { min: number }> = {
        mumbai:    { min: 1000000 }, // 10 lakh per month
        delhi:     { min: 1000000 }, // 10 lakh per month
        bangalore: { min: 1000000 }, // 10 lakh per month
        hyderabad: { min: 900000 },  // 9 lakh per month
        chennai:   { min: 900000 },  // 9 lakh per month
        kolkata:   { min: 800000 },  // 8 lakh per month
        pune:      { min: 800000 },  // 8 lakh per month
        ahmedabad: { min: 800000 },  // 8 lakh per month
        other:     { min: 800000 }   // 8 lakh per month
      };

      // Estimated reach per location for 1 month (in number of people)
      const locationReach: Record<Location, { reach: number }> = {
        mumbai:    { reach: 3700000 },    // 3.7M
        delhi:     { reach: 5200000 },    // 5.2M
        bangalore: { reach: 3000000 },    // 3.0M
        hyderabad: { reach: 1900000 },    // 1.9M
        chennai:   { reach: 1400000 },    // 1.4M
        kolkata:   { reach: 1300000 },    // 1.3M
        pune:      { reach: 650000 },     // 0.65M
        ahmedabad: { reach: 850000 },     // 0.85M
        other:     { reach: 8900000 }     // 8.9M
      };

      const locRate = locationRates[primaryLocation] || locationRates.other;
      const locMin = locRate.min;
      const locReach = locationReach[primaryLocation] || locationReach.other;

      // Brand stage multipliers
      const brandStageMultipliers: Record<BrandStage, number> = {
        'Startup': 1.0,
        'Growing': 1.1,
        'Established': 1.2,
        'Enterprise': 1.3
      };

      // Campaign objective multipliers
      const objectiveMultipliers: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.2,
        'Sales': 1.3,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Age group multipliers
      const ageGroupMultipliers: Record<string, number> = {
        '18-24': 1.1,
        '25-34': 1.2,
        '35-44': 1.0,
        '45-54': 0.9,
        '55+': 0.8,
        'all': 1.0
      };

      const ageMultiplier = ageGroupMultipliers[ageGroup || 'all'] || 1.0;

      // Apply brand stage, objective, and age multipliers
      const brandStageMultiplier = brandStageMultipliers[brandStage] || 1.0;
      const objectiveMultiplier = objectiveMultipliers[objective] || 1.0;
      
      // Apply multipliers to get final rate
      let finalRate = locMin * brandStageMultiplier * objectiveMultiplier * ageMultiplier;
      
      // For airport, duration is in months, so calculate total for the campaign duration
      const total = Math.round(finalRate * weeks);

      return {
        min: total,
        max: total,
        description: `₹${formatNumber(total)} for ${weeks} month${weeks > 1 ? 's' : ''}`,
        locationRate: locRate,
        brandStageMultiplier,
        objectiveMultiplier
      };
    }
  }
};

const mediaTypes = [
  { id: 'digital' as MediaType, label: 'Digital', color: 'bg-blue-500', weight: 40 },
  { id: 'tv' as MediaType, label: 'Television', color: 'bg-purple-500', weight: 35 },
  { id: 'radio' as MediaType, label: 'Radio', color: 'bg-green-500', weight: 25 },
  { id: 'print' as MediaType, label: 'Print', color: 'bg-amber-500', weight: 30 },
  { id: 'ooh' as MediaType, label: 'Out of Home', color: 'bg-red-500', weight: 25 },
  { id: 'cinema' as MediaType, label: 'Cinema', color: 'bg-pink-500', weight: 30 },
  { id: 'airport' as MediaType, label: 'Airport', color: 'bg-indigo-500', weight: 10 }
];

const locations = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 
  'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Other'
];

const brandStages = ['Startup', 'Growing', 'Established', 'Enterprise'];
const objectives = [
  'Brand Awareness', 
  'Sales', 
  'Engagement',
  'Traffic'
];

const educationTips = [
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

// Platform-specific notices
const platformNotices: Record<MediaType, { title: string; content: string | string[] }> = {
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

const mediaCosts = [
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
    icon: BarChart3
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

const glossaryTerms = [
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

const faqItems = [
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

export function BudgetEstimator() {
  const [formData, setFormData] = useState({
    // Contact Information
    name: "",
    email: "",
    phone: "",
    company: "",
    
    // Campaign Details
    mediaTypes: [] as MediaType[],
    budget: 5000000,
    duration: 4,
    weeklyDuration: 4,      // For Digital, TV, Print
    monthlyDuration: 1,    // For Radio, OOH, Cinema, Airport
    locations: [] as string[],
    brandStage: "Established" as BrandStage,
    objective: "Brand Awareness" as CampaignObjective,
    targetReach: 5000000,

    // Demographics
    ageGroup: "all" as string
  });
  useShareablePlan(formData, setFormData);

  const [showResults, setShowResults] = useState(false);
  const [errors, setErrors] = useState({
    mediaTypes: "",
    contact: ""
  });
  const [isCalculating, setIsCalculating] = useState(false);

  // Calculate budget ranges for each media type
  const budgetRanges = useMemo(() => {
    const locationKeys = formData.locations.map(loc => cityToConfigKey[loc] || "other") as Location[];
    const primaryLocation = locationKeys[0] || "other";

    return formData.mediaTypes.map(mediaType => {
      const mediaData = MEDIA_BUDGET_DATA[mediaType as keyof typeof MEDIA_BUDGET_DATA];
      if (mediaData?.getBudgetRange) {
        // Use appropriate duration based on media type
        const duration = ['radio', 'ooh', 'cinema', 'airport'].includes(mediaType)
          ? formData.monthlyDuration
          : formData.weeklyDuration;

        // Pass ageGroup for all media types
        return mediaData.getBudgetRange(
          duration,
          locationKeys,
          formData.brandStage,
          formData.objective,
          formData.ageGroup
        );
      }
      return null;
    });
  }, [formData.mediaTypes, formData.locations, formData.weeklyDuration, formData.monthlyDuration, formData.brandStage, formData.objective, formData.ageGroup]);

  // Calculate budget allocation based on media weights
  const budgetAllocation = useMemo(() => {
    const defaultAllocations = {
      digital: 40,
      tv: 35,
      radio: 25,
      print: 30,
      ooh: 25,
      cinema: 30,
      airport: 10
    };

    // Calculate total allocation for selected media types
    const totalAllocation = formData.mediaTypes.reduce(
      (sum, media) => sum + (defaultAllocations[media as keyof typeof defaultAllocations] || 0), 0
    );

    // If no media types selected, return empty array
    if (totalAllocation === 0) return [];

    // Calculate allocations based on selected media types
    return formData.mediaTypes.map((mediaType, index) => {
      const allocation = (defaultAllocations[mediaType as keyof typeof defaultAllocations] || 0) / totalAllocation * 100;
      const suggestedSpend = formData.budget * (allocation / 100);
      const mediaData = MEDIA_BUDGET_DATA[mediaType as keyof typeof MEDIA_BUDGET_DATA];
      
      // Get the actual budget range for this media type (includes age multipliers)
      const budgetRangeData = budgetRanges[index];
      
      // Use the actual budget range total if available, otherwise use suggested spend
      const actualSpend = budgetRangeData && 'totalMin' in budgetRangeData 
        ? budgetRangeData.totalMin 
        : suggestedSpend;
      
      // Calculate estimated reach based on actual budget range or fallback to CPM calculation
      let estimatedReach: number;
      let cpm: number;

      if (mediaType === 'digital') {
        // Digital campaigns always estimate 100,000 weekly impressions per location
        const locationKeys = formData.locations.map(loc => cityToConfigKey[loc] || "other") as Location[];
        estimatedReach = 100000 * Math.max(1, locationKeys.length);

        // Calculate CPM based on the actual spend and reach
        cpm = Math.round(actualSpend / (estimatedReach / 1000));
      } else if (budgetRangeData && 'audience' in budgetRangeData && 'cpm' in budgetRangeData) {
        // Use pre-calculated CPM and audience data from budget range for OOH and Cinema
        estimatedReach = (budgetRangeData.audience as { min: number; max: number }).max;
        // Recalculate CPM based on actual spend for dynamic CPM
        cpm = Math.round(actualSpend / (estimatedReach / 1000));
      } else if (budgetRangeData && 'audience' in budgetRangeData) {
        // Use audience data from budget range for OOH and Cinema (fallback for older data structure)
        estimatedReach = (budgetRangeData.audience as { min: number; max: number }).max;
        // Recalculate CPM based on actual spend for OOH and Cinema
        cpm = Math.round(actualSpend / (estimatedReach / 1000));
      } else {
        // For other media types, use industry benchmarks but calculate reach dynamically
        const cpmMap: Record<Exclude<MediaType, 'digital' | 'ooh' | 'cinema'>, number> = {
          tv: 300,
          radio: 175,
          print: 150,
          airport: 500
        };

        const baseCpm = cpmMap[mediaType as Exclude<MediaType, 'digital' | 'ooh' | 'cinema'>] || 200;

        // Adjust CPM based on brand stage and objective for more dynamic calculation
        const brandStageMultiplier = formData.brandStage === 'Startup' ? 1.2 :
                                     formData.brandStage === 'Growing' ? 1.1 :
                                     formData.brandStage === 'Established' ? 1.0 : 0.9;

        const objectiveMultiplier = formData.objective === 'Sales' ? 1.2 :
                                    formData.objective === 'Brand Awareness' ? 1.0 : 1.1;

        cpm = Math.round(baseCpm * brandStageMultiplier * objectiveMultiplier);
        estimatedReach = Math.round((actualSpend / cpm) * 1000);
      }
      
      // Calculate ROI based on media type
      const roiMultipliers: Record<MediaType, number> = {
        digital: 2.5,
        tv: 2.0,
        radio: 1.8,
        print: 1.3,
        ooh: 1.7,
        cinema: 2.2,
        airport: 2.5
      };

      return {
        media: mediaType,
        allocation: parseFloat(allocation.toFixed(1)),
        estimatedReach,
        costPerThousand: cpm,
        roi: roiMultipliers[mediaType as keyof typeof roiMultipliers] || 1.5,
        suggestedSpend: actualSpend,
        weeklyBudget: mediaData?.weeklyBudget,
        campaignFocus: mediaData?.campaignFocus,
        coverage: mediaData?.coverage
      };
    });
  }, [formData.budget, formData.mediaTypes, formData.locations, formData.ageGroup, formData.brandStage, formData.objective, formData.weeklyDuration, formData.monthlyDuration, budgetRanges]);

  const handleMediaTypeChange = (media: MediaType, checked: boolean) => {
    setFormData(prev => {
      const newMediaTypes = checked
        ? [...prev.mediaTypes, media]
        : prev.mediaTypes.filter(type => type !== media);

      return {
        ...prev,
        mediaTypes: newMediaTypes
      };
    });
  };

  const handleLocationChange = (location: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      locations: checked 
        ? [...prev.locations, location]
        : prev.locations.filter(loc => loc !== location)
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {
      mediaTypes: "",
      contact: ""
    };
    
    if (formData.mediaTypes.length === 0) {
      newErrors.mediaTypes = "Please select at least one media type";
    }
    
    if (!formData.name || !formData.email || !formData.phone || formData.phone.length !== 10) {
      newErrors.contact = "Please fill in all required contact fields with valid 10-digit phone number";
    }
    
    setErrors(newErrors);
    
    if (newErrors.mediaTypes || newErrors.contact) {
      return;
    }
    
    setIsCalculating(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      setIsCalculating(false);
      setShowResults(true);
    }, 1500);
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Helper function to format numbers
  const formatNumberSimple = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    }).format(value);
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
                SmartAds Advertising Budget Estimator
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-8">
                Plan your campaign budget instantly across all media channels—get expert recommendations, cost breakdowns, and download-ready reports in seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="gap-2 bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => document.getElementById('campaign-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Start Your Estimate <ArrowRight className="h-4 w-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                >
                  View Sample Report
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolBudgetImage} 
                alt="Budget Estimator Tool" 
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Smart Allocation</h3>
                <p className="text-sm text-muted-foreground">AI-powered budget distribution across optimal media channels</p>
              </CardContent>
            </Card>
            
            <Card className="hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Instant Results</h3>
                <p className="text-sm text-muted-foreground">Get comprehensive estimates and recommendations in real-time</p>
              </CardContent>
            </Card>
            
            <Card className="hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Expert Insights</h3>
                <p className="text-sm text-muted-foreground">Professional recommendations based on industry benchmarks</p>
              </CardContent>
            </Card>
          </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="text-center mb-4">
            <h3 className="font-display text-3xl tracking-tight mb-4">How Budget Estimator Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Plan your advertising budget in 4 simple steps with AI-powered allocation and expert insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Fill Details", desc: "Enter your contact information to get started with the budget planning process.", icon: Users },
              { step: 2, title: "Media Type Location & Duration", desc: "Choose media types, campaign duration, and target locations for your budget.", icon: Calculator },
              { step: 3, title: "Goals", desc: "Define campaign objectives and budget range for optimal allocation.", icon: Target },
              { step: 4, title: "Submit & Get Rates", desc: "Receive instant budget breakdown and media allocation recommendations.", icon: BarChart3 }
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

      {/* Main Form Section */}
      <section id="campaign-form">
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <div className="max-w-6xl mx-auto">
          <div className="mb-4">
          <h3 className="font-display text-3xl tracking-tight mb-3">Budget Estimator</h3>
          <p className="text-muted-foreground max-w-2xl">
            Campaign Details
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Enter your details to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <div className="flex mt-2">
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
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="mt-2"
                    />
                  </div>
                </div>

                {errors.contact && (
                  <p className="text-sm text-red-500">{errors.contact}</p>
                )}

                <Separator />

                {/* Media Types */}
                <div>
                  <Label>Media Types *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                    {mediaTypes.map((media) => (
                      <div key={media.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`media-${media.id}`}
                          checked={formData.mediaTypes.includes(media.id)}
                          onCheckedChange={(checked) => handleMediaTypeChange(media.id, checked as boolean)}
                        />
                        <Label htmlFor={`media-${media.id}`} className="cursor-pointer">
                          {media.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {errors.mediaTypes && (
                    <p className="text-sm text-red-500 mt-2">{errors.mediaTypes}</p>
                  )}
                </div>

                {/* Budget Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Budget: {formatCurrency(formData.budget)}</Label>
                  </div>
                  <Slider
                    min={100000}
                    max={10000000}
                    step={100000}
                    value={[formData.budget]}
                    onValueChange={([value]) => setFormData({ ...formData, budget: value })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>₹1L</span>
                    <span>₹1Cr</span>
                  </div>
                </div>

                {/* Duration Sliders */}
                <div>
                  {/* Weekly Duration Slider for Digital, TV, Print */}
                  {formData.mediaTypes.some(m => ['digital', 'tv', 'print'].includes(m)) && (
                    <div className="mb-4">
                      <div className="flex justify-between mb-2">
                        <Label>
                          Weekly Duration: {formData.weeklyDuration} week{formData.weeklyDuration > 1 ? 's' : ''}
                          <span className="text-xs text-muted-foreground ml-2">(Digital, TV, Print)</span>
                        </Label>
                      </div>
                      <Slider
                        min={1}
                        max={12}
                        step={1}
                        value={[formData.weeklyDuration]}
                        onValueChange={([value]) => setFormData({ ...formData, weeklyDuration: value })}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>1 week</span>
                        <span>12 weeks</span>
                      </div>
                    </div>
                  )}

                  {/* Monthly Duration Slider for Radio, OOH, Cinema, Airport */}
                  {formData.mediaTypes.some(m => ['radio', 'ooh', 'cinema', 'airport'].includes(m)) && (
                    <div>
                      <div className="flex justify-between mb-2">
                        <Label>
                          Monthly Duration: {formData.monthlyDuration} month{formData.monthlyDuration > 1 ? 's' : ''}
                          <span className="text-xs text-muted-foreground ml-2">(Radio, OOH, Cinema, Airport)</span>
                        </Label>
                      </div>
                      <Slider
                        min={1}
                        max={36}
                        step={1}
                        value={[formData.monthlyDuration]}
                        onValueChange={([value]) => setFormData({ ...formData, monthlyDuration: value })}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>1 month</span>
                        <span>36 months</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Locations */}
                <div>
                  <Label>Select Locations</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                    {locations.map((location) => (
                      <div key={location} className="flex items-center space-x-2">
                        <Checkbox
                          id={`location-${location}`}
                          checked={formData.locations.includes(location)}
                          onCheckedChange={(checked) => handleLocationChange(location, checked as boolean)}
                        />
                        <Label htmlFor={`location-${location}`} className="cursor-pointer">
                          {location}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Brand Stage, Campaign Objective, Target Reach */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Brand Stage</Label>
                    <Select
                      value={formData.brandStage}
                      onValueChange={(value) => setFormData({ ...formData, brandStage: value as BrandStage })}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select brand stage" />
                      </SelectTrigger>
                      <SelectContent>
                        {brandStages.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Campaign Objective</Label>
                    <Select
                      value={formData.objective}
                      onValueChange={(value) => setFormData({ ...formData, objective: value as CampaignObjective })}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select objective" />
                      </SelectTrigger>
                      <SelectContent>
                        {objectives.map((obj) => (
                          <SelectItem key={obj} value={obj}>
                            {obj}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Target Reach</Label>
                    <Input
                      type="number"
                      value={formData.targetReach}
                      onChange={(e) => setFormData({ ...formData, targetReach: Number(e.target.value) })}
                      placeholder="Enter target reach"
                      className="mt-2"
                    />
                  </div>
                </div>

                {/* Demographics */}
                {formData.mediaTypes.length > 0 && (
                  <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold">Target Demographics</h4>
                    
                    <div>
                      <Label>Age Group</Label>
                      <Select
                        value={formData.ageGroup}
                        onValueChange={(value) => setFormData({ ...formData, ageGroup: value })}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select age group" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Ages</SelectItem>
                          <SelectItem value="18-24">18-24</SelectItem>
                          <SelectItem value="25-34">25-34</SelectItem>
                          <SelectItem value="35-44">35-44</SelectItem>
                          <SelectItem value="45-54">45-54</SelectItem>
                          <SelectItem value="55+">55+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  disabled={formData.mediaTypes.length === 0 || isCalculating}
                >
                  {isCalculating ? "Calculating..." : "Calculate Budget Allocation"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && (
        <section>
          <div className="px-6 md:px-12 lg:px-16 py-4">
            <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="font-display text-3xl tracking-tight mb-4">Budget Allocation Results</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Optimized media plan based on your requirements
              </p>
            </div>

            <div className="space-y-6">
              {budgetAllocation.map((item) => (
                <Card key={item.media} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                      {/* Media Type and Allocation */}
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.media === 'tv' ? 'bg-blue-500' :
                            item.media === 'digital' ? 'bg-green-500' :
                            item.media === 'radio' ? 'bg-purple-500' :
                            item.media === 'ooh' ? 'bg-red-500' :
                            item.media === 'print' ? 'bg-amber-500' :
                            item.media === 'cinema' ? 'bg-pink-500' :
                            item.media === 'airport' ? 'bg-indigo-500' : 'bg-gray-400'
                          }`}></div>
                          <h3 className="text-lg font-semibold text-foreground capitalize">{item.media}</h3>
                        </div>
                        
                        {/* Campaign Focus */}
                        <div className="mb-4">
                          <p className="text-sm font-medium text-foreground">Campaign Focus</p>
                          <p className="text-sm text-muted-foreground">{item.campaignFocus}</p>
                        </div>

                        {/* Duration */}
                        <div className="mb-4">
                          <p className="text-sm font-medium text-foreground">Duration</p>
                          <p className="text-sm text-muted-foreground">
                            {['radio', 'ooh', 'cinema', 'airport'].includes(item.media)
                              ? `${formData.monthlyDuration} month${formData.monthlyDuration > 1 ? 's' : ''}`
                              : `${formData.weeklyDuration} week${formData.weeklyDuration > 1 ? 's' : ''}`}
                          </p>
                        </div>
                      </div>
                      
                      {/* Budget and Metrics */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full md:w-3/4">
                        {/* Budget Range */}
                        <div className="bg-white border rounded-lg p-3 h-full">
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Estimated Cost Range
                          </p>
                          {(() => {
                            const mediaIndex = formData.mediaTypes.indexOf(item.media);
                            const rangeData = budgetRanges[mediaIndex];
                            if (rangeData && 'description' in rangeData) {
                              return (
                                <p className="text-lg font-semibold text-foreground">
                                  {rangeData.description}
                                </p>
                              );
                            } else if (rangeData && 'totalDescription' in rangeData) {
                              return (
                                <p className="text-lg font-semibold text-foreground">
                                  {String((rangeData as { totalDescription: string }).totalDescription)}
                                </p>
                              );
                            }
                            return <p className="text-gray-500">Select a location</p>;
                          })()}
                        </div>

                        {/* Suggested Spend */}
                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 h-full">
                          <p className="text-xs font-medium text-blue-700 uppercase tracking-wider mb-1">Suggested Spend</p>
                          <p className="text-xl font-bold text-blue-600">{formatCurrency(item.suggestedSpend)}</p>
                          <p className="text-xs text-blue-500 mt-1">{item.allocation}% of budget</p>
                        </div>

                        {/* CPM */}
                        <div className="bg-green-50 border border-green-100 rounded-lg p-3 h-full">
                          <p className="text-xs font-medium text-green-700 uppercase tracking-wider mb-2">CPM</p>
                          <p className="text-xl font-bold text-green-600">₹{formatNumberSimple(item.costPerThousand)}</p>
                          <p className="text-xs text-green-500 mt-1">Cost per 1,000</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="mt-4 pt-3 border-t">
                <div className="flex justify-between font-medium">
                  <span>Total Budget:</span>
                  <span>{formatCurrency(formData.budget)}</span>
                </div>
              </div>

              {/* Platform Notices */}
              {formData.mediaTypes.length > 0 && (
                <div className="mt-6 space-y-4">
                  <h4 className="font-semibold text-foreground">Platform-Specific Notes</h4>
                  {formData.mediaTypes.map((mediaType) => {
                    const notice = platformNotices[mediaType];
                    if (!notice) return null;
                    
                    return (
                      <Card key={mediaType} className="bg-yellow-50 border-yellow-200">
                        <CardContent className="pt-4">
                          <h5 className="font-semibold text-yellow-800 mb-2">{notice.title}</h5>
                          {Array.isArray(notice.content) ? (
                            <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                              {notice.content.map((line, idx) => (
                                <li key={idx}>{line}</li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-yellow-700">{notice.content}</p>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}

              {/* Download PDF Button */}
              <div className="mt-6">
                <DownloadEstimatePdfButton
                  toolType="budget"
                  formData={{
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
                  }}
                  estimates={{
                    budgetAllocation,
                    budgetRanges: budgetRanges.filter(r => r !== null).map(r => ({ description: r.description })),
                    budget: formData.budget
                  }}
                  buttonText="Download Budget Estimate PDF"
                  size="lg"
                  className="w-full"
                />
                <SharePlanButton formData={formData} />
              </div>
            </div>
          </div>
          </div>
        </section>
      )}

      {/* Education Center */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">Budget Planning Education Center</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Master the art of advertising budget allocation with expert insights and industry best practices
            </p>
          </div>

          <Tabs defaultValue="tips" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 max-w-4xl mx-auto">
              <TabsTrigger value="tips">Tips</TabsTrigger>
              <TabsTrigger value="media-costs">Media Costs</TabsTrigger>
              <TabsTrigger value="glossary">Glossary</TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>

            {/* Tips Tab */}
            <TabsContent value="tips" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {educationTips.map((tip, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <tip.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">{tip.title}</h3>
                      <p className="text-sm text-muted-foreground">{tip.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Media Costs Tab */}
            <TabsContent value="media-costs" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediaCosts.map((media, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <media.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">{media.name}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Cost Range:</span>
                          <span className="font-medium">{media.costRange}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Best Use:</span>
                          <span className="font-medium text-right text-xs">{media.bestUse}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Min Budget:</span>
                          <span className="font-medium">{media.minBudget}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Glossary Tab */}
            <TabsContent value="glossary" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {glossaryTerms.map((term, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">{term.term}</h3>
                          <p className="text-sm text-muted-foreground">{term.definition}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* FAQ Tab */}
            <TabsContent value="faq" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {faqItems.map((faq, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <HelpCircle className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">{faq.question}</h3>
                          <p className="text-sm text-muted-foreground">{faq.answer}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
          </div>
          </div>
      </section>

      {/* Expert Help Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">Want Expert Help?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get personalized guidance from our advertising specialists to maximize your campaign effectiveness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <Award className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">10+ Years Experience</h4>
                <p className="text-sm text-muted-foreground">Our team has managed advertising campaigns across India, understanding every nuance of the media landscape.</p>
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
                <p className="text-sm text-muted-foreground">Leverage our direct relationships with media partners for better rates and placements.</p>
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
                    Get personalized consultation from our advertising specialists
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