import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as MapPin, D as Globe, H as ChartColumn, J as Award, N as Clock, V as Check, X as ArrowRight, Z as ArrowLeft, _ as Play, c as TrendingUp, h as Radio, i as Users, p as Shield, t as Zap, u as Target, v as Phone } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { t as Slider } from "./slider-DbrOXXIZ.mjs";
import { n as CardContent, t as Card } from "./card-ul-8h5_d.mjs";
import { t as Separator } from "./separator-B1noE-GR.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-grhXyqPA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/radio-planner-DraCGwp8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_radio_default = "/assets/tool-radio-DqpaDwlu.jpg";
var cities = [
	"Mumbai",
	"Delhi",
	"Bangalore",
	"Chennai",
	"Kolkata",
	"Pune",
	"Hyderabad",
	"Ahmedabad",
	"Surat",
	"Jaipur",
	"Lucknow",
	"Coimbatore",
	"Nagpur",
	"Indore",
	"Bhopal",
	"Visakhapatnam",
	"Kanpur",
	"Patna",
	"Kochi",
	"Chandigarh",
	"Amritsar",
	"Jamshedpur",
	"Raipur"
];
var cityStationRates = {
	"Mumbai": {
		"Radio Mirchi": {
			rate: 900,
			impressions: 33e5
		},
		"Red FM": {
			rate: 1e3,
			impressions: 29e5
		},
		"Radio City": {
			rate: 850,
			impressions: 25e5
		},
		"Big FM": {
			rate: 950,
			impressions: 26e5
		},
		"Fever FM": {
			rate: 800,
			impressions: 23e5
		},
		"Radio One": {
			rate: 650,
			impressions: 18e5
		},
		"Radio Nasha": {
			rate: 800,
			impressions: 19e5
		},
		"Ishq FM": {
			rate: 600,
			impressions: 1e6
		},
		"Vividh Bharati": {
			rate: 650,
			impressions: 544e3
		},
		"FM Rainbow": {
			rate: 900,
			impressions: 443e3
		},
		"FM Gold": {
			rate: 1e3,
			impressions: 1e6
		},
		"Magic FM": {
			rate: 600,
			impressions: 0
		},
		"Air FM": {
			rate: 1e3,
			impressions: 0
		}
	},
	"Delhi": {
		"Radio Mirchi": {
			rate: 900,
			impressions: 43e5
		},
		"Red FM": {
			rate: 900,
			impressions: 27e5
		},
		"Radio City": {
			rate: 850,
			impressions: 18e5
		},
		"Fever FM": {
			rate: 750,
			impressions: 19e5
		},
		"Radio One": {
			rate: 750,
			impressions: 1e6
		},
		"Radio Nasha": {
			rate: 750,
			impressions: 0
		},
		"Big FM": {
			rate: 750,
			impressions: 22e5
		},
		"Ishq FM": {
			rate: 600,
			impressions: 693e3
		},
		"Vividh Bharati": {
			rate: 650,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 900,
			impressions: 0
		},
		"FM Gold": {
			rate: 1e3,
			impressions: 15e5
		},
		"Punjabi Fever": {
			rate: 650,
			impressions: 0
		},
		"Air FM": {
			rate: 1e3,
			impressions: 0
		}
	},
	"Bangalore": {
		"Radio Mirchi": {
			rate: 600,
			impressions: 18e5
		},
		"Red FM": {
			rate: 600,
			impressions: 13e5
		},
		"Radio City": {
			rate: 600,
			impressions: 17e5
		},
		"Fever FM": {
			rate: 500,
			impressions: 11e5
		},
		"Radio One": {
			rate: 450,
			impressions: 1e6
		},
		"Radio Indigo": {
			rate: 400,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 650,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 800,
			impressions: 481e3
		},
		"Big FM": {
			rate: 600,
			impressions: 24e5
		},
		"Air FM": {
			rate: 800,
			impressions: 0
		}
	},
	"Chennai": {
		"Hello FM": {
			rate: 500,
			impressions: 13e5
		},
		"Suryan FM": {
			rate: 1e3,
			impressions: 12e5
		},
		"Radio Mirchi": {
			rate: 550,
			impressions: 945e3
		},
		"Radio City": {
			rate: 500,
			impressions: 67e4
		},
		"Big FM": {
			rate: 500,
			impressions: 601e3
		},
		"Radio One": {
			rate: 400,
			impressions: 357e3
		},
		"Fever FM": {
			rate: 350,
			impressions: 272e3
		},
		"Red FM": {
			rate: 650,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 800,
			impressions: 351e3
		},
		"Vividh Bharati": {
			rate: 650,
			impressions: 277e3
		},
		"FM Gold": {
			rate: 800,
			impressions: 184e3
		},
		"Air FM": {
			rate: 800,
			impressions: 0
		}
	},
	"Hyderabad": {
		"Radio Mirchi": {
			rate: 650,
			impressions: 761e3
		},
		"Red FM": {
			rate: 700,
			impressions: 682e3
		},
		"Radio City": {
			rate: 1e3,
			impressions: 0
		},
		"Big FM": {
			rate: 450,
			impressions: 511e3
		},
		"Fever FM": {
			rate: 500,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 650,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 700,
			impressions: 0
		},
		"Air FM": {
			rate: 700,
			impressions: 0
		}
	},
	"Kolkata": {
		"Radio Mirchi": {
			rate: 600,
			impressions: 959e3
		},
		"Red FM": {
			rate: 600,
			impressions: 0
		},
		"Radio City": {
			rate: 500,
			impressions: 0
		},
		"Fever FM": {
			rate: 300,
			impressions: 398e3
		},
		"Radio One": {
			rate: 350,
			impressions: 33e4
		},
		"Big FM": {
			rate: 450,
			impressions: 0
		},
		"Ishq FM": {
			rate: 550,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 600,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 700,
			impressions: 0
		},
		"FM Gold": {
			rate: 800,
			impressions: 26e4
		},
		"Air FM": {
			rate: 700,
			impressions: 0
		}
	},
	"Pune": {
		"Radio Mirchi": {
			rate: 550,
			impressions: 16e5
		},
		"Radio City": {
			rate: 400,
			impressions: 11e5
		},
		"Red FM": {
			rate: 400,
			impressions: 12e5
		},
		"Fever FM": {
			rate: 350,
			impressions: 647e3
		},
		"Big FM": {
			rate: 300,
			impressions: 518e3
		},
		"Radio One": {
			rate: 400,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 650,
			impressions: 758e3
		},
		"Air FM": {
			rate: 650,
			impressions: 211e3
		}
	},
	"Jaipur": {
		"Radio Mirchi": {
			rate: 350,
			impressions: 998e3
		},
		"Radio City": {
			rate: 350,
			impressions: 769e3
		},
		"Red FM": {
			rate: 275,
			impressions: 747e3
		},
		"MY FM": {
			rate: 350,
			impressions: 881e3
		},
		"FM Tadka": {
			rate: 350,
			impressions: 826e3
		},
		"Vividh Bharati": {
			rate: 500,
			impressions: 0
		}
	},
	"Lucknow": {
		"Radio Mirchi": {
			rate: 350,
			impressions: 737e3
		},
		"Radio City": {
			rate: 400,
			impressions: 479e3
		},
		"Red FM": {
			rate: 350,
			impressions: 468e3
		},
		"Big FM": {
			rate: 250,
			impressions: 233e3
		},
		"FM Rainbow": {
			rate: 650,
			impressions: 438e3
		},
		"Vividh Bharati": {
			rate: 500,
			impressions: 3e5
		},
		"Fever FM": {
			rate: 300,
			impressions: 0
		},
		"Air FM": {
			rate: 650,
			impressions: 0
		}
	},
	"Coimbatore": {
		"Hello FM": {
			rate: 400,
			impressions: 0
		},
		"Suryan FM": {
			rate: 500,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 500,
			impressions: 0
		},
		"Radio Mirchi": {
			rate: 300,
			impressions: 0
		},
		"Radio City": {
			rate: 300,
			impressions: 0
		},
		"Red FM": {
			rate: 300,
			impressions: 0
		},
		"Air FM": {
			rate: 500,
			impressions: 0
		}
	},
	"Nagpur": {
		"Radio Mirchi": {
			rate: 300,
			impressions: 0
		},
		"MY FM": {
			rate: 300,
			impressions: 565e3
		},
		"Radio City": {
			rate: 300,
			impressions: 495e3
		},
		"Red FM": {
			rate: 350,
			impressions: 0
		},
		"Big FM": {
			rate: 275,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 450,
			impressions: 0
		},
		"Air FM": {
			rate: 450,
			impressions: 0
		}
	},
	"Indore": {
		"Radio Mirchi": {
			rate: 350,
			impressions: 0
		},
		"MY FM": {
			rate: 350,
			impressions: 0
		},
		"Red FM": {
			rate: 325,
			impressions: 0
		},
		"Big FM": {
			rate: 250,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 400,
			impressions: 0
		},
		"Air FM": {
			rate: 400,
			impressions: 0
		}
	},
	"Bhopal": {
		"Radio Mirchi": {
			rate: 300,
			impressions: 353e3
		},
		"MY FM": {
			rate: 325,
			impressions: 273e3
		},
		"Red FM": {
			rate: 300,
			impressions: 0
		},
		"Big FM": {
			rate: 225,
			impressions: 207e3
		},
		"Vividh Bharati": {
			rate: 400,
			impressions: 0
		},
		"Air FM": {
			rate: 400,
			impressions: 0
		}
	},
	"Visakhapatnam": {
		"Radio Mirchi": {
			rate: 300,
			impressions: 0
		},
		"Radio City": {
			rate: 300,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 500,
			impressions: 0
		},
		"Air FM": {
			rate: 400,
			impressions: 0
		}
	},
	"Surat": {
		"Radio Mirchi": {
			rate: 350,
			impressions: 0
		},
		"MY FM": {
			rate: 325,
			impressions: 0
		},
		"Radio City": {
			rate: 325,
			impressions: 0
		},
		"Red FM": {
			rate: 325,
			impressions: 0
		},
		"Big FM": {
			rate: 325,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 550,
			impressions: 542e3
		}
	},
	"Kanpur": {
		"Radio Mirchi": {
			rate: 250,
			impressions: 0
		},
		"Fever FM": {
			rate: 275,
			impressions: 0
		},
		"Radio City": {
			rate: 275,
			impressions: 0
		},
		"Red FM": {
			rate: 250,
			impressions: 0
		},
		"Big FM": {
			rate: 250,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 450,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 400,
			impressions: 0
		},
		"Air FM": {
			rate: 450,
			impressions: 0
		}
	},
	"Patna": {
		"Radio Mirchi": {
			rate: 300,
			impressions: 0
		},
		"Radio City": {
			rate: 275,
			impressions: 0
		},
		"Red FM": {
			rate: 275,
			impressions: 0
		},
		"Big FM": {
			rate: 275,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 450,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 400,
			impressions: 0
		},
		"Air FM": {
			rate: 400,
			impressions: 0
		}
	},
	"Kochi": {
		"Club FM": {
			rate: 400,
			impressions: 0
		},
		"Radio Mango": {
			rate: 400,
			impressions: 0
		},
		"Radio Mirchi": {
			rate: 350,
			impressions: 0
		},
		"Red FM": {
			rate: 500,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 450,
			impressions: 0
		},
		"Air FM": {
			rate: 450,
			impressions: 0
		}
	},
	"Chandigarh": {
		"Radio Mirchi": {
			rate: 350,
			impressions: 0
		},
		"MY FM": {
			rate: 400,
			impressions: 0
		},
		"Red FM": {
			rate: 350,
			impressions: 0
		},
		"Big FM": {
			rate: 300,
			impressions: 0
		},
		"FM Rainbow": {
			rate: 450,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 400,
			impressions: 0
		}
	},
	"Amritsar": {
		"Radio Mirchi": {
			rate: 300,
			impressions: 0
		},
		"MY FM": {
			rate: 300,
			impressions: 0
		},
		"Red FM": {
			rate: 300,
			impressions: 0
		},
		"Big FM": {
			rate: 275,
			impressions: 0
		}
	},
	"Ahmedabad": {
		"Radio Mirchi": {
			rate: 350,
			impressions: 761e3
		},
		"Red FM": {
			rate: 350,
			impressions: 348e3
		},
		"Radio City": {
			rate: 350,
			impressions: 303e3
		},
		"MY FM": {
			rate: 325,
			impressions: 459e3
		},
		"Fever FM": {
			rate: 350,
			impressions: 104e3
		},
		"Vividh Bharati": {
			rate: 600,
			impressions: 354e3
		},
		"Radio One": {
			rate: 350,
			impressions: 0
		},
		"Air FM": {
			rate: 600,
			impressions: 0
		}
	},
	"Jamshedpur": {
		"Radio Dhoom": {
			rate: 225,
			impressions: 0
		},
		"Radio City": {
			rate: 225,
			impressions: 0
		},
		"Red FM": {
			rate: 225,
			impressions: 0
		},
		"Big FM": {
			rate: 225,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 350,
			impressions: 0
		},
		"Air FM": {
			rate: 350,
			impressions: 0
		}
	},
	"Raipur": {
		"FM Tadka": {
			rate: 300,
			impressions: 0
		},
		"Radio Mirchi": {
			rate: 300,
			impressions: 0
		},
		"MY FM": {
			rate: 300,
			impressions: 0
		},
		"Vividh Bharati": {
			rate: 350,
			impressions: 0
		},
		"Air FM": {
			rate: 350,
			impressions: 0
		}
	}
};
var radioStationsByCity = {
	"Bangalore": [
		"Radio Indigo",
		"FM Rainbow",
		"Vividh Bharati",
		"Radio Mirchi",
		"Fever FM",
		"Radio One",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Delhi": [
		"Ishq FM",
		"FM Rainbow",
		"Vividh Bharati",
		"FM Gold",
		"Radio Mirchi",
		"Fever FM",
		"Radio One",
		"Radio Nasha",
		"Radio City",
		"Red FM",
		"Big FM",
		"Punjabi Fever",
		"Air FM"
	],
	"Mumbai": [
		"Ishq FM",
		"FM Rainbow",
		"Vividh Bharati",
		"FM Gold",
		"Radio Mirchi",
		"Fever FM",
		"Radio One",
		"Radio Nasha",
		"Radio City",
		"Red FM",
		"Magic FM",
		"Big FM",
		"Air FM"
	],
	"Chennai": [
		"Hello FM",
		"Suryan FM",
		"FM Rainbow",
		"Vividh Bharati",
		"FM Gold",
		"Radio Mirchi",
		"Fever FM",
		"Radio One",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Hyderabad": [
		"FM Rainbow",
		"Vividh Bharati",
		"Radio Mirchi",
		"Fever FM",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Kolkata": [
		"Ishq FM",
		"FM Rainbow",
		"Vividh Bharati",
		"FM Gold",
		"Radio Mirchi",
		"Fever FM",
		"Radio One",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Pune": [
		"Air FM",
		"Big FM",
		"Fever FM",
		"Radio City",
		"Radio Mirchi",
		"Radio One",
		"Red FM",
		"Vividh Bharati"
	],
	"Jaipur": [
		"FM Tadka",
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Radio City",
		"Red FM"
	],
	"Lucknow": [
		"FM Rainbow",
		"Vividh Bharati",
		"Radio Mirchi",
		"Fever FM",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Coimbatore": [
		"Hello FM",
		"Suryan FM",
		"FM Rainbow",
		"Radio Mirchi",
		"Radio City",
		"Red FM",
		"Air FM"
	],
	"Nagpur": [
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Indore": [
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Bhopal": [
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Visakhapatnam": [
		"FM Rainbow",
		"Radio Mirchi",
		"Radio City",
		"Air FM"
	],
	"Surat": [
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Radio City",
		"Red FM",
		"Big FM"
	],
	"Kanpur": [
		"FM Rainbow",
		"Vividh Bharati",
		"Radio Mirchi",
		"Fever FM",
		"Radio City",
		"Red FM",
		"Big FM"
	],
	"Patna": [
		"FM Rainbow",
		"Vividh Bharati",
		"Radio Mirchi",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Kochi": [
		"Club FM",
		"Radio Mango",
		"FM Rainbow",
		"Radio Mirchi",
		"Red FM",
		"Air FM"
	],
	"Chandigarh": [
		"FM Rainbow",
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Red FM",
		"Big FM"
	],
	"Amritsar": [
		"Radio Mirchi",
		"MY FM",
		"Red FM",
		"Big FM"
	],
	"Ahmedabad": [
		"Fever FM",
		"Vividh Bharati",
		"Radio Mirchi",
		"Radio One",
		"MY FM",
		"Radio City",
		"Red FM",
		"Air FM"
	],
	"Jamshedpur": [
		"Radio Dhoom",
		"Vividh Bharati",
		"Radio City",
		"Red FM",
		"Big FM",
		"Air FM"
	],
	"Raipur": [
		"FM Tadka",
		"Vividh Bharati",
		"Radio Mirchi",
		"MY FM",
		"Air FM"
	]
};
var audiences = [
	"All Ages",
	"18-24 Years",
	"25-34 Years",
	"35-44 Years",
	"45-54 Years",
	"55+ Years"
];
var audienceModifiers = {
	"All Ages": 1.5,
	"18-24 Years": 1.3,
	"25-34 Years": 1.4,
	"35-44 Years": 1.2,
	"45-54 Years": 1.1,
	"55+ Years": 1.05
};
var durations = [
	"1 Week",
	"2 Weeks",
	"1 Month",
	"2 Months",
	"3 Months",
	"6 Months"
];
var durationInDays = {
	"1 Week": 7,
	"2 Weeks": 14,
	"1 Month": 30,
	"2 Months": 60,
	"3 Months": 90,
	"6 Months": 180
};
var getStationRate = (city, station) => {
	const cityData = cityStationRates[city];
	if (!cityData || !cityData[station]) return {
		rate: 500,
		impressions: 0
	};
	return cityData[station];
};
var calculateCampaignCost = (city, station, slots, duration, audience) => {
	const stationData = getStationRate(city, station);
	const days = durationInDays[duration] || 7;
	const totalSlots = slots * days;
	const modifier = audienceModifiers[audience] || 1;
	const isTargeted = audience !== "All Ages";
	const baseCost = stationData.rate * totalSlots;
	return {
		cost: baseCost * modifier,
		baseCost,
		slotsPerDay: slots,
		totalSlots,
		days,
		modifier,
		isTargeted,
		impressions: stationData.impressions > 0 ? stationData.impressions * (days / 7) : 0
	};
};
function useCountUp(end, duration = 2e3, decimals = 0) {
	const [count, setCount] = (0, import_react.useState)(0);
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) setIsVisible(true);
		}, { threshold: .1 });
		if (ref.current) observer.observe(ref.current);
		return () => {
			if (ref.current) observer.unobserve(ref.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isVisible) return;
		let startTime;
		let animationFrame;
		const animate = (currentTime) => {
			if (!startTime) startTime = currentTime;
			const progress = Math.min((currentTime - startTime) / duration, 1);
			const currentCount = end * (1 - Math.pow(1 - progress, 4));
			setCount(currentCount);
			if (progress < 1) animationFrame = requestAnimationFrame(animate);
		};
		animationFrame = requestAnimationFrame(animate);
		return () => {
			if (animationFrame) cancelAnimationFrame(animationFrame);
		};
	}, [
		isVisible,
		end,
		duration
	]);
	return {
		count,
		ref
	};
}
function RadioPlanner() {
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
	const weeklyReach = useCountUp(2.5, 2e3, 1);
	const radioStations = useCountUp(15, 2e3);
	const campaignProgress = useCountUp(75, 2e3);
	const [formData, setFormData] = (0, import_react.useState)({
		fullName: "",
		email: "",
		phone: "",
		company: "",
		targetCity: "",
		budget: [5e4],
		duration: "",
		audience: "All Ages",
		radioStation: "",
		slots: 5
	});
	const [showEstimates, setShowEstimates] = (0, import_react.useState)(false);
	const formRef = (0, import_react.useRef)(null);
	const estimatesRef = (0, import_react.useRef)(null);
	const howItWorksRef = (0, import_react.useRef)(null);
	const [selectedCity, setSelectedCity] = (0, import_react.useState)("");
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!formData.phone || formData.phone.length !== 10) {
			alert("Please enter a valid 10-digit phone number");
			return;
		}
		setShowEstimates(true);
		setTimeout(() => {
			estimatesRef.current?.scrollIntoView({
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
								className: "font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6",
								children: "SmartAds Radio Campaign Planner"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-8",
								children: "Plan optimized radio campaigns in minutes, powered by AI and industry experts."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "gap-2",
								onClick: () => formRef.current?.scrollIntoView({
									behavior: "smooth",
									block: "start"
								}),
								children: ["Start Planning Your Campaign ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_radio_default,
								alt: "Radio Planning Tool",
								className: "rounded-lg shadow-lg max-w-full h-auto"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl tracking-tight mb-1",
						children: "Radio Dashboard"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Live campaign overview"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "gap-2",
						onClick: () => howItWorksRef.current?.scrollIntoView({
							behavior: "smooth",
							block: "start"
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), "See how it works"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 md:grid-cols-3 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: weeklyReach.ref,
								className: "text-3xl font-bold text-foreground",
								children: [weeklyReach.count.toFixed(1), "M"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground mt-1",
								children: "Weekly Reach"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: radioStations.ref,
								className: "text-3xl font-bold text-foreground",
								children: Math.round(radioStations.count)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground mt-1",
								children: "Radio Stations"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white md:col-span-2 lg:col-span-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground",
									children: "Campaign Progress"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									ref: campaignProgress.ref,
									className: "text-3xl font-bold text-foreground",
									children: [Math.round(campaignProgress.count), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-2 bg-muted rounded-full overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500",
									style: { width: `${campaignProgress.count}%` }
								})
							})]
						})
					]
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				ref: howItWorksRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "How It Works"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Plan your radio campaign in 4 simple steps with AI-powered recommendations and expert validation."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
						children: [
							{
								step: 1,
								title: "Fill the Details",
								desc: "Enter your contact information to get started with the campaign planning process.",
								icon: Users
							},
							{
								step: 2,
								title: "Select Location & Stations",
								desc: "Choose your target city, radio station, and number of slots for your campaign.",
								icon: MapPin
							},
							{
								step: 3,
								title: "Duration & Audience",
								desc: "Set campaign duration and target audience demographics for optimized reach.",
								icon: Clock
							},
							{
								step: 4,
								title: "Submit & Get Estimates",
								desc: "Submit your requirements and receive instant cost estimates and campaign projections.",
								icon: Target
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-8 w-8 text-primary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm text-muted-foreground mb-2",
									children: ["Step ", item.step]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-3",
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				ref: formRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 md:px-12 lg:px-16 py-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-3",
							children: "Campaign Calculator"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl",
							children: "Get instant campaign estimates. See projected reach, impressions, and station recommendations for your radio campaign."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid lg:grid-cols-2 gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-lg mb-2",
									children: "Contact Information"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-6",
									children: "Enter your details to get started"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSubmit,
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "fullName",
													children: "Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "fullName",
													placeholder: "Enter your full name",
													value: formData.fullName,
													onChange: (e) => setFormData({
														...formData,
														fullName: e.target.value
													}),
													required: true
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "email",
													children: "Email"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "email",
													type: "email",
													placeholder: "Enter your email address",
													value: formData.email,
													onChange: (e) => setFormData({
														...formData,
														email: e.target.value
													}),
													required: true
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "phone",
													children: "Mobile Number *"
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
													children: "Company Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "company",
													placeholder: "Enter your company name",
													value: formData.company,
													onChange: (e) => setFormData({
														...formData,
														company: e.target.value
													})
												})] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.targetCity,
													onValueChange: (value) => setFormData({
														...formData,
														targetCity: value,
														radioStation: ""
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Search or select your target city" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: cities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: city,
														children: city
													}, city)) })]
												})] }),
												formData.targetCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Radio Station" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.radioStation,
													onValueChange: (value) => setFormData({
														...formData,
														radioStation: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "mt-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select a radio station" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: radioStationsByCity[formData.targetCity]?.map((station) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: station,
														children: station
													}, station)) })]
												})] }),
												formData.radioStation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Number of Slots Per Day" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-3 mt-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																variant: "outline",
																size: "sm",
																onClick: () => setFormData({
																	...formData,
																	slots: Math.max(5, formData.slots - 1)
																}),
																disabled: formData.slots <= 5,
																children: "-"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																type: "number",
																min: "5",
																max: "20",
																value: formData.slots,
																onChange: (e) => setFormData({
																	...formData,
																	slots: Math.max(5, parseInt(e.target.value) || 5)
																}),
																className: "w-20 text-center"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																variant: "outline",
																size: "sm",
																onClick: () => setFormData({
																	...formData,
																	slots: Math.min(20, formData.slots + 1)
																}),
																disabled: formData.slots >= 20,
																children: "+"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground mt-1",
														children: "Each slot is approximately 10-30 seconds. More slots = higher frequency."
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
													"Campaign Budget: ₹",
													(formData.budget[0] / 1e3).toFixed(0),
													"K"
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
														value: formData.budget,
														onValueChange: (value) => setFormData({
															...formData,
															budget: value
														}),
														min: 1e4,
														max: 5e5,
														step: 1e4,
														className: "w-full"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex justify-between text-sm text-muted-foreground mt-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹10K" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹5L" })]
													})]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Campaign Duration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.duration,
													onValueChange: (value) => setFormData({
														...formData,
														duration: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														className: "mt-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select campaign duration" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: durations.map((duration) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: duration,
														children: duration
													}, duration)) })]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target Audience" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: formData.audience,
														onValueChange: (value) => setFormData({
															...formData,
															audience: value
														}),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
															className: "mt-2",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select your target audience" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: audiences.map((audience) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: audience,
															children: audience
														}, audience)) })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground mt-1",
														children: "Targeted demographics may increase costs due to premium audience reach."
													})
												] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											size: "lg",
											className: "w-full bg-red-600 hover:bg-red-700 text-white",
											children: "Get My Campaign Plan"
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: estimatesRef,
							className: "p-6 rounded-sm border border-border bg-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-lg mb-2",
									children: "Campaign Estimates"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-6",
									children: showEstimates ? "Based on your campaign parameters" : "Submit the form to see your campaign estimates"
								}),
								showEstimates ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-6",
									children: [formData.targetCity && formData.radioStation && formData.duration ? (() => {
										const costData = calculateCampaignCost(formData.targetCity, formData.radioStation, formData.slots, formData.duration, formData.audience);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-4 rounded-sm border border-border bg-blue-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm text-muted-foreground",
															children: "Estimated Cost"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-2xl font-bold text-foreground mt-1",
															children: [
																"₹",
																(costData.cost / 1e3).toFixed(0),
																"K"
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-4 rounded-sm border border-border bg-blue-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm text-muted-foreground",
															children: "Total Slots"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-2xl font-bold text-foreground mt-1",
															children: costData.totalSlots
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-4 rounded-sm border border-border bg-blue-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm text-muted-foreground",
															children: "Slots Per Day"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-2xl font-bold text-foreground mt-1",
															children: formData.slots
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-4 rounded-sm border border-border bg-blue-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm text-muted-foreground",
															children: "Campaign Duration"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-2xl font-bold text-foreground mt-1",
															children: formData.duration
														})]
													}),
													costData.impressions > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-4 rounded-sm border border-border bg-blue-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm text-muted-foreground",
															children: "Total Campaign Impressions"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-2xl font-bold text-foreground mt-1",
															children: costData.impressions >= 1e6 ? `${(costData.impressions / 1e6).toFixed(1)}M` : `${(costData.impressions / 1e3).toFixed(0)}K`
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-card",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-sm text-muted-foreground font-medium mb-2",
														children: "Selected Station & City"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-foreground",
														children: [
															formData.radioStation,
															" - ",
															formData.targetCity
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-sm text-muted-foreground mt-1",
														children: [
															"Estimated cost: ₹",
															(costData.cost / 1e3).toFixed(0),
															"K"
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 gap-3 xl:grid-cols-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
													toolType: "radio",
													formData: {
														...formData,
														budget: costData.cost
													},
													estimates: {
														radioEstimatedReach: costData.impressions,
														totalSlots: costData.totalSlots
													},
													buttonText: "Download PDF",
													size: "lg",
													className: "flex-1"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: "tel:9004001000",
													className: "flex-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														className: "w-full",
														variant: "outline",
														children: "Call 9004001000 for Detailed Plan"
													})
												})]
											})
										] });
									})() : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-blue-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Estimated Reach"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: [(formData.budget[0] / 1e3 * 2.5).toFixed(0), "K"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-blue-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Radio Stations"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: Math.max(3, Math.floor(formData.budget[0] / 5e4))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-blue-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Total Spots"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: Math.floor(formData.budget[0] / 2e3)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-sm border border-border bg-blue-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm text-muted-foreground",
													children: "Campaign Duration"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-foreground mt-1",
													children: formData.duration || "1 Week"
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-4 rounded-sm border border-red-200 bg-red-50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-red-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-red-900",
												children: "Note:"
											}), " These rates are approximate estimates and may vary based on specific factors including location, time slots, seasonality, and current market conditions. For accurate rate quotations and exclusive offers, please contact our media experts directly."]
										})
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-center h-64 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-12 w-12 mx-auto mb-3 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fill out the form to generate estimates" })]
									})
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Why Choose SmartAds Radio Planner?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Leverage cutting-edge technology and industry expertise to create radio campaigns that deliver exceptional results."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6",
						children: [
							{
								title: "AI-Driven Recommendations",
								desc: "Smart suggestions based on analysis of 5,000+ successful radio campaigns across India.",
								icon: Zap,
								stat: "1,000+ Campaigns"
							},
							{
								title: "Exclusive Bulk Buying Rates",
								desc: "Access wholesale pricing with up to 40% savings through our direct partnerships with radio stations.",
								icon: TrendingUp,
								stat: "Up to 40% Savings"
							},
							{
								title: "Expert Validation & Support",
								desc: "Every plan reviewed by certified media planners with 10+ years of radio advertising experience.",
								icon: Shield,
								stat: "Expert Reviewed"
							},
							{
								title: "Integrated Analytics Dashboard",
								desc: "Real-time campaign tracking with detailed performance metrics and ROI analysis.",
								icon: ChartColumn,
								stat: "Live Tracking"
							},
							{
								title: "Certified Agency Partners",
								desc: "Official partnerships with Google, INS, and leading industry bodies for credible planning.",
								icon: Award,
								stat: "Industry Certified"
							},
							{
								title: "24/7 Campaign Support",
								desc: "Dedicated support team available round-the-clock for campaign optimization and troubleshooting.",
								icon: Clock,
								stat: "24/7 Support"
							}
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 rounded-sm border border-border bg-white",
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
									className: "text-sm text-muted-foreground mb-4",
									children: item.desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-medium text-primary",
									children: item.stat
								})
							]
						}, index))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-4xl font-bold text-primary mb-2",
									children: "95%"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-muted-foreground",
									children: "Client Satisfaction"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-4xl font-bold text-primary mb-2",
									children: "2.5x"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-muted-foreground",
									children: "Average ROI Improvement"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-4xl font-bold text-primary mb-2",
									children: "48hr"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-muted-foreground",
									children: "Campaign Launch Time"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-4xl font-bold text-primary mb-2",
									children: "1000+"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-muted-foreground",
									children: "Successful Campaigns"
								})]
							})
						]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Want Expert Help?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Get personalized guidance from our radio advertising specialists to maximize your campaign effectiveness"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "pt-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-2",
											children: "10+ Years Radio Experience"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Our team has managed radio campaigns across India, understanding every nuance of the medium."
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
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
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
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
											children: "Leverage our direct relationships with radio stations across India for better rates."
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "group hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1",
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
						className: "bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "pt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xl tracking-tight mb-4",
									children: "What You'll Get:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Comprehensive media plan with optimal mix" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Competitive rate negotiations" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Creative strategy recommendations" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Real-time campaign monitoring" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Performance optimization throughout campaign" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 p-3 rounded-lg bg-white/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Post-campaign analysis and insights" })]
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-center items-center text-center p-6 bg-white rounded-lg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-12 w-12 text-primary mb-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-lg tracking-tight mb-2",
											children: "Need Expert Guidance?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mb-4",
											children: "Get personalized consultation from our radio advertising specialists"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "tel:9004001000",
											className: "block w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												className: "w-full bg-red-600 hover:bg-red-700 text-white",
												size: "lg",
												children: "Call 9004001000"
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
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "text-center py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "gap-2",
						children: ["Back to All Tools ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })]
					})
				})
			})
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioPlanner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
