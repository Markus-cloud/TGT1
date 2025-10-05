import { Card } from "@/components/ui/card";

interface CircularProgressProps {
  progress: number;
  size?: number;
}

export default function CircularProgress({ progress, size = 200 }: CircularProgressProps) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const timeLabels = [
    { label: "12 AM", x: size / 2, y: 25 },
    { label: "6 AM", x: size - 35, y: size / 2 + 5 },
    { label: "12 AM", x: size / 2, y: size - 10 },
    { label: "6 PM", x: 35, y: size / 2 + 5 },
  ];

  return (
    <Card className="p-6 neumorphic-card border-[1.5px] flex items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
            fill="none"
            opacity={0.2}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="hsl(25, 95%, 53%)"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
        
        {timeLabels.map((time, index) => (
          <div
            key={index}
            className="absolute text-xs text-muted-foreground/60"
            style={{
              left: `${time.x}px`,
              top: `${time.y}px`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {time.label}
          </div>
        ))}
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground">{progress}%</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
