import { SharePlanButton, ReversePlanner } from "@/components/site/PlanTools";
import { useShareablePlan } from "@/lib/sharePlan";
import { useState, useEffect, useRef } from "react";
import { Monitor, TrendingUp, ArrowRight, ArrowLeft, ChevronRight, Target, BarChart3, Globe, Smartphone, Clock, Award, MapPin, Train, Building2, AlertCircle, User, Phone, Check } from "lucide-react";
import toolDoohImage from "@/assets/tool-dooh.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { DownloadEstimatePdfButton } from "@/components/DownloadEstimatePdfButton";

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Lucknow"
];

const venueTypes = [
  "Shopping Mall", "Airport", "Metro Station", "Corporate Park", "Hospital", "Gym/Fitness Center", "Restaurant/Cafe", "Gas Station", "Highway Billboard", "University Campus"
];

const allScreenTypes = [
  "LED Billboard", "LCD Panel", "Interactive Kiosk", "Video Wall", "Transit Display", "Elevator Screen", "Digital Poster",
  "Unipole LED Screens", "Gantries with LED Panels", "Toll Plaza LED Screens"
];

const venueScreenTypes: Record<string, string[]> = {
  "Shopping Mall": ["LED Billboard", "LCD Panel", "Interactive Kiosk", "Video Wall", "Digital Poster", "Elevator Screen"],
  "Airport": ["LED Billboard", "LCD Panel", "Interactive Kiosk", "Video Wall", "Transit Display", "Digital Poster", "Elevator Screen"],
  "Metro Station": ["LED Billboard", "LCD Panel", "Interactive Kiosk", "Transit Display", "Digital Poster"],
  "Corporate Park": ["LCD Panel", "Video Wall", "Digital Poster", "Elevator Screen", "Interactive Kiosk"],
  "Hospital": ["LCD Panel", "Digital Poster", "Elevator Screen", "Interactive Kiosk"],
  "Gym/Fitness Center": ["LCD Panel", "Digital Poster", "Video Wall"],
  "Restaurant/Cafe": ["LCD Panel", "Digital Poster"],
  "Gas Station": ["LED Billboard", "LCD Panel", "Digital Poster", "Transit Display"],
  "Highway Billboard": ["LED Billboard", "Unipole LED Screens", "Gantries with LED Panels", "Toll Plaza LED Screens"],
  "University Campus": ["LCD Panel", "Interactive Kiosk", "Video Wall", "Digital Poster"]
};

const screenSizes = [
  "Small", "Medium", "Large", "Jumbo"
];

const durations = [
  "1 Week", "2 Weeks", "1 Month", "3 Months", "6 Months", "1 Year"
];

const budgetRanges = [
  "₹50K - ₹1L", "₹1L - ₹5L", "₹5L - ₹10L", "₹10L - ₹25L", "₹25L+"
];

const campaignObjectives = [
  "Brand Awareness", "Product Launch", "Local Promotion", "Event Marketing", "Sales Drive", "App Download"
];

const targetAudiences = [
  "18-25 years", "26-35 years", "36-45 years", "46+ years", "Families", "Professionals", "Students", "Shoppers"
];

