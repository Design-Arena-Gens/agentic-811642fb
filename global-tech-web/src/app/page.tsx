import Link from "next/link";
import {
  highlights,
  innovationPrograms,
  marketSignals,
  regionSpotlights,
  stories,
  timeline,
} from "@/data/global-tech";

const heroSignals = [
  {
    label: "47 innovation districts",
    detail: "Connected spanning 22 nations",
  },
  {
    label: "312 orbital & terrestrial sensors",
    detail: "Feeding live intelligence streams",
  },
  {
    label: "142 public innovation labs",
    detail: "Co-developing frontier policy rails",
  },
];

const trendStyles: Record<
  (typeof highlights)[number]["trend"],
  { bg: string; text: string; icon: string }
> = {
  up: {
    bg: "bg-emerald-500/15",
    text: "text-emerald-300",
    icon: "text-emerald-400",
  },
  down: {
    bg: "bg-rose-500/15",
    text: "text-rose-300",
    icon: "text-rose-400",
  },
  steady: {
    bg: "bg-slate-400/20",
    text: "text-slate-200",
    icon: "text-slate-200",
  },
};

const statusStyles: Record<
  (typeof timeline)[number]["status"],
  { bg: string; dot: string; label: string }
> = {
  live: {
    bg: "bg-emerald-500/10 text-emerald-200",
    dot: "bg-emerald-400",
    label: "Live",
  },
  scheduled: {
    bg: "bg-blue-500/10 text-sky-200",
    dot: "bg-sky-400",
    label: "Scheduled",
  },
  announced: {
    bg: "bg-violet-500/10 text-violet-200",
    dot: "bg-violet-400",
    label: "Announced",
  },
};

const sentimentStyles: Record<
  (typeof marketSignals)[number]["sentiment"],
  { bg: string; text: string }
> = {
  bullish: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-200",
  },
  neutral: {
    bg: "bg-blue-500/10",
    text: "text-blue-200",
  },
  bearish: {
    bg: "bg-rose-500/10",
    text: "text-rose-200",
  },
};

function TrendBadge({
  trend,
  delta,
}: {
  trend: (typeof highlights)[number]["trend"];
  delta: string;
}) {
  const style = trendStyles[trend];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className={`size-3.5 ${style.icon}`}
      >
        {trend === "up" && (
          <path
            d="M3 9.5 8 4.5l2.5 2.5L13 4v8H3z"
            fill="currentColor"
            fillRule="evenodd"
          />
        )}
        {trend === "down" && (
          <path
            d="M3 6.5 8 11.5l2.5-2.5L13 12V4H3z"
            fill="currentColor"
            fillRule="evenodd"
          />
        )}
        {trend === "steady" && (
          <path
            d="M3.5 6.5h9v3h-9z"
            fill="currentColor"
            fillRule="evenodd"
          />
        )}
      </svg>
      {delta}
    </span>
  );
}

