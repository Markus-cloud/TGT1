import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  iconColor?: string;
}

export default function StatCard({ title, value, icon: Icon, trend, iconColor = "text-primary" }: StatCardProps) {
  return (
    <Card className="p-4 w-full aspect-square flex flex-col neumorphic-card border-[1.5px]">
      <div className="flex items-start justify-between mb-2.5">
        <div className="p-2.5 rounded-xl bg-primary/20 neumorphic-icon">
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-end">
        <p className="text-xs text-muted-foreground/80 mb-1.5 line-clamp-2" data-testid={`text-stat-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </p>
        <h3 className="text-2xl font-bold mb-1 text-foreground" data-testid={`text-stat-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </h3>
        {trend && (
          <p className="text-[10px] text-muted-foreground/70 line-clamp-1" data-testid={`text-stat-trend-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {trend}
          </p>
        )}
      </div>
    </Card>
  );
}
