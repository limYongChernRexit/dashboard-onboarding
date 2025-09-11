"use client";

import { Line, LineChart } from "recharts";

import { type ChartConfig, ChartContainer } from "@/components/ui/chart";

export const description = "A line chart";

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const LineChartDefault = () => {
  return (
    <div className="w-full">
      <ChartContainer config={chartConfig} className="w-20 h-20">
        <LineChart accessibilityLayer data={chartData}>
          <Line
            dataKey="desktop"
            type="natural"
            stroke="var(--color-desktop)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
};

export default LineChartDefault;
