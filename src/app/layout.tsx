import type { Metadata, Viewport } from "next";
import { Montserrat_Alternates, Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/motion/MotionProvider";
import "./globals.css";

const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const SITE_URL = "https://zenovise-technologies-website.vercel.app";

export const viewport: Viewport = {
  themeColor: "#0C1926",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zenovise Technologies | Digital Product Engineering & Marketing",
    template: "%s | Zenovise Technologies",
  },
  description:
    "Zenovise Innovative Solutions Pvt. Ltd. partners with startups and enterprises to craft custom web & mobile apps, UI/UX design, dedicated offshore teams, and high-converting digital marketing.",
  keywords: [
    "Zenovise Technologies",
    "Zenovise Innovative Solutions",
    "Web Development Company India",
    "Mobile App Development Surat",
    "UI UX Design Agency",
    "Digital Marketing Services",
    "Hire Dedicated Developers",
    "Offshore Development Team",
    "Custom Software Engineering",
  ],
  authors: [{ name: "Zenovise Innovative Solutions Pvt. Ltd." }],
  creator: "Zenovise Innovative Solutions Pvt. Ltd.",
  publisher: "Zenovise Innovative Solutions Pvt. Ltd.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Zenovise Technologies",
    title: "Zenovise Technologies | Digital Product Engineering & Marketing",
    description:
      "End-to-end web & mobile engineering, UI/UX design, dedicated offshore developers, and growth-focused digital marketing from Surat, India.",
    images: [
      {
        url: "/assets/images/hero-section-bg.png",
        width: 1200,
        height: 630,
        alt: "Zenovise Technologies — Digital Engineering & Marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenovise Technologies | Digital Product Engineering & Marketing",
    description:
      "Custom web & mobile development, UI/UX design, dedicated offshore teams, and digital marketing.",
    creator: "@ZenoviseTech",
    images: ["/assets/images/hero-section-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/assets/logos/favicon.svg",
    shortcut: "/assets/logos/favicon.svg",
    apple: "/assets/logos/favicon.svg",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zenovise Innovative Solutions Pvt. Ltd.",
  alternateName: "Zenovise Technologies",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logos/header-logo.svg`,
  email: "info@zenovise.in",
  telephone: "+91-90230-31034",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nanpura",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    postalCode: "395001",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61563350815684",
    "https://www.linkedin.com/company/zenovise-innovative-solutions-pvt-ltd/",
    "https://www.instagram.com/zenoviseinnovativesolutions/",
    "https://x.com/ZenoviseTech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserratAlternates.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={plusJakartaSans.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
