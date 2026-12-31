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
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">
          Competitor Analysis
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Compare sample visibility scores.
        </p>
      </div>

      <div className="space-y-6">
        {competitors.map((competitor) => (
          <div key={competitor.name}>
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium">
                {competitor.name}
              </span>

              <span className="text-slate-400">
                {competitor.score}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full ${competitor.color}`}
                style={{ width: `${competitor.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs leading-5 text-slate-400">
        All figures are illustrative sample data. They do not
        represent actual measurements from AI platforms.
      </p>
    </section>
  );
}