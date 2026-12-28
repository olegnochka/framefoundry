import { NextResponse } from "next/server";
import { markKeyRevoked, unrevokeKey } from "@/lib/billing/cache";
import { verifyLemonSqueezySignature } from "@/lib/billing/lemonsqueezy";

export const dynamic = "force-dynamic";

interface LemonSqueezyWebhookPayload {
  meta?: {
    event_name?: string;
    custom_data?: Record<string, unknown>;
  };
  data?: {
    id?: string;
    attributes?: {
      key?: string;
      status?: string;
      user_email?: string;
    };
  };
}

export async function POST(request: Request) {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { error: "LEMONSQUEEZY_WEBHOOK_SECRET is not configured." },
      { status: 500 }
    );
  }

  // Always read the raw request body before parsing so HMAC verification matches byte-for-byte.
  const rawBody = await request.text();
  const signature = request.headers.get("x-signature");

  if (!verifyLemonSqueezySignature(rawBody, signature, secret)) {
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 }
    );
  }

  let payload: LemonSqueezyWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as LemonSqueezyWebhookPayload;
  } catch {
    return NextResponse.json(
      { error: "Malformed JSON payload." },
      { status: 400 }
    );
  }

  const eventName = payload.meta?.event_name ?? "unknown";
  const licenseKey = payload.data?.attributes?.key;
  const status = payload.data?.attributes?.status;

  switch (eventName) {
    case "license_key_updated": {
      if (licenseKey) {
        if (status && status !== "active") {
          markKeyRevoked(licenseKey);
        } else if (status === "active") {
          unrevokeKey(licenseKey);
        }
      }
      break;
    }
    case "license_key_created": {
      if (licenseKey) {
        unrevokeKey(licenseKey);
      }
      break;
    }
    case "order_created":
    case "order_refunded": {
      if (eventName === "order_refunded" && licenseKey) {
        markKeyRevoked(licenseKey);
      }
      break;
    }
    default:
      break;
  }

  return NextResponse.json(
    { received: true, event: eventName },
    { status: 200 }
  );
}
