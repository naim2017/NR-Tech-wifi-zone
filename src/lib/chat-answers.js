// Answers for the chat box. Everything comes from the site's own content
// (translations, package lists, FAQ, contact details), so there is no outside
// service and nothing to keep in sync by hand. Only the keywords live here.
import { translations } from "./translations";
import { getFaqs, homePackages, hotspotPackages } from "./packages-data";
import { site, num } from "./site";
import { TALK, FILLER } from "./chat-talk";
import { FIX, ROUTER_HELP } from "./chat-router";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

function normalize(text) {
  return String(text)
    .normalize("NFC")
    .toLowerCase()
    .replace(/[০-৯]/g, (d) => BN_DIGITS.indexOf(d))
    .replace(/৳/g, " টাকা ")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    // "tk" and "taka" are read as টাকা, also when stuck to the number ("500tk")
    .replace(/(^|\d| )(?:tk|tka|taka)(?=\d| |$)/g, "$1 টাকা ")
    .replace(/ +/g, " ")
    .trim();
}

// A phrase matches anywhere. A single word matches the start of a word, so
// Bangla endings still match ("প্যাকেজ" finds "প্যাকেজের"). Short English words
// must match exactly, so "pay" does not fire on "payra".
function has(text, words, keyword) {
  const k = normalize(keyword);
  // "চলে না" must not match "চলে নাকি", nor "is down" match "is downloading"
  if (k.includes(" ")) return ` ${text} `.includes(/ (না|down)$/.test(k) ? ` ${k} ` : ` ${k}`);
  if (/^[a-z0-9]+$/.test(k) && k.length < 4) return words.includes(k);
  return words.some((w) => w.startsWith(k));
}

