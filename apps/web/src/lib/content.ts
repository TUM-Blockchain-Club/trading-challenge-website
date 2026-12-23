export const organizerName = "TUM Blockchain";
export const notificationLabel = "Get notified";
export const notificationHref = "https://trading.tum-blockchain.com/#newsletter";

export const challengeIntro =
  "Trade with virtual capital for 21 days. Compete for the highest return and the best Sharpe ratio.";

export const finaleIntro =
  "Finalists explain their trades and the risks they took at the TUM Audimax.";

export const clubLinks = {
  website: "https://www.tum-blockchain.com/",
  privacy: "https://drive.google.com/file/d/1TcXdGF5jARyVKreqJ4ht3Q2ICGOEuyPt/view",
  newsletter: "https://www.tum-blockchain.com/#newsletter",
  partnership: "mailto:trading@tum-blockchain.com?subject=Trading%20Challenge%202027%20partnership%20inquiry",
  imprint: "https://www.tum-blockchain.com/imprint",
} as const;

export const navigation = [
  { label: "Format", href: "#format" },
  { label: "Scoring", href: "#scoring" },
  { label: "Prizes", href: "#prizes" },
  { label: "Venue", href: "#venue" },
  { label: "FAQ", href: "#faq" },
] as const;

export const participants = [
  { code: "01", title: "Student traders", description: "Test a market view over three weeks. Track what you traded and why." },
  { code: "02", title: "Quant societies", description: "Compare strategies under the same conditions and discuss the risks behind the returns." },
  { code: "03", title: "University communities", description: "Finance clubs and professors can bring the challenge to their students and follow the rankings together." },
] as const;

export const scoring = [
  {
    metric: "Return",
    description: "Momentum finished 3.6 percentage points ahead on return, despite trailing Steady on day 11.",
  },
  {
    metric: "Sharpe",
    description: "Steady earned less overall. Its smaller daily swings gave it more excess return per unit of risk.",
  },
] as const;

export const timeline = [
  { phase: notificationLabel, detail: "Get an email when registration opens.", state: "Opening TBA", href: notificationHref },
  { phase: "Trade online", detail: "Start with the same virtual capital as everyone else. Follow both rankings.", state: "March 1–21, 2027", preview: "trading" },
  { phase: "Review", detail: "Organizers check the rankings and contact finalists.", state: "After March 21", href: "#scoring" },
  { phase: "Meet in Munich", detail: finaleIntro, state: "April 3, 2027", date: "2027-04-03", preview: "finale" },
] as const;

export const faqs = [
  { question: "Do I need to deposit money?", answer: "Trading uses virtual capital. Everyone starts from the same amount." },
  { question: "Can I register now?", answer: "Registration hasn’t opened yet. We’ll publish the entry link here. Joining the newsletter only signs you up for updates." },
  { question: "Who is the challenge for?", answer: "Outreach focuses on university finance clubs and trading societies across Europe. We haven’t published the entry rules yet." },
  { question: "Which markets can I trade?", answer: "We haven’t announced which markets you can trade." },
  { question: "Where is the finale?", answer: "The finale takes place at the TUM Audimax in Munich on April 3, 2027." },
] as const;
