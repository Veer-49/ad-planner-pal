import { SharePlanButton, ReversePlanner } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useMemo, useEffect } from "react";
import { Target, BarChart3, Zap, Check, HelpCircle, Brain, Clock, Monitor, Volume2, FileText, Play, User, Globe, TrendingUp, Phone, ArrowLeft } from "lucide-react";
import toolProgrammaticImage from "@/assets/tool-programmatic.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { DownloadEstimatePdfButton } from "@/components/DownloadEstimatePdfButton";

const channels = [
  { id: 'display' as const, name: 'Display', icon: Monitor, description: "Banner and rich media ads" },
  { id: 'video' as const, name: 'Video', icon: Play, description: "Video advertising across platforms" },
  { id: 'native' as const, name: 'Native', icon: FileText, description: "Seamlessly integrated content" },
  { id: 'audio' as const, name: 'Audio', icon: Volume2, description: "Digital audio and podcast ads" }
];

// Weekly CPM rates by location and channel
const cpmRates: Record<string, Record<string, number>> = {
  'Mumbai': { display: 180, video: 500, native: 250, audio: 350 },
  'Delhi': { display: 180, video: 500, native: 250, audio: 350 },
  'Bangalore': { display: 170, video: 475, native: 240, audio: 325 },
  'Chennai': { display: 150, video: 400, native: 220, audio: 300 },
  'Kolkata': { display: 140, video: 350, native: 200, audio: 275 },
  'Hyderabad': { display: 150, video: 400, native: 220, audio: 300 },
  'Pune': { display: 140, video: 350, native: 200, audio: 275 },
  'Ahmedabad': { display: 130, video: 325, native: 180, audio: 250 },
  'Jaipur': { display: 120, video: 300, native: 170, audio: 225 },
  'Lucknow': { display: 120, video: 300, native: 170, audio: 225 }
};

type MediaType = 'display' | 'video' | 'native' | 'audio';

interface ChannelBreakdown {
  channel: MediaType;
  cpm: number;
  impressions: number;
  reach: number;
  percentage: number;
  ctr: number;
  conversionRate: number;
  estimatedClicks: number;
  estimatedConversions: number;
}

interface CampaignEstimates {
  totalImpressions: number;
  totalReach: number;
  avgCPM: number;
  channelBreakdown: ChannelBreakdown[];
  estimatedCTR: number;
  totalClicks: number;
  totalConversions: number;
}

const articles = [
  {
    level: "Beginner",
    featured: true,
    title: "Understanding Programmatic Advertising: The Basics",
    description: "A comprehensive guide to programmatic advertising fundamentals, DSPs, SSPs, and how automated buying works.",
    readTime: "8 min read"
  },
  {
    level: "Intermediate",
    featured: false,
    title: "DSP vs SSP: What's the Difference?",
    description: "Learn the key differences between Demand-Side Platforms and Supply-Side Platforms in programmatic advertising.",
    readTime: "6 min read"
  },
  {
    level: "Advanced",
    featured: true,
    title: "How to Optimize Your Programmatic Budget",
    description: "Advanced strategies for budget allocation, bid optimization, and maximizing ROI in programmatic campaigns.",
    readTime: "12 min read"
  },
  {
    level: "Intermediate",
    featured: false,
    title: "Avoiding Common Targeting Mistakes in Programmatic",
    description: "Common pitfalls in programmatic targeting and how to avoid them for better campaign performance.",
    readTime: "7 min read"
  }
];

interface ChannelBreakdown {
  channel: MediaType;
  cpm: number;
  impressions: number;
  reach: number;
  percentage: number;
  ctr: number;
  conversionRate: number;
  estimatedClicks: number;
  estimatedConversions: number;
}

interface CampaignEstimates {
  totalImpressions: number;
  totalReach: number;
  avgCPM: number;
  channelBreakdown: ChannelBreakdown[];
  estimatedCTR: number;
  totalClicks: number;
  totalConversions: number;
}