// [weight, keywords]: 3 = clearly this topic, 2 = likely, 1 = only a hint
const TOPICS = {
  prices: [
    [2, ["প্যাকেজ", "দাম", "প্রাইস", "মূল্য", "রেট", "package", "price", "plan", "dam", "koto taka", "কত টাকা", "মাসিক", "monthly", "স্পিড", "speed", "mbps", "how much"]],
  ],
  newLine: [
    [2, ["চার্জ", "charge", "খরচ"]],
    [4, ["কেমনে নিব", "কিভাবে নিব", "কীভাবে নিব", "কেমনে নেব", "কিভাবে নেব", "kemne nibo", "kivabe nibo"]],
    [3, ["নতুন লাইন", "নতুন কানেকশন", "নতুন সংযোগ", "লাইন নিতে", "লাইন নিব", "লাইন লাগা", "ইনস্টল", "install", "new connection", "new line", "setup", "connection charge", "line nite", "line nibo"]],
  ],
  howLong: [
    [4, ["কতক্ষণ", "কতদিন লাগ", "কত দিন লাগ", "কত সময়", "how long", "how soon", "kotokkhon", "koto din"]],
    [2, ["কবে", "কখন", "when"]],
  ],
  areas: [
    [3, ["এলাকা", "কভারেজ", "area", "coverage", "cover", "elaka"]],
    [2, ["লাইন আছে", "line ache", "available"]],
  ],
  pay: [
    [4, ["বিকাশ", "bkash", "bikash", "নগদ", "nagad", "রকেট", "rocket", "পেমেন্ট", "payment"]],
    [3, ["বিল", "bill", "pay", "রেফারেন্স", "reference"]],
  ],
  contract: [
    [3, ["চুক্তি", "মেয়াদ", "contract", "cancel", "minimum"]],
    [6, ["বন্ধ করতে", "বন্ধ করব", "বন্ধ করবো"]], // the visitor wants to stop the line
  ],
  gaming: [
    [3, ["গেম", "game", "gaming", "ফ্রি ফায়ার", "free fire", "পাবজি", "pubg", "ভ্যালোরেন্ট", "valorant", "পিং", "ping", "বাফার", "buffer"]],
  ],
  bdix: [[4, ["bdix", "বিডিআইএক্স"]]],
  ftp: [[4, ["ftp", "মুভি", "movie", "সফটওয়্যার", "software"]]],
  tv: [[4, ["টিভি", "tv", "iptv", "চ্যানেল", "channel"]]],
  hotspot: [
    [5, ["হটস্পট", "hotspot"]],
    [3, ["কয়েকদিন", "দিনের প্যাকেজ", "১ দিন", "৭ দিন", "daily", "few days"]],
  ],
  minutes: [[4, ["মিনিট", "minute", "টকটাইম", "talktime", "ফ্রি কল", "free call"]]],
  problem: [
    [5, ["হয়নি", "হচ্ছে না", "আসতেছে না", "নেট কখন আসবে", "কখন ঠিক", "কবে ঠিক", "ঠিক হবে কখন", "net kokhon asbe", "kokhon thik", "kobe thik", "চলছে না", "চলে না", "আসছে না", "পাচ্ছি না", "কাজ করে না", "বন্ধ হয়ে", "বন্ধ কেন", "বন্ধ কেনো", "নেট বন্ধ", "লাইন বন্ধ", "line বন্ধ", "নেট অফ", "লাইন অফ", "net off", "line off", "line bondho", "net bondho", "line nai", "line nei", "line cholche na", "line down", "not working", "cholche na", "chole na", "asche na", "net nai", "net nei", "no internet", "no net", "is down", "net down", "internet down", "site down", "server down", "নেট ডাউন", "সার্ভার ডাউন"]],
    [4, ["সমস্যা", "problem", "নেট নাই", "নেট নেই", "ইন্টারনেট নাই", "ইন্টারনেট নেই", "লাইন নাই", "লাইন নেই", "লাইন কাটা", "লাইন কেটে", "লাইন কাটে", "কেটে যায়", "বার বার", "বারবার", "bar bar", "হ্যাং", "hang kore", "দেখাচ্ছে না", "দেখায় না", "show kore na", "লাল বাতি", "red light", "offline", "disconnect", "অভিযোগ", "complain", "support", "সাপোর্ট"]],
  ],
  slow: [
    [6, ["স্লো", "ধীর", "slow", "স্পিড কম", "speed kom", "speed low", "স্পিড পাচ্ছি না", "স্পিড পাই না", "speed pai na", "speed pacchi na", "বাফারিং হচ্ছে", "বাফার হচ্ছে", "buffering hocche", "buffer hocche", "ল্যাগ হচ্ছে", "ল্যাগ করছে", "lag hocche", "lag korche", "আস্তে চলে", "aste chole"]],
  ],
  contact: [
    [2, ["নাম্বার", "নম্বর", "number", "ফোন", "phone", "যোগাযোগ", "contact", "ইমেইল", "email", "whatsapp", "হোয়াটসঅ্যাপ"]],
  ],
  office: [
    [3, ["অফিস", "office", "address", "map", "ম্যাপ"]],
    [3, ["বাড়ি কই", "বাড়ি কোথায়", "bari koi", "basa koi"]],
    [1, ["ঠিকানা", "কোথায়", "where"]],
  ],
  services: [[2, ["সার্ভিস", "সেবা", "service"]]],
  selfCare: [[4, ["সেলফ কেয়ার", "self care", "selfcare", "login", "লগইন"]]],
  cheapest: [[6, ["সবচেয়ে কম", "কম দাম", "কম টাকা", "সস্তা", "cheap", "lowest", "kom dam", "kom takar"]]],
  fastest: [[6, ["সবচেয়ে বেশি স্পিড", "সর্বোচ্চ স্পিড", "সবচেয়ে ফাস্ট", "সবচেয়ে দ্রুত", "fastest", "highest speed", "max speed"]]],
  recommend: [[3, ["কোন প্যাকেজ", "কোনটা ভালো", "কোনটা নিব", "কোনটা নেব", "which package", "which plan", "best package", "best plan", "konta valo", "kon package"]]],
  unlimited: [[4, ["আনলিমিটেড", "unlimited", "লিমিট", "limit", "fup"]]],
  fiber: [[2, ["ফাইবার", "fiber", "fibre", "optic"]]],
  supportHours: [[5, ["রাতে", "২৪ ঘণ্টা", "24 hour", "24 7", "কখন খোলা", "কয়টা পর্যন্ত"]]],
  router: [[3, ["রাউটার", "router", "onu"]]],
};

// A salam in any of its usual spellings. Matched against text padded with spaces.
const SALAM = new RegExp(
  " (আস্? ?সালাম\\S*|সালাম\\S*|as ?salam\\S*|assalam\\S*|asslam\\S*|aslam\\S*|salam\\S*|aslm|slm)( (আলাইকুম|alaikum|alaykum|alikum))?(?= )".normalize("NFC")
);
export const hasSalam = (question) => SALAM.test(` ${normalize(question)} `);

