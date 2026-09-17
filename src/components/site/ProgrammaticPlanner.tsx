import { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { Target, BarChart3, Zap, Check, HelpCircle, Calendar, Brain, Clock, Monitor, Volume2, FileText, ArrowLeft, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  PROGRAMMATIC_RATE_CARD,
  MediaType,
  AudienceSegment,
  Gender,
  AgeGroup,
  getBaseRate,
  getGenderModifier,
  getAgeModifier,
  getSeasonalModifier
} from "@/lib/programmaticRates";

const channels = Object.entries(PROGRAMMATIC_RATE_CARD.base_rates).map(([key, value]) => ({
  id: key as MediaType,
  name: key.charAt(0).toUpperCase() + key.slice(1),
  icon: key === 'display' ? Monitor : key === 'video' ? Play : key === 'native' ? FileText : Volume2,
  description: key === 'display' ? "Banner and rich media ads" : 
              key === 'video' ? "Video advertising across platforms" :
              key === 'native' ? "Seamlessly integrated content" :
              "Digital audio and podcast ads"
}));

const interests = PROGRAMMATIC_RATE_CARD.performance_benchmarks.interest_categories;

const audienceSegments = Object.keys(PROGRAMMATIC_RATE_CARD.base_rates.display) as AudienceSegment[];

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
  seasonalModifier: ReturnType<typeof getSeasonalModifier>;
}

