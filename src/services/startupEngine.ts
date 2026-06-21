import startups from "../data/startups.json";

export interface FounderProfile {
  age: string;
  skill: string;
  budget: string;
  interest: string;
}

export const generateStartup = (
  founder: FounderProfile
) => {
  const filtered = startups.filter(
    (startup: any) =>
      startup.industry
        .toLowerCase()
        .includes(
          founder.interest.toLowerCase()
        )
  );

  if (filtered.length > 0) {
    return filtered[0];
  }

  return startups[0];
};