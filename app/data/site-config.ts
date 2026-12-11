// app/data/site-config.ts
// Single source of truth for all client details. Update here and every
// section (header, hero, about, contact, footer, metadata) stays in sync.

export const site = {
  name: "Majour Bey",
  shortName: "Majour Bey",
  firstName: "Majour",
  initials: "MB",
  title: "Experienced Loan Officer",
  company: "Cornerstone First Mortgage",
  companyLegalName: "Cornerstone First Mortgage, LLC",
  companyNmls: "173855",
  companyUrl: "https://cfmtg.com",

  seoTitle: "Majour Bey | Cornerstone First Mortgage",
  seoDescription:
    "Connect with Majour Bey at Cornerstone First Mortgage for mortgage guidance when buying, selling, refinancing, or building your dream home.",
  keywords: [
    "Majour Bey",
    "Cornerstone First Mortgage",
    "Loan Officer",
    "Mortgage Loan Officer",
    "Home Purchase",
    "Refinance",
  ],

  // Official Cornerstone First Mortgage white logo. Dimensions are the
  // intrinsic size used for layout; it is always rendered with object-contain
  // so it is never stretched. Show it only on dark (brand) backgrounds.
  logo: {
    src: "https://cfmtg.com/wp-content/uploads/2023/01/2022A_CFM_Logo_WHITE.png",
    width: 1024,
    height: 200,
    alt: "Cornerstone First Mortgage",
  },

  // Headshot from Majour Bey's profile on the Cornerstone First Mortgage
  // Parsippany team page (https://cfmtg.com/branch/team-parsippany/).
  // To host it locally, save it to /public/img/majour-bey.png and change
  // this to "/img/majour-bey.png". Set to null to show the "MB" placeholder.
  headshot:
    "https://cfmtg.com/wp-content/uploads/2026/09/Majour_Bey-e1789685809404.png" as string | null,

  phone: {
    display: "(201) 841-6736",
    international: "+1 201-841-6736",
    href: "tel:+12018416736",
  },
  email: {
    display: "majour@cfmtg.com",
    href: "mailto:majour@cfmtg.com",
  },

  // Individual NMLS as listed on the Cornerstone First Mortgage team page.
  // Confirm with the client before launch.
  nmls: "1215921",
  nmlsVerifyUrl:
    "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1215921",

  address: {
    line1: "2655 Camino Del Rio North, #100",
    line2: "San Diego, CA 92108",
    street: "2655 Camino Del Rio North, #100",
    city: "San Diego",
    region: "CA",
    postalCode: "92108",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=2655+Camino+Del+Rio+North+%23100+San+Diego+CA+92108",
    embedUrl:
      "https://www.google.com/maps?q=2655+Camino+Del+Rio+North,+San+Diego,+CA+92108&output=embed",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/majourbey",
    instagram: "https://www.instagram.com/mb_mortgage/",
    facebook: "https://www.facebook.com/majourbeymortgage/",
    zillow: "https://www.zillow.com/lender-profile/majourpbey/#skip-topnav-target",

  },

  // Secure online application. Not supplied yet: set NEXT_PUBLIC_APPLICATION_URL
  // in the environment (or paste the URL here). While empty, "Get Started"
  // buttons go to the Message Me form instead of an unverified destination.
  applicationUrl: (process.env.NEXT_PUBLIC_APPLICATION_URL || "").trim() || null,

  // Biography exactly as provided by the client.
  about: [
    "Whether you’re buying, selling, refinancing, or building your dream home, you have a lot riding on your loan specialist. Since market conditions and mortgage programs change frequently, you need to make sure you’re dealing with a top professional who is able to give you quick and accurate financial advice. As an experienced loan officer I have the knowledge and expertise you need to explore the many financing options available.",
    "Ensuring that you make the right choice for you and your family is my ultimate goal. And I am committed to providing my customers with mortgage services that exceed their expectations. I hope you’ll browse my website, check out the different loan programs I have available, use my decision-making tools and calculators, and use our secure online application to get started.",
    "After you’ve applied, I’ll call you to discuss the details of your loan, or you may choose to set up an appointment with me using my online form. As always, you may contact me anytime by phone, fax or email for personalized service and expert advice.",
    "I look forward to working with you.",
  ],

  disclaimer:
    "Cornerstone First Mortgage, LLC · NMLS ID #173855 · Equal Housing Opportunity. For licensing information, visit www.nmlsconsumeraccess.org. This is not a commitment to lend. All loans are subject to credit and underwriting approval. Loan programs, rates and terms are subject to change without notice and may not be available in all states.",
} as const;

/** Where "Get Started" / application buttons should go. */
export const applyLink = site.applicationUrl
  ? { href: site.applicationUrl, label: "Apply Online", isApplication: true }
  : { href: "/contact-us#message-me", label: "Get Started", isApplication: false };

export const messageMeHref = "/contact-us#message-me";

export type Site = typeof site;

/** Open Graph fields shared by every page (child pages replace, not merge, openGraph). */
export const baseOpenGraph = {
  type: "website" as const,
  locale: "en_US",
  siteName: `${site.name} | ${site.company}`,
};