// Words that show the writer may be thinking of harming themselves
const CRISIS = ["আত্মহত্যা", "মরে যেতে", "মরতে চাই", "মরে যাইতে", "বাঁচতে চাই না", "বাঁচতে ইচ্ছে করে না", "বাঁচতে ইচ্ছা করে না", "নিজেকে শেষ", "suicide", "want to die", "wanna die", "kill myself", "end my life", "morte chai", "more jete", "banchte chai na", "banchte iccha kore na", "atmohotta"];

// Filter list for rude words. Whole words only, so "বালতি" or "magic" don't count.
const RUDE = new Set(
  "শালা শালার হারামি হারামী হারামজাদা হারামজাদি কুত্তা কুত্তার বাল বালের মাগি মাগী খানকি খানকির চোদ চোদা চোদন ভোদা গান্ডু ল্যাওড়া শুয়োর শুওরের shala shalar sala harami haramjada kutta kuttar bal baal magi magir khanki khankir chod choda chodon voda gandu lawra শাউয়া সাউয়া shauya shauwa shawya shayawa sauya shaua bokachoda bokachuda banchod banchot bitch asshole bastard dick pussy slut whore"
    .split(" ")
    .map(normalize)
);
// Stems that only ever begin rude words
const RUDE_STEM = new RegExp("^(fuck|motherf|madarch|bainch|chud|চুদ|মাদারচ|বাইনচ|বোকাচো|বোকাচু|বাঞ্চ)".normalize("NFC"));
// A stretched spelling like "fuuuck" counts too
const isRude = (word) => [word, word.replace(/(\p{L})\1{2,}/gu, "$1")].some((w) => RUDE.has(w) || RUDE_STEM.test(w));

// Stretched typing like "hiiii" or "hahahaha" is read as "hi" and "haha"
const relax = (text) =>
  text.replace(/(\p{L})\1{2,}/gu, "$1").replace(/(^| )(?:ha|he|hi|হা|হে){2,}h?(?= |$)/g, "$1haha");

// Every phrase with its row, longest first so "কি খবর" wins over "কি"
const PHRASES = TALK.flatMap(([say], row) => say.split("|").map((p) => [` ${relax(normalize(p))} `, row])).sort(
  (a, b) => b[0].length - a[0].length
);
const FILLERS = new Set(FILLER.split(" ").map(normalize));

// Only a message made of nothing but everyday phrases counts, so
// "hi, do you give a static IP?" still goes to WhatsApp.
function smallTalk(text) {
  let rest = ` ${relax(text)} `;
  const found = [];
  for (const [phrase, row] of PHRASES) {
    while (rest.includes(phrase)) {
      rest = rest.replace(phrase, " ");
      found.push(row);
    }
  }
  const salam = SALAM.test(rest);
  if (salam) rest = rest.replace(SALAM, " ");
  if (!salam && !found.length) return null;
  if (rest.split(" ").some((w) => w && !FILLERS.has(w))) return null;
  // The most specific thing said wins; "hi", "ভাই" and "ok" only when alone
  const row = found.find((i) => !TALK[i][3]?.low) ?? found[0];
  return { salam, entry: row === undefined ? null : TALK[row] };
}

function talkAnswer({ salam, entry }, lang) {
  const c = translations[lang].chat;
  if (!entry) return { talk: true, text: `${c.talk.salamBack} ${c.talk.salam}` };

  const [, bn, en, options = {}] = entry;
  let reply = lang === "bn" ? bn : en;
  if (options.time) {
    const now = new Date().toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "numeric",
      minute: "2-digit",
    });
    reply = reply.replace("{time}", now);
  }
  if (salam) reply = `${c.talk.salamBack} ${reply}`;

  const call = { label: translations[lang].callNow, href: `tel:${site.calls[0].tel}` };
  if (options.topic) return { ...buildAnswer(options.topic, lang), greet: reply, talk: true };
  return {
    talk: true,
    text: reply,
    ...((options.call || options.report) && { links: [call] }),
    ...(options.report && { report: true }),
    ...(options.wa && { wa: true }),
    ...(options.waCall && { waCall: true }),
  };
}

// Spellings people type for the covered areas, in the order of coverage.areas
const AREA_ALIASES = [
  ["matidali", "matidaly"],
  ["joypur para", "joypurpara", "joypur", "জয়পুর"],
  ["bscic", "bisik", "বিসিক"],
  ["mogleshpur", "mogalespur"],
  ["college bot tola", "bottola", "বটতলা"],
  ["phulbari", "fulbari"],
  ["shibbati", "shibbari"],
  ["katnarpara", "katnar"],
  ["atapara", "ata para"],
];

