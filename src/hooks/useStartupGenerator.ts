import { useMemo } from "react";

import startups from "../data/startups.json";

interface FounderData {
  interest: string;
}

export const useStartupGenerator = (
  founder: FounderData
) => {

  const startup =
    useMemo(() => {

      const filtered =
        startups.find(
          (item: any) =>
            item.industry
              .toLowerCase()
              .includes(
                founder.interest
                  .toLowerCase()
              )
        );

      return (
        filtered || startups[0]
      );

    }, [founder]);

  return startup;
};