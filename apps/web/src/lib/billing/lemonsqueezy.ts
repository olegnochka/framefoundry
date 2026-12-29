import crypto from "node:crypto";
import type { LicenseTier, LicenseValidationResult } from "./types";

const LEMONSQUEEZY_VALIDATE_URL = "https://api.lemonsqueezy.com/v1/licenses/validate";

export interface LemonSqueezyValidateResponse {
  valid?: boolean;
  error?: string | null;
  license_key?: {
    id?: number;
    status?: string;
    key?: string;
  };
  meta?: {
    store_id?: number | string;
    variant_id?: number | string;
    customer_email?: string;
  };
}

export async function validateLemonSqueezyLicense(
  licenseKey: string,
  fetchImpl: typeof fetch = fetch
): Promise<LicenseValidationResult> {
  try {
    const response = await fetchImpl(LEMONSQUEEZY_VALIDATE_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ license_key: licenseKey }),
      cache: "no-store"
    });

    const data = (await response.json()) as LemonSqueezyValidateResponse;

    if (!response.ok || !data.valid || data.license_key?.status !== "active") {
      return {
        valid: false,
        provider: "lemonsqueezy",
        error: data.error || "License key is inactive or invalid."
      };
    }

    const expectedStoreId = process.env.LEMONSQUEEZY_STORE_ID?.trim();
    if (
      expectedStoreId &&
      data.meta?.store_id !== undefined &&
      String(data.meta.store_id) !== expectedStoreId
    ) {
      return {
        valid: false,
        provider: "lemonsqueezy",
        error: "License key does not belong to this store."
      };
    }

    const teamVariantId = process.env.LEMONSQUEEZY_TEAM_VARIANT_ID?.trim();
    const tier: LicenseTier =
      teamVariantId && String(data.meta?.variant_id) === teamVariantId ? "team" : "solo";

    return {
      valid: true,
      provider: "lemonsqueezy",
      tier,
      customerEmail: data.meta?.customer_email
    };
  } catch (err) {
    return {
      valid: false,
      provider: "lemonsqueezy",
      error: err instanceof Error ? err.message : "Failed to verify license key."
    };
  }
}

export function verifyLemonSqueezySignature(
  rawBody: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature || !secret) return false;
  const hmac = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const digestBuffer = Buffer.from(hmac, "utf8");
  const signatureBuffer = Buffer.from(signature, "utf8");
  if (digestBuffer.length !== signatureBuffer.length) return false;
  return crypto.timingSafeEqual(digestBuffer, signatureBuffer);
}

export function buildLemonSqueezyCheckoutUrl(
  tier: LicenseTier,
  email?: string
): string | null {
  const baseUrl =
    tier === "team"
      ? process.env.LEMONSQUEEZY_TEAM_CHECKOUT_URL?.trim()
      : process.env.LEMONSQUEEZY_SOLO_CHECKOUT_URL?.trim();

  if (!baseUrl) return null;
  const url = new URL(baseUrl);
  if (email) {
    url.searchParams.set("checkout[email]", email);
  }
  url.searchParams.set("checkout[custom][tier]", tier);
  return url.toString();
}
