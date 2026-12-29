import type { Metadata } from "next";
import Careers from "@/components/careers";

export const metadata: Metadata = {
  title: "Careers — Join Our Team in Surat",
  description:
    "Build your engineering and design career at Zenovise Innovative Solutions Pvt. Ltd. View open positions in iOS, Node.js, React Native, Flutter, and more.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return <Careers />;
}