export function ProgrammaticPlanner() {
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
    phone: "",
    company: "",
    selectedChannels: [] as MediaType[],
    location: "",
    duration: "",
    budget: [500000],
    ageGroup: "",
    gender: "",
    interests: [] as string[],
    contextualKeywords: "",
    audienceSegments: [] as string[]
  });
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<CampaignEstimates | null>(null);

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSegmentToggle = (segment: string) => {
    setFormData(prev => ({
      ...prev,
      audienceSegments: prev.audienceSegments.includes(segment)
        ? prev.audienceSegments.filter(s => s !== segment)
        : [...prev.audienceSegments, segment]
    }));
  };

  // Calculate campaign estimates using the new CPM table
  const calculateEstimates = useMemo(() => {
    if (!formData.selectedChannels[0] || !formData.location || formData.audienceSegments.length === 0) {
      return null;
    }

    const totalBudget = formData.budget[0];
    const channel = formData.selectedChannels[0];
    const location = formData.location;

    // Get CPM rate from the table
    const weeklyCPM = cpmRates[location]?.[channel] || 0;

    if (weeklyCPM === 0) {
      return null;
    }

    // Calculate duration in weeks
    let durationWeeks = 1;
    if (formData.duration.includes('week')) {
      durationWeeks = parseInt(formData.duration) || 1;
    } else if (formData.duration.includes('month')) {
      const months = parseInt(formData.duration) || 1;
      durationWeeks = months * 4;
    }

    // Apply age group multiplier
    let ageMultiplier = 1;
    if (formData.ageGroup === '18-24') ageMultiplier = 0.9;
    else if (formData.ageGroup === '25-34') ageMultiplier = 1.1;
    else if (formData.ageGroup === '35-44') ageMultiplier = 1.0;
    else if (formData.ageGroup === '45-54') ageMultiplier = 0.95;
    else if (formData.ageGroup === '55+') ageMultiplier = 0.85;

    // Apply gender multiplier
    let genderMultiplier = 1;
    if (formData.gender === 'female') genderMultiplier = 1.05;
    else if (formData.gender === 'male') genderMultiplier = 0.95;

    // Apply interests multiplier
    let interestsMultiplier = 1;
    if (formData.interests.includes('Finance')) interestsMultiplier += 0.15;
    if (formData.interests.includes('Technology')) interestsMultiplier += 0.1;
    if (formData.interests.includes('Health')) interestsMultiplier += 0.05;
    if (formData.interests.includes('Education')) interestsMultiplier += 0.08;
    if (formData.interests.includes('Travel')) interestsMultiplier += 0.12;
    if (formData.interests.includes('Sports')) interestsMultiplier += 0.07;
    if (formData.interests.includes('Entertainment')) interestsMultiplier += 0.06;
    if (formData.interests.includes('Food')) interestsMultiplier += 0.04;

    // Apply contextual keywords multiplier
    let keywordsMultiplier = 1;
    if (formData.contextualKeywords.toLowerCase().includes('finance') || 
        formData.contextualKeywords.toLowerCase().includes('investment') ||
        formData.contextualKeywords.toLowerCase().includes('banking')) {
      keywordsMultiplier += 0.15;
    }
    if (formData.contextualKeywords.toLowerCase().includes('technology') || 
        formData.contextualKeywords.toLowerCase().includes('tech')) {
      keywordsMultiplier += 0.1;
    }
    if (formData.contextualKeywords.toLowerCase().includes('health') || 
        formData.contextualKeywords.toLowerCase().includes('medical')) {
      keywordsMultiplier += 0.08;
    }

    // Calculate total CPM for the campaign duration with multipliers
    const totalCPM = weeklyCPM * durationWeeks * ageMultiplier * genderMultiplier * interestsMultiplier * keywordsMultiplier;

    // Calculate impressions
    const totalImpressions = (totalBudget * 1000) / totalCPM;

    // Estimate reach (assuming 3 impressions per person on average)
    const totalReach = Math.floor(totalImpressions / 3);

    // Estimate CTR (average 0.5%)
    let estimatedCTR = 0.5;
    
    // Adjust CTR based on audience segments
    if (formData.audienceSegments.includes('Young adults (18-34)')) {
      estimatedCTR += 0.3;
    }
    if (formData.audienceSegments.includes('Tech enthusiasts')) {
      estimatedCTR += 0.2;
    }
    if (formData.audienceSegments.includes('Business decision makers')) {
      estimatedCTR -= 0.1;
    }
    
    // Adjust CTR based on interests
    if (formData.interests.includes('Technology')) estimatedCTR += 0.15;
    if (formData.interests.includes('Finance')) estimatedCTR += 0.1;
    if (formData.interests.includes('Sports')) estimatedCTR += 0.05;
    
    // Ensure CTR is within reasonable bounds
    estimatedCTR = Math.max(0.3, Math.min(3.0, estimatedCTR));

    const totalClicks = Math.floor(totalImpressions * (estimatedCTR / 100));

    // Estimate conversion rate (average 2%)
    const conversionRate = 2;
    const totalConversions = Math.floor(totalClicks * (conversionRate / 100));

    const estimates: CampaignEstimates = {
      totalImpressions,
      totalReach,
      avgCPM: totalCPM,
      channelBreakdown: [{
        channel,
        cpm: totalCPM,
        impressions: totalImpressions,
        reach: totalReach,
        percentage: 100,
        ctr: estimatedCTR,
        conversionRate,
        estimatedClicks: totalClicks,
        estimatedConversions: totalConversions
      }],
      estimatedCTR,
      totalClicks,
      totalConversions
    };

    return estimates;
  }, [formData, formData.selectedChannels, formData.location, formData.duration, formData.budget, formData.audienceSegments, formData.ageGroup, formData.gender, formData.interests, formData.contextualKeywords]);

  // Runs after a shared ?plan= link hydrates formData — calculateEstimates is
  // already recomputed from the merged state at this point.
  useShareablePlan(formData, setFormData, () => {
    if (calculateEstimates) {
      setResults(calculateEstimates);
      setShowResults(true);
      setTimeout(() => {
        document.getElementById("programmatic-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  });

  const handleGeneratePlan = () => {
    const estimates = calculateEstimates;
    if (estimates) {
      setResults(estimates);
      setShowResults(true);
    }
  };

  const formatBudget = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="w-full py-8 md:py-12 bg-smartads-blue">
        <div className="px-6 md:px-12 lg:px-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">AI-Powered</Badge>
              <h1 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
                Programmatic Media Planning
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-6">
                Plan smarter, reach wider—Optimize your omnichannel campaigns with data-driven insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => document.getElementById('campaign-config')?.scrollIntoView({ behavior: 'smooth' })}>
                  Start Your Programmatic Plan
                </Button>
                <Button size="lg" variant="outline">
                  View Sample Report
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolProgrammaticImage} 
                alt="Programmatic Planning Tool" 
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "AI-Powered Optimization", desc: "Automated bid optimization for maximum ROI", icon: Brain },
              { title: "Real-Time Analytics", desc: "Track performance with live dashboards", icon: BarChart3 },
              { title: "Multi-Channel Reach", desc: "Display, video, native, and audio ads", icon: Target },
              { title: "Smart Targeting", desc: "Precise audience segmentation", icon: Zap }
            ].map((item, index) => (
              <Card key={index} className="bg-white hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="font-display text-3xl tracking-tight mb-4">How Programmatic Planning Works</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">Plan your programmatic campaign in minutes with AI-powered recommendations</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: 1, title: "Fill Details", desc: "Enter your contact information to get started with the programmatic campaign planning process.", icon: User },
                { step: 2, title: "Select Channels", desc: "Choose programmatic channels like display, video, native, and audio for your campaign.", icon: Target },
                { step: 3, title: "Audience & Budget", desc: "Set campaign budget, target audience demographics, and campaign objectives.", icon: Clock },
                { step: 4, title: "Submit & Get Estimates", desc: "Submit your requirements and receive instant cost estimates and campaign projections.", icon: BarChart3 }
              ].map((item) => (
                <div key={item.step} className="p-6 rounded-sm border border-border bg-white text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-sm font-semibold text-primary mb-2">Step {item.step}</div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Configuration Section */}
      <section id="campaign-config">
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="text-center mb-6">
            <h2 className="font-display text-4xl tracking-tight text-foreground mb-4">
              Design Your Programmatic Campaign
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Configure your campaign parameters for AI-powered optimization and forecasting.
            </p>
          </div>

        <Card className="max-w-6xl mx-auto bg-white">
          <CardHeader>
            <CardTitle>Campaign Configuration</CardTitle>
            <CardDescription>Set up your programmatic advertising campaign parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <form onSubmit={(e) => {
              e.preventDefault();
              handleGeneratePlan();
            }}>
            {/* Contact Information */}
            <div>
              <Label className="text-base font-semibold mb-2 block">Contact Information</Label>
              <p className="text-sm text-muted-foreground mb-3">Enter your details to get started</p>
              <div className="grid md:grid-cols-2 gap-4">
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
                    placeholder="Your work email"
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
                  <Label htmlFor="company">Company Name (Optional)</Label>
                  <Input
                    id="company"
                    placeholder="Enter company name (optional)"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <Separator className="my-4" />

            {/* Channel and Location Selection */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label>Select Channel *</Label>
                <Select 
                  value={formData.selectedChannels[0] || ""} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, selectedChannels: [value as MediaType] }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select programmatic channel" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map((channel) => (
                      <SelectItem key={channel.id} value={channel.id}>{channel.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {formData.selectedChannels[0] && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {channels.find(c => c.id === formData.selectedChannels[0])?.description}
                  </p>
                )}
              </div>
              <div>
                <Label>Location *</Label>
                <Select 
                  value={formData.location} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, location: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select target location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mumbai">Mumbai</SelectItem>
                    <SelectItem value="Delhi">Delhi</SelectItem>
                    <SelectItem value="Bangalore">Bangalore</SelectItem>
                    <SelectItem value="Chennai">Chennai</SelectItem>
                    <SelectItem value="Kolkata">Kolkata</SelectItem>
                    <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                    <SelectItem value="Pune">Pune</SelectItem>
                    <SelectItem value="Ahmedabad">Ahmedabad</SelectItem>
                    <SelectItem value="Jaipur">Jaipur</SelectItem>
                    <SelectItem value="Lucknow">Lucknow</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator className="my-4" />

            {/* Duration Selection */}
            <div>
              <Label>Campaign Duration *</Label>
              <Select value={formData.duration} onValueChange={(value) => setFormData(prev => ({ ...prev, duration: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select campaign duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1 week">1 Week</SelectItem>
                  <SelectItem value="2 weeks">2 Weeks</SelectItem>
                  <SelectItem value="1 month">1 Month</SelectItem>
                  <SelectItem value="3 months">3 Months</SelectItem>
                  <SelectItem value="6 months">6 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget Slider */}
            <div>
              <Label className="text-base font-semibold mb-4 block">
                Total Budget (INR)
              </Label>
              <div className="space-y-4">
                <Slider
                  value={formData.budget}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}
                  max={5000000}
                  step={50000}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹50,000</span>
                  <span className="text-2xl font-bold text-foreground">{formatBudget(formData.budget[0])}</span>
                  <span>₹50,00,000</span>
                </div>
              </div>
            </div>

            <Separator className="my-4" />

            {/* Audience Targeting */}
            <div>
              <Label className="text-base font-semibold mb-2 block">Audience Targeting</Label>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Age Group</Label>
                  <Select value={formData.ageGroup} onValueChange={(value) => setFormData(prev => ({ ...prev, ageGroup: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select age group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="18-24">18-24</SelectItem>
                      <SelectItem value="25-34">25-34</SelectItem>
                      <SelectItem value="35-44">35-44</SelectItem>
                      <SelectItem value="45-54">45-54</SelectItem>
                      <SelectItem value="55+">55+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Interests & Behaviors */}
            <div>
              <Label className="text-base font-semibold mb-2 block">Interests & Behaviors</Label>
              <div className="flex flex-wrap gap-2">
                {['Technology', 'Finance', 'Sports', 'Entertainment', 'Health', 'Education', 'Travel', 'Food'].map((interest) => {
                  const isSelected = formData.interests.includes(interest);
                  return (
                    <Badge
                      key={interest}
                      variant={isSelected ? "default" : "outline"}
                      className={`cursor-pointer transition-all ${
                        isSelected ? "bg-primary text-primary-foreground" : "hover:border-primary"
                      }`}
                      onClick={() => handleInterestToggle(interest)}
                    >
                      {isSelected && <Check className="h-3 w-3 mr-1" />}
                      {interest}
                    </Badge>
                  );
                })}
              </div>
            </div>

            {/* Contextual Keywords */}
            <div>
              <Label className="text-base font-semibold mb-2 block">
                Contextual Keywords (optional)
              </Label>
              <Input
                placeholder="e.g., finance, investment, banking"
                value={formData.contextualKeywords}
                onChange={(e) => setFormData(prev => ({ ...prev, contextualKeywords: e.target.value }))}
              />
            </div>

            {/* Pre-defined Audience Segments */}
            <div>
              <Label className="text-base font-semibold mb-2 block">Pre-defined Audience Segments *</Label>
              <div className="grid md:grid-cols-2 gap-3">
                {['High-income professionals', 'Young adults (18-34)', 'Business decision makers', 'Tech enthusiasts', 'Online shoppers'].map((segment) => (
                  <div key={segment} className="flex items-center space-x-2">
                    <Checkbox
                      id={segment}
                      checked={formData.audienceSegments.includes(segment)}
                      onCheckedChange={() => handleSegmentToggle(segment)}
                    />
                    <Label htmlFor={segment} className="cursor-pointer">
                      {segment}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full bg-red-600 hover:bg-red-700 text-white"
              disabled={!formData.selectedChannels[0] || !formData.location || !formData.duration || formData.audienceSegments.length === 0 || !formData.fullName || !formData.email || !formData.phone || formData.phone.length !== 10}
            >
              <Brain className="h-4 w-4 mr-2" />
              Generate AI-Powered Plan
            </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results Section */}
        {showResults && results && (
          <Card id="programmatic-results" className="max-w-6xl mx-auto mt-8 bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Campaign Estimates
              </CardTitle>
              <CardDescription>
                AI-powered calculations based on your selected parameters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatNumber(results.totalImpressions)}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Impressions</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatNumber(results.totalReach)}
                  </div>
                  <div className="text-sm text-muted-foreground">Estimated Reach</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    ₹{results.avgCPM.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">Average CPM</div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {results.estimatedCTR.toFixed(2)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Est. CTR</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatNumber(results.totalClicks)}
                  </div>
                  <div className="text-sm text-muted-foreground">Est. Clicks</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatNumber(results.totalConversions)}
                  </div>
                  <div className="text-sm text-muted-foreground">Est. Conversions</div>
                </div>
              </div>

              <h3 className="font-semibold mb-4">Channel Breakdown</h3>
              <div className="space-y-4">
                {results.channelBreakdown.map((channel, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold capitalize">{channel.channel}</h4>
                      <Badge variant="outline">{channel.percentage}%</Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">CPM</div>
                        <div className="font-medium">₹{channel.cpm.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Impressions</div>
                        <div className="font-medium">{formatNumber(channel.impressions)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">CTR</div>
                        <div className="font-medium">{channel.ctr.toFixed(2)}%</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Conversions</div>
                        <div className="font-medium">{formatNumber(channel.estimatedConversions)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  <strong>Note:</strong> These estimates are based on industry benchmarks and historical data. Actual performance may vary based on market conditions, creative quality, and campaign execution.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-4">
                <DownloadEstimatePdfButton
                  toolType="programmatic"
                  formData={{
                    ...formData,
                    budget: formData.budget[0]
                  }}
                  estimates={results}
                  buttonText="Download PDF"
                  size="lg"
                  className="flex-1"
                />
                <SharePlanButton formData={formData} />
                <div className="col-span-full w-full basis-full"><ReversePlanner cost={formData.budget[0]} metric={results?.totalImpressions || 0} metricLabel="Impressions" /></div>
              </div>
            </CardContent>
          </Card>
        )}
        </div>
      </section>

      {/* Education Hub Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="font-display text-3xl tracking-tight mb-4">
              Programmatic Advertising Education Hub
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Master programmatic advertising with our comprehensive guides, tips, and resources.
            </p>
          </div>

          <Tabs defaultValue="articles" className="w-full">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-1 sm:grid-cols-3 mb-4">
              <TabsTrigger value="articles">Articles & Guides</TabsTrigger>
              <TabsTrigger value="tips">Practical Tips</TabsTrigger>
              <TabsTrigger value="faqs">FAQs & Glossary</TabsTrigger>
            </TabsList>

            <TabsContent value="articles" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {articles.map((article, index) => (
                  <Card key={index} className={`hover:shadow-lg transition-shadow bg-white ${article.featured ? 'border-primary/50' : ''}`}>
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={article.featured ? "default" : "secondary"}>
                          {article.level}
                        </Badge>
                        {article.featured && (
                          <Badge className="bg-yellow-500 text-yellow-900 border-yellow-600">
                            Featured
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl">{article.title}</CardTitle>
                      <CardDescription>{article.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {article.readTime}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tips" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-purple-500 text-purple-900 border-purple-600">
                        Creative
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">Creative Optimization by Format</CardTitle>
                    <CardDescription>Different ad formats require different creative approaches. Display ads should be visually striking, video ads need compelling opening frames, native ads must blend seamlessly with content.</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-500 text-blue-900 border-blue-600">
                        Strategy
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">Frequency Capping Best Practices</CardTitle>
                    <CardDescription>Set frequency caps between 3-5 impressions per user per day for brand awareness campaigns, and 1-2 for direct response campaigns to avoid ad fatigue.</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-green-500 text-green-900 border-green-600">
                        Bidding
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">Bid and CPM Management</CardTitle>
                    <CardDescription>Start with automated bidding, then gradually move to manual bidding as you gather performance data. Monitor CPMs regularly and adjust bids based on performance metrics.</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="faqs" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      What is CPM in programmatic advertising?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">CPM (Cost Per Mille) is the cost advertisers pay for 1,000 ad impressions. It's a key metric in programmatic advertising for measuring the cost efficiency of campaigns.</p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      How does real-time bidding (RTB) work?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">RTB is an auction-based system where advertisers bid on ad inventory in real-time. When a user visits a webpage, an auction occurs in milliseconds, and the highest bidder's ad is displayed.</p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      What are lookalike audiences?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Lookalike audiences are groups of users who share similar characteristics with your existing customers or target audience, helping you expand reach to potentially interested users.</p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      What is contextual targeting?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Contextual targeting places ads on websites or content that's relevant to your product or service, based on keywords, topics, or content themes rather than user behavior.</p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      How do I measure programmatic campaign success?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Key metrics include CTR (Click-Through Rate), conversion rate, CPM, CPC (Cost Per Click), viewability rate, and overall ROAS (Return on Ad Spend).</p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      What's the difference between programmatic guaranteed and open auction?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Programmatic guaranteed involves direct deals with publishers at fixed prices, while open auction is real-time bidding where prices fluctuate based on demand and competition.</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          </div>
        </div>
      </section>

      {/* Want Expert Help */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="font-display text-3xl tracking-tight mb-4">Want Expert Help?</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">Get personalized guidance from our programmatic advertising specialists to maximize your campaign effectiveness</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <Brain className="h-8 w-8 text-primary mb-4 mx-auto" />
                  <h4 className="font-semibold mb-2">10+ Years Experience</h4>
                  <p className="text-sm text-muted-foreground">Our team has managed programmatic campaigns since the inception, understanding every nuance of the ecosystem.</p>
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
                  <p className="text-sm text-muted-foreground">Leverage our direct relationships with DSPs and publishers across India.</p>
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
