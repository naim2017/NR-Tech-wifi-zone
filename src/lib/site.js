// One place for contact details, so every page shows the same numbers.
export const site = {
  owner: { bn: "নাঈম রহমান", en: "Naim Rahman" },
  name: "NR Tech Wifi Zone",
  calls: [
    { display: "01811-813192", tel: "01811813192" },
    { display: "01901-640268", tel: "01901640268" },
    { display: "01901-640267", tel: "01901640267" },
  ],
  whatsapp: { display: "01811-813192", intl: "8801811813192" },
  email: "nrtechbd2024@gmail.com",
  bkash: "01886-897592",
  selfCare: "http://103.110.217.214/",
  facebook: "#",
  messenger: "#",
  mapUrl: "https://maps.google.com/?q=BSCIC+Industrial+Area+Bogura",
  mapEmbed:
    "https://maps.google.com/maps?q=BSCIC%20Industrial%20Area%20Bogura&t=&z=14&ie=UTF8&iwloc=&output=embed",
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp.intl}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// 500 -> "৫০০"
export const bnDigits = (value) => String(value).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

// Show digits in the reader's language
export const num = (value, lang) => (lang === "bn" ? bnDigits(value) : String(value));
