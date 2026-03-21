"use client";

import { TrendingUp } from "lucide-react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const profileRadarData = [
  { category: "Academic", score: 92 },
  { category: "Leadership", score: 78 },
  { category: "Impact", score: 81 },
  { category: "Consistency", score: 74 },
  { category: "Research", score: 68 },
  { category: "Communication", score: 88 },
];

const profileRadarConfig = {
  score: {
    label: "Score",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

export function StudentProfileRadarCard() {
  return (
    <Card className="border-slate-200 bg-slate-50 shadow-none">
      <CardHeader className="items-center text-center">
        <CardTitle className="text-3xl font-bold text-slate-900 md:text-4xl">
          Academic Profile Scan
        </CardTitle>
        <CardDescription className="text-slate-600">
          Multi-dimensional score breakdown from your current student data.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <ChartContainer
          config={profileRadarConfig}
          className="mx-auto aspect-square max-h-[360px]"
        >
          <RadarChart data={profileRadarData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fill: "#334155", fontSize: 12 }}
            />
            <PolarGrid />
            <Radar
              dataKey="score"
              fill="var(--color-score)"
              fillOpacity={0.5}
              stroke="var(--color-score)"
              strokeWidth={2}
              dot={{
                r: 4,
                fillOpacity: 1,
              }}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardContent className="pt-0">
        <div className="flex flex-col items-center gap-1 text-sm">
          <div className="flex items-center gap-2 font-medium text-slate-700">
            Overall trajectory improved by 6.8% <TrendingUp className="h-4 w-4" />
          </div>
          <p className="text-xs text-muted-foreground">
            Latest scoring window: Jan - Jun 2024
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
