export const courses = [
  {
    number: "01",
    moduleLabel: "Module - I",
    courseSummary: "Foundation Course",
    title: "Fundamental & Technical Insights to Build Portfolio",
    image: "/course-fundamentals.jpg",
  },
  {
    number: "02",
    moduleLabel: "Module - II",
    courseSummary: "Advance Course",
    title: "A Complete Guide to Stock Market",
    image: "/course-complete-guide.jpg",
  },
  {
    number: "03",
    moduleLabel: "Module - III",
    courseSummary: "BE EXPERT IN DERIVATIVES (F&O)",
    title: "Advanced Equity, Commodity & Forex",
    image: "/course-advanced-markets.jpg",
  },
] as const;

export type Course = (typeof courses)[number];

export const nismModules = [
  "Capital Market Dealers Module",
  "Derivative Market Dealers Module",
  "Equity Research Certification Course",
  "Financial Market Beginners Module",
  "Fundamental Analysis Module",
  "Investment Analysis and Portfolio Management",
  "Mutual Funds Beginners Module",
  "Option Trading Strategies Module",
  "Technical Analysis Certification Module",
] as const;

export const marketIndices = [
  { name: "NIFTY 50", value: "24,415.25", change: "+142.65 (+0.59%)" },
  { name: "SENSEX", value: "80,220.12", change: "+504.21 (+0.63%)" },
  { name: "BANK NIFTY", value: "52,376.40", change: "+321.75 (+0.62%)" },
] as const;

export const navigationLinks = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Courses", "#courses"],
  ["Why Us", "#approach"],
  ["Gallery", "#stories"],
  ["Contact", "#enquire"],
] as const;

export const contactDetails = {
  primaryPhone: "+91 91555 18117",
  primaryPhoneHref: "tel:+919155518117",
  secondaryPhone: "+91 91555 96117",
  secondaryPhoneHref: "tel:+919155596117",
  tertiaryPhone: "0651-4104807",
  tertiaryPhoneHref: "tel:06514104807",
  email: "marketmantraworbit@gmail.com",
  emailHref: "mailto:marketmantraworbit@gmail.com",
  location: "Ranchi, Jharkhand, India",
  locationHref: "https://www.google.com/maps?q=23.38169288635254,85.42160034179688&z=17&hl=en",
} as const;
