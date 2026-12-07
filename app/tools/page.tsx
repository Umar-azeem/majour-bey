import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/data/site-config";
import Tools from "../components/tools";

export const metadata: Metadata = {
  title: "Mortgage Calculators",
  description:
    "Estimate your mortgage payment, affordability, refinance savings and more with Majour Bey's mortgage calculators and decision-making tools.",
  openGraph: {
    ...baseOpenGraph,
    title: "Mortgage Calculators | Majour Bey, Cornerstone First Mortgage",
    description:
      "Estimate your mortgage payment, affordability, refinance savings and more with Majour Bey's mortgage calculators and decision-making tools.",
  },
};

export default function Page() {
  return <Tools />;
}
