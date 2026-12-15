import PageHero from "@/components/PageHero";
import PackagesView from "@/components/PackagesView";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "প্যাকেজ ও দাম",
  description: "মাসিক প্যাকেজ ৫০০ টাকায় ৩৫ Mbps থেকে ১২০০ টাকায় ১৫০ Mbps। হটস্পট ১৫ টাকা থেকে। সব প্যাকেজে আনলিমিটেড ডেটা আর BDIX।",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero k="packagesPage" art="speed" />
      <div className="pt-10">
        <PackagesView />
      </div>
      <FAQ />
      <FinalCTA />
    </>
  );
}
