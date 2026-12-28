import {
  getCachedLicense,
  isKeyRevoked,
  setCachedLicense
} from "./cache";
import { validateLemonSqueezyLicense } from "./lemonsqueezy";
import { verifySignedStripeLicenseKey } from "./stripe";
import type {
  BillingProvider,
  LicenseTier,
  LicenseValidationResult
} from "./types";

const DEFAULT_DEV_KEYS =
  "ff_test_pro_solo_123:solo,ff_test_pro_team_456:team,rk_test_pro_solo_123:solo,rk_test_pro_team_456:team";

export function resolveBillingProvider(): BillingProvider {
  const configured = (process.env.BILLING_PROVIDER ?? "").trim().toLowerCase();

  if (configured === "lemonsqueezy") {
    if (process.env.LEMONSQUEEZY_API_KEY?.trim() || process.env.LEMONSQUEEZY_STORE_ID?.trim()) {
      return "lemonsqueezy";
    }
    return "dev";
  }

  if (configured === "stripe") {
    if (process.env.STRIPE_SECRET_KEY?.trim() || process.env.LICENSE_SIGNING_SECRET?.trim()) {
      return "stripe";
    }
    return "dev";
  }

  return "dev";
}

function parseDevKeys(): Map<string, LicenseTier> {
  const raw =
    process.env.FRAMEFOUNDRY_DEV_LICENSE_KEYS?.trim() ||
    process.env.REELKIT_DEV_LICENSE_KEYS?.trim() ||
    DEFAULT_DEV_KEYS;
  const map = new Map<string, LicenseTier>();
  for (const entry of raw.split(",")) {
    const trimmed = entry.trim();
    if (!trimmed) continue;
    const [key, rawTier] = trimmed.split(":");
    if (!key) continue;
    const tier: LicenseTier = rawTier?.trim() === "team" ? "team" : "solo";
    map.set(key.trim(), tier);
  }
  return map;
}

export function extractLicenseKeyFromRequest(request: Request): string | null {
  const auth = request.headers.get("authorization");
  if (auth) {
    const match = auth.match(/^Bearer\s+(.+)$/i);
    if (match?.[1]?.trim()) return match[1].trim();
  }
  const apiKey = request.headers.get("x-api-key");
  if (apiKey?.trim()) return apiKey.trim();
  return null;
}

export async function verifyLicenseKey(
  rawKey: string | null | undefined,
  options?: {
    provider?: BillingProvider;
    fetchImpl?: typeof fetch;
    skipCache?: boolean;
  }
): Promise<LicenseValidationResult> {
  const key = rawKey?.trim();
  const provider = options?.provider ?? resolveBillingProvider();

  if (!key) {
    return {
      valid: false,
      provider,
      error: "Missing license key."
    };
  }

  if (isKeyRevoked(key)) {
    return {
      valid: false,
      provider,
      error: "License key has been revoked or refunded."
    };
  }

  if (!options?.skipCache) {
    const cached = getCachedLicense(key);
    if (cached) return cached;
  }

  let result: LicenseValidationResult;

  if (provider === "lemonsqueezy") {
    result = await validateLemonSqueezyLicense(key, options?.fetchImpl);
  } else if (provider === "stripe") {
    const secret = process.env.LICENSE_SIGNING_SECRET?.trim() ?? "";
    result = verifySignedStripeLicenseKey(key, secret);
  } else {
    const devKeys = parseDevKeys();
    const tier = devKeys.get(key);
    result = tier
      ? {
          valid: true,
          provider: "dev",
          tier,
          customerEmail: "hello@framefoundrypc.com"
        }
      : {
          valid: false,
          provider: "dev",
          error: "Invalid dev license key. Try ff_test_pro_solo_123 in local mode."
        };
  }

  if (result.valid) {
    setCachedLicense(key, result);
  }

  return result;
}
