"use client";

import { Card } from "@/components/ui/card";
import theme from "@/constants/theme";

interface MostSoldItemsGraphProps {
  barColor?: string;
  trackColor?: string;
  data: {
    label: string;
    value: number;
  }[];
}

const MostSoldItemsGraph = ({
  barColor = theme.primary.default,
  trackColor = theme.secondary.lightGray,
  data,
}: MostSoldItemsGraphProps) => {
  return (
    <Card className="tw-w-full tw-max-w-[345px] tw-max-h-[535px] tw-flex tw-flex-col tw-p-[24px] tw-gap-[24px] tw-border tw-to-barqbooks-white">
      <h1 className="tw-text-barqbooks-secondary-fullDark tw-text-[20px] tw-font-semibold">
        Most Sold Items
      </h1>
      {data.map((item: { label: string; value: number }) => (
        <div className="tw-flex tw-flex-col tw-space-y-2" key={item.label}>
          <div className="tw-flex tw-justify-between tw-font-[500] tw-text-[14px]">
            <span className="">{item.label}</span>
            <span className="">{item.value}%</span>
          </div>
          <div
            className={`tw-w-[100%] tw-relative tw-inset-0 tw-rounded-[9.5px] tw-h-[8.5px]`}
            style={{ backgroundColor: trackColor }}
          >
            <div
              className={`tw-absolute tw-top-0 tw-left-0 tw-h-full tw-rounded-[9.5px]`}
              style={{
                width: `${item.value}%`,
                backgroundColor: barColor,
              }}
            ></div>
          </div>
        </div>
      ))}
    </Card>
  );
};

export default MostSoldItemsGraph;
