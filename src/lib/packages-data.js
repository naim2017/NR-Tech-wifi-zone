// Package data for NR Tech Wifi Zone (Bogura). Prices in BDT, speeds in Mbps.
import { bnDigits } from "./site";

// Monthly home packages. Updated Dec 2026: same prices, higher speeds.
export const homePackages = [
  { id: "p1", nameBn: "স্টার্টার", nameEn: "Starter", speed: 35, price: 500, freeMinutes: 50, badge: null, perks: ["unlimited", "bdix", "support"] },
  { id: "p2", nameBn: "রেগুলার", nameEn: "Regular", speed: 45, price: 600, freeMinutes: 50, badge: null, perks: ["unlimited", "bdix", "support", "iptv"] },
  { id: "p3", nameBn: "স্ট্রিমার", nameEn: "Streamer", speed: 65, price: 700, freeMinutes: 100, badge: "popular", perks: ["unlimited", "bdix", "support", "iptv"] },
  { id: "p4", nameBn: "গেমার", nameEn: "Gamer", speed: 85, price: 800, freeMinutes: 200, badge: null, perks: ["unlimited", "bdix", "support", "iptv", "ftp"] },
  { id: "p5", nameBn: "প্রো", nameEn: "Pro", speed: 110, price: 1000, freeMinutes: 250, badge: null, perks: ["unlimited", "bdix", "support", "iptv", "ftp", "gaming"] },
  { id: "p6", nameBn: "আল্ট্রা", nameEn: "Ultra", speed: 150, price: 1200, freeMinutes: 300, badge: "value", perks: ["unlimited", "bdix", "support", "iptv", "ftp", "gaming"] },
];

export const MAX_SPEED = Math.max(...homePackages.map((p) => p.speed));

// Day-based hotspot packages (unchanged)
export const hotspotPackages = [
  { id: "h1", nameBn: "১ দিন", nameEn: "1 Day", duration: 1, price: 15, badge: null, perks: ["bdix", "support"] },
  { id: "h2", nameBn: "২ দিন", nameEn: "2 Days", duration: 2, price: 20, badge: null, perks: ["bdix", "support"] },
  { id: "h3", nameBn: "৭ দিন", nameEn: "7 Days", duration: 7, price: 60, badge: "popular", perks: ["bdix", "support", "iptv"] },
  { id: "h4", nameBn: "১৫ দিন", nameEn: "15 Days", duration: 15, price: 80, badge: null, perks: ["bdix", "support", "iptv"] },
  { id: "h5", nameBn: "৩০ দিন", nameEn: "30 Days", duration: 30, price: 120, badge: null, perks: ["bdix", "support", "iptv"] },
  { id: "h6", nameBn: "৩০ দিন প্লাস", nameEn: "30 Days Plus", duration: 30, price: 150, badge: "value", perks: ["bdix", "support", "iptv", "ftp"] },
];

export const MAX_DAYS = 30;