// Nothing but symbols or numbers, or one word over and over, isn't a question
function isNoise(raw, words) {
  if (!/\p{L}/u.test(raw)) return true;
  return words.length >= 3 && new Set(words).size <= words.length / 3;
}

// Held-down keys and keyboard mashing. Checked only when nothing else matched,
// so "নেট নাইইইই" is still read as a complaint.
const isMash = (text) =>
  /(\p{L}|\p{M})\1{3,}|asdf|sdfg|dfgh|fghj|hjkl|qwer|zxcv|[bcdfghjklmnpqrstvwxz]{5,}|[\u0995-\u09B9]{6,}/u.test(text);

// "line কেমনে নিব", "net ta kivabe nibo": a word for the line with a word for
// taking it, unless it is turned down ("নিব না")
const LINE_WORDS = ["লাইন", "line", "নেট", "net", "ইন্টারনেট", "internet", "ওয়াইফাই", "wifi", "কানেকশন", "connection", "সংযোগ", "ব্রডব্যান্ড", "broadband"].map(normalize);
const TAKE_WORDS = new Set(
  "নিব নিবো নেব নেবো নিতে নিমু নিবেন নেবেন লাগাব লাগাবো লাগাতে লাগামু লাগাবেন লাগবে পাব পাবো lagbe nibo nib nebo nite nimu niben neben lagabo lagate lagamu pabo get take apply"
    .split(" ")
    .map(normalize)
);
const wantsLine = (words) =>
  words.some((w) => LINE_WORDS.some((l) => w.startsWith(l))) &&
  words.some((w, i) => TAKE_WORDS.has(w) && !["না", "na"].includes(words[i + 1]));

// Asking about money rather than about the steps
const asksCost = (words) =>
  words.some((w) => ["টাকা", "কত", "koto", "চার্জ", "charge", "cost", "price", "দাম", "খরচ", "fee", "much"].some((k) => w.startsWith(normalize(k))));

// Asking for someone to come over: "বাসায় আসো", "লোক পাঠান". Whole words only,
// so "বাসায় নেট আসতেছে না" stays a complaint.
const HOME_WORDS = new Set("বাসায় বাসাতে বাসা বাড়িতে বাড়ি বাড়ীতে বাড়ী এখানে basay basai basate basa barite bari ekhane".split(" ").map(normalize));
const COME_WORDS = new Set(
  "আসো আসেন আসুন আসবেন আসবা আসতে আসিয়েন আইসো আইসেন পাঠান পাঠাও পাঠাবেন পাঠায়েন aso asho asen ashen asun ashun asben ashben aste ashte aisen pathan pathao pathaben"
    .split(" ")
    .map(normalize)
);
const VISIT_PHRASES = ["লোক পাঠান", "লোক পাঠাও", "লোক পাঠাবেন", "টেকনিশিয়ান পাঠান", "টেকনিশিয়ান পাঠাও", "lok pathan", "lok pathao", "technician pathan", "send someone", "send a technician", "send technician", "come to my", "come to our", "come home", "visit my"];
const NO_NEED = new RegExp("(হবে|লাগবে|দরকার|hobe|lagbe|dorkar) (না|নাই|na|nai)( |$)".normalize("NFC"));
const wantsVisit = (text, words) =>
  !NO_NEED.test(text) &&
  (VISIT_PHRASES.some((p) => has(text, words, p)) || (words.some((w) => HOME_WORDS.has(w)) && words.some((w) => COME_WORDS.has(w))));

// "Can you help me?" and nothing more: ask what they need. A message that says
// what it is about ("help me, net nai") is answered on that instead.
const HELP_WORDS = new Set("help হেল্প সাহায্য সহায়তা সহযোগিতা sahajjo shahajjo".split(" ").map(normalize));
const HELP_ASK = new Set([
  ...FILLERS,
  ...HELP_WORDS,
  ..."can could would will you u i me my we us need needed some a an little want with do একটা একটি আমাকে আমার আমাদের লাগবে দরকার চাই করেন কর করো করুন করবেন করবে করবা করতে পারবেন পারবে পারবা পারেন দিবেন দেন প্লিজ ekta amake amar lagbe dorkar chai koren koro korun korben korbe korba korte parben parbe parba paren diben den"
    .split(" ")
    .map(normalize),
]);
function asksForHelp(text) {
  const words = ` ${relax(text)} `.replace(SALAM, " ").split(" ").filter(Boolean);
  return words.some((w) => HELP_WORDS.has(w)) && words.every((w) => HELP_ASK.has(w));
}

