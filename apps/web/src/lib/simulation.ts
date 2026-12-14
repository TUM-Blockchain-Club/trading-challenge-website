// Daily closing values, starting from an index level of 100.
export const sampleCloses = [101.4, 102.2, 101.1, 103.6, 105.3, 104.7, 106.5, 105.1, 102.8, 103.5, 101.8, 104.3, 106.4, 105.6, 108.1, 110.2, 109.0, 107.7, 109.3, 111.5, 112.8];

const steadyCloses = [
  100.3, 101.2, 100.8, 101.5, 102.2, 102.1, 102.9, 103.8, 103.1, 103.9,
  104.7, 105.4, 105.1, 105.8, 106.6, 106.3, 107.1, 107.9, 107.5, 108.4, 109.2,
];

function example(name: string, closes: number[]) {
  // Illustrative daily Sharpe with a zero risk-free rate and sample deviation.
  const returns = closes.map((close, i) => close / (closes[i - 1] ?? 100) - 1);
  const mean = returns.reduce((sum, value) => sum + value, 0) / returns.length;
  const variance = returns.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (returns.length - 1);
  return {
    name,
    closes,
    Return: closes[closes.length - 1] - 100,
    Sharpe: mean / Math.sqrt(variance),
  };
}

export const portfolios = [
  example("Momentum", sampleCloses),
  example("Steady", steadyCloses),
];