// FAQ. Answers are built from the package lists above, so prices never go out of date.
export function getFaqs(lang) {
  if (lang === "bn") {
    const priceList = homePackages
      .map((p) => `${bnDigits(p.price)} টাকায় ${bnDigits(p.speed)} Mbps`)
      .join(", ");
    return [
      {
        q: "প্যাকেজের দাম কত?",
        a: `মাসিক প্যাকেজ ${priceList}। সব প্যাকেজে ডেটা আনলিমিটেড, কোনো লিমিট নেই।`,
      },
      {
        q: "নতুন লাইন নিতে কত টাকা লাগে?",
        a: "এককালীন ইনস্টলেশন চার্জ ১,০০০ টাকা। এর মধ্যে ক্যাবল, কানেক্টর আর সেটআপ সব ধরা আছে। এরপর শুধু প্রতি মাসের প্যাকেজ বিল।",
      },
      {
        q: "কল দেওয়ার কতক্ষণ পর লাইন পাবো?",
        a: "সাধারণত ২৪ ঘণ্টার মধ্যে। ঠিকানা কনফার্ম হলে আমাদের টেকনিশিয়ান আপনার সুবিধামতো সময়ে চলে আসবে।",
      },
      {
        q: "কোন কোন এলাকায় লাইন দেন?",
        a: "এখন বগুড়া সদরের মাটিডালি, জয়পুরপাড়া, বিসিক, মোগলেশপুর, কলেজ বটতলা, ফুলবাড়ী, শিববাটি, কাটনারপাড়া আর আটাপাড়ায় লাইন আছে। আপনার এলাকা না থাকলে কল দিয়ে জেনে নিন।",
      },
      {
        q: "বিল কিভাবে দিবো?",
        a: "বিকাশ মার্চেন্ট নাম্বার ০১৮৮৬-৮৯৭৫৯২ এ পেমেন্ট করতে পারবেন। নগদ, রকেট বা ক্যাশেও দেওয়া যায়, সেজন্য একটা কল দিন।",
      },
      {
        q: "কোনো চুক্তি বা মিনিমাম মেয়াদ আছে?",
        a: "না। মাসে মাসে বিল দিবেন। যেকোনো সময় লাইন বন্ধ করতে পারবেন।",
      },
      {
        q: "গেম খেলার জন্য কোন প্যাকেজ ভালো?",
        a: "ফ্রি ফায়ার বা পাবজির জন্য স্পিডের চেয়ে পিং বেশি জরুরি, আর সেটা সব প্যাকেজেই কম থাকে। তবে খেলার সাথে স্ট্রিম বা বড় গেম ডাউনলোড করলে ৮০০ টাকার ৮৫ Mbps বা তার উপরের প্যাকেজ নিন।",
      },
      {
        q: "BDIX মানে কী, এতে আমার লাভ কী?",
        a: "BDIX হলো দেশের ভেতরের সার্ভারগুলোর সাথে সরাসরি কানেকশন। এতে আমাদের FTP সার্ভার, লাইভ টিভি আর দেশি সাইটগুলো অনেক দ্রুত চলে।",
      },
      {
        q: "লাইনে সমস্যা হলে কাকে জানাবো?",
        a: "০১৮১১-৮১৩১৯২, ০১৯০১-৬৪০২৬৮ বা ০১৯০১-৬৪০২৬৭ নাম্বারে কল দিন। ০১৮১১-৮১৩১৯২ নাম্বারে WhatsApp-ও করতে পারেন। রাতেও আমরা ফোন ধরি।",
      },
      {
        q: "কয়েকদিনের জন্য নেট লাগলে কী করবো?",
        a: "হটস্পট প্যাকেজ নিন। ১ দিনের জন্য ১৫ টাকা, ৭ দিনের জন্য ৬০ টাকা, আর ৩০ দিনের জন্য ১২০ টাকা থেকে।",
      },
    ];
  }

  const priceList = homePackages.map((p) => `${p.speed} Mbps for ${p.price} tk`).join(", ");
  return [
    {
      q: "How much are the packages?",
      a: `Monthly plans: ${priceList}. Data is unlimited on every plan.`,
    },
    {
      q: "How much does a new connection cost?",
      a: "A one-time installation charge of 1,000 tk. That covers cable, connectors and setup. After that you only pay the monthly package bill.",
    },
    {
      q: "How soon will my line be ready?",
      a: "Usually within 24 hours. Once your address is confirmed, our technician comes at a time that suits you.",
    },
    {
      q: "Which areas do you cover?",
      a: "Matidali, Joypur Para, BSCIC, Mogleshpur, College Bot Tola, Phulbari, Shibbati, Katnarpara and Atapara in Bogura Sadar. If your area isn't listed, call us to check.",
    },
    {
      q: "How do I pay my bill?",
      a: "Pay to our bKash merchant number 01886-897592. Nagad, Rocket and cash also work; just give us a call.",
    },
    {
      q: "Is there a contract or minimum period?",
      a: "No. You pay month to month and can stop the line any time.",
    },
    {
      q: "Which package is best for gaming?",
      a: "For Free Fire or PUBG, ping matters more than speed, and ping is low on every plan. If you also stream or download big games, take the 85 Mbps plan (800 tk) or higher.",
    },
    {
      q: "What is BDIX and how does it help me?",
      a: "BDIX is a direct link to servers inside Bangladesh. It makes our FTP server, live TV and local websites much faster.",
    },
    {
      q: "Who do I contact if the line has a problem?",
      a: "Call 01811-813192, 01901-640268 or 01901-640267. You can also WhatsApp 01811-813192. We pick up at night too.",
    },
    {
      q: "I only need internet for a few days. What should I take?",
      a: "Take a hotspot plan: 15 tk for 1 day, 60 tk for 7 days, or from 120 tk for 30 days.",
    },
  ];
}
