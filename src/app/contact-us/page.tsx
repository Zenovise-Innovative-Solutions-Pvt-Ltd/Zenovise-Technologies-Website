import type { Metadata } from "next";
import ContactUs from "@/components/contactUs";

export const metadata: Metadata = {
  title: "Contact Us — Start Your Next Project",
  description:
    "Reach Zenovise Technologies in Surat, Gujarat for custom software development, UI/UX design, dedicated developers, or digital marketing consultations.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  return <ContactUs />;
}
