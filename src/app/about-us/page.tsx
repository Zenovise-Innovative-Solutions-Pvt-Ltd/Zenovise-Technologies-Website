import type { Metadata } from "next";
import AboutUs from "@/components/aboutUs";

export const metadata: Metadata = {
  title: "About Us — Our Story, Vision & Core Values",
  description:
    "Learn about Zenovise Innovative Solutions Pvt. Ltd., our mission, core values, global delivery center in Surat, India, and commitment to software excellence.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return <AboutUs />;
}
