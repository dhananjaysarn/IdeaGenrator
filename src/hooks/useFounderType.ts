import { useMemo } from "react";

export const useFounderType = (
  skill: string
) => {

  const founderType = useMemo(() => {

    const skills =
      skill.toLowerCase();

    if (
      skills.includes("react") ||
      skills.includes("node") ||
      skills.includes("python") ||
      skills.includes("java")
    ) {
      return "Technical Builder";
    }

    if (
      skills.includes("marketing")
    ) {
      return "Growth Hacker";
    }

    if (
      skills.includes("sales")
    ) {
      return "Business Strategist";
    }

    return "Visionary Founder";

  }, [skill]);

  return founderType;
};