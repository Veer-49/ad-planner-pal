# SmartAds Media Toolkit

I'll analyze the website in your workspace to create a comprehensive prompt describing it. Let me first explore the project structure.











Based on my analysis of the SmartAds Tools website, here's a comprehensive prompt describing the entire website:

---

# SmartAds Media Planning Tools - Complete Website Prompt

## Overview
Create a comprehensive media planning and campaign tools website for SmartAds, an Indian advertising agency. The website should serve as a professional platform offering various free tools for planning advertising campaigns across multiple media channels including CTV, Radio, Newspaper, DOOH, Programmatic, TV, Influencer Marketing, and IPL campaigns.

## Technology Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS with custom smartads-blue theme
- **Routing**: React Router DOM
- **State Management**: React hooks with @tanstack/react-query
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **PDF Generation**: jsPDF, html2canvas, pdfmake
- **Charts**: Recharts

## Core Pages & Routes

### 1. Homepage (`/`)
**Components**:
- Header with navigation (services dropdown, tools mega-menu, contact expert button)
- Tools Dashboard (searchable/filterable grid of all tools)
- Featured Tools section (highlighting new launches)
- Tools Comparison section
- How It Works section (4-step process with dashboard preview)
- Tools CTA section (consultation request form)
- Tools FAQ section
- Footer with comprehensive links

**Key Features**:
- SmartAds branding with logo
- Top bar with phone number and social links
- Responsive mobile menu with sheet navigation
- Tool cards with badges (New, Popular, Featured, Seasonal, Exclusive)
- Search and filter functionality (by media type and tool type)
- Session storage for launched tool tracking

### 2. CTV Planner (`/ctv-planner`)
**Components**:
- PageBreadcrumb navigation
- HeroSection with CTV-specific messaging
- CampaignPlanner (interactive planning tool)
- CTVExplanation (educational content)
- CTVTypes (different CTV advertising formats)
- HowItWorks section
- BackToTools button

### 3. Radio Planner (`/radio-planner`)
**Components**:
- RadioHero
- RadioEstimateWidget (comprehensive radio planning tool)
- RadioBenefits
- RadioDemo
- RadioHowItWorks
- RadioLeadGen
- RadioTestimonials
- RadioFAQ

### 4. Newspaper Planner (`/newspaper-planner`)
**Components**:
- NewspaperHero
- NewspaperPlannerTool (rate estimation tool)
- NewspaperEducation
- NewspaperStrategy
- NewspaperTestimonials
- NewspaperFAQ

### 5. DOOH Planner (`/dooh-planner`)
**Components**:
- DOOHHero
- DOOHPlannerTool (digital out-of-home planning)
- DOOHEducation
- DOOHTestimonials

### 6. IPL Budget Estimator (`/ipl-budget-estimator`)
**Components**:
- IPLHero
- IPLCampaignPlanner (specialized IPL cricket campaign tool)
- IPLEducation
- IPLExpertConsultation

**Special Features**:
- Real 2024 IPL market rates
- TV advertising (Star Sports Network) pricing
- Digital OTT advertising (JioCinema) rates
- Stadium on-ground branding costs
- Team sponsorship pricing
- City multipliers for venue-specific costs
- Comprehensive calculation logic documentation

### 7. Influencer Planner (`/influencer-planner`)
**Components**:
- InfluencerHero
- InfluencerCampaignPlanner (AI-powered influencer planning)
- InfluencerEducation
- InfluencerExpertConsultation
- InfluencerFAQ

### 8. Programmatic Planner (`/programmatic-planner`)
**Components**:
- ProgrammaticHero
- ProgrammaticCampaignPlanner (automated ad buying tool)
- ProgrammaticEducation
- ProgrammaticExpertConsultation

### 9. TV Advertising Tool (`/tv-planner`)
**Components**:
- HeroSection
- CampaignPlanner
- Educational content about TV formats

### 10. Budget Estimator (`/budget-estimator`)
**Components**:
- BudgetHero
- BudgetEstimatorTool (comprehensive budget allocation tool)
- BudgetEducation

### 11. MASH Insights (`/mash-insights`)
**Components**:
- MASHHero
- MASHInsightsTool (media analytics suite)
- MASHEducation
- MASHFAQ

### 12. Competition Benchmarking (`/competition-benchmarking`)
**Components**:
- CompetitionBenchmarkingHero
- CompetitionBenchmarkingTool (competitive analysis tool)
- CompetitionBenchmarkingEducation
- CompetitionBenchmarkingExpertConsultation

## Design System

### Color Palette
- **Primary**: smartads-blue (custom blue)
- **Secondary**: smartads-blue-dark (darker blue variant)
- **Accent**: Orange for CTAs and highlights
- **Background**: Slate/gray gradients
- **Dark Mode**: Full dark mode support

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### UI Components
- Cards with hover effects and gradients
- Buttons with glow effects and scale animations
- Badges for tool categorization
- Modals and dialogs for forms
- Toast notifications for user feedback
- Responsive navigation with mobile sheet

### Animations
- Fade-in animations
- Scale animations
- Hover lift effects
- Gradient overlays
- Staggered grid animations
- Floating animations for featured tools

## Key Features

### Lead Generation
- Expert consultation forms
- Contact request forms
- WhatsApp floating button
- Call floating button
- Newsletter signup

### Tool Functionality
- Real-time calculations
- Rate cards integration
- PDF export capabilities
- Campaign planning wizards
- Budget estimation algorithms
- ROI projections
- Reach calculations

### Navigation Structure
**Primary Nav** (links to smartads.in):
- Non-Traditional, Digital, Outdoor, Magazine, Newspaper, Radio, Television, Cinema, Airline, Airport

**Tools Categories**:
- Media Planning (CTV, TV, Radio, Newspaper, DOOH, Programmatic)
- Campaign Tools (Influencer, IPL)
- Analytics & Budget (Budget Estimator, MASH Insights, Competition Benchmarking)

## Business Logic

### IPL Calculation Logic
- Match type determination (weekday/weekend/playoffs)
- TV spot cost calculation with venue multipliers
- Digital CPM-based calculations
- Stadium branding seasonal costs
- Team sponsorship pricing
- City-specific multipliers (Mumbai 1.35x, Chennai 1.30x, etc.)
- Reach estimation based on viewership data

### Rate Cards
- Real market rates for 2024
- Industry-validated pricing
- Minimum budget requirements
- Reach projections
- TRP-based TV pricing

## Footer Structure
- SMART STUDIO links (Home, About, Services, Contact, Testimonials, Blogs)
- Legal links (Terms, Privacy, Refund, FAQ, E-Paper, Payment, Sitemap)
- Newsletter signup
- Contact information (Mumbai address, phone, email)
- Useful links (4 columns of advertising services)
- Social media links (YouTube, Instagram, Twitter, LinkedIn, Facebook, Telegram)

## Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly interactions
- Optimized for all screen sizes

## Performance Optimizations
- Code splitting with React.lazy
- Image optimization
- Lazy loading components
- Efficient state management
- Optimized bundle size

## SEO & Meta Tags
- Title: "SmartAds Tools - Media Planning & Campaign Tools"
- Description: Comprehensive media planning tools
- Keywords: media planning, campaign planner, CTV, radio, newspaper, DOOH
- Open Graph tags
- Twitter card meta tags
- Favicon configuration

## Contact Information
- **Phone**: +91 9090700970
- **Email**: info@smartads.in
- **Address**: B-21, Star Trade Center, Chamunda Circle, Borivali (W), Mumbai - 400092, INDIA
- **Website**: https://smartads.in

## Target Audience
- Marketing professionals
- Business owners
- Media planners
- Advertising agencies
- Campaign managers

## Value Proposition
- Free professional tools
- Expert consultation available
- Real market rates
- Comprehensive planning capabilities
- Multi-channel support
- Industry expertise

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ad-planner-pal.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/af0f44b4-1bec-4b95-8932-19bc00fa0141).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