// "টাকা দিয়েছি, এখন কি করব?" is about what comes after paying, not how to pay
const MONEY = ["বিকাশ", "bkash", "bikash", "নগদ", "nagad", "রকেট", "টাকা", "বিল", "bill", "পেমেন্ট", "payment", "চার্জ"].map(normalize);
const PAID = new Set(
  "দিয়েছি দিছি দিসি দিলাম দিয়েছিলাম পাঠিয়েছি পাঠাইছি পাঠাইসি পাঠালাম করেছি করছি করসি করলাম disi diyechi diechi diyesi dilam pathaisi pathiyechi pathalam korsi korechi korlam paid sent done"
    .split(" ")
    .map(normalize)
);
const AFTER_PAY = ["দেওয়ার পর", "দেয়ার পর", "করার পর", "পাঠানোর পর", "dewar por", "deyar por", "korar por", "after payment", "after paying"];
const MONEY_GONE = ["টাকা কেটে", "টাকা কাটছে", "taka kete", "পেমেন্ট দেখাচ্ছে না", "payment dekhacche na"];
const NOT_ON = ["পাইনি", "পাই নাই", "পাইনাই", "পাচ্ছি না", "আসেনি", "আসে নাই", "আসছে না", "হয়নি", "হয় নাই", "হচ্ছে না", "চলছে না", "নাই", "নেই", "বন্ধ", "pai nai", "painai", "paini", "pacchi na", "ase nai", "aseni", "asche na", "hoy nai", "hoyni", "hoi nai", "cholche na", "bondho", "still off", "not working", "no line", "no internet"];
function afterPayment(text, words) {
  const gone = MONEY_GONE.some((k) => has(text, words, k));
  const money = words.some((w) => w === "paid" || MONEY.some((m) => w.startsWith(m))); // "i paid" needs no other word
  const paid = words.some((w) => PAID.has(w)) || AFTER_PAY.some((k) => has(text, words, k));
  if (!gone && !(money && paid)) return null;
  return gone || NOT_ON.some((k) => has(text, words, k)) ? "notOn" : "paid";
}

// "NR Tech ke?", "who is the owner": a message only about who the company is.
// "NR Tech er package koto" or "বাড়ির মালিক লাইন দিতে দেয় না" has other words in
// it, so neither counts.
const COMPANY = new RegExp(
  " (nr ?tech(?: wifi zone)?|ena ?tech|ener ?tech|এন ?আর ?টেক(?: ওয়াইফাই জোন)?|এনার ?টেক|your company|company|yourself|কোম্পানি|apnara|apnader|tomra|আপনারা|আপনাদের|তোমরা)(?:ের|র)?(?= )".normalize("NFC"),
  "g"
);
const OWNER = new RegExp(" (owner|malik|boss ke|founder|proprietor|মালিক|প্রতিষ্ঠাতা)(?:ের|র)?(?= )".normalize("NFC"), "g");
const COMPANY_ASK = new Set(
  "ke কে ki কি কী k kara কারা who what is are was about on সম্পর্কে সম্বন্ধে somporke somporko bolen bolun বলেন বলুন বলো jante জানতে চাই chai পরিচয় porichoy bio intro details info tell me us করেন করো koren do does you u the a an er এর কিছু kichu amake আমাকে ekta একটা of your apnar tomar আপনার তোমার name nam নাম কার kar number নাম্বার den din dao দিন দেন দাও"
    .split(" ")
    .map(normalize)
);
function asksAboutCompany(text) {
  const padded = ` ${text} `.replace(SALAM, " ");
  const rest = padded.replace(COMPANY, " ").replace(OWNER, " ");
  return rest !== padded && rest.split(" ").every((w) => !w || COMPANY_ASK.has(w) || FILLERS.has(w));
}

