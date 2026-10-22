import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as MapPin, D as Globe, G as Building2, H as ChartColumn, I as CircleAlert, J as Award, N as Clock, R as ChevronRight, V as Check, X as ArrowRight, a as User, b as Monitor, c as TrendingUp, f as Smartphone, l as TramFront, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-ul-8h5_d.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-grhXyqPA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dooh-planner-Cof820r_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_dooh_default = "/assets/tool-dooh-DmzrTEab.jpg";
var cities = [
	"Mumbai",
	"Delhi",
	"Bangalore",
	"Chennai",
	"Kolkata",
	"Hyderabad",
	"Pune",
	"Ahmedabad",
	"Jaipur",
	"Lucknow"
];
var venueScreenTypes = {
	"Shopping Mall": [
		"LED Billboard",
		"LCD Panel",
		"Interactive Kiosk",
		"Video Wall",
		"Digital Poster",
		"Elevator Screen"
	],
	"Airport": [
		"LED Billboard",
		"LCD Panel",
		"Interactive Kiosk",
		"Video Wall",
		"Transit Display",
		"Digital Poster",
		"Elevator Screen"
	],
	"Metro Station": [
		"LED Billboard",
		"LCD Panel",
		"Interactive Kiosk",
		"Transit Display",
		"Digital Poster"
	],
	"Corporate Park": [
		"LCD Panel",
		"Video Wall",
		"Digital Poster",
		"Elevator Screen",
		"Interactive Kiosk"
	],
	"Hospital": [
		"LCD Panel",
		"Digital Poster",
		"Elevator Screen",
		"Interactive Kiosk"
	],
	"Gym/Fitness Center": [
		"LCD Panel",
		"Digital Poster",
		"Video Wall"
	],
	"Restaurant/Cafe": ["LCD Panel", "Digital Poster"],
	"Gas Station": [
		"LED Billboard",
		"LCD Panel",
		"Digital Poster",
		"Transit Display"
	],
	"Highway Billboard": [
		"LED Billboard",
		"Unipole LED Screens",
		"Gantries with LED Panels",
		"Toll Plaza LED Screens"
	],
	"University Campus": [
		"LCD Panel",
		"Interactive Kiosk",
		"Video Wall",
		"Digital Poster"
	]
};
var screenSizes = [
	"Small",
	"Medium",
	"Large",
	"Jumbo"
];
var durations = [
	"1 Week",
	"2 Weeks",
	"1 Month",
	"3 Months",
	"6 Months",
	"1 Year"
];
var budgetRanges = [
	"₹50K - ₹1L",
	"₹1L - ₹5L",
	"₹5L - ₹10L",
	"₹10L - ₹25L",
	"₹25L+"
];
var campaignObjectives = [
	"Brand Awareness",
	"Product Launch",
	"Local Promotion",
	"Event Marketing",
	"Sales Drive",
	"App Download"
];
var targetAudiences = [
	"18-25 years",
	"26-35 years",
	"36-45 years",
	"46+ years",
	"Families",
	"Professionals",
	"Students",
	"Shoppers"
];
var DOOH_RATE_DATA = {
	venue_rates: {
		shopping_malls: {
			mumbai: {
				premium_malls: {
					"32_43_inch": {
						daily_rate_inr: 8e3,
						weekly_rate_inr: 5e4,
						monthly_rate_inr: 18e4
					},
					"55_65_inch": {
						daily_rate_inr: 12e3,
						weekly_rate_inr: 75e3,
						monthly_rate_inr: 27e4
					},
					"75_plus_inch": {
						daily_rate_inr: 18e3,
						weekly_rate_inr: 11e4,
						monthly_rate_inr: 4e5
					},
					led_wall: {
						daily_rate_inr: 35e3,
						weekly_rate_inr: 22e4,
						monthly_rate_inr: 8e5
					},
					footfall_per_day: 25e3
				},
				regular_malls: {
					"32_43_inch": {
						daily_rate_inr: 5e3,
						weekly_rate_inr: 32e3,
						monthly_rate_inr: 115e3
					},
					"55_65_inch": {
						daily_rate_inr: 7500,
						weekly_rate_inr: 48e3,
						monthly_rate_inr: 17e4
					},
					footfall_per_day: 15e3
				}
			},
			delhi: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 7500,
					weekly_rate_inr: 47e3,
					monthly_rate_inr: 17e4
				},
				"55_65_inch": {
					daily_rate_inr: 11e3,
					weekly_rate_inr: 7e4,
					monthly_rate_inr: 25e4
				},
				footfall_per_day: 22e3
			} },
			bangalore: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 6500,
					weekly_rate_inr: 45e3,
					monthly_rate_inr: 16e4
				},
				"55_65_inch": {
					daily_rate_inr: 9300,
					weekly_rate_inr: 65e3,
					monthly_rate_inr: 23e4
				},
				footfall_per_day: 2e4
			} },
			chennai: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 5500,
					weekly_rate_inr: 38e3,
					monthly_rate_inr: 135e3
				},
				"55_65_inch": {
					daily_rate_inr: 8e3,
					weekly_rate_inr: 55e3,
					monthly_rate_inr: 195e3
				},
				footfall_per_day: 18e3
			} },
			kolkata: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 5e3,
					weekly_rate_inr: 35e3,
					monthly_rate_inr: 125e3
				},
				"55_65_inch": {
					daily_rate_inr: 7200,
					weekly_rate_inr: 5e4,
					monthly_rate_inr: 18e4
				},
				footfall_per_day: 16e3
			} },
			hyderabad: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 5800,
					weekly_rate_inr: 4e4,
					monthly_rate_inr: 145e3
				},
				"55_65_inch": {
					daily_rate_inr: 8300,
					weekly_rate_inr: 58e3,
					monthly_rate_inr: 205e3
				},
				footfall_per_day: 19e3
			} },
			pune: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 5200,
					weekly_rate_inr: 36e3,
					monthly_rate_inr: 13e4
				},
				"55_65_inch": {
					daily_rate_inr: 7500,
					weekly_rate_inr: 52e3,
					monthly_rate_inr: 185e3
				},
				footfall_per_day: 17e3
			} },
			ahmedabad: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 4600,
					weekly_rate_inr: 32e3,
					monthly_rate_inr: 115e3
				},
				"55_65_inch": {
					daily_rate_inr: 7e3,
					weekly_rate_inr: 48e3,
					monthly_rate_inr: 17e4
				},
				footfall_per_day: 15e3
			} },
			jaipur: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 3600,
					weekly_rate_inr: 25e3,
					monthly_rate_inr: 9e4
				},
				"55_65_inch": {
					daily_rate_inr: 5500,
					weekly_rate_inr: 38e3,
					monthly_rate_inr: 135e3
				},
				footfall_per_day: 12e3
			} },
			lucknow: { premium_malls: {
				"32_43_inch": {
					daily_rate_inr: 3200,
					weekly_rate_inr: 22e3,
					monthly_rate_inr: 8e4
				},
				"55_65_inch": {
					daily_rate_inr: 5e3,
					weekly_rate_inr: 35e3,
					monthly_rate_inr: 125e3
				},
				footfall_per_day: 1e4
			} }
		},
		airports: {
			mumbai: {
				domestic: {
					"55_65_inch": {
						daily_rate_inr: 22e3,
						weekly_rate_inr: 15e4,
						monthly_rate_inr: 55e4
					},
					led_wall: {
						daily_rate_inr: 5e4,
						weekly_rate_inr: 35e4,
						monthly_rate_inr: 12e5
					},
					footfall_per_day: 7e4
				},
				international: {
					"55_65_inch": {
						daily_rate_inr: 36e3,
						weekly_rate_inr: 25e4,
						monthly_rate_inr: 9e5
					},
					led_wall: {
						daily_rate_inr: 8e4,
						weekly_rate_inr: 55e4,
						monthly_rate_inr: 2e6
					},
					footfall_per_day: 4e4
				}
			},
			delhi: {
				domestic: {
					"55_65_inch": {
						daily_rate_inr: 19500,
						weekly_rate_inr: 135e3,
						monthly_rate_inr: 48e4
					},
					led_wall: {
						daily_rate_inr: 46e3,
						weekly_rate_inr: 32e4,
						monthly_rate_inr: 115e4
					},
					footfall_per_day: 8e4
				},
				international: {
					"55_65_inch": {
						daily_rate_inr: 32e3,
						weekly_rate_inr: 22e4,
						monthly_rate_inr: 8e5
					},
					footfall_per_day: 45e3
				}
			},
			bangalore: { domestic: {
				"55_65_inch": {
					daily_rate_inr: 17500,
					weekly_rate_inr: 12e4,
					monthly_rate_inr: 43e4
				},
				footfall_per_day: 6e4
			} },
			chennai: { domestic: {
				"55_65_inch": {
					daily_rate_inr: 13e3,
					weekly_rate_inr: 9e4,
					monthly_rate_inr: 32e4
				},
				led_wall: {
					daily_rate_inr: 29e3,
					weekly_rate_inr: 2e5,
					monthly_rate_inr: 72e4
				},
				footfall_per_day: 45e3
			} },
			kolkata: { domestic: {
				"55_65_inch": {
					daily_rate_inr: 12e3,
					weekly_rate_inr: 85e3,
					monthly_rate_inr: 3e5
				},
				led_wall: {
					daily_rate_inr: 26e3,
					weekly_rate_inr: 18e4,
					monthly_rate_inr: 65e4
				},
				footfall_per_day: 4e4
			} },
			hyderabad: { domestic: {
				"55_65_inch": {
					daily_rate_inr: 13500,
					weekly_rate_inr: 95e3,
					monthly_rate_inr: 34e4
				},
				led_wall: {
					daily_rate_inr: 3e4,
					weekly_rate_inr: 21e4,
					monthly_rate_inr: 75e4
				},
				footfall_per_day: 5e4
			} },
			pune: { domestic: {
				"55_65_inch": {
					daily_rate_inr: 11e3,
					weekly_rate_inr: 75e3,
					monthly_rate_inr: 27e4
				},
				led_wall: {
					daily_rate_inr: 23e3,
					weekly_rate_inr: 16e4,
					monthly_rate_inr: 57e4
				},
				footfall_per_day: 35e3
			} },
			ahmedabad: { domestic: {
				"55_65_inch": {
					daily_rate_inr: 1e4,
					weekly_rate_inr: 7e4,
					monthly_rate_inr: 25e4
				},
				led_wall: {
					daily_rate_inr: 21500,
					weekly_rate_inr: 15e4,
					monthly_rate_inr: 54e4
				},
				footfall_per_day: 3e4
			} }
		},
		metro_stations: {
			mumbai: { premium_stations: {
				"55_65_inch": {
					daily_rate_inr: 8200,
					weekly_rate_inr: 57e3,
					monthly_rate_inr: 205e3
				},
				"32_43_inch": {
					daily_rate_inr: 5500,
					weekly_rate_inr: 38e3,
					monthly_rate_inr: 135e3
				},
				footfall_per_day: 4e4
			} },
			delhi: { premium_stations: {
				"55_65_inch": {
					daily_rate_inr: 7200,
					weekly_rate_inr: 5e4,
					monthly_rate_inr: 18e4
				},
				"32_43_inch": {
					daily_rate_inr: 5e3,
					weekly_rate_inr: 35e3,
					monthly_rate_inr: 125e3
				},
				footfall_per_day: 5e4
			} },
			bangalore: { premium_stations: {
				"55_65_inch": {
					daily_rate_inr: 6500,
					weekly_rate_inr: 45e3,
					monthly_rate_inr: 16e4
				},
				footfall_per_day: 35e3
			} },
			chennai: { premium_stations: {
				"55_65_inch": {
					daily_rate_inr: 5800,
					weekly_rate_inr: 4e4,
					monthly_rate_inr: 145e3
				},
				footfall_per_day: 3e4
			} },
			hyderabad: { premium_stations: {
				"55_65_inch": {
					daily_rate_inr: 6e3,
					weekly_rate_inr: 42e3,
					monthly_rate_inr: 15e4
				},
				footfall_per_day: 32e3
			} },
			kolkata: { premium_stations: {
				"55_65_inch": {
					daily_rate_inr: 5500,
					weekly_rate_inr: 38e3,
					monthly_rate_inr: 135e3
				},
				footfall_per_day: 35e3
			} },
			pune: { premium_stations: {
				"32_43_inch": {
					daily_rate_inr: 4e3,
					weekly_rate_inr: 28e3,
					monthly_rate_inr: 1e5
				},
				"55_65_inch": {
					daily_rate_inr: 5800,
					weekly_rate_inr: 4e4,
					monthly_rate_inr: 145e3
				},
				footfall_per_day: 25e3
			} },
			ahmedabad: { premium_stations: {
				"32_43_inch": {
					daily_rate_inr: 3600,
					weekly_rate_inr: 25e3,
					monthly_rate_inr: 9e4
				},
				"55_65_inch": {
					daily_rate_inr: 5e3,
					weekly_rate_inr: 35e3,
					monthly_rate_inr: 125e3
				},
				footfall_per_day: 22e3
			} },
			jaipur: { premium_stations: {
				"32_43_inch": {
					daily_rate_inr: 3e3,
					weekly_rate_inr: 2e4,
					monthly_rate_inr: 72e3
				},
				"55_65_inch": {
					daily_rate_inr: 4e3,
					weekly_rate_inr: 28e3,
					monthly_rate_inr: 1e5
				},
				footfall_per_day: 18e3
			} },
			lucknow: { premium_stations: {
				"32_43_inch": {
					daily_rate_inr: 2600,
					weekly_rate_inr: 18e3,
					monthly_rate_inr: 65e3
				},
				"55_65_inch": {
					daily_rate_inr: 3600,
					weekly_rate_inr: 25e3,
					monthly_rate_inr: 9e4
				},
				footfall_per_day: 15e3
			} }
		},
		corporate_parks: {
			mumbai: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 7200,
					weekly_rate_inr: 5e4,
					monthly_rate_inr: 18e4
				},
				footfall_per_day: 15e3
			} },
			delhi: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 7e3,
					weekly_rate_inr: 48e3,
					monthly_rate_inr: 17e4
				},
				footfall_per_day: 18e3
			} },
			bangalore: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 6500,
					weekly_rate_inr: 45e3,
					monthly_rate_inr: 16e4
				},
				footfall_per_day: 2e4
			} },
			pune: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 5e3,
					weekly_rate_inr: 35e3,
					monthly_rate_inr: 125e3
				},
				footfall_per_day: 12e3
			} },
			hyderabad: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 5500,
					weekly_rate_inr: 38e3,
					monthly_rate_inr: 135e3
				},
				footfall_per_day: 14e3
			} },
			chennai: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 5200,
					weekly_rate_inr: 36e3,
					monthly_rate_inr: 13e4
				},
				footfall_per_day: 13e3
			} },
			kolkata: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 4600,
					weekly_rate_inr: 32e3,
					monthly_rate_inr: 115e3
				},
				footfall_per_day: 1e4
			} },
			ahmedabad: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 4e3,
					weekly_rate_inr: 28e3,
					monthly_rate_inr: 1e5
				},
				footfall_per_day: 8500
			} },
			jaipur: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 3100,
					weekly_rate_inr: 22e3,
					monthly_rate_inr: 78e3
				},
				footfall_per_day: 6e3
			} },
			lucknow: { premium_parks: {
				"55_65_inch": {
					daily_rate_inr: 2800,
					weekly_rate_inr: 2e4,
					monthly_rate_inr: 72e3
				},
				footfall_per_day: 5500
			} }
		},
		hospitals: {
			mumbai: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 2600,
					weekly_rate_inr: 18e3,
					monthly_rate_inr: 65e3
				},
				"55_65_inch": {
					daily_rate_inr: 4e3,
					weekly_rate_inr: 28e3,
					monthly_rate_inr: 1e5
				},
				footfall_per_day: 8e3
			} },
			delhi: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 2500,
					weekly_rate_inr: 17e3,
					monthly_rate_inr: 6e4
				},
				"55_65_inch": {
					daily_rate_inr: 3800,
					weekly_rate_inr: 26e3,
					monthly_rate_inr: 95e3
				},
				footfall_per_day: 7500
			} },
			bangalore: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 2200,
					weekly_rate_inr: 15e3,
					monthly_rate_inr: 55e3
				},
				"55_65_inch": {
					daily_rate_inr: 3500,
					weekly_rate_inr: 24e3,
					monthly_rate_inr: 85e3
				},
				footfall_per_day: 7e3
			} },
			chennai: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 2e3,
					weekly_rate_inr: 14e3,
					monthly_rate_inr: 5e4
				},
				"55_65_inch": {
					daily_rate_inr: 3200,
					weekly_rate_inr: 22e3,
					monthly_rate_inr: 8e4
				},
				footfall_per_day: 6500
			} },
			kolkata: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 1900,
					weekly_rate_inr: 13e3,
					monthly_rate_inr: 48e3
				},
				"55_65_inch": {
					daily_rate_inr: 3e3,
					weekly_rate_inr: 21e3,
					monthly_rate_inr: 75e3
				},
				footfall_per_day: 6e3
			} },
			hyderabad: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 2100,
					weekly_rate_inr: 14500,
					monthly_rate_inr: 52e3
				},
				"55_65_inch": {
					daily_rate_inr: 3300,
					weekly_rate_inr: 23e3,
					monthly_rate_inr: 82e3
				},
				footfall_per_day: 6800
			} },
			pune: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 1700,
					weekly_rate_inr: 12e3,
					monthly_rate_inr: 43e3
				},
				"55_65_inch": {
					daily_rate_inr: 2700,
					weekly_rate_inr: 19e3,
					monthly_rate_inr: 68e3
				},
				footfall_per_day: 5500
			} },
			ahmedabad: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 1600,
					weekly_rate_inr: 11500,
					monthly_rate_inr: 41e3
				},
				"55_65_inch": {
					daily_rate_inr: 2600,
					weekly_rate_inr: 18500,
					monthly_rate_inr: 66e3
				},
				footfall_per_day: 5200
			} },
			jaipur: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 1300,
					weekly_rate_inr: 9e3,
					monthly_rate_inr: 32e3
				},
				"55_65_inch": {
					daily_rate_inr: 2e3,
					weekly_rate_inr: 14e3,
					monthly_rate_inr: 5e4
				},
				footfall_per_day: 4e3
			} },
			lucknow: { premium_hospitals: {
				"32_43_inch": {
					daily_rate_inr: 1200,
					weekly_rate_inr: 8500,
					monthly_rate_inr: 3e4
				},
				"55_65_inch": {
					daily_rate_inr: 1900,
					weekly_rate_inr: 13500,
					monthly_rate_inr: 48e3
				},
				footfall_per_day: 3800
			} }
		},
		gyms_fitness_centers: {
			mumbai: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1800,
					weekly_rate_inr: 12e3,
					monthly_rate_inr: 45e3
				},
				footfall_per_day: 500
			} },
			delhi: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1600,
					weekly_rate_inr: 11e3,
					monthly_rate_inr: 4e4
				},
				footfall_per_day: 450
			} },
			bangalore: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1400,
					weekly_rate_inr: 1e4,
					monthly_rate_inr: 35e3
				},
				footfall_per_day: 400
			} },
			chennai: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1300,
					weekly_rate_inr: 9e3,
					monthly_rate_inr: 32e3
				},
				footfall_per_day: 380
			} },
			kolkata: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1200,
					weekly_rate_inr: 8500,
					monthly_rate_inr: 3e4
				},
				footfall_per_day: 350
			} },
			hyderabad: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1350,
					weekly_rate_inr: 9500,
					monthly_rate_inr: 34e3
				},
				footfall_per_day: 390
			} },
			pune: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1100,
					weekly_rate_inr: 8e3,
					monthly_rate_inr: 28e3
				},
				footfall_per_day: 320
			} },
			ahmedabad: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 1e3,
					weekly_rate_inr: 7500,
					monthly_rate_inr: 26e3
				},
				footfall_per_day: 300
			} },
			jaipur: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 850,
					weekly_rate_inr: 6e3,
					monthly_rate_inr: 21e3
				},
				footfall_per_day: 250
			} },
			lucknow: { premium_gyms: {
				"32_43_inch": {
					daily_rate_inr: 750,
					weekly_rate_inr: 5500,
					monthly_rate_inr: 19e3
				},
				footfall_per_day: 220
			} }
		},
		restaurants_cafes: {
			mumbai: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 1300,
					weekly_rate_inr: 9e3,
					monthly_rate_inr: 32e3
				},
				footfall_per_day: 300
			} },
			delhi: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 1200,
					weekly_rate_inr: 8500,
					monthly_rate_inr: 3e4
				},
				footfall_per_day: 280
			} },
			bangalore: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 1100,
					weekly_rate_inr: 7500,
					monthly_rate_inr: 27e3
				},
				footfall_per_day: 250
			} },
			chennai: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 1e3,
					weekly_rate_inr: 7e3,
					monthly_rate_inr: 25e3
				},
				footfall_per_day: 230
			} },
			kolkata: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 900,
					weekly_rate_inr: 6500,
					monthly_rate_inr: 23e3
				},
				footfall_per_day: 200
			} },
			hyderabad: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 1050,
					weekly_rate_inr: 7200,
					monthly_rate_inr: 26e3
				},
				footfall_per_day: 240
			} },
			pune: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 850,
					weekly_rate_inr: 6e3,
					monthly_rate_inr: 21e3
				},
				footfall_per_day: 180
			} },
			ahmedabad: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 750,
					weekly_rate_inr: 5500,
					monthly_rate_inr: 19e3
				},
				footfall_per_day: 160
			} },
			jaipur: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 650,
					weekly_rate_inr: 4500,
					monthly_rate_inr: 16e3
				},
				footfall_per_day: 120
			} },
			lucknow: { premium_restaurants: {
				"32_43_inch": {
					daily_rate_inr: 550,
					weekly_rate_inr: 4e3,
					monthly_rate_inr: 14e3
				},
				footfall_per_day: 100
			} }
		},
		gas_stations: {
			mumbai: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 2200,
					weekly_rate_inr: 15e3,
					monthly_rate_inr: 55e3
				},
				footfall_per_day: 1200
			} },
			delhi: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 2e3,
					weekly_rate_inr: 14e3,
					monthly_rate_inr: 5e4
				},
				footfall_per_day: 1100
			} },
			bangalore: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 1700,
					weekly_rate_inr: 12e3,
					monthly_rate_inr: 43e3
				},
				footfall_per_day: 1e3
			} },
			chennai: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 1600,
					weekly_rate_inr: 11e3,
					monthly_rate_inr: 4e4
				},
				footfall_per_day: 950
			} },
			kolkata: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 1500,
					weekly_rate_inr: 10500,
					monthly_rate_inr: 38e3
				},
				footfall_per_day: 900
			} },
			hyderabad: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 1650,
					weekly_rate_inr: 11500,
					monthly_rate_inr: 42e3
				},
				footfall_per_day: 980
			} },
			pune: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 1300,
					weekly_rate_inr: 9e3,
					monthly_rate_inr: 32e3
				},
				footfall_per_day: 800
			} },
			ahmedabad: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 1200,
					weekly_rate_inr: 8500,
					monthly_rate_inr: 3e4
				},
				footfall_per_day: 750
			} },
			jaipur: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 900,
					weekly_rate_inr: 6500,
					monthly_rate_inr: 23e3
				},
				footfall_per_day: 600
			} },
			lucknow: { premium_locations: {
				"32_43_inch": {
					daily_rate_inr: 850,
					weekly_rate_inr: 6e3,
					monthly_rate_inr: 21e3
				},
				footfall_per_day: 550
			} }
		},
		highway_billboards: {
			mumbai: { jumbo_led_wall: {
				daily_rate_inr: 15e3,
				weekly_rate_inr: 1e5,
				monthly_rate_inr: 4e5,
				footfall_per_day: 15e4
			} },
			delhi: { jumbo_led_wall: {
				daily_rate_inr: 14e3,
				weekly_rate_inr: 95e3,
				monthly_rate_inr: 38e4,
				footfall_per_day: 14e4
			} },
			bangalore: { jumbo_led_wall: {
				daily_rate_inr: 13e3,
				weekly_rate_inr: 9e4,
				monthly_rate_inr: 35e4,
				footfall_per_day: 12e4
			} },
			chennai: { jumbo_led_wall: {
				daily_rate_inr: 12e3,
				weekly_rate_inr: 85e3,
				monthly_rate_inr: 32e4,
				footfall_per_day: 11e4
			} },
			kolkata: { jumbo_led_wall: {
				daily_rate_inr: 11e3,
				weekly_rate_inr: 75e3,
				monthly_rate_inr: 3e5,
				footfall_per_day: 1e5
			} },
			hyderabad: { jumbo_led_wall: {
				daily_rate_inr: 11500,
				weekly_rate_inr: 8e4,
				monthly_rate_inr: 31e4,
				footfall_per_day: 115e3
			} },
			pune: { jumbo_led_wall: {
				daily_rate_inr: 1e4,
				weekly_rate_inr: 7e4,
				monthly_rate_inr: 28e4,
				footfall_per_day: 9e4
			} },
			ahmedabad: { jumbo_led_wall: {
				daily_rate_inr: 9e3,
				weekly_rate_inr: 65e3,
				monthly_rate_inr: 25e4,
				footfall_per_day: 85e3
			} },
			jaipur: { jumbo_led_wall: {
				daily_rate_inr: 8e3,
				weekly_rate_inr: 55e3,
				monthly_rate_inr: 22e4,
				footfall_per_day: 7e4
			} },
			lucknow: { jumbo_led_wall: {
				daily_rate_inr: 7e3,
				weekly_rate_inr: 5e4,
				monthly_rate_inr: 18e4,
				footfall_per_day: 6e4
			} }
		},
		university_campus: {
			mumbai: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 900,
					weekly_rate_inr: 6e3,
					monthly_rate_inr: 22e3
				},
				"55_65_inch": {
					daily_rate_inr: 1300,
					weekly_rate_inr: 9e3,
					monthly_rate_inr: 32e3
				},
				footfall_per_day: 5e3
			} },
			delhi: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 800,
					weekly_rate_inr: 5500,
					monthly_rate_inr: 2e4
				},
				"55_65_inch": {
					daily_rate_inr: 1150,
					weekly_rate_inr: 8e3,
					monthly_rate_inr: 28e3
				},
				footfall_per_day: 4500
			} },
			bangalore: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 700,
					weekly_rate_inr: 5e3,
					monthly_rate_inr: 18e3
				},
				"55_65_inch": {
					daily_rate_inr: 1100,
					weekly_rate_inr: 7500,
					monthly_rate_inr: 27e3
				},
				footfall_per_day: 4e3
			} },
			chennai: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 680,
					weekly_rate_inr: 4800,
					monthly_rate_inr: 17e3
				},
				"55_65_inch": {
					daily_rate_inr: 1e3,
					weekly_rate_inr: 7e3,
					monthly_rate_inr: 25e3
				},
				footfall_per_day: 3800
			} },
			kolkata: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 650,
					weekly_rate_inr: 4500,
					monthly_rate_inr: 16e3
				},
				"55_65_inch": {
					daily_rate_inr: 950,
					weekly_rate_inr: 6800,
					monthly_rate_inr: 24e3
				},
				footfall_per_day: 3500
			} },
			hyderabad: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 690,
					weekly_rate_inr: 4900,
					monthly_rate_inr: 17500
				},
				"55_65_inch": {
					daily_rate_inr: 1050,
					weekly_rate_inr: 7200,
					monthly_rate_inr: 26e3
				},
				footfall_per_day: 3900
			} },
			pune: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 580,
					weekly_rate_inr: 4e3,
					monthly_rate_inr: 14500
				},
				"55_65_inch": {
					daily_rate_inr: 850,
					weekly_rate_inr: 6e3,
					monthly_rate_inr: 21e3
				},
				footfall_per_day: 3e3
			} },
			ahmedabad: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 550,
					weekly_rate_inr: 3800,
					monthly_rate_inr: 13500
				},
				"55_65_inch": {
					daily_rate_inr: 780,
					weekly_rate_inr: 5500,
					monthly_rate_inr: 19500
				},
				footfall_per_day: 2800
			} },
			jaipur: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 430,
					weekly_rate_inr: 3e3,
					monthly_rate_inr: 10800
				},
				"55_65_inch": {
					daily_rate_inr: 650,
					weekly_rate_inr: 4500,
					monthly_rate_inr: 16e3
				},
				footfall_per_day: 2e3
			} },
			lucknow: { premium_colleges: {
				"32_43_inch": {
					daily_rate_inr: 400,
					weekly_rate_inr: 2800,
					monthly_rate_inr: 1e4
				},
				"55_65_inch": {
					daily_rate_inr: 600,
					weekly_rate_inr: 4200,
					monthly_rate_inr: 15e3
				},
				footfall_per_day: 1800
			} }
		}
	},
	rate_multipliers: {
		audience_targeting: {
			"18_25_years": 1.2,
			"26_35_years": 1.3,
			"36_45_years": 1.1,
			"46_plus_years": 1,
			"families": 1.15,
			"professionals": 1.4,
			"students": 1.1,
			"shoppers": 1.2
		},
		campaign_objectives: {
			"brand_awareness": 1,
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
			kolkata: 1,
			hyderabad: 1.1,
			pune: 1.05,
			ahmedabad: 1,
			jaipur: .9,
			lucknow: .85
		}
	}
};
function calculateDOOHEstimate(formData) {
	const { targetCities, venueType, screenType, screenSize, duration, targetAudience, objective } = formData;
	if (!targetCities || targetCities.length === 0 || !venueType || !screenSize || !duration || !targetAudience || !objective) return {
		estimatedCost: 0,
		estimatedReach: 0,
		costPerThousand: 0,
		rateBreakdown: null
	};
	const cityKey = targetCities[0].toLowerCase();
	const venueKey = venueType.toLowerCase().replace(/\s+/g, "_").replace("/", "_");
	const durationKey = duration.toLowerCase().replace(/\s+/g, "_");
	const screenSizeMap = {
		"Small": "32_43_inch",
		"Medium": "55_65_inch",
		"Large": "75_plus_inch",
		"Jumbo": "led_wall"
	};
	let screenKey;
	if (venueKey === "highway_billboard") screenKey = "jumbo_led_wall";
	else {
		screenKey = screenSizeMap[screenSize];
		if (!screenKey) screenKey = {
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
		}[screenType] || "55_65_inch";
	}
	let venueData = null;
	let footfall = 0;
	let baseRate = 0;
	if (venueKey === "shopping_mall" && DOOH_RATE_DATA.venue_rates.shopping_malls[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.shopping_malls[cityKey].premium_malls;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "airport" && DOOH_RATE_DATA.venue_rates.airports[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.airports[cityKey].domestic;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "metro_station" && DOOH_RATE_DATA.venue_rates.metro_stations[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.metro_stations[cityKey].premium_stations;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "corporate_park" && DOOH_RATE_DATA.venue_rates.corporate_parks[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.corporate_parks[cityKey].premium_parks;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "hospital" && DOOH_RATE_DATA.venue_rates.hospitals[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.hospitals[cityKey].premium_hospitals;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "gym_fitness_center" && DOOH_RATE_DATA.venue_rates.gyms_fitness_centers[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.gyms_fitness_centers[cityKey].premium_gyms;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "restaurant_cafe" && DOOH_RATE_DATA.venue_rates.restaurants_cafes[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.restaurants_cafes[cityKey].premium_restaurants;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "gas_station" && DOOH_RATE_DATA.venue_rates.gas_stations[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.gas_stations[cityKey].premium_locations;
		footfall = venueData?.footfall_per_day || 0;
	} else if (venueKey === "highway_billboard") {
		const highwayData = DOOH_RATE_DATA.venue_rates.highway_billboards;
		if (highwayData && highwayData[cityKey]) {
			venueData = highwayData[cityKey];
			footfall = venueData?.jumbo_led_wall?.footfall_per_day || 0;
		} else if (highwayData && Object.keys(highwayData).length > 0) {
			venueData = highwayData[Object.keys(highwayData)[0]];
			footfall = venueData?.jumbo_led_wall?.footfall_per_day || 5e3;
		} else {
			venueData = { jumbo_led_wall: {
				daily_rate_inr: 15e3,
				weekly_rate_inr: 1e5,
				monthly_rate_inr: 4e5,
				footfall_per_day: 5e3
			} };
			footfall = 5e3;
		}
	} else if (venueKey === "university_campus" && DOOH_RATE_DATA.venue_rates.university_campus[cityKey]) {
		venueData = DOOH_RATE_DATA.venue_rates.university_campus[cityKey].premium_colleges;
		footfall = venueData?.footfall_per_day || 0;
	}
	if (!venueData || !venueData[screenKey]) {
		const availableSizes = Object.keys(venueData || {}).filter((key) => key !== "footfall_per_day");
		if (availableSizes.length > 0) screenKey = availableSizes[0];
		else {
			const defaultRates = {
				"32_43_inch": {
					daily_rate_inr: 5e3,
					weekly_rate_inr: 35e3,
					monthly_rate_inr: 12e4
				},
				"55_65_inch": {
					daily_rate_inr: 8e3,
					weekly_rate_inr: 55e3,
					monthly_rate_inr: 2e5
				},
				"75_plus_inch": {
					daily_rate_inr: 12e3,
					weekly_rate_inr: 85e3,
					monthly_rate_inr: 3e5
				},
				led_wall: {
					daily_rate_inr: 2e4,
					weekly_rate_inr: 14e4,
					monthly_rate_inr: 5e5
				},
				jumbo_led_wall: {
					daily_rate_inr: 15e3,
					weekly_rate_inr: 1e5,
					monthly_rate_inr: 4e5
				}
			};
			venueData = {
				...defaultRates[screenKey] || defaultRates["55_65_inch"],
				footfall_per_day: 5e3
			};
			footfall = 5e3;
		}
	}
	if (durationKey === "1_week") baseRate = venueData[screenKey].weekly_rate_inr || venueData[screenKey].daily_rate_inr * 7;
	else if (durationKey === "1_month") baseRate = venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4;
	else if (durationKey === "2_weeks") baseRate = (venueData[screenKey].weekly_rate_inr || venueData[screenKey].daily_rate_inr * 7) * 1.8;
	else if (durationKey === "3_months") baseRate = (venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4) * 2.8;
	else if (durationKey === "6_months") baseRate = (venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4) * 5;
	else if (durationKey === "1_year") baseRate = (venueData[screenKey].monthly_rate_inr || venueData[screenKey].weekly_rate_inr * 4) * 12;
	else baseRate = venueData[screenKey].weekly_rate_inr || venueData[screenKey].daily_rate_inr * 7;
	const audienceKey = targetAudience.toLowerCase().replace(/\s+/g, "_").replace("-", "_");
	const audienceMultiplier = DOOH_RATE_DATA.rate_multipliers.audience_targeting[audienceKey] || 1;
	const objectiveKey = objective.toLowerCase().replace(/\s+/g, "_");
	const objectiveMultiplier = DOOH_RATE_DATA.rate_multipliers.campaign_objectives[objectiveKey] || 1;
	const cityTierMultiplier = DOOH_RATE_DATA.rate_multipliers.city_tier_multipliers[cityKey] || 1;
	const finalCost = Math.round(baseRate * audienceMultiplier * objectiveMultiplier * cityTierMultiplier);
	const durationDays = durationKey === "1_week" ? 7 : durationKey === "2_weeks" ? 14 : durationKey === "1_month" ? 30 : durationKey === "3_months" ? 90 : durationKey === "6_months" ? 180 : durationKey === "1_year" ? 365 : 7;
	const visibilityFactor = .8;
	const calculatedReach = Math.round((footfall > 0 ? footfall : 100) * durationDays * visibilityFactor);
	return {
		estimatedCost: finalCost,
		estimatedReach: calculatedReach,
		costPerThousand: calculatedReach > 0 ? Math.round(finalCost / calculatedReach * 1e3) : 0,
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
function DOOHPlanner() {
	(0, import_react.useEffect)(() => {
		const style = document.createElement("style");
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
	const [currentStep, setCurrentStep] = (0, import_react.useState)(1);
	const [formData, setFormData] = (0, import_react.useState)({
		fullName: "",
		email: "",
		phone: "",
		company: "",
		targetCities: [],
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
	const [showEstimate, setShowEstimate] = (0, import_react.useState)(false);
	const [estimate, setEstimate] = (0, import_react.useState)(null);
	const formRef = (0, import_react.useRef)(null);
	const estimateRef = (0, import_react.useRef)(null);
	const handleNextStep = () => {
		if (currentStep < 3) setCurrentStep(currentStep + 1);
	};
	const handlePrevStep = () => {
		if (currentStep > 1) setCurrentStep(currentStep - 1);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!formData.phone || formData.phone.length !== 10) {
			alert("Please enter a valid 10-digit phone number");
			return;
		}
		const calculatedEstimate = calculateDOOHEstimate(formData);
		setEstimate(calculatedEstimate);
		setShowEstimate(true);
		setTimeout(() => {
			estimateRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 100);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full py-8 md:py-12 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 gap-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl md:text-5xl tracking-tight text-foreground mb-4",
								children: "Plan & Estimate Your DOOH Campaign in Minutes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-4",
								children: "SmartAds DOOH Planner lets you target by city, venue, screen type, and more—with expert tips at every step. Build data-driven outdoor campaigns that reach your audience where they live, work, and shop."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "gap-2",
								onClick: () => formRef.current?.scrollIntoView({
									behavior: "smooth",
									block: "start"
								}),
								children: ["Start My DOOH Campaign Plan ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_dooh_default,
								alt: "DOOH Planning Tool",
								className: "rounded-lg shadow-lg max-w-full h-auto"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-6xl mx-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
						children: [
							{
								title: "Digital Billboards",
								desc: "High-impact outdoor LED displays",
								icon: Monitor
							},
							{
								title: "Mall Screens",
								desc: "Indoor retail environment displays",
								icon: Building2
							},
							{
								title: "Transit Media",
								desc: "Metro, bus, and airport screens",
								icon: TramFront
							},
							{
								title: "Smart Analytics",
								desc: "Real-time campaign insights",
								icon: ChartColumn
							}
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-white hover:shadow-lg transition-all duration-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-6 w-6 text-primary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: item.desc
									})
								]
							})
						}, index))
					})
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "How DOOH Planning Works"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Plan your digital out-of-home campaign in minutes with AI-powered recommendations"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
						children: [
							{
								step: 1,
								title: "Fill Details",
								desc: "Enter your contact information to get started with the DOOH campaign planning process.",
								icon: User
							},
							{
								step: 2,
								title: "Location & Venue",
								desc: "Select target cities, venue type, screen type, and screen size for your campaign.",
								icon: MapPin
							},
							{
								step: 3,
								title: "Duration & Budget",
								desc: "Set campaign duration, budget range, objectives, and target audience demographics.",
								icon: Clock
							},
							{
								step: 4,
								title: "Submit & Get Estimates",
								desc: "Submit your requirements and receive instant cost estimates and campaign projections.",
								icon: ChartColumn
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-8 w-8 text-primary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm font-semibold text-primary mb-2",
									children: ["Step ", item.step]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-2",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: item.desc
								})
							]
						}, item.step))
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				ref: formRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-6xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-3xl tracking-tight mb-3",
								children: "DOOH Campaign Planner"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground max-w-2xl",
								children: "Build your digital out-of-home campaign step by step"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
							onSubmit: handleSubmit,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-6 rounded-sm border border-border bg-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "font-display text-2xl tracking-tight mb-2",
												children: [
													currentStep === 1 && "Campaign Basics & Location",
													currentStep === 2 && "Campaign Duration & Budget",
													currentStep === 3 && "Contact Information"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-muted-foreground mb-6",
												children: [
													currentStep === 1 && "Set up your campaign foundation",
													currentStep === 2 && "Define your campaign timeline and budget",
													currentStep === 3 && "Enter your contact details to get your estimate"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between",
												children: [
													1,
													2,
													3
												].map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-col items-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${step <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
														children: step
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs text-muted-foreground mt-2 font-medium",
														children: step === 1 ? "Basics" : step === 2 ? "Details" : "Contact"
													})]
												}, step))
											})
										]
									}),
									currentStep === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6 mb-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-sm border border-border bg-muted/30",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "font-semibold text-lg mb-2",
													children: "Campaign Summary"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mb-4",
													children: "Review your campaign details before submission"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-4 text-sm",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "City:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.targetCities[0] || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Venue:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.venueType || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Screen:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.screenType || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Size:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.screenSize || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Duration:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.duration || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Budget:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.budgetRange || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Objective:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.objective || "Not selected"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground",
															children: "Audience:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-medium",
															children: formData.targetAudience || "Any"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "col-span-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-muted-foreground",
																children: "Special Preferences:"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "ml-2 font-medium",
																children: formData.specialPreferences || "None"
															})]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-4",
													children: "You can go back to any step to make changes"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-sm border border-border bg-muted/30",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "font-semibold text-lg mb-2",
													children: "Get Your DOOH Campaign Estimate"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mb-4",
													children: "Enter your details to view your tailored DOOH campaign estimate and screen recommendations."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-4",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "fullName",
															children: "Full Name *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "fullName",
															placeholder: "Your full name",
															value: formData.fullName,
															onChange: (e) => setFormData({
																...formData,
																fullName: e.target.value
															}),
															required: true
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "email",
															children: "Email Address *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "email",
															type: "email",
															placeholder: "Your work email",
															value: formData.email,
															onChange: (e) => setFormData({
																...formData,
																email: e.target.value
															}),
															required: true
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "phone",
															children: "Phone Number *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium",
																children: "+91"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																id: "phone",
																placeholder: "Enter 10-digit phone number",
																value: formData.phone,
																onChange: (e) => {
																	const value = e.target.value.replace(/\D/g, "").slice(0, 10);
																	setFormData({
																		...formData,
																		phone: value
																	});
																},
																required: true,
																className: "rounded-l-none",
																maxLength: 10
															})]
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "company",
															children: "Company Name (Optional)"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "company",
															placeholder: "Enter company name (optional)",
															value: formData.company,
															onChange: (e) => setFormData({
																...formData,
																company: e.target.value
															})
														})] })
													]
												})
											]
										})]
									}),
									currentStep === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.targetCities[0] || "",
												onValueChange: (value) => setFormData({
													...formData,
													targetCities: [value]
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select your target city" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: cities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: city,
													children: city
												}, city)) })]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Venue Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.venueType,
												onValueChange: (value) => {
													const currentScreenTypeValid = (venueScreenTypes[value] || []).includes(formData.screenType);
													setFormData({
														...formData,
														venueType: value,
														screenType: currentScreenTypeValid ? formData.screenType : ""
													});
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select venue type" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
													"Shopping Mall",
													"Airport",
													"Metro Station",
													"Corporate Park",
													"Hospital",
													"Gym/Fitness Center",
													"Restaurant/Cafe",
													"Gas Station",
													"Highway Billboard",
													"University Campus"
												].map((venue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: venue,
													children: venue
												}, venue)) })]
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Screen Configuration" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-4",
												children: "Configure your screen type and size preferences"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid md:grid-cols-2 gap-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Screen Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.screenType,
													onValueChange: (value) => setFormData({
														...formData,
														screenType: value
													}),
													disabled: !formData.venueType,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: formData.venueType ? "Choose screen type" : "Select venue first" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: (venueScreenTypes[formData.venueType] || []).map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: type,
														children: type
													}, type)) })]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Screen Size" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.screenSize,
													onValueChange: (value) => setFormData({
														...formData,
														screenSize: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select size" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: screenSizes.map((size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: size,
														children: size
													}, size)) })]
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-4",
												children: "Board dimensions vary by category. Sizes are classified as Small, Medium, Large, or Jumbo, and will be confirmed based on availability."
											})
										] })]
									}),
									currentStep === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-8",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign Timeline" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mb-4",
													children: "Set your campaign start date and duration"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid md:grid-cols-2 gap-6",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Start Date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														type: "date",
														value: formData.startDate,
														onChange: (e) => setFormData({
															...formData,
															startDate: e.target.value
														})
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Duration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: formData.duration,
														onValueChange: (value) => setFormData({
															...formData,
															duration: value
														}),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select duration" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: durations.map((duration) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: duration,
															children: duration
														}, duration)) })]
													})] })]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Budget Range" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.budgetRange,
												onValueChange: (value) => setFormData({
													...formData,
													budgetRange: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select your campaign budget range" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: budgetRanges.map((range) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: range,
													children: range
												}, range)) })]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign Objective" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.objective,
												onValueChange: (value) => setFormData({
													...formData,
													objective: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Define the primary goal of your campaign" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: campaignObjectives.map((objective) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: objective,
													children: objective
												}, objective)) })]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target Audience (Optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.targetAudience,
												onValueChange: (value) => setFormData({
													...formData,
													targetAudience: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Specify your target audience for better targeting" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: targetAudiences.map((audience) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: audience,
													children: audience
												}, audience)) })]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Special Preferences (Optional)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mb-4",
													children: "Any specific preferences? e.g., proximity to competitors, preferred neighborhoods, specific POIs, etc."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													placeholder: "Enter your special preferences",
													value: formData.specialPreferences,
													onChange: (e) => setFormData({
														...formData,
														specialPreferences: e.target.value
													})
												})
											] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between pt-8",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											disabled: currentStep === 1,
											onClick: handlePrevStep,
											className: "px-6",
											children: "Previous"
										}), currentStep === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "submit",
											className: "px-6 bg-red-600 hover:bg-red-700 text-white",
											children: ["Submit & Show Estimate ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 ml-2" })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											onClick: handleNextStep,
											className: "px-6 bg-red-600 hover:bg-red-700 text-white",
											children: ["Next Step ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 ml-2" })]
										})]
									})
								]
							})
						})]
					})
				})
			}),
			showEstimate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				ref: estimateRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-6xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-3xl tracking-tight mb-4",
									children: "Your DOOH Campaign Estimate"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground max-w-2xl mx-auto",
									children: "Based on your campaign parameters, here's your estimated cost and reach."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "mb-4 bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Campaign Summary" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Target City:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.targetCities[0] || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Venue Type:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.venueType || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Screen Type:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.screenType || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Screen Size:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.screenSize || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Duration:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.duration || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Budget Range:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.budgetRange || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Objective:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.objective || "Not selected"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Target Audience:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 font-medium",
											children: formData.targetAudience || "Any"
										})] })
									]
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "mb-4 bg-white bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-8 pb-8 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm text-muted-foreground mb-2 uppercase tracking-wider",
											children: "Final Campaign Cost"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-3xl sm:text-4xl lg:text-5xl break-words font-bold text-primary mb-2",
											children: ["₹", estimate.estimatedCost.toLocaleString()]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm text-muted-foreground",
											children: "Estimated total investment for your DOOH campaign"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-6 mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white bg-primary/5 border-primary/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground mb-2",
												children: "Estimated Reach"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-3xl font-bold text-primary",
												children: [(estimate.estimatedReach / 1e3).toFixed(0), "K"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground mt-2",
												children: "Total impressions"
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white bg-primary/5 border-primary/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm text-muted-foreground mb-2",
												children: "Cost per Thousand"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-3xl font-bold text-primary",
												children: ["₹", estimate.costPerThousand]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground mt-2",
												children: "CPT (Cost Per Thousand)"
											})
										]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
										className: "pt-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5 text-amber-600 dark:text-amber-500 mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold text-amber-900 dark:text-amber-100 mb-2",
												children: "Important Note"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-amber-800 dark:text-amber-200 leading-relaxed",
												children: "The rates mentioned in this estimate are approximate and are subject to change based on market conditions, media owner pricing, inventory availability, campaign duration, location, seasonality, and other commercial factors. Upon confirmation of your campaign requirements, our team will coordinate with the respective media partners to obtain the latest availability and provide you with the exact final rates before proceeding with the campaign."
											})] })]
										})
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mt-6 grid gap-3 sm:flex sm:flex-wrap sm:justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => setShowEstimate(false),
									variant: "outline",
									children: "Modify Campaign Parameters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
									toolType: "dooh",
									formData: {
										...formData,
										locations: formData.targetCities
									},
									estimates: estimate,
									buttonText: "Download PDF",
									size: "lg"
								})]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "DOOH Formats Explained"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Understand the different digital out-of-home advertising formats and their best use cases."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 gap-6",
						children: [
							{
								title: "Digital Billboards",
								desc: "Large LED displays on highways and major roads. High visibility, massive reach, perfect for brand awareness campaigns.",
								icon: Monitor
							},
							{
								title: "Mall Panels",
								desc: "LCD/LED screens in shopping malls. High dwell time, targeted retail audience, perfect for product promotions.",
								icon: Building2
							},
							{
								title: "Transit Displays",
								desc: "Screens in metro stations, bus stops, airports. Captive audience, repetitive exposure, ideal for local campaigns.",
								icon: TramFront
							},
							{
								title: "Interactive Screens",
								desc: "Touch-enabled kiosks and displays. High engagement, data collection, perfect for interactive campaigns.",
								icon: Smartphone
							}
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-white hover:shadow-lg transition-all duration-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-6 w-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-2",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: item.desc
									})] })]
								})
							})
						}, index))
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-3xl tracking-tight mb-4",
								children: "Want Expert Help?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground max-w-2xl mx-auto",
								children: "Get personalized guidance from our DOOH advertising specialists to maximize your campaign effectiveness"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "10+ Years Experience"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Our team has managed DOOH campaigns since the inception, understanding every nuance of the ecosystem."
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Customized Strategy"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Get tailored recommendations based on your brand, budget, and campaign objectives."
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Direct Media Access"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Leverage our direct relationships with DOOH media owners and venue partners across India."
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "pt-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-8 w-8 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Negotiated Rates"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Access volume discounts and preferential rates that individual advertisers can't secure."
											})
										]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "p-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid md:grid-cols-2 gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold mb-4",
										children: "What You'll Get:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Comprehensive media plan with optimal mix"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Competitive rate negotiations"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Creative strategy recommendations"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Real-time campaign monitoring"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Performance optimization throughout campaign"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 p-3 bg-white rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: "Post-campaign analysis and insights"
												})]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col justify-center items-center text-center p-6 bg-white rounded-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-12 w-12 text-primary mb-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-2",
												children: "Expert Consultation"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-4",
												children: "Get personalized guidance from our specialists"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												size: "lg",
												className: "w-full",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "tel:9004001000",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 mr-2" }), "Call 9004001000"]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground mt-3",
												children: "Available 24/7 for immediate assistance"
											})
										]
									})]
								})
							})
						})
					]
				})
			}) })
		]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DOOHPlanner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
