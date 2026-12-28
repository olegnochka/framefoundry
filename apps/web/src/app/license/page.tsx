import { Suspense } from "react";
import { LicensePortalClient } from "@/components/LicensePortalClient";

export default function LicensePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-6 py-24 text-center font-mono text-xs text-zinc-500">
          Loading license portal...
        </div>
      }
    >
      <LicensePortalClient />
    </Suspense>
  );
}
