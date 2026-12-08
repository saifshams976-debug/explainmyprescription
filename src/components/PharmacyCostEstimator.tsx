import { useState } from "react";
import { Check, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { INITIAL_PHARMACY_PLANS, estimatePharmacyBill, type PharmacyPlan } from "@/lib/commercial-pricing";

export const pounds = (pence: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);

export function PharmacyCostEstimator({ plans = INITIAL_PHARMACY_PLANS }: { plans?: readonly PharmacyPlan[] }) {
  const [selected, setSelected] = useState("professional");
  const [count, setCount] = useState("100");
  const plan = plans.find((item) => item.id === selected) ?? plans[0];
  const value = Number(count);
  const valid = count.trim() !== "" && Number.isSafeInteger(value) && value >= 0 && value <= 1000000;
  if (!plan) return null;
  const estimate = valid ? estimatePharmacyBill(plan, value) : null;
  return <section className="py-8 border-t border-border">
    <div className="flex items-center gap-2 mb-5"><Calculator className="size-5 text-primary" /><h2 className="text-xl font-semibold">Plan your monthly costs</h2></div>
    <p className="text-sm text-muted-foreground mb-6">Proposed pricing · estimate only · no payment is taken.</p>
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((item) => <article key={item.id} className={`rounded-lg border p-5 bg-card ${item.id === plan.id ? "border-primary" : "border-border"}`}>
        <div className="flex justify-between gap-2 items-center"><h3 className="font-semibold">{item.name}</h3>{item.id === plan.id && <Check className="size-4 text-primary" />}</div>
        <p className="text-2xl font-semibold mt-4">{pounds(item.monthlyPricePence)}{item.minimumPrice ? "+" : ""}<span className="text-xs font-normal text-muted-foreground"> / month</span></p>
        <p className="text-sm mt-3">{item.includedConsultations} completed consultations included</p>
        <p className="text-sm text-muted-foreground mt-2">{pounds(item.additionalConsultationPence)} per additional consultation</p>
        <Button className="w-full mt-5" variant={item.id === plan.id ? "default" : "outline"} onClick={() => setSelected(item.id)} aria-pressed={item.id === plan.id}>Estimate {item.name}</Button>
      </article>)}
    </div>
    <div className="mt-7 grid gap-6 md:grid-cols-2 items-start">
      <div><Label htmlFor="monthly-consultations">Expected completed consultations per month</Label><Input id="monthly-consultations" type="number" min="0" max="1000000" step="1" value={count} onChange={(event) => setCount(event.target.value)} className="mt-2 max-w-sm" />{!valid && <p role="alert" className="text-sm text-destructive mt-2">Enter a whole number from 0 to 1,000,000.</p>}<p className="text-xs text-muted-foreground mt-3">Failed and abandoned consultations are excluded. Active patients are not billed.</p></div>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4"><dt>Monthly subscription</dt><dd>{pounds(plan.monthlyPricePence)}{plan.minimumPrice ? "+" : ""}</dd></div>
        <div className="flex justify-between gap-4"><dt>Additional consultations</dt><dd>{estimate?.additionalConsultations ?? "—"}</dd></div>
        <div className="flex justify-between gap-4"><dt>Additional usage</dt><dd>{estimate ? pounds(estimate.usageChargePence) : "—"}</dd></div>
        <div className="flex justify-between gap-4 border-t border-border pt-4 text-lg font-semibold"><dt>Estimated monthly total</dt><dd aria-live="polite">{estimate ? pounds(estimate.totalPence) : "—"}{plan.minimumPrice ? "+" : ""}</dd></div>
      </dl>
    </div>
  </section>;
}