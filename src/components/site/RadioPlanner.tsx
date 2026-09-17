import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Radio, Play, Users, TrendingUp, ArrowRight, Check, ChevronRight, Target, Zap, BarChart3, Shield, Globe, Smartphone, Monitor, Search, Clock, Award, Headphones, Download, MapPin, ArrowLeft } from "lucide-react";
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
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Pune", "Hyderabad", "Ahmedabad", "Surat", "Jaipur",
  "Lucknow", "Coimbatore", "Nagpur", "Indore", "Bhopal", "Visakhapatnam", "Kanpur", "Patna", "Kochi",
  "Chandigarh", "Amritsar", "Jamshedpur", "Raipur"
];

// City indices for rate calculations
const cityIndices: Record<string, number> = {
  "Bangalore": 0.85,
  "Delhi": 0.90,
  "Mumbai": 0.92,
  "Chennai": 0.80,
  "Hyderabad": 0.78,
  "Kolkata": 0.75,
  "Pune": 0.80,
  "Jaipur": 0.72,
  "Lucknow": 0.70,
  "Coimbatore": 0.71,
  "Nagpur": 0.72,
  "Indore": 0.70,
  "Bhopal": 0.68,
  "Visakhapatnam": 0.69,
  "Surat": 0.72,
  "Kanpur": 0.68,
  "Patna": 0.65,
  "Kochi": 0.75,
  "Chandigarh": 0.77,
  "Amritsar": 0.75,
  "Ahmedabad": 0.78,
  "Jamshedpur": 0.70,
  "Raipur": 0.68
};

// Base rates per slot (standardized to Bangalore index 1.00)
const baseRates: Record<string, { min: number; max: number }> = {
  "Radio Indigo": { min: 400, max: 1050 },
  "FM Rainbow": { min: 200, max: 500 },
  "Vividh Bharati": { min: 200, max: 500 },
  "Radio Mirchi": { min: 1000, max: 2700 },
  "Fever FM": { min: 1000, max: 2700 },
  "Radio One": { min: 400, max: 1050 },
  "Radio City": { min: 1000, max: 2700 },
  "Red FM": { min: 1000, max: 2700 },
  "Big FM": { min: 1000, max: 2700 },
  "Air FM": { min: 200, max: 500 },
  "Ishq FM": { min: 450, max: 1150 },
  "FM Gold": { min: 225, max: 550 },
  "Radio Nasha": { min: 450, max: 1150 },
  "Punjabi Fever": { min: 450, max: 1150 },
  "Magic FM": { min: 450, max: 1200 },
  "Hello FM": { min: 375, max: 975 },
  "Suryan FM": { min: 375, max: 975 },
  "MY FM": { min: 200, max: 475 },
  "FM Tadka": { min: 200, max: 475 },
  "Club FM": { min: 175, max: 475 },
  "Radio Mango": { min: 175, max: 475 },
  "Radio Dhoom": { min: 100, max: 275 }
};

