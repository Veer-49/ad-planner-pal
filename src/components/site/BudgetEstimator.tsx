import { useState, useMemo } from "react";
import { Calculator, Sparkles, Zap, BookOpen, HelpCircle, ArrowRight, Check, TrendingUp, Target, BarChart3, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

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
    weeklyBudget: { min: 2500, max: 12500 },
    coverage: 'The actual ad spend (money paid directly to Facebook/Google/etc.) for impressions/clicks. Excludes agency fee/management charges.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
      // Base weekly rates per location (in INR)
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 3750, max: 12500 },
        delhi: { min: 3750, max: 12500 },
        bangalore: { min: 3750, max: 12500 },
        hyderabad: { min: 3000, max: 10000 },
        chennai: { min: 3000, max: 10000 },
        kolkata: { min: 2500, max: 8750 },
        pune: { min: 2500, max: 8750 },
        ahmedabad: { min: 2500, max: 8750 },
        other: { min: 2500, max: 7500 }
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

      // Apply multipliers to a value based on brand stage and objective
      const applyMultipliers = (value: number): number => {
        const brandMultiplier = brandStageMultipliers[brandStage] || 1;
        const objectiveMultiplier = objectiveMultipliers[objective] || 1;
        return Math.round(value * brandMultiplier * objectiveMultiplier);
      };

      // Handle single location or multiple locations
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate base min and max for all selected locations
      let baseMin = 0;
      let baseMax = 0;
      
      locations.forEach(loc => {
        const rate = baseRates[loc] || baseRates.other;
        baseMin += rate.min;
        baseMax += rate.max;
      });
      
      // If no locations selected, use 'other' as default
      const effectiveBaseMin = locations.length > 0 ? baseMin : baseRates.other.min;
      const effectiveBaseMax = locations.length > 0 ? baseMax : baseRates.other.max;
      
      // Apply multipliers to get final weekly rates
      const weeklyMin = Math.round(applyMultipliers(effectiveBaseMin));
      const weeklyMax = Math.round(applyMultipliers(effectiveBaseMax));
      
      // Calculate total for the campaign duration
      const totalMinBudget = Math.round(weeklyMin * weeks);
      const totalMaxBudget = Math.round(weeklyMax * weeks);

      // Show total budget range for the selected duration
      const rateDescription = `₹${totalMinBudget.toLocaleString('en-IN')} - ₹${totalMaxBudget.toLocaleString('en-IN')} for ${weeks} week${weeks > 1 ? 's' : ''}`;
        
      return {
        weeklyMin,
        weeklyMax,
        totalMin: totalMinBudget,
        totalMax: totalMaxBudget,
        description: rateDescription,
        totalDescription: `₹${totalMinBudget.toLocaleString('en-IN')} - ₹${totalMaxBudget.toLocaleString('en-IN')} total`,
        locationDetails: locations.map(loc => ({
          name: loc,
          min: applyMultipliers(baseRates[loc]?.min || baseRates.other.min),
          max: applyMultipliers(baseRates[loc]?.max || baseRates.other.max),
          description: `₹${applyMultipliers(baseRates[loc]?.min || baseRates.other.min).toLocaleString('en-IN')} - ₹${applyMultipliers(baseRates[loc]?.max || baseRates.other.max).toLocaleString('en-IN')} per week` 
        }))
      };
    }
  },
  radio: {
    campaignFocus: 'Regional/Local Market Reach',
    weeklyBudget: { min: 8000, max: 40000 },
    coverage: 'Playing a 10-20 second jingle 2-4 times a day on a popular station in one major city for 7 days.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
      // Base rates per location (in INR)
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 15000, max: 40000 },
        delhi: { min: 15000, max: 40000 },
        bangalore: { min: 12000, max: 35000 },
        hyderabad: { min: 10000, max: 30000 },
        chennai: { min: 10000, max: 30000 },
        kolkata: { min: 8000, max: 25000 },
        pune: { min: 8000, max: 25000 },
        ahmedabad: { min: 8000, max: 25000 },
        other: { min: 8000, max: 20000 }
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
        
        return {
          name: loc,
          min: objAdjustedMin,
          max: objAdjustedMax,
          factor: (objAdjustedMin + objAdjustedMax) / 2 / 10000,
          description: `₹${objAdjustedMin.toLocaleString('en-IN')} - ₹${objAdjustedMax.toLocaleString('en-IN')} per week` 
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
        locationDetails: locationDetails
      };
    }
  },
  tv: {
    campaignFocus: 'Regional to National Coverage',
    weeklyBudget: { min: 28000, max: 140000 },
    coverage: '',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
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

      // Convert single location to array for consistent processing
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate rates for each location
      const locationDetails = locations.map(loc => {
        const locRates = baseRates[loc] || baseRates.other;
        const brandFactor = brandStageFactors[brandStage] || 1;
        const objectiveFactor = objectiveFactors[objective] || 1;
        
        const minRate = Math.round(locRates.min * brandFactor * objectiveFactor);
        const maxRate = Math.round(locRates.max * brandFactor * objectiveFactor);
        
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
    weeklyBudget: { min: 80000, max: 300000 },
    coverage: 'A single, modest-sized advertisement (e.g., 1/4 page or 1/8 page) in a single edition of a major national or regional daily newspaper.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
      // Base per-cm² rates by location (in INR)
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 5, max: 12 },
        delhi: { min: 2, max: 5 },
        bangalore: { min: 6, max: 14 },
        hyderabad: { min: 3, max: 10 },
        chennai: { min: 7, max: 12 },
        kolkata: { min: 2, max: 5 },
        pune: { min: 4, max: 10 },
        ahmedabad: { min: 3, max: 8 },
        other: { min: 2, max: 6 }
      };

      // Brand stage factors
      const brandStageFactors: Record<BrandStage, { minFactor: number; maxFactor: number }> = {
        'Startup': { minFactor: 0.9, maxFactor: 1.0 },
        'Growing': { minFactor: 1.0, maxFactor: 1.1 },
        'Established': { minFactor: 1.1, maxFactor: 1.2 },
        'Enterprise': { minFactor: 1.2, maxFactor: 1.3 }
      };

      // Campaign objective factors
      const objectiveFactors: Record<CampaignObjective, { minFactor: number; maxFactor: number }> = {
        'Brand Awareness': { minFactor: 1.0, maxFactor: 1.1 },
        'Sales': { minFactor: 1.1, maxFactor: 1.2 },
        'Engagement': { minFactor: 0.95, maxFactor: 1.05 },
        'Traffic': { minFactor: 1.0, maxFactor: 1.0 }
      };

      // Standard ad size in cm²
      const standardAdSize = 50;
      
      // Get the base rate for the first location
      const primaryLocation = Array.isArray(location) ? location[0] : location;
      let baseRate = baseRates[primaryLocation] || { min: 5, max: 10 };
      
      // Apply brand stage and objective factors
      const brandFactor = brandStageFactors[brandStage] || { minFactor: 1, maxFactor: 1 };
      const objectiveFactor = objectiveFactors[objective] || { minFactor: 1, maxFactor: 1 };
      
      // Calculate daily rates after applying factors and convert to actual value (INR per cm²)
      const dailyMin = baseRate.min * brandFactor.minFactor * objectiveFactor.minFactor;
      const dailyMax = baseRate.max * brandFactor.maxFactor * objectiveFactor.maxFactor;
      
      // Calculate daily rates for standard ad size
      const dailyRateMin = dailyMin * standardAdSize;
      const dailyRateMax = dailyMax * standardAdSize;
      
      // Calculate rates based on duration (assuming 7 days per week)
      const daysInCampaign = weeks * 7;
      const totalMin = Math.round(dailyRateMin * daysInCampaign);
      const totalMax = Math.round(dailyRateMax * daysInCampaign);

      // Generate location details
      const locationDetails = Object.entries(baseRates).map(([loc, rates]) => {
        const locMin = rates.min * brandFactor.minFactor * objectiveFactor.minFactor * standardAdSize;
        const locMax = rates.max * brandFactor.maxFactor * objectiveFactor.maxFactor * standardAdSize;
        return {
          location: loc,
          min: Math.round(locMin),
          max: Math.round(locMax),
          ratePerCm: {
            min: rates.min * brandFactor.minFactor * objectiveFactor.minFactor,
            max: rates.max * brandFactor.maxFactor * objectiveFactor.maxFactor
          }
        };
      });

      return {
        dailyMin: Math.round(dailyRateMin),
        dailyMax: Math.round(dailyRateMax),
        weeklyMin: Math.round(dailyRateMin * 7),
        weeklyMax: Math.round(dailyRateMax * 7),
        totalMin,
        totalMax,
        description: `₹${totalMin.toLocaleString('en-IN')} - ₹${totalMax.toLocaleString('en-IN')} for ${weeks} week${weeks > 1 ? 's' : ''} (${standardAdSize}cm² ad)`,
        locationDetails
      };
    }
  },
  ooh: {
    campaignFocus: 'Fixed Location Dominance',
    weeklyBudget: { min: 10000, max: 125000 },
    coverage: 'Weekly rental cost for premium outdoor advertising locations including hoardings, billboards, and other OOH media. Rates vary by city, location prominence, and display size.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
      // Base weekly rates per location (in INR)
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 25000, max: 125000 },
        delhi: { min: 20000, max: 87500 },
        bangalore: { min: 17500, max: 62500 },
        hyderabad: { min: 15000, max: 50000 },
        chennai: { min: 15000, max: 55000 },
        kolkata: { min: 14000, max: 45000 },
        pune: { min: 14000, max: 45000 },
        ahmedabad: { min: 10000, max: 25000 },
        other: { min: 8000, max: 20000 }
      };
      
      // Weekly audience estimates per location (in millions)
      const audienceRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 15000000, max: 18000000 },
        delhi: { min: 18000000, max: 22000000 },
        bangalore: { min: 12000000, max: 15000000 },
        hyderabad: { min: 8000000, max: 10000000 },
        chennai: { min: 7000000, max: 9000000 },
        kolkata: { min: 7000000, max: 9000000 },
        pune: { min: 6000000, max: 8000000 },
        ahmedabad: { min: 5000000, max: 7000000 },
        other: { min: 1000000, max: 5000000 }
      };

      // Brand stage factors
      const brandStageFactors: Record<BrandStage, { minFactor: number; maxFactor: number }> = {
        'Startup': { minFactor: 0.95, maxFactor: 1.0 },
        'Growing': { minFactor: 1.0, maxFactor: 1.05 },
        'Established': { minFactor: 1.05, maxFactor: 1.1 },
        'Enterprise': { minFactor: 1.1, maxFactor: 1.15 }
      };

      // Campaign objective factors
      const objectiveFactors: Record<CampaignObjective, { minFactor: number; maxFactor: number }> = {
        'Brand Awareness': { minFactor: 1.0, maxFactor: 1.05 },
        'Sales': { minFactor: 1.05, maxFactor: 1.1 },
        'Engagement': { minFactor: 0.98, maxFactor: 1.03 },
        'Traffic': { minFactor: 0.95, maxFactor: 1.0 }
      };

      // Calculate base rate adjustments
      const stageFactors = brandStageFactors[brandStage] || { minFactor: 1.0, maxFactor: 1.0 };
      const objFactors = objectiveFactors[objective] || { minFactor: 1.0, maxFactor: 1.0 };

      // Handle single location or multiple locations
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate total min/max rates across all selected locations
      let totalMin = 0;
      let totalMax = 0;
      
      locations.forEach(loc => {
        const rates = baseRates[loc] || baseRates.other;
        totalMin += rates.min;
        totalMax += rates.max;
      });
      
      // If no locations selected, use 'other' as default
      const effectiveMin = locations.length > 0 ? totalMin : baseRates.other.min;
      const effectiveMax = locations.length > 0 ? totalMax : baseRates.other.max;

      // Apply brand stage and objective factors
      const minRate = Math.round((effectiveMin * stageFactors.minFactor * objFactors.minFactor));
      const maxRate = Math.round((effectiveMax * stageFactors.maxFactor * objFactors.maxFactor));

      // Calculate total audience across all selected locations
      let totalAudienceMin = 0;
      let totalAudienceMax = 0;
      
      locations.forEach(loc => {
        const audience = audienceRates[loc] || audienceRates.other;
        totalAudienceMin += audience.min;
        totalAudienceMax += audience.max;
      });
      
      // If no locations selected, use 'other' as default
      const effectiveAudienceMin = locations.length > 0 ? totalAudienceMin : audienceRates.other.min;
      const effectiveAudienceMax = locations.length > 0 ? totalAudienceMax : audienceRates.other.max;
      
      // Calculate weekly budget range
      return {
        min: minRate,
        max: maxRate,
        audience: {
          min: effectiveAudienceMin,
          max: effectiveAudienceMax
        }
      };
    }
  },
  cinema: {
    campaignFocus: 'Premium Audience Engagement',
    weeklyBudget: { min: 1000, max: 10000 },
    coverage: 'Running ads in multiplexes across major cities, reaching a premium audience during movie screenings.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
      // Base rates per screen per week (in INR)
      const baseRates: Record<Location, { min: number; max: number }> = {
        mumbai: { min: 1500, max: 12000 },
        delhi: { min: 1400, max: 11000 },
        bangalore: { min: 1300, max: 10500 },
        hyderabad: { min: 1200, max: 9500 },
        chennai: { min: 1200, max: 9500 },
        kolkata: { min: 1100, max: 9000 },
        pune: { min: 1000, max: 8500 },
        ahmedabad: { min: 1000, max: 8500 },
        other: { min: 1000, max: 8000 }
      };

      // Brand stage factors
      const brandStageFactors: Record<BrandStage, number> = {
        'Startup': 0.9,
        'Growing': 1.0,
        'Established': 1.1,
        'Enterprise': 1.2
      };
      
      // Campaign objective factors
      const objectiveFactors: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.0,
        'Sales': 1.1,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Convert single location to array for consistent processing
      const locations = Array.isArray(location) ? location : [location];
      
      // Calculate rates for each location
      const locationDetails = locations.map(loc => {
        const locRates = baseRates[loc] || baseRates.other;
        const minRate = Math.round(locRates.min * brandStageFactors[brandStage] * objectiveFactors[objective]);
        const maxRate = Math.round(locRates.max * brandStageFactors[brandStage] * objectiveFactors[objective]);
        
        return {
          name: loc,
          min: minRate,
          max: maxRate,
          description: `₹${minRate.toLocaleString('en-IN')} - ₹${maxRate.toLocaleString('en-IN')} per screen per week` 
        };
      });
      
      // Calculate total min and max across all locations
      const totalMin = locationDetails.reduce((sum, loc) => sum + loc.min, 0);
      const totalMax = locationDetails.reduce((sum, loc) => sum + loc.max, 0);
      
      return {
        min: totalMin,
        max: totalMax,
        locationDetails,
        description: `₹${totalMin.toLocaleString('en-IN')} - ₹${totalMax.toLocaleString('en-IN')} per screen per week`,
        factors: {
          brandStage: brandStageFactors[brandStage],
          objective: objectiveFactors[objective]
        }
      };
    }
  },
  airport: {
    campaignFocus: 'Affluent Travelers',
    weeklyBudget: { min: 500000, max: 1500000 },
    coverage: 'Premium advertising space in airports targeting business and leisure travelers with high purchasing power.',
    getBudgetRange: function(weeks: number, location: Location | Location[], brandStage: BrandStage, objective: CampaignObjective) {
      // Airport uses single location - take the first one if array provided
      const primaryLocation = Array.isArray(location) ? location[0] : location;
      // Base weekly min and max (in INR) for a single location
      const baseMin = 500000;
      const baseMax = 800000;

      // Location factors
      const locationFactors: Record<Location, { factor: number; min: number; max: number }> = {
        mumbai:    { factor: 1.4, min: 1.4, max: 1.4 },
        delhi:     { factor: 1.4, min: 1.4, max: 1.4 },
        bangalore: { factor: 1.3, min: 1.3, max: 1.3 },
        hyderabad: { factor: 1.2, min: 1.2, max: 1.2 },
        chennai:   { factor: 1.2, min: 1.2, max: 1.2 },
        kolkata:   { factor: 1.2, min: 1.2, max: 1.2 },
        pune:      { factor: 1.1, min: 1.1, max: 1.1 },
        ahmedabad: { factor: 1.1, min: 1.1, max: 1.1 },
        other:     { factor: 1.0, min: 1.0, max: 1.0 }
      };

      const locData = locationFactors[primaryLocation] || locationFactors.other;
      const locMin = baseMin * locData.min;
      const locMax = baseMax * locData.max;

      // Brand stage factors
      const brandStageFactors: Record<BrandStage, number> = {
        'Startup': 1.0,
        'Growing': 1.1,
        'Established': 1.2,
        'Enterprise': 1.3
      };

      // Campaign objective factors
      const objectiveFactors: Record<CampaignObjective, number> = {
        'Brand Awareness': 1.2,
        'Sales': 1.3,
        'Engagement': 1.0,
        'Traffic': 1.0
      };

      // Apply brand stage and objective factors
      const brandStageFactor = brandStageFactors[brandStage] || 1.0;
      const objectiveFactor = objectiveFactors[objective] || 1.0;
      
      // Apply factors to get final min/max
      let finalMin = locMin * brandStageFactor * objectiveFactor;
      let finalMax = locMax * brandStageFactor * objectiveFactor;
      
      // For airport, duration is in months, so convert to weeks for calculation
      const weeksForCalculation = weeks * 4.33;
      
      // Calculate total for the campaign duration
      const totalMin = Math.round(finalMin * weeksForCalculation);
      const totalMax = Math.round(finalMax * weeksForCalculation);

      return {
        min: totalMin,
        max: totalMax,
        description: `₹${formatNumber(totalMin)} - ₹${formatNumber(totalMax)} for ${weeks} month${weeks > 1 ? 's' : ''}`,
        locationFactor: locData.factor,
        brandStageFactor,
        objectiveFactor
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
  { id: 'cinema' as MediaType, label: 'Cinema', color: 'bg-pink-500', weight: 20 },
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
  cinema: {
    title: "Cinema Advertising Notice",
    content: [
      "The rates shown are indicative and may vary based on several cinema-specific factors:",
      "Screen Time: Prime time shows (evenings, weekends) may cost more than matinee shows",
      "Theater Category: Premium theaters (IMAX, PVR Director's Cut, INOX Insignia) command higher rates than standard theaters",
      "Theater Capacity: Rates vary based on the number of seats in the theater",
      "Ad Duration: 15s, 30s, or 60s spots have different pricing",
      "Ad Type: 2D, 3D, or premium formats (IMAX, 4DX) have varying rates",
      "Campaign Duration: Longer campaigns may qualify for volume discounts",
      "Location: Premium locations and multiplexes may charge higher rates",
      "For a customized cinema advertising quote, please contact our media planning team."
    ]
  },
  print: {
    title: "Important Note",
    content: [
      "The rates shown are indicative and may vary based on:",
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
  }
};

const mediaCosts = [
  {
    name: "Digital",
    costRange: "₹2,500 - ₹12,500/week",
    bestUse: "Precise targeting, measurable results, lead generation",
    minBudget: "₹10,000",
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
    costRange: "₹8,000 - ₹40,000/week",
    bestUse: "Local markets, cost-effective frequency, jingle campaigns",
    minBudget: "₹25,000",
    icon: DollarSign
  },
  {
    name: "Print",
    costRange: "₹80,000 - ₹3,00,000/week",
    bestUse: "Specific demographics, credibility, local markets",
    minBudget: "₹50,000",
    icon: BookOpen
  },
  {
    name: "Out of Home",
    costRange: "₹10,000 - ₹1,25,000/week",
    bestUse: "High-traffic locations, 24/7 visibility, geographic targeting",
    minBudget: "₹40,000",
    icon: BarChart3
  },
  {
    name: "Cinema",
    costRange: "₹1,000 - ₹10,000/screen/week",
    bestUse: "Premium audience, immersive experience, youth targeting",
    minBudget: "₹15,000",
    icon: Sparkles
  },
  {
    name: "Airport",
    costRange: "₹5,00,000 - ₹15,00,000/month",
    bestUse: "Affluent travelers, business professionals, long dwell time",
    minBudget: "₹5,00,000",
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
    locations: [] as string[],
    brandStage: "Established" as BrandStage,
    objective: "Brand Awareness" as CampaignObjective,
    targetReach: 5000000,
    
    // Print-specific duration
    printDurationType: "Single Day" as "Single Day" | "Weekly" | "Monthly",
    printDays: 1,
    printFrequency: 1,
    printDayOfMonth: 1
  });

  const [showResults, setShowResults] = useState(false);
  const [errors, setErrors] = useState({
    mediaTypes: "",
    contact: "",
    phone: ""
  });
  const [isCalculating, setIsCalculating] = useState(false);

  // Calculate budget allocation based on media weights
  const budgetAllocation = useMemo(() => {
    const defaultAllocations = {
      digital: 40,
      tv: 35,
      radio: 25,
      print: 30,
      ooh: 25,
      cinema: 20,
      airport: 10
    };

    // Calculate total allocation for selected media types
    const totalAllocation = formData.mediaTypes.reduce(
      (sum, media) => sum + (defaultAllocations[media as keyof typeof defaultAllocations] || 0), 0
    );

    // If no media types selected, return empty array
    if (totalAllocation === 0) return [];

    // Calculate allocations based on selected media types
    return formData.mediaTypes.map(mediaType => {
      const allocation = (defaultAllocations[mediaType as keyof typeof defaultAllocations] || 0) / totalAllocation * 100;
      const suggestedSpend = formData.budget * (allocation / 100);
      const mediaData = MEDIA_BUDGET_DATA[mediaType as keyof typeof MEDIA_BUDGET_DATA];

      // Calculate estimated reach based on budget and CPM
      const cpm = {
        digital: 200,
        tv: 300,
        radio: 175,
        print: 250,
        ooh: 300,
        cinema: 400,
        airport: 500
      }[mediaType] || 200;

      const estimatedReach = Math.round((suggestedSpend / cpm) * 1000);
      
      // Calculate ROI based on media type
      const roiMultipliers: Record<MediaType, number> = {
        digital: 2.5,
        tv: 2.0,
        radio: 1.8,
        print: 1.5,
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
        suggestedSpend,
        weeklyBudget: mediaData?.weeklyBudget,
        campaignFocus: mediaData?.campaignFocus,
        coverage: mediaData?.coverage
      };
    });
  }, [formData.budget, formData.mediaTypes]);

  // Calculate budget ranges for each media type
  const budgetRanges = useMemo(() => {
    const locationKeys = formData.locations.map(loc => cityToConfigKey[loc] || "other") as Location[];
    const primaryLocation = locationKeys[0] || "other";

    return formData.mediaTypes.map(mediaType => {
      const mediaData = MEDIA_BUDGET_DATA[mediaType as keyof typeof MEDIA_BUDGET_DATA];
      if (mediaData?.getBudgetRange) {
        // All media types now accept Location | Location[]
        return mediaData.getBudgetRange(
          formData.duration,
          locationKeys,
          formData.brandStage,
          formData.objective
        );
      }
      return null;
    });
  }, [formData.mediaTypes, formData.locations, formData.duration, formData.brandStage, formData.objective]);

  const handleMediaTypeChange = (media: MediaType, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      mediaTypes: checked 
        ? [...prev.mediaTypes, media]
        : prev.mediaTypes.filter(type => type !== media)
    }));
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
      contact: "",
      phone: ""
    };
    
    if (formData.mediaTypes.length === 0) {
      newErrors.mediaTypes = "Please select at least one media type";
    }
    
    if (!formData.name || !formData.email || !formData.phone) {
      newErrors.contact = "Please fill in all required contact fields";
    }
    
    if (formData.phone && formData.phone.length !== 10) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }
    
    setErrors(newErrors);
    
    if (newErrors.mediaTypes || newErrors.contact || newErrors.phone) {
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
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="space-y-16">
          {/* Hero Section */}
      <section className="relative overflow-hidden rounded-sm border border-border bg-card/40">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="relative px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
              SmartAds Advertising Budget Estimator
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Plan your campaign budget instantly across all media channels—get expert recommendations, cost breakdowns, and download-ready reports in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="gap-2"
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
        </div>
      </section>

      {/* Features Section */}
      <section className="rounded-sm border border-border bg-card/40">
        <div className="px-4 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Smart Allocation</h3>
                <p className="text-sm text-muted-foreground">AI-powered budget distribution across optimal media channels</p>
              </CardContent>
            </Card>
            
            <Card className="hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Instant Results</h3>
                <p className="text-sm text-muted-foreground">Get comprehensive estimates and recommendations in real-time</p>
              </CardContent>
            </Card>
            
            <Card className="hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Expert Insights</h3>
                <p className="text-sm text-muted-foreground">Professional recommendations based on industry benchmarks</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Form Section */}
      <section id="campaign-form">
        <div className="mb-8">
          <h3 className="font-display text-3xl tracking-tight mb-3">Budget Estimator</h3>
          <p className="text-muted-foreground max-w-2xl">
            Campaign Details
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8">
          <Card>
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
                    <Input
                      id="phone"
                      placeholder="+91 90040 01000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="mt-2"
                    />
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
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone}</p>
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

                {/* Duration Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>
                      Duration: {formData.duration} {formData.mediaTypes.includes('airport') ? 'month' + (formData.duration > 1 ? 's' : '') : 'week' + (formData.duration > 1 ? 's' : '')}
                    </Label>
                  </div>
                  <Slider
                    min={1}
                    max={formData.mediaTypes.includes('airport') ? 36 : 12}
                    step={1}
                    value={[formData.duration]}
                    onValueChange={([value]) => setFormData({ ...formData, duration: value })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>{formData.mediaTypes.includes('airport') ? '1 month' : '1 week'}</span>
                    <span>{formData.mediaTypes.includes('airport') ? '36 months' : '12 weeks'}</span>
                  </div>
                </div>

                {/* Print-specific Duration Controls */}
                {formData.mediaTypes.includes('print') && (
                  <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold">Print Campaign Duration</h4>
                    
                    <div>
                      <Label>Duration Type</Label>
                      <Select
                        value={formData.printDurationType}
                        onValueChange={(value) => setFormData({ ...formData, printDurationType: value as "Single Day" | "Weekly" | "Monthly" })}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select duration type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Single Day">Single Day</SelectItem>
                          <SelectItem value="Weekly">Weekly</SelectItem>
                          <SelectItem value="Monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.printDurationType === "Single Day" && (
                      <div>
                        <Label>Number of Days (1-6)</Label>
                        <Input
                          type="number"
                          min={1}
                          max={6}
                          value={formData.printDays}
                          onChange={(e) => setFormData({ ...formData, printDays: Math.min(6, Math.max(1, Number(e.target.value))) })}
                          className="mt-2"
                        />
                      </div>
                    )}

                    {formData.printDurationType === "Weekly" && (
                      <div>
                        <Label>Frequency (in weeks)</Label>
                        <Input
                          type="number"
                          min={1}
                          value={formData.printFrequency}
                          onChange={(e) => setFormData({ ...formData, printFrequency: Math.max(1, Number(e.target.value)) })}
                          className="mt-2"
                        />
                      </div>
                    )}

                    {formData.printDurationType === "Monthly" && (
                      <div className="space-y-4">
                        <div>
                          <Label>Frequency (in months)</Label>
                          <Input
                            type="number"
                            min={1}
                            value={formData.printFrequency}
                            onChange={(e) => setFormData({ ...formData, printFrequency: Math.max(1, Number(e.target.value)) })}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label>Select Days (1-30)</Label>
                          <Input
                            type="number"
                            min={1}
                            max={30}
                            value={formData.printDayOfMonth}
                            onChange={(e) => setFormData({ ...formData, printDayOfMonth: Math.min(30, Math.max(1, Number(e.target.value))) })}
                            className="mt-2"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Locations */}
                <div>
                  <Label>Select Locations</Label>
                  <div className="grid grid-cols-3 gap-4 mt-2">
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

                {/* Brand Stage */}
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

                {/* Campaign Objective */}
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

                {/* Target Reach */}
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

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  disabled={formData.mediaTypes.length === 0 || isCalculating}
                >
                  {isCalculating ? "Calculating..." : "Calculate Budget Allocation"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Results Section */}
      {showResults && (
        <section className="rounded-sm border border-border bg-card/40">
          <div className="px-4 py-12">
            <div className="text-center mb-12">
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
                            item.media === 'radio' ? 'bg-purple-500' : 'bg-gray-400'
                          }`}></div>
                          <h3 className="text-lg font-semibold text-foreground capitalize">{item.media}</h3>
                        </div>
                        
                        {/* Campaign Focus */}
                        <div className="mb-4">
                          <p className="text-sm font-medium text-foreground">Campaign Focus</p>
                          <p className="text-sm text-muted-foreground">{item.campaignFocus}</p>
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
                                  {String(rangeData.totalDescription)}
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

                        {/* Estimated Reach */}
                        <div className="bg-white border rounded-lg p-3 h-full">
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Estimated Reach</p>
                          <p className="text-xl font-semibold text-foreground">{formatNumberSimple(item.estimatedReach)}</p>
                          <p className="text-xs text-muted-foreground mt-1">Reach</p>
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
            </div>
          </div>
        </section>
      )}

      {/* Education Center */}
      <section className="rounded-sm border border-border bg-card/40">
        <div className="px-4 py-12">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl tracking-tight mb-4">Budget Planning Education Center</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Master the art of advertising budget allocation with expert insights and industry best practices
            </p>
          </div>

          <Tabs defaultValue="tips" className="w-full">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="tips">Tips</TabsTrigger>
              <TabsTrigger value="media-costs">Media Costs</TabsTrigger>
              <TabsTrigger value="glossary">Glossary</TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>

            {/* Tips Tab */}
            <TabsContent value="tips" className="mt-8">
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
      </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}