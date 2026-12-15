import PageHero from "@/components/PageHero";
import ServicesGrid from "@/components/ServicesGrid";
import BkashPay from "@/components/BkashPay";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "সার্ভিস",
  description: "ব্রডব্যান্ড, হটস্পট, FTP সার্ভার, লাইভ টিভি, BDIX আর গেমিং সার্ভার। বিল দিন বিকাশে।",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero k="services" art="router" />
      <ServicesGrid />
      <BkashPay />
      <FinalCTA />
    </>
  );
}