const DOOH_RATE_DATA = {
  venue_rates: {
    shopping_malls: {
      mumbai: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 8000, weekly_rate_inr: 50000, monthly_rate_inr: 180000 },
          "55_65_inch": { daily_rate_inr: 12000, weekly_rate_inr: 75000, monthly_rate_inr: 270000 },
          "75_plus_inch": { daily_rate_inr: 18000, weekly_rate_inr: 110000, monthly_rate_inr: 400000 },
          led_wall: { daily_rate_inr: 35000, weekly_rate_inr: 220000, monthly_rate_inr: 800000 },
          footfall_per_day: 25000
        },
        regular_malls: {
          "32_43_inch": { daily_rate_inr: 5000, weekly_rate_inr: 32000, monthly_rate_inr: 115000 },
          "55_65_inch": { daily_rate_inr: 7500, weekly_rate_inr: 48000, monthly_rate_inr: 170000 },
          footfall_per_day: 15000
        }
      },
      delhi: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 7500, weekly_rate_inr: 47000, monthly_rate_inr: 170000 },
          "55_65_inch": { daily_rate_inr: 11000, weekly_rate_inr: 70000, monthly_rate_inr: 250000 },
          footfall_per_day: 22000
        }
      },
      bangalore: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 6500, weekly_rate_inr: 45000, monthly_rate_inr: 160000 },
          "55_65_inch": { daily_rate_inr: 9300, weekly_rate_inr: 65000, monthly_rate_inr: 230000 },
          footfall_per_day: 20000
        }
      },
      chennai: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 5500, weekly_rate_inr: 38000, monthly_rate_inr: 135000 },
          "55_65_inch": { daily_rate_inr: 8000, weekly_rate_inr: 55000, monthly_rate_inr: 195000 },
          footfall_per_day: 18000
        }
      },
      kolkata: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 5000, weekly_rate_inr: 35000, monthly_rate_inr: 125000 },
          "55_65_inch": { daily_rate_inr: 7200, weekly_rate_inr: 50000, monthly_rate_inr: 180000 },
          footfall_per_day: 16000
        }
      },
      hyderabad: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 5800, weekly_rate_inr: 40000, monthly_rate_inr: 145000 },
          "55_65_inch": { daily_rate_inr: 8300, weekly_rate_inr: 58000, monthly_rate_inr: 205000 },
          footfall_per_day: 19000
        }
      },
      pune: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 5200, weekly_rate_inr: 36000, monthly_rate_inr: 130000 },
          "55_65_inch": { daily_rate_inr: 7500, weekly_rate_inr: 52000, monthly_rate_inr: 185000 },
          footfall_per_day: 17000
        }
      },
      ahmedabad: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 4600, weekly_rate_inr: 32000, monthly_rate_inr: 115000 },
          "55_65_inch": { daily_rate_inr: 7000, weekly_rate_inr: 48000, monthly_rate_inr: 170000 },
          footfall_per_day: 15000
        }
      },
      jaipur: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 3600, weekly_rate_inr: 25000, monthly_rate_inr: 90000 },
          "55_65_inch": { daily_rate_inr: 5500, weekly_rate_inr: 38000, monthly_rate_inr: 135000 },
          footfall_per_day: 12000
        }
      },
      lucknow: {
        premium_malls: {
          "32_43_inch": { daily_rate_inr: 3200, weekly_rate_inr: 22000, monthly_rate_inr: 80000 },
          "55_65_inch": { daily_rate_inr: 5000, weekly_rate_inr: 35000, monthly_rate_inr: 125000 },
          footfall_per_day: 10000
        }
      }
    },

    airports: {
      mumbai: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 22000, weekly_rate_inr: 150000, monthly_rate_inr: 550000 },
          led_wall: { daily_rate_inr: 50000, weekly_rate_inr: 350000, monthly_rate_inr: 1200000 },
          footfall_per_day: 70000
        },
        international: {
          "55_65_inch": { daily_rate_inr: 36000, weekly_rate_inr: 250000, monthly_rate_inr: 900000 },
          led_wall: { daily_rate_inr: 80000, weekly_rate_inr: 550000, monthly_rate_inr: 2000000 },
          footfall_per_day: 40000
        }
      },
      delhi: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 19500, weekly_rate_inr: 135000, monthly_rate_inr: 480000 },
          led_wall: { daily_rate_inr: 46000, weekly_rate_inr: 320000, monthly_rate_inr: 1150000 },
          footfall_per_day: 80000
        },
        international: {
          "55_65_inch": { daily_rate_inr: 32000, weekly_rate_inr: 220000, monthly_rate_inr: 800000 },
          footfall_per_day: 45000
        }
      },
      bangalore: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 17500, weekly_rate_inr: 120000, monthly_rate_inr: 430000 },
          footfall_per_day: 60000
        }
      },
      chennai: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 13000, weekly_rate_inr: 90000, monthly_rate_inr: 320000 },
          led_wall: { daily_rate_inr: 29000, weekly_rate_inr: 200000, monthly_rate_inr: 720000 },
          footfall_per_day: 45000
        }
      },
      kolkata: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 12000, weekly_rate_inr: 85000, monthly_rate_inr: 300000 },
          led_wall: { daily_rate_inr: 26000, weekly_rate_inr: 180000, monthly_rate_inr: 650000 },
          footfall_per_day: 40000
        }
      },
      hyderabad: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 13500, weekly_rate_inr: 95000, monthly_rate_inr: 340000 },
          led_wall: { daily_rate_inr: 30000, weekly_rate_inr: 210000, monthly_rate_inr: 750000 },
          footfall_per_day: 50000
        }
      },
      pune: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 11000, weekly_rate_inr: 75000, monthly_rate_inr: 270000 },
          led_wall: { daily_rate_inr: 23000, weekly_rate_inr: 160000, monthly_rate_inr: 570000 },
          footfall_per_day: 35000
        }
      },
      ahmedabad: {
        domestic: {
          "55_65_inch": { daily_rate_inr: 10000, weekly_rate_inr: 70000, monthly_rate_inr: 250000 },
          led_wall: { daily_rate_inr: 21500, weekly_rate_inr: 150000, monthly_rate_inr: 540000 },
          footfall_per_day: 30000
        }
      }
    },

    metro_stations: {
      mumbai: {
        premium_stations: {
          "55_65_inch": { daily_rate_inr: 8200, weekly_rate_inr: 57000, monthly_rate_inr: 205000 },
          "32_43_inch": { daily_rate_inr: 5500, weekly_rate_inr: 38000, monthly_rate_inr: 135000 },
          footfall_per_day: 40000
        }
      },
      delhi: {
        premium_stations: {
          "55_65_inch": { daily_rate_inr: 7200, weekly_rate_inr: 50000, monthly_rate_inr: 180000 },
          "32_43_inch": { daily_rate_inr: 5000, weekly_rate_inr: 35000, monthly_rate_inr: 125000 },
          footfall_per_day: 50000
        }
      },
      bangalore: {
        premium_stations: {
          "55_65_inch": { daily_rate_inr: 6500, weekly_rate_inr: 45000, monthly_rate_inr: 160000 },
          footfall_per_day: 35000
        }
      },
      chennai: {
        premium_stations: {
          "55_65_inch": { daily_rate_inr: 5800, weekly_rate_inr: 40000, monthly_rate_inr: 145000 },
          footfall_per_day: 30000
        }
      },
      hyderabad: {
        premium_stations: {
          "55_65_inch": { daily_rate_inr: 6000, weekly_rate_inr: 42000, monthly_rate_inr: 150000 },
          footfall_per_day: 32000
        }
      },
      kolkata: {
        premium_stations: {
          "55_65_inch": { daily_rate_inr: 5500, weekly_rate_inr: 38000, monthly_rate_inr: 135000 },
          footfall_per_day: 35000
        }
      },
      pune: {
        premium_stations: {
          "32_43_inch": { daily_rate_inr: 4000, weekly_rate_inr: 28000, monthly_rate_inr: 100000 },
          "55_65_inch": { daily_rate_inr: 5800, weekly_rate_inr: 40000, monthly_rate_inr: 145000 },
          footfall_per_day: 25000
        }
      },
      ahmedabad: {
        premium_stations: {
          "32_43_inch": { daily_rate_inr: 3600, weekly_rate_inr: 25000, monthly_rate_inr: 90000 },
          "55_65_inch": { daily_rate_inr: 5000, weekly_rate_inr: 35000, monthly_rate_inr: 125000 },
          footfall_per_day: 22000
        }
      },
      jaipur: {
        premium_stations: {
          "32_43_inch": { daily_rate_inr: 3000, weekly_rate_inr: 20000, monthly_rate_inr: 72000 },
          "55_65_inch": { daily_rate_inr: 4000, weekly_rate_inr: 28000, monthly_rate_inr: 100000 },
          footfall_per_day: 18000
        }
      },
      lucknow: {
        premium_stations: {
          "32_43_inch": { daily_rate_inr: 2600, weekly_rate_inr: 18000, monthly_rate_inr: 65000 },
          "55_65_inch": { daily_rate_inr: 3600, weekly_rate_inr: 25000, monthly_rate_inr: 90000 },
          footfall_per_day: 15000
        }
      }
    },

    corporate_parks: {
      mumbai: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 7200, weekly_rate_inr: 50000, monthly_rate_inr: 180000 },
          footfall_per_day: 15000
        }
      },
      delhi: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 7000, weekly_rate_inr: 48000, monthly_rate_inr: 170000 },
          footfall_per_day: 18000
        }
      },
      bangalore: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 6500, weekly_rate_inr: 45000, monthly_rate_inr: 160000 },
          footfall_per_day: 20000
        }
      },
      pune: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 5000, weekly_rate_inr: 35000, monthly_rate_inr: 125000 },
          footfall_per_day: 12000
        }
      },
      hyderabad: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 5500, weekly_rate_inr: 38000, monthly_rate_inr: 135000 },
          footfall_per_day: 14000
        }
      },
      chennai: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 5200, weekly_rate_inr: 36000, monthly_rate_inr: 130000 },
          footfall_per_day: 13000
        }
      },
      kolkata: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 4600, weekly_rate_inr: 32000, monthly_rate_inr: 115000 },
          footfall_per_day: 10000
        }
      },
      ahmedabad: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 4000, weekly_rate_inr: 28000, monthly_rate_inr: 100000 },
          footfall_per_day: 8500
        }
      },
      jaipur: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 3100, weekly_rate_inr: 22000, monthly_rate_inr: 78000 },
          footfall_per_day: 6000
        }
      },
      lucknow: {
        premium_parks: {
          "55_65_inch": { daily_rate_inr: 2800, weekly_rate_inr: 20000, monthly_rate_inr: 72000 },
          footfall_per_day: 5500
        }
      }
    },

    hospitals: {
      mumbai: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 2600, weekly_rate_inr: 18000, monthly_rate_inr: 65000 },
          "55_65_inch": { daily_rate_inr: 4000, weekly_rate_inr: 28000, monthly_rate_inr: 100000 },
          footfall_per_day: 8000
        }
      },
      delhi: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 2500, weekly_rate_inr: 17000, monthly_rate_inr: 60000 },
          "55_65_inch": { daily_rate_inr: 3800, weekly_rate_inr: 26000, monthly_rate_inr: 95000 },
          footfall_per_day: 7500
        }
      },
      bangalore: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 2200, weekly_rate_inr: 15000, monthly_rate_inr: 55000 },
          "55_65_inch": { daily_rate_inr: 3500, weekly_rate_inr: 24000, monthly_rate_inr: 85000 },
          footfall_per_day: 7000
        }
      },
      chennai: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 2000, weekly_rate_inr: 14000, monthly_rate_inr: 50000 },
          "55_65_inch": { daily_rate_inr: 3200, weekly_rate_inr: 22000, monthly_rate_inr: 80000 },
          footfall_per_day: 6500
        }
      },
      kolkata: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 1900, weekly_rate_inr: 13000, monthly_rate_inr: 48000 },
          "55_65_inch": { daily_rate_inr: 3000, weekly_rate_inr: 21000, monthly_rate_inr: 75000 },
          footfall_per_day: 6000
        }
      },
      hyderabad: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 2100, weekly_rate_inr: 14500, monthly_rate_inr: 52000 },
          "55_65_inch": { daily_rate_inr: 3300, weekly_rate_inr: 23000, monthly_rate_inr: 82000 },
          footfall_per_day: 6800
        }
      },
      pune: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 1700, weekly_rate_inr: 12000, monthly_rate_inr: 43000 },
          "55_65_inch": { daily_rate_inr: 2700, weekly_rate_inr: 19000, monthly_rate_inr: 68000 },
          footfall_per_day: 5500
        }
      },
      ahmedabad: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 1600, weekly_rate_inr: 11500, monthly_rate_inr: 41000 },
          "55_65_inch": { daily_rate_inr: 2600, weekly_rate_inr: 18500, monthly_rate_inr: 66000 },
          footfall_per_day: 5200
        }
      },
      jaipur: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 1300, weekly_rate_inr: 9000, monthly_rate_inr: 32000 },
          "55_65_inch": { daily_rate_inr: 2000, weekly_rate_inr: 14000, monthly_rate_inr: 50000 },
          footfall_per_day: 4000
        }
      },
      lucknow: {
        premium_hospitals: {
          "32_43_inch": { daily_rate_inr: 1200, weekly_rate_inr: 8500, monthly_rate_inr: 30000 },
          "55_65_inch": { daily_rate_inr: 1900, weekly_rate_inr: 13500, monthly_rate_inr: 48000 },
          footfall_per_day: 3800
        }
      }
    },

    gyms_fitness_centers: {
      mumbai: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1800, weekly_rate_inr: 12000, monthly_rate_inr: 45000 },
          footfall_per_day: 500
        }
      },
      delhi: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1600, weekly_rate_inr: 11000, monthly_rate_inr: 40000 },
          footfall_per_day: 450
        }
      },
      bangalore: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1400, weekly_rate_inr: 10000, monthly_rate_inr: 35000 },
          footfall_per_day: 400
        }
      },
      chennai: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1300, weekly_rate_inr: 9000, monthly_rate_inr: 32000 },
          footfall_per_day: 380
        }
      },
      kolkata: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1200, weekly_rate_inr: 8500, monthly_rate_inr: 30000 },
          footfall_per_day: 350
        }
      },
      hyderabad: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1350, weekly_rate_inr: 9500, monthly_rate_inr: 34000 },
          footfall_per_day: 390
        }
      },
      pune: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1100, weekly_rate_inr: 8000, monthly_rate_inr: 28000 },
          footfall_per_day: 320
        }
      },
      ahmedabad: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 1000, weekly_rate_inr: 7500, monthly_rate_inr: 26000 },
          footfall_per_day: 300
        }
      },
      jaipur: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 850, weekly_rate_inr: 6000, monthly_rate_inr: 21000 },
          footfall_per_day: 250
        }
      },
      lucknow: {
        premium_gyms: {
          "32_43_inch": { daily_rate_inr: 750, weekly_rate_inr: 5500, monthly_rate_inr: 19000 },
          footfall_per_day: 220
        }
      }
    },

    restaurants_cafes: {
      mumbai: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 1300, weekly_rate_inr: 9000, monthly_rate_inr: 32000 },
          footfall_per_day: 300
        }
      },
      delhi: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 1200, weekly_rate_inr: 8500, monthly_rate_inr: 30000 },
          footfall_per_day: 280
        }
      },
      bangalore: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 1100, weekly_rate_inr: 7500, monthly_rate_inr: 27000 },
          footfall_per_day: 250
        }
      },
      chennai: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 1000, weekly_rate_inr: 7000, monthly_rate_inr: 25000 },
          footfall_per_day: 230
        }
      },
      kolkata: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 900, weekly_rate_inr: 6500, monthly_rate_inr: 23000 },
          footfall_per_day: 200
        }
      },
      hyderabad: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 1050, weekly_rate_inr: 7200, monthly_rate_inr: 26000 },
          footfall_per_day: 240
        }
      },
      pune: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 850, weekly_rate_inr: 6000, monthly_rate_inr: 21000 },
          footfall_per_day: 180
        }
      },
      ahmedabad: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 750, weekly_rate_inr: 5500, monthly_rate_inr: 19000 },
          footfall_per_day: 160
        }
      },
      jaipur: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 650, weekly_rate_inr: 4500, monthly_rate_inr: 16000 },
          footfall_per_day: 120
        }
      },
      lucknow: {
        premium_restaurants: {
          "32_43_inch": { daily_rate_inr: 550, weekly_rate_inr: 4000, monthly_rate_inr: 14000 },
          footfall_per_day: 100
        }
      }
    },

    gas_stations: {
      mumbai: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 2200, weekly_rate_inr: 15000, monthly_rate_inr: 55000 },
          footfall_per_day: 1200
        }
      },
      delhi: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 2000, weekly_rate_inr: 14000, monthly_rate_inr: 50000 },
          footfall_per_day: 1100
        }
      },
      bangalore: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 1700, weekly_rate_inr: 12000, monthly_rate_inr: 43000 },
          footfall_per_day: 1000
        }
      },
      chennai: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 1600, weekly_rate_inr: 11000, monthly_rate_inr: 40000 },
          footfall_per_day: 950
        }
      },
      kolkata: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 1500, weekly_rate_inr: 10500, monthly_rate_inr: 38000 },
          footfall_per_day: 900
        }
      },
      hyderabad: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 1650, weekly_rate_inr: 11500, monthly_rate_inr: 42000 },
          footfall_per_day: 980
        }
      },
      pune: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 1300, weekly_rate_inr: 9000, monthly_rate_inr: 32000 },
          footfall_per_day: 800
        }
      },
      ahmedabad: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 1200, weekly_rate_inr: 8500, monthly_rate_inr: 30000 },
          footfall_per_day: 750
        }
      },
      jaipur: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 900, weekly_rate_inr: 6500, monthly_rate_inr: 23000 },
          footfall_per_day: 600
        }
      },
      lucknow: {
        premium_locations: {
          "32_43_inch": { daily_rate_inr: 850, weekly_rate_inr: 6000, monthly_rate_inr: 21000 },
          footfall_per_day: 550
        }
      }
    },

    highway_billboards: {
      mumbai: {
        jumbo_led_wall: {
          daily_rate_inr: 15000,
          weekly_rate_inr: 100000,
          monthly_rate_inr: 400000,
          footfall_per_day: 150000
        }
      },
      delhi: {
        jumbo_led_wall: {
          daily_rate_inr: 14000,
          weekly_rate_inr: 95000,
          monthly_rate_inr: 380000,
          footfall_per_day: 140000
        }
      },
      bangalore: {
        jumbo_led_wall: {
          daily_rate_inr: 13000,
          weekly_rate_inr: 90000,
          monthly_rate_inr: 350000,
          footfall_per_day: 120000
        }
      },
      chennai: {
        jumbo_led_wall: {
          daily_rate_inr: 12000,
          weekly_rate_inr: 85000,
          monthly_rate_inr: 320000,
          footfall_per_day: 110000
        }
      },
      kolkata: {
        jumbo_led_wall: {
          daily_rate_inr: 11000,
          weekly_rate_inr: 75000,
          monthly_rate_inr: 300000,
          footfall_per_day: 100000
        }
      },
      hyderabad: {
        jumbo_led_wall: {
          daily_rate_inr: 11500,
          weekly_rate_inr: 80000,
          monthly_rate_inr: 310000,
          footfall_per_day: 115000
        }
      },
      pune: {
        jumbo_led_wall: {
          daily_rate_inr: 10000,
          weekly_rate_inr: 70000,
          monthly_rate_inr: 280000,
          footfall_per_day: 90000
        }
      },
      ahmedabad: {
        jumbo_led_wall: {
          daily_rate_inr: 9000,
          weekly_rate_inr: 65000,
          monthly_rate_inr: 250000,
          footfall_per_day: 85000
        }
      },
      jaipur: {
        jumbo_led_wall: {
          daily_rate_inr: 8000,
          weekly_rate_inr: 55000,
          monthly_rate_inr: 220000,
          footfall_per_day: 70000
        }
      },
      lucknow: {
        jumbo_led_wall: {
          daily_rate_inr: 7000,
          weekly_rate_inr: 50000,
          monthly_rate_inr: 180000,
          footfall_per_day: 60000
        }
      }
    },

    university_campus: {
      mumbai: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 900, weekly_rate_inr: 6000, monthly_rate_inr: 22000 },
          "55_65_inch": { daily_rate_inr: 1300, weekly_rate_inr: 9000, monthly_rate_inr: 32000 },
          footfall_per_day: 5000
        }
      },
      delhi: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 800, weekly_rate_inr: 5500, monthly_rate_inr: 20000 },
          "55_65_inch": { daily_rate_inr: 1150, weekly_rate_inr: 8000, monthly_rate_inr: 28000 },
          footfall_per_day: 4500
        }
      },
      bangalore: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 700, weekly_rate_inr: 5000, monthly_rate_inr: 18000 },
          "55_65_inch": { daily_rate_inr: 1100, weekly_rate_inr: 7500, monthly_rate_inr: 27000 },
          footfall_per_day: 4000
        }
      },
      chennai: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 680, weekly_rate_inr: 4800, monthly_rate_inr: 17000 },
          "55_65_inch": { daily_rate_inr: 1000, weekly_rate_inr: 7000, monthly_rate_inr: 25000 },
          footfall_per_day: 3800
        }
      },
      kolkata: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 650, weekly_rate_inr: 4500, monthly_rate_inr: 16000 },
          "55_65_inch": { daily_rate_inr: 950, weekly_rate_inr: 6800, monthly_rate_inr: 24000 },
          footfall_per_day: 3500
        }
      },
      hyderabad: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 690, weekly_rate_inr: 4900, monthly_rate_inr: 17500 },
          "55_65_inch": { daily_rate_inr: 1050, weekly_rate_inr: 7200, monthly_rate_inr: 26000 },
          footfall_per_day: 3900
        }
      },
      pune: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 580, weekly_rate_inr: 4000, monthly_rate_inr: 14500 },
          "55_65_inch": { daily_rate_inr: 850, weekly_rate_inr: 6000, monthly_rate_inr: 21000 },
          footfall_per_day: 3000
        }
      },
      ahmedabad: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 550, weekly_rate_inr: 3800, monthly_rate_inr: 13500 },
          "55_65_inch": { daily_rate_inr: 780, weekly_rate_inr: 5500, monthly_rate_inr: 19500 },
          footfall_per_day: 2800
        }
      },
      jaipur: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 430, weekly_rate_inr: 3000, monthly_rate_inr: 10800 },
          "55_65_inch": { daily_rate_inr: 650, weekly_rate_inr: 4500, monthly_rate_inr: 16000 },
          footfall_per_day: 2000
        }
      },
      lucknow: {
        premium_colleges: {
          "32_43_inch": { daily_rate_inr: 400, weekly_rate_inr: 2800, monthly_rate_inr: 10000 },
          "55_65_inch": { daily_rate_inr: 600, weekly_rate_inr: 4200, monthly_rate_inr: 15000 },
          footfall_per_day: 1800
        }
      }
    }
  },

  rate_multipliers: {
    audience_targeting: {
      "18_25_years": 1.2,
      "26_35_years": 1.3,
      "36_45_years": 1.1,
      "46_plus_years": 1.0,
      "families": 1.15,
      "professionals": 1.4,
      "students": 1.1,
      "shoppers": 1.2
    },
    campaign_objectives: {
      "brand_awareness": 1.0,
      "product_launch": 1.2,
      "local_promotion": 1.1,
      "event_marketing": 1.3,
      "sales_drive": 1.5,
      "app_download": 1.4
    },
    city_tier_multipliers: {
      mumbai: 1.3,
      delhi: 1.25,
      bangalore: 1.2,
      chennai: 1.1,
      kolkata: 1.0,
      hyderabad: 1.1,
      pune: 1.05,
      ahmedabad: 1.0,
      jaipur: 0.9,
      lucknow: 0.85
    }
  }
};

