import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronLeft,
  Clock3,
  Lightbulb,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import influencerImage from "@/assets/tool-influencer.jpg";
import analyticsImage from "@/assets/tool-analytics.jpg";
import benchmarkingImage from "@/assets/tool-benchmarking.jpg";

type ToolKind = "influencer" | "insights" | "benchmarking";

type ToolConfig = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  benefits: string[];
  cta: string;
  previewTitle: string;
  previewSubtitle: string;
  previewRows: Array<{ label: string; value: string }>;
  stats: Array<{ label: string; value: string }>;
  objectiveLabel: string;
  objectives: string[];
};

const configs: Record<ToolKind, ToolConfig> = {
  influencer: {
    eyebrow: "Influencer campaign planning",
    title: "Plan Your Next Influencer Campaign",
    description:
      "Our Influencer Planner is coming soon. Until then, our media team can identify relevant creator opportunities based on your audience, location, budget and campaign goals.",
    image: influencerImage,
    imageAlt: "Creator presenting content for an influencer campaign",
    icon: Users,
    benefits: [
      "Recommended influencer categories",
      "Location-wise creator opportunities",
      "Estimated campaign investment",
      "Expected reach and engagement",
      "Suggested campaign approach",
    ],
    cta: "Get My Influencer Plan",
    previewTitle: "Influencer Planner",
    previewSubtitle: "Sample campaign outlook",
    previewRows: [
      { label: "Location", value: "Mumbai" },
      { label: "Audience", value: "18–34" },
      { label: "Budget", value: "₹5,00,000" },
    ],
    stats: [
      { label: "Estimated reach", value: "1.2M+" },
      { label: "Creator mix", value: "25+" },
      { label: "Engagement", value: "4.8%" },
    ],
    objectiveLabel: "Campaign objective",
    objectives: ["Brand awareness", "Product launch", "Lead generation", "Sales and conversions", "Event promotion"],
  },
  insights: {
    eyebrow: "Media and audience intelligence",
    title: "Turn Your Market Data Into Actionable Insights",
    description:
      "MASH Insights is currently being prepared. Share your requirements and our team can explore the audience, market and campaign insights most relevant to your business.",
    image: analyticsImage,
    imageAlt: "Media analytics charts and campaign performance insights",
    icon: BarChart3,
    benefits: ["Audience insights", "Market trends", "Location-level analysis", "Campaign opportunities", "Actionable recommendations"],
    cta: "Request My Insights",
    previewTitle: "MASH Insights",
    previewSubtitle: "Sample market snapshot",
    previewRows: [
      { label: "Market", value: "Urban India" },
      { label: "Category", value: "Consumer" },
      { label: "Period", value: "Last 90 days" },
    ],
    stats: [
      { label: "Audience signals", value: "48+" },
      { label: "Markets", value: "12" },
      { label: "Opportunities", value: "High" },
    ],
    objectiveLabel: "Insight required",
    objectives: ["Audience understanding", "Market opportunity", "Campaign performance", "Media planning", "Consumer trends"],
  },
  benchmarking: {
    eyebrow: "Competitive intelligence",
    title: "See Where Your Brand Stands",
    description:
      "Competition Benchmarking is coming soon. Tell us about your market and competitors, and our team can help you understand the competitive landscape while the automated tool is being developed.",
    image: benchmarkingImage,
    imageAlt: "Competitive marketing performance and comparison dashboard",
    icon: TrendingUp,
    benefits: ["Competitor comparison", "Market positioning", "Media presence", "Campaign activity", "Key opportunities"],
    cta: "Request Benchmarking",
    previewTitle: "Competition Benchmarking",
    previewSubtitle: "Sample category comparison",
    previewRows: [
      { label: "Category", value: "Your market" },
      { label: "Competitors", value: "Top 5" },
      { label: "Region", value: "India" },
    ],
    stats: [
      { label: "Brands compared", value: "5" },
      { label: "Media signals", value: "32+" },
      { label: "Opportunity", value: "Strong" },
    ],
    objectiveLabel: "Benchmarking goal",
    objectives: ["Brand positioning", "Competitor media activity", "Share of voice", "Campaign comparison", "Market entry"],
  },
};

