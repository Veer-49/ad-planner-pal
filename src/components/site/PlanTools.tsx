import { useState } from "react";
import { Check, Link2, Target, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildShareUrl } from "@/lib/sharePlan";
import { reverseFromBudget, reverseFromGoal } from "@/lib/reversePlan";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const num = (n: number) => Math.round(n).toLocaleString("en-IN");

export function SharePlanButton({ formData, extra, className = "" }: { formData: Record<string, unknown>; extra?: Record<string, unknown>; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const url = buildShareUrl({ ...formData, ...extra });
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this plan link:", url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Button type="button" variant="outline" size="lg" onClick={copy} className={`gap-2 ${className}`}>
      {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      {copied ? "Link copied!" : "Copy & Share Plan Link"}
    </Button>
  );
}

interface ReverseProps {
  /** Total cost of the estimate just generated. */
  cost: number;
  /** Delivery the estimate produces for that cost. */
  metric: number;
  metricLabel: string;
}

/** Budget-based vs goal-based what-if using the cost per unit of the generated estimate. */
export function ReversePlanner({ cost, metric, metricLabel }: ReverseProps) {
  const [mode, setMode] = useState<"budget" | "goal">("budget");
  const [value, setValue] = useState("");
  if (!cost || !metric) return null;
  const n = Number(value.replace(/[^0-9.]/g, ""));
  const result = n > 0 ? (mode === "budget" ? reverseFromBudget(cost, metric, n) : reverseFromGoal(cost, metric, n)) : 0;

  return (
    <div className="rounded-lg border border-border bg-background p-5 text-left">
      <h4 className="mb-1 text-lg font-semibold text-foreground">Plan another way</h4>
      <p className="mb-4 text-sm text-muted-foreground">
        Based on this estimate ({inr(cost)} for {num(metric)} {metricLabel.toLowerCase()}).
      </p>
      <div className="mb-4 grid grid-cols-2 gap-2" role="tablist">
        {([
          ["budget", "Budget-Based", Wallet],
          ["goal", "Goal-Based", Target],
        ] as const).map(([key, label, Icon]) => (
          <Button
            key={key}
            type="button"
            role="tab"
            aria-selected={mode === key}
            variant={mode === key ? "default" : "outline"}
            onClick={() => { setMode(key); setValue(""); }}
            className="gap-2"
          >
            <Icon className="h-4 w-4" /> {label}
          </Button>
        ))}
      </div>
      <label className="mb-2 block text-sm font-medium text-foreground">
        {mode === "budget" ? "I have a budget of (₹)" : `I want this many ${metricLabel.toLowerCase()}`}
      </label>
      <Input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)}
        placeholder={mode === "budget" ? "e.g. 500000" : "e.g. 2000000"} />
      {result > 0 && (
        <div className="mt-4 rounded-md bg-muted p-4">
          <div className="text-sm text-muted-foreground">
            {mode === "budget" ? `Estimated ${metricLabel.toLowerCase()}` : "Estimated budget needed"}
          </div>
          <div className="text-2xl font-bold text-primary">{mode === "budget" ? num(result) : inr(result)}</div>
          <div className="mt-1 text-xs text-muted-foreground">Indicative, using the same rates as your estimate above.</div>
        </div>
      )}
    </div>
  );
}
