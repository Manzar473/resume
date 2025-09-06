 

type TemplateCard = {
  id: string;
  name: string;
  tags: string[];
  accent: string;
};

const templates: TemplateCard[] = [
  { id: "neo-classic", name: "Neo Classic", tags: ["ATS", "1-page"], accent: "#60a5fa" },
  { id: "aurora", name: "Aurora", tags: ["Modern", "2-col"], accent: "#a78bfa" },
  { id: "midnight", name: "Midnight", tags: ["Dark", "Minimal"], accent: "#22d3ee" },
  { id: "gridline", name: "Gridline", tags: ["Creative", "Portfolio"], accent: "#34d399" },
  { id: "elegant", name: "Elegant", tags: ["Serif", "Classic"], accent: "#f59e0b" },
  { id: "bold", name: "Bold", tags: ["Headline", "2-page"], accent: "#f472b6" },
];

export default function Home() {
  return (
    <div className="min-h-dvh w-full">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <main>
          <h1 className="text-2xl md:text-3xl font-semibold">Choose a Template</h1>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((t) => (
              <a href={`/builder?template=${t.id}`} key={t.id} className="group text-left rounded-2xl overflow-hidden border border-white/10 glass card-hover transition-transform block">
                <div className="bg-[var(--card)] aspect-[3/4] p-4">
                  <div className="w-full h-full bg-white/[0.03] rounded-md border border-white/10 relative">
                    <div className="absolute top-4 left-4 right-4 h-px bg-white/12" />
                    <div className="absolute top-4 left-4 h-2 w-24 rounded" style={{ background: t.accent }} />
                    <div className="absolute left-4 top-8 w-28 h-1.5 rounded bg-white/12" />
                    <div className="absolute left-4 top-11 w-20 h-1.5 rounded bg-white/12" />
                    <div className="absolute left-4 right-4 bottom-4 top-16 grid grid-cols-2 gap-3 opacity-90">
                      <div className="rounded border border-white/8" />
                      <div className="rounded border border-white/8" />
                      <div className="rounded border border-white/8" />
                      <div className="rounded border border-white/8" />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="font-medium">{t.name}</div>
                    <span className="text-xs text-white/60">Select</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {t.tags.map((tag) => (
                      <span key={tag} className="text-[10px] uppercase tracking-wider text-white/60 border border-white/10 rounded px-2 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
