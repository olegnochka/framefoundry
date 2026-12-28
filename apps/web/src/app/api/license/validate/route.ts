import { NextResponse } from "next/server";
import { verifyLicenseKey } from "@/lib/billing/license";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { licenseKey?: string; key?: string };
    const key = (body.licenseKey ?? body.key ?? "").trim();

    if (!key) {
      return NextResponse.json(
        { valid: false, error: "Please enter a license key." },
        { status: 400 }
      );
    }

    const result = await verifyLicenseKey(key);
    return NextResponse.json(result, {
      status: result.valid ? 200 : 401,
      headers: { "Cache-Control": "no-store" }
    });
  } catch {
    return NextResponse.json(
      { valid: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
