import { useEffect } from "react";
import PricingSection from "../components/pricing-section";
import CTASection from "../components/cta-section";

export default function Pricing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PricingSection />
      <CTASection />
    </>
  );
}
