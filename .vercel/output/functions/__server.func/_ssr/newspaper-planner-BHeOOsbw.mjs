import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Globe, H as ChartColumn, J as Award, U as Calendar, V as Check, W as Calculator, X as ArrowRight, c as TrendingUp, i as Users, j as DollarSign, p as Shield, t as Zap, u as Target, v as Phone, y as Newspaper } from "../_libs/lucide-react.mjs";
import { a as Header, c as Select, d as SelectTrigger, f as SelectValue, i as Footer, l as SelectContent, o as Input, s as Label, t as Button, u as SelectItem } from "./Footer-DPdWUQVV.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-ul-8h5_d.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-D7TyWdOb.mjs";
import { t as DownloadEstimatePdfButton } from "./DownloadEstimatePdfButton-DSF401rl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/newspaper-planner-BHeOOsbw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tool_newspaper_default = "/assets/tool-newspaper-Srz-QDSx.jpg";
var NEWSPAPER_RATE_DATA = {
	"newspaper_rate_data": {
		"base_rates": {
			"TOI_Mumbai": {
				"name": "The Times of India",
				"type": "National Daily",
				"language": "English",
				"Mumbai": {
					"circulation_approx": 65e4,
					"base_rates": {
						"full_page_color_inr": 35e5,
						"half_page_color_inr": 1925e3,
						"quarter_page_color_inr": 105e4,
						"column_cm_rate_display_inr": 1e4
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .05,
						"Insert": 1.2,
						"Advertorial": 2,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 2.25,
						"Back Page": 1.5,
						"Page 3": 1.4,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.2,
						"Education": 1.2,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.25,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"Loksatta_Mumbai": {
				"name": "Loksatta",
				"type": "Regional Daily",
				"language": "Marathi",
				"Mumbai": {
					"circulation_approx": 42e4,
					"base_rates": {
						"full_page_color_inr": 14e5,
						"half_page_color_inr": 77e4,
						"quarter_page_color_inr": 42e4,
						"column_cm_rate_display_inr": 4e3
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .08,
						"Insert": 1.15,
						"Advertorial": 1.75,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.15,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"HT_Delhi": {
				"name": "Hindustan Times",
				"type": "National Daily",
				"language": "English",
				"Delhi": {
					"circulation_approx": 55e4,
					"base_rates": {
						"full_page_color_inr": 29e5,
						"half_page_color_inr": 1595e3,
						"quarter_page_color_inr": 87e4,
						"column_cm_rate_display_inr": 8500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.2,
						"Advertorial": 1.8,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 2.2,
						"Back Page": 1.45,
						"Page 3": 1.35,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.2,
						"Public Notice": 1.1,
						"Real Estate": 1.15,
						"Education": 1.2,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.25,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DainikJagran_Delhi": {
				"name": "Dainik Jagran",
				"type": "National Daily",
				"language": "Hindi",
				"Delhi": {
					"circulation_approx": 58e4,
					"base_rates": {
						"full_page_color_inr": 26e5,
						"half_page_color_inr": 143e4,
						"quarter_page_color_inr": 78e4,
						"column_cm_rate_display_inr": 7500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .07,
						"Insert": 1.15,
						"Advertorial": 1.7,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DeccanHerald_Bangalore": {
				"name": "Deccan Herald",
				"type": "Regional Daily",
				"language": "English",
				"Bangalore": {
					"circulation_approx": 25e4,
					"base_rates": {
						"full_page_color_inr": 14e5,
						"half_page_color_inr": 77e4,
						"quarter_page_color_inr": 42e4,
						"column_cm_rate_display_inr": 4500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.8,
						"Back Page": 1.3,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"Prajavani_Bangalore": {
				"name": "Prajavani",
				"type": "Regional Daily",
				"language": "Kannada",
				"Bangalore": {
					"circulation_approx": 35e4,
					"base_rates": {
						"full_page_color_inr": 11e5,
						"half_page_color_inr": 605e3,
						"quarter_page_color_inr": 33e4,
						"column_cm_rate_display_inr": 3500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .08,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 1.8,
						"Back Page": 1.3,
						"Page 3": 1.25,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.15,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TheHindu_Chennai": {
				"name": "The Hindu",
				"type": "National Daily",
				"language": "English",
				"Chennai": {
					"circulation_approx": 4e5,
					"base_rates": {
						"full_page_color_inr": 18e5,
						"half_page_color_inr": 99e4,
						"quarter_page_color_inr": 54e4,
						"column_cm_rate_display_inr": 5500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.15,
						"Advertorial": 1.7,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.2,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.2,
						"Public Notice": 1.15,
						"Real Estate": 1.15,
						"Education": 1.2,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DinaThanthi_Chennai": {
				"name": "Dina Thanthi",
				"type": "Regional Daily",
				"language": "Tamil",
				"Chennai": {
					"circulation_approx": 5e5,
					"base_rates": {
						"full_page_color_inr": 16e5,
						"half_page_color_inr": 88e4,
						"quarter_page_color_inr": 48e4,
						"column_cm_rate_display_inr": 5e3
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .07,
						"Insert": 1.15,
						"Advertorial": 1.7,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.15,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TheTelegraph_Kolkata": {
				"name": "The Telegraph",
				"type": "Regional Daily",
				"language": "English",
				"Kolkata": {
					"circulation_approx": 3e5,
					"base_rates": {
						"full_page_color_inr": 15e5,
						"half_page_color_inr": 825e3,
						"quarter_page_color_inr": 45e4,
						"column_cm_rate_display_inr": 4800
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.15,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"AnandabazarPatrika_Kolkata": {
				"name": "Anandabazar Patrika",
				"type": "Regional Daily",
				"language": "Bengali",
				"Kolkata": {
					"circulation_approx": 1e6,
					"base_rates": {
						"full_page_color_inr": 22e5,
						"half_page_color_inr": 121e4,
						"quarter_page_color_inr": 66e4,
						"column_cm_rate_display_inr": 6500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .06,
						"Insert": 1.15,
						"Advertorial": 1.75,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2.1,
						"Back Page": 1.45,
						"Page 3": 1.35,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DeccanChronicle_Hyderabad": {
				"name": "Deccan Chronicle",
				"type": "Regional Daily",
				"language": "English",
				"Hyderabad": {
					"circulation_approx": 35e4,
					"base_rates": {
						"full_page_color_inr": 13e5,
						"half_page_color_inr": 715e3,
						"quarter_page_color_inr": 39e4,
						"column_cm_rate_display_inr": 4200
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"Eenadu_Hyderabad": {
				"name": "Eenadu",
				"type": "Regional Daily",
				"language": "Telugu",
				"Hyderabad": {
					"circulation_approx": 45e4,
					"base_rates": {
						"full_page_color_inr": 15e5,
						"half_page_color_inr": 825e3,
						"quarter_page_color_inr": 45e4,
						"column_cm_rate_display_inr": 4800
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .08,
						"Insert": 1.15,
						"Advertorial": 1.7,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.15,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TOI_Pune": {
				"name": "The Times of India",
				"type": "National Daily",
				"language": "English",
				"Pune": {
					"circulation_approx": 2e5,
					"base_rates": {
						"full_page_color_inr": 13e5,
						"half_page_color_inr": 715e3,
						"quarter_page_color_inr": 39e4,
						"column_cm_rate_display_inr": 4200
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.15,
						"Advertorial": 1.7,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.3,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.15,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"Sakal_Pune": {
				"name": "Sakal",
				"type": "Regional Daily",
				"language": "Marathi",
				"Pune": {
					"circulation_approx": 35e4,
					"base_rates": {
						"full_page_color_inr": 1e6,
						"half_page_color_inr": 55e4,
						"quarter_page_color_inr": 3e5,
						"column_cm_rate_display_inr": 3200
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .08,
						"Insert": 1.15,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.1,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TOI_Ahmedabad": {
				"name": "The Times of India",
				"type": "National Daily",
				"language": "English",
				"Ahmedabad": {
					"circulation_approx": 18e4,
					"base_rates": {
						"full_page_color_inr": 12e5,
						"half_page_color_inr": 66e4,
						"quarter_page_color_inr": 36e4,
						"column_cm_rate_display_inr": 4e3
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.3,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"GujaratSamachar_Ahmedabad": {
				"name": "Gujarat Samachar",
				"type": "Regional Daily",
				"language": "Gujarati",
				"Ahmedabad": {
					"circulation_approx": 5e5,
					"base_rates": {
						"full_page_color_inr": 13e5,
						"half_page_color_inr": 715e3,
						"quarter_page_color_inr": 39e4,
						"column_cm_rate_display_inr": 4200
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .08,
						"Insert": 1.15,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.15,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TOI_Jaipur": {
				"name": "The Times of India",
				"type": "National Daily",
				"language": "English",
				"Jaipur": {
					"circulation_approx": 1e5,
					"base_rates": {
						"full_page_color_inr": 8e5,
						"half_page_color_inr": 44e4,
						"quarter_page_color_inr": 24e4,
						"column_cm_rate_display_inr": 2800
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.8,
						"Back Page": 1.3,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"RajasthanPatrika_Jaipur": {
				"name": "Rajasthan Patrika",
				"type": "Regional Daily",
				"language": "Hindi",
				"Jaipur": {
					"circulation_approx": 4e5,
					"base_rates": {
						"full_page_color_inr": 12e5,
						"half_page_color_inr": 66e4,
						"quarter_page_color_inr": 36e4,
						"column_cm_rate_display_inr": 3800
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .4,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.1,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DainikBhaskar_Jaipur": {
				"name": "Dainik Bhaskar",
				"type": "National Daily",
				"language": "Hindi",
				"Jaipur": {
					"circulation_approx": 3e5,
					"base_rates": {
						"full_page_color_inr": 1e6,
						"half_page_color_inr": 55e4,
						"quarter_page_color_inr": 3e5,
						"column_cm_rate_display_inr": 3200
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.1,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"HindustanTimes_Lucknow": {
				"name": "Hindustan Times",
				"type": "National Daily",
				"language": "English",
				"Lucknow": {
					"circulation_approx": 15e4,
					"base_rates": {
						"full_page_color_inr": 9e5,
						"half_page_color_inr": 495e3,
						"quarter_page_color_inr": 27e4,
						"column_cm_rate_display_inr": 3e3
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.8,
						"Back Page": 1.3,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DainikJagran_Lucknow": {
				"name": "Dainik Jagran",
				"type": "National Daily",
				"language": "Hindi",
				"Lucknow": {
					"circulation_approx": 35e4,
					"base_rates": {
						"full_page_color_inr": 11e5,
						"half_page_color_inr": 605e3,
						"quarter_page_color_inr": 33e4,
						"column_cm_rate_display_inr": 3500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .07,
						"Insert": 1.15,
						"Advertorial": 1.7,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 2,
						"Back Page": 1.4,
						"Page 3": 1.3,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TheTribune_Chandigarh": {
				"name": "The Tribune",
				"type": "Regional Daily",
				"language": "English",
				"Chandigarh": {
					"circulation_approx": 25e4,
					"base_rates": {
						"full_page_color_inr": 12e5,
						"half_page_color_inr": 66e4,
						"quarter_page_color_inr": 36e4,
						"column_cm_rate_display_inr": 3800
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1.15,
						"Sports Section": 1.1,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DainikBhaskar_Chandigarh": {
				"name": "Dainik Bhaskar",
				"type": "National Daily",
				"language": "Hindi",
				"Chandigarh": {
					"circulation_approx": 3e5,
					"base_rates": {
						"full_page_color_inr": 1e6,
						"half_page_color_inr": 55e4,
						"quarter_page_color_inr": 3e5,
						"column_cm_rate_display_inr": 3200
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.1,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"TOI_Bhopal": {
				"name": "The Times of India",
				"type": "National Daily",
				"language": "English",
				"Bhopal": {
					"circulation_approx": 8e4,
					"base_rates": {
						"full_page_color_inr": 7e5,
						"half_page_color_inr": 385e3,
						"quarter_page_color_inr": 21e4,
						"column_cm_rate_display_inr": 2500
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .5,
						"Lineage": .06,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .5
					},
					"placement_multipliers": {
						"Front Page": 1.8,
						"Back Page": 1.3,
						"Page 3": 1.25,
						"Business Section": 1.1,
						"Sports Section": 1.05,
						"Editorial Page": 1.1,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.15,
						"Public Notice": 1.1,
						"Real Estate": 1.1,
						"Education": 1.15,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9
					}
				}
			},
			"DainikBhaskar_Bhopal": {
				"name": "Dainik Bhaskar",
				"type": "National Daily",
				"language": "Hindi",
				"Bhopal": {
					"circulation_approx": 35e4,
					"base_rates": {
						"full_page_color_inr": 95e4,
						"half_page_color_inr": 522500,
						"quarter_page_color_inr": 285e3,
						"column_cm_rate_display_inr": 3e3
					},
					"ad_type_multipliers": {
						"Display Ad": 1,
						"Classified Display": .45,
						"Lineage": .07,
						"Insert": 1.1,
						"Advertorial": 1.6,
						"Obituary": .55
					},
					"placement_multipliers": {
						"Front Page": 1.9,
						"Back Page": 1.35,
						"Page 3": 1.25,
						"Business Section": 1,
						"Sports Section": 1.05,
						"Editorial Page": 1.05,
						"Supplement": 1.05,
						"Any Inside Page": 1
					},
					"ad_format_multipliers": {
						"Full Page": 1,
						"Half Page": .55,
						"Quarter Page": .3,
						"1/8 Page": .18
					},
					"category_multipliers": {
						"Recruitment": 1.1,
						"Public Notice": 1.15,
						"Real Estate": 1.1,
						"Education": 1.1,
						"Government Tender": 1.2
					},
					"addon_multipliers": {
						"Premium Positioning": 1.2,
						"Color Enhancement": 1,
						"Box Border": 1.05,
						"Logo Inclusion": 1.05,
						"Multiple Editions": .9,
						"Repeat Discount": .85
					}
				}
			}
		},
		"city_tier_multipliers": {
			"Mumbai": 1,
			"Delhi": .85,
			"Bangalore": .8,
			"Chennai": .75,
			"Kolkata": .75,
			"Hyderabad": .7,
			"Pune": .65,
			"Ahmedabad": .6,
			"Jaipur": .55,
			"Lucknow": .55,
			"Chandigarh": .55,
			"Bhopal": .5
		},
		"rate_multipliers": {
			"ad_types": {
				"Display Ad": 1,
				"Classified Display": .3,
				"Lineage": .07,
				"Insert": 1,
				"Advertorial": 1.5,
				"Obituary": .3
			},
			"placements": {
				"Front Page": 2.25,
				"Back Page": 1.35,
				"Page 3": 1.46,
				"Business Section": .89,
				"Sports Section": .86,
				"Editorial Page": .87,
				"Supplement": .94,
				"Any Inside Page": .81
			},
			"ad_formats": {
				"Full Page": .81,
				"Half Page": .41,
				"Quarter Page": .21,
				"1/8 Page": .11,
				"Column cm (specify)": .006,
				"3x5 cm Box": .016
			},
			"ad_categories": {
				"Recruitment": .81,
				"Public Notice": .81,
				"Others": .85,
				"Real Estate": .95,
				"Education": .9,
				"Government Tender": .9
			},
			"add_ons": {
				"Premium Positioning": .99,
				"Color Enhancement": 1.04,
				"Box Border": .95,
				"Logo Inclusion": .97,
				"Multiple Editions": .9,
				"Repeat Discount": .93
			},
			"frequency_discounts": {
				"1": 1,
				"3-5": .93,
				"6-10": .88,
				"11-20": .85,
				"21+": .8
			},
			"jacket_advertising": {
				"city_base_rates": {
					"Mumbai": 12e5,
					"Delhi": 12e5,
					"Bangalore": 8e5,
					"Chennai": 8e5,
					"Kolkata": 7e5,
					"Hyderabad": 7e5,
					"Pune": 5e5,
					"Ahmedabad": 5e5,
					"Jaipur": 4e5,
					"Lucknow": 4e5,
					"Chandigarh": 4e5,
					"Bhopal": 35e4
				},
				"addon_multipliers": {
					"None": 1,
					"Premium Positioning": 1.2,
					"Color Enhancement": 1.1,
					"Box Border": 1.05,
					"Logo Inclusion": 1.05,
					"Multiple Editions": .9
				},
				"color_preference_multipliers": {
					"Full Color": 1,
					"Black & White": .7,
					"Spot Color": .85
				},
				"newspaper_type_multipliers": {
					"National Daily": 1.15,
					"Regional Daily": .9,
					"Business Daily": 1.1,
					"Local Daily": .7,
					"Sunday Supplement": 1.2,
					"Magazine Supplement": 1.1
				},
				"publisher_multipliers": {
					"Times of India": 1.4,
					"Hindustan Times": 1.35,
					"The Hindu": 1.3,
					"Indian Express": 1.2,
					"The New Indian Express": 1.15,
					"Deccan Chronicle": 1.05,
					"Deccan Herald": 1.05,
					"The Telegraph": 1.15,
					"The Statesman": .9,
					"The Pioneer": .85,
					"The Tribune": 1,
					"Business Standard": 1.1,
					"Economic Times": 1.3,
					"Business Line": 1.05,
					"Mid Day": 1,
					"Mumbai Mirror": 1,
					"Bangalore Mirror": .9,
					"Pune Mirror": .85,
					"Ahmedabad Mirror": .85,
					"The Free Press Journal": .8,
					"Hans India": .8,
					"Dainik Jagran": 1.25,
					"Dainik Bhaskar": 1.25,
					"Amar Ujala": 1.15,
					"Hindustan": 1.15,
					"Navbharat Times": 1.1,
					"Jansatta": .9,
					"Punjab Kesari": 1.05,
					"Rashtriya Sahara": .85,
					"Dainik Navajyoti": .8,
					"Dainik Tribune": .85,
					"Nav Bharat": .9,
					"Nai Dunia": 1,
					"Rajasthan Patrika": 1.2,
					"Patrika": 1.15,
					"Maharashtra Times": 1.1,
					"Loksatta": 1.05,
					"Lokmat": 1.2,
					"Sakal": 1.1,
					"Pudhari": .95,
					"Gujarat Samachar": 1.2,
					"Sandesh": 1.1,
					"Divya Bhaskar": 1.15,
					"Gujarat Mitra": .8,
					"Phulchhab": .75,
					"Jai Hind": .75,
					"Anandabazar Patrika": 1.3,
					"Bartaman": 1.05,
					"Sangbad Pratidin": 1.1,
					"Ei Samay": 1.05,
					"Aajkaal": .85,
					"Ganashakti": .75,
					"Prabhat Khabar": 1,
					"Aabshar": .7,
					"Azad Hind": .7,
					"Eenadu": 1.25,
					"Sakshi": 1.15,
					"Andhra Jyothy": 1.05,
					"Namaste Telangana": 1,
					"Vaarttha": .75,
					"Siasat Daily": .9,
					"Munsif Daily": .75,
					"Dina Thanthi": 1.2,
					"Dinamalar": 1.15,
					"Dinakaran": 1.1,
					"Dina Mani": .95,
					"Tamil Murasu": .9,
					"Malai Malar": .9,
					"Prajavani": 1.1,
					"Vijaya Karnataka": 1.15,
					"Kannada Prabha": 1,
					"Udayavani": 1,
					"Malayala Manorama": 1.25,
					"Punjabi Tribune": .85,
					"Ajit": 1,
					"Jag Bani": .95
				}
			}
		}
	},
	"calculation_logic": {
		"formula": "finalCost = baseRate × adTypeMultiplier × placementMultiplier × categoryMultiplier × addOnMultiplier",
		"steps": [
			{
				"step": 1,
				"description": "Get base rate based on ad format",
				"logic": "If adFormat is 'Full Page', use full_page_color_inr. If 'Half Page', use half_page_color_inr. If 'Quarter Page', use quarter_page_color_inr. If '1/8 Page', use quarter_page_color_inr × 0.18. If 'Column cm', use column_cm_rate_display_inr × 100 (assuming 10x10 cm = 100 sq cm)."
			},
			{
				"step": 2,
				"description": "Apply ad type multiplier",
				"logic": "Multiply base rate by ad_type_multipliers[adType]"
			},
			{
				"step": 3,
				"description": "Apply placement multiplier",
				"logic": "Multiply by placement_multipliers[placement]"
			},
			{
				"step": 4,
				"description": "Apply category multiplier",
				"logic": "Multiply by ad_categories[adCategory] if category is selected"
			},
			{
				"step": 5,
				"description": "Apply add-on multipliers",
				"logic": "Multiply by all selected add_ons multipliers together"
			},
			{
				"step": 6,
				"description": "Calculate reach",
				"logic": "estimatedReach = circulation_approx × 2.8 (pass-along rate)"
			},
			{
				"step": 7,
				"description": "Calculate cost per thousand (CPT)",
				"logic": "costPerThousand = (finalCost / estimatedReach) × 1000"
			}
		],
		"fallback_logic": {
			"description": "If publisher data not found for selected city, use estimated rates based on city tier",
			"formula": "estimatedRate = referenceRate × cityMultiplier × baseMultiplier",
			"city_tier_multipliers": {
				"Mumbai": 1,
				"Delhi": .9,
				"Bangalore": .7,
				"Chennai": .6,
				"Kolkata": .6,
				"Hyderabad": .5,
				"Pune": .4,
				"Ahmedabad": .4,
				"Jaipur": .3,
				"Lucknow": .3,
				"Chandigarh": .35,
				"Bhopal": .25
			},
			"newspaper_type_multipliers": {
				"National Daily": 1.2,
				"Business Daily": 1.1,
				"Regional Daily": .8
			},
			"reference_circulation": 364e3,
			"reference_rates": {
				"full_page_color_inr": 84e3,
				"half_page_color_inr": 42e3,
				"quarter_page_color_inr": 21e3,
				"column_cm_rate_display_inr": 420
			}
		},
		"constants": {
			"pass_along_rate": 2.8,
			"default_column_cm_size": 100
		}
	},
	"supported_cities": [
		"Mumbai",
		"Delhi",
		"Bangalore",
		"Chennai",
		"Kolkata",
		"Hyderabad",
		"Pune",
		"Ahmedabad",
		"Jaipur",
		"Lucknow",
		"Chandigarh",
		"Bhopal"
	],
	"supported_ad_types": [
		"Display Ad",
		"Classified Display",
		"Lineage",
		"Insert",
		"Jacket Ad",
		"Advertorial",
		"Obituary"
	],
	"supported_ad_formats": [
		"Full Page",
		"Half Page",
		"Quarter Page",
		"1/8 Page",
		"Column cm (specify)",
		"Custom Size"
	],
	"supported_placements": [
		"Front Page",
		"Back Page",
		"Page 3",
		"Business Section",
		"Sports Section",
		"Editorial Page",
		"Supplement",
		"Any Inside Page"
	],
	"supported_categories": [
		"Recruitment",
		"Public Notice",
		"Others",
		"Real Estate",
		"Education",
		"Government Tender"
	],
	"supported_addons": [
		"None",
		"Premium Positioning",
		"Color Enhancement",
		"Box Border",
		"Logo Inclusion",
		"Multiple Editions"
	]
};
var SUPPORTED_CITIES = [
	"Mumbai",
	"Delhi",
	"Bangalore",
	"Chennai",
	"Kolkata",
	"Hyderabad",
	"Pune",
	"Ahmedabad",
	"Jaipur",
	"Lucknow",
	"Chandigarh",
	"Bhopal"
];
var SUPPORTED_AD_TYPES = NEWSPAPER_RATE_DATA?.supported_ad_types || [
	"Display Ad",
	"Classified Display",
	"Lineage",
	"Insert",
	"Jacket Ad",
	"Advertorial",
	"Obituary"
];
var SUPPORTED_AD_FORMATS = NEWSPAPER_RATE_DATA?.supported_ad_formats || [
	"Full Page",
	"Half Page",
	"Quarter Page",
	"1/8 Page",
	"Column cm (specify)",
	"Custom Size"
];
var SUPPORTED_PLACEMENTS = NEWSPAPER_RATE_DATA?.supported_placements || [
	"Front Page",
	"Back Page",
	"Page 3",
	"Business Section",
	"Sports Section",
	"Editorial Page",
	"Supplement",
	"Any Inside Page"
];
var SUPPORTED_CATEGORIES = NEWSPAPER_RATE_DATA?.supported_categories || [
	"Recruitment",
	"Public Notice",
	"Others",
	"Real Estate",
	"Education",
	"Government Tender"
];
var SUPPORTED_ADDONS = NEWSPAPER_RATE_DATA?.supported_addons || [
	"None",
	"Premium Positioning",
	"Color Enhancement",
	"Box Border",
	"Logo Inclusion",
	"Multiple Editions"
];
var NEWSPAPER_TYPES = [
	"National Daily",
	"Regional Daily",
	"Business Daily",
	"Local Daily",
	"Sunday Supplement",
	"Magazine Supplement"
];
var LANGUAGES = [
	"English",
	"Hindi",
	"Marathi",
	"Gujarati",
	"Bengali",
	"Telugu",
	"Tamil",
	"Kannada",
	"Malayalam",
	"Punjabi",
	"Urdu"
];
var COLOR_PREFERENCES = [
	{
		value: "color",
		label: "Full Color"
	},
	{
		value: "bw",
		label: "Black & White"
	},
	{
		value: "spot",
		label: "Spot Color"
	}
];
var FREQUENCY_OPTIONS = [
	{
		value: "single",
		label: "Single Day"
	},
	{
		value: "daily",
		label: "Daily"
	},
	{
		value: "weekly",
		label: "Weekly"
	},
	{
		value: "monthly",
		label: "Monthly"
	}
];
var OBJECTIVES = [
	{
		display: "Brand Visibility",
		description: "Increase brand awareness and recognition"
	},
	{
		display: "Product Promotion",
		description: "Promote specific products or services"
	},
	{
		display: "Lead Generation",
		description: "Generate leads and inquiries"
	}
];
var LANGUAGE_PUBLISHERS = {
	"English": [
		"Times of India",
		"Hindustan Times",
		"The Hindu",
		"Indian Express",
		"The New Indian Express",
		"Deccan Herald",
		"Deccan Chronicle",
		"The Telegraph",
		"The Statesman",
		"The Pioneer",
		"The Tribune",
		"Business Standard",
		"Economic Times",
		"Business Line",
		"Mid Day",
		"Mumbai Mirror",
		"Bangalore Mirror",
		"Pune Mirror",
		"Ahmedabad Mirror",
		"The Free Press Journal",
		"Hans India"
	],
	"Hindi": [
		"Dainik Jagran",
		"Dainik Bhaskar",
		"Amar Ujala",
		"Hindustan",
		"Navbharat Times",
		"Jansatta",
		"Punjab Kesari",
		"Rashtriya Sahara",
		"Dainik Navajyoti",
		"Nav Bharat",
		"Nai Dunia",
		"Rajasthan Patrika",
		"Patrika"
	],
	"Marathi": [
		"Maharashtra Times",
		"Loksatta",
		"Lokmat",
		"Sakal",
		"Pudhari"
	],
	"Gujarati": [
		"Gujarat Samachar",
		"Sandesh",
		"Divya Bhaskar",
		"Gujarat Mitra",
		"Phulchhab",
		"Jai Hind"
	],
	"Bengali": [
		"Anandabazar Patrika",
		"Bartaman",
		"Sangbad Pratidin",
		"Ei Samay",
		"Aajkaal",
		"Ganashakti"
	],
	"Telugu": [
		"Eenadu",
		"Sakshi",
		"Andhra Jyothy",
		"Namaste Telangana",
		"Vaarttha"
	],
	"Tamil": [
		"Dina Thanthi",
		"Dinamalar",
		"Dinakaran",
		"Dina Mani",
		"Tamil Murasu",
		"Malai Malar"
	],
	"Kannada": [
		"Prajavani",
		"Vijaya Karnataka",
		"Kannada Prabha",
		"Udayavani"
	],
	"Malayalam": ["Malayala Manorama"],
	"Punjabi": [
		"Ajit",
		"Jag Bani",
		"Punjabi Tribune"
	],
	"Urdu": [
		"Siasat Daily",
		"Munsif Daily",
		"Aabshar",
		"Azad Hind"
	]
};
var PUBLISHER_KEY_MAP = {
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
function NewspaperPlanner() {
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
		addons: [],
		customSize: {
			width: "",
			height: ""
		},
		companyName: "",
		contactName: "",
		contactEmail: "",
		contactPhone: ""
	});
	const handleAdTypeChange = (value) => {
		let updatedFormData = {
			...formData,
			adType: value
		};
		if (value === "Lineage" || value === "Classified Display" || value === "Jacket Ad") updatedFormData.adFormat = "";
		setFormData(updatedFormData);
	};
	const isAdFormatDisabled = () => {
		return formData.adType === "Lineage" || formData.adType === "Classified Display" || formData.adType === "Jacket Ad";
	};
	const getAdFormatDisabledMessage = () => {
		if (formData.adType === "Lineage" || formData.adType === "Classified Display") return "Ad format is not applicable for Lineage and Classified Display ads";
		if (formData.adType === "Jacket Ad") return "Jacket Ad uses special pricing based on city, publisher, and multipliers";
		return "";
	};
	const isPlacementDisabled = () => {
		return formData.adType === "Jacket Ad";
	};
	const getPlacementDisabledMessage = () => {
		if (formData.adType === "Jacket Ad") return "Placement is not applicable for Jacket Ad";
		return "";
	};
	const [calculationResult, setCalculationResult] = (0, import_react.useState)(null);
	const getPublishersForLanguage = (language) => {
		return LANGUAGE_PUBLISHERS[language] || [];
	};
	(0, import_react.useEffect)(() => {
		if (formData.language && formData.publisher) {
			if (!(LANGUAGE_PUBLISHERS[formData.language] || []).includes(formData.publisher)) setFormData({
				...formData,
				publisher: ""
			});
		}
	}, [formData.language]);
	const calculateAdCost = () => {
		const { city, publisher, adType, adFormat, placement, category, addons, frequency, customSize, newspaperType, colorPreference, language } = formData;
		if (!city || !publisher || !language || !adType || adType !== "Lineage" && adType !== "Classified Display" && adType !== "Jacket Ad" && !adFormat || adType === "Jacket Ad" && !colorPreference || adType === "Jacket Ad" && !newspaperType) return;
		if (adType === "Jacket Ad") {
			const jacketData = NEWSPAPER_RATE_DATA?.newspaper_rate_data?.rate_multipliers?.jacket_advertising;
			if (!jacketData) {
				console.error("Jacket advertising data not found");
				return;
			}
			const cityBaseRate = jacketData.city_base_rates?.[city] || 0;
			if (cityBaseRate === 0) {
				console.error(`City base rate not found for ${city}`);
				return;
			}
			const publisherMultiplier = jacketData.publisher_multipliers?.[publisher] || 1;
			const typeMultiplier = jacketData.newspaper_type_multipliers?.[newspaperType] || 1;
			const colorPrefMultiplier = jacketData.color_preference_multipliers?.[colorPreference === "color" ? "Full Color" : colorPreference === "bw" ? "Black & White" : "Spot Color"] || 1;
			let addOnMultiplier = 1;
			if (Array.isArray(addons) && addons.length > 0) if (addons.includes("None")) addOnMultiplier = 1;
			else addons.forEach((addon) => {
				addOnMultiplier *= jacketData.addon_multipliers?.[addon] || 1;
			});
			const finalCost = Math.round(cityBaseRate * publisherMultiplier * typeMultiplier * colorPrefMultiplier * addOnMultiplier);
			const estimatedReach = Math.round(5e5 * 2.8);
			const costPerThousand = Math.round(finalCost / estimatedReach * 1e3);
			setCalculationResult({
				finalCost,
				estimatedReach,
				costPerThousand
			});
			return;
		}
		const baseRates = NEWSPAPER_RATE_DATA?.newspaper_rate_data?.base_rates || {};
		const rateMultipliers = NEWSPAPER_RATE_DATA?.newspaper_rate_data?.rate_multipliers || {
			ad_types: {},
			placements: {},
			ad_categories: {},
			add_ons: {}
		};
		let publisherData = baseRates[`${PUBLISHER_KEY_MAP[publisher] || publisher.replace(/\s+/g, "")}_${city}`];
		let cityData;
		if (!publisherData) {
			const fallbackLogic = NEWSPAPER_RATE_DATA?.calculation_logic?.fallback_logic;
			if (!fallbackLogic) {
				console.error("Fallback logic not found in NEWSPAPER_RATE_DATA");
				return;
			}
			const cityTierMultiplier = fallbackLogic.city_tier_multipliers?.[city] || 1;
			let baseMultiplier = .8;
			if (newspaperType === "National Daily") baseMultiplier = 1.2;
			else if (newspaperType === "Business Daily") baseMultiplier = 1.1;
			const referencePublisher = baseRates.TOI_Mumbai;
			if (!referencePublisher || !referencePublisher.Mumbai) return;
			const referenceRates = referencePublisher.Mumbai.base_rates;
			const referenceCirculation = referencePublisher.Mumbai.circulation_approx;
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
			cityData = Object.entries(publisherData).find(([key]) => key === city)?.[1];
			if (!cityData || typeof cityData !== "object") return;
			if (!("base_rates" in cityData) || !("circulation_approx" in cityData)) return;
		}
		const typedCityData = cityData;
		const baseRatesData = typedCityData.base_rates;
		let baseRate = 0;
		if (adType === "Lineage") baseRate = baseRatesData.column_cm_rate_display_inr * 5;
		else if (adType === "Classified Display") baseRate = baseRatesData.quarter_page_color_inr * .5;
		else if (adFormat === "Full Page") baseRate = baseRatesData.full_page_color_inr;
		else if (adFormat === "Half Page") baseRate = baseRatesData.half_page_color_inr;
		else if (adFormat === "Quarter Page") baseRate = baseRatesData.quarter_page_color_inr;
		else if (adFormat === "1/8 Page") baseRate = baseRatesData.quarter_page_color_inr * (rateMultipliers.ad_formats?.["1/8 Page"] || .11);
		else if (adFormat === "Column cm (specify)" || adFormat?.includes("Column")) baseRate = baseRatesData.column_cm_rate_display_inr * 100;
		else baseRate = baseRatesData.full_page_color_inr;
		const adTypeMultiplier = rateMultipliers.ad_types?.[adType] || 1;
		const placementMultiplier = placement ? rateMultipliers.placements?.[placement] || 1 : 1;
		const categoryMultiplier = category ? rateMultipliers.ad_categories?.[category] || 1 : 1;
		let addOnMultiplier = 1;
		if (Array.isArray(addons)) addons.forEach((addon) => {
			addOnMultiplier *= rateMultipliers.add_ons?.[addon] || 1;
		});
		const finalCost = Math.round(baseRate * adTypeMultiplier * placementMultiplier * categoryMultiplier * addOnMultiplier);
		const estimatedReach = Math.round(typedCityData.circulation_approx * 2.8);
		const costPerThousand = Math.round(finalCost / estimatedReach * 1e3);
		setCalculationResult({
			finalCost,
			estimatedReach,
			costPerThousand
		});
	};
	const handleNext = () => {
		if (currentStep < 3) {
			setCurrentStep(currentStep + 1);
			setTimeout(() => {
				const formElement = document.getElementById("planner-form");
				if (formElement) formElement.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}, 100);
		}
	};
	const handlePrevious = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
			setTimeout(() => {
				const formElement = document.getElementById("planner-form");
				if (formElement) formElement.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}, 100);
		}
	};
	const formatCurrency = (value) => {
		return new Intl.NumberFormat("en-IN", {
			style: "currency",
			currency: "INR",
			maximumFractionDigits: 0
		}).format(value);
	};
	const formatNumber = (value) => {
		return new Intl.NumberFormat("en-IN").format(value);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full py-8 md:py-12 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 md:px-12 lg:px-16 py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 gap-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6",
								children: "Plan & Estimate Your Newspaper Ad Campaign Instantly"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg text-muted-foreground max-w-3xl mb-8",
								children: "SmartAds Newspaper Advertising Planner lets you compare options, understand formats, and get rate estimates—no guesswork."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "gap-2",
								onClick: () => document.getElementById("planner-form")?.scrollIntoView({ behavior: "smooth" }),
								children: ["Start Planning My Newspaper Ad ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: tool_newspaper_default,
								alt: "Newspaper Planning Tool",
								className: "rounded-lg shadow-lg max-w-full h-auto"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "h-6 w-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold",
										children: "500+"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground",
										children: "Newspapers"
									})] })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-6 w-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold",
										children: "100+"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground",
										children: "Cities Covered"
									})] })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "bg-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-6 w-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold",
										children: "24/7"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground",
										children: "Expert Support"
									})] })]
								})
							})
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-3xl tracking-tight mb-4",
						children: "How Newspaper Planner Works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground max-w-2xl mx-auto",
						children: "Plan your newspaper campaign in 4 simple steps with AI-powered recommendations and expert validation."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
					children: [
						{
							step: 1,
							title: "Fill Details",
							desc: "Enter your contact information to get started with the newspaper planning process.",
							icon: Users
						},
						{
							step: 2,
							title: "Select Publication & Configure",
							desc: "Choose your target city, newspaper, and configure ad format and placement.",
							icon: Newspaper
						},
						{
							step: 3,
							title: "Set Ad Preferences",
							desc: "Define ad size, color preference, frequency, and campaign duration.",
							icon: Calculator
						},
						{
							step: 4,
							title: "Get Estimates",
							desc: "Receive instant rate estimates, reach projections, and cost analysis.",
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
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "planner-form",
				className: "bg-white rounded-sm p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-2xl font-bold mb-2",
								children: "Newspaper Ad Planner & Rate Calculator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "Configure your newspaper advertisement and get instant rate estimates"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm text-muted-foreground",
									children: [
										"Step ",
										currentStep,
										" of 3"
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-2 w-8 rounded-sm ${currentStep >= 1 ? "bg-primary" : "bg-muted"}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-2 w-8 rounded-sm ${currentStep >= 2 ? "bg-primary" : "bg-muted"}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-2 w-8 rounded-sm ${currentStep >= 3 ? "bg-primary" : "bg-muted"}` })
								]
							})]
						}),
						currentStep === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xl font-semibold mb-4",
									children: "Step 1: Language & Publication Details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Select your preferred language, newspaper publisher, and target location"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Language of Publication" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.language,
												onValueChange: (value) => setFormData({
													...formData,
													language: value,
													publisher: ""
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select language" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: LANGUAGES.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: lang,
													children: lang
												}, lang)) })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Newspaper Publisher" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.publisher,
												onValueChange: (value) => setFormData({
													...formData,
													publisher: value
												}),
												disabled: !formData.language,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select publisher" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: getPublishersForLanguage(formData.language).map((publisher) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: publisher,
													children: publisher
												}, publisher)) })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Target City/Location" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.city,
												onValueChange: (value) => setFormData({
													...formData,
													city: value
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select city" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SUPPORTED_CITIES.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: city,
													children: city
												}, city)) })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: formData.adType === "Jacket Ad" ? "Newspaper Type *" : "Newspaper Type" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.newspaperType,
													onValueChange: (value) => setFormData({
														...formData,
														newspaperType: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select newspaper type" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: NEWSPAPER_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: type,
														children: type
													}, type)) })]
												}),
												formData.adType === "Jacket Ad" && !formData.newspaperType && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-red-500 mt-1",
													children: "Newspaper type is required for Jacket Ad pricing"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "bg-red-600 hover:bg-red-700 text-white",
										onClick: handleNext,
										disabled: !formData.language || !formData.publisher || !formData.city || !formData.newspaperType,
										children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 ml-2" })]
									})
								})
							]
						}),
						currentStep === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xl font-semibold mb-4",
									children: "Step 2: Advertisement Configuration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Configure your advertisement details"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Ad Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: formData.adType,
												onValueChange: handleAdTypeChange,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select ad type" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SUPPORTED_AD_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: type,
													children: type
												}, type)) })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Ad Format" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.adFormat,
													onValueChange: (value) => setFormData({
														...formData,
														adFormat: value
													}),
													disabled: isAdFormatDisabled(),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select ad format" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SUPPORTED_AD_FORMATS.map((format) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: format,
														children: format
													}, format)) })]
												}),
												getAdFormatDisabledMessage() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mt-1",
													children: getAdFormatDisabledMessage()
												})
											]
										}),
										formData.adFormat === "Column cm (specify)" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Width (cm)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												value: formData.customSize.width,
												onChange: (e) => setFormData({
													...formData,
													customSize: {
														...formData.customSize,
														width: e.target.value
													}
												}),
												placeholder: "Enter width"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Height (cm)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												value: formData.customSize.height,
												onChange: (e) => setFormData({
													...formData,
													customSize: {
														...formData.customSize,
														height: e.target.value
													}
												}),
												placeholder: "Enter height"
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Placement" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.placement,
													onValueChange: (value) => setFormData({
														...formData,
														placement: value
													}),
													disabled: isPlacementDisabled(),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select placement" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SUPPORTED_PLACEMENTS.map((placement) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: placement,
														children: placement
													}, placement)) })]
												}),
												getPlacementDisabledMessage() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mt-1",
													children: getPlacementDisabledMessage()
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: formData.adType === "Jacket Ad" ? "Color Preference *" : "Color Preference" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.colorPreference,
													onValueChange: (value) => setFormData({
														...formData,
														colorPreference: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select color preference" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: COLOR_PREFERENCES.map((pref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: pref.value,
														children: pref.label
													}, pref.value)) })]
												}),
												formData.adType === "Jacket Ad" && !formData.colorPreference && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-red-500 mt-1",
													children: "Color preference is required for Jacket Ad pricing"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 md:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Add-ons" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 md:grid-cols-3 gap-2",
												children: SUPPORTED_ADDONS.map((addon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														id: addon,
														checked: formData.addons.includes(addon),
														onChange: (e) => {
															if (addon === "None") if (e.target.checked) setFormData({
																...formData,
																addons: ["None"]
															});
															else setFormData({
																...formData,
																addons: formData.addons.filter((a) => a !== "None")
															});
															else if (e.target.checked) setFormData({
																...formData,
																addons: [...formData.addons.filter((a) => a !== "None"), addon]
															});
															else setFormData({
																...formData,
																addons: formData.addons.filter((a) => a !== addon)
															});
														},
														className: "rounded border-border"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: addon,
														className: "text-sm",
														children: addon
													})]
												}, addon))
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										onClick: handlePrevious,
										children: "Previous"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "bg-red-600 hover:bg-red-700 text-white",
										onClick: handleNext,
										disabled: !formData.adType || !formData.adFormat && formData.adType !== "Lineage" && formData.adType !== "Classified Display" && formData.adType !== "Jacket Ad" || formData.adType === "Jacket Ad" && !formData.colorPreference || formData.adType === "Jacket Ad" && !formData.newspaperType,
										children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 ml-2" })]
									})]
								})
							]
						}),
						currentStep === 3 && !calculationResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xl font-semibold mb-4",
									children: "Step 3: Campaign & Contact Details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Configure your campaign schedule and provide contact details"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
										className: "font-semibold mb-4",
										children: "Campaign Details"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Start Date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "date",
													value: formData.startDate,
													onChange: (e) => setFormData({
														...formData,
														startDate: e.target.value
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "End Date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "date",
													value: formData.endDate,
													onChange: (e) => setFormData({
														...formData,
														endDate: e.target.value
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Frequency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.frequency,
													onValueChange: (value) => setFormData({
														...formData,
														frequency: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select frequency" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: FREQUENCY_OPTIONS.map((freq) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: freq.value,
														children: freq.label
													}, freq.value)) })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.category,
													onValueChange: (value) => setFormData({
														...formData,
														category: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select category" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SUPPORTED_CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: category,
														children: category
													}, category)) })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2 md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Objective" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.objective,
													onValueChange: (value) => setFormData({
														...formData,
														objective: value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select objective" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: OBJECTIVES.map((obj) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
														value: obj.display,
														children: [obj.display, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted-foreground text-xs ml-2",
															children: obj.description
														})]
													}, obj.display)) })]
												})]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
										className: "font-semibold mb-4",
										children: "Contact Details"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact Person Name *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													value: formData.contactName,
													onChange: (e) => setFormData({
														...formData,
														contactName: e.target.value
													}),
													placeholder: "Enter contact person name"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Email *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "email",
													value: formData.contactEmail,
													onChange: (e) => setFormData({
														...formData,
														contactEmail: e.target.value
													}),
													placeholder: "Enter your email"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Company Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													value: formData.companyName,
													onChange: (e) => setFormData({
														...formData,
														companyName: e.target.value
													}),
													placeholder: "Enter your company name (optional)"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Phone *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm font-medium",
														children: "+91"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														type: "tel",
														value: formData.contactPhone,
														onChange: (e) => {
															const value = e.target.value.replace(/\D/g, "").slice(0, 10);
															setFormData({
																...formData,
																contactPhone: value
															});
														},
														placeholder: "Enter 10-digit phone number",
														className: "rounded-l-none",
														maxLength: 10
													})]
												})]
											})
										]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										onClick: handlePrevious,
										children: "Previous"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "bg-red-600 hover:bg-red-700 text-white",
										onClick: () => {
											if (!formData.contactPhone || formData.contactPhone.length !== 10) {
												alert("Please enter a valid 10-digit phone number");
												return;
											}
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
											setTimeout(() => {
												const formElement = document.getElementById("planner-form");
												if (formElement) formElement.scrollIntoView({
													behavior: "smooth",
													block: "start"
												});
											}, 100);
										},
										disabled: !formData.contactName || !formData.contactEmail || !formData.contactPhone || formData.contactPhone.length !== 10,
										children: ["Calculate My Campaign ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 ml-2" })]
									})]
								})
							]
						}),
						currentStep === 3 && calculationResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xl font-semibold mb-4",
									children: "Your Campaign Estimate"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Here's your newspaper ad cost estimate"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "bg-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										className: "text-lg",
										children: "Contact Information"
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											formData.companyName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Company Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: formData.companyName
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Contact Person"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: formData.contactName
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Email"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: formData.contactEmail
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Phone"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium",
													children: ["+91 ", formData.contactPhone]
												})]
											})
										]
									}) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "bg-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: "text-2xl",
										children: ["Estimated Cost: ", formatCurrency(calculationResult.finalCost)]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Based on your selected parameters" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Estimated Reach"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-medium",
												children: [formatNumber(Math.round(calculationResult.estimatedReach)), " readers"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Cost Per Thousand (CPT)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: formatCurrency(calculationResult.costPerThousand)
											})]
										})]
									}) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-red-100 border border-red-200 rounded-sm p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-red-800 text-center",
										children: "Note: Rates shown are indicative and may vary based on publication, edition, date, placement, and availability. Contact SmartAds for the latest confirmed rate and final quotation."
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											onClick: () => setCalculationResult(null),
											children: "Back to Form"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadEstimatePdfButton, {
											toolType: "newspaper",
											formData: {
												...formData,
												fullName: formData.contactName,
												email: formData.contactEmail,
												phone: formData.contactPhone,
												company: formData.companyName
											},
											estimates: calculationResult,
											buttonText: "Download PDF",
											size: "lg"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											className: "bg-red-600 hover:bg-red-700 text-white",
											onClick: () => {
												setCalculationResult(null);
												setCurrentStep(1);
											},
											children: "Start Over"
										})
									]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-3xl tracking-tight mb-4",
								children: "Professional Strategy Guide"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground max-w-2xl mx-auto",
								children: "Expert insights and proven strategies to maximize your newspaper advertising ROI"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
							defaultValue: "scheduling",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
									className: "grid w-full grid-cols-2 sm:grid-cols-4 max-w-4xl mx-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
											value: "scheduling",
											children: "Scheduling"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
											value: "budget",
											children: "Budget"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
											value: "tracking",
											children: "Tracking"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
											value: "compliance",
											children: "Compliance"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
									value: "scheduling",
									className: "mt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid md:grid-cols-3 gap-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
												className: "bg-white",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
													className: "pt-6",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-bold text-xl text-primary",
																children: "1"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "font-semibold mb-2",
															children: "Launch Phase"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm text-muted-foreground mb-3",
															children: "Consecutive days for 1 week for high recall"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap gap-2",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Mon"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Tue"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Wed"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Thu"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Fri"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Sat"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-1 bg-muted rounded text-xs",
																	children: "Sun"
																})
															]
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
												className: "bg-white",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
													className: "pt-6",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-bold text-xl text-primary",
																children: "2"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "font-semibold mb-2",
															children: "Sustained Presence"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm text-muted-foreground mb-3",
															children: "1-2 insertions per week for brand reinforcement"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-1 bg-muted rounded text-xs",
																children: "Weekly"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-1 bg-muted rounded text-xs",
																children: "Bi-weekly"
															})]
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
												className: "bg-white",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
													className: "pt-6",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-bold text-xl text-primary",
																children: "3"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "font-semibold mb-2",
															children: "Special Days"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm text-muted-foreground mb-3",
															children: "Weekends - Sunday editions have higher readership"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex gap-2",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-1 bg-primary/10 text-primary rounded text-xs",
																children: "Sunday Premium"
															})
														})
													]
												})
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 p-4 bg-white/50 rounded-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground italic",
											children: "Note: The optimal strategy may vary depending on your specific product."
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "budget",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-4",
												children: "Recommended Budget Allocation"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-6",
												children: "Illustrative budget breakdown for optimal campaign performance"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-32 text-sm font-medium",
																children: "Creative Design"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex-1 bg-muted rounded-full h-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "bg-primary h-3 rounded-full",
																	style: { width: "10%" }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-12 text-sm font-semibold",
																children: "10%"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-32 text-sm font-medium",
																children: "National English Dailies"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex-1 bg-muted rounded-full h-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "bg-primary h-3 rounded-full",
																	style: { width: "40%" }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-12 text-sm font-semibold",
																children: "40%"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-32 text-sm font-medium",
																children: "Regional Language Newspapers"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex-1 bg-muted rounded-full h-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "bg-primary h-3 rounded-full",
																	style: { width: "35%" }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-12 text-sm font-semibold",
																children: "35%"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-32 text-sm font-medium",
																children: "Inserts & Classified Display"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex-1 bg-muted rounded-full h-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "bg-primary h-3 rounded-full",
																	style: { width: "10%" }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-12 text-sm font-semibold",
																children: "10%"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-32 text-sm font-medium",
																children: "Monitoring & Clipping Service"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex-1 bg-muted rounded-full h-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "bg-primary h-3 rounded-full",
																	style: { width: "5%" }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-12 text-sm font-semibold",
																children: "5%"
															})
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "p-4 bg-primary/5 border border-primary/20 rounded-sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
														className: "font-semibold mb-1",
														children: "Pro Tip:"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: "National dailies reach broader audiences but regional papers often have higher engagement rates in local markets."
													})] })]
												})
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "tracking",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold mb-4",
											children: "ROI Measurement Best Practices"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mb-6",
											children: "Set up tracking before campaign launch, Use different tracking codes for each publication, Monitor response rates weekly"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
													className: "bg-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
														className: "text-base flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-primary" }), "Unique Phone Numbers"]
													}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: "Dedicated tracking numbers for each campaign"
													}) })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
													className: "bg-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
														className: "text-base flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 text-primary" }), "QR Codes"]
													}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: "Track digital engagement from print ads"
													}) })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
													className: "bg-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
														className: "text-base flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), "Coupon Redemption"]
													}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: "Store codes for walk-in tracking"
													}) })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
													className: "bg-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
														className: "text-base flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4 text-primary" }), "Media Monitoring"]
													}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-muted-foreground",
														children: "Third-party clipping services for proof"
													}) })]
												})
											]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "compliance",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold mb-4",
												children: "Quick Compliance Checklist"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-6",
												children: "Ensure your campaign meets all publication requirements"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
														className: "bg-white",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
															className: "text-base",
															children: "Booking Window"
														}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm text-muted-foreground",
															children: "48–72 hours prior for most publications"
														}) })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
														className: "bg-white",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
															className: "text-base",
															children: "Creative Specs"
														}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm text-muted-foreground",
															children: "CMYK, 300 DPI, exact trim size"
														}) })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
														className: "bg-white",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
															className: "text-base",
															children: "Regional Translation"
														}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm text-muted-foreground",
															children: "Proofread and culturally appropriate"
														}) })]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 bg-muted/50 rounded-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: "font-semibold mb-3",
													children: "Checklist:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "rounded border-border"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm",
																children: "Creative assets in CMYK format"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "rounded border-border"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm",
																children: "300 DPI resolution confirmed"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "rounded border-border"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm",
																children: "Size matches publication specs"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "rounded border-border"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm",
																children: "Regional translations proofread"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "rounded border-border"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm",
																children: "Booking submitted 48-72h prior"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "rounded border-border"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm",
																children: "Tracking mechanisms ready"
															})]
														})
													]
												})]
											})
										]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 p-4 bg-muted/50 rounded-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Note: The optimal strategy may vary depending on your specific product."
							})
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Understanding Newspaper Advertising"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Learn about different ad formats, placement strategies, and best practices to make your newspaper campaigns more effective."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "h-5 w-5 text-primary" }), "Display Ads"]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-4",
									children: "Visual advertisements with graphics, logos, and images. Perfect for brand awareness and product promotion."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Full creative control"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Various sizes available"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Color or B&W options"]
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-5 w-5 text-primary" }), "Classified Display"]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-4",
									children: "Text-based ads with basic formatting. Cost-effective for recruitment, property, and business listings."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Organized by category"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Lower cost per word"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " High reader engagement"]
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-5 w-5 text-primary" }), "Lineage"]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-4",
									children: "Simple text advertisements without graphics. Most economical option for personal and business needs."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Lowest cost option"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Quick to create"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Wide reach"]
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5 text-primary" }), "Inserts & Jackets"]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-4",
									children: "Separate promotional materials inserted into newspapers. High impact for product launches and events."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Tangible marketing material"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Higher retention"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" }), " Premium visibility"]
										})
									]
								})] })]
							})
						]
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-2xl font-bold mb-6",
						children: "Tips for Effective Newspaper Advertising"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-5 w-5 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-2",
									children: "Choose the Right Publication"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Select newspapers that align with your target audience demographics and geographic focus."
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-5 w-5 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-2",
									children: "Timing Matters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Consider publication days, seasonal trends, and news cycles when planning your campaign schedule."
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-5 w-5 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-2",
									children: "Know Your Audience"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Understand readership patterns, age groups, and interests of different newspaper sections."
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-5 w-5 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold mb-2",
									children: "Budget Optimization"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Mix different ad types and sizes to maximize reach within your budget constraints."
								})] })]
							})
						]
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 md:px-12 lg:px-16 py-6 bg-smartads-blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center mb-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-tight mb-4",
							children: "Why Choose Newspaper Advertising?"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-8 w-8 text-primary mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Credible Medium" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Newspapers are trusted sources of information, lending credibility to your brand."
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-8 w-8 text-primary mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Targeted Reach" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Reach specific demographics through language, geography, and section placement."
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-8 w-8 text-primary mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cost Effective" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Competitive rates with flexible formats to suit any budget requirement."
								}) })]
							})
						]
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
								children: "Get personalized guidance from our newspaper advertising specialists to maximize your campaign effectiveness"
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
												children: "Our team has managed newspaper campaigns since the inception, understanding every nuance of the ecosystem."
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
												children: "Leverage our direct relationships with leading newspapers and publications across India."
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewspaperPlanner, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Page as component };
