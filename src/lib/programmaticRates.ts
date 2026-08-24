// Programmatic Advertising Rate Card and Calculation Logic

export type MediaType = 'display' | 'video' | 'native' | 'audio';
export type AudienceSegment = 'High-income professionals' | 'Young adults (18-34)' | 'Business decision makers' | 'Tech enthusiasts' | 'Online shoppers';
export type Gender = 'male' | 'female' | 'all';
export type AgeGroup = '18-24' | '25-34' | '35-44' | '45-54' | '55+';
export type IncomeLevel = 'low' | 'middle' | 'high';
export type DeviceType = 'desktop' | 'mobile' | 'tablet' | 'connected_tv';
export type City = 'mumbai' | 'delhi' | 'bangalore' | 'kolkata' | 'chennai' | 'hyderabad' | 'pune' | 'ahmedabad';

// Helper function to calculate midpoint of ranges
function midpoint(min: number, max: number): number {
  return (min + max) / 2;
}

// Base rates for different media types and audience segments (using midpoints of ranges)
export const PROGRAMMATIC_RATE_CARD = {
  base_rates: {
    display: {
      'High-income professionals': { 
        cpm: midpoint(180, 350), 
        cpm_range: { min: 180, max: 350 },
        reach: midpoint(8000000, 15000000), 
        ctr: midpoint(0.8, 1.5), 
        conversion_rate: midpoint(0.8, 1.5) 
      },
      'Young adults (18-34)': { 
        cpm: midpoint(80, 180), 
        cpm_range: { min: 80, max: 180 },
        reach: midpoint(40000000, 60000000), 
        ctr: midpoint(1.2, 2.2), 
        conversion_rate: midpoint(1.0, 2.0) 
      },
      'Business decision makers': { 
        cpm: midpoint(200, 400), 
        cpm_range: { min: 200, max: 400 },
        reach: midpoint(5000000, 12000000), 
        ctr: midpoint(0.6, 1.2), 
        conversion_rate: midpoint(0.7, 1.4) 
      },
      'Tech enthusiasts': { 
        cpm: midpoint(120, 250), 
        cpm_range: { min: 120, max: 250 },
        reach: midpoint(15000000, 25000000), 
        ctr: midpoint(1.0, 1.8), 
        conversion_rate: midpoint(1.0, 1.8) 
      },
      'Online shoppers': { 
        cpm: midpoint(100, 220), 
        cpm_range: { min: 100, max: 220 },
        reach: midpoint(30000000, 50000000), 
        ctr: midpoint(1.3, 2.4), 
        conversion_rate: midpoint(1.2, 2.5) 
      }
    },
    video: {
      'High-income professionals': { 
        cpm: midpoint(300, 600), 
        cpm_range: { min: 300, max: 600 },
        reach: midpoint(6000000, 12000000), 
        vtr: midpoint(70, 85), 
        ctr: midpoint(0.5, 1.2), 
        completion_rate: midpoint(65, 80), 
        conversion_rate: midpoint(0.7, 1.6) 
      },
      'Young adults (18-34)': { 
        cpm: midpoint(150, 350), 
        cpm_range: { min: 150, max: 350 },
        reach: midpoint(35000000, 55000000), 
        vtr: midpoint(75, 90), 
        ctr: midpoint(0.8, 1.8), 
        completion_rate: midpoint(70, 85), 
        conversion_rate: midpoint(0.7, 1.6) 
      },
      'Business decision makers': { 
        cpm: midpoint(350, 700), 
        cpm_range: { min: 350, max: 700 },
        reach: midpoint(4000000, 10000000), 
        vtr: midpoint(65, 80), 
        ctr: midpoint(0.4, 1.0), 
        completion_rate: midpoint(60, 75), 
        conversion_rate: midpoint(0.7, 1.6) 
      },
      'Tech enthusiasts': { 
        cpm: midpoint(200, 450), 
        cpm_range: { min: 200, max: 450 },
        reach: midpoint(12000000, 20000000), 
        vtr: midpoint(70, 85), 
        ctr: midpoint(0.7, 1.5), 
        completion_rate: midpoint(65, 80), 
        conversion_rate: midpoint(0.7, 1.6) 
      },
      'Online shoppers': { 
        cpm: midpoint(180, 400), 
        cpm_range: { min: 180, max: 400 },
        reach: midpoint(25000000, 45000000), 
        vtr: midpoint(75, 90), 
        ctr: midpoint(0.9, 1.8), 
        completion_rate: midpoint(70, 85), 
        conversion_rate: midpoint(0.7, 1.6) 
      }
    },
    native: {
      'High-income professionals': { 
        cpm: midpoint(200, 450), 
        cpm_range: { min: 200, max: 450 },
        reach: midpoint(6000000, 12000000), 
        ctr: midpoint(1.0, 2.0), 
        engagement_rate: midpoint(2.5, 4.5), 
        conversion_rate: midpoint(1.0, 2.0) 
      },
      'Young adults (18-34)': { 
        cpm: midpoint(100, 250), 
        cpm_range: { min: 100, max: 250 },
        reach: midpoint(30000000, 50000000), 
        ctr: midpoint(1.5, 3.0), 
        engagement_rate: midpoint(3.0, 6.0), 
        conversion_rate: midpoint(1.2, 2.5) 
      },
      'Business decision makers': { 
        cpm: midpoint(220, 500), 
        cpm_range: { min: 220, max: 500 },
        reach: midpoint(4000000, 10000000), 
        ctr: midpoint(0.8, 1.8), 
        engagement_rate: midpoint(2.0, 4.0), 
        conversion_rate: midpoint(0.9, 1.8) 
      },
      'Tech enthusiasts': { 
        cpm: midpoint(150, 320), 
        cpm_range: { min: 150, max: 320 },
        reach: midpoint(12000000, 22000000), 
        ctr: midpoint(1.2, 2.5), 
        engagement_rate: midpoint(2.8, 5.0), 
        conversion_rate: midpoint(1.1, 2.2) 
      },
      'Online shoppers': { 
        cpm: midpoint(120, 280), 
        cpm_range: { min: 120, max: 280 },
        reach: midpoint(25000000, 45000000), 
        ctr: midpoint(1.6, 3.2), 
        engagement_rate: midpoint(3.2, 6.5), 
        conversion_rate: midpoint(1.4, 2.8) 
      }
    },
    audio: {
      'High-income professionals': { 
        cpm: midpoint(200, 400), 
        cpm_range: { min: 200, max: 400 },
        reach: midpoint(5000000, 10000000), 
        ctr: midpoint(0.3, 0.8), 
        completion_rate: midpoint(70, 85), 
        conversion_rate: midpoint(0.6, 1.2) 
      },
      'Young adults (18-34)': { 
        cpm: midpoint(120, 280), 
        cpm_range: { min: 120, max: 280 },
        reach: midpoint(25000000, 40000000), 
        ctr: midpoint(0.4, 1.0), 
        completion_rate: midpoint(75, 90), 
        conversion_rate: midpoint(0.8, 1.5) 
      },
      'Business decision makers': { 
        cpm: midpoint(220, 450), 
        cpm_range: { min: 220, max: 450 },
        reach: midpoint(3000000, 8000000), 
        ctr: midpoint(0.25, 0.7), 
        completion_rate: midpoint(65, 80), 
        conversion_rate: midpoint(0.5, 1.1) 
      },
      'Tech enthusiasts': { 
        cpm: midpoint(150, 320), 
        cpm_range: { min: 150, max: 320 },
        reach: midpoint(10000000, 18000000), 
        ctr: midpoint(0.35, 0.9), 
        completion_rate: midpoint(70, 85), 
        conversion_rate: midpoint(0.7, 1.3) 
      },
      'Online shoppers': { 
        cpm: midpoint(130, 300), 
        cpm_range: { min: 130, max: 300 },
        reach: midpoint(20000000, 35000000), 
        ctr: midpoint(0.4, 1.0), 
        completion_rate: midpoint(75, 90), 
        conversion_rate: midpoint(0.8, 1.6) 
      }
    }
  },
  
  geographic_rates: {
    mumbai: { 
      modifier: midpoint(1.4, 1.8), 
      modifier_range: { min: 1.4, max: 1.8 },
      population: '~22M', 
      internet_penetration: '~90%+' 
    },
    delhi: { 
      modifier: midpoint(1.3, 1.7), 
      modifier_range: { min: 1.3, max: 1.7 },
      population: '~23M+', 
      internet_penetration: '~90%+' 
    },
    bangalore: { 
      modifier: midpoint(1.3, 1.6), 
      modifier_range: { min: 1.3, max: 1.6 },
      population: '~15-16M', 
      internet_penetration: '~85-90%' 
    },
    chennai: { 
      modifier: midpoint(1.1, 1.4), 
      modifier_range: { min: 1.1, max: 1.4 },
      population: '~13M', 
      internet_penetration: '~80-85%' 
    },
    kolkata: { 
      modifier: midpoint(1.0, 1.3), 
      modifier_range: { min: 1.0, max: 1.3 },
      population: '~15M', 
      internet_penetration: '~75-85%' 
    },
    hyderabad: { 
      modifier: midpoint(1.15, 1.45), 
      modifier_range: { min: 1.15, max: 1.45 },
      population: '~12M', 
      internet_penetration: '~80-88%' 
    },
    pune: { 
      modifier: midpoint(1.1, 1.35), 
      modifier_range: { min: 1.1, max: 1.35 },
      population: '~8M', 
      internet_penetration: '~80-85%' 
    },
    ahmedabad: { 
      modifier: midpoint(1.0, 1.25), 
      modifier_range: { min: 1.0, max: 1.25 },
      population: '~10-11M', 
      internet_penetration: '~75-85%' 
    }
  },
  
  performance_benchmarks: {
    average_ctr: {
      display: midpoint(0.8, 1.5),
      video: midpoint(0.6, 1.5),
      native: midpoint(1.2, 2.5),
      audio: midpoint(0.3, 0.8)
    },
    average_vtr: {
      video: midpoint(70, 85)
    },
    average_conversion_rate: {
      display: midpoint(0.8, 1.8),
      video: midpoint(0.7, 1.6),
      native: midpoint(1.0, 2.2),
      audio: midpoint(0.5, 1.3)
    },
    interest_categories: [
      "Technology", "Finance", "Healthcare", "E-commerce", "Travel", "Fashion", "Food", "Automotive"
    ]
  },
  
  seasonal_variations: {
    festive: { 
      name: 'Festive Season (Q4 – Oct–Dec, Diwali peak)', 
      cpm_modifier: midpoint(1.3, 1.8),
      cpm_modifier_range: { min: 1.3, max: 1.8 },
      reach_modifier: midpoint(1.2, 1.5),
      reach_modifier_range: { min: 1.2, max: 1.5 },
      cvr_modifier: midpoint(1.3, 2.0),
      cvr_modifier_range: { min: 1.3, max: 2.0 },
      notes: 'Highest competition and spend; strong e-com, BFSI, auto, electronics demand. Inventory expands but CPMs rise sharply.'
    },
    financial_year_end: { 
      name: 'Financial Year End (Q1 – Jan–Mar)', 
      cpm_modifier: midpoint(1.1, 1.4),
      cpm_modifier_range: { min: 1.1, max: 1.4 },
      reach_modifier: midpoint(1.0, 1.2),
      reach_modifier_range: { min: 1.0, max: 1.2 },
      cvr_modifier: midpoint(1.1, 1.4),
      cvr_modifier_range: { min: 1.1, max: 1.4 },
      notes: 'Budget flush from corporates; strong B2B and year-end promotions. Moderate lift.'
    },
    monsoon: { 
      name: 'Monsoon / Lower Demand Period (Q2 Apr–Jun)', 
      cpm_modifier: midpoint(0.75, 0.95),
      cpm_modifier_range: { min: 0.75, max: 0.95 },
      reach_modifier: midpoint(0.9, 1.0),
      reach_modifier_range: { min: 0.9, max: 1.0 },
      cvr_modifier: midpoint(0.8, 1.0),
      cvr_modifier_range: { min: 0.8, max: 1.0 },
      notes: 'Generally softer demand outside specific events (IPL can create local spikes). Good window for testing and lower-cost scale.'
    },
    regular: { 
      name: 'Regular Season (Q3 Jul–Sep)', 
      cpm_modifier: 1.0,
      cpm_modifier_range: { min: 1.0, max: 1.0 },
      reach_modifier: 1.0,
      reach_modifier_range: { min: 1.0, max: 1.0 },
      cvr_modifier: 1.0,
      cvr_modifier_range: { min: 1.0, max: 1.0 },
      notes: 'Standard market conditions.'
    }
  },
  
  targeting_modifiers: {
    gender: {
      all: { modifier: 1.0, range: { min: 1.0, max: 1.0 } },
      male: { modifier: midpoint(0.95, 1.05), range: { min: 0.95, max: 1.05 } },
      female: { modifier: midpoint(0.95, 1.10), range: { min: 0.95, max: 1.10 } }
    },
    age: {
      '18-24': { modifier: midpoint(0.85, 1.0), range: { min: 0.85, max: 1.0 } },
      '25-34': { modifier: midpoint(1.0, 1.15), range: { min: 1.0, max: 1.15 } },
      '35-44': { modifier: midpoint(1.10, 1.30), range: { min: 1.10, max: 1.30 } },
      '45-54': { modifier: midpoint(1.20, 1.45), range: { min: 1.20, max: 1.45 } },
      '55+': { modifier: midpoint(1.30, 1.60), range: { min: 1.30, max: 1.60 } }
    },
    income: {
      low: { modifier: midpoint(0.70, 0.90), range: { min: 0.70, max: 0.90 } },
      middle: { modifier: 1.0, range: { min: 1.0, max: 1.0 } },
      high: { modifier: midpoint(1.40, 2.20), range: { min: 1.40, max: 2.20 } }
    },
    device: {
      desktop: { modifier: midpoint(0.90, 1.10), range: { min: 0.90, max: 1.10 } },
      mobile: { modifier: 1.0, range: { min: 1.0, max: 1.0 } },
      tablet: { modifier: midpoint(0.95, 1.15), range: { min: 0.95, max: 1.15 } },
      connected_tv: { modifier: midpoint(1.50, 2.50), range: { min: 1.50, max: 2.50 } }
    }
  }
};

