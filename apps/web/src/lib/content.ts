export const clubLinks = {
  website: "https://www.tum-blockchain.com/",
  imprint: "https://www.tum-blockchain.com/imprint",
} as const;

export const navigation = [
  { label: "Schedule", href: "#format" },
  { label: "Rankings", href: "#scoring" },
  { label: "Prizes", href: "#prizes" },
] as const;

export const scoring = [
  { title: "Highest absolute return", description: "The largest percentage gain in portfolio value wins." },
  { title: "Best Sharpe ratio", description: "The highest excess return per unit of volatility wins." },
] as const;
