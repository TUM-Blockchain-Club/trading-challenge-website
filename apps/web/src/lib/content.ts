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
  { label: "Rankings", value: "PnL + risk" },
  { label: "Finale", value: "Live stage" },
] as const;

export const tracks = [
  {
    code: "CRY",
    title: "Crypto markets",
    description:
      "Build a thesis, execute it with simulated capital, and show how your process holds up when the market moves.",
    status: "Scope TBA",
  },
  {
    code: "SYS",
    title: "Systematic strategies",
    description:
      "Translate a repeatable idea into disciplined decisions. The final format and supported tooling are still being finalized.",
    status: "Format TBA",
  },
  {
    code: "MUL",
    title: "Multi-asset",
    description:
      "Explore how ideas transfer across markets while keeping position sizing, risk, and reasoning visible.",
    status: "Markets TBA",
  },
] as const;

export const scoring = [
  {
    metric: "PnL",
    title: "Absolute performance",
    description: "How effectively did the strategy grow its simulated starting capital?",
  },
  {
    metric: "Risk",
    title: "Risk-adjusted return",
    description: "How much return did the strategy earn for the volatility it accepted?",
  },
  {
    metric: "Thesis",
    title: "Strategy reasoning",
    description: "Finalists explain what they traded, why it worked, and what they learned.",
  },
] as const;

export const timeline = [
  { phase: "Register", detail: "Build your profile and choose a challenge route.", state: "Date TBA" },
  { phase: "Compete", detail: "Trade with equal simulated capital during the online round.", state: "Duration TBA" },
  { phase: "Qualify", detail: "Top performers across both rankings advance.", state: "Criteria TBA" },
  { phase: "Defend", detail: "Present your strategy and reasoning live at the finale.", state: "Conference stage" },
] as const;

export const faqs = [
  {
    question: "Is this real-money trading?",
    answer: "No. The challenge uses simulated capital so participants can compete on a comparable starting point without putting personal funds at risk.",
  },
  {
    question: "Who can participate?",
    answer: "Final eligibility, geography, and team-size rules are still being confirmed. Join the interest list to receive the published rules first.",
  },
  {
    question: "Which markets and platform will be used?",
    answer: "The final market scope and platform provider are not confirmed yet. The competition format will be published before registration opens.",
  },
  {
    question: "How are winners selected?",
    answer: "The current concept combines absolute performance, risk-adjusted performance, and a live strategy explanation. Exact formulas and judging criteria remain TBA.",
  },
] as const;
