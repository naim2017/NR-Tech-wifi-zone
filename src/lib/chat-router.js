// Router questions and first-aid steps for the chat box. This is general advice
// that holds for most home routers. Anything about the company's own offer (what
// installation covers, whether a router is included) comes from translations.js.

// Tried before calling, when the internet is down or slow
export const FIX = {
  down: {
    bn: {
      intro: "আগে এগুলো একবার দেখুন:",
      steps: [
        "রাউটার আর ONU (ছোট বক্স) বন্ধ করে ৩০ সেকেন্ড পর চালু করুন।",
        "সব তার আর অ্যাডাপ্টার ঠিকমতো লাগানো আছে কিনা দেখুন।",
        "এই মাসের বিল পরিশোধ হয়েছে কিনা দেখুন।",
        "ONU-তে লাল বা LOS বাতি জ্বললে লাইনে সমস্যা, সরাসরি কল দিন।",
        "অন্য একটা ফোনেও চেক করে দেখুন।",
      ],
    },
    en: {
      intro: "Please try these first:",
      steps: [
        "Switch the router and ONU (the small box) off, wait 30 seconds, then on.",
        "Check that all cables and adapters are plugged in properly.",
        "Check that this month's bill has been paid.",
        "A red or LOS light on the ONU means a line fault, so call us straight away.",
        "Try another phone too.",
      ],
    },
  },
  slow: {
    bn: {
      intro: "নেট স্লো লাগলে আগে এগুলো দেখুন:",
      steps: [
        "রাউটার আর ONU বন্ধ করে ৩০ সেকেন্ড পর চালু করুন।",
        "রাউটারের কাছে গিয়ে চেক করুন, দেয়াল যত বেশি স্পিড তত কম।",
        "বড় ডাউনলোড বা আপডেট চললে থামান, বাড়তি ডিভাইস ডিসকানেক্ট করুন।",
        "অচেনা কেউ ব্যবহার করলে WiFi পাসওয়ার্ড বদলান।",
        "এই মাসের বিল পরিশোধ হয়েছে কিনা দেখুন।",
      ],
    },
    en: {
      intro: "If the internet feels slow, try these first:",
      steps: [
        "Switch the router and ONU off, wait 30 seconds, then on.",
        "Test close to the router. Every wall in between lowers the speed.",
        "Pause big downloads or updates and disconnect spare devices.",
        "If someone you don't know is using it, change the Wi-Fi password.",
        "Check that this month's bill has been paid.",
      ],
    },
  },
};

const PASSWORD = ["পাসওয়ার্ড", "পাসওয়াড", "পাসওর্ড", "password", "pasword", "passward"];
const OTHER_LOGIN = ["সেলফ", "self", "বিকাশ", "bkash"]; // not the Wi-Fi password
const ROUTER = ["রাউটার", "router", "onu", "ওএনইউ"];
const WIFI = ["wifi", "ওয়াইফাই", "রাউটার", "router"];
const CHANGE = ["পরিবর্তন", "বদল", "চেঞ্জ", "change", "bodla", "poriborton"];

const WEAK_SIGNAL = {
  bn: {
    title: "সিগন্যাল ভালো পেতে:",
    items: [
      "রাউটার বাসার মাঝামাঝি, উঁচু আর খোলা জায়গায় রাখুন।",
      "মোটা দেয়াল, ফ্রিজ, মাইক্রোওভেন আর লোহার জিনিস থেকে দূরে রাখুন।",
      "অ্যান্টেনা সোজা খাড়া করে রাখুন।",
      "বাসা বড় হলে আরেকটা রাউটার লাগতে পারে, আমাদের জিজ্ঞেস করুন।",
    ],
  },
  en: {
    title: "For a better signal:",
    items: [
      "Keep the router near the middle of the home, high up and in the open.",
      "Keep it away from thick walls, the fridge, microwave and metal things.",
      "Point the antennas straight up.",
      "A large home may need a second router. Ask us.",
    ],
  },
};