// Helper functions to get various modifiers
export function getBaseRate(mediaType: MediaType, audienceSegment: AudienceSegment) {
  return PROGRAMMATIC_RATE_CARD.base_rates[mediaType]?.[audienceSegment] || null;
}

export function getGeographicModifier(city: City): number {
  return PROGRAMMATIC_RATE_CARD.geographic_rates[city]?.modifier || 1.0;
}

export function getGeographicData(city: City) {
  return PROGRAMMATIC_RATE_CARD.geographic_rates[city] || null;
}

export function getGenderModifier(gender: Gender): number {
  return PROGRAMMATIC_RATE_CARD.targeting_modifiers.gender[gender]?.modifier || 1.0;
}

export function getAgeModifier(ageGroup: AgeGroup): number {
  return PROGRAMMATIC_RATE_CARD.targeting_modifiers.age[ageGroup]?.modifier || 1.0;
}

export function getIncomeModifier(incomeLevel: IncomeLevel): number {
  return PROGRAMMATIC_RATE_CARD.targeting_modifiers.income[incomeLevel]?.modifier || 1.0;
}

export function getDeviceModifier(deviceType: DeviceType): number {
  return PROGRAMMATIC_RATE_CARD.targeting_modifiers.device[deviceType]?.modifier || 1.0;
}

