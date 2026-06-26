"use client";

import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { ChartMenu } from "@/components/shared/chart-menu/chart-menu";
import { Separator } from "../../ui/separator";
import theme from "@/constants/theme";
import { SelectYear } from "../year-menu/year-menu";

const chartData = [
  { month: "Jan", income: 10000, expense: 5000 },
  { month: "Feb", income: 15000, expense: 7000 },
  { month: "Mar", income: 16000, expense: 8000 },
  { month: "Apr", income: 10000, expense: 5000 },
  { month: "May", income: 18000, expense: 9000 },
  { month: "Jun", income: 14000, expense: 7000 },
  { month: "Jul", income: 17000, expense: 8000 },
  { month: "Aug", income: 20000, expense: 10000 },
  { month: "Sep", income: 19000, expense: 9500 },
  { month: "Oct", income: 12000, expense: 6000 },
  { month: "Nov", income: 8000, expense: 4000 },
  { month: "Dec", income: 9000, expense: 4500 },
];

const listOfYear = [
  { value: "2022", label: "2022" },
  { value: "2021", label: "2021" },
  { value: "2020", label: "2020" },
  { value: "2019", label: "2019" },
  { value: "2018", label: "2018" },
  { value: "2017", label: "2017" },
  { value: "2016", label: "2016" },
];

const chartConfig = {
  income: {
    label: "Income",
    color: theme.primary.dark,
  },
  expense: {
    label: "Expense",
    color: theme.primary.emerald,
  },
} satisfies ChartConfig;

export function CashFlowChart() {
  return (
    <Card className="tw-w-full tw-max-h-[350px] tw-p-[24px]">
      <div className="tw-flex tw-justify-between">
        <div className="">
          <h1 className="tw-text-[16px] tw-font-[600]">Cash flow</h1>
          <span className="tw-text-barqbooks-secondary-lightDark tw-text-[13px] tw-font-[400]">
            Your current sales summary and activity.
          </span>
        </div>
        <div className="tw-flex tw-items-center tw-gap-2">
          <SelectYear options={listOfYear} />
          <ChartMenu />
        </div>
      </div>
      <Separator className="tw-my-4" />

      <div className="tw-flex tw-p-0 tw-gap-3" style={{ padding: "0px" }}>
        <ChartContainer
          config={chartConfig}
          className="tw-max-h-[220px] tw-w-full"
        >
          <BarChart width={600} height={80} data={chartData}>
            <CartesianGrid
              vertical={false}
              strokeDasharray="0 0"
              stroke={theme.primary.extraExtraLight}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              className="tw-py-5"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              ticks={[0, 5000, 10000, 15000, 20000, 25000]}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="income"
              stackId="a"
              fill={chartConfig.income.color}
              radius={[0, 0, 0, 0]}
              barSize={28}
              stroke="green"
            />
            <Bar
              dataKey="expense"
              stackId="a"
              fill={chartConfig.expense.color}
              radius={[0, 0, 0, 0]}
              barSize={28}
              stroke="green"
            />
          </BarChart>
        </ChartContainer>
        <div>
          <div className="tw-flex tw-items-center tw-gap-2">
            <span className="tw-flex  tw-w-[5.5px] tw-h-[5.5px] tw-rounded-full tw-bg-barqbooks-primary-emerald"></span>
            <span className="tw-text-[12px] tw-font-[400]">Income</span>
          </div>
          <div className="tw-flex tw-items-center tw-gap-2">
            <span className="tw-flex  tw-w-[5.5px] tw-h-[5.5px] tw-rounded-full tw-bg-barqbooks-primary-dark"></span>
            <span className="tw-text-[12px] tw-font-[400]">Expense</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
