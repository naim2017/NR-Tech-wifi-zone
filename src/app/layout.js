import { Hind_Siliguri, Plus_Jakarta_Sans, Anek_Bangla, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import FloatingActions from "@/components/FloatingActions";
import MobileNav from "@/components/MobileNav";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const anek = Anek_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-anek",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nrtechbd.net"),
  title: {
    default: "NR Tech Wifi Zone | বগুড়ার ফাইবার ইন্টারনেট",
    template: "%s | NR Tech Wifi Zone",
  },
  description:
    "বগুড়া সদরে ফাইবার ইন্টারনেট। মাসে ৫০০ টাকায় ৩৫ Mbps থেকে ১২০০ টাকায় ১৫০ Mbps। BDIX, গেমিংয়ে কম পিং, বিকাশে বিল, ২৪ ঘণ্টায় লাইন চালু।",
  keywords: [
    "NR Tech",
    "NR Tech Wifi Zone",
    "Bogura ISP",
    "Internet Bogura",
    "Broadband Bogura",
    "Matidali internet",
    "Joypur Para internet",
    "BSCIC Bogura",
    "Mogleshpur internet",
    "College Bot Tola internet",
    "Phulbari Bogura",
    "Shibbati internet",
    "Katnarpara internet",
    "Atapara internet",
    "BDIX Bogura",
    "বগুড়া ইন্টারনেট",
    "ব্রডব্যান্ড বগুড়া",
  ],
  authors: [{ name: "NR Tech Wifi Zone" }],
  openGraph: {
    title: "NR Tech Wifi Zone | বগুড়ার ফাইবার ইন্টারনেট",
    description: "মাসে ৫০০ টাকা থেকে ফাইবার ইন্টারনেট। বগুড়া সদরের ৯টা এলাকায়।",
    url: "https://nrtechbd.net",
    siteName: "NR Tech Wifi Zone",
    locale: "bn_BD",
    type: "website",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F6F8" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F12" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      data-lang="bn"
      suppressHydrationWarning
      className={`${hind.variable} ${jakarta.variable} ${anek.variable} ${barlow.variable}`}
    >
      <body className="bg-app text-app">
        <Providers>
          <TopBar />
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <FloatingActions />
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
