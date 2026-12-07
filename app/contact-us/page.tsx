import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/data/site-config";
import Contact from "../components/contact";

export const metadata: Metadata = {
  title: "Contact & Message Me",
  description:
    "Contact Majour Bey at Cornerstone First Mortgage. Call (201) 841-6736, email majour@cfmtg.com, or send a message online.",
  openGraph: {
    ...baseOpenGraph,
    title: "Contact & Message Me | Majour Bey, Cornerstone First Mortgage",
    description:
      "Contact Majour Bey at Cornerstone First Mortgage. Call (201) 841-6736, email majour@cfmtg.com, or send a message online.",
  },
};

export default function Page() {
  return <Contact />;
}
