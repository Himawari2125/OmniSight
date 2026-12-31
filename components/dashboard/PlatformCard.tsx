
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface Platform {
  name: string;
  mentions: number;
  visibility: string;
}

interface PlatformCardProps {
  platforms: Platform[];
}

export default function PlatformCard({
  platforms,
}: PlatformCardProps) {
  return (
    <Card
      title="AI Platform Overview"
      description="Brand visibility across monitored platforms."
    >
      <div className="space-y-6">
        {platforms.map((platform) => {
          const score = Number.parseFloat(platform.visibility);

          const status =
            score >= 50
              ? "success"
              : score >= 40
                ? "warning"
                : "danger";

          const statusLabel =
            score >= 50
              ? "High"
              : score >= 40
                ? "Medium"
                : "Low";

          return (
            <div key={platform.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {platform.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {platform.mentions} sample mentions
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {platform.visibility}
                  </span>
                  <Badge variant={status}>
                    {statusLabel}
                  </Badge>
                </div>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label={`${platform.name} visibility`}
                aria-valuenow={Math.min(100, Math.max(0, score))}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    score >= 50
                      ? "bg-emerald-500"
                      : score >= 40
                        ? "bg-amber-500"
                        : "bg-red-400"
                  }`}
                  style={{
                    width: `${Math.min(100, Math.max(0, score))}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
