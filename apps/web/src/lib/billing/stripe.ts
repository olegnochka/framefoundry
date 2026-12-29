import crypto from "node:crypto";
import type { LicenseTier, LicenseValidationResult } from "./types";

export interface StripeLicensePayload {
  tier: LicenseTier;
  email: string;
  orderId: string;
  issuedAt: number;
}

export function mintSignedStripeLicenseKey(
  payload: StripeLicensePayload,
  secret: string
): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  return `ff_live_${encoded}.${sig}`;
}

export function verifySignedStripeLicenseKey(
  licenseKey: string,
  secret: string
): LicenseValidationResult {
  const prefix = licenseKey.startsWith("ff_live_")
    ? "ff_live_"
    : licenseKey.startsWith("rk_live_")
      ? "rk_live_"
      : null;

  if (!secret || !prefix) {
    return {
      valid: false,
      provider: "stripe",
      error: "Invalid Stripe license key format."
    };
  }
  const rest = licenseKey.slice(prefix.length);
  const dotIdx = rest.lastIndexOf(".");
  if (dotIdx <= 0) {
    return {
      valid: false,
      provider: "stripe",
      error: "Malformed license signature."
    };
  }

  const encoded = rest.slice(0, dotIdx);
  const providedSig = rest.slice(dotIdx + 1);
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return {
      valid: false,
      provider: "stripe",
      error: "Invalid license key signature."
    };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as Partial<StripeLicensePayload>;
    if (parsed.tier !== "solo" && parsed.tier !== "team") {
      return { valid: false, provider: "stripe", error: "Invalid license tier." };
    }
    return {
      valid: true,
      provider: "stripe",
      tier: parsed.tier,
      customerEmail: parsed.email
    };
  } catch {
    return {
      valid: false,
      provider: "stripe",
      error: "Corrupted license payload."
    };
  }
}

export function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): boolean {
  if (!signatureHeader || !secret) return false;
  const parts = Object.fromEntries(
    signatureHeader.split(",").map((kv) => {
      const idx = kv.indexOf("=");
      return idx > -1 ? [kv.slice(0, idx).trim(), kv.slice(idx + 1).trim()] : ["", ""];
    })
  );
  const timestamp = parts["t"];
  const sigV1 = parts["v1"];
  if (!timestamp || !sigV1) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${rawBody}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const sigBuf = Buffer.from(sigV1, "utf8");
  if (expectedBuf.length !== sigBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, sigBuf);
}

export async function createStripeCheckoutSession(
  tier: LicenseTier,
  appUrl: string,
  email?: string,
  fetchImpl: typeof fetch = fetch
): Promise<string | null> {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  const priceId =
    tier === "team"
      ? process.env.STRIPE_TEAM_PRICE_ID?.trim()
      : process.env.STRIPE_SOLO_PRICE_ID?.trim();

  if (!secretKey || !priceId) return null;

  const form = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": priceId,
    "line_items[0][quantity]": "1",
    success_url: `${appUrl}/license?checkout=success&tier=${tier}`,
    cancel_url: `${appUrl}/#pricing`,
    "metadata[tier]": tier
  });
  if (email) {
    form.set("customer_email", email);
  }

  const response = await fetchImpl("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: form.toString()
  });

  if (!response.ok) return null;
  const session = (await response.json()) as { url?: string };
  return session.url ?? null;
}
