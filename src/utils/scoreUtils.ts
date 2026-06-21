export const calculateScore = (
  budget: string,
  skill: string
) => {
  let score = 50;

  const budgetNum = Number(budget);

  if (budgetNum > 100000) {
    score += 20;
  }

  if (
    skill.toLowerCase().includes("react")
  ) {
    score += 15;
  }

  if (
    skill.toLowerCase().includes("node")
  ) {
    score += 15;
  }

  return Math.min(score, 100);
};

export const getMarketDemand = () =>
  Math.floor(
    Math.random() * (95 - 75) + 75
  );

export const getCompetition = () =>
  Math.floor(
    Math.random() * (70 - 30) + 30
  );

export const getProfitability = () =>
  Math.floor(
    Math.random() * (98 - 80) + 80
  );