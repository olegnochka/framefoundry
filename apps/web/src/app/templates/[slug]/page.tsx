import { Suspense } from "react";
import { notFound } from "next/navigation";
import { REGISTRY_INDEX } from "@reelkit/templates/registry";
import { TemplateStudioClient } from "@/components/TemplateStudioClient";

export function generateStaticParams() {
  return REGISTRY_INDEX.items.map((item) => ({ slug: item.name }));
}

export default async function TemplateStudioPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = REGISTRY_INDEX.items.find((entry) => entry.name === slug);
  if (!item) {
    notFound();
  }
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-24 text-center font-mono text-xs text-zinc-500">
          Loading studio...
        </div>
      }
    >
      <TemplateStudioClient slug={slug} />
    </Suspense>
  );
}
