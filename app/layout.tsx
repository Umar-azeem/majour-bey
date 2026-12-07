import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import NavigationMenuDemo from "./components/NavigationMenuDemo";
import { baseOpenGraph, site } from "./data/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: site.seoTitle,
    template: `%s | ${site.name}, ${site.company}`,
  },
  description: site.seoDescription,
  keywords: [
    ...site.keywords,
    "Experienced Loan Officer",
    "Mortgage Loan Officer San Diego",
    "home loans",
    "mortgage refinance",
    "home purchase loan",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.companyLegalName,
  applicationName: `${site.name} | ${site.company}`,
  openGraph: {
    ...baseOpenGraph,
    title: site.seoTitle,
    description: site.seoDescription,
    ...(site.headshot
      ? { images: [{ url: site.headshot, alt: `${site.name}, ${site.title}` }] }
      : {}),
  },
  twitter: {
    card: "summary",
    title: site.seoTitle,
    description: site.seoDescription,
    ...(site.headshot ? { images: [site.headshot] } : {}),
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b3a6e",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: `${site.name} | ${site.company}`,
  description: site.seoDescription,
  ...(siteUrl ? { url: siteUrl } : {}),
  ...(site.headshot ? { image: site.headshot } : {}),
  logo: site.logo.src,
  telephone: site.phone.international.replace(/\s/g, "-"),
  email: site.email.display,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "US",
  },
  employee: {
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    telephone: site.phone.international.replace(/\s/g, "-"),
    email: site.email.display,
    sameAs: [site.social.linkedin, site.social.instagram, site.social.facebook],
  },
  parentOrganization: {
    "@type": "Organization",
    name: site.companyLegalName,
    url: site.companyUrl,
  },
  sameAs: [site.social.linkedin, site.social.instagram, site.social.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background p-1 md:p-3">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NavigationMenuDemo />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
