import { NextResponse } from "next/server";
import { BRAND } from "@/config/brand";
import { buildLemonSqueezyCheckoutUrl } from "@/lib/billing/lemonsqueezy";
import { resolveBillingProvider } from "@/lib/billing/license";
import { createStripeCheckoutSession } from "@/lib/billing/stripe";
import type { LicenseTier } from "@/lib/billing/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      tier?: string;
      email?: string;
    };

    const tier: LicenseTier = body.tier === "team" ? "team" : "solo";
    const email = body.email?.trim() || undefined;
    const provider = resolveBillingProvider();
    const origin = request.headers.get("origin") ?? BRAND.appUrl;

    if (provider === "lemonsqueezy") {
      const checkoutUrl = buildLemonSqueezyCheckoutUrl(tier, email);
      if (checkoutUrl) {
        return NextResponse.json({
          url: checkoutUrl,
          provider: "lemonsqueezy",
          mode: "live"
        });
      }
    }

    if (provider === "stripe") {
      const stripeUrl = await createStripeCheckoutSession(tier, origin, email);
      if (stripeUrl) {
        return NextResponse.json({
          url: stripeUrl,
          provider: "stripe",
          mode: "live"
        });
      }
    }

    // Local dev sandbox checkout fallback
    const demoKey =
      tier === "team" ? "ff_test_pro_team_456" : "ff_test_pro_solo_123";
    const redirectUrl = `${origin}/license?demoCheckout=success&tier=${tier}&key=${encodeURIComponent(demoKey)}`;

    return NextResponse.json({
      url: redirectUrl,
      provider: "dev",
      mode: "sandbox",
      demoKey
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 400 }
    );
  }
}
