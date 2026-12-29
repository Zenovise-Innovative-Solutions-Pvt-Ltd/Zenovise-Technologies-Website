import type { Metadata } from "next";
import Portfolio from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Browse Zenovise Technologies' selected case studies spanning healthcare apps, SaaS platforms, web engineering, mobile apps, and conversion-focused marketing.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return <Portfolio />;
}