function calculateDOOHEstimate(formData: any) {
  const {
    targetCities,
    venueType,
    screenType,
    screenSize,
    duration,
    targetAudience,
    objective
  } = formData;

  if (!targetCities || targetCities.length === 0 || !venueType || !screenSize || !duration || !targetAudience || !objective) {
    return {
      estimatedCost: 0,
      estimatedReach: 0,
      costPerThousand: 0,
      rateBreakdown: null
    };
  }

  const cityKey = targetCities[0].toLowerCase();
  const venueKey = venueType.toLowerCase().replace(/\s+/g, "_").replace("/", "_");
  const durationKey = duration.toLowerCase().replace(/\s+/g, "_");

  const screenSizeMap: Record<string, string> = {
    "Small": "32_43_inch",
    "Medium": "55_65_inch",
    "Large": "75_plus_inch",
    "Jumbo": "led_wall"
  };

  let screenKey: string;

  // Special handling for highway billboards - always use jumbo_led_wall
  if (venueKey === "highway_billboard") {
    screenKey = "jumbo_led_wall";
  } else {
    screenKey = screenSizeMap[screenSize];

    if (!screenKey) {
      const screenTypeSizeMap: Record<string, string> = {
        "Interactive Kiosk": "32_43_inch",
        "Elevator Screen": "32_43_inch",
        "Digital Poster": "55_65_inch",
        "LCD Panel": "55_65_inch",
        "Transit Display": "55_65_inch",
        "LED Billboard": "75_plus_inch",
        "Video Wall": "75_plus_inch",
        "Unipole LED Screens": "75_plus_inch",
        "Gantries with LED Panels": "75_plus_inch",
        "Toll Plaza LED Screens": "75_plus_inch"
      };
      screenKey = screenTypeSizeMap[screenType] || "55_65_inch";
    }
  }

  let venueData: any = null;
  let footfall = 0;
  let baseRate = 0;

  if (venueKey === "shopping_mall" && (DOOH_RATE_DATA.venue_rates as any).shopping_malls[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).shopping_malls[cityKey].premium_malls;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "airport" && (DOOH_RATE_DATA.venue_rates as any).airports[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).airports[cityKey].domestic;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "metro_station" && (DOOH_RATE_DATA.venue_rates as any).metro_stations[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).metro_stations[cityKey].premium_stations;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "corporate_park" && (DOOH_RATE_DATA.venue_rates as any).corporate_parks[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).corporate_parks[cityKey].premium_parks;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "hospital" && (DOOH_RATE_DATA.venue_rates as any).hospitals[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).hospitals[cityKey].premium_hospitals;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "gym_fitness_center" && (DOOH_RATE_DATA.venue_rates as any).gyms_fitness_centers[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).gyms_fitness_centers[cityKey].premium_gyms;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "restaurant_cafe" && (DOOH_RATE_DATA.venue_rates as any).restaurants_cafes[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).restaurants_cafes[cityKey].premium_restaurants;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "gas_station" && (DOOH_RATE_DATA.venue_rates as any).gas_stations[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).gas_stations[cityKey].premium_locations;
    footfall = venueData?.footfall_per_day || 0;
  } else if (venueKey === "highway_billboard") {
    const highwayData = (DOOH_RATE_DATA.venue_rates as any).highway_billboards;
    if (highwayData && highwayData[cityKey]) {
      venueData = highwayData[cityKey];
      // For highway billboards, footfall is inside the screen size object
      footfall = venueData?.jumbo_led_wall?.footfall_per_day || 0;
    } else if (highwayData && Object.keys(highwayData).length > 0) {
      // Fallback for highway billboard if city not found - use first available city
      const fallbackCity = Object.keys(highwayData)[0];
      venueData = highwayData[fallbackCity];
      footfall = venueData?.jumbo_led_wall?.footfall_per_day || 5000;
    } else {
      // Ultimate fallback
      venueData = { jumbo_led_wall: { daily_rate_inr: 15000, weekly_rate_inr: 100000, monthly_rate_inr: 400000, footfall_per_day: 5000 } };
      footfall = 5000;
    }
  } else if (venueKey === "university_campus" && (DOOH_RATE_DATA.venue_rates as any).university_campus[cityKey]) {
    venueData = (DOOH_RATE_DATA.venue_rates as any).university_campus[cityKey].premium_colleges;
    footfall = venueData?.footfall_per_day || 0;
  }

  if (!venueData || !venueData[screenKey]) {
    const availableSizes = Object.keys(venueData || {}).filter((key: string) => key !== "footfall_per_day");
    if (availableSizes.length > 0) {
      screenKey = availableSizes[0];
    } else {
      // Fallback to default rates if venue data is missing
      const defaultRates: Record<string, any> = {
        "32_43_inch": { daily_rate_inr: 5000, weekly_rate_inr: 35000, monthly_rate_inr: 120000 },
        "55_65_inch": { daily_rate_inr: 8000, weekly_rate_inr: 55000, monthly_rate_inr: 200000 },
        "75_plus_inch": { daily_rate_inr: 12000, weekly_rate_inr: 85000, monthly_rate_inr: 300000 },
        led_wall: { daily_rate_inr: 20000, weekly_rate_inr: 140000, monthly_rate_inr: 500000 },
        jumbo_led_wall: { daily_rate_inr: 15000, weekly_rate_inr: 100000, monthly_rate_inr: 400000 }
      };
      const defaultRateData = defaultRates[screenKey] || defaultRates["55_65_inch"];
      venueData = { ...defaultRateData, footfall_per_day: 5000 };
      footfall = 5000;
    }
  }

  if (durationKey === "1_week") {
    baseRate = venueData[screenKey].weekly_rate_inr || venueData[screenKey].daily_rate_inr * 7;
  } else if (durationKey === "1_month") {
    baseRate = venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4;
  } else if (durationKey === "2_weeks") {
    baseRate = (venueData[screenKey].weekly_rate_inr || venueData[screenKey].daily_rate_inr * 7) * 1.8;
  } else if (durationKey === "3_months") {
    baseRate = (venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4) * 2.8;
  } else if (durationKey === "6_months") {
    baseRate = (venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4) * 5.0;
  } else if (durationKey === "1_year") {
    baseRate = (venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4) * 12;
  } else {
    baseRate = venueData[screenKey].weekly_rate_inr || venueData[screenKey].daily_rate_inr * 7;
  }

  const audienceKey = targetAudience.toLowerCase().replace(/\s+/g, "_").replace("-", "_");
  const audienceMultiplier = (DOOH_RATE_DATA.rate_multipliers as any).audience_targeting[audienceKey] || 1.0;

  const objectiveKey = objective.toLowerCase().replace(/\s+/g, "_");
  const objectiveMultiplier = (DOOH_RATE_DATA.rate_multipliers as any).campaign_objectives[objectiveKey] || 1.0;

  const cityTierMultiplier = (DOOH_RATE_DATA.rate_multipliers as any).city_tier_multipliers[cityKey] || 1.0;

  const finalCost = Math.round(baseRate * audienceMultiplier * objectiveMultiplier * cityTierMultiplier);

  const durationDays =
    durationKey === "1_week" ? 7 :
    durationKey === "2_weeks" ? 14 :
    durationKey === "1_month" ? 30 :
    durationKey === "3_months" ? 90 :
    durationKey === "6_months" ? 180 :
    durationKey === "1_year" ? 365 : 7;

  const visibilityFactor = 0.8;
  // Ensure footfall is at least 100 to avoid division by zero
  const safeFootfall = footfall > 0 ? footfall : 100;
  const calculatedReach = Math.round(safeFootfall * durationDays * visibilityFactor);

  const costPerThousand =
    calculatedReach > 0 ? Math.round((finalCost / calculatedReach) * 1000) : 0;

  return {
    estimatedCost: finalCost,
    estimatedReach: calculatedReach,
    costPerThousand: costPerThousand,
    rateBreakdown: {
      baseRate,
      audienceMultiplier,
      objectiveMultiplier,
      cityTierMultiplier,
      footfall,
      durationDays,
      visibilityFactor
    }
  };
}

