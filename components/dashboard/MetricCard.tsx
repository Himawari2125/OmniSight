
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface MetricCardProps {
  label: string;
  value: string;
  change: string;
}

export default function MetricCard({
  label,
  value,
  change,
}: MetricCardProps) {
  return (
    <Card
      title={label}
      contentClassName="pt-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {value}
        </p>

        <Badge variant="success">
          {change}
        </Badge>
      </div>
    </Card>
  );
}
