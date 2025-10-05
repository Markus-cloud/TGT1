import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface ChartDataPoint {
  date: string;
  value: number;
}

interface StatsChartProps {
  title: string;
  data: ChartDataPoint[];
  color?: string;
}

const RoundedBar = (props: any) => {
  const { fill, x, y, width, height } = props;
  const radius = 8;
  
  return (
    <g>
      <rect
        x={x}
        y={y + radius}
        width={width}
        height={height - radius}
        fill={fill}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={radius}
        fill={fill}
        rx={radius}
        ry={radius}
      />
    </g>
  );
};

export default function StatsChart({ title, data, color = "hsl(var(--primary))" }: StatsChartProps) {
  return (
    <Card className="p-5 neumorphic-card border-[1.5px]">
      <h3 className="text-base font-semibold mb-5 text-foreground/90" data-testid="text-chart-title">{title}</h3>
      <ResponsiveContainer width="100%" height={150} style={{ marginLeft: '-11px' }}>
        <BarChart data={data} barGap={0}>
          <XAxis 
            dataKey="date" 
            stroke="hsl(var(--muted-foreground))"
            fontSize={11}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            fontSize={11}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip 
            cursor={false}
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "none",
              borderRadius: "12px",
              boxShadow: "var(--neumorphism-shadow-light), var(--neumorphism-shadow-dark)",
              color: "hsl(var(--foreground))",
              padding: "8px 12px"
            }}
          />
          <Bar 
            dataKey="value" 
            fill={color}
            radius={[8, 8, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-muted-foreground/80 text-center mt-2">Последние 7 дней</p>
    </Card>
  );
}
