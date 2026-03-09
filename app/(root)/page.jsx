import { onboardUser } from '@/modules/auth/actions';
import Link from 'next/link';

const featureCards = [
  {
    title: 'Daily Problem Track',
    description:
      'Keep momentum with a structured daily queue and intelligent difficulty progression.',
  },
  {
    title: 'Contest-Style Timers',
    description:
      'Simulate interview pressure with timed sessions and instant feedback on performance.',
  },
  {
    title: 'Progress Analytics',
    description: 'Visualize solved patterns, weak topics, and streak health with clean dashboards.',
  },
  {
    title: 'Discuss + Learn',
    description: 'Review community approaches, compare tradeoffs, and sharpen solution clarity.',
  },
];

const steps = [
  { label: 'Pick a Track', detail: 'Choose arrays, graphs, DP, system design, or mixed rounds.' },
  {
    label: 'Solve with Focus',
    detail: 'Use timer mode, editor support, and structured hints only when needed.',
  },
  {
    label: 'Review + Improve',
    detail: 'Get clear post-solve insights and lock in patterns with spaced revision.',
  },
];

export default async function Home() {
  await onboardUser();
  return (
    <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-16 py-10 sm:py-14">
      <div className="from-primary/10 via-chart-2/10 to-chart-4/10 pointer-events-none absolute inset-x-0 -top-12 -z-10 h-64 bg-linear-to-r blur-3xl" />

      <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <p className="border-border bg-muted text-muted-foreground inline-flex rounded-full border px-3 py-1 text-xs font-semibold tracking-wide uppercase">
            Interview Practice, Rebuilt
          </p>
          <h1 className="text-foreground text-4xl leading-tight font-extrabold text-balance sm:text-5xl lg:text-6xl">
            Master Coding Interviews With A Focused, Modern LeetCode Clone
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
            Train like a top candidate. Solve high-quality problems, monitor your growth, and
            sharpen problem-solving speed with a clean workflow that respects your time.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/problems"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-11 items-center rounded-md px-5 text-sm font-semibold shadow-sm transition-colors"
            >
              Start Solving
            </Link>
            <Link
              href="/problems"
              className="border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground inline-flex h-11 items-center rounded-md border px-5 text-sm font-semibold transition-colors"
            >
              Explore Problem Bank
            </Link>
          </div>
        </div>

        <div className="border-border bg-card grid grid-cols-2 gap-3 rounded-2xl border p-4 shadow-sm">
          <div className="border-border/70 bg-background rounded-xl border p-4">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Problems
            </p>
            <p className="text-foreground mt-2 text-2xl font-bold">500+</p>
          </div>
          <div className="border-border/70 bg-background rounded-xl border p-4">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Tracks
            </p>
            <p className="text-foreground mt-2 text-2xl font-bold">12</p>
          </div>
          <div className="border-border/70 bg-background rounded-xl border p-4">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Mock Rounds
            </p>
            <p className="text-foreground mt-2 text-2xl font-bold">Live Timed</p>
          </div>
          <div className="border-border/70 bg-background rounded-xl border p-4">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Focus Mode
            </p>
            <p className="text-foreground mt-2 text-2xl font-bold">Distraction-Free</p>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-foreground text-2xl font-bold sm:text-3xl">
            Everything You Need To Improve Fast
          </h2>
          <p className="text-muted-foreground">
            Purpose-built tools for consistency, clarity, and measurable growth.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featureCards.map((feature) => (
            <article
              key={feature.title}
              className="border-border bg-card hover:bg-accent/30 rounded-xl border p-5 shadow-sm transition-colors"
            >
              <h3 className="text-foreground text-lg font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-border bg-card rounded-2xl border p-6 sm:p-8">
        <h2 className="text-foreground text-2xl font-bold sm:text-3xl">
          Simple Workflow, Serious Results
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.label} className="border-border/80 bg-background rounded-xl border p-4">
              <p className="text-primary text-xs font-semibold tracking-wide uppercase">
                Step {index + 1}
              </p>
              <h3 className="text-foreground mt-2 text-base font-semibold">{step.label}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-primary/30 from-primary/10 via-chart-2/10 to-chart-4/10 rounded-2xl border bg-linear-to-r p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <h2 className="text-foreground text-2xl font-bold">
              Ready For Your Next Interview Loop?
            </h2>
            <p className="text-muted-foreground text-sm">
              Start today and turn problem-solving into a repeatable competitive edge.
            </p>
          </div>
          <Link
            href="/problems"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-11 items-center rounded-md px-5 text-sm font-semibold shadow-sm transition-colors"
          >
            Begin Now
          </Link>
        </div>
      </section>
    </div>
  );
}
