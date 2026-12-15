import PageHero from "@/components/PageHero";
import ContactContent from "@/components/ContactContent";

export const metadata = {
  title: "যোগাযোগ",
  description: "নতুন লাইন, বিল বা লাইনের সমস্যায় কল দিন ০১৮১১-৮১৩১৯২, ০১৯০১-৬৪০২৬৮, ০১৯০১-৬৪০২৬৭ অথবা WhatsApp করুন।",
};

export default function ContactPage() {
  return (
    <>
      <PageHero k="contact" art="chat" />
      <ContactContent />
    </>
  );
}
