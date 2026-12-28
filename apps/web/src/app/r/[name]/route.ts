import { NextResponse } from "next/server";
import { REGISTRY_ITEMS_BY_SLUG } from "@reelkit/templates/registry";
import { BRAND } from "@/config/brand";
import {
  extractLicenseKeyFromRequest,
  verifyLicenseKey
} from "@/lib/billing/license";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const slug = name.replace(/\.json$/i, "").trim();

  const item = REGISTRY_ITEMS_BY_SLUG[slug];
  if (!item) {
    return NextResponse.json(
      {
        error: `Template "${slug}" was not found in the ${BRAND.namespace} registry.`,
        code: "NOT_FOUND"
      },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (item.meta.tier === "free") {
    return NextResponse.json(item, {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=300"
      }
    });
  }

  const licenseKey = extractLicenseKeyFromRequest(request);
  const validation = await verifyLicenseKey(licenseKey);

  if (!validation.valid) {
    return NextResponse.json(
      {
        error:
          validation.error ||
          `A valid ${BRAND.name} Pro license key is required to install "${slug}".`,
        code: "LICENSE_REQUIRED",
        tier: "pro",
        upgradeUrl: `${BRAND.appUrl}/#pricing`,
        docsUrl: `${BRAND.appUrl}/license`
      },
      {
        status: 401,
        headers: {
          "Cache-Control": "no-store",
          "WWW-Authenticate": 'Bearer realm="Frame Foundry Pro Registry"'
        }
      }
    );
  }

  return NextResponse.json(item, {
    status: 200,
    headers: {
      "Cache-Control": "private, no-store"
    }
  });
}