const LAN = {
  bn: {
    title: "তার দিয়ে কম্পিউটার কানেক্ট করতে:",
    ordered: true,
    items: [
      "LAN তারের এক মাথা রাউটারের LAN পোর্টে লাগান, WAN পোর্টে নয়।",
      "অন্য মাথা কম্পিউটারের LAN পোর্টে লাগান।",
      "কয়েক সেকেন্ডের মধ্যে নেট চালু হয়ে যাবে।",
    ],
    note: "গেম খেলার জন্য WiFi-এর চেয়ে তার ভালো।",
  },
  en: {
    title: "To connect a computer by cable:",
    ordered: true,
    items: [
      "Plug one end of the LAN cable into a LAN port on the router, not the WAN port.",
      "Plug the other end into the computer.",
      "The internet should start within a few seconds.",
    ],
    note: "For gaming, a cable is better than Wi-Fi.",
  },
};

const LOGIN = {
  bn: {
    title: "রাউটারের সেটিংস পেজে ঢুকতে:",
    ordered: true,
    items: [
      "রাউটারের WiFi বা LAN তারে কানেক্ট করুন।",
      "ব্রাউজারে 192.168.0.1 বা 192.168.1.1 লিখুন (স্টিকারে সঠিক ঠিকানা থাকে)।",
      "রাউটারের নিচের স্টিকারে লেখা ইউজার আর পাসওয়ার্ড দিন।",
    ],
    note: "ইন্টারনেট সেটিং না বদলানোই ভালো।",
  },
  en: {
    title: "To open the router's settings:",
    ordered: true,
    items: [
      "Connect to the router by Wi-Fi or LAN cable.",
      "Type 192.168.0.1 or 192.168.1.1 into a browser (the sticker shows the exact address).",
      "Enter the user name and password on the sticker under the router.",
    ],
    note: "Best not to change the internet settings.",
  },
};

