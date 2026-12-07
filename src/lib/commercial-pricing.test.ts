import { describe, it as test } from "node:test";
import assert from "node:assert/strict";
import { ACTIVE_PATIENT_BILLING_ENABLED, FUTURE_PLUS, INITIAL_PHARMACY_PLANS, LIVE_PAYMENT_COLLECTION_ENABLED, countCompletedSessions, countMonthlyActivePatients, estimatePharmacyBill } from "./commercial-pricing";
import { canSaveToAccount, hasAIConsentAccess } from "./guest-policy";

function expect(actual: unknown) {
  return {
    toBe: (expected: unknown) => assert.strictEqual(actual, expected),
    toEqual: (expected: unknown) => assert.deepStrictEqual(actual, expected),
  };
}

const starter = INITIAL_PHARMACY_PLANS.find((plan) => plan.id === "starter");
if (!starter) throw new Error("Starter plan missing");
describe("KnowDose commercial rules", () => {
  test("Starter costs £29.99 per month", () => expect(starter.monthlyPricePence).toBe(2999));
  test("Professional costs £49.99 per month", () => expect(INITIAL_PHARMACY_PLANS.find((plan) => plan.id === "professional")?.monthlyPricePence).toBe(4999));
  test("Enterprise starts at £99.99 per month", () => {
    const plan = INITIAL_PHARMACY_PLANS.find((item) => item.id === "enterprise");
    expect(plan?.monthlyPricePence).toBe(9999);
    expect(plan?.minimumPrice).toBe(true);
  });
  test("Starter includes 100 completed consultations", () => expect(starter.includedConsultations).toBe(100));
  test("Professional includes 100 completed consultations", () => expect(INITIAL_PHARMACY_PLANS.find((plan) => plan.id === "professional")?.includedConsultations).toBe(100));
  test("first 100 consultations do not incur usage charges", () => expect(estimatePharmacyBill(starter, 100).usageChargePence).toBe(0));
  test("additional consultations cost £0.30 each", () => {
    expect(estimatePharmacyBill(starter, 103)).toEqual({ completedConsultations: 103, remainingAllowance: 0, additionalConsultations: 3, usageChargePence: 90, totalPence: 3089 });
  });
  test("completed consultation sessions count once, not messages", () => expect(countCompletedSessions([
    { sessionId: "one", status: "completed", pharmacyId: "pharmacy-a" },
    { sessionId: "one", status: "completed", pharmacyId: "pharmacy-a" },
  ], "pharmacy-a")).toBe(1));
  test("abandoned and failed sessions are not billable", () => expect(countCompletedSessions([
    { sessionId: "one", status: "failed", pharmacyId: "pharmacy-a" },
    { sessionId: "two", status: "abandoned", pharmacyId: "pharmacy-a" },
  ], "pharmacy-a")).toBe(0));
  test("unrelated consultations are not billed to a pharmacy", () => expect(countCompletedSessions([
    { sessionId: "one", status: "completed", pharmacyId: null },
    { sessionId: "two", status: "completed", pharmacyId: "pharmacy-b" },
  ], "pharmacy-a")).toBe(0));
  test("active patients are unique meaningful users within the billing period", () => expect(countMonthlyActivePatients([
    { patientKey: "one", meaningful: true, billingPeriodId: "december" },
    { patientKey: "one", meaningful: true, billingPeriodId: "december" },
    { patientKey: "two", meaningful: false, billingPeriodId: "december" },
    { patientKey: "three", meaningful: true, billingPeriodId: "november" },
  ], "december")).toBe(1));
  test("active-patient billing remains disabled", () => expect(ACTIVE_PATIENT_BILLING_ENABLED).toBe(false));
  test("Plus costs £2.99 and remains disabled", () => expect(FUTURE_PLUS).toEqual({ monthlyPricePence: 299, enabled: false }));
  test("live payment collection remains disabled", () => expect(LIVE_PAYMENT_COLLECTION_ENABLED).toBe(false));
  test("administrator-modified prices and allowances drive estimates", () => expect(estimatePharmacyBill({ ...starter, includedConsultations: 110, additionalConsultationPence: 25, monthlyPricePence: 3000 }, 112).totalPence).toBe(3050));
  test("guests can use AI without an account", () => expect(hasAIConsentAccess(false, true)).toBe(true));
  test("guests cannot save to an account", () => expect(canSaveToAccount(false)).toBe(false));
});