import Hero from "@/components/Hero";
import AreaTicker from "@/components/AreaTicker";
import HomePackages from "@/components/HomePackages";
import WhyUs from "@/components/WhyUs";
import RegisterSteps from "@/components/RegisterSteps";
import BkashPay from "@/components/BkashPay";
import Coverage from "@/components/Coverage";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <AreaTicker />
      <HomePackages />
      <WhyUs />
      <RegisterSteps />
      <BkashPay />
      <Coverage />
      <FAQ />
      <FinalCTA />
    </>
  );
}
