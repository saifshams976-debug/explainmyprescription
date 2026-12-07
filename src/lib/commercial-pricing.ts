export interface PharmacyPlan {
  id: string;
  name: string;
  monthlyPricePence: number;
  includedConsultations: number;
  additionalConsultationPence: number;
  minimumPrice: boolean;
  capabilities: readonly string[];
}

// Initial defaults only. Live billing must use administrator-managed, versioned plan records.
export const INITIAL_PHARMACY_PLANS: readonly PharmacyPlan[] = [
  { id: "starter", name: "Starter", monthlyPricePence: 2999, includedConsultations: 100, additionalConsultationPence: 30, minimumPrice: false,
    capabilities: ["basic-dashboard", "patient-engagement", "basic-statistics"] },
  { id: "professional", name: "Professional", monthlyPricePence: 4999, includedConsultations: 100, additionalConsultationPence: 30, minimumPrice: false,
    capabilities: ["basic-dashboard", "patient-engagement", "basic-statistics", "advanced-dashboard", "engagement-analytics", "pharmacy-branding", "usage-reports"] },
  { id: "enterprise", name: "Enterprise", monthlyPricePence: 9999, includedConsultations: 100, additionalConsultationPence: 30, minimumPrice: true,
    capabilities: ["basic-dashboard", "patient-engagement", "basic-statistics", "advanced-dashboard", "engagement-analytics", "pharmacy-branding", "usage-reports", "multiple-staff", "advanced-analytics", "multi-branch", "priority-support", "custom-integrations-where-available"] },
];

export const FUTURE_PLUS = { monthlyPricePence: 299, enabled: false } as const;
export const ACTIVE_PATIENT_BILLING_ENABLED = false;
export const LIVE_PAYMENT_COLLECTION_ENABLED = false;

export interface CompletionEvent {
  sessionId: string;
  status: "completed" | "failed" | "abandoned";
  pharmacyId: string | null;
}

// Inputs must originate from the verified server completion ledger, never browser messages.
export function countCompletedSessions(events: readonly CompletionEvent[], pharmacyId: string): number {
  return new Set(events.filter((event) => event.status === "completed" && event.pharmacyId === pharmacyId).map((event) => event.sessionId)).size;
}

export function estimatePharmacyBill(plan: PharmacyPlan, completedConsultations: number) {
  const amounts = [plan.monthlyPricePence, plan.includedConsultations, plan.additionalConsultationPence, completedConsultations];
  if (amounts.some((amount) => !Number.isSafeInteger(amount) || amount < 0)) throw new Error("Pricing and usage must be non-negative whole numbers.");
  const additionalConsultations = Math.max(0, completedConsultations - plan.includedConsultations);
  const usageChargePence = additionalConsultations * plan.additionalConsultationPence;
  const totalPence = plan.monthlyPricePence + usageChargePence;
  if (!Number.isSafeInteger(totalPence)) throw new Error("Billing total exceeds the supported range.");
  return { completedConsultations, remainingAllowance: Math.max(0, plan.includedConsultations - completedConsultations), additionalConsultations, usageChargePence, totalPence };
}

export function countMonthlyActivePatients(events: readonly { patientKey: string; meaningful: boolean; billingPeriodId: string }[], billingPeriodId: string): number {
  return new Set(events.filter((event) => event.meaningful && event.billingPeriodId === billingPeriodId).map((event) => event.patientKey)).size;
}