import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/data/site-config";
import AboutPage from "../components/about";

export const metadata: Metadata = {
  title: "About Majour Bey",
  description:
    "Meet Majour Bey, an experienced loan officer with Cornerstone First Mortgage. Get quick, accurate mortgage advice when buying, selling, refinancing, or building your dream home.",
  openGraph: {
    ...baseOpenGraph,
    title: "About Majour Bey | Majour Bey, Cornerstone First Mortgage",
    description:
      "Meet Majour Bey, an experienced loan officer with Cornerstone First Mortgage. Get quick, accurate mortgage advice when buying, selling, refinancing, or building your dream home.",
  },
};

export default function Page() {
  return <AboutPage />;
}
