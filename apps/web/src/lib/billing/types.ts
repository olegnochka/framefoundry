export type BillingProvider = "lemonsqueezy" | "stripe" | "dev";
export type LicenseTier = "solo" | "team";

export interface LicenseValidationResult {
  valid: boolean;
  provider: BillingProvider;
  tier?: LicenseTier;
  customerEmail?: string;
  error?: string;
}