const campaignSchema = z.object({
  location: z.string().trim().min(2, "Enter a target location").max(100, "Location is too long"),
  budget: z.string().trim().min(1, "Select an estimated budget"),
  duration: z.string().trim().min(1, "Select a campaign duration"),
  objective: z.string().trim().min(1, "Select an objective"),
  requirements: z.string().trim().max(750, "Please keep this under 750 characters"),
});

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100, "Name is too long"),
  company: z.string().trim().max(120, "Company name is too long"),
  phone: z.string().trim().regex(/^\+?[0-9][0-9\s()-]{7,18}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree before submitting" }) }),
});

type FormData = {
  location: string;
  budget: string;
  duration: string;
  objective: string;
  requirements: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  consent: boolean;
};

type FieldErrors = Partial<Record<keyof FormData, string>>;

const initialForm: FormData = {
  location: "",
  budget: "",
  duration: "",
  objective: "",
  requirements: "",
  name: "",
  company: "",
  phone: "",
  email: "",
  consent: false,
};

function errorsFrom(result: z.SafeParseReturnType<unknown, unknown>): FieldErrors {
  if (result.success) return {};
  return Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message])) as FieldErrors;
}

function FieldError({ message }: { message?: string }) {
  return message ? <p className="text-sm font-medium text-primary" role="alert">{message}</p> : null;
}