function SentimentPill({
  sentiment,
}: {
  sentiment: (typeof marketSignals)[number]["sentiment"];
}) {
  const style = sentimentStyles[sentiment];

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] uppercase tracking-wide ${style.bg} ${style.text}`}
    >
      {sentiment}
    </span>
  );
}

function StatusBadge({
  status,
}: {
  status: (typeof timeline)[number]["status"];
}) {
  const style = statusStyles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${style.bg}`}
    >
      <span className={`size-2 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-base text-foreground">
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-900" />
        <div className="globe-grid" />
        <div className="aurora" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24 sm:pb-28">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm font-medium text-slate-300/90">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-500/40 bg-surface px-4 py-2 backdrop-blur">
              <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
              Live global feed connected
            </div>
            <nav className="hidden gap-6 text-xs uppercase tracking-[0.18em] md:flex text-slate-300/70">
              <Link href="#regions" className="transition hover:text-white">
                Regions
              </Link>
              <Link href="#stories" className="transition hover:text-white">
                Stories
              </Link>
              <Link href="#signals" className="transition hover:text-white">
                Signals
              </Link>
              <Link href="#timeline" className="transition hover:text-white">
                Timeline
              </Link>
            </nav>
          </div>

          <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm text-sky-100 backdrop-blur">
                <span className="font-semibold uppercase tracking-[0.28em] text-xs text-sky-200">
                  Global Tech Atlas
                </span>
                <span className="h-1 w-1 rounded-full bg-sky-200" />
                Signal clarity for frontier builders
              </div>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl">
                Navigate the pulse of global technology ecosystems with real-time
                intelligence and policy-aware insights.
              </h1>
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">
                From sovereign compute corridors to climate-positive data
                campuses, we map the world’s innovation fabric so your teams can
                make faster, smarter, and more resilient decisions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#highlights"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_16px_35px_-18px_rgba(56,189,248,0.8)] transition hover:translate-y-0.5 hover:bg-sky-300"
                >
                  Explore global metrics
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="size-4 text-slate-950"
                  >
                    <path
                      d="M4 4h8v8H8.5V7.5L4 12V4z"
                      fill="currentColor"
                    />
                  </svg>
                </Link>
                <Link
                  href="#newsletter"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-500/40 bg-surface px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-200/50"
                >
                  Join the global network
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="size-4 text-slate-200"
                  >
                    <path
                      d="M2.667 4.667V12a1.333 1.333 0 0 0 1.333 1.333h8a1.333 1.333 0 0 0 1.333-1.333V4.667L8 8.667z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m2.667 4.667 5.2 3.467a.667.667 0 0 0 .733 0l5.4-3.6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-slate-600/40 bg-surface p-8 shadow-elevated backdrop-blur">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.28),transparent_55%)] opacity-60" />
              <div className="relative space-y-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200/80">
                  Real-time coverage
                </h2>
                <div className="grid gap-4">
                  {heroSignals.map((signal) => (
                    <div
                      key={signal.label}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-slate-500/40 bg-slate-950/40 px-4 py-3 text-sm text-slate-200"
                    >
                      <div>
                        <p className="font-semibold text-slate-100">
                          {signal.label}
                        </p>
                        <p className="text-xs text-slate-300/80">
                          {signal.detail}
                        </p>
                      </div>
                      <svg
                        aria-hidden
                        viewBox="0 0 32 32"
                        className="size-8 text-sky-300/70"
                      >
                        <path
                          d="M4 16c6-10.667 18-10.667 24 0-6 10.667-18 10.667-24 0zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-500/30 bg-slate-900/60 px-4 py-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.28em] text-slate-400">
                      Signal latency
                    </div>
                    <div className="mt-1 text-xl font-semibold text-slate-100">
                      12m 44s
                    </div>
                  </div>
                  <div className="text-xs text-slate-400/80">
                    Updates streaming from orbital relay <br />
                    + terrestrial intelligence grid.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-6 pb-24 pt-16 sm:pt-20">
        <section
          id="highlights"
          className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          <div className="rounded-3xl border border-slate-700/50 bg-surface/90 p-8 shadow-elevated backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                  Global metrics
                </h2>
                <p className="mt-3 max-w-xl text-pretty text-lg text-slate-300/90">
                  Capital flows, compute corridors, and regulatory readiness
                  indices across the globe.
                </p>
              </div>
              <Link
                href="#signals"
                className="hidden rounded-full border border-slate-600/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:border-slate-200/70 md:inline-flex"
              >
                Deep dive →
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((metric) => {
                const style = trendStyles[metric.trend];
                return (
                  <article
                    key={metric.label}
                    className="flex flex-col justify-between rounded-2xl border border-slate-600/40 bg-slate-950/50 p-5 transition hover:border-slate-400/50 hover:bg-slate-900/60"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
                        {metric.label}
                      </span>
                      <TrendBadge trend={metric.trend} delta={metric.delta} />
                    </div>
                    <div className="mt-4 text-3xl font-semibold text-slate-50">
                      {metric.value}
                    </div>
                    <p className="mt-2 text-sm text-slate-300/80">
                      {metric.description}
                    </p>
                    <div
                      className={`mt-4 h-1 rounded-full ${style.bg.replace(
                        "bg-",
                        "from-"
                      )} bg-gradient-to-r via-transparent to-transparent`}
                    />
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="flex flex-col gap-4 rounded-3xl border border-slate-700/40 bg-surface p-7 shadow-lg backdrop-blur">
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
              Key transformations
            </h3>
            <ul className="space-y-4 text-sm text-slate-300/80">
              <li className="flex items-start gap-3">
                <span className="mt-1 size-2 rounded-full bg-primary shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
                Public-private compute alliances accelerate model deployment
                while keeping energy curves in check.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 size-2 rounded-full bg-accent shadow-[0_0_10px_rgba(192,132,252,0.6)]" />
                Regulatory sandboxes now span 38 countries, enabling cross-border
                fintech and healthtech compliance APIs.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 size-2 rounded-full bg-emerald-400/90 shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                Climate-first infrastructure initiatives keep hyperscale builds
                net positive with circular cooling loops.
              </li>
            </ul>
          </aside>
        </section>

        <section id="regions" className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-slate-100">
              Regional innovation spotlights
            </h2>
            <Link
              href="#timeline"
              className="inline-flex items-center gap-2 rounded-full border border-slate-600/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:border-slate-200/70"
            >
              Upcoming milestones
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="size-4 text-slate-200"
              >
                <path
                  d="M5 4h6v8H5z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="m7 9 2 2 2-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {regionSpotlights.map((region) => (
              <article
                key={region.name}
                className="group flex h-full flex-col gap-5 rounded-3xl border border-slate-700/40 bg-slate-950/40 p-6 transition hover:border-slate-400/50 hover:bg-slate-900/60"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-slate-400">
                  <span>{region.name}</span>
                  <span>{region.investmentGrowth}</span>
                </div>
                <div>
                  <div className="flex items-end gap-2">
                    <div className="text-4xl font-semibold text-slate-50">
                      {region.ecosystemIndex}
                    </div>
                    <span className="text-sm text-slate-400">
                      Ecosystem strength index
                    </span>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-slate-300/80">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400/80">
                      Flagship
                    </span>
                    <p className="mt-1 text-pretty">
                      {region.flagshipCompanies.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400/80">
                      Specialties
                    </span>
                    <p className="mt-1 text-pretty">
                      {region.specialties.join(" · ")}
                    </p>
                  </div>
                </div>
                <p className="mt-auto text-sm text-slate-300">
                  {region.highlight}
                </p>
                <div className="h-1 rounded-full bg-gradient-to-r from-primary/60 via-accent/60 to-transparent opacity-0 transition group-hover:opacity-100" />
              </article>
            ))}
          </div>
        </section>

        <section
          id="stories"
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]"
        >
          <div className="rounded-3xl border border-slate-700/40 bg-slate-950/50 p-8 shadow-elevated backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                  Signal briefings
                </h2>
                <p className="mt-3 max-w-xl text-pretty text-lg text-slate-300/85">
                  High-velocity stories curated for strategy teams shaping the
                  next decade.
                </p>
              </div>
              <Link
                href="#newsletter"
                className="hidden rounded-full border border-slate-600/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:border-slate-200/70 lg:inline-flex"
              >
                Subscribe →
              </Link>
            </div>
            <div className="mt-8 space-y-5">
              {stories.map((story) => (
                <article
                  key={story.title}
                  className="group rounded-2xl border border-slate-700/30 bg-slate-900/50 p-6 transition hover:border-slate-400/60 hover:bg-slate-900/80"
                >
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                    <span>{story.region}</span>
                    <span className="size-1 rounded-full bg-slate-500" />
                    <span>{story.category}</span>
                    <span className="size-1 rounded-full bg-slate-500" />
                    <span>{story.timeAgo}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-100 transition group-hover:text-white">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300/85">
                    {story.summary}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Source: {story.source}
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="size-3 text-slate-400"
                    >
                      <path
                        d="M5 5h6v6H5z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <path
                        d="m6.5 9.5 3-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="m7 5.5h4v4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside
            id="signals"
            className="flex flex-col gap-5 rounded-3xl border border-slate-700/40 bg-surface p-7 shadow-lg backdrop-blur"
          >
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                Market signals
              </h3>
              <p className="mt-2 text-sm text-slate-300/80">
                Snapshot of critical KPIs shaping cross-border tech strategy.
              </p>
            </div>
            <div className="space-y-4">
              {marketSignals.map((signal) => (
                <div
                  key={signal.metric}
                  className="rounded-2xl border border-slate-700/30 bg-slate-950/45 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
                      {signal.metric}
                    </span>
                    <SentimentPill sentiment={signal.sentiment} />
                  </div>
                  <div className="mt-3 text-2xl font-semibold text-slate-100">
                    {signal.current}
                  </div>
                  <div className="text-xs text-emerald-200/80">
                    {signal.change}
                  </div>
                  <p className="mt-3 text-sm text-slate-300/80">
                    {signal.description}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section
          id="timeline"
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]"
        >
          <div className="rounded-3xl border border-slate-700/40 bg-slate-950/60 p-8 shadow-elevated backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                  Global milestone timeline
                </h2>
                <p className="mt-3 text-sm text-slate-300/80">
                  Monitor the next wave of launches across sovereign compute,
                  quantum, aerospace, and climate tech.
                </p>
              </div>
              <span className="rounded-full border border-slate-600/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-200">
                Updated hourly
              </span>
            </div>
            <div className="mt-8 space-y-6">
              {timeline.map((event, index) => (
                <div key={event.title} className="relative pl-8">
                  <div className="absolute left-0 top-0 flex h-full flex-col items-center">
                    <span className="size-3 rounded-full bg-gradient-to-tr from-primary via-accent to-slate-300 shadow-[0_0_12px_rgba(56,189,248,0.6)]" />
                    {index !== timeline.length - 1 && (
                      <span className="mt-1 grow bg-slate-700/40" />
                    )}
                  </div>
                  <div className="rounded-2xl border border-slate-700/40 bg-slate-900/60 p-6 transition hover:border-slate-400/50">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        {event.quarter} · {event.region}
                      </div>
                      <StatusBadge status={event.status} />
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-slate-100">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300/85">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl border border-slate-700/40 bg-slate-950/60 p-7 shadow-lg backdrop-blur">
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
              Innovation programs
            </h3>
            <p className="mt-2 text-sm text-slate-300/80">
              Cross-regional accelerators connecting capital, compute, and
              policy.
            </p>
            <div className="mt-6 space-y-4">
              {innovationPrograms.map((program) => (
                <div
                  key={program.title}
                  className="rounded-2xl border border-slate-700/30 bg-slate-900/50 p-5"
                >
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-400">
                    {program.cohort}
                  </div>
                  <h4 className="mt-2 text-lg font-semibold text-slate-100">
                    {program.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300/80">
                    {program.focus}
                  </p>
                  <div className="mt-3 text-xs uppercase tracking-[0.28em] text-slate-400">
                    Reach: {program.reach}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section
          id="newsletter"
          className="relative overflow-hidden rounded-3xl border border-slate-700/40 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 shadow-elevated"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.22),transparent_55%)] opacity-80" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-600/40 bg-slate-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-300">
                Weekly drop
                <span className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
              </span>
              <h2 className="mt-6 text-3xl font-semibold text-slate-50">
                Get the Global Tech Atlas briefing directly in your inbox.
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-slate-300/85">
                A curated intelligence package with signal interpretation,
                policy readouts, and playbooks designed for product, research,
                and public-sector teams navigating planetary-scale technology.
              </p>
            </div>
            <form className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              <label className="col-span-full text-xs uppercase tracking-[0.28em] text-slate-400">
                Stay ahead of the wave
              </label>
              <input
                type="email"
                placeholder="you@company.global"
                className="h-12 rounded-full border border-slate-600/40 bg-slate-950/70 px-5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-slate-950 shadow-[0_16px_35px_-18px_rgba(56,189,248,0.8)] transition hover:translate-y-0.5 hover:bg-sky-300"
              >
                Activate briefing
              </button>
              <p className="col-span-full text-xs text-slate-400">
                Zero spam. Only concise insights, every Wednesday 07:00 UTC.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/60 bg-slate-950/70 py-10 text-xs uppercase tracking-[0.28em] text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3 text-slate-400">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
            Global Tech Atlas · Planetary innovation observatory
          </div>
          <div className="flex flex-wrap gap-4 text-slate-500">
            <Link href="#regions" className="transition hover:text-slate-300">
              Regions
            </Link>
            <Link href="#stories" className="transition hover:text-slate-300">
              Briefings
            </Link>
            <Link href="#signals" className="transition hover:text-slate-300">
              Signals
            </Link>
            <Link href="#newsletter" className="transition hover:text-slate-300">
              Subscribe
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