export function ProgrammaticPlanner() {
  const [formData, setFormData] = useState({
    selectedChannels: [] as MediaType[],
    startDate: "",
    endDate: "",
    budget: [500000],
    ageGroup: "" as AgeGroup | '',
    gender: "" as Gender | '',
    interests: [] as string[],
    contextualKeywords: "",
    audienceSegments: [] as AudienceSegment[],
    frequencyCapping: false
  });

  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<CampaignEstimates | null>(null);

  const handleChannelToggle = (channelId: MediaType) => {
    setFormData(prev => ({
      ...prev,
      selectedChannels: prev.selectedChannels.includes(channelId)
        ? prev.selectedChannels.filter(c => c !== channelId)
        : [...prev.selectedChannels, channelId]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSegmentToggle = (segment: AudienceSegment) => {
    setFormData(prev => ({
      ...prev,
      audienceSegments: prev.audienceSegments.includes(segment)
        ? prev.audienceSegments.filter(s => s !== segment)
        : [...prev.audienceSegments, segment]
    }));
  };

  // Calculate campaign estimates using the rate card logic
  const calculateEstimates = useMemo(() => {
    if (formData.selectedChannels.length === 0 || formData.audienceSegments.length === 0) {
      return null;
    }

    const totalBudget = formData.budget[0];
    const seasonalModifier = getSeasonalModifier();
    
    const estimates: CampaignEstimates = {
      totalImpressions: 0,
      totalReach: 0,
      avgCPM: 0,
      channelBreakdown: [],
      estimatedCTR: 0.5,
      totalClicks: 0,
      totalConversions: 0,
      seasonalModifier
    };

    // Channel weights for budget distribution (only used when multiple channels selected)
    const channelWeights: Record<MediaType, number> = {
      display: 0.4,
      video: 0.3,
      native: 0.2,
      audio: 0.1
    };
    
    // If only one channel is selected, use full budget
    const useFullBudget = formData.selectedChannels.length === 1;

    let totalWeightedCPM = 0;
    let totalWeightedReach = 0;
    let totalCTR = 0;
    let totalConversionRate = 0;
    let totalWeight = 0;

    formData.selectedChannels.forEach((channel) => {
      // Use only the first selected audience segment for calculation
      const segment = formData.audienceSegments[0];
      if (segment) {
        const baseRate = getBaseRate(channel, segment);
        if (baseRate) {
          // Apply targeting modifiers
          const genderModifier = formData.gender && formData.gender !== 'all' 
            ? getGenderModifier(formData.gender as Gender) 
            : 1;
            
          const ageModifier = formData.ageGroup
            ? getAgeModifier(formData.ageGroup)
            : 1;

          // Apply seasonal modifier
          const adjustedCPM = baseRate.cpm * genderModifier * ageModifier * seasonalModifier.cpm;
          const adjustedReach = baseRate.reach * genderModifier * ageModifier * seasonalModifier.reach;
          const adjustedCVR = (baseRate.conversion_rate || 2.5) * seasonalModifier.cvr;
          const weight = useFullBudget ? 1.0 : (channelWeights[channel] || 0.1);
          
          // Calculate channel-specific metrics
          const channelCPM = adjustedCPM;
          const channelReach = adjustedReach;
          const channelCTR = baseRate.ctr || PROGRAMMATIC_RATE_CARD.performance_benchmarks.average_ctr[channel] || 0.1;
          const channelConversionRate = adjustedCVR;
          
          // Update totals
          totalWeightedCPM += channelCPM * weight;
          totalWeightedReach += channelReach * weight;
          totalCTR += channelCTR * weight;
          totalConversionRate += channelConversionRate * weight;
          totalWeight += weight;
          
          // Calculate channel budget allocation
          const channelBudget = totalBudget * weight;
          const channelImpressions = (channelBudget * 1000) / channelCPM;
          const channelClicks = channelImpressions * (channelCTR / 100);
          const channelConversions = channelClicks * (channelConversionRate / 100);
          
          // Add to channel breakdown
          estimates.channelBreakdown.push({
            channel,
            cpm: parseFloat(channelCPM.toFixed(2)),
            impressions: Math.round(channelImpressions),
            reach: Math.round(Math.min(channelReach, channelImpressions)),
            percentage: Math.round(weight * 100),
            ctr: parseFloat(channelCTR.toFixed(2)),
            conversionRate: parseFloat(channelConversionRate.toFixed(2)),
            estimatedClicks: Math.round(channelClicks),
            estimatedConversions: Math.round(channelConversions)
          });
        }
      }
    });

    // Calculate final metrics
    const avgCPM = totalWeight > 0 ? totalWeightedCPM / totalWeight : 0;
    const avgReach = totalWeight > 0 ? totalWeightedReach / totalWeight : 0;
    const avgCTR = totalWeight > 0 ? totalCTR / totalWeight : 0;
    const avgConversionRate = totalWeight > 0 ? totalConversionRate / totalWeight : 0;
    
    // FORCE budget-derived impressions - this is the key metric
    const totalImpressions = avgCPM > 0 ? (totalBudget * 1000) / avgCPM : 0;
    
    // Calculate estimated reach (unique users) - should be capped by budget-derived impressions
    const estimatedReach = Math.min(avgReach, totalImpressions);
    
    // Calculate total clicks and conversions based on actual impressions
    const totalClicks = totalImpressions * (avgCTR / 100);
    const totalConversions = totalClicks * (avgConversionRate / 100);
    
    // Update estimates
    estimates.totalImpressions = Math.round(totalImpressions);
    estimates.totalReach = Math.round(estimatedReach);
    estimates.avgCPM = parseFloat(avgCPM.toFixed(2));
    estimates.estimatedCTR = parseFloat(avgCTR.toFixed(2));
    estimates.totalClicks = Math.round(totalClicks);
    estimates.totalConversions = Math.round(totalConversions);

    // Adjust CTR based on targeting parameters
    if (formData.gender === 'female') {
      estimates.estimatedCTR += 0.2;
    }
    if (formData.audienceSegments.includes('Business decision makers')) {
      estimates.estimatedCTR -= 0.1;
    }
    if (formData.audienceSegments.includes('Young adults (18-34)')) {
      estimates.estimatedCTR += 0.3;
    }

    // Ensure CTR is within reasonable bounds
    estimates.estimatedCTR = Math.max(0.3, Math.min(3.0, estimates.estimatedCTR));

    return estimates;
  }, [
    formData.selectedChannels, 
    formData.audienceSegments, 
    formData.budget, 
    formData.gender, 
    formData.ageGroup
  ]);

  const handleGeneratePlan = () => {
    // Clear previous results to ensure fresh calculation
    setResults(null);
    setShowResults(false);
    
    // Force re-calculation by updating the calculation
    setTimeout(() => {
      if (calculateEstimates) {
        setResults(calculateEstimates);
        setShowResults(true);
      }
    }, 100);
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
      <section className="relative overflow-hidden border-b border-border bg-blue-50">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "radial-gradient(600px 300px at 15% 20%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)"
        }} />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24">
          <div className="text-center">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">AI-Powered</Badge>
            <h1 className="font-display text-5xl md:text-7xl tracking-tight text-foreground mb-6">
              Programmatic Media Planning
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Plan smarter, reach wider—Optimize your omnichannel campaigns with data-driven insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white" onClick={() => document.getElementById('campaign-config')?.scrollIntoView({ behavior: 'smooth' })}>
                Start Your Programmatic Plan
              </Button>
              <Button size="lg" variant="outline">
                View Sample Report
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <Card className="border-primary/20 bg-white">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Smart Targeting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">AI-driven audience optimization</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-white">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Live performance insights</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-white">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Instant Planning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Get plans in minutes</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Campaign Configuration Section */}
      <section id="campaign-config" className="mx-auto max-w-7xl px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl tracking-tight text-foreground mb-4">
            Design Your Programmatic Campaign
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Configure your campaign parameters for AI-powered optimization and forecasting.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto bg-white">
          <CardHeader>
            <CardTitle>Campaign Configuration</CardTitle>
            <CardDescription>Set up your programmatic advertising campaign parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Channel Selection */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Select Channels *</Label>
              <div className="grid md:grid-cols-2 gap-4">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const isSelected = formData.selectedChannels.includes(channel.id);
                  return (
                    <div
                      key={channel.id}
                      onClick={() => handleChannelToggle(channel.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{channel.name}</h3>
                          <p className="text-sm text-muted-foreground">{channel.description}</p>
                        </div>
                        {isSelected && (
                          <Check className="h-5 w-5 text-primary" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Date Selection */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="startDate" className="text-base font-semibold mb-2 block">
                  Campaign Start Date *
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="startDate"
                    type="date"
                    className="pl-10"
                    value={formData.startDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="endDate" className="text-base font-semibold mb-2 block">
                  Campaign End Date *
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="endDate"
                    type="date"
                    className="pl-10"
                    value={formData.endDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                  />
                </div>
              </div>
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

            <Separator />

            {/* Audience Targeting */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Audience Targeting</Label>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="ageGroup" className="mb-2 block">Age Group</Label>
                  <Select value={formData.ageGroup} onValueChange={(value: AgeGroup) => setFormData(prev => ({ ...prev, ageGroup: value }))}>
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
                  <Label htmlFor="gender" className="mb-2 block">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value: Gender) => setFormData(prev => ({ ...prev, gender: value }))}>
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
              <Label className="text-base font-semibold mb-4 block">Interests & Behaviors</Label>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => {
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
              <Label htmlFor="contextualKeywords" className="text-base font-semibold mb-2 block">
                Contextual Keywords (optional)
              </Label>
              <Textarea
                id="contextualKeywords"
                placeholder="e.g., finance, investment, banking"
                value={formData.contextualKeywords}
                onChange={(e) => setFormData(prev => ({ ...prev, contextualKeywords: e.target.value }))}
                rows={3}
              />
            </div>

            {/* Pre-defined Audience Segments */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Pre-defined Audience Segments *</Label>
              <div className="space-y-2">
                {audienceSegments.map((segment) => (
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

            {/* Frequency Capping */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="frequencyCapping"
                checked={formData.frequencyCapping}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, frequencyCapping: checked as boolean }))}
              />
              <Label htmlFor="frequencyCapping" className="cursor-pointer">
                Enable Frequency Capping
              </Label>
            </div>

            {/* Generate Button */}
            <Button
              size="lg"
              className="w-full bg-red-600 hover:bg-red-700 text-white"
              onClick={handleGeneratePlan}
              disabled={formData.selectedChannels.length === 0 || formData.audienceSegments.length === 0}
            >
              <Brain className="h-4 w-4 mr-2" />
              Generate AI-Powered Plan
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        {showResults && results && (
          <Card className="max-w-4xl mx-auto mt-8 bg-white">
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
              <div className="grid md:grid-cols-3 gap-6 mb-8">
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
                    ₹{results.avgCPM}
                  </div>
                  <div className="text-sm text-muted-foreground">Average CPM</div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {results.estimatedCTR}%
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
                        <div className="font-medium">₹{channel.cpm}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Impressions</div>
                        <div className="font-medium">{formatNumber(channel.impressions)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">CTR</div>
                        <div className="font-medium">{channel.ctr}%</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Conversions</div>
                        <div className="font-medium">{formatNumber(channel.estimatedConversions)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Seasonal Adjustment:</strong> {results.seasonalModifier.name} - {results.seasonalModifier.notes}
                </p>
              </div>

              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  <strong>Note:</strong> These estimates are based on industry benchmarks and historical data. Actual performance may vary based on market conditions, creative quality, and campaign execution.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Education Hub Section */}
      <section className="bg-blue-50 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl tracking-tight text-foreground mb-4">
              Programmatic Advertising Education Hub
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master programmatic advertising with our comprehensive guides, tips, and resources.
            </p>
          </div>

          <Tabs defaultValue="articles" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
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
      </section>

      {/* Back Button */}
      <div className="mx-auto max-w-7xl px-4 py-8 text-center">
        <Link to="/">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to All Tools
          </Button>
        </Link>
      </div>
    </div>
  );
}