// Love and relationship messages. English words are matched whole, so "premium"
// is not "prem"; a message that also mentions the service is left alone, so
// "বিয়ে বাড়িতে হটস্পট" stays a question about hotspots.
const ROMANCE = ["প্রেম", "ভালোবাস", "ভালবাস", "bhalobas", "valobas", "bhalobash", "valobash", "love you", "love u", "লাভ ইউ", "রিলেশন", "গার্লফ্রেন্ড", "বয়ফ্রেন্ড", "girlfriend", "boyfriend", "ক্রাশ", "বিয়ে", "প্রপোজ", "চুমু", "date me", "তোমাকে পছন্দ", "tomake pochondo", "are you single"];
const ROMANCE_WHOLE = new Set("prem premik premika crush gf bf biye marry dating propose kiss relation relationship".split(" "));
const BREAKUP = ["ব্রেকআপ", "ব্রেক আপ", "breakup", "break up", "ছ্যাকা", "chyaka", "chaka khaisi"];
const SERVICE_WORDS = [...LINE_WORDS, ..."প্যাকেজ package বিল bill হটস্পট hotspot রাউটার router টিভি গেম game".split(" ").map(normalize)];
function romance(text, words) {
  if (words.some((w) => SERVICE_WORDS.some((s) => w.startsWith(s)))) return null;
  if (BREAKUP.some((k) => has(text, words, k))) return "breakup";
  return words.some((w) => ROMANCE_WHOLE.has(w)) || ROMANCE.some((k) => has(text, words, k)) ? "romance" : null;
}

// The first router question whose every group of words appears
const routerHelp = (text, words) =>
  ROUTER_HELP.find(
    (help) => help.need.every((group) => group.some((k) => has(text, words, k))) && !help.not?.some((k) => has(text, words, k))
  );

// One bullet per sentence, so a longer FAQ answer is easy to scan
function points(answer) {
  const items = answer.replace(/([।?!.])\s+/g, "$1\n").split("\n");
  return items.length > 1 ? { items } : { text: answer };
}

const money = (lang, price) => (lang === "bn" ? `${num(price, lang)} টাকা` : `${price} tk`);

function planAnswer(lang, p) {
  const t = translations[lang];
  return {
    title: lang === "bn" ? `${p.nameBn} প্যাকেজ` : `${p.nameEn} plan`,
    items: [
      `${num(p.speed, lang)} Mbps ${lang === "bn" ? "স্পিড" : "speed"}`,
      lang === "bn" ? `মাসে ${money(lang, p.price)}` : `${money(lang, p.price)} a month`,
      t.pkg.freeMinutes(num(p.freeMinutes, lang)),
      ...p.perks.map((k) => t.perks[k]),
    ],
  };
}

function priceList(lang) {
  const t = translations[lang];
  return {
    title: t.homePackages.title,
    items: homePackages.map((p) => ({
      label: `${lang === "bn" ? p.nameBn : p.nameEn} · ${num(p.speed, lang)} Mbps`,
      value: money(lang, p.price),
    })),
    note: t.packagesPage.homeNote,
  };
}

function hotspotList(lang) {
  const t = translations[lang];
  return {
    title: t.packagesPage.tabHotspot,
    items: hotspotPackages.map((p) => ({ label: lang === "bn" ? p.nameBn : p.nameEn, value: money(lang, p.price) })),
  };
}

