import { NextResponse } from "next/server";
import { markKeyRevoked } from "@/lib/billing/cache";
import {
  mintSignedStripeLicenseKey,
  verifyStripeWebhookSignature
} from "@/lib/billing/stripe";
import { sendLicenseEmail } from "@/lib/email/resend";
import type { LicenseTier } from "@/lib/billing/types";

export const dynamic = "force-dynamic";

interface StripeWebhookEvent {
  type?: string;
  data?: {
    object?: {
      id?: string;
      customer_email?: string | null;
      customer_details?: { email?: string | null };
      metadata?: Record<string, string | undefined>;
    };
  };
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    return NextResponse.json(
      { error: "STRIPE_WEBHOOK_SECRET is not configured." },
      { status: 500 }
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!verifyStripeWebhookSignature(rawBody, signature, webhookSecret)) {
    return NextResponse.json(
      { error: "Invalid Stripe signature." },
      { status: 400 }
    );
  }

  let event: StripeWebhookEvent;
  try {
    event = JSON.parse(rawBody) as StripeWebhookEvent;
  } catch {
    return NextResponse.json(
      { error: "Malformed Stripe payload." },
      { status: 400 }
    );
  }

  const obj = event.data?.object;
  let issuedKey: string | undefined;

  if (event.type === "checkout.session.completed" && obj) {
    const signingSecret = process.env.LICENSE_SIGNING_SECRET?.trim();
    if (signingSecret) {
      const tier: LicenseTier =
        obj.metadata?.tier === "team" ? "team" : "solo";
      const email =
        obj.customer_details?.email ??
        obj.customer_email ??
        "hello@framefoundrypc.com";
      issuedKey = mintSignedStripeLicenseKey(
        {
          tier,
          email,
          orderId: obj.id ?? `cs_${Date.now()}`,
          issuedAt: Date.now()
        },
        signingSecret
      );
      await sendLicenseEmail({ to: email, licenseKey: issuedKey, tier });
    }
  } else if (event.type === "charge.refunded" && obj?.metadata?.license_key) {
    markKeyRevoked(obj.metadata.license_key);
  }

  return NextResponse.json(
    {
      received: true,
      event: event.type ?? "unknown",
      ...(issuedKey ? { licenseKeyIssued: true } : {})
    },
    { status: 200 }
  );
}
