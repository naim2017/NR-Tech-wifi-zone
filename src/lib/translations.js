// Site copy. Bangla is written the way people here actually talk about
// internet: short sentences, everyday words (লাইন, স্পিড, বিল), no filler.

export const translations = {
  bn: {
    brand: "এনআর টেক",
    tagline: "বগুড়া সদরের লোকাল ফাইবার ইন্টারনেট",
    selfCare: "সেলফ কেয়ার",
    callNow: "কল দিন",
    whatsapp: "WhatsApp",
    copy: "কপি",
    copied: "কপি হয়েছে",

    nav: {
      home: "হোম",
      packages: "প্যাকেজ",
      services: "সার্ভিস",
      contact: "যোগাযোগ",
    },

    hero: {
      badge: "বগুড়া সদরে ফাইবার লাইন",
      line1: "গেম চলবে",
      line1Accent: "ল্যাগ ছাড়া,",
      line2: "ইউটিউব চলবে",
      line2Accent: "বাফারিং ছাড়া।",
      sub: "বগুড়া সদরের ৯টা এলাকায় আমাদের ফাইবার লাইন আছে। মাসে ৫০০ টাকায় ৩৫ Mbps থেকে শুরু, সাথে BDIX। লাইনে সমস্যা হলে রাত-দিন যখন খুশি কল দিন।",
      cta1: "লাইন নিতে কল দিন",
      cta2: "প্যাকেজ দেখুন",
      priceFrom: "মাসে মাত্র",
      priceFromUnit: "টাকা থেকে",
      chips: ["ঝটপট সংযোগ", "কোনো ঝামেলা নেই", "মোবাইলেই পেমেন্ট দিন"],
      stats: [
        { value: "১০০০+", label: "গ্রাহক" },
        { value: "২০২৩", label: "থেকে সার্ভিস দিচ্ছি" },
        { value: "৯টা", label: "এলাকায় লাইন" },
        { value: "২৪/৭", label: "সাপোর্ট" },
      ],
      ping: "পিং",
      speedPre: "",
      speedPost: "পর্যন্ত",
    },

    homePackages: {
      tag: "প্যাকেজ",
      title: "প্যাকেজ আর দাম",
      sub: "সব প্যাকেজে আনলিমিটেড ডেটা। দাম যা লেখা, মাস শেষে বিলও তাই।",
      viewAll: "হটস্পট সহ সব প্যাকেজ",
      swipe: "← সোয়াইপ করে সব প্যাকেজ দেখুন →",
    },

    pkg: {
      perMonth: "/মাস",
      speed: "স্পিড",
      choose: "এই প্যাকেজটা নিন",
      popular: "সবচেয়ে বেশি চলে",
      value: "দামে সেরা",
      freeMinutes: (n) => `${n} মিনিট ফ্রি কল`,
      days: (n) => `${n} দিন`,
      forDays: (n) => `${n} দিনের জন্য`,
      waMessage: (name) => `আমি ${name} নিতে চাই। বিস্তারিত জানাবেন?`,
    },

    perks: {
      unlimited: "আনলিমিটেড ডেটা",
      bdix: "BDIX সার্ভার",
      support: "২৪ ঘণ্টা সাপোর্ট",
      iptv: "লাইভ টিভি (IPTV)",
      ftp: "FTP-তে মুভি ও গেম",
      gaming: "গেমিংয়ে কম পিং",
    },

    why: {
      tag: "কেন এনআর টেক",
      title: "এলাকার মানুষ কেন আমাদের লাইন নেয়",
      sub: "লম্বা কথা না বলে ছোট করে বলি।",
      items: [
        {
          title: "গেমে বাফারিং নেই",
          desc: "ফ্রি ফায়ার, পাবজি, ভ্যালোরেন্ট সব খেলুন নিশ্চিন্তে। গেম বাফার করে না, তাই ম্যাচের মাঝে ঝামেলা হয় না।",
        },
        {
          title: "BDIX-এ ফুল স্পিড",
          desc: "আমাদের FTP সার্ভার থেকে মুভি, গেম নামান অনেক দ্রুত। লাইভ টিভিও চলে BDIX দিয়ে।",
        },
        {
          title: "পুরোটাই ফাইবার",
          desc: "আমাদের পুরো নেটওয়ার্ক ফাইবার অপটিকে। তাই স্পিড ঠিক থাকে, লাইনও কম যায়।",
        },
        {
          title: "রাতেও ফোন ধরি",
          desc: "রাত ২টায় লাইনে সমস্যা? কল দিন। আমাদের লোক সবসময় আছে।",
        },
        {
          title: "ফ্রি কল মিনিট",
          desc: "প্রতিটা মাসিক প্যাকেজের সাথে ফ্রি কল মিনিট পাবেন, প্যাকেজভেদে ৫০ থেকে ৩০০ মিনিট।",
        },
        {
          title: "২৪ ঘণ্টায় লাইন",
          desc: "কল দেওয়ার পর সাধারণত পরের দিনের মধ্যেই আপনার বাসায় লাইন চালু হয়ে যায়।",
        },
      ],
    },

    pay: {
      tag: "বিল পেমেন্ট",
      title: "বিল দিন বিকাশে, বাসায় বসেই",
      sub: "অফিসে আসার দরকার নেই। নিচের মার্চেন্ট নাম্বারে বিকাশ থেকে পেমেন্ট করে দিন।",
      merchant: "মার্চেন্ট",
      numberLabel: "বিকাশ মার্চেন্ট নাম্বার",
      steps: [
        "বিকাশ অ্যাপ খুলে “পেমেন্ট” এ যান",
        "উপরের মার্চেন্ট নাম্বারটা দিন",
        "আপনার প্যাকেজের টাকা আর রেফারেন্সে নিজের আইডি লিখে কনফার্ম করুন",
        "পেমেন্টের স্ক্রিনশট আমাদের WhatsApp-এ পাঠিয়ে দিন",
      ],
      other: "নগদ, রকেট বা ক্যাশে দিতে চাইলে কল দিয়ে জেনে নিন।",
      success: "পেমেন্ট সফল",
    },

    steps: {
      tag: "নতুন লাইন",
      title: "লাইন নিবেন কিভাবে?",
      sub: "তিনটা ধাপ, ব্যস।",
      items: [
        {
          title: "প্যাকেজ ঠিক করুন",
          desc: "আপনার কাজ আর বাজেট মিলিয়ে একটা প্যাকেজ বেছে নিন। বুঝতে না পারলে আমাদের জিজ্ঞেস করুন।",
        },
        {
          title: "কল বা WhatsApp দিন",
          desc: "নাম, ঠিকানা আর প্যাকেজ জানান। কখন আসলে আপনার সুবিধা, সেটাও বলে দিন।",
        },
        {
          title: "লাইন চালু",
          desc: "আমাদের টেকনিশিয়ান এসে লাইন টেনে সব সেটআপ করে দিবে। এরপর শুধু নেট চালান।",
        },
      ],
      cta: "এখনই কল দিন",
    },

    coverage: {
      tag: "কভারেজ",
      title: "কোথায় কোথায় লাইন দিই",
      sub: "এখন বগুড়া সদরের এই ৯টা এলাকায় আমাদের লাইন আছে।",
      areas: [
        "মাটিডালি",
        "জয়পুরপাড়া",
        "বিসিক",
        "মোগলেশপুর",
        "কলেজ বটতলা",
        "ফুলবাড়ী",
        "শিববাটি",
        "কাটনারপাড়া",
        "আটাপাড়া",
      ],
      notListed: "আপনার এলাকা লিস্টে নেই? কল দিয়ে একবার জেনে নিন।",
    },

    faq: {
      tag: "প্রশ্ন-উত্তর",
      title: "যা সবাই জিজ্ঞেস করে",
      sub: "এখানে উত্তর না পেলে সরাসরি কল দিন বা WhatsApp করুন।",
      stillAsk: "আরও কিছু জানার আছে?",
    },

    cta: {
      title: "আজকেই লাইন নিতে চান?",
      sub: "কল দিন বা WhatsApp-এ মেসেজ দিন। ঠিকানা জানালেই বাকিটা আমরা দেখব।",
      whatsapp: "WhatsApp-এ মেসেজ দিন",
    },

    packagesPage: {
      tag: "প্যাকেজ",
      title: "প্যাকেজ আর দাম",
      sub: "বাসায় লাইন নিলে মাসিক প্যাকেজ। অল্প কয়েকদিনের জন্য নেট লাগলে হটস্পট নিন। সব প্যাকেজে BDIX আর সাপোর্ট আছে।",
      tabHome: "হোম ইন্টারনেট",
      tabHotspot: "হটস্পট",
      homeNote: "মাসিক প্যাকেজ, আনলিমিটেড ডেটা। পুরো বাসার জন্য।",
      hotspotNote: "দিনের হিসাবে প্যাকেজ। মোবাইলে অল্প সময়ের জন্য ভালো।",
    },

    services: {
      tag: "সার্ভিস",
      title: "শুধু নেট না, আরও কিছু",
      sub: "লাইনের সাথে লাইভ টিভি, FTP আর গেমিং সার্ভারও পাবেন।",
      items: [
        {
          title: "ব্রডব্যান্ড ইন্টারনেট",
          desc: "বাসা বা দোকানে ফাইবার লাইন। আনলিমিটেড ডেটা, মাসে একবার বিল।",
        },
        {
          title: "হটস্পট",
          desc: "অল্প কয়েকদিনের জন্য নেট দরকার? দিনের হিসাবে হটস্পট নিন, ১৫ টাকা থেকে।",
        },
        {
          title: "FTP সার্ভার",
          desc: "মুভি, নাটক, গেম, সফটওয়্যার সব এক জায়গায়। BDIX দিয়ে নামবে অনেক দ্রুত।",
        },
        {
          title: "লাইভ টিভি (IPTV)",
          desc: "৩০০+ দেশি-বিদেশি চ্যানেল দেখুন মোবাইল, টিভি বা ল্যাপটপে।",
        },
        {
          title: "BDIX",
          desc: "দেশের সার্ভারগুলোর সাথে সরাসরি কানেকশন। তাই দেশি সাইট আর অ্যাপ চলে অনেক দ্রুত।",
        },
        {
          title: "গেমিং সার্ভার",
          desc: "ফ্রি ফায়ার, পাবজি, ভ্যালোরেন্টে কম পিং। হারলে যেন দোষটা নেটের না হয়।",
        },
      ],
    },

    contact: {
      tag: "যোগাযোগ",
      title: "কথা বলুন আমাদের সাথে",
      sub: "নতুন লাইন, বিল বা লাইনের সমস্যা, যেকোনো দরকারে কল বা মেসেজ দিন।",
      whatsappTitle: "WhatsApp",
      whatsappDesc: "মেসেজ দিলে সাধারণত দ্রুত রিপ্লাই পাবেন।",
      callTitle: "ফোন",
      callDesc: "লাইনে সমস্যা হলে সরাসরি কল দিন।",
      emailTitle: "ইমেইল",
      emailDesc: "অফিসের কাজ বা বড় কানেকশনের জন্য।",
      addressTitle: "অফিস",
      addressDesc: "বিসিক, বগুড়া সদর, বগুড়া",
      viewMap: "ম্যাপে দেখুন",
      formTitle: "মেসেজ পাঠান",
      formSub: "নাম আর নাম্বার দিন, আমরা কল ব্যাক করব। মেসেজটা আপনার WhatsApp দিয়ে যাবে।",
      name: "আপনার নাম",
      phone: "মোবাইল নাম্বার",
      message: "কী জানতে চান?",
      send: "WhatsApp-এ পাঠান",
      waIntro: "নতুন মেসেজ",
      waName: "নাম",
      waPhone: "ফোন",
      waMessage: "মেসেজ",
      coverageTitle: "কভারেজ এলাকা",
      coverageSub: "এখন বগুড়া সদরের এই এলাকাগুলোতে লাইন দিচ্ছি",
    },

    chat: {
      open: "প্রশ্ন করুন",
      title: "এনআর টেক হেল্প",
      subtitle: "অনলাইন · সাথে সাথে উত্তর",
      welcome: "আসসালামু আলাইকুম! কীভাবে সাহায্য করতে পারি? 👋",
      typing: "লিখছে…",
      close: "বন্ধ করুন",
      placeholder: "আপনার প্রশ্ন লিখুন…",
      send: "পাঠান",
      clear: "চ্যাট মুছুন",
      noCode: "কোড বা স্ক্রিপ্ট পেস্ট করা যাবে না। সাধারণ ভাষায় প্রশ্ন লিখুন।",
      quick: ["প্যাকেজের দাম কত?", "নতুন লাইন নিতে কত টাকা?", "বিল কিভাবে দিবো?", "কোন কোন এলাকায় লাইন?", "আমার নেট চলছে না"],
      noAnswer: "এই প্রশ্নটি WhatsApp-এ জিজ্ঞেস করুন।",
      unclear: "আপনার মেসেজটি বোঝা যাচ্ছে না। একটু পরিষ্কার করে লিখুন।",
      reportTitle: "সমস্যার জন্য দুঃখিত!",
      reportText: "তবুও ঠিক না হলে কল দিন বা নিচের বাটনে WhatsApp-এ জানান, জানামাত্রই আমরা দেখছি।",
      reportWhatsApp: "WhatsApp-এ সমস্যা জানান",
      reportPrefix: "লাইনে সমস্যা:",
      sendWhatsApp: "WhatsApp-এ পাঠান",
      paid: {
        title: "পেমেন্ট করার পর এগুলো করুন:",
        notOnTitle: "চিন্তা করবেন না, এগুলো করুন:",
        steps: [
          "পেমেন্টের কনফার্মেশন মেসেজটা (TrxID সহ) রেখে দিন।",
          "সেটার স্ক্রিনশট আর আপনার আইডি WhatsApp-এ পাঠান।",
          "কিছুক্ষণ পর রাউটার আর ONU বন্ধ করে আবার চালু করুন।",
        ],
        note: "লাইন চালু না হলে কল দিন:",
      },
      askHelp: "অবশ্যই! কী সাহায্য লাগবে, বলুন? প্যাকেজ, বিল, নতুন লাইন, নাকি নেটের সমস্যা?",
      romance: "আমি শুধু ইন্টারনেটের সহায়ক, প্রেম বা সম্পর্কের ব্যাপারে সাহায্য করতে পারি না 😊 নেট, বিল বা প্যাকেজ নিয়ে কিছু লাগলে বলুন।",
      breakup: "শুনে খারাপ লাগল। কাছের কোনো বন্ধু বা পরিবারের কারো সাথে কথা বলুন, মন হালকা হবে। নেটের কোনো দরকার হলে আমি আছি।",
      visit: "বাসায় যাওয়ার বিষয়টা আমাদের টেকনিক্যাল টিম দেখে। WhatsApp-এ আপনার ঠিকানা আর সমস্যাটা লিখে পাঠান।",
      banned: "অশালীন ভাষা ব্যবহারের কারণে আপনাকে ব্লক করা হয়েছে।",
      bannedPlaceholder: "মেসেজ লেখা বন্ধ",
      rude: "ভদ্র ভাষায় লিখলে সাহায্য করতে সুবিধা হয়। কী সমস্যা, বলুন।",
      keepPolite: "একটু ভদ্র ভাষায় লিখলে ভালো হয়।",
      callWhatsApp: "WhatsApp-এ কল দিন",
      emoji: "😊 লিখে বলুন কী জানতে চান।",
      crisis: "আপনার কথাটা আমি গুরুত্ব দিয়ে নিচ্ছি। আপনি একা নন। এখনই কাছের কাউকে জানান, পরিবারের কেউ বা কোনো বন্ধুকে। বিপদ মনে হলে সাথে সাথে ৯৯৯ নাম্বারে কল দিন। আমি শুধু একটা অটোমেটিক সহায়ক, তাই একজন মানুষের সাথে কথা বলা খুব দরকার।",
      emergency: "৯৯৯ নাম্বারে কল দিন",
      unlimitedText: "সব মাসিক প্যাকেজে ডেটা আনলিমিটেড, কোনো লিমিট নেই।",
      routerText: "ইনস্টলেশন চার্জে ক্যাবল, কানেক্টর আর সেটআপ ধরা আছে। রাউটারের ব্যাপারে কল দিয়ে জেনে নিন।",
      recommend: { title: "কোন প্যাকেজ নিবেন?", budget: "কম খরচে", popular: "সবচেয়ে বেশি চলে", gaming: "গেম ও ডাউনলোড", fast: "সবচেয়ে ফাস্ট" },
      talk: {
        salam: "বলুন, কীভাবে সাহায্য করতে পারি?",
        salamBack: "ওয়ালাইকুম আসসালাম!",
      },
      askWhatsApp: "WhatsApp-এ জিজ্ঞেস করুন",
      waPrefix: "ওয়েবসাইট থেকে প্রশ্ন:",
      selfCareText: "সেলফ কেয়ার পোর্টালে যেতে নিচের বাটনে চাপুন।",
    },

    footer: {
      about:
        "এনআর টেক ওয়াইফাই জোন, বগুড়া সদরের লোকাল ইন্টারনেট প্রোভাইডার। ২০২৩ থেকে এলাকার বাসা আর দোকানে ফাইবার লাইন দিচ্ছি।",
      links: "লিংক",
      services: "সার্ভিস",
      contact: "যোগাযোগ",
      address: "বিসিক, বগুড়া সদর, বগুড়া",
      rights: "সব অধিকার সংরক্ষিত",
      madeIn: "বগুড়ায় তৈরি",
    },
  },

  en: {
    brand: "NR TECH",
    tagline: "Local fiber internet in Bogura Sadar",
    selfCare: "Self Care",
    callNow: "Call us",
    whatsapp: "WhatsApp",
    copy: "Copy",
    copied: "Copied",

    nav: {
      home: "Home",
      packages: "Packages",
      services: "Services",
      contact: "Contact",
    },

    hero: {
      badge: "Fiber internet in Bogura Sadar",
      line1: "Games without",
      line1Accent: "lag.",
      line2: "YouTube without",
      line2Accent: "buffering.",
      sub: "Our fiber line covers 9 areas of Bogura Sadar. Plans start at 500 tk a month for 35 Mbps, with BDIX included. Line trouble? Call us any time, day or night.",
      cta1: "Call to get connected",
      cta2: "See packages",
      priceFrom: "From just",
      priceFromUnit: "tk a month",
      chips: ["Quick connection", "No hassle", "Pay from your mobile"],
      stats: [
        { value: "1000+", label: "customers" },
        { value: "2023", label: "serving since" },
        { value: "9", label: "areas covered" },
        { value: "24/7", label: "support" },
      ],
      ping: "Ping",
      speedPre: "up to",
      speedPost: "",
    },

    homePackages: {
      tag: "Packages",
      title: "Packages & prices",
      sub: "Unlimited data on every plan. The price you see is the bill you pay.",
      viewAll: "All packages, incl. hotspot",
      swipe: "← Swipe to see all packages →",
    },

    pkg: {
      perMonth: "/month",
      speed: "Speed",
      choose: "Get this package",
      popular: "Best seller",
      value: "Best value",
      freeMinutes: (n) => `${n} free call minutes`,
      days: (n) => `${n} ${n === 1 ? "day" : "days"}`,
      forDays: (n) => `for ${n} ${n === 1 ? "day" : "days"}`,
      waMessage: (name) => `Hi, I'd like the ${name}. Can you share the details?`,
    },

    perks: {
      unlimited: "Unlimited data",
      bdix: "BDIX servers",
      support: "24-hour support",
      iptv: "Live TV (IPTV)",
      ftp: "Movies & games on FTP",
      gaming: "Low ping for gaming",
    },

    why: {
      tag: "Why NR Tech",
      title: "Why people around here pick us",
      sub: "The short version.",
      items: [
        {
          title: "No buffering in games",
          desc: "Free Fire, PUBG, Valorant: play without worrying. No buffering, so matches don't fall apart.",
        },
        {
          title: "Full speed on BDIX",
          desc: "Download movies and games from our FTP server fast. Live TV runs over BDIX too.",
        },
        {
          title: "Fiber all the way",
          desc: "Our whole network is fiber optic, so speed holds steady and the line rarely drops.",
        },
        {
          title: "We pick up at night",
          desc: "Line trouble at 2 am? Call us. Someone is always on duty.",
        },
        {
          title: "Free call minutes",
          desc: "Every monthly package includes free call minutes: 50 to 300, depending on the plan.",
        },
        {
          title: "Connected in 24 hours",
          desc: "Once you call, your line is usually up by the next day.",
        },
      ],
    },

    pay: {
      tag: "Bill payment",
      title: "Pay your bill with bKash, from home",
      sub: "No need to visit the office. Pay to the merchant number below from your bKash app.",
      merchant: "Merchant",
      numberLabel: "bKash merchant number",
      steps: [
        "Open the bKash app and tap “Payment”",
        "Enter the merchant number above",
        "Enter your package amount, add your own ID as the reference, and confirm",
        "Send the payment screenshot to our WhatsApp",
      ],
      other: "Want to pay by Nagad, Rocket or cash? Call us and we'll tell you how.",
      success: "Payment successful",
    },

    steps: {
      tag: "New connection",
      title: "How to get a line",
      sub: "Three steps. That's it.",
      items: [
        {
          title: "Pick a package",
          desc: "Choose one that fits your use and budget. Not sure? Just ask us.",
        },
        {
          title: "Call or WhatsApp us",
          desc: "Tell us your name, address and package, and when it suits you for us to come.",
        },
        {
          title: "You're online",
          desc: "Our technician runs the line and sets everything up. Then just use the internet.",
        },
      ],
      cta: "Call now",
    },

    coverage: {
      tag: "Coverage",
      title: "Where we have lines",
      sub: "Right now we cover these 9 areas of Bogura Sadar.",
      areas: [
        "Matidali",
        "Joypur Para",
        "BSCIC",
        "Mogleshpur",
        "College Bot Tola",
        "Phulbari",
        "Shibbati",
        "Katnarpara",
        "Atapara",
      ],
      notListed: "Area not on the list? Give us a call and check.",
    },

    faq: {
      tag: "FAQ",
      title: "Questions people ask",
      sub: "Didn't find your answer? Call or WhatsApp us.",
      stillAsk: "Anything else?",
    },

    cta: {
      title: "Want a line today?",
      sub: "Call or message us on WhatsApp. Tell us your address and we'll take it from there.",
      whatsapp: "Message on WhatsApp",
    },

    packagesPage: {
      tag: "Packages",
      title: "Packages & prices",
      sub: "Monthly plans for your home line, or hotspot if you only need internet for a few days. BDIX and support come with every plan.",
      tabHome: "Home internet",
      tabHotspot: "Hotspot",
      homeNote: "Monthly plans with unlimited data, for the whole house.",
      hotspotNote: "Day-based plans. Good for a phone, for a short time.",
    },

    services: {
      tag: "Services",
      title: "More than just internet",
      sub: "Your line comes with live TV, an FTP server and gaming servers.",
      items: [
        {
          title: "Broadband internet",
          desc: "Fiber line for your home or shop. Unlimited data, one bill a month.",
        },
        {
          title: "Hotspot",
          desc: "Need internet for a few days? Take a day-based hotspot plan from 15 tk.",
        },
        {
          title: "FTP server",
          desc: "Movies, dramas, games and software in one place. Downloads fly over BDIX.",
        },
        {
          title: "Live TV (IPTV)",
          desc: "300+ local and international channels on your phone, TV or laptop.",
        },
        {
          title: "BDIX",
          desc: "A direct link to servers inside Bangladesh, so local sites and apps load much faster.",
        },
        {
          title: "Gaming servers",
          desc: "Low ping on Free Fire, PUBG and Valorant. If you lose, it won't be the internet's fault.",
        },
      ],
    },

    contact: {
      tag: "Contact",
      title: "Talk to us",
      sub: "New line, bills or line trouble: call or message us for anything.",
      whatsappTitle: "WhatsApp",
      whatsappDesc: "Message us and you'll usually get a quick reply.",
      callTitle: "Phone",
      callDesc: "Line trouble? Call us directly.",
      emailTitle: "Email",
      emailDesc: "For office matters or bigger connections.",
      addressTitle: "Office",
      addressDesc: "BSCIC, Bogura Sadar, Bogura",
      viewMap: "View on map",
      formTitle: "Send a message",
      formSub: "Leave your name and number and we'll call you back. The message goes through your WhatsApp.",
      name: "Your name",
      phone: "Mobile number",
      message: "What would you like to know?",
      send: "Send on WhatsApp",
      waIntro: "New message",
      waName: "Name",
      waPhone: "Phone",
      waMessage: "Message",
      coverageTitle: "Coverage area",
      coverageSub: "We currently serve these areas of Bogura Sadar",
    },

    chat: {
      open: "Ask a question",
      title: "NR Tech help",
      subtitle: "Online · instant replies",
      welcome: "Hi there! How can we help? 👋",
      typing: "Typing…",
      close: "Close",
      placeholder: "Type your question…",
      send: "Send",
      clear: "Clear chat",
      noCode: "Code and scripts can't be pasted here. Type your question in plain words.",
      quick: ["How much are the packages?", "What does a new line cost?", "How do I pay my bill?", "Which areas do you cover?", "My internet is not working"],
      noAnswer: "Please ask this question on WhatsApp.",
      unclear: "I couldn't understand your message. Please write it a bit more clearly.",
      reportTitle: "Sorry for the trouble!",
      reportText: "If it's still not fixed, call us or report it with the WhatsApp button below. We look into it as soon as we hear.",
      reportWhatsApp: "Report on WhatsApp",
      reportPrefix: "Line problem:",
      sendWhatsApp: "Send on WhatsApp",
      paid: {
        title: "After paying, do this:",
        notOnTitle: "Don't worry, do this:",
        steps: [
          "Keep the payment confirmation message with its TrxID.",
          "Send a screenshot of it and your ID on WhatsApp.",
          "After a few minutes, switch the router and ONU off and on again.",
        ],
        note: "If the line still isn't on, call us:",
      },
      askHelp: "Of course! What do you need help with? A plan, a bill, a new line or a net problem?",
      romance: "I'm just an internet help assistant, so love and relationships are beyond me 😊 Ask me about your line, bill or plan.",
      breakup: "Sorry to hear that. Talking it over with a friend or someone in your family can help. I'm here for anything about your internet.",
      visit: "Our technical team handles home visits. Please send your address and the problem on WhatsApp.",
      banned: "You have been blocked for using vulgar language.",
      bannedPlaceholder: "Typing is off",
      rude: "Please keep it polite so I can help. What's the problem?",
      keepPolite: "Please keep it polite.",
      callWhatsApp: "Call on WhatsApp",
      emoji: "😊 Tell me in words what you'd like to know.",
      crisis: "I'm taking what you said seriously. You don't have to be alone with this. Please tell someone close to you now, a family member or a friend. If you are in danger, call 999 right away. I'm only an automated helper, so please talk to a person.",
      emergency: "Call 999",
      unlimitedText: "Data is unlimited on every monthly plan.",
      routerText: "The installation charge covers cable, connectors and setup. Please call us about a router.",
      recommend: { title: "Which plan should you take?", budget: "Low budget", popular: "Most popular", gaming: "Games and downloads", fast: "Fastest" },
      talk: {
        salam: "How can I help you?",
        salamBack: "Wa alaikum assalam!",
      },
      askWhatsApp: "Ask on WhatsApp",
      waPrefix: "Question from the website:",
      selfCareText: "Use the button below to open the self care portal.",
    },

    footer: {
      about:
        "NR Tech Wifi Zone is a local internet provider in Bogura Sadar. Since 2023 we've been running fiber lines to homes and shops in the area.",
      links: "Links",
      services: "Services",
      contact: "Contact",
      address: "BSCIC, Bogura Sadar, Bogura",
      rights: "All rights reserved",
      madeIn: "Made in Bogura",
    },
  },
};