export function DOOHPlanner() {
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
    fullName: "",
    email: "",
    phone: "",
    company: "",
    targetCities: [] as string[],
    venueType: "",
    screenType: "",
    screenSize: "",
    startDate: "",
    duration: "",
    budgetRange: "",
    objective: "",
    targetAudience: "",
    specialPreferences: ""
  });
  const [showEstimate, setShowEstimate] = useState(false);
  const [estimate, setEstimate] = useState<any>(null);

  const formRef = useRef<HTMLDivElement>(null);
  const estimateRef = useRef<HTMLDivElement>(null);

  useShareablePlan(formData, setFormData, () => {
    const calculatedEstimate = calculateDOOHEstimate(formData);
    setEstimate(calculatedEstimate);
    setShowEstimate(true);
    setTimeout(() => {
      estimateRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [
    {
      key: "currentStep",
      value: currentStep > 1 ? currentStep : undefined,
      apply: (v) => { if (typeof v === "number" && v >= 1 && v <= 3) setCurrentStep(v); },
    },
  ]);

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number
    if (!formData.phone || formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }
    
    const calculatedEstimate = calculateDOOHEstimate(formData);
    setEstimate(calculatedEstimate);
    setShowEstimate(true);
    // Scroll to estimate section after a short delay to allow render
    setTimeout(() => {
      estimateRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const toggleCity = (city: string) => {
    setFormData(prev => ({
      ...prev,
      targetCities: prev.targetCities.includes(city)
        ? prev.targetCities.filter(c => c !== city)
        : [...prev.targetCities, city]
    }));
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="w-full py-8 md:py-12 bg-smartads-blue">
        <div className="px-6 md:px-12 lg:px-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-4">
                Plan & Estimate Your DOOH Campaign in Minutes
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-4">
                SmartAds DOOH Planner lets you target by city, venue, screen type, and more—with expert tips at every step. Build data-driven outdoor campaigns that reach your audience where they live, work, and shop.
              </p>
              <Button size="lg" className="gap-2" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Start My DOOH Campaign Plan <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img 
                src={toolDoohImage} 
                alt="DOOH Planning Tool" 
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
              { title: "Digital Billboards", desc: "High-impact outdoor LED displays", icon: Monitor },
              { title: "Mall Screens", desc: "Indoor retail environment displays", icon: Building2 },
              { title: "Transit Media", desc: "Metro, bus, and airport screens", icon: Train },
              { title: "Smart Analytics", desc: "Real-time campaign insights", icon: BarChart3 }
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
            <div className="text-center mb-4">
              <h3 className="font-display text-3xl tracking-tight mb-4">How DOOH Planning Works</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">Plan your digital out-of-home campaign in minutes with AI-powered recommendations</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: 1, title: "Fill Details", desc: "Enter your contact information to get started with the DOOH campaign planning process.", icon: User },
                { step: 2, title: "Location & Venue", desc: "Select target cities, venue type, screen type, and screen size for your campaign.", icon: MapPin },
                { step: 3, title: "Duration & Budget", desc: "Set campaign duration, budget range, objectives, and target audience demographics.", icon: Clock },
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

      {/* Multi-step Form */}
      <section ref={formRef}>
        <div className="px-6 md:px-12 lg:px-16 py-6">
          <div className="max-w-6xl mx-auto">
          <div className="mb-4">
          <h3 className="font-display text-3xl tracking-tight mb-3">DOOH Campaign Planner</h3>
          <p className="text-muted-foreground max-w-2xl">
            Build your digital out-of-home campaign step by step
          </p>
        </div>

        {/* Single Form Container */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 rounded-sm border border-border bg-white">
            {/* Progress Indicator and Step Title */}
            <div className="mb-6">
              <h4 className="font-display text-2xl tracking-tight mb-2">
                {currentStep === 1 && "Campaign Basics & Location"}
                {currentStep === 2 && "Campaign Duration & Budget"}
                {currentStep === 3 && "Contact Information"}
              </h4>
              <p className="text-muted-foreground mb-6">
                {currentStep === 1 && "Set up your campaign foundation"}
                {currentStep === 2 && "Define your campaign timeline and budget"}
                {currentStep === 3 && "Enter your contact details to get your estimate"}
              </p>
              <div className="flex items-center justify-between">
                {[1, 2, 3].map((step, index) => (
                  <div key={step} className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      step <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    }`}>
                      {step}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2 font-medium">
                      {step === 1 ? 'Basics' : step === 2 ? 'Details' : 'Contact'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign Summary & Contact - Show on Step 3 */}
            {currentStep === 3 && (
              <div className="space-y-6 mb-6">
                {/* Campaign Summary */}
                <div className="p-4 rounded-sm border border-border bg-muted/30">
                  <h4 className="font-semibold text-lg mb-2">Campaign Summary</h4>
                  <p className="text-sm text-muted-foreground mb-4">Review your campaign details before submission</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">City:</span>
                      <span className="ml-2 font-medium">{formData.targetCities[0] || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Venue:</span>
                      <span className="ml-2 font-medium">{formData.venueType || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Screen:</span>
                      <span className="ml-2 font-medium">{formData.screenType || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Size:</span>
                      <span className="ml-2 font-medium">{formData.screenSize || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="ml-2 font-medium">{formData.duration || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="ml-2 font-medium">{formData.budgetRange || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Objective:</span>
                      <span className="ml-2 font-medium">{formData.objective || "Not selected"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Audience:</span>
                      <span className="ml-2 font-medium">{formData.targetAudience || "Any"}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-muted-foreground">Special Preferences:</span>
                      <span className="ml-2 font-medium">{formData.specialPreferences || "None"}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    You can go back to any step to make changes
                  </p>
                </div>

                {/* Contact Form */}
                <div className="p-4 rounded-sm border border-border bg-muted/30">
                  <h4 className="font-semibold text-lg mb-2">Get Your DOOH Campaign Estimate</h4>
                  <p className="text-sm text-muted-foreground mb-4">Enter your details to view your tailored DOOH campaign estimate and screen recommendations.</p>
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
              </div>
            )}

            {/* Step Content */}
            {currentStep === 1 && (
              <div className="space-y-6">
                {/* Target Cities & Venue Type */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>Target City</Label>
                    <Select value={formData.targetCities[0] || ""} onValueChange={(value) => setFormData({ ...formData, targetCities: [value] })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your target city" />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Venue Type</Label>
                    <Select value={formData.venueType} onValueChange={(value) => {
                      const newVenueScreenTypes = venueScreenTypes[value] || [];
                      const currentScreenTypeValid = newVenueScreenTypes.includes(formData.screenType);
                      setFormData({ 
                        ...formData, 
                        venueType: value,
                        screenType: currentScreenTypeValid ? formData.screenType : ""
                      });
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select venue type" />
                      </SelectTrigger>
                      <SelectContent>
                        {[
                          "Shopping Mall", "Airport", "Metro Station", "Corporate Park", "Hospital",
                          "Gym/Fitness Center", "Restaurant/Cafe", "Gas Station", "Highway Billboard", "University Campus"
                        ].map((venue) => (
                          <SelectItem key={venue} value={venue}>{venue}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Screen Type & Size */}
                <div>
                  <Label>Screen Configuration</Label>
                  <p className="text-sm text-muted-foreground mb-4">Configure your screen type and size preferences</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label>Screen Type</Label>
                      <Select
                        value={formData.screenType}
                        onValueChange={(value) => setFormData({ ...formData, screenType: value })}
                        disabled={!formData.venueType}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={formData.venueType ? "Choose screen type" : "Select venue first"} />
                        </SelectTrigger>
                        <SelectContent>
                          {(venueScreenTypes[formData.venueType] || []).map((type: string) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Screen Size</Label>
                      <Select value={formData.screenSize} onValueChange={(value) => setFormData({ ...formData, screenSize: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          {screenSizes.map((size) => (
                            <SelectItem key={size} value={size}>{size}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Board dimensions vary by category. Sizes are classified as Small, Medium, Large, or Jumbo, and will be confirmed based on availability.
                  </p>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8">
                {/* Campaign Duration & Start Date */}
                <div>
                  <Label>Campaign Timeline</Label>
                  <p className="text-sm text-muted-foreground mb-4">Set your campaign start date and duration</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label>Start Date</Label>
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Duration</Label>
                      <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          {durations.map((duration) => (
                            <SelectItem key={duration} value={duration}>{duration}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <Label>Budget Range</Label>
                  <Select value={formData.budgetRange} onValueChange={(value) => setFormData({ ...formData, budgetRange: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your campaign budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgetRanges.map((range) => (
                        <SelectItem key={range} value={range}>{range}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Campaign Objective */}
                <div>
                  <Label>Campaign Objective</Label>
                  <Select value={formData.objective} onValueChange={(value) => setFormData({ ...formData, objective: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Define the primary goal of your campaign" />
                    </SelectTrigger>
                    <SelectContent>
                      {campaignObjectives.map((objective) => (
                        <SelectItem key={objective} value={objective}>{objective}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Target Audience */}
                <div>
                  <Label>Target Audience (Optional)</Label>
                  <Select value={formData.targetAudience} onValueChange={(value) => setFormData({ ...formData, targetAudience: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Specify your target audience for better targeting" />
                    </SelectTrigger>
                    <SelectContent>
                      {targetAudiences.map((audience) => (
                        <SelectItem key={audience} value={audience}>{audience}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Special Preferences */}
                <div>
                  <Label>Special Preferences (Optional)</Label>
                  <p className="text-sm text-muted-foreground mb-4">Any specific preferences? e.g., proximity to competitors, preferred neighborhoods, specific POIs, etc.</p>
                  <Input
                    placeholder="Enter your special preferences"
                    value={formData.specialPreferences}
                    onChange={(e) => setFormData({ ...formData, specialPreferences: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div className="flex justify-between pt-8">
              <Button variant="outline" disabled={currentStep === 1} onClick={handlePrevStep} className="px-6">
                Previous
              </Button>
              {currentStep === 3 ? (
                <Button type="submit" className="px-6 bg-red-600 hover:bg-red-700 text-white">
                  Submit & Show Estimate <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button type="button" onClick={handleNextStep} className="px-6 bg-red-600 hover:bg-red-700 text-white">
                  Next Step <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
      </form>
      </div>
      </div>
      </section>

      {/* Estimate Results */}
      {showEstimate && (
        <section ref={estimateRef}>
          <div className="px-6 md:px-12 lg:px-16 py-6">
            <div className="max-w-6xl mx-auto">
            <div className="text-center mb-4">
              <h3 className="font-display text-3xl tracking-tight mb-4">Your DOOH Campaign Estimate</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Based on your campaign parameters, here's your estimated cost and reach.
              </p>
            </div>

            {/* Campaign Summary */}
            <Card className="mb-4 bg-white">
              <CardHeader>
                <CardTitle>Campaign Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Target City:</span>
                    <span className="ml-2 font-medium">{formData.targetCities[0] || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Venue Type:</span>
                    <span className="ml-2 font-medium">{formData.venueType || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Screen Type:</span>
                    <span className="ml-2 font-medium">{formData.screenType || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Screen Size:</span>
                    <span className="ml-2 font-medium">{formData.screenSize || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="ml-2 font-medium">{formData.duration || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Budget Range:</span>
                    <span className="ml-2 font-medium">{formData.budgetRange || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Objective:</span>
                    <span className="ml-2 font-medium">{formData.objective || "Not selected"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Target Audience:</span>
                    <span className="ml-2 font-medium">{formData.targetAudience || "Any"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Final Cost Display */}
            <Card className="mb-4 bg-white bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
              <CardContent className="pt-8 pb-8 text-center">
                <div className="text-sm text-muted-foreground mb-2 uppercase tracking-wider">Final Campaign Cost</div>
                <div className="text-3xl sm:text-4xl lg:text-5xl break-words font-bold text-primary mb-2">₹{estimate.estimatedCost.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Estimated total investment for your DOOH campaign</div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <Card className="bg-white bg-primary/5 border-primary/20">
                <CardContent className="pt-6 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Estimated Reach</div>
                  <div className="text-3xl font-bold text-primary">{(estimate.estimatedReach / 1000).toFixed(0)}K</div>
                  <div className="text-xs text-muted-foreground mt-2">Total impressions</div>
                </CardContent>
              </Card>
              <Card className="bg-white bg-primary/5 border-primary/20">
                <CardContent className="pt-6 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Cost per Thousand</div>
                  <div className="text-3xl font-bold text-primary">₹{estimate.costPerThousand}</div>
                  <div className="text-xs text-muted-foreground mt-2">CPT (Cost Per Thousand)</div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Important Note</h4>
                      <p className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
                        The rates mentioned in this estimate are approximate and are subject to change based on market conditions, media owner pricing, inventory availability, campaign duration, location, seasonality, and other commercial factors. Upon confirmation of your campaign requirements, our team will coordinate with the respective media partners to obtain the latest availability and provide you with the exact final rates before proceeding with the campaign.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-6 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
              <Button onClick={() => setShowEstimate(false)} variant="outline">
                Modify Campaign Parameters
              </Button>
              <DownloadEstimatePdfButton
                toolType="dooh"
                formData={{
                  ...formData,
                  locations: formData.targetCities
                }}
                estimates={estimate}
                buttonText="Download PDF"
                size="lg"
              />
              <SharePlanButton formData={formData} extra={currentStep > 1 ? { currentStep } : undefined} />
              <div className="col-span-full w-full basis-full"><ReversePlanner cost={estimate?.estimatedCost || 0} metric={estimate?.estimatedReach || 0} metricLabel="Reach" /></div>
            </div>
          </div>
          </div>
        </section>
      )}

      {/* DOOH Formats Explained */}
      <section>
        <div className="px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4">
            <h3 className="font-display text-3xl tracking-tight mb-4">DOOH Formats Explained</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Understand the different digital out-of-home advertising formats and their best use cases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Digital Billboards", desc: "Large LED displays on highways and major roads. High visibility, massive reach, perfect for brand awareness campaigns.", icon: Monitor },
              { title: "Mall Panels", desc: "LCD/LED screens in shopping malls. High dwell time, targeted retail audience, perfect for product promotions.", icon: Building2 },
              { title: "Transit Displays", desc: "Screens in metro stations, bus stops, airports. Captive audience, repetitive exposure, ideal for local campaigns.", icon: Train },
              { title: "Interactive Screens", desc: "Touch-enabled kiosks and displays. High engagement, data collection, perfect for interactive campaigns.", icon: Smartphone }
            ].map((item, index) => (
              <Card key={index} className="bg-white hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
              <p className="text-muted-foreground max-w-2xl mx-auto">Get personalized guidance from our DOOH advertising specialists to maximize your campaign effectiveness</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <Award className="h-8 w-8 text-primary mb-4 mx-auto" />
                  <h4 className="font-semibold mb-2">10+ Years Experience</h4>
                  <p className="text-sm text-muted-foreground">Our team has managed DOOH campaigns since the inception, understanding every nuance of the ecosystem.</p>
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
                  <p className="text-sm text-muted-foreground">Leverage our direct relationships with DOOH media owners and venue partners across India.</p>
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
