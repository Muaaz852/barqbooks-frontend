"use client";

import { Area, AreaChart } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import theme from "@/constants/theme";
import { ChartMenu } from "@/components/shared/chart-menu/chart-menu";

const chartData = [
  { month: "January", revenue: 186 },
  { month: "February", revenue: 305 },
  { month: "March", revenue: 237 },
  { month: "April", revenue: 73 },
  { month: "May", revenue: 209 },
  { month: "June", revenue: 214 },
  { month: "March", revenue: 237 },
  { month: "April", revenue: 73 },
  { month: "May", revenue: 209 },
  { month: "June", revenue: 214 },
  { month: "March", revenue: 237 },
  { month: "April", revenue: 73 },
  { month: "May", revenue: 209 },
  { month: "June", revenue: 214 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function RevenueGraphCard() {
  return (
    <Card className="tw-w-full tw-max-w-[345px] tw-max-h-[370px] tw-flex tw-flex-col tw-p-[24px] tw-gap-[24px]">
      <div className="tw-flex tw-justify-between tw-items-center">
        <h1 className="tw-text-[16px] tw-font-[600]">Revenue</h1>
        <ChartMenu />
      </div>
      <div className="tw-flex tw-flex-col">
        <h1 className="tw-text-[30px] tw-font-[700]">$165,750.23</h1>
        <span className="tw-text-barqbooks-secondary-lightDark tw-text-[13px] tw-font-[400]">
          Got from 262 Invoice
        </span>
      </div>
      <CardContent className="tw-px-0 tw-py-0 tw-m-0 tw-h-full  ">
        <ChartContainer config={chartConfig} className="tw-m-0">
          <AreaChart accessibilityLayer data={chartData}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Area
              dataKey="revenue"
              type="linear"
              fill={theme.secondary.extraGray}
              stroke={theme.primary.default}
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
