import { SharePlanButton, ReversePlanner } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useEffect, useRef } from "react";
import { Radio, Play, Users, TrendingUp, ArrowRight, Check, Target, Zap, BarChart3, Shield, Globe, Clock, Award, MapPin, ArrowLeft, Phone } from "lucide-react";
import toolRadioImage from "@/assets/tool-radio.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

import { AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { DownloadEstimatePdfButton } from "@/components/DownloadEstimatePdfButton";

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Pune", "Hyderabad", "Ahmedabad", "Surat", "Jaipur",
  "Lucknow", "Coimbatore", "Nagpur", "Indore", "Bhopal", "Visakhapatnam", "Kanpur", "Patna", "Kochi",
  "Chandigarh", "Amritsar", "Jamshedpur", "Raipur"
];

// City-station specific rates (10-second rates) and weekly impressions
const cityStationRates: Record<string, Record<string, { rate: number; impressions: number }>> = {
  "Mumbai": {
    "Radio Mirchi": { rate: 900, impressions: 3300000 },
    "Red FM": { rate: 1000, impressions: 2900000 },
    "Radio City": { rate: 850, impressions: 2500000 },
    "Big FM": { rate: 950, impressions: 2600000 },
    "Fever FM": { rate: 800, impressions: 2300000 },
    "Radio One": { rate: 650, impressions: 1800000 },
    "Radio Nasha": { rate: 800, impressions: 1900000 },
    "Ishq FM": { rate: 600, impressions: 1000000 },
    "Vividh Bharati": { rate: 650, impressions: 544000 },
    "FM Rainbow": { rate: 900, impressions: 443000 },
    "FM Gold": { rate: 1000, impressions: 1000000 },
    "Magic FM": { rate: 600, impressions: 0 },
    "Air FM": { rate: 1000, impressions: 0 }
  },
  "Delhi": {
    "Radio Mirchi": { rate: 900, impressions: 4300000 },
    "Red FM": { rate: 900, impressions: 2700000 },
    "Radio City": { rate: 850, impressions: 1800000 },
    "Fever FM": { rate: 750, impressions: 1900000 },
    "Radio One": { rate: 750, impressions: 1000000 },
    "Radio Nasha": { rate: 750, impressions: 0 },
    "Big FM": { rate: 750, impressions: 2200000 },
    "Ishq FM": { rate: 600, impressions: 693000 },
    "Vividh Bharati": { rate: 650, impressions: 0 },
    "FM Rainbow": { rate: 900, impressions: 0 },
    "FM Gold": { rate: 1000, impressions: 1500000 },
    "Punjabi Fever": { rate: 650, impressions: 0 },
    "Air FM": { rate: 1000, impressions: 0 }
  },
  "Bangalore": {
    "Radio Mirchi": { rate: 600, impressions: 1800000 },
    "Red FM": { rate: 600, impressions: 1300000 },
    "Radio City": { rate: 600, impressions: 1700000 },
    "Fever FM": { rate: 500, impressions: 1100000 },
    "Radio One": { rate: 450, impressions: 1000000 },
    "Radio Indigo": { rate: 400, impressions: 0 },
    "Vividh Bharati": { rate: 650, impressions: 0 },
    "FM Rainbow": { rate: 800, impressions: 481000 },
    "Big FM": { rate: 600, impressions: 2400000 },
    "Air FM": { rate: 800, impressions: 0 }
  },
  "Chennai": {
    "Hello FM": { rate: 500, impressions: 1300000 },
    "Suryan FM": { rate: 1000, impressions: 1200000 },
    "Radio Mirchi": { rate: 550, impressions: 945000 },
    "Radio City": { rate: 500, impressions: 670000 },
    "Big FM": { rate: 500, impressions: 601000 },
    "Radio One": { rate: 400, impressions: 357000 },
    "Fever FM": { rate: 350, impressions: 272000 },
    "Red FM": { rate: 650, impressions: 0 },
    "FM Rainbow": { rate: 800, impressions: 351000 },
    "Vividh Bharati": { rate: 650, impressions: 277000 },
    "FM Gold": { rate: 800, impressions: 184000 },
    "Air FM": { rate: 800, impressions: 0 }
  },
  "Hyderabad": {
    "Radio Mirchi": { rate: 650, impressions: 761000 },
    "Red FM": { rate: 700, impressions: 682000 },
    "Radio City": { rate: 1000, impressions: 0 },
    "Big FM": { rate: 450, impressions: 511000 },
    "Fever FM": { rate: 500, impressions: 0 },
    "Vividh Bharati": { rate: 650, impressions: 0 },
    "FM Rainbow": { rate: 700, impressions: 0 },
    "Air FM": { rate: 700, impressions: 0 }
  },
  "Kolkata": {
    "Radio Mirchi": { rate: 600, impressions: 959000 },
    "Red FM": { rate: 600, impressions: 0 },
    "Radio City": { rate: 500, impressions: 0 },
    "Fever FM": { rate: 300, impressions: 398000 },
    "Radio One": { rate: 350, impressions: 330000 },
    "Big FM": { rate: 450, impressions: 0 },
    "Ishq FM": { rate: 550, impressions: 0 },
    "Vividh Bharati": { rate: 600, impressions: 0 },
    "FM Rainbow": { rate: 700, impressions: 0 },
    "FM Gold": { rate: 800, impressions: 260000 },
    "Air FM": { rate: 700, impressions: 0 }
  },
  "Pune": {
    "Radio Mirchi": { rate: 550, impressions: 1600000 },
    "Radio City": { rate: 400, impressions: 1100000 },
    "Red FM": { rate: 400, impressions: 1200000 },
    "Fever FM": { rate: 350, impressions: 647000 },
    "Big FM": { rate: 300, impressions: 518000 },
    "Radio One": { rate: 400, impressions: 0 },
    "Vividh Bharati": { rate: 650, impressions: 758000 },
    "Air FM": { rate: 650, impressions: 211000 }
  },
  "Jaipur": {
    "Radio Mirchi": { rate: 350, impressions: 998000 },
    "Radio City": { rate: 350, impressions: 769000 },
    "Red FM": { rate: 275, impressions: 747000 },
    "MY FM": { rate: 350, impressions: 881000 },
    "FM Tadka": { rate: 350, impressions: 826000 },
    "Vividh Bharati": { rate: 500, impressions: 0 }
  },
  "Lucknow": {
    "Radio Mirchi": { rate: 350, impressions: 737000 },
    "Radio City": { rate: 400, impressions: 479000 },
    "Red FM": { rate: 350, impressions: 468000 },
    "Big FM": { rate: 250, impressions: 233000 },
    "FM Rainbow": { rate: 650, impressions: 438000 },
    "Vividh Bharati": { rate: 500, impressions: 300000 },
    "Fever FM": { rate: 300, impressions: 0 },
    "Air FM": { rate: 650, impressions: 0 }
  },
  "Coimbatore": {
    "Hello FM": { rate: 400, impressions: 0 },
    "Suryan FM": { rate: 500, impressions: 0 },
    "FM Rainbow": { rate: 500, impressions: 0 },
    "Radio Mirchi": { rate: 300, impressions: 0 },
    "Radio City": { rate: 300, impressions: 0 },
    "Red FM": { rate: 300, impressions: 0 },
    "Air FM": { rate: 500, impressions: 0 }
  },
  "Nagpur": {
    "Radio Mirchi": { rate: 300, impressions: 0 },
    "MY FM": { rate: 300, impressions: 565000 },
    "Radio City": { rate: 300, impressions: 495000 },
    "Red FM": { rate: 350, impressions: 0 },
    "Big FM": { rate: 275, impressions: 0 },
    "Vividh Bharati": { rate: 450, impressions: 0 },
    "Air FM": { rate: 450, impressions: 0 }
  },
  "Indore": {
    "Radio Mirchi": { rate: 350, impressions: 0 },
    "MY FM": { rate: 350, impressions: 0 },
    "Red FM": { rate: 325, impressions: 0 },
    "Big FM": { rate: 250, impressions: 0 },
    "Vividh Bharati": { rate: 400, impressions: 0 },
    "Air FM": { rate: 400, impressions: 0 }
  },
  "Bhopal": {
    "Radio Mirchi": { rate: 300, impressions: 353000 },
    "MY FM": { rate: 325, impressions: 273000 },
    "Red FM": { rate: 300, impressions: 0 },
    "Big FM": { rate: 225, impressions: 207000 },
    "Vividh Bharati": { rate: 400, impressions: 0 },
    "Air FM": { rate: 400, impressions: 0 }
  },
  "Visakhapatnam": {
    "Radio Mirchi": { rate: 300, impressions: 0 },
    "Radio City": { rate: 300, impressions: 0 },
    "FM Rainbow": { rate: 500, impressions: 0 },
    "Air FM": { rate: 400, impressions: 0 }
  },
  "Surat": {
    "Radio Mirchi": { rate: 350, impressions: 0 },
    "MY FM": { rate: 325, impressions: 0 },
    "Radio City": { rate: 325, impressions: 0 },
    "Red FM": { rate: 325, impressions: 0 },
    "Big FM": { rate: 325, impressions: 0 },
    "Vividh Bharati": { rate: 550, impressions: 542000 }
  },
  "Kanpur": {
    "Radio Mirchi": { rate: 250, impressions: 0 },
    "Fever FM": { rate: 275, impressions: 0 },
    "Radio City": { rate: 275, impressions: 0 },
    "Red FM": { rate: 250, impressions: 0 },
    "Big FM": { rate: 250, impressions: 0 },
    "FM Rainbow": { rate: 450, impressions: 0 },
    "Vividh Bharati": { rate: 400, impressions: 0 },
    "Air FM": { rate: 450, impressions: 0 }
  },
  "Patna": {
    "Radio Mirchi": { rate: 300, impressions: 0 },
    "Radio City": { rate: 275, impressions: 0 },
    "Red FM": { rate: 275, impressions: 0 },
    "Big FM": { rate: 275, impressions: 0 },
    "FM Rainbow": { rate: 450, impressions: 0 },
    "Vividh Bharati": { rate: 400, impressions: 0 },
    "Air FM": { rate: 400, impressions: 0 }
  },
  "Kochi": {
    "Club FM": { rate: 400, impressions: 0 },
    "Radio Mango": { rate: 400, impressions: 0 },
    "Radio Mirchi": { rate: 350, impressions: 0 },
    "Red FM": { rate: 500, impressions: 0 },
    "FM Rainbow": { rate: 450, impressions: 0 },
    "Air FM": { rate: 450, impressions: 0 }
  },
  "Chandigarh": {
    "Radio Mirchi": { rate: 350, impressions: 0 },
    "MY FM": { rate: 400, impressions: 0 },
    "Red FM": { rate: 350, impressions: 0 },
    "Big FM": { rate: 300, impressions: 0 },
    "FM Rainbow": { rate: 450, impressions: 0 },
    "Vividh Bharati": { rate: 400, impressions: 0 }
  },
  "Amritsar": {
    "Radio Mirchi": { rate: 300, impressions: 0 },
    "MY FM": { rate: 300, impressions: 0 },
    "Red FM": { rate: 300, impressions: 0 },
    "Big FM": { rate: 275, impressions: 0 }
  },
  "Ahmedabad": {
    "Radio Mirchi": { rate: 350, impressions: 761000 },
    "Red FM": { rate: 350, impressions: 348000 },
    "Radio City": { rate: 350, impressions: 303000 },
    "MY FM": { rate: 325, impressions: 459000 },
    "Fever FM": { rate: 350, impressions: 104000 },
    "Vividh Bharati": { rate: 600, impressions: 354000 },
    "Radio One": { rate: 350, impressions: 0 },
    "Air FM": { rate: 600, impressions: 0 }
  },
  "Jamshedpur": {
    "Radio Dhoom": { rate: 225, impressions: 0 },
    "Radio City": { rate: 225, impressions: 0 },
    "Red FM": { rate: 225, impressions: 0 },
    "Big FM": { rate: 225, impressions: 0 },
    "Vividh Bharati": { rate: 350, impressions: 0 },
    "Air FM": { rate: 350, impressions: 0 }
  },
  "Raipur": {
    "FM Tadka": { rate: 300, impressions: 0 },
    "Radio Mirchi": { rate: 300, impressions: 0 },
    "MY FM": { rate: 300, impressions: 0 },
    "Vividh Bharati": { rate: 350, impressions: 0 },
    "Air FM": { rate: 350, impressions: 0 }
  }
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
  "All Ages": 1.5,        // 50% premium - broadest reach is most valuable
  "18-24 Years": 1.3,     // 30% premium for targeting
  "25-34 Years": 1.4,     // 40% premium for targeting
  "35-44 Years": 1.2,     // 20% premium for targeting
  "45-54 Years": 1.1,     // 10% premium for targeting
  "55+ Years": 1.05       // 5% premium for targeting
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

// Calculate station rate and impressions based on city-station data
const getStationRate = (city: string, station: string) => {
  const cityData = cityStationRates[city];
  if (!cityData || !cityData[station]) {
    return { rate: 500, impressions: 0 }; // Default fallback
  }
  return cityData[station];
};

// Calculate total campaign cost
const calculateCampaignCost = (city: string, station: string, slots: number, duration: string, audience: string) => {
  const stationData = getStationRate(city, station);
  const days = durationInDays[duration] || 7;
  const totalSlots = slots * days;
  const modifier = audienceModifiers[audience] || 1.0;
  const isTargeted = audience !== "All Ages";
  
  const baseCost = stationData.rate * totalSlots;
  const totalCost = baseCost * modifier;
  // Use weekly impressions directly from data, scaled by duration for total campaign
  const totalImpressions = stationData.impressions > 0 ? stationData.impressions * (days / 7) : 0;
  
  return {
    cost: totalCost,
    baseCost,
    slotsPerDay: slots,
    totalSlots,
    days,
    modifier,
    isTargeted,
    impressions: totalImpressions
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
    slots: 5
  });
  const [showEstimates, setShowEstimates] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const estimatesRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const [selectedCity, setSelectedCity] = useState("");

  useShareablePlan(formData, setFormData, () => {
    setShowEstimates(true);
    setTimeout(() => {
      estimatesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number
    if (!formData.phone || formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }
    
    setShowEstimates(true);
    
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
              <h1 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
                SmartAds Radio Campaign Planner
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-8">
                Plan optimized radio campaigns in minutes, powered by AI and industry experts.
              </p>
              <Button size="lg" className="gap-2" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Start Planning Your Campaign <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolRadioImage} 
                alt="Radio Planning Tool" 
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Radio Dashboard */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-2xl tracking-tight mb-1">Radio Dashboard</h3>
              <p className="text-sm text-muted-foreground">Live campaign overview</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2" onClick={() => howItWorksRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              <Play className="h-4 w-4" />
              See how it works
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-sm border border-border bg-white">
              <div ref={weeklyReach.ref} className="text-3xl font-bold text-foreground">
                {weeklyReach.count.toFixed(1)}M
              </div>
              <div className="text-sm text-muted-foreground mt-1">Weekly Reach</div>
            </div>
            <div className="p-6 rounded-sm border border-border bg-white">
              <div ref={radioStations.ref} className="text-3xl font-bold text-foreground">
                {Math.round(radioStations.count)}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Radio Stations</div>
            </div>
            <div className="p-6 rounded-sm border border-border bg-white md:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Campaign Progress</span>
                <span ref={campaignProgress.ref} className="text-3xl font-bold text-foreground">
                  {Math.round(campaignProgress.count)}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
                  style={{ width: `${campaignProgress.count}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section ref={howItWorksRef}>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">How It Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Plan your radio campaign in 4 simple steps with AI-powered recommendations and expert validation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Fill the Details", desc: "Enter your contact information to get started with the campaign planning process.", icon: Users },
              { step: 2, title: "Select Location & Stations", desc: "Choose your target city, radio station, and number of slots for your campaign.", icon: MapPin },
              { step: 3, title: "Duration & Audience", desc: "Set campaign duration and target audience demographics for optimized reach.", icon: Clock },
              { step: 4, title: "Submit & Get Estimates", desc: "Submit your requirements and receive instant cost estimates and campaign projections.", icon: Target }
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

      {/* Campaign Calculator */}
      <section ref={formRef}>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="mb-8">
            <h3 className="font-display text-3xl tracking-tight mb-3">Campaign Calculator</h3>
            <p className="text-muted-foreground max-w-2xl">
              Get instant campaign estimates. See projected reach, impressions, and station recommendations for your radio campaign.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="p-6 rounded-sm border border-border bg-white">
            <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
            <p className="text-sm text-muted-foreground mb-6">Enter your details to get started</p>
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
                    <Label htmlFor="phone">Mobile Number *</Label>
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
                          onClick={() => setFormData({ ...formData, slots: Math.max(5, formData.slots - 1) })}
                          disabled={formData.slots <= 5}
                        >
                          -
                        </Button>
                        <Input
                          type="number"
                          min="5"
                          max="20"
                          value={formData.slots}
                          onChange={(e) => setFormData({ ...formData, slots: Math.max(5, parseInt(e.target.value) || 5) })}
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
                      Targeted demographics may increase costs due to premium audience reach.
                    </p>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Get My Campaign Plan
                </Button>
              </form>
          </div>

          {/* Estimates */}
          <div ref={estimatesRef} className="p-6 rounded-sm border border-border bg-white">
            <h3 className="font-semibold text-lg mb-2">Campaign Estimates</h3>
            <p className="text-sm text-muted-foreground mb-6">
              {showEstimates ? "Based on your campaign parameters" : "Submit the form to see your campaign estimates"}
            </p>
              {showEstimates ? (
                <div className="space-y-6">
                  {formData.targetCity && formData.radioStation && formData.duration ? (
                    (() => {
                      const costData = calculateCampaignCost(formData.targetCity, formData.radioStation, formData.slots, formData.duration, formData.audience);
                      return (
                        <>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-sm border border-border bg-blue-50">
                              <div className="text-sm text-muted-foreground">Estimated Cost</div>
                              <div className="text-2xl font-bold text-foreground mt-1">
                                ₹{(costData.cost / 1000).toFixed(0)}K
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
                            {costData.impressions > 0 && (
                              <div className="p-4 rounded-sm border border-border bg-blue-50">
                                <div className="text-sm text-muted-foreground">Total Campaign Impressions</div>
                                <div className="text-2xl font-bold text-foreground mt-1">
                                  {costData.impressions >= 1000000 
                                    ? `${(costData.impressions / 1000000).toFixed(1)}M` 
                                    : `${(costData.impressions / 1000).toFixed(0)}K`}
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="p-4 rounded-sm border border-border bg-card">
                            <div className="text-sm text-muted-foreground font-medium mb-2">Selected Station & City</div>
                            <div className="text-foreground">
                              {formData.radioStation} - {formData.targetCity}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Estimated cost: ₹{(costData.cost / 1000).toFixed(0)}K
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                            <DownloadEstimatePdfButton
                              toolType="radio"
                              formData={{
                                ...formData,
                                budget: costData.cost
                              }}
                              estimates={{
                                radioEstimatedReach: costData.impressions,
                                totalSlots: costData.totalSlots
                              }}
                              buttonText="Download PDF"
                              size="lg"
                              className="flex-1"
                            />
                            <SharePlanButton formData={formData} />
                            <div className="col-span-full w-full basis-full"><ReversePlanner cost={costData.cost} metric={costData.impressions} metricLabel="Impressions" /></div>
                            <a href="tel:9004001000" className="flex-1">
                              <Button className="w-full" variant="outline">
                                Call 9004001000 for Detailed Plan
                              </Button>
                            </a>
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
                  
                  <div className="p-4 rounded-sm border border-red-200 bg-red-50">
                    <p className="text-xs text-red-800">
                      <span className="font-medium text-red-900">Note:</span> These rates are approximate estimates and may vary based on specific factors including location, time slots, seasonality, and current market conditions. For accurate rate quotations and exclusive offers, please contact our media experts directly.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-center">
                  <div className="text-muted-foreground">
                    <Radio className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Fill out the form to generate estimates</p>
                  </div>
                </div>
              )}
          </div>
        </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="text-center mb-6">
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
              <div key={index} className="p-6 rounded-sm border border-border bg-white">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                <div className="text-sm font-medium text-primary">{item.stat}</div>
              </div>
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

      {/* Expert Help Section */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="text-center mb-6">
            <h3 className="font-display text-3xl tracking-tight mb-4">Want Expert Help?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get personalized guidance from our radio advertising specialists to maximize your campaign effectiveness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className="group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6 text-center">
                <Award className="h-8 w-8 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">10+ Years Radio Experience</h4>
                <p className="text-sm text-muted-foreground">Our team has managed radio campaigns across India, understanding every nuance of the medium.</p>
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
                <p className="text-sm text-muted-foreground">Leverage our direct relationships with radio stations across India for better rates.</p>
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
                    Get personalized consultation from our radio advertising specialists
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
