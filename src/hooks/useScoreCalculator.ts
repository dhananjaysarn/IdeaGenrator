import { useMemo } from "react";

interface ScoreProps {
  budget: string;
  skill: string;
}

export const useScoreCalculator = ({
  budget,
  skill,
}: ScoreProps) => {

  const score = useMemo(() => {

    let total = 50;

    const budgetValue =
      Number(budget);

    if (
      budgetValue >= 50000
    ) {
      total += 15;
    }

    if (
      budgetValue >= 100000
    ) {
      total += 10;
    }

    if (
      skill
        .toLowerCase()
        .includes("react")
    ) {
      total += 10;
    }

    if (
      skill
        .toLowerCase()
        .includes("node")
    ) {
      total += 10;
    }

    if (
      skill
        .toLowerCase()
        .includes("mongodb")
    ) {
      total += 5;
    }

    return Math.min(
      total,
      100
    );

  }, [budget, skill]);

  return score;
};