// Checked in this order; the first entry whose every group of words appears wins.
// `not` words rule an entry out. `report` adds the WhatsApp complaint button.
export const ROUTER_HELP = [
  {
    need: [PASSWORD, ["ভুলে", "ভুল গেছি", "ভুইলা", "মনে নাই", "মনে নেই", "forgot", "forget", "vule", "bhule", "mone nai"]],
    not: OTHER_LOGIN,
    bn: {
      title: "WiFi পাসওয়ার্ড ভুলে গেলে:",
      items: [
        "আগে কানেক্ট করা অ্যান্ড্রয়েড ফোনে WiFi সেটিংস থেকে Share বা QR চেপে দেখুন।",
        "আইফোনে Settings, তারপর Wi-Fi, তারপর নেটওয়ার্কের পাশে ⓘ চাপলে Password দেখা যায়।",
        "না হলে রাউটারের সেটিংস পেজে ঢুকে নতুন পাসওয়ার্ড দিন।",
      ],
      note: "তাও না পারলে কল দিন, আমরা সাহায্য করব।",
    },
    en: {
      title: "Forgot your Wi-Fi password?",
      items: [
        "On an Android phone already connected, open Wi-Fi settings and tap Share or QR.",
        "On an iPhone: Settings, Wi-Fi, tap ⓘ next to the network, then Password.",
        "Otherwise open the router's settings page and set a new one.",
      ],
      note: "Still stuck? Call us and we'll help.",
    },
  },
  {
    need: [["নাম", "name", "ssid", "nam"], WIFI, CHANGE],
    not: PASSWORD,
    bn: {
      title: "WiFi-এর নাম বদলাতে:",
      ordered: true,
      items: [
        "WiFi-এ কানেক্ট থাকা অবস্থায় ব্রাউজারে রাউটারের ঠিকানা লিখুন (রাউটারের নিচের স্টিকারে থাকে)।",
        "স্টিকারে লেখা ইউজার আর পাসওয়ার্ড দিয়ে লগইন করুন।",
        "Wireless বা WiFi Settings-এ গিয়ে নেটওয়ার্কের নাম (SSID) বদলান।",
        "Save করে নতুন নামে আবার কানেক্ট করুন।",
      ],
    },
    en: {
      title: "To rename your Wi-Fi:",
      ordered: true,
      items: [
        "While on the Wi-Fi, type the router's address into a browser (see the sticker under it).",
        "Log in with the user name and password on the sticker.",
        "Open Wireless or Wi-Fi Settings and change the network name (SSID).",
        "Save, then connect again using the new name.",
      ],
    },
  },
  {
    need: [PASSWORD],
    not: OTHER_LOGIN,
    bn: {
      title: "WiFi পাসওয়ার্ড বদলাতে:",
      ordered: true,
      items: [
        "WiFi-এ কানেক্ট থাকা অবস্থায় ব্রাউজারে রাউটারের ঠিকানা লিখুন, সাধারণত 192.168.0.1 বা 192.168.1.1।",
        "রাউটারের নিচের স্টিকারে লেখা ইউজার আর পাসওয়ার্ড দিয়ে লগইন করুন।",
        "Wireless বা WiFi Security-তে যান।",
        "কমপক্ষে ৮ অক্ষরের নতুন পাসওয়ার্ড দিয়ে Save করুন।",
        "সব ফোনে নতুন পাসওয়ার্ড দিয়ে আবার কানেক্ট করুন।",
      ],
      note: "না পারলে কল দিন, আমরা সাহায্য করব।",
    },
    en: {
      title: "To change your Wi-Fi password:",
      ordered: true,
      items: [
        "While on the Wi-Fi, type the router's address into a browser, usually 192.168.0.1 or 192.168.1.1.",
        "Log in with the user name and password on the sticker under the router.",
        "Open Wireless or Wi-Fi Security.",
        "Enter a new password of at least 8 characters and Save.",
        "Reconnect your phones with the new password.",
      ],
      note: "Can't manage it? Call us and we'll help.",
    },
  },
  {
    need: [ROUTER.concat("অ্যাডাপ্টার", "adapter", "adaptor"), ["গরম", "hot", "gorom", "পোড়া", "pora gondho", "ধোঁয়া", "smoke"]],
    bn: {
      title: "রাউটার গরম হলে:",
      items: [
        "পোড়া গন্ধ বা ধোঁয়া থাকলে সাথে সাথে প্লাগ খুলে ফেলুন, আর লাগাবেন না।",
        "খোলা বাতাস চলাচল করে এমন জায়গায় রাখুন, কাপড় দিয়ে ঢাকবেন না।",
        "রোদ বা গরম জিনিসের পাশে রাখবেন না।",
      ],
    },
    en: {
      title: "If the router is getting hot:",
      items: [
        "If you smell burning or see smoke, unplug it at once and don't plug it back in.",
        "Keep it where air can move, and don't cover it.",
        "Keep it out of the sun and away from anything hot.",
      ],
    },
  },
  {
    need: [
      ROUTER.concat("অ্যাডাপ্টার", "adapter"),
      ["অন হয় না", "অন হচ্ছে না", "অন হয়না", "চালু হয় না", "চালু হচ্ছে না", "on hoy na", "on hocche na", "on hochche na", "পাওয়ার নাই", "power nai", "no power", "not turning on", "won t turn on"],
    ],
    report: true,
    bn: {
      title: "রাউটার চালু না হলে:",
      items: [
        "অ্যাডাপ্টার সকেটে আর রাউটারে ঠিকমতো লাগানো আছে কিনা দেখুন।",
        "অন্য সকেটে লাগিয়ে দেখুন।",
        "রাউটারের পাওয়ার বাটন বন্ধ আছে কিনা দেখুন।",
      ],
      note: "তাও চালু না হলে অ্যাডাপ্টার বা রাউটারে সমস্যা থাকতে পারে, আমাদের জানান।",
    },
    en: {
      title: "If the router won't turn on:",
      items: [
        "Check the adapter is firmly in both the socket and the router.",
        "Try a different socket.",
        "Make sure the router's power button is on.",
      ],
      note: "Still dead? The adapter or router may be faulty, so tell us.",
    },
  },
  {
    need: [["লাল বাতি", "লাল লাইট", "lal bati", "lal batti", "lal light", "red light", "los", "বাতি জ্বল", "লাইট জ্বল", "bati jol", "light jol", "light blink", "বাতি ব্লিংক", "বাতি নিভ", "light off"]],
    report: true,
    bn: {
      title: "রাউটার বা ONU-র বাতি দেখে বুঝুন:",
      items: [
        "লাল বা LOS বাতি জ্বললে ফাইবার লাইনে সমস্যা। তার টানবেন বা ভাঁজ করবেন না, আমাদের জানান।",
        "কোনো বাতিই না জ্বললে অ্যাডাপ্টার আর সকেট দেখুন।",
        "Internet বাতি বন্ধ থাকলে রাউটার আর ONU একবার রিস্টার্ট করুন।",
      ],
    },
    en: {
      title: "What the router or ONU lights mean:",
      items: [
        "A red or LOS light is a fibre line fault. Don't pull or bend the cable; tell us.",
        "No lights at all: check the adapter and socket.",
        "Internet light off: restart the router and ONU once.",
      ],
    },
  },
  {
    need: [ROUTER, ["সেটআপ", "সেট আপ", "setup", "set up", "কনফিগার", "configure", "config", "নতুন রাউটার", "new router"]],
    bn: {
      title: "নতুন রাউটার লাগাতে:",
      ordered: true,
      items: [
        "ONU থেকে আসা তার রাউটারের WAN পোর্টে লাগান।",
        "রাউটার অন করুন।",
        "রাউটারে আপনার লাইনের সেটিং দিতে হয়, তাই আমাদের কল দিন।",
      ],
    },
    en: {
      title: "To set up a new router:",
      ordered: true,
      items: [
        "Plug the cable from the ONU into the router's WAN port.",
        "Switch the router on.",
        "It needs your line's settings, so give us a call.",
      ],
    },
  },
  {
    need: [ROUTER, ["লগইন", "login", "log in", "admin", "সেটিং", "setting", "ঢুকব", "ঢুকবো", "ip address", "আইপি"]],
    ...LOGIN,
  },
  { need: [["192 168"]], ...LOGIN },
  {
    need: [ROUTER, ["নষ্ট", "ভেঙে", "কাজ করছে না", "nosto", "damaged", "broken"]],
    report: true,
    bn: {
      title: "রাউটার নষ্ট মনে হলে:",
      items: [
        "আগে একবার রিস্টার্ট করুন।",
        "অ্যাডাপ্টার অন্য সকেটে লাগিয়ে দেখুন।",
        "তাও কাজ না করলে আমাদের জানান।",
      ],
    },
    en: {
      title: "If the router seems broken:",
      items: ["Restart it once first.", "Try the adapter in another socket.", "Still not working? Tell us."],
    },
  },
  { need: [["সিগন্যাল", "সিগনাল", "signal", "রেঞ্জ", "range"]], ...WEAK_SIGNAL },
  {
    need: [
      WIFI.concat("নেট", "net", "ইন্টারনেট"),
      ["দূরে", "অন্য রুম", "অন্য ঘর", "পাশের রুম", "পাশের ঘর", "dure", "onno room", "onno ghor", "other room", "another room", "far"],
    ],
    ...WEAK_SIGNAL,
  },
  {
    need: [WIFI, ["কে ব্যবহার", "ব্যবহার করছে", "ব্যবহার করতেছে", "চালাচ্ছে", "use করছে", "use korche", "কারা", "অন্য কেউ", "অন্যরা", "চুরি", "churi", "who is using", "who s using", "block", "ব্লক", "kara use", "ke use", "onno keu"]],
    bn: {
      title: "অন্য কেউ WiFi চালাচ্ছে মনে হলে:",
      items: [
        "রাউটারের সেটিংস পেজে Connected Devices বা DHCP তালিকা দেখুন।",
        "অচেনা ডিভাইস থাকলে WiFi পাসওয়ার্ড বদলান।",
        "WPS বন্ধ রাখুন আর পাসওয়ার্ড বাইরের কাউকে দেবেন না।",
      ],
    },
    en: {
      title: "If someone else may be on your Wi-Fi:",
      items: [
        "Look at Connected Devices or the DHCP list on the router's settings page.",
        "If you see a device you don't know, change the Wi-Fi password.",
        "Turn WPS off and don't share the password around.",
      ],
    },
  },
  {
    need: [
      ["কয়টা", "কয়টি", "কতটা", "কতজন", "কত জন", "কয়জন", "how many", "koyta", "koita", "koto jon", "kotojon", "koyjon"],
      ["ডিভাইস", "device", "ফোন", "মোবাইল", "mobile", "phone", "কানেক্ট", "connect", "চালাতে", "চালাইতে", "chalate", "ইউজার", "user"],
    ],
    not: ["নাম্বার", "নম্বর", "number"],
    bn: {
      text: "সাধারণ বাসার রাউটারে একসাথে বেশ কয়েকটা ডিভাইস চলে। তবে স্পিড ভাগ হয়ে যায়, তাই ডিভাইস বেশি হলে বড় প্যাকেজ নিন।",
    },
    en: {
      text: "A normal home router handles several devices at once. They share the speed, so pick a bigger plan if you have many.",
    },
  },
  {
    need: [["5ghz", "5 ghz", "2 4ghz", "2 4 ghz", "ghz", "dual band", "ডুয়াল ব্যান্ড", "5g wifi", "5g router"]],
    bn: {
      title: "2.4GHz আর 5GHz:",
      items: ["5GHz বেশি ফাস্ট, তবে কাছে থাকলে ভালো চলে।", "2.4GHz দূরে আর দেয়াল পেরিয়ে ভালো যায়, তবে স্পিড কম।"],
    },
    en: {
      title: "2.4GHz and 5GHz:",
      items: ["5GHz is faster but works best close by.", "2.4GHz reaches further and through walls, but is slower."],
    },
  },
  {
    need: [
      ["রাউটার", "router"],
      ["কোন রাউটার", "কোনটা", "কিনব", "কিনবো", "কিনতে", "kinbo", "kinte", "kon router", "which router", "best router", "ভালো রাউটার", "valo router", "good router", "buy"],
    ],
    bn: {
      title: "রাউটার কেনার আগে দেখুন:",
      items: [
        "ডুয়াল ব্যান্ড (2.4GHz আর 5GHz) হলে ভালো।",
        "১০০ Mbps-এর বেশি প্যাকেজ নিলে Gigabit পোর্টওয়ালা রাউটার নিন।",
        "বাসা বড় হলে বেশি অ্যান্টেনা বা mesh রাউটার ভালো।",
      ],
      note: "কেনার আগে আমাদের একবার জিজ্ঞেস করে নিন।",
    },
    en: {
      title: "Before buying a router:",
      items: [
        "Dual band (2.4GHz and 5GHz) is best.",
        "For plans above 100 Mbps, get one with Gigabit ports.",
        "A large home does better with more antennas or a mesh router.",
      ],
      note: "Ask us before you buy.",
    },
  },
  {
    need: [["onu কি", "onu কী", "onu ki", "ওএনইউ কি", "ওএনইউ কী", "what is onu", "what is an onu"]],
    bn: { text: "ONU হলো ছোট একটা বক্স, যেখানে ফাইবার তার ঢোকে। সেখান থেকে তার দিয়ে রাউটারে নেট যায়।" },
    en: { text: "The ONU is the small box the fibre cable goes into. A cable from it carries the internet to your router." },
  },
  { need: [["ল্যান", "lan", "তার দিয়ে", "ক্যাবল দিয়ে", "cable diye"]], not: ["নিব", "নেব", "line", "লাইন"], ...LAN },
  {
    need: [
      ["কম্পিউটার", "ল্যাপটপ", "পিসি", "ডেস্কটপ", "computer", "laptop", "pc", "desktop"],
      ["কানেক্ট", "connect", "লাগাব", "লাগাবো", "সংযোগ", "lagabo"],
    ],
    ...LAN,
  },
  {
    need: [["রিসেট", "reset"]],
    bn: {
      title: "রিসেট বাটন চাপার আগে থামুন!",
      text: "রিসেট করলে রাউটারের সব সেটিং মুছে যায়, ইন্টারনেট সেটআপও। তাই আগে শুধু রিস্টার্ট করুন, আর রিসেট দরকার হলে আমাদের কল দিন।",
    },
    en: {
      title: "Wait before pressing reset!",
      text: "A reset wipes every router setting, including the internet setup. Just restart it first, and call us if it really needs a reset.",
    },
  },
  {
    need: [["রিস্টার্ট", "রিষ্টার্ট", "restart", "রিবুট", "reboot", "অফ অন", "off on", "বন্ধ করে চালু"]],
    not: ["তবুও", "তবু", "তাও", "তারপরও", "still", "tobuo"], // already tried: show the fault steps
    bn: {
      title: "রাউটার রিস্টার্ট করতে:",
      ordered: true,
      items: [
        "রাউটার আর ONU দুটোরই অ্যাডাপ্টার খুলে ফেলুন।",
        "৩০ সেকেন্ড অপেক্ষা করুন।",
        "আগে ONU লাগান, বাতি ঠিক হলে রাউটার লাগান।",
        "২ থেকে ৩ মিনিট পর নেট চেক করুন।",
      ],
      note: "পেছনের Reset বাটন চাপবেন না, ওটা আলাদা।",
    },
    en: {
      title: "To restart the router:",
      ordered: true,
      items: [
        "Unplug the adapters of both the router and the ONU.",
        "Wait 30 seconds.",
        "Plug in the ONU first, then the router once its lights settle.",
        "Check the internet after 2 to 3 minutes.",
      ],
      note: "Don't press the Reset button at the back; that's different.",
    },
  },
];