function buildAnswer(topic, lang) {
  const t = translations[lang];
  const bn = lang === "bn";
  const faq = getFaqs(lang).map((f) => f.a);
  const allPackages = { label: t.hero.cta2, href: "/packages" };
  const call = { label: t.callNow, href: `tel:${site.calls[0].tel}` };
  const service = (i) => ({ title: t.services.items[i].title, ...points(t.services.items[i].desc) });

  switch (topic) {
    case "prices":
      return { ...priceList(lang), links: [allPackages] };
    case "about": {
      const row = (label, value) => ({ label, value });
      return {
        text: t.footer.about,
        items: [
          row(bn ? "মালিক" : "Owner", bn ? site.owner.bn : site.owner.en),
          row(bn ? "ঠিকানা" : "Address", t.contact.addressDesc),
          ...site.calls.map((c) => row(bn ? "ফোন" : "Phone", num(c.display, lang))),
          row(bn ? "ইমেইল" : "Email", site.email),
        ],
        links: [call, { label: t.contact.viewMap, href: site.mapUrl }],
      };
    }
    case "newLine":
      return { ...points(faq[1]), links: [call] };
    case "getLine":
      return {
        title: t.steps.title,
        items: t.steps.items.map((s) => `${s.title}: ${s.desc}`),
        ordered: true,
        note: points(faq[1]).items[0], // the installation charge
        links: [call],
        wa: true,
      };
    case "howLong":
      return { ...points(faq[2]), links: [call] };
    case "areas":
      return { title: t.coverage.title, items: t.coverage.areas, columns: true, note: t.coverage.notListed, links: [call] };
    case "pay":
      return { title: `${t.pay.numberLabel}: ${site.bkash}`, items: t.pay.steps, ordered: true, note: t.pay.other };
    case "contract":
      return points(faq[5]);
    case "gaming":
      return { ...points(faq[6]), links: [allPackages] };
    case "bdix":
      return points(faq[7]);
    case "ftp":
      return service(2);
    case "tv":
      return service(3);
    case "hotspot":
      return { ...hotspotList(lang), links: [allPackages] };
    case "minutes":
      return {
        title: t.why.items[4].title,
        items: homePackages.map((p) => ({
          label: `${bn ? p.nameBn : p.nameEn} · ${num(p.speed, lang)} Mbps`,
          value: bn ? `${num(p.freeMinutes, lang)} মিনিট` : `${p.freeMinutes} min`,
        })),
        links: [allPackages],
      };
    case "problem":
    case "slow": {
      const fix = FIX[topic === "slow" ? "slow" : "down"][lang];
      return {
        report: true, // the chat adds a WhatsApp button that carries the complaint
        title: t.chat.reportTitle,
        text: fix.intro,
        items: fix.steps,
        ordered: true,
        note: `${t.chat.reportText} ${bn ? "ফোন" : "Phone"}: ${site.calls.map((c) => num(c.display, lang)).join(", ")}`,
        links: [call],
      };
    }
    case "cheapest":
      return { ...planAnswer(lang, homePackages[0]), note: t.services.items[1].desc, links: [allPackages] };
    case "fastest":
      return { ...planAnswer(lang, homePackages[homePackages.length - 1]), links: [allPackages] };
    case "recommend": {
      const row = (label, p) => ({ label, value: `${money(lang, p.price)} · ${num(p.speed, lang)} Mbps` });
      const r = t.chat.recommend;
      return {
        title: r.title,
        items: [
          row(r.budget, homePackages[0]),
          row(r.popular, homePackages.find((p) => p.badge === "popular")),
          row(r.gaming, homePackages.find((p) => p.id === "p4")),
          row(r.fast, homePackages[homePackages.length - 1]),
        ],
        links: [allPackages],
      };
    }
    case "unlimited":
      return { text: t.chat.unlimitedText, links: [allPackages] };
    case "fiber":
      return { title: t.why.items[2].title, ...points(t.why.items[2].desc) };
    case "supportHours":
      return { title: t.why.items[3].title, ...points(t.why.items[3].desc), links: [call] };
    case "router":
      return { text: t.chat.routerText, links: [call] };
    case "contact":
      return {
        items: [
          ...site.calls.map((c) => ({ label: bn ? "ফোন" : "Phone", value: num(c.display, lang) })),
          { label: "WhatsApp", value: num(site.whatsapp.display, lang) },
          { label: bn ? "ইমেইল" : "Email", value: site.email },
        ],
        links: [call],
      };
    case "office":
      return {
        title: t.contact.addressTitle,
        text: t.contact.addressDesc,
        links: [{ label: t.contact.viewMap, href: site.mapUrl }],
      };
    case "selfCare":
      return { text: t.chat.selfCareText, links: [{ label: t.selfCare, href: site.selfCare }] };
    case "services":
      return {
        title: t.services.title,
        items: t.services.items.map((item) => item.title),
        links: [{ label: t.nav.services, href: "/services" }],
      };
    default:
      return null;
  }
}

// Bangla script gets a Bangla answer and a plain English sentence an English one.
// Anything else (mostly Banglish) follows the site language.
export function answerLang(question, siteLang) {
  if (/[\u0980-\u09FF]/.test(question)) return "bn";
  const english = /\b(what|how|who|do|does|is|are|can|you|your|the|have|which|where|when|there|much|need|want|thank|thanks|good|am|im)\b/i;
  return english.test(question) ? "en" : siteLang;
}

