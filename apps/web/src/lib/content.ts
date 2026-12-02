export const clubLinks = {
  website: "https://www.tum-blockchain.com/",
  imprint: "https://www.tum-blockchain.com/imprint",
} as const;

export const navigation = [
  { label: "Format", href: "#format" },
  { label: "Scoring", href: "#scoring" },
  { label: "Prizes", href: "#prizes" },
  { label: "FAQ", href: "#faq" },
] as const;

export const heroFacts = [
  { label: "Capital", value: "Simulated" },
  { label: "Rankings", value: "Return + Sharpe" },
  { label: "Finale", value: "April 3 · Munich" },
] as const;

export const participants = [
  { code: "01", title: "Student traders", description: "Test a market view over three weeks. Keep a record of what you bought, when you changed course, and why." },
  { code: "02", title: "Quant societies", description: "Compare how different ideas perform under the same conditions, then discuss the risks behind the returns." },
  { code: "03", title: "University communities", description: "Finance clubs and professors can bring the challenge to their students and follow the rankings together." },
] as const;

export const scoring = [
  { metric: "Return", title: "Highest absolute return", description: "This ranking follows the percentage growth of each simulated portfolio over the trading period." },
  { metric: "Sharpe", title: "Best Sharpe ratio", description: "This ranking compares excess return with the variability of returns. A steadier portfolio can finish ahead of one with a larger gain." },
] as const;

export const timeline = [
  { phase: "Register", detail: "Entry rules and the registration link will appear here before trading begins.", state: "Opening TBA" },
  { phase: "Trade online", detail: "Build your portfolio with virtual capital on the club’s planned trading platform.", state: "March 1–21, 2027" },
  { phase: "Review", detail: "Organizers review the rankings and contact finalists before the Munich event.", state: "After March 21" },
  { phase: "Meet in Munich", detail: "Winners explain their strategies. The programme also plans for workshops, company stands and awards.", state: "April 3, 2027" },
] as const;

export const faqs = [
  { question: "Do I need to deposit money?", answer: "Trading uses virtual capital. Everyone starts from the same amount." },
  { question: "Who is the challenge for?", answer: "We aim to reach students and trading communities worldwide. The rulebook will set out eligibility and entry requirements before registration opens." },
  { question: "Which markets can I trade?", answer: "TUM Blockchain Club is developing the platform. The final asset list and market data provider are still to be confirmed." },
  { question: "Where is the finale?", answer: "The finale takes place in Munich on April 3, 2027. The planned venue is the TUM Audimax and foyer, with booking still pending." },
] as const;
