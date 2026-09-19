import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Tv, Play, Users, TrendingUp, ArrowRight, Check, ChevronRight, Target, Zap, BarChart3, Shield, Globe, Smartphone, Monitor, Radio, ArrowLeft, Phone, Award } from "lucide-react";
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

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Kolkata", "Chennai", "Hyderabad", "Ahmedabad", "Surat", "Pune"
];

const platforms = [
  "YouTube", "JioHotstar", "Amazon Prime Video", "MX Player", "SonyLIV", "Zee5",
  "Samsung TV Plus", "LG Channels", "Roku Channel", "Mi TV", "Fire TV", "OnePlus TV",
  "Jio TV", "Airtel Xstream", "Tata Play", "Vi Movies & TV", "BSNL Cinema Plus"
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

const CTV_RATE_DATA = {
  // Specific platform rates by city (in INR)
  platform_rates: {
    "Mumbai": {
      "YouTube": 150,
      "JioHotstar": 350,
      "Amazon Prime Video": 400,
      "MX Player": 300,
      "SonyLIV": 350,
      "Zee5": 300,
      "Samsung TV Plus": 250,
      "LG Channels": 250,
      "Roku Channel": 225,
      "Mi TV": 200,
      "Fire TV": 225,
      "OnePlus TV": 200,
      "Jio TV": 200,
      "Airtel Xstream": 200,
      "Tata Play": 220,
      "Vi Movies & TV": 180,
      "BSNL Cinema Plus": 150
    },
    "Delhi": {
      "YouTube": 150,
      "JioHotstar": 350,
      "Amazon Prime Video": 400,
      "MX Player": 300,
      "SonyLIV": 350,
      "Zee5": 300,
      "Samsung TV Plus": 250,
      "LG Channels": 250,
      "Roku Channel": 225,
      "Mi TV": 200,
      "Fire TV": 225,
      "OnePlus TV": 200,
      "Jio TV": 200,
      "Airtel Xstream": 200,
      "Tata Play": 220,
      "Vi Movies & TV": 180,
      "BSNL Cinema Plus": 150
    },
    "Bangalore": {
      "YouTube": 140,
      "JioHotstar": 325,
      "Amazon Prime Video": 375,
      "MX Player": 275,
      "SonyLIV": 325,
      "Zee5": 275,
      "Samsung TV Plus": 225,
      "LG Channels": 225,
      "Roku Channel": 200,
      "Mi TV": 175,
      "Fire TV": 200,
      "OnePlus TV": 175,
      "Jio TV": 175,
      "Airtel Xstream": 175,
      "Tata Play": 195,
      "Vi Movies & TV": 155,
      "BSNL Cinema Plus": 125
    },
    "Kolkata": {
      "YouTube": 120,
      "JioHotstar": 275,
      "Amazon Prime Video": 325,
      "MX Player": 225,
      "SonyLIV": 275,
      "Zee5": 225,
      "Samsung TV Plus": 200,
      "LG Channels": 200,
      "Roku Channel": 175,
      "Mi TV": 150,
      "Fire TV": 175,
      "OnePlus TV": 150,
      "Jio TV": 150,
      "Airtel Xstream": 150,
      "Tata Play": 170,
      "Vi Movies & TV": 130,
      "BSNL Cinema Plus": 100
    },
    "Chennai": {
      "YouTube": 125,
      "JioHotstar": 300,
      "Amazon Prime Video": 350,
      "MX Player": 250,
      "SonyLIV": 300,
      "Zee5": 250,
      "Samsung TV Plus": 210,
      "LG Channels": 210,
      "Roku Channel": 185,
      "Mi TV": 160,
      "Fire TV": 185,
      "OnePlus TV": 160,
      "Jio TV": 160,
      "Airtel Xstream": 160,
      "Tata Play": 180,
      "Vi Movies & TV": 140,
      "BSNL Cinema Plus": 110
    },
    "Hyderabad": {
      "YouTube": 125,
      "JioHotstar": 300,
      "Amazon Prime Video": 350,
      "MX Player": 250,
      "SonyLIV": 300,
      "Zee5": 250,
      "Samsung TV Plus": 210,
      "LG Channels": 210,
      "Roku Channel": 185,
      "Mi TV": 160,
      "Fire TV": 185,
      "OnePlus TV": 160,
      "Jio TV": 160,
      "Airtel Xstream": 160,
      "Tata Play": 180,
      "Vi Movies & TV": 140,
      "BSNL Cinema Plus": 110
    },
    "Ahmedabad": {
      "YouTube": 115,
      "JioHotstar": 250,
      "Amazon Prime Video": 300,
      "MX Player": 200,
      "SonyLIV": 250,
      "Zee5": 200,
      "Samsung TV Plus": 180,
      "LG Channels": 180,
      "Roku Channel": 155,
      "Mi TV": 130,
      "Fire TV": 155,
      "OnePlus TV": 130,
      "Jio TV": 130,
      "Airtel Xstream": 130,
      "Tata Play": 150,
      "Vi Movies & TV": 110,
      "BSNL Cinema Plus": 80
    },
    "Surat": {
      "YouTube": 110,
      "JioHotstar": 225,
      "Amazon Prime Video": 275,
      "MX Player": 180,
      "SonyLIV": 225,
      "Zee5": 180,
      "Samsung TV Plus": 165,
      "LG Channels": 165,
      "Roku Channel": 140,
      "Mi TV": 115,
      "Fire TV": 140,
      "OnePlus TV": 115,
      "Jio TV": 115,
      "Airtel Xstream": 115,
      "Tata Play": 135,
      "Vi Movies & TV": 95,
      "BSNL Cinema Plus": 65
    },
    "Pune": {
      "YouTube": 115,
      "JioHotstar": 250,
      "Amazon Prime Video": 300,
      "MX Player": 200,
      "SonyLIV": 250,
      "Zee5": 200,
      "Samsung TV Plus": 180,
      "LG Channels": 180,
      "Roku Channel": 155,
      "Mi TV": 130,
      "Fire TV": 155,
      "OnePlus TV": 130,
      "Jio TV": 130,
      "Airtel Xstream": 130,
      "Tata Play": 150,
      "Vi Movies & TV": 110,
      "BSNL Cinema Plus": 80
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
  const { targetCities, platforms, budget, objective, ageGroup, gender } = formData;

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

  // Get objective multiplier
  const objectiveKey = objective.toLowerCase().replace(/\s+/g, "-") as keyof typeof CTV_RATE_DATA.objective_multipliers;
  const objectiveMultiplier = CTV_RATE_DATA.objective_multipliers[objectiveKey]?.cpm_factor || 1.0;

  // Get age multiplier
  const ageMultiplier = CTV_RATE_DATA.audience_age_multipliers[ageGroup as keyof typeof CTV_RATE_DATA.audience_age_multipliers]?.cpm_factor || 1.0;

  // Get gender multiplier
  const genderMultiplier = CTV_RATE_DATA.audience_gender_multipliers[gender.toLowerCase() as keyof typeof CTV_RATE_DATA.audience_gender_multipliers]?.cpm_factor || 1.0;

  // Calculate detailed breakdown for each city-platform combination
  const cityPlatformBreakdown: any[] = [];
  
  targetCities.forEach((city: string) => {
    platforms.forEach((platform: string) => {
      const cityRates = CTV_RATE_DATA.platform_rates[city as keyof typeof CTV_RATE_DATA.platform_rates];
      if (cityRates && cityRates[platform as keyof typeof cityRates]) {
        const baseRate = cityRates[platform as keyof typeof cityRates];
        const finalCPM = Math.round(baseRate * objectiveMultiplier * ageMultiplier * genderMultiplier);
        
        // Budget distribution: equal share across all city-platform combinations
        const totalCombinations = targetCities.length * platforms.length;
        const combinationBudget = budget[0] / totalCombinations;
        
        // Calculate impressions for this specific city-platform combination
        const combinationImpressions = Math.floor((combinationBudget / finalCPM) * 1000);
        const combinationReach = Math.floor(combinationImpressions * 0.6);
        
        cityPlatformBreakdown.push({
          city,
          platform,
          baseRate,
          finalCPM,
          combinationBudget,
          combinationImpressions,
          combinationReach,
          multipliers: {
            objective: objectiveMultiplier,
            age: ageMultiplier,
            gender: genderMultiplier
          }
        });
      }
    });
  });

  // Calculate for each platform across all selected cities
  const platformBreakdown = platforms.map((platform: string) => {
    let totalPlatformRate = 0;
    let cityCount = 0;
    const cityDetails: any[] = [];

    // Calculate average rate for this platform across all selected cities
    targetCities.forEach((city: string) => {
      const cityRates = CTV_RATE_DATA.platform_rates[city as keyof typeof CTV_RATE_DATA.platform_rates];
      if (cityRates && cityRates[platform as keyof typeof cityRates]) {
        const cityRate = cityRates[platform as keyof typeof cityRates];
        totalPlatformRate += cityRate;
        cityCount++;
        cityDetails.push({ city, rate: cityRate });
      }
    });

    // Use average rate across cities for reasonable CPM
    const averageRate = cityCount > 0 ? totalPlatformRate / cityCount : 150;

    // Calculate final CPM with multipliers
    const finalCPM = Math.round(averageRate * objectiveMultiplier * ageMultiplier * genderMultiplier);

    // Calculate platform budget (distributed equally across platforms)
    const platformBudget = budget[0] / platforms.length;

    // Calculate platform impressions based on budget and CPM
    const platformImpressions = Math.floor((platformBudget / finalCPM) * 1000);

    // Calculate platform reach (60% of impressions)
    const platformReach = Math.floor(platformImpressions * 0.6);

    return {
      platform,
      baseRate: Math.round(averageRate),
      finalCPM,
      platformBudget,
      platformImpressions,
      platformReach,
      cityDetails,
      cityCount
    };
  });

  // Aggregate results by summing all city-platform combinations
  const estimatedImpressions = cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.combinationImpressions, 0);
  const estimatedReach = cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.combinationReach, 0);
  const estimatedCPM = Math.round(cityPlatformBreakdown.reduce((sum: number, cp: any) => sum + cp.finalCPM, 0) / cityPlatformBreakdown.length);

  return {
    estimatedImpressions,
    estimatedReach,
    estimatedCPM,
    platformBreakdown,
    cityPlatformBreakdown,
    totalCityMultiplier: targetCities.length,
    totalPlatformMultiplier: platforms.length,
    warning: null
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
    const calculatedEstimate = calculateCTVEstimate(formData);
    setEstimate(calculatedEstimate);
    setShowEstimates(true);
    
    // Scroll to estimates section after a short delay to allow state update
    setTimeout(() => {
      estimatesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
                Plan Your Connected TV Advertising Campaign with SmartAds
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mb-4">
                Create interactive, highly targeted CTV ad campaigns that engage viewers and drive real results across India's 300+ million connected TV audience.
              </p>
              <Button size="lg" className="gap-2" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Start Planning Your Campaign <ArrowRight className="h-4 w-4" />
              </Button>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-16">
                <div className="text-center">
                  <div className="font-display text-5xl font-bold text-primary mb-2">300M+</div>
                  <div className="text-muted-foreground">CTV Viewers</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-5xl font-bold text-primary mb-2">85%</div>
                  <div className="text-muted-foreground">Completion Rate</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-5xl font-bold text-primary mb-2">3x</div>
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
              <CardContent className="pt-6">
                <div ref={activeCampaigns.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(activeCampaigns.count)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Active Campaigns</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div ref={totalImpressions.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {totalImpressions.count.toFixed(1)}M
                </div>
                <div className="text-sm text-muted-foreground mt-1">Total Impressions</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div ref={completionRate.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(completionRate.count)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Completion Rate</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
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
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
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
                                  <div className="text-muted-foreground">Avg Rate: ₹{pb.baseRate} → Final CPM: ₹{pb.finalCPM}</div>
                                  <div className="text-muted-foreground">Platform Budget: ₹{pb.platformBudget.toLocaleString()}</div>
                                  <div className="text-muted-foreground">Platform Impressions: {pb.platformImpressions.toLocaleString()}</div>
                                  <div className="text-xs text-primary">Reach: {pb.platformReach.toLocaleString()} (60% of impressions)</div>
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
                                          <span className="text-muted-foreground ml-2">Base: ₹{cp.baseRate} → Final: ₹{cp.finalCPM}</span>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-muted-foreground">Budget: ₹{cp.combinationBudget.toLocaleString()}</div>
                                          <div className="text-foreground">{cp.combinationImpressions.toLocaleString()} impressions / {cp.combinationReach.toLocaleString()} reach</div>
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
                          <span className="font-medium text-red-900">Note:</span> These are approximate estimates based on current market data and may vary based on actual campaign execution, seasonality, and market conditions. Reach is calculated as 60% of impressions. For precise planning, please consult with our media experts.
                        </p>
                      </div>
                      <a href="tel:9004001000" className="block">
                        <Button className="w-full" variant="outline">
                          Call 9004001000 for Detailed Plan
                        </Button>
                      </a>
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

        {/* SmartAds CTV Dashboard - White Background */}
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <h4 className="font-display text-2xl tracking-tight mb-3">SmartAds CTV Dashboard</h4>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div ref={activeCampaigns.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(activeCampaigns.count)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Active Campaigns</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div ref={totalImpressions.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {totalImpressions.count.toFixed(1)}M
                </div>
                <div className="text-sm text-muted-foreground mt-1">Total Impressions</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div ref={completionRate.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(completionRate.count)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Completion Rate</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div ref={roas.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {roas.count.toFixed(1)}x
                </div>
                <div className="text-sm text-muted-foreground mt-1">ROAS</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Why CTV Advertising - Blue Background */}
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <h4 className="font-display text-2xl tracking-tight mb-3">Why CTV Advertising?</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <Target className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Premium viewing environment</h4>
                <p className="text-sm text-muted-foreground">Undivided attention on the big screen</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Zap className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Advanced targeting</h4>
                <p className="text-sm text-muted-foreground">Beyond traditional TV demographics</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <BarChart3 className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Real-time optimization</h4>
                <p className="text-sm text-muted-foreground">Detailed analytics and campaign adjustments</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <TrendingUp className="h-8 w-8 text-primary mb-4" />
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
              <CardContent className="pt-6">
                <Monitor className="h-10 w-10 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Big Screen Experience</h4>
                <p className="text-sm text-muted-foreground">Leverage the premium viewing experience of large screens with digital precision targeting</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Target className="h-10 w-10 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Precise Targeting</h4>
                <p className="text-sm text-muted-foreground">Combine traditional TV reach with digital advertising's targeting capabilities</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Users className="h-10 w-10 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Engaged Audience</h4>
                <p className="text-sm text-muted-foreground">Reach highly engaged viewers in a lean-back, premium viewing environment</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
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
              <CardContent className="pt-6">
                <Award className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">10+ Years CTV Experience</h4>
                <p className="text-sm text-muted-foreground">Our team has managed CTV campaigns across India, understanding every nuance of connected TV advertising.</p>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <Target className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Customized Strategy</h4>
                <p className="text-sm text-muted-foreground">Get tailored recommendations based on your brand, budget, and campaign objectives.</p>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <Globe className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Direct Media Access</h4>
                <p className="text-sm text-muted-foreground">Leverage our direct relationships with CTV platforms for better rates and placements.</p>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <TrendingUp className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">Negotiated Rates</h4>
                <p className="text-sm text-muted-foreground">Access volume discounts and preferential rates that individual advertisers can't secure.</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="pt-6">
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
        <Link to="/">
          <Button variant="outline" className="gap-2">
            Back to All Tools <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
