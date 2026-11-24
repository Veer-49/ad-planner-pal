import { SharePlanButton } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useEffect } from "react";
import { Newspaper, ArrowRight, ArrowLeft, Check, Zap, Calendar, TrendingUp, Shield, Target, DollarSign, Phone, Users, Calculator, BarChart3, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NEWSPAPER_RATE_DATA, SUPPORTED_CITIES, SUPPORTED_AD_TYPES, SUPPORTED_AD_FORMATS, SUPPORTED_PLACEMENTS, SUPPORTED_CATEGORIES, SUPPORTED_ADDONS } from "@/data/newspaperRates";
import { DownloadEstimatePdfButton } from "@/components/DownloadEstimatePdfButton";
import toolNewspaperImage from "@/assets/tool-newspaper.jpg";

const NEWSPAPER_TYPES = ["National Daily", "Regional Daily", "Business Daily", "Local Daily", "Sunday Supplement", "Magazine Supplement"];
const LANGUAGES = ["English", "Hindi", "Marathi", "Gujarati", "Bengali", "Telugu", "Tamil", "Kannada", "Malayalam", "Punjabi", "Urdu"];
const COLOR_PREFERENCES = [
  { value: "color", label: "Full Color" },
  { value: "bw", label: "Black & White" },
  { value: "spot", label: "Spot Color" }
];
const FREQUENCY_OPTIONS = [
  { value: "single", label: "Single Day" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" }
];
const OBJECTIVES = [
  { display: "Brand Visibility", description: "Increase brand awareness and recognition" },
  { display: "Product Promotion", description: "Promote specific products or services" },
  { display: "Lead Generation", description: "Generate leads and inquiries" }
];

const LANGUAGE_PUBLISHERS: Record<string, string[]> = {
  "English": ["Times of India", "Hindustan Times", "The Hindu", "Indian Express", "The New Indian Express", "Deccan Herald", "Deccan Chronicle", "The Telegraph", "The Statesman", "The Pioneer", "The Tribune", "Business Standard", "Economic Times", "Business Line", "Mid Day", "Mumbai Mirror", "Bangalore Mirror", "Pune Mirror", "Ahmedabad Mirror", "The Free Press Journal", "Hans India"],
  "Hindi": ["Dainik Jagran", "Dainik Bhaskar", "Amar Ujala", "Hindustan", "Navbharat Times", "Jansatta", "Punjab Kesari", "Rashtriya Sahara", "Dainik Navajyoti", "Nav Bharat", "Nai Dunia", "Rajasthan Patrika", "Patrika"],
  "Marathi": ["Maharashtra Times", "Loksatta", "Lokmat", "Sakal", "Pudhari"],
  "Gujarati": ["Gujarat Samachar", "Sandesh", "Divya Bhaskar", "Gujarat Mitra", "Phulchhab", "Jai Hind"],
  "Bengali": ["Anandabazar Patrika", "Bartaman", "Sangbad Pratidin", "Ei Samay", "Aajkaal", "Ganashakti"],
  "Telugu": ["Eenadu", "Sakshi", "Andhra Jyothy", "Namaste Telangana", "Vaarttha"],
  "Tamil": ["Dina Thanthi", "Dinamalar", "Dinakaran", "Dina Mani", "Tamil Murasu", "Malai Malar"],
  "Kannada": ["Prajavani", "Vijaya Karnataka", "Kannada Prabha", "Udayavani"],
  "Malayalam": ["Malayala Manorama"],
  "Punjabi": ["Ajit", "Jag Bani", "Punjabi Tribune"],
  "Urdu": ["Siasat Daily", "Munsif Daily", "Aabshar", "Azad Hind"]
};

const CITY_PUBLISHERS: Record<string, string[]> = {
  "Mumbai": ["Times of India", "Hindustan Times", "Indian Express", "Mid Day", "Mumbai Mirror", "Economic Times", "Business Standard", "Maharashtra Times", "Loksatta", "Lokmat", "Sakal", "Navbharat Times", "Gujarat Samachar", "Sandesh", "Divya Bhaskar", "Dina Thanthi", "Malayala Manorama"],
  "Delhi": ["Hindustan Times", "Times of India", "Indian Express", "The Hindu", "The Pioneer", "Business Standard", "Dainik Jagran", "Hindustan", "Dainik Bhaskar", "Amar Ujala", "Navbharat Times", "Jansatta", "Punjab Kesari", "The Tribune", "Rashtriya Sahara"],
  "Bangalore": ["Deccan Herald", "Times of India", "The Hindu", "Indian Express", "Bangalore Mirror", "Economic Times", "Prajavani", "Vijaya Karnataka", "Kannada Prabha", "Udayavani", "Eenadu", "Sakshi", "Dina Thanthi", "Malayala Manorama", "Dainik Jagran"],
  "Chennai": ["The Hindu", "The New Indian Express", "Times of India", "Deccan Chronicle", "Business Line", "Dina Thanthi", "Dinamalar", "Dinakaran", "Dina Mani", "Tamil Murasu", "Malai Malar", "Eenadu", "Malayala Manorama", "Udayavani"],
  "Kolkata": ["The Telegraph", "The Statesman", "Times of India", "Hindustan Times", "Economic Times", "Anandabazar Patrika", "Bartaman", "Sangbad Pratidin", "Ei Samay", "Aajkaal", "Ganashakti", "Dainik Jagran", "Prabhat Khabar", "Aabshar", "Azad Hind"],
  "Hyderabad": ["Eenadu", "Sakshi", "Andhra Jyothy", "Namaste Telangana", "Vaarttha", "Deccan Chronicle", "The Hindu", "Times of India", "Indian Express", "Hans India", "Siasat Daily", "Munsif Daily", "Dainik Bhaskar"],
  "Pune": ["Sakal", "Lokmat", "Pudhari", "Maharashtra Times", "Loksatta", "Times of India", "Indian Express", "Hindustan Times", "Pune Mirror", "Dainik Bhaskar", "Gujarat Samachar"],
  "Ahmedabad": ["Gujarat Samachar", "Sandesh", "Divya Bhaskar", "Phulchhab", "Jai Hind", "Times of India", "Indian Express", "Ahmedabad Mirror", "Dainik Bhaskar", "Gujarat Mitra"],
  "Jaipur": ["Rajasthan Patrika", "Dainik Bhaskar", "Patrika", "Amar Ujala", "Dainik Navajyoti", "Times of India", "Hindustan Times", "Indian Express"],
  "Lucknow": ["Dainik Jagran", "Amar Ujala", "Hindustan", "Dainik Bhaskar", "Rashtriya Sahara", "Navbharat Times", "Jansatta", "Times of India", "Hindustan Times", "The Pioneer", "Sahafat"],
  "Chandigarh": ["The Tribune", "Hindustan Times", "Times of India", "Indian Express", "Dainik Bhaskar", "Punjab Kesari", "Dainik Tribune", "Punjabi Tribune", "Ajit", "Jag Bani"],
  "Bhopal": ["Dainik Bhaskar", "Nai Dunia", "Nav Bharat", "Patrika", "Dainik Jagran", "Times of India", "Hindustan Times", "The Hitavada", "The Free Press Journal"]
};

const PUBLISHER_KEY_MAP: Record<string, string> = {
  "Times of India": "TOI",
  "Hindustan Times": "HT",
  "Dainik Jagran": "DainikJagran",
  "Indian Express": "IndianExpress",
  "The Hindu": "TheHindu",
  "Economic Times": "EconomicTimes",
  "Business Standard": "BusinessStandard",
  "Deccan Chronicle": "DeccanChronicle",
  "Anandabazar Patrika": "AnandabazarPatrika",
  "Dainik Bhaskar": "DainikBhaskar",
  "Malayala Manorama": "MalayalaManorama",
  "Dina Thanthi": "DinaThanthi",
  "The Telegraph": "TheTelegraph",
  "The Tribune": "TheTribune",
  "Gujarat Samachar": "GujaratSamachar",
  "Rajasthan Patrika": "RajasthanPatrika",
  "Eenadu": "Eenadu",
  "Divya Bhaskar": "DivyaBhaskar",
  "Loksatta": "Loksatta",
  "Sakal": "Sakal",
  "Prajavani": "Prajavani",
  "Deccan Herald": "DeccanHerald"
};

export function NewspaperPlanner() {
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

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    language: "",
    publisher: "",
    city: "",
    newspaperType: "",
    adType: "",
    adFormat: "",
    placement: "",
    colorPreference: "",
    startDate: "",
    endDate: "",
    frequency: "",
    category: "",
    objective: "",
    addons: [] as string[],
    customSize: { width: "", height: "" },
    companyName: "",
    contactName: "",
    contactEmail: "",
    contactPhone: ""
  });
  useShareablePlan(formData, setFormData, () => {
    setCurrentStep(3);
    calculateAdCost();
    setTimeout(() => {
      document.getElementById("newspaper-estimate")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [
    {
      key: "currentStep",
      value: currentStep > 1 ? currentStep : undefined,
      apply: (v) => { if (typeof v === "number" && v >= 1 && v <= 3) setCurrentStep(v); },
    },
  ]);

  // Handle ad type changes with special logic
  const handleAdTypeChange = (value: string) => {
    let updatedFormData = { ...formData, adType: value };
    
    // Special handling for Lineage, Classified Display, and Jacket Ad
    if (value === "Lineage" || value === "Classified Display" || value === "Jacket Ad") {
      updatedFormData.adFormat = ""; // Clear ad format as it's not applicable
    }
    
    setFormData(updatedFormData);
  };

  // Check if ad format should be disabled
  const isAdFormatDisabled = () => {
    return formData.adType === "Lineage" || formData.adType === "Classified Display" || formData.adType === "Jacket Ad";
  };

  // Get disabled message for ad format
  const getAdFormatDisabledMessage = () => {
    if (formData.adType === "Lineage" || formData.adType === "Classified Display") {
      return "Ad format is not applicable for Lineage and Classified Display ads";
    }
    if (formData.adType === "Jacket Ad") {
      return "Jacket Ad uses special pricing based on city, publisher, and multipliers";
    }
    return "";
  };

  // Check if placement should be disabled
  const isPlacementDisabled = () => {
    return formData.adType === "Jacket Ad";
  };

  // Get disabled message for placement
  const getPlacementDisabledMessage = () => {
    if (formData.adType === "Jacket Ad") {
      return "Placement is not applicable for Jacket Ad";
    }
    return "";
  };

  const [calculationResult, setCalculationResult] = useState<{
    finalCost: number;
    estimatedReach: number;
    costPerThousand: number;
  } | null>(null);

  // Get available publishers for selected language
  const getPublishersForLanguage = (language: string) => {
    return LANGUAGE_PUBLISHERS[language] || [];
  };

  // Reset publisher when language changes
  useEffect(() => {
    if (formData.language && formData.publisher) {
      const languagePublishers = LANGUAGE_PUBLISHERS[formData.language] || [];
      if (!languagePublishers.includes(formData.publisher)) {
        setFormData({ ...formData, publisher: "" });
      }
    }
  }, [formData.language]);

  const calculateAdCost = () => {
    const { city, publisher, adType, adFormat, placement, category, addons, frequency, customSize, newspaperType, colorPreference, language } = formData;
    
    // Validation: adFormat is optional for Lineage, Classified Display, and Jacket Ad
    // Color preference and newspaper type are required for Jacket Ad
    const requiresAdFormat = adType !== "Lineage" && adType !== "Classified Display" && adType !== "Jacket Ad";
    const requiresColorPreference = adType === "Jacket Ad";
    const requiresNewspaperType = adType === "Jacket Ad";
    if (!city || !publisher || !language || !adType || (requiresAdFormat && !adFormat) || (requiresColorPreference && !colorPreference) || (requiresNewspaperType && !newspaperType)) {
      return;
    }

    // Special handling for Jacket Ad using new jacket advertising logic
    if (adType === "Jacket Ad") {
      const jacketData = NEWSPAPER_RATE_DATA?.newspaper_rate_data?.rate_multipliers?.jacket_advertising;
      if (!jacketData) {
        console.error("Jacket advertising data not found");
        return;
      }

      // Get city base rate
      const cityBaseRate = jacketData.city_base_rates?.[city as keyof typeof jacketData.city_base_rates] || 0;
      if (cityBaseRate === 0) {
        console.error(`City base rate not found for ${city}`);
        return;
      }

      // Get publisher multiplier
      const publisherMultiplier = jacketData.publisher_multipliers?.[publisher as keyof typeof jacketData.publisher_multipliers] || 1.0;

      // Get newspaper type multiplier
      const typeMultiplier = jacketData.newspaper_type_multipliers?.[newspaperType as keyof typeof jacketData.newspaper_type_multipliers] || 1.0;

      // Get color preference multiplier
      const colorPrefMultiplier = jacketData.color_preference_multipliers?.[colorPreference === "color" ? "Full Color" : colorPreference === "bw" ? "Black & White" : "Spot Color"] || 1.0;

      // Get add-on multipliers
      let addOnMultiplier = 1.0;
      if (Array.isArray(addons) && addons.length > 0) {
        // If "None" is selected, use 1.0 multiplier
        if (addons.includes("None")) {
          addOnMultiplier = 1.0;
        } else {
          // Multiply by all selected add-ons
          addons.forEach(addon => {
            addOnMultiplier *= (jacketData.addon_multipliers?.[addon as keyof typeof jacketData.addon_multipliers] || 1.0);
          });
        }
      }

      // Calculate final cost for jacket ad
      const finalCost = Math.round(cityBaseRate * publisherMultiplier * typeMultiplier * colorPrefMultiplier * addOnMultiplier);

      // Calculate reach (use estimated circulation for jacket ads)
      const estimatedCirculation = 500000; // Default estimated circulation for jacket ads
      const passAlongRate = 2.8;
      const estimatedReach = Math.round(estimatedCirculation * passAlongRate);

      const costPerThousand = Math.round((finalCost / estimatedReach) * 1000);

      setCalculationResult({
        finalCost,
        estimatedReach,
        costPerThousand
      });
      return;
    }

    // Regular ad calculation logic (existing)
    const baseRates = NEWSPAPER_RATE_DATA?.newspaper_rate_data?.base_rates || {};
    const rateMultipliers = NEWSPAPER_RATE_DATA?.newspaper_rate_data?.rate_multipliers || {
      ad_types: {},
      placements: {},
      ad_categories: {},
      add_ons: {}
    };
    
    // Map publisher name to key code
    const publisherCode = PUBLISHER_KEY_MAP[publisher] || publisher.replace(/\s+/g, '');
    const publisherKey = `${publisherCode}_${city}` as keyof typeof baseRates;
    
    let publisherData = baseRates[publisherKey];
    
    let cityData: any;
    
    // Fallback: if exact publisher not found, use estimated rates based on city tier
    if (!publisherData) {
      const fallbackLogic = NEWSPAPER_RATE_DATA?.calculation_logic?.fallback_logic;
      if (!fallbackLogic) {
        console.error("Fallback logic not found in NEWSPAPER_RATE_DATA");
        return;
      }
      const cityTierMultiplier = fallbackLogic.city_tier_multipliers?.[city as keyof typeof fallbackLogic.city_tier_multipliers] || 1.0;
      
      // Get base multiplier from newspaper type
      let baseMultiplier = 0.8;
      if (newspaperType === "National Daily") {
        baseMultiplier = 1.2;
      } else if (newspaperType === "Business Daily") {
        baseMultiplier = 1.1;
      }
      
      // Use TOI_Mumbai as reference
      const referencePublisher = baseRates.TOI_Mumbai;
      if (!referencePublisher || !referencePublisher.Mumbai) {
        return;
      }
      
      const referenceRates = referencePublisher.Mumbai.base_rates;
      const referenceCirculation = referencePublisher.Mumbai.circulation_approx;
      
      // Scale by cityMultiplier * baseMultiplier
      const cityMultiplier = cityTierMultiplier * baseMultiplier;
      
      cityData = {
        base_rates: {
          full_page_color_inr: Math.round(referenceRates.full_page_color_inr * cityMultiplier),
          half_page_color_inr: Math.round(referenceRates.half_page_color_inr * cityMultiplier),
          quarter_page_color_inr: Math.round(referenceRates.quarter_page_color_inr * cityMultiplier),
          column_cm_rate_display_inr: Math.round(referenceRates.column_cm_rate_display_inr * cityMultiplier)
        },
        circulation_approx: Math.round(referenceCirculation * cityMultiplier)
      };
    } else {
      // Extract city data from publisher object
      cityData = Object.entries(publisherData).find(([key]) => key === city)?.[1];
      if (!cityData || typeof cityData !== 'object') return;
      
      // Type guard to ensure cityData has the expected structure
      if (!('base_rates' in cityData) || !('circulation_approx' in cityData)) return;
    }

    const typedCityData = cityData as {
      base_rates: {
        full_page_color_inr: number;
        half_page_color_inr: number;
        quarter_page_color_inr: number;
        column_cm_rate_display_inr: number;
      };
      circulation_approx: number;
    };

    const baseRatesData = typedCityData.base_rates;
    
    // Step 1: Get base rate based on ad format (exact logic)
    let baseRate = 0;
    
    // Special handling for Lineage and Classified Display
    if (adType === "Lineage") {
      baseRate = baseRatesData.column_cm_rate_display_inr * 5; // Lineage ads charged per line
    } else if (adType === "Classified Display") {
      baseRate = baseRatesData.quarter_page_color_inr * 0.5; // Classified display at lower rate
    } else if (adFormat === "Full Page") {
      baseRate = baseRatesData.full_page_color_inr;
    } else if (adFormat === "Half Page") {
      baseRate = baseRatesData.half_page_color_inr;
    } else if (adFormat === "Quarter Page") {
      baseRate = baseRatesData.quarter_page_color_inr;
    } else if (adFormat === "1/8 Page") {
      baseRate = baseRatesData.quarter_page_color_inr * (rateMultipliers.ad_formats?.["1/8 Page"] || 0.11);
    } else if (adFormat === "Column cm (specify)" || adFormat?.includes("Column")) {
      baseRate = baseRatesData.column_cm_rate_display_inr * 100; // assumes default 100 sq cm
    } else {
      baseRate = baseRatesData.full_page_color_inr; // default to full page
    }
    
    // Step 2: Apply multipliers (exact logic)
    const adTypeMultiplier = rateMultipliers.ad_types?.[adType as keyof typeof rateMultipliers.ad_types] || 1.0;
    
    const placementMultiplier = placement ? (rateMultipliers.placements?.[placement as keyof typeof rateMultipliers.placements] || 1.0) : 1.0;
    
    const categoryMultiplier = category ? (rateMultipliers.ad_categories?.[category as keyof typeof rateMultipliers.ad_categories] || 1.0) : 1.0;
    
    let addOnMultiplier = 1.0;
    if (Array.isArray(addons)) {
      addons.forEach(addon => {
        addOnMultiplier *= (rateMultipliers.add_ons?.[addon as keyof typeof rateMultipliers.add_ons] || 1.0);
      });
    }
    
    // Step 3: Calculate final cost (exact logic)
    const finalCost = Math.round(baseRate * adTypeMultiplier * placementMultiplier * categoryMultiplier * addOnMultiplier);
    
    // Step 4: Calculate reach & CPT (exact logic)
    const passAlongRate = 2.8; // constant
    const estimatedReach = Math.round(typedCityData.circulation_approx * passAlongRate);
    
    const costPerThousand = Math.round((finalCost / estimatedReach) * 1000);

    setCalculationResult({
      finalCost,
      estimatedReach,
      costPerThousand
    });
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      // Scroll to form start
      setTimeout(() => {
        const formElement = document.getElementById('planner-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      // Scroll to form start
      setTimeout(() => {
        const formElement = document.getElementById('planner-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const handleCalculate = () => {
    calculateAdCost();
    setCurrentStep(3); // Show results in same step
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="w-full py-8 md:py-12 bg-smartads-blue">
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
                Plan & Estimate Your Newspaper Ad Campaign Instantly
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-8">
                SmartAds Newspaper Advertising Planner lets you compare options, understand formats, and get rate estimates—no guesswork.
              </p>
              <Button size="lg" className="gap-2" onClick={() => document.getElementById('planner-form')?.scrollIntoView({ behavior: 'smooth' })}>
                Start Planning My Newspaper Ad <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolNewspaperImage} 
                alt="Newspaper Planning Tool" 
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center">
                    <Newspaper className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">500+</div>
                    <div className="text-sm text-muted-foreground">Newspapers</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">100+</div>
                    <div className="text-sm text-muted-foreground">Cities Covered</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-sm text-muted-foreground">Expert Support</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="text-center mb-4">
            <h3 className="font-display text-3xl tracking-tight mb-4">How Newspaper Planner Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Plan your newspaper campaign in 4 simple steps with AI-powered recommendations and expert validation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Fill Details", desc: "Enter your contact information to get started with the newspaper planning process.", icon: Users },
              { step: 2, title: "Select Publication & Configure", desc: "Choose your target city, newspaper, and configure ad format and placement.", icon: Newspaper },
              { step: 3, title: "Set Ad Preferences", desc: "Define ad size, color preference, frequency, and campaign duration.", icon: Calculator },
              { step: 4, title: "Get Estimates", desc: "Receive instant rate estimates, reach projections, and cost analysis.", icon: BarChart3 }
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

      {/* Main Planner Section */}
      <section id="planner-form" className="bg-white rounded-sm p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <h3 className="text-2xl font-bold mb-2">Newspaper Ad Planner & Rate Calculator</h3>
            <p className="text-muted-foreground">Configure your newspaper advertisement and get instant rate estimates</p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Step {currentStep} of 3</span>
            </div>
            <div className="flex gap-2">
              <div className={`h-2 w-8 rounded-sm ${currentStep >= 1 ? 'bg-primary' : 'bg-muted'}`} />
              <div className={`h-2 w-8 rounded-sm ${currentStep >= 2 ? 'bg-primary' : 'bg-muted'}`} />
              <div className={`h-2 w-8 rounded-sm ${currentStep >= 3 ? 'bg-primary' : 'bg-muted'}`} />
            </div>
          </div>

          {/* Step 1: Location & Publication */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-4">Step 1: Language & Publication Details</h4>
                <p className="text-muted-foreground mb-6">Select your preferred language, newspaper publisher, and target location</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Language of Publication</Label>
                  <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value, publisher: "" })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map(lang => (
                        <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Newspaper Publisher</Label>
                  <Select 
                    value={formData.publisher} 
                    onValueChange={(value) => setFormData({ ...formData, publisher: value })}
                    disabled={!formData.language}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select publisher" />
                    </SelectTrigger>
                    <SelectContent>
                      {getPublishersForLanguage(formData.language).map(publisher => (
                        <SelectItem key={publisher} value={publisher}>
                          {publisher}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Target City/Location</Label>
                  <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUPPORTED_CITIES.map(city => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{formData.adType === "Jacket Ad" ? "Newspaper Type *" : "Newspaper Type"}</Label>
                  <Select value={formData.newspaperType} onValueChange={(value) => setFormData({ ...formData, newspaperType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select newspaper type" />
                    </SelectTrigger>
                    <SelectContent>
                      {NEWSPAPER_TYPES.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.adType === "Jacket Ad" && !formData.newspaperType && (
                    <p className="text-sm text-red-500 mt-1">Newspaper type is required for Jacket Ad pricing</p>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={handleNext} disabled={!formData.language || !formData.publisher || !formData.city || !formData.newspaperType}>
                  Next <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Advertisement Configuration */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-4">Step 2: Advertisement Configuration</h4>
                <p className="text-muted-foreground mb-6">Configure your advertisement details</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Ad Type</Label>
                  <Select value={formData.adType} onValueChange={handleAdTypeChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select ad type" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUPPORTED_AD_TYPES.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Ad Format</Label>
                  <Select 
                    value={formData.adFormat} 
                    onValueChange={(value) => setFormData({ ...formData, adFormat: value })}
                    disabled={isAdFormatDisabled()}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select ad format" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUPPORTED_AD_FORMATS.map(format => (
                        <SelectItem key={format} value={format}>{format}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {getAdFormatDisabledMessage() && (
                    <p className="text-sm text-muted-foreground mt-1">{getAdFormatDisabledMessage()}</p>
                  )}
                </div>

                {formData.adFormat === "Column cm (specify)" && (
                  <>
                    <div className="space-y-2">
                      <Label>Width (cm)</Label>
                      <Input 
                        type="number" 
                        value={formData.customSize.width}
                        onChange={(e) => setFormData({ ...formData, customSize: { ...formData.customSize, width: e.target.value } })}
                        placeholder="Enter width"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Height (cm)</Label>
                      <Input 
                        type="number" 
                        value={formData.customSize.height}
                        onChange={(e) => setFormData({ ...formData, customSize: { ...formData.customSize, height: e.target.value } })}
                        placeholder="Enter height"
                      />
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <Label>Placement</Label>
                  <Select 
                    value={formData.placement} 
                    onValueChange={(value) => setFormData({ ...formData, placement: value })}
                    disabled={isPlacementDisabled()}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select placement" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUPPORTED_PLACEMENTS.map(placement => (
                        <SelectItem key={placement} value={placement}>{placement}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {getPlacementDisabledMessage() && (
                    <p className="text-sm text-muted-foreground mt-1">{getPlacementDisabledMessage()}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>{formData.adType === "Jacket Ad" ? "Color Preference *" : "Color Preference"}</Label>
                  <Select value={formData.colorPreference} onValueChange={(value) => setFormData({ ...formData, colorPreference: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color preference" />
                    </SelectTrigger>
                    <SelectContent>
                      {COLOR_PREFERENCES.map(pref => (
                        <SelectItem key={pref.value} value={pref.value}>{pref.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.adType === "Jacket Ad" && !formData.colorPreference && (
                    <p className="text-sm text-red-500 mt-1">Color preference is required for Jacket Ad pricing</p>
                  )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Add-ons</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {SUPPORTED_ADDONS.map(addon => (
                      <div key={addon} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={addon}
                          checked={formData.addons.includes(addon)}
                          onChange={(e) => {
                            if (addon === "None") {
                              // If "None" is selected, clear all other addons
                              if (e.target.checked) {
                                setFormData({ ...formData, addons: ["None"] });
                              } else {
                                setFormData({ ...formData, addons: formData.addons.filter(a => a !== "None") });
                              }
                            } else {
                              // If other addon is selected, remove "None" if present
                              if (e.target.checked) {
                                setFormData({ 
                                  ...formData, 
                                  addons: [...formData.addons.filter(a => a !== "None"), addon] 
                                });
                              } else {
                                setFormData({ ...formData, addons: formData.addons.filter(a => a !== addon) });
                              }
                            }
                          }}
                          className="rounded border-border"
                        />
                        <label htmlFor={addon} className="text-sm">{addon}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={handlePrevious}>Previous</Button>
                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={handleNext} disabled={
                  !formData.adType || 
                  (!formData.adFormat && formData.adType !== "Lineage" && formData.adType !== "Classified Display" && formData.adType !== "Jacket Ad") ||
                  (formData.adType === "Jacket Ad" && !formData.colorPreference) ||
                  (formData.adType === "Jacket Ad" && !formData.newspaperType)
                }>
                  Next <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Campaign & Contact Details */}
          {currentStep === 3 && !calculationResult && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-4">Step 3: Campaign & Contact Details</h4>
                <p className="text-muted-foreground mb-6">Configure your campaign schedule and provide contact details</p>
              </div>

              <div className="space-y-8">
                {/* Campaign Details */}
                <div>
                  <h5 className="font-semibold mb-4">Campaign Details</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input 
                        type="date" 
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input 
                        type="date" 
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Frequency</Label>
                      <Select value={formData.frequency} onValueChange={(value) => setFormData({ ...formData, frequency: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          {FREQUENCY_OPTIONS.map(freq => (
                            <SelectItem key={freq.value} value={freq.value}>{freq.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {SUPPORTED_CATEGORIES.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label>Objective</Label>
                      <Select value={formData.objective} onValueChange={(value) => setFormData({ ...formData, objective: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select objective" />
                        </SelectTrigger>
                        <SelectContent>
                          {OBJECTIVES.map(obj => (
                            <SelectItem key={obj.display} value={obj.display}>
                              {obj.display}
                              <span className="text-muted-foreground text-xs ml-2">{obj.description}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div>
                  <h5 className="font-semibold mb-4">Contact Details</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Contact Person Name *</Label>
                      <Input 
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        placeholder="Enter contact person name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Email *</Label>
                      <Input 
                        type="email"
                        value={formData.contactEmail}
                        onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Company Name</Label>
                      <Input 
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="Enter your company name (optional)"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Phone *</Label>
                      <div className="flex">
                        <div className="flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium">
                          +91
                        </div>
                        <Input 
                          type="tel"
                          value={formData.contactPhone}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setFormData({ ...formData, contactPhone: value });
                          }}
                          placeholder="Enter 10-digit phone number"
                          className="rounded-l-none"
                          maxLength={10}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={handlePrevious}>Previous</Button>
                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => {
                  // Validate phone number
                  if (!formData.contactPhone || formData.contactPhone.length !== 10) {
                    alert("Please enter a valid 10-digit phone number");
                    return;
                  }
                  // Validate jacket ad requirements
                  if (formData.adType === "Jacket Ad") {
                    if (!formData.colorPreference) {
                      alert("Please select color preference for Jacket Ad");
                      return;
                    }
                    if (!formData.newspaperType) {
                      alert("Please select newspaper type for Jacket Ad");
                      return;
                    }
                  }
                  calculateAdCost();
                  // Scroll to form start after calculation
                  setTimeout(() => {
                    const formElement = document.getElementById('planner-form');
                    if (formElement) {
                      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }, 100);
                }} disabled={!formData.contactName || !formData.contactEmail || !formData.contactPhone || formData.contactPhone.length !== 10}>
                  Calculate My Campaign <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Results (shown in Step 3 after calculation) */}
          {currentStep === 3 && calculationResult && (
            <div id="newspaper-estimate" className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-4">Your Campaign Estimate</h4>
                <p className="text-muted-foreground mb-6">Here's your newspaper ad cost estimate</p>
              </div>

              {/* Contact Summary */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {formData.companyName && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Company Name</span>
                        <span className="font-medium">{formData.companyName}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contact Person</span>
                      <span className="font-medium">{formData.contactName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-medium">{formData.contactEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone</span>
                      <span className="font-medium">+91 {formData.contactPhone}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle className="text-2xl">Estimated Cost: {formatCurrency(calculationResult.finalCost)}</CardTitle>
                  <CardDescription>Based on your selected parameters</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Reach</span>
                      <span className="font-medium">{formatNumber(Math.round(calculationResult.estimatedReach))} readers</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cost Per Thousand (CPT)</span>
                      <span className="font-medium">{formatCurrency(calculationResult.costPerThousand)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-red-100 border border-red-200 rounded-sm p-4">
                <p className="text-sm text-red-800 text-center">
                  Note: Rates shown are indicative and may vary based on publication, edition, date, placement, and availability. Contact SmartAds for the latest confirmed rate and final quotation.
                </p>
              </div>

              <div className="flex justify-between gap-4">
                <Button variant="outline" onClick={() => setCalculationResult(null)}>Back to Form</Button>
                <DownloadEstimatePdfButton
                  toolType="newspaper"
                  formData={{
                    ...formData,
                    fullName: formData.contactName,
                    email: formData.contactEmail,
                    phone: formData.contactPhone,
                    company: formData.companyName
                  }}
                  estimates={calculationResult}
                  buttonText="Download PDF"
                  size="lg"
                />
                <SharePlanButton formData={formData} extra={currentStep > 1 ? { currentStep } : undefined} />
                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => { setCalculationResult(null); setCurrentStep(1); }}>Start Over</Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Professional Strategy Guide */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">Professional Strategy Guide</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">Expert insights and proven strategies to maximize your newspaper advertising ROI</p>
          </div>

          <Tabs defaultValue="scheduling">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 max-w-4xl mx-auto">
              <TabsTrigger value="scheduling">Scheduling</TabsTrigger>
              <TabsTrigger value="budget">Budget</TabsTrigger>
              <TabsTrigger value="tracking">Tracking</TabsTrigger>
              <TabsTrigger value="compliance">Compliance</TabsTrigger>
            </TabsList>
            <TabsContent value="scheduling" className="mt-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="bg-white">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <span className="font-bold text-xl text-primary">1</span>
                    </div>
                    <h4 className="font-semibold mb-2">Launch Phase</h4>
                    <p className="text-sm text-muted-foreground mb-3">Consecutive days for 1 week for high recall</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-muted rounded text-xs">Mon</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Tue</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Wed</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Thu</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Fri</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Sat</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Sun</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <span className="font-bold text-xl text-primary">2</span>
                    </div>
                    <h4 className="font-semibold mb-2">Sustained Presence</h4>
                    <p className="text-sm text-muted-foreground mb-3">1-2 insertions per week for brand reinforcement</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-muted rounded text-xs">Weekly</span>
                      <span className="px-2 py-1 bg-muted rounded text-xs">Bi-weekly</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <span className="font-bold text-xl text-primary">3</span>
                    </div>
                    <h4 className="font-semibold mb-2">Special Days</h4>
                    <p className="text-sm text-muted-foreground mb-3">Weekends - Sunday editions have higher readership</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">Sunday Premium</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="mt-4 p-4 bg-white/50 rounded-lg">
                <p className="text-sm text-muted-foreground italic">Note: The optimal strategy may vary depending on your specific product.</p>
              </div>
            </TabsContent>
            <TabsContent value="budget" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">Recommended Budget Allocation</h4>
                  <p className="text-sm text-muted-foreground mb-6">Illustrative budget breakdown for optimal campaign performance</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium">Creative Design</div>
                    <div className="flex-1 bg-muted rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{ width: '10%' }} />
                    </div>
                    <div className="w-12 text-sm font-semibold">10%</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium">National English Dailies</div>
                    <div className="flex-1 bg-muted rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{ width: '40%' }} />
                    </div>
                    <div className="w-12 text-sm font-semibold">40%</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium">Regional Language Newspapers</div>
                    <div className="flex-1 bg-muted rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{ width: '35%' }} />
                    </div>
                    <div className="w-12 text-sm font-semibold">35%</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium">Inserts & Classified Display</div>
                    <div className="flex-1 bg-muted rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{ width: '10%' }} />
                    </div>
                    <div className="w-12 text-sm font-semibold">10%</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium">Monitoring & Clipping Service</div>
                    <div className="flex-1 bg-muted rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{ width: '5%' }} />
                    </div>
                    <div className="w-12 text-sm font-semibold">5%</div>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 border border-primary/20 rounded-sm">
                  <div className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold mb-1">Pro Tip:</h5>
                      <p className="text-sm text-muted-foreground">National dailies reach broader audiences but regional papers often have higher engagement rates in local markets.</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="tracking" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">ROI Measurement Best Practices</h4>
                  <p className="text-sm text-muted-foreground mb-6">Set up tracking before campaign launch, Use different tracking codes for each publication, Monitor response rates weekly</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        Unique Phone Numbers
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Dedicated tracking numbers for each campaign</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary" />
                        QR Codes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Track digital engagement from print ads</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        Coupon Redemption
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Store codes for walk-in tracking</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Media Monitoring
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Third-party clipping services for proof</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="compliance" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">Quick Compliance Checklist</h4>
                  <p className="text-sm text-muted-foreground mb-6">Ensure your campaign meets all publication requirements</p>
                </div>

                <div className="space-y-4">
                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base">Booking Window</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">48–72 hours prior for most publications</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base">Creative Specs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">CMYK, 300 DPI, exact trim size</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle className="text-base">Regional Translation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Proofread and culturally appropriate</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="p-4 bg-muted/50 rounded-sm">
                  <h5 className="font-semibold mb-3">Checklist:</h5>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-sm">Creative assets in CMYK format</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-sm">300 DPI resolution confirmed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-sm">Size matches publication specs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-sm">Regional translations proofread</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-sm">Booking submitted 48-72h prior</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-sm">Tracking mechanisms ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 p-4 bg-muted/50 rounded-sm">
            <p className="text-sm text-muted-foreground">Note: The optimal strategy may vary depending on your specific product.</p>
          </div>
        </div>
        </div>
      </section>

      {/* Understanding Newspaper Advertising */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">Understanding Newspaper Advertising</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">Learn about different ad formats, placement strategies, and best practices to make your newspaper campaigns more effective.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-primary" />
                Display Ads
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Visual advertisements with graphics, logos, and images. Perfect for brand awareness and product promotion.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Full creative control</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Various sizes available</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Color or B&W options</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Classified Display
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Text-based ads with basic formatting. Cost-effective for recruitment, property, and business listings.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Organized by category</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Lower cost per word</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> High reader engagement</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Lineage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Simple text advertisements without graphics. Most economical option for personal and business needs.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Lowest cost option</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Quick to create</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Wide reach</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Inserts & Jackets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Separate promotional materials inserted into newspapers. High impact for product launches and events.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Tangible marketing material</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Higher retention</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Premium visibility</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        </div>
        </div>
      </section>

      {/* Tips Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold mb-6">Tips for Effective Newspaper Advertising</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Choose the Right Publication</h4>
                <p className="text-sm text-muted-foreground">Select newspapers that align with your target audience demographics and geographic focus.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Timing Matters</h4>
                <p className="text-sm text-muted-foreground">Consider publication days, seasonal trends, and news cycles when planning your campaign schedule.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Know Your Audience</h4>
                <p className="text-sm text-muted-foreground">Understand readership patterns, age groups, and interests of different newspaper sections.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Budget Optimization</h4>
                <p className="text-sm text-muted-foreground">Mix different ad types and sizes to maximize reach within your budget constraints.</p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="font-display text-3xl tracking-tight mb-4">Why Choose Newspaper Advertising?</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white">
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Credible Medium</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Newspapers are trusted sources of information, lending credibility to your brand.</p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardHeader>
                  <Target className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Targeted Reach</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Reach specific demographics through language, geography, and section placement.</p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardHeader>
                  <DollarSign className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Cost Effective</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Competitive rates with flexible formats to suit any budget requirement.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Want Expert Help */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="font-display text-3xl tracking-tight mb-4">Want Expert Help?</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">Get personalized guidance from our newspaper advertising specialists to maximize your campaign effectiveness</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <Award className="h-8 w-8 text-primary mb-4 mx-auto" />
                  <h4 className="font-semibold mb-2">10+ Years Experience</h4>
                  <p className="text-sm text-muted-foreground">Our team has managed newspaper campaigns since the inception, understanding every nuance of the ecosystem.</p>
                </CardContent>
              </Card>
              <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <Target className="h-8 w-8 text-primary mb-4 mx-auto" />
                  <h4 className="font-semibold mb-2">Customized Strategy</h4>
                  <p className="text-sm text-muted-foreground">Get tailored recommendations based on your brand, budget, and campaign objectives.</p>
                </CardContent>
              </Card>
              <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <Globe className="h-8 w-8 text-primary mb-4 mx-auto" />
                  <h4 className="font-semibold mb-2">Direct Media Access</h4>
                  <p className="text-sm text-muted-foreground">Leverage our direct relationships with leading newspapers and publications across India.</p>
                </CardContent>
              </Card>
              <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <TrendingUp className="h-8 w-8 text-primary mb-4 mx-auto" />
                  <h4 className="font-semibold mb-2">Negotiated Rates</h4>
                  <p className="text-sm text-muted-foreground">Access volume discounts and preferential rates that individual advertisers can't secure.</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-4">What You'll Get:</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">Comprehensive media plan with optimal mix</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">Competitive rate negotiations</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">Creative strategy recommendations</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">Real-time campaign monitoring</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">Performance optimization throughout campaign</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">Post-campaign analysis and insights</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-center text-center p-6 bg-white rounded-sm">
                    <Phone className="h-12 w-12 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Expert Consultation</h4>
                    <p className="text-sm text-muted-foreground mb-4">Get personalized guidance from our specialists</p>
                    <Button asChild size="lg" className="w-full">
                      <a href="tel:9004001000">
                        <Phone className="h-4 w-4 mr-2" />
                        Call 9004001000
                      </a>
                    </Button>
                    <p className="text-xs text-muted-foreground mt-3">Available 24/7 for immediate assistance</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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
