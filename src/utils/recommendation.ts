export const getFounderType = (
  skill: string
) => {
  skill = skill.toLowerCase();

  if (
    skill.includes("react") ||
    skill.includes("node") ||
    skill.includes("python")
  ) {
    return "Technical Builder";
  }

  if (
    skill.includes("marketing")
  ) {
    return "Growth Hacker";
  }

  if (
    skill.includes("sales")
  ) {
    return "Business Strategist";
  }

  return "Visionary Founder";
};

export const getStartupSuggestion = (
  interest: string
) => {
  const data: Record<
    string,
    string
  > = {
    technology:
      "AI SaaS Platform",

    education:
      "Online Learning Startup",

    healthcare:
      "Medical Appointment System",

    finance:
      "Personal Finance Tracker",

    gaming:
      "Gaming Community Platform",

    ecommerce:
      "Smart Marketplace",
  };

  return (
    data[
      interest.toLowerCase()
    ] || "Startup Studio"
  );
};