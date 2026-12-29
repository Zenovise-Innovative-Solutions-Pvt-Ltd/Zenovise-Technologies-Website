import type { Metadata } from "next";
import Services from "@/components/services";

export const metadata: Metadata = {
  title: "Our Services — Web, Mobile, UI/UX & Digital Marketing",
  description:
    "Explore Zenovise's full-cycle IT services: custom web development, iOS & Android apps, UI/UX design, brand graphics, digital marketing, and high-converting sales funnels.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Services />;
}
