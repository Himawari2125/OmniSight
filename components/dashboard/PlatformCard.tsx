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
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">
          AI Platform Overview
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Brand visibility across monitored platforms.
        </p>
      </div>

      <div className="space-y-5">
        {platforms.map((platform) => (
          <div key={platform.name}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">
                  {platform.name}
                </p>
                <p className="text-xs text-slate-500">
                  {platform.mentions} sample mentions
                </p>
              </div>

              <span className="text-sm font-semibold">
                {platform.visibility}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-500"
                style={{ width: platform.visibility }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}