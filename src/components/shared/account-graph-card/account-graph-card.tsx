"use client";
import { FaCaretUp } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { Bar, BarChart } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import theme from "@/constants/theme";
import { Box } from "@mantine/core";
import { ChartMenu } from "@/components/shared/chart-menu/chart-menu";

const chartData = [
  { month: "January", amount: 186 },
  { month: "February", amount: 305 },
  { month: "March", amount: 237 },
  { month: "April", amount: 73 },
  { month: "May", amount: 209 },
  { month: "June", amount: 214 },
  { month: "January", amount: 186 },
  { month: "February", amount: 505 },
  { month: "March", amount: 237 },
  { month: "April", amount: 73 },
  { month: "May", amount: 209 },
  { month: "June", amount: 214 },
];

const chartConfig = {
  amount: {
    label: "Amount",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function AccountGraphCard() {
  return (
    <Card className="tw-w-full tw-max-w-[345px] tw-max-h-[370px] tw-flex tw-flex-col tw-rounded-[11px] tw-p-[24px] tw-gap-[24px]">
      <div className="tw-flex tw-justify-between tw-items-center">
        <h1 className="tw-text-[16px] tw-font-[600]">Income Amounts</h1>
        <ChartMenu />
      </div>
      <CardContent className="tw-px-0 tw-py-0 tw-h-full">
        <ChartContainer
          config={chartConfig}
          className="tw-h-full tw-w-full tw-p-0 tw-m-0"
        >
          <BarChart accessibilityLayer data={chartData}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              dataKey="amount"
              fill={theme.primary.default}
              barSize={8}
              accentHeight={10}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <Box className="tw-flex tw-justify-between tw-items-center">
        <Box className="tw-flex tw-flex-col tw-items-start tw-justify-start tw-w-fit">
          <span className="tw-text-[13px] tw-font-[400] ">Target</span>
          <Box className="tw-flex tw-items-center tw-text-barqbooks-secondary-gray tw-gap-1">
            <FaCaretUp />
            <span className="">841</span>
          </Box>
        </Box>
        <Box className="tw-flex tw-flex-col tw-items-start tw-justify-start tw-w-fit">
          <span className="tw-text-[13px] tw-font-[400] ">Last week</span>
          <Box className="tw-flex tw-items-center tw-text-barqbooks-warning-extraLight tw-gap-1">
            <FaCaretDown />
            <span className="">234</span>
          </Box>
        </Box>
        <Box className="tw-flex tw-flex-col tw-items-start tw-justify-start tw-w-fit">
          <span className="tw-text-[13px] tw-font-[400] ">Last moonth</span>
          <Box className="tw-flex tw-items-center tw-text-barqbooks-secondary-gray tw-gap-1">
            <FaCaretUp />
            <span className="">3278</span>
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
