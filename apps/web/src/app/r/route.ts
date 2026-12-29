import { NextResponse } from "next/server";
import { REGISTRY_INDEX } from "@reelkit/templates/registry";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(REGISTRY_INDEX, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=300"
    }
  });
}
