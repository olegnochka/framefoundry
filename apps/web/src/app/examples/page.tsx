import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { ExamplesGalleryClient } from "@/components/ExamplesGalleryClient";

export const metadata: Metadata = {
  title: `Examples — ${BRAND.name}`,
  description:
    "Browse 36 live real-world examples across all 12 ReelKit Remotion video templates and interactive motion/react embeds."
};

export default function ExamplesPage() {
  return <ExamplesGalleryClient />;
}
