import React from "react";
import LandingPageNav from "../ui/LandingPageNav";
import Hero from "../ui/Hero";
import ProblemSection from "../ui/ProblemSection";
import TrustSection from "../ui/TrustSection";
import FeaturesSection from "../ui/FeaturesSection";
import CTASection from "../ui/CtaSection";
import Footer from "../ui/Footer";

const LandingPage = () => {
  return (
    <div>
      <LandingPageNav />
      <Hero />
      <TrustSection />
      <ProblemSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LandingPage;
