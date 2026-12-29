import type { Metadata } from "next";
import OffshoreHire from "@/components/offshoreHire";

export const metadata: Metadata = {
  title: "Offshore Development & Hire Dedicated Developers",
  description:
    "Scale faster with Zenovise's dedicated React, Next.js, Node.js, Flutter, iOS, and Shopify developers under flexible NDA-protected engagement models.",
  alternates: { canonical: "/offshore-hire" },
};

export default function OffshoreHirePage() {
  return <OffshoreHire />;
}
