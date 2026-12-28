import crypto from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getCatalogIndex } from "@/app/r/route";
import { GET as getRegistryItem } from "@/app/r/[name]/route";
import { POST as postLemonSqueezyWebhook } from "@/app/api/webhooks/lemonsqueezy/route";
import { POST as postValidateLicense } from "@/app/api/license/validate/route";
import { clearBillingCaches, markKeyRevoked } from "@/lib/billing/cache";
import { validateLemonSqueezyLicense } from "@/lib/billing/lemonsqueezy";
import {
  mintSignedStripeLicenseKey,
  verifySignedStripeLicenseKey,
  verifyStripeWebhookSignature
} from "@/lib/billing/stripe";
import { sendLicenseEmail } from "@/lib/email/resend";

describe("Registry & Billing API", () => {
  beforeEach(() => {
    clearBillingCaches();
    process.env.BILLING_PROVIDER = "dev";
    process.env.FRAMEFOUNDRY_DEV_LICENSE_KEYS =
      "ff_test_pro_solo_123:solo,ff_test_pro_team_456:team";
    process.env.LEMONSQUEEZY_WEBHOOK_SECRET = "ls_test_secret_123";
    process.env.LEMONSQUEEZY_STORE_ID = "999";
    process.env.LEMONSQUEEZY_TEAM_VARIANT_ID = "2002";
    process.env.LICENSE_SIGNING_SECRET = "stripe_signing_secret_xyz";
    delete process.env.RESEND_API_KEY;
  });

  it("GET /r returns public index of 12 items without Pro source code", async () => {
    const res = await getCatalogIndex();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.total).toBe(12);
    expect(data.freeCount).toBe(8);
    expect(data.proCount).toBe(4);
    expect(JSON.stringify(data)).not.toContain("SaasFullLaunchTrailer");
  });

  it("GET /r/[name].json serves Free MIT template with zero auth", async () => {
    const req = new Request("http://localhost:3000/r/hero-launch-reveal.json");
    const res = await getRegistryItem(req, {
      params: Promise.resolve({ name: "hero-launch-reveal.json" })
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.name).toBe("hero-launch-reveal");
    expect(data.files[0].content).toContain("HeroLaunchReveal");
  });

  it("GET /r/[name].json blocks Pro template without auth (401, no leak)", async () => {
    const req = new Request("http://localhost:3000/r/saas-full-launch-trailer.json");
    const res = await getRegistryItem(req, {
      params: Promise.resolve({ name: "saas-full-launch-trailer.json" })
    });
    expect(res.status).toBe(401);
    const data = await res.json();
    expect(data.code).toBe("LICENSE_REQUIRED");
    expect(data.files).toBeUndefined();
    expect(JSON.stringify(data)).not.toContain("TrailerHookScene");
  });

  it("GET /r/[name].json blocks Pro template with invalid key", async () => {
    const req = new Request("http://localhost:3000/r/saas-full-launch-trailer.json", {
      headers: { Authorization: "Bearer rk_invalid_key" }
    });
    const res = await getRegistryItem(req, {
      params: Promise.resolve({ name: "saas-full-launch-trailer.json" })
    });
    expect(res.status).toBe(401);
  });

  it("GET /r/[name].json unlocks Pro template with valid dev Bearer key", async () => {
    const req = new Request("http://localhost:3000/r/saas-full-launch-trailer.json", {
      headers: { Authorization: "Bearer ff_test_pro_solo_123" }
    });
    const res = await getRegistryItem(req, {
      params: Promise.resolve({ name: "saas-full-launch-trailer.json" })
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.name).toBe("saas-full-launch-trailer");
    expect(data.files[0].content).toContain("SaasFullLaunchTrailer");
  });

  it("revoking a cached key immediately returns 401 on subsequent registry calls", async () => {
    const okReq = new Request("http://localhost:3000/r/saas-full-launch-trailer.json", {
      headers: { Authorization: "Bearer ff_test_pro_solo_123" }
    });
    expect(
      (
        await getRegistryItem(okReq, {
          params: Promise.resolve({ name: "saas-full-launch-trailer.json" })
        })
      ).status
    ).toBe(200);

    markKeyRevoked("ff_test_pro_solo_123");

    const blockedRes = await getRegistryItem(okReq, {
      params: Promise.resolve({ name: "saas-full-launch-trailer.json" })
    });
    expect(blockedRes.status).toBe(401);
  });

  it("validates Lemon Squeezy license responses and maps variant tiers", async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          valid: true,
          license_key: { status: "active", key: "LS-TEAM-1" },
          meta: { store_id: 999, variant_id: 2002, customer_email: "team@acme.dev" }
        }),
        { status: 200 }
      )
    );

    const res = await validateLemonSqueezyLicense("LS-TEAM-1", mockFetch as unknown as typeof fetch);
    expect(res.valid).toBe(true);
    expect(res.provider).toBe("lemonsqueezy");
    expect(res.tier).toBe("team");
    expect(res.customerEmail).toBe("team@acme.dev");
  });

  it("verifies Lemon Squeezy HMAC X-Signature and revokes disabled keys via webhook", async () => {
    const payload = JSON.stringify({
      meta: { event_name: "license_key_updated" },
      data: { attributes: { key: "ff_test_pro_solo_123", status: "disabled" } }
    });
    const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET!;
    const validSig = crypto.createHmac("sha256", secret).update(payload).digest("hex");

    // Reject bad signature
    const badRes = await postLemonSqueezyWebhook(
      new Request("http://localhost:3000/api/webhooks/lemonsqueezy", {
        method: "POST",
        headers: { "x-signature": "deadbeef" },
        body: payload
      })
    );
    expect(badRes.status).toBe(400);

    // Accept valid signature and revoke key
    const goodRes = await postLemonSqueezyWebhook(
      new Request("http://localhost:3000/api/webhooks/lemonsqueezy", {
        method: "POST",
        headers: { "x-signature": validSig },
        body: payload
      })
    );
    expect(goodRes.status).toBe(200);

    const validateRes = await postValidateLicense(
      new Request("http://localhost:3000/api/license/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: "ff_test_pro_solo_123" })
      })
    );
    expect(validateRes.status).toBe(401);
  });

  it("mints and verifies signed Stripe license keys and webhook signatures", () => {
    const secret = process.env.LICENSE_SIGNING_SECRET!;
    const key = mintSignedStripeLicenseKey(
      { tier: "solo", email: "founder@acme.dev", orderId: "cs_123", issuedAt: Date.now() },
      secret
    );
    expect(key.startsWith("ff_live_")).toBe(true);

    const verified = verifySignedStripeLicenseKey(key, secret);
    expect(verified.valid).toBe(true);
    expect(verified.tier).toBe("solo");

    const tampered = verifySignedStripeLicenseKey(`${key}x`, secret);
    expect(tampered.valid).toBe(false);

    const rawBody = JSON.stringify({ type: "checkout.session.completed" });
    const timestamp = "1700000000";
    const v1 = crypto
      .createHmac("sha256", "whsec_test")
      .update(`${timestamp}.${rawBody}`)
      .digest("hex");
    expect(verifyStripeWebhookSignature(rawBody, `t=${timestamp},v1=${v1}`, "whsec_test")).toBe(true);
    expect(verifyStripeWebhookSignature(rawBody, `t=${timestamp},v1=wrong`, "whsec_test")).toBe(false);
  });

  it("sends license email via Resend API when RESEND_API_KEY is configured and skips otherwise", async () => {
    const skipped = await sendLicenseEmail({
      to: "buyer@example.com",
      licenseKey: "ff_live_abc",
      tier: "solo"
    });
    expect(skipped.sent).toBe(false);
    expect(skipped.skipped).toBe(true);

    process.env.RESEND_API_KEY = "re_test_123";
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: "email_123" }), { status: 200 })
    );
    const result = await sendLicenseEmail(
      { to: "buyer@example.com", licenseKey: "ff_live_abc", tier: "team" },
      mockFetch as unknown as typeof fetch
    );
    expect(result.sent).toBe(true);
    expect(result.id).toBe("email_123");
    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer re_test_123"
        })
      })
    );
    const sentBody = JSON.parse(mockFetch.mock.calls[0][1].body as string);
    expect(sentBody.from).toContain("hello@framefoundrypc.com");
    expect(sentBody.reply_to).toBe("hello@framefoundrypc.com");
    expect(sentBody.text).toContain("ff_live_abc");
  });
});
