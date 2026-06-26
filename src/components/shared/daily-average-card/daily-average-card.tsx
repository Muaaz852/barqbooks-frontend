import React from "react";
import { Progress } from "@mantine/core";

type CardProps = {
  data: {
    title: string;
    amount: number;
    icon: React.ReactNode;
    progressValue: number;
    progressColor: string;
  };
};

const DailyAverageCard = ({ data }: CardProps) => {
  return (
    <div className="tw-bg-barqbooks-white tw-rounded-[12px] tw-p-6 tw-w-[18rem] tw-shadow-sm">
      <div className="tw-flex tw-justify-between tw-items-center">
        <p className="tw-text-barqbooks-secondary-extraDark tw-text-[29px] tw-font-semibold">
          Pkr {data.amount}
        </p>
        <span className="tw-text-barqbooks-danger tw-text-[20px] tw-cursor-pointer">
          {data.icon}
        </span>
      </div>

      <p className="tw-text-[14px] tw-text-barqbooks-secondary-color">
        {data.title}
      </p>
      <div className="tw-flex tw-items-end tw-justify-between tw-gap-4">
        <div className="tw-flex-grow">
          <Progress
            className=" tw-mt-8 tw-mb-2 tw-w-f"
            size="xs"
            value={data.progressValue}
            color={data.progressColor}
          />
        </div>
        <p className="tw-text-[14px] tw-text-barqbooks-secondary-color">
          {data.progressValue}%
        </p>
      </div>
    </div>
  );
};

export default DailyAverageCard;