export function UpcomingToolExperience({ kind }: { kind: ToolKind }) {
  const config = configs[kind];
  const Icon = config.icon;
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const continueToContact = () => {
    const result = campaignSchema.safeParse(form);
    if (!result.success) {
      setErrors(errorsFrom(result));
      return;
    }
    setErrors({});
    setStep(2);
    window.setTimeout(() => document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const campaignResult = campaignSchema.safeParse(form);
    const contactResult = contactSchema.safeParse(form);
    if (!campaignResult.success || !contactResult.success) {
      setErrors({ ...errorsFrom(campaignResult), ...errorsFrom(contactResult) });
      if (!campaignResult.success) setStep(1);
      return;
    }

    const lines = [
      `Hi SmartAds, I would like to request a ${config.previewTitle} plan.`,
      "",
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim() || "Not provided"}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Target location: ${form.location.trim()}`,
      `Estimated budget: ${form.budget}`,
      `Duration: ${form.duration}`,
      `${config.objectiveLabel}: ${form.objective}`,
      `Additional requirements: ${form.requirements.trim() || "None"}`,
    ];
    window.open(`https://wa.me/919004001000?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-smartads-blue">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-[1.05fr_0.95fr] md:py-16 lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase text-smartads-blue-dark">
              <Icon className="h-4 w-4 text-primary" /> {config.eyebrow}
            </div>
            <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">{config.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-foreground/75">{config.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" })}>
                {config.cta} <ArrowRight />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#preview">See a sample</a>
              </Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-md">
            <img src={config.image} alt={config.imageAlt} className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-background/95 p-4 backdrop-blur-sm">
              <p className="text-sm font-semibold text-foreground">Personalised by our media planning team</p>
              <p className="mt-1 text-xs text-muted-foreground">A useful alternative while the self-serve tool is being prepared.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <div className="mono-label mb-3 text-primary">Prepared for your brief</div>
            <h2 className="text-3xl md:text-4xl">What you’ll receive</h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">Share a few details and our specialists will shape a practical starting point around your market and budget.</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {config.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm font-medium">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-smartads-blue-soft text-primary"><Check className="h-3.5 w-3.5" /></span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div id="preview" className="scroll-mt-24 overflow-hidden rounded-lg border border-border bg-card shadow-md">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-smartads-blue-soft px-5 py-4 md:px-7">
              <div className="min-w-0">
                <p className="text-sm font-bold uppercase text-foreground">{config.previewTitle}</p>
                <p className="mt-1 text-xs text-muted-foreground">{config.previewSubtitle}</p>
              </div>
              <span className="shrink-0 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">Preview</span>
            </div>
            <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b border-border p-5 md:border-b-0 md:border-r md:p-7">
                {config.previewRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-3 last:border-0">
                    <span className="text-sm text-muted-foreground">{row.label}</span>
                    <span className="text-sm font-semibold">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 md:p-7">
                <div className="mb-6 flex h-28 items-end gap-3" aria-label="Sample performance chart">
                  {[44, 68, 55, 82, 72, 94].map((height, index) => (
                    <div key={height + index} className="flex h-full flex-1 items-end rounded-sm bg-smartads-blue-soft">
                      <span className="w-full rounded-sm bg-smartads-blue-dark" style={{ height: `${height}%` }} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {config.stats.map((stat) => (
                    <div key={stat.label} className="border-t-2 border-primary pt-3">
                      <div className="text-lg font-bold text-foreground md:text-xl">{stat.value}</div>
                      <div className="mt-1 text-xs leading-4 text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-border bg-muted px-5 py-4 text-center text-sm font-medium md:px-7">Your plan could look like this — tailored to your actual requirements.</div>
          </div>
        </div>
      </section>

      <section className="bg-smartads-blue-soft py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mono-label mb-3 text-primary">A simple expert-led process</div>
            <h2 className="text-3xl md:text-4xl">Why request it now?</h2>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
            {[
              { icon: Lightbulb, number: "01", title: "Understand", text: "Share your campaign requirements." },
              { icon: Search, number: "02", title: "Analyse", text: "We review your market, audience and budget." },
              { icon: Sparkles, number: "03", title: "Recommend", text: "We prepare relevant opportunities and estimates." },
              { icon: Clock3, number: "04", title: "Connect", text: "Our media team gets in touch with you." },
            ].map((item) => (
              <div key={item.number} className="bg-card p-6 md:p-7">
                <div className="flex items-center justify-between"><item.icon className="h-5 w-5 text-primary" /><span className="text-xs font-bold text-muted-foreground">{item.number}</span></div>
                <h3 className="mt-8 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry-form" className="scroll-mt-24 border-t border-border bg-background py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <div className="mono-label mb-3 text-primary">Get your insights now</div>
            <h2 className="text-3xl md:text-4xl">Tell us about your requirements</h2>
            <p className="mt-4 leading-7 text-muted-foreground">Two short steps are all we need to understand your brief and connect you with the right specialist.</p>
            <div className="mt-8 flex items-start gap-3 border-t border-border pt-6">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-6 text-muted-foreground">Serving campaign requirements across India with location-specific media recommendations.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-card p-5 shadow-sm md:p-8" noValidate>
            <div className="mb-8 flex items-center gap-3" aria-label={`Step ${step} of 2`}>
              {[1, 2].map((number) => (
                <div key={number} className="flex flex-1 items-center gap-3">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${step >= number ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{step > number ? <Check className="h-4 w-4" /> : number}</span>
                  <div className="min-w-0"><p className="text-xs font-bold uppercase text-foreground">{number === 1 ? "Campaign" : "Contact"}</p><p className="hidden text-xs text-muted-foreground sm:block">{number === 1 ? "Your brief" : "Your details"}</p></div>
                  {number === 1 && <div className={`ml-auto h-px flex-1 ${step === 2 ? "bg-primary" : "bg-border"}`} />}
                </div>
              ))}
            </div>

            {step === 1 ? (
              <div className="space-y-6">
                <div><h3 className="text-xl">What are you planning?</h3><p className="mt-1 text-sm text-muted-foreground">Tell us enough to make our first conversation useful.</p></div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor={`${kind}-location`}>Target location *</Label><Input id={`${kind}-location`} value={form.location} onChange={(event) => update("location", event.target.value)} placeholder="City, state or pan India" maxLength={100} aria-invalid={Boolean(errors.location)} /><FieldError message={errors.location} /></div>
                  <div className="space-y-2"><Label>Estimated budget *</Label><Select value={form.budget} onValueChange={(value) => update("budget", value)}><SelectTrigger className="h-10" aria-invalid={Boolean(errors.budget)}><SelectValue placeholder="Select a range" /></SelectTrigger><SelectContent><SelectItem value="Under ₹2 lakh">Under ₹2 lakh</SelectItem><SelectItem value="₹2–5 lakh">₹2–5 lakh</SelectItem><SelectItem value="₹5–10 lakh">₹5–10 lakh</SelectItem><SelectItem value="₹10–25 lakh">₹10–25 lakh</SelectItem><SelectItem value="₹25 lakh+">₹25 lakh+</SelectItem></SelectContent></Select><FieldError message={errors.budget} /></div>
                  <div className="space-y-2"><Label>Campaign duration *</Label><Select value={form.duration} onValueChange={(value) => update("duration", value)}><SelectTrigger className="h-10" aria-invalid={Boolean(errors.duration)}><SelectValue placeholder="Select duration" /></SelectTrigger><SelectContent><SelectItem value="Up to 2 weeks">Up to 2 weeks</SelectItem><SelectItem value="1 month">1 month</SelectItem><SelectItem value="2–3 months">2–3 months</SelectItem><SelectItem value="3–6 months">3–6 months</SelectItem><SelectItem value="Ongoing">Ongoing</SelectItem></SelectContent></Select><FieldError message={errors.duration} /></div>
                  <div className="space-y-2"><Label>{config.objectiveLabel} *</Label><Select value={form.objective} onValueChange={(value) => update("objective", value)}><SelectTrigger className="h-10" aria-invalid={Boolean(errors.objective)}><SelectValue placeholder="Select objective" /></SelectTrigger><SelectContent>{config.objectives.map((objective) => <SelectItem key={objective} value={objective}>{objective}</SelectItem>)}</SelectContent></Select><FieldError message={errors.objective} /></div>
                </div>
                <div className="space-y-2"><Label htmlFor={`${kind}-requirements`}>Additional requirements</Label><Textarea id={`${kind}-requirements`} value={form.requirements} onChange={(event) => update("requirements", event.target.value)} placeholder="Tell us about your audience, competitors, timing or expected outcomes" maxLength={750} className="min-h-24" /><div className="flex justify-between"><FieldError message={errors.requirements} /><span className="ml-auto text-xs text-muted-foreground">{form.requirements.length}/750</span></div></div>
                <div className="flex justify-end"><Button type="button" size="lg" onClick={continueToContact}>Continue <ArrowRight /></Button></div>
              </div>
            ) : (
              <div className="space-y-6">
                <div><h3 className="text-xl">How can we reach you?</h3><p className="mt-1 text-sm text-muted-foreground">A SmartAds specialist will use these details only for this enquiry.</p></div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor={`${kind}-name`}>Name *</Label><Input id={`${kind}-name`} value={form.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" placeholder="Your full name" maxLength={100} aria-invalid={Boolean(errors.name)} /><FieldError message={errors.name} /></div>
                  <div className="space-y-2"><Label htmlFor={`${kind}-company`}>Company</Label><Input id={`${kind}-company`} value={form.company} onChange={(event) => update("company", event.target.value)} autoComplete="organization" placeholder="Company name" maxLength={120} aria-invalid={Boolean(errors.company)} /><FieldError message={errors.company} /></div>
                  <div className="space-y-2"><Label htmlFor={`${kind}-phone`}>Phone *</Label><Input id={`${kind}-phone`} type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} aria-invalid={Boolean(errors.phone)} /><FieldError message={errors.phone} /></div>
                  <div className="space-y-2"><Label htmlFor={`${kind}-email`}>Email *</Label><Input id={`${kind}-email`} type="email" value={form.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" placeholder="you@company.com" maxLength={255} aria-invalid={Boolean(errors.email)} /><FieldError message={errors.email} /></div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-3"><Checkbox id={`${kind}-consent`} checked={form.consent} onCheckedChange={(checked) => update("consent", checked === true)} aria-invalid={Boolean(errors.consent)} /><Label htmlFor={`${kind}-consent`} className="cursor-pointer text-sm font-normal leading-5">I agree to be contacted regarding my enquiry.</Label></div>
                  <FieldError message={errors.consent} />
                </div>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)}><ChevronLeft /> Back</Button>
                  <Button type="submit" size="lg">{config.cta} <ArrowRight /></Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <div className="border-t border-border bg-muted py-8 text-center">
        <a href="/"><Button variant="outline"><ArrowLeft /> Back to All Tools</Button></a>
      </div>
    </div>
  );
}
