import React from "react";
import LandingPageNav from "../ui/LandingPageNav";
import Hero from "../ui/Hero";
import ProblemSection from "../ui/ProblemSection";
import TrustSection from "../ui/TrustSection";

const LandingPage = () => {
  return (
    <div>
      <LandingPageNav />
      <Hero />
      <TrustSection />
      <ProblemSection />
    </div>
  );
};

export default LandingPage;