// Returns { lang, title?, text?, items?, note?, links?, report?, suggest? }, or
// null when the site content has no answer. An item is a string or a { label, value } row.
export function findAnswer(question, siteLang) {
  const lang = answerLang(question, siteLang);
  const text = normalize(question);
  const words = text.split(" ").filter(Boolean);
  const c = translations[lang].chat;

  if (CRISIS.some((k) => has(text, words, k))) {
    return { lang, talk: true, text: c.crisis, links: [{ label: c.emergency, href: "tel:999" }] };
  }

  // Never repeat or forward a rude word. If there is a real question around it,
  // answer that with a polite reminder; otherwise just ask for polite words.
  if (words.some(isRude)) {
    const rest = words.filter((w) => !isRude(w)).join(" ");
    const answer = rest ? findAnswer(rest, siteLang) : null;
    if (answer && !answer.suggest) {
      const polite = translations[answer.lang].chat.keepPolite;
      return { ...answer, rude: true, greet: [polite, answer.greet].filter(Boolean).join(" "), clean: rest };
    }
    return { lang, talk: true, rude: true, text: c.rude, suggest: true };
  }

  if (wantsVisit(text, words)) {
    return { lang, text: c.visit, wa: true, links: [{ label: translations[lang].callNow, href: `tel:${site.calls[0].tel}` }] };
  }

  const paid = afterPayment(text, words);
  if (paid) {
    const p = translations[lang].chat.paid;
    return {
      lang,
      title: paid === "notOn" ? p.notOnTitle : p.title,
      items: p.steps,
      ordered: true,
      note: `${p.note} ${site.calls.map((call) => num(call.display, lang)).join(", ")}`,
      links: [{ label: translations[lang].callNow, href: `tel:${site.calls[0].tel}` }],
      // a line that is still off goes out as a complaint
      ...(paid === "notOn" ? { report: true } : { wa: true }),
    };
  }

  if (asksAboutCompany(text)) return { lang, ...buildAnswer("about", lang) };

  if (asksForHelp(text)) return { lang, text: c.askHelp, suggest: true };

  const talk = smallTalk(text);
  if (talk) return { lang, ...talkAnswer(talk, lang) };

  const love = romance(text, words);
  if (love) return { lang, text: c[love] };

  const unclear = { lang, text: c.unclear, suggest: true };
  if (/\p{Extended_Pictographic}/u.test(question) && !/\p{L}/u.test(question)) return { lang, text: c.emoji };
  // Before the noise check, so a typed router address like 192.168.0.1 counts
  const help = routerHelp(text, words);
  if (help) {
    return { lang, ...help[lang], ...(help.report && { report: true }), links: [{ label: translations[lang].callNow, href: `tel:${site.calls[0].tel}` }] };
  }

  if (isNoise(question, words)) return unclear;

  let best = null;
  let bestScore = 0;
  for (const [topic, groups] of Object.entries(TOPICS)) {
    let score = 0;
    for (const [weight, keywords] of groups) {
      score += weight * keywords.filter((k) => has(text, words, k)).length;
    }
    if (score > bestScore) [best, bestScore] = [topic, score];
  }

  if (wantsLine(words) && [null, "newLine", "areas", "office", "services"].includes(best)) {
    [best, bestScore] = ["newLine", Math.max(bestScore, 4)];
  }

  // A named area beats the general list
  const names = translations.bn.coverage.areas;
  const area = names.findIndex((bnName, i) =>
    [bnName, translations.en.coverage.areas[i], ...AREA_ALIASES[i]].some((a) => has(text, words, a))
  );
  if (area >= 0 && (!best || ["areas", "newLine", "office"].includes(best))) {
    const name = translations[lang].coverage.areas[area];
    return {
      lang,
      text:
        lang === "bn"
          ? `হ্যাঁ, ${name} এলাকায় আমাদের লাইন আছে। নতুন লাইন নিতে কল দিন।`
          : `Yes, we have a line in ${name}. Call us to get connected.`,
      links: [{ label: translations[lang].callNow, href: `tel:${site.calls[0].tel}` }],
    };
  }

  // A speed or a price that matches one plan gets that plan's details
  if (!best || ["prices", "gaming", "recommend"].includes(best)) {
    const speed = text.match(/(\d+) ?(?:mbps|mb|এমবিপিএস|এমবি)/);
    const price = text.match(/(\d+) ?(?:টাকা|taka|tk)/);
    const plan =
      (speed && homePackages.find((p) => p.speed === Number(speed[1]))) ||
      (price && homePackages.find((p) => p.price === Number(price[1])));
    if (plan) return { lang, ...planAnswer(lang, plan), links: [{ label: translations[lang].hero.cta2, href: "/packages" }] };
    if (price && hotspotPackages.some((p) => p.price === Number(price[1]))) return { lang, ...buildAnswer("hotspot", lang) };
  }

  if (bestScore >= 2) {
    const topic = best === "newLine" && !asksCost(words) ? "getLine" : best;
    return { lang, ...buildAnswer(topic, lang) };
  }

  // A question about money with nothing more specific is about the plans
  if (words.some((w) => w.startsWith("টাকা"))) return { lang, ...buildAnswer("prices", lang) };
  return isMash(text) ? unclear : null;
}
