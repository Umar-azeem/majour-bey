import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/data/site-config";
import Find from "../components/find";

export const metadata: Metadata = {
  title: "Your Loan Officer",
  description:
    "Work directly with Majour Bey, Experienced Loan Officer at Cornerstone First Mortgage. Call (201) 841-6736.",
  openGraph: {
    ...baseOpenGraph,
    title: "Your Loan Officer | Majour Bey, Cornerstone First Mortgage",
    description:
      "Work directly with Majour Bey, Experienced Loan Officer at Cornerstone First Mortgage. Call (201) 841-6736.",
  },
};

export default function Page() {
  return <Find />;
}