const radioStationsByCity: Record<string, string[]> = {
  "Bangalore": ["Radio Indigo", "FM Rainbow", "Vividh Bharati", "Radio Mirchi", "Fever FM", "Radio One", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Delhi": ["Ishq FM", "FM Rainbow", "Vividh Bharati", "FM Gold", "Radio Mirchi", "Fever FM", "Radio One", "Radio Nasha", "Radio City", "Red FM", "Big FM", "Punjabi Fever", "Air FM"],
  "Mumbai": ["Ishq FM", "FM Rainbow", "Vividh Bharati", "FM Gold", "Radio Mirchi", "Fever FM", "Radio One", "Radio Nasha", "Radio City", "Red FM", "Magic FM", "Big FM", "Air FM"],
  "Chennai": ["Hello FM", "Suryan FM", "FM Rainbow", "Vividh Bharati", "FM Gold", "Radio Mirchi", "Fever FM", "Radio One", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Hyderabad": ["FM Rainbow", "Vividh Bharati", "Radio Mirchi", "Fever FM", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Kolkata": ["Ishq FM", "FM Rainbow", "Vividh Bharati", "FM Gold", "Radio Mirchi", "Fever FM", "Radio One", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Pune": ["Air FM", "Big FM", "Fever FM", "Radio City", "Radio Mirchi", "Radio One", "Red FM", "Vividh Bharati"],
  "Jaipur": ["FM Tadka", "Vividh Bharati", "Radio Mirchi", "MY FM", "Radio City", "Red FM"],
  "Lucknow": ["FM Rainbow", "Vividh Bharati", "Radio Mirchi", "Fever FM", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Coimbatore": ["Hello FM", "Suryan FM", "FM Rainbow", "Radio Mirchi", "Radio City", "Red FM", "Air FM"],
  "Nagpur": ["Vividh Bharati", "Radio Mirchi", "MY FM", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Indore": ["Vividh Bharati", "Radio Mirchi", "MY FM", "Red FM", "Big FM", "Air FM"],
  "Bhopal": ["Vividh Bharati", "Radio Mirchi", "MY FM", "Red FM", "Big FM", "Air FM"],
  "Visakhapatnam": ["FM Rainbow", "Radio Mirchi", "Radio City", "Air FM"],
  "Surat": ["Vividh Bharati", "Radio Mirchi", "MY FM", "Radio City", "Red FM", "Big FM"],
  "Kanpur": ["FM Rainbow", "Vividh Bharati", "Radio Mirchi", "Fever FM", "Radio City", "Red FM", "Big FM"],
  "Patna": ["FM Rainbow", "Vividh Bharati", "Radio Mirchi", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Kochi": ["Club FM", "Radio Mango", "FM Rainbow", "Radio Mirchi", "Red FM", "Air FM"],
  "Chandigarh": ["FM Rainbow", "Vividh Bharati", "Radio Mirchi", "MY FM", "Red FM", "Big FM"],
  "Amritsar": ["Radio Mirchi", "MY FM", "Red FM", "Big FM"],
  "Ahmedabad": ["Fever FM", "Vividh Bharati", "Radio Mirchi", "Radio One", "MY FM", "Radio City", "Red FM", "Air FM"],
  "Jamshedpur": ["Radio Dhoom", "Vividh Bharati", "Radio City", "Red FM", "Big FM", "Air FM"],
  "Raipur": ["FM Tadka", "Vividh Bharati", "Radio Mirchi", "MY FM", "Air FM"]
};

const audiences = [
  "All Ages", "18-24 Years", "25-34 Years", "35-44 Years", "45-54 Years", "55+ Years"
];

// Audience rate modifiers based on demographic targeting
const audienceModifiers: Record<string, number> = {
  "All Ages": 1.0,        // Full rate (no targeting)
  "18-24 Years": 0.52,    // 52% of base rate
  "25-34 Years": 0.10,    // 10% of base rate
  "35-44 Years": 0.08,    // 8% of base rate
  "45-54 Years": 0.05,    // 5% of base rate
  "55+ Years": 0.03       // 3% of base rate
};

const durations = [
  "1 Week", "2 Weeks", "1 Month", "2 Months", "3 Months", "6 Months"
];

// Duration in days for calculations
const durationInDays: Record<string, number> = {
  "1 Week": 7,
  "2 Weeks": 14,
  "1 Month": 30,
  "2 Months": 60,
  "3 Months": 90,
  "6 Months": 180
};

// Calculate station rate based on city index
const getStationRate = (city: string, station: string) => {
  const cityIndex = cityIndices[city] || 1.0;
  const baseRate = baseRates[station] || { min: 200, max: 500 };
  
  return {
    min: Math.round(baseRate.min * cityIndex),
    max: Math.round(baseRate.max * cityIndex)
  };
};

// Calculate total campaign cost
const calculateCampaignCost = (city: string, station: string, slots: number, duration: string, audience: string) => {
  const stationRate = getStationRate(city, station);
  const days = durationInDays[duration] || 7;
  const totalSlots = slots * days;
  const modifier = audienceModifiers[audience] || 1.0;
  const isTargeted = audience !== "All Ages";
  
  return {
    min: stationRate.min * totalSlots * modifier,
    max: stationRate.max * totalSlots * modifier,
    slotsPerDay: slots,
    totalSlots,
    days,
    modifier,
    isTargeted,
    baseMin: stationRate.min * totalSlots,
    baseMax: stationRate.max * totalSlots
  };
};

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

export function RadioPlanner() {
  // Animated counters for dashboard stats
  const weeklyReach = useCountUp(2.5, 2000, 1);
  const radioStations = useCountUp(15, 2000);
  const campaignProgress = useCountUp(75, 2000);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    targetCity: "",
    budget: [50000],
    duration: "",
    audience: "All Ages",
    radioStation: "",
    slots: 1
  });

  const [showEstimates, setShowEstimates] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const estimatesRef = useRef<HTMLDivElement>(null);
  const [selectedCity, setSelectedCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowEstimates(true);
    
    setTimeout(() => {
      estimatesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-sm border border-border bg-blue-50">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="relative px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
              SmartAds Radio Campaign Planner
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Plan optimized radio campaigns in minutes, powered by AI and industry experts.
            </p>

            {/* City Selection */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for your city..."
                  className="pl-12 h-14 rounded-2xl text-base"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                {cities.slice(0, 7).map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                      selectedCity === city
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:border-primary/50 hover:bg-muted/50'
                    }`}
                  >
                    <span className="text-sm font-medium">{city}</span>
                  </button>
                ))}
              </div>
            </div>

            <Button
              size="lg"
              className="gap-2 bg-red-600 hover:bg-red-700 text-white"
              onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Start Planning Your Campaign <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Radio Dashboard */}
      <section className="rounded-sm border border-border bg-blue-50">
        <div className="px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-2xl tracking-tight mb-1">Radio Dashboard</h3>
              <p className="text-sm text-muted-foreground">Live campaign overview</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Play className="h-4 w-4" />
              See how it works
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 bg-white">
              <CardContent className="pt-6">
                <div ref={weeklyReach.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {weeklyReach.count.toFixed(1)}M
                </div>
                <div className="text-sm text-muted-foreground mt-1">Weekly Reach</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 bg-white">
              <CardContent className="pt-6">
                <div ref={radioStations.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {Math.round(radioStations.count)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Radio Stations</div>
              </CardContent>
            </Card>
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1 bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Campaign Progress</span>
                  <span ref={campaignProgress.ref} className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {Math.round(campaignProgress.count)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
                    style={{ width: `${campaignProgress.count}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="rounded-sm border border-border bg-blue-50">
        <div className="px-4 py-12">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl tracking-tight mb-4">How It Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Plan your radio campaign in 4 simple steps with AI-powered recommendations and expert validation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Select City & Set Goals", desc: "Choose your target city and define campaign objectives like brand awareness, reach, or conversions.", icon: MapPin },
              { step: 2, title: "Define Your Audience", desc: "Specify demographics including age groups, gender, income levels, and lifestyle preferences.", icon: Users },
              { step: 3, title: "Choose Stations & Slots", desc: "Select from peak hours, local programming, or national shows based on your budget and reach goals.", icon: Radio },
              { step: 4, title: "Preview & Launch", desc: "Review your optimized media plan and connect with our experts for final validation before launch.", icon: Target }
            ].map((item) => (
              <Card key={item.step} className="text-center hover:shadow-lg transition-all duration-300 bg-white">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">Step {item.step}</div>
                  <h4 className="font-semibold mb-3">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Calculator */}
      <section ref={formRef}>
        <div className="mb-8">
          <h3 className="font-display text-3xl tracking-tight mb-3">Campaign Calculator</h3>
          <p className="text-muted-foreground max-w-2xl">
            Get instant campaign estimates. See projected reach, impressions, and station recommendations for your radio campaign.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Enter your details to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Name</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Mobile Number</Label>
                    <Input
                      id="phone"
                      placeholder="Enter your 10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <Input
                      id="company"
                      placeholder="Enter your company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div>
                    <Label>Target City</Label>
                    <Select value={formData.targetCity} onValueChange={(value) => setFormData({ ...formData, targetCity: value, radioStation: "" })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Search or select your target city" />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.targetCity && (
                    <div>
                      <Label>Radio Station</Label>
                      <Select value={formData.radioStation} onValueChange={(value) => setFormData({ ...formData, radioStation: value })}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select a radio station" />
                        </SelectTrigger>
                        <SelectContent>
                          {radioStationsByCity[formData.targetCity]?.map((station) => (
                            <SelectItem key={station} value={station}>{station}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {formData.radioStation && (
                    <div>
                      <Label>Number of Slots Per Day</Label>
                      <div className="flex items-center gap-3 mt-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setFormData({ ...formData, slots: Math.max(1, formData.slots - 1) })}
                          disabled={formData.slots <= 1}
                        >
                          -
                        </Button>
                        <Input
                          type="number"
                          min="1"
                          max="20"
                          value={formData.slots}
                          onChange={(e) => setFormData({ ...formData, slots: Math.max(1, parseInt(e.target.value) || 1) })}
                          className="w-20 text-center"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setFormData({ ...formData, slots: Math.min(20, formData.slots + 1) })}
                          disabled={formData.slots >= 20}
                        >
                          +
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Each slot is approximately 10-30 seconds. More slots = higher frequency.
                      </p>
                    </div>
                  )}

                  <div>
                    <Label>Campaign Budget: ₹{(formData.budget[0] / 1000).toFixed(0)}K</Label>
                    <div className="mt-2">
                      <Slider
                        value={formData.budget}
                        onValueChange={(value) => setFormData({ ...formData, budget: value })}
                        min={10000}
                        max={500000}
                        step={10000}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>₹10K</span>
                        <span>₹5L</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Campaign Duration</Label>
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

                  <div>
                    <Label>Target Audience</Label>
                    <Select value={formData.audience} onValueChange={(value) => setFormData({ ...formData, audience: value })}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select your target audience" />
                      </SelectTrigger>
                      <SelectContent>
                        {audiences.map((audience) => (
                          <SelectItem key={audience} value={audience}>{audience}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-1">
                      Targeted demographics may reduce costs due to focused reach.
                    </p>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Get My Campaign Plan
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Estimates */}
          <Card ref={estimatesRef} className="bg-white">
            <CardHeader>
              <CardTitle>Campaign Estimates</CardTitle>
              <CardDescription>
                {showEstimates ? "Based on your campaign parameters" : "Submit the form to see your campaign estimates"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showEstimates ? (
                <div className="space-y-6">
                  {formData.targetCity && formData.radioStation && formData.duration ? (
                    (() => {
                      const costData = calculateCampaignCost(formData.targetCity, formData.radioStation, formData.slots, formData.duration, formData.audience);
                      return (
                        <>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-sm border border-border bg-blue-50">
                              <div className="text-sm text-muted-foreground">Estimated Cost Range</div>
                              <div className="text-2xl font-bold text-foreground mt-1">
                                ₹{(costData.min / 1000).toFixed(0)}K - ₹{(costData.max / 1000).toFixed(0)}K
                              </div>
                            </div>
                            <div className="p-4 rounded-sm border border-border bg-blue-50">
                              <div className="text-sm text-muted-foreground">Total Slots</div>
                              <div className="text-2xl font-bold text-foreground mt-1">
                                {costData.totalSlots}
                              </div>
                            </div>
                            <div className="p-4 rounded-sm border border-border bg-blue-50">
                              <div className="text-sm text-muted-foreground">Slots Per Day</div>
                              <div className="text-2xl font-bold text-foreground mt-1">
                                {formData.slots}
                              </div>
                            </div>
                            <div className="p-4 rounded-sm border border-border bg-blue-50">
                              <div className="text-sm text-muted-foreground">Campaign Duration</div>
                              <div className="text-2xl font-bold text-foreground mt-1">{formData.duration}</div>
                            </div>
                          </div>
                          
                          <div className="p-4 rounded-sm border border-primary/20 bg-primary/5">
                            <div className="text-sm text-primary font-medium mb-2">Selected Station & City</div>
                            <div className="text-foreground">
                              {formData.radioStation} - {formData.targetCity}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Base cost: ₹{(costData.baseMin / 1000).toFixed(0)}K - ₹{(costData.baseMax / 1000).toFixed(0)}K
                            </div>
                          </div>
                        </>
                      );
                    })()
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-sm border border-border bg-blue-50">
                        <div className="text-sm text-muted-foreground">Estimated Reach</div>
                        <div className="text-2xl font-bold text-foreground mt-1">
                          {((formData.budget[0] / 1000) * 2.5).toFixed(0)}K
                        </div>
                      </div>
                      <div className="p-4 rounded-sm border border-border bg-blue-50">
                        <div className="text-sm text-muted-foreground">Radio Stations</div>
                        <div className="text-2xl font-bold text-foreground mt-1">
                          {Math.max(3, Math.floor(formData.budget[0] / 50000))}
                        </div>
                      </div>
                      <div className="p-4 rounded-sm border border-border bg-blue-50">
                        <div className="text-sm text-muted-foreground">Total Spots</div>
                        <div className="text-2xl font-bold text-foreground mt-1">
                          {Math.floor(formData.budget[0] / 2000)}
                        </div>
                      </div>
                      <div className="p-4 rounded-sm border border-border bg-blue-50">
                        <div className="text-sm text-muted-foreground">Campaign Duration</div>
                        <div className="text-2xl font-bold text-foreground mt-1">{formData.duration || "1 Week"}</div>
                      </div>
                    </div>
                  )}
                  
                  <div className="p-4 rounded-sm border border-border bg-muted/30">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">Important Rate Information:</span> These rates are approximate estimates and may vary based on specific factors including location, time slots, seasonality, and current market conditions. For accurate rate quotations and exclusive offers, please contact our media experts directly.
                    </p>
                  </div>
                  <a href="tel:9004001000" className="block">
                    <Button className="w-full" variant="outline">
                      Call 9004001000 for Detailed Plan
                    </Button>
                  </a>
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-center">
                  <div className="text-muted-foreground">
                    <Radio className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Fill out the form to generate estimates</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="rounded-sm border border-border bg-blue-50">
        <div className="px-4 py-12">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl tracking-tight mb-4">Why Choose SmartAds Radio Planner?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Leverage cutting-edge technology and industry expertise to create radio campaigns that deliver exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "AI-Driven Recommendations", desc: "Smart suggestions based on analysis of 5,000+ successful radio campaigns across India.", icon: Zap, stat: "1,000+ Campaigns" },
              { title: "Exclusive Bulk Buying Rates", desc: "Access wholesale pricing with up to 40% savings through our direct partnerships with radio stations.", icon: TrendingUp, stat: "Up to 40% Savings" },
              { title: "Expert Validation & Support", desc: "Every plan reviewed by certified media planners with 10+ years of radio advertising experience.", icon: Shield, stat: "Expert Reviewed" },
              { title: "Integrated Analytics Dashboard", desc: "Real-time campaign tracking with detailed performance metrics and ROI analysis.", icon: BarChart3, stat: "Live Tracking" },
              { title: "Certified Agency Partners", desc: "Official partnerships with Google, INS, and leading industry bodies for credible planning.", icon: Award, stat: "Industry Certified" },
              { title: "24/7 Campaign Support", desc: "Dedicated support team available round-the-clock for campaign optimization and troubleshooting.", icon: Clock, stat: "24/7 Support" }
            ].map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 bg-white">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                  <div className="text-sm font-medium text-primary">{item.stat}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-border">
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-primary mb-2">2.5x</div>
              <div className="text-muted-foreground">Average ROI Improvement</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-primary mb-2">48hr</div>
              <div className="text-muted-foreground">Campaign Launch Time</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Successful Campaigns</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-sm border border-border bg-blue-50">
        <div className="px-4 py-12 text-center">
          <h3 className="font-display text-3xl tracking-tight mb-4">Ready to Launch Your Radio Campaign?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Get started with our AI-powered planner or connect with a radio advertising expert for personalized guidance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="gap-2 bg-red-600 hover:bg-red-700 text-white"
              onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Launch My Radio Plan <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="font-display text-2xl font-bold text-primary mb-1">40%</div>
              <div className="text-sm text-muted-foreground">Cost Savings</div>
            </div>
            <div className="text-center">
              <div className="font-display text-2xl font-bold text-primary mb-1">48hr</div>
              <div className="text-sm text-muted-foreground">Quick Launch</div>
            </div>
            <div className="text-center">
              <div className="font-display text-2xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
            <div className="text-center">
              <div className="font-display text-2xl font-bold text-primary mb-1">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to All Tools */}
      <section className="text-center py-8">
        <Link to="/">
          <Button variant="outline" className="gap-2">
            Back to All Tools <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
