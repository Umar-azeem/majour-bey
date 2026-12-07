import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/data/site-config";
import Branches from "../components/Branches";

export const metadata: Metadata = {
  title: "Office Location",
  description:
    "Visit Majour Bey, Loan Officer at Cornerstone First Mortgage, at 2655 Camino Del Rio North, #100, San Diego, CA 92108.",
  openGraph: {
    ...baseOpenGraph,
    title: "Office Location | Majour Bey, Cornerstone First Mortgage",
    description:
      "Visit Majour Bey, Loan Officer at Cornerstone First Mortgage, at 2655 Camino Del Rio North, #100, San Diego, CA 92108.",
  },
};

export default function Page() {
  return <Branches />;
}
