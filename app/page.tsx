import CardStack from "./components/Card";
import Community from "./components/Community";
import CreditBuild from "./components/CreditBuild";
import Education from "./components/Education";
import FAQ from "./components/FAQ";
import Loan from "./components/Loan";
import MortgageCalculator from "./components/MortgageCalculator";
import MortgageLandingPage from "./components/MortgageLandingPage";
import MortgageQuestions from "./components/MortgageQuestions";
import ReelsCarousel from "./components/ReelsCarousel";

export default function Home() {
  return (
    <>
      <MortgageLandingPage />
      <Community />
      <Education />
      <MortgageQuestions />
      <CreditBuild />
      <MortgageCalculator />
      <CardStack />
      <ReelsCarousel/>
      <Loan />
      <FAQ />
    </>
  );
}
