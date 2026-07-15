import type { Metadata } from "next";

import { PortfolioPage } from "@/components/PortfolioPage";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildMetadata("en");

export default function EnglishPage() {
  return <PortfolioPage locale="en" />;
}
