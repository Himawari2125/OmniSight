
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface Competitor {
  name: string;
  score: number;
  color: string;
}

interface CompetitorCardProps {
  competitors: Competitor[];
}

export default function CompetitorCard({
  competitors,
}: CompetitorCardProps) {
  return (
    <Card
      title="Competitor Analysis"
      description="Compare illustrative brand visibility scores."
    >
      <div className="space-y-6">
        {competitors.map((competitor) => {
          const score = Math.min(100, Math.max(0, competitor.score));
          const isYourBrand = competitor.name === "Your Brand";

          return (
            <div key={competitor.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-sm font-semibold text-slate-800">
                    {competitor.name}
                  </span>

                  {isYourBrand && (
                    <Badge variant="info">You</Badge>
                  )}
                </div>

                <span className="shrink-0 text-sm font-bold text-slate-900">
                  {score}%
                </span>
              </div>

              <div
                className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label={`${competitor.name} visibility score`}
                aria-valuenow={score}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${competitor.color}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 rounded-lg border border-blue-100 bg-blue-50/70 p-4">
        <p className="text-xs leading-5 text-blue-800">
          <strong>Demo data:</strong> All figures are illustrative
          sample scores. They do not represent actual measurements
          from AI platforms.
        </p>
      </div>
    </Card>
  );
}
