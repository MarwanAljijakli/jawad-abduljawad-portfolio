import type { Metadata } from "next";

import { PortfolioPage } from "@/components/PortfolioPage";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildMetadata("ar");

export default function ArabicPage() {
  return <PortfolioPage locale="ar" />;
}