export function getSeasonalModifier(): { cpm: number; reach: number; cvr: number; name: string; notes: string } {
  const currentMonth = new Date().getMonth();
  
  // Festive Season (Oct-Dec) - Higher demand due to festive season
  if (currentMonth >= 9) {
    return { 
      cpm: PROGRAMMATIC_RATE_CARD.seasonal_variations.festive.cpm_modifier,
      reach: PROGRAMMATIC_RATE_CARD.seasonal_variations.festive.reach_modifier,
      cvr: PROGRAMMATIC_RATE_CARD.seasonal_variations.festive.cvr_modifier,
      name: PROGRAMMATIC_RATE_CARD.seasonal_variations.festive.name,
      notes: PROGRAMMATIC_RATE_CARD.seasonal_variations.festive.notes
    };
  }
  
  // Financial Year End (Jan-Mar) - Moderate demand
  if (currentMonth >= 0 && currentMonth <= 2) {
    return { 
      cpm: PROGRAMMATIC_RATE_CARD.seasonal_variations.financial_year_end.cpm_modifier,
      reach: PROGRAMMATIC_RATE_CARD.seasonal_variations.financial_year_end.reach_modifier,
      cvr: PROGRAMMATIC_RATE_CARD.seasonal_variations.financial_year_end.cvr_modifier,
      name: PROGRAMMATIC_RATE_CARD.seasonal_variations.financial_year_end.name,
      notes: PROGRAMMATIC_RATE_CARD.seasonal_variations.financial_year_end.notes
    };
  }
  
  // Monsoon / Lower Demand (Apr-Jun) - Lower demand
  if (currentMonth >= 3 && currentMonth <= 5) {
    return { 
      cpm: PROGRAMMATIC_RATE_CARD.seasonal_variations.monsoon.cpm_modifier,
      reach: PROGRAMMATIC_RATE_CARD.seasonal_variations.monsoon.reach_modifier,
      cvr: PROGRAMMATIC_RATE_CARD.seasonal_variations.monsoon.cvr_modifier,
      name: PROGRAMMATIC_RATE_CARD.seasonal_variations.monsoon.name,
      notes: PROGRAMMATIC_RATE_CARD.seasonal_variations.monsoon.notes
    };
  }
  
  // Regular Season (Jul-Sep) - Moderate demand
  return { 
    cpm: PROGRAMMATIC_RATE_CARD.seasonal_variations.regular.cpm_modifier,
    reach: PROGRAMMATIC_RATE_CARD.seasonal_variations.regular.reach_modifier,
    cvr: PROGRAMMATIC_RATE_CARD.seasonal_variations.regular.cvr_modifier,
    name: PROGRAMMATIC_RATE_CARD.seasonal_variations.regular.name,
    notes: PROGRAMMATIC_RATE_CARD.seasonal_variations.regular.notes
  };
}