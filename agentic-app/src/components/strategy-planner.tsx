"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";
import {
  BarChart3,
  Bolt,
  BrainCircuit,
  CalendarCheck,
  Compass,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import clsx from "clsx";
import type { StrategyOutput } from "@/lib/strategy";

type FormState = {
  niche: string;
  audience: string;
  differentiator: string;
  goal: string;
  monetization: string;
  frequency: string;
  tone: string;
  stage: string;
};

const defaultState: FormState = {
  niche: "AI productivity systems",
  audience: "solo founders building on nights and weekends",
  differentiator: "hands-on automation experiments and transparent dashboards",
  goal: "rapid-growth",
  monetization: "products",
  frequency: "twice-weekly",
  tone: "educational",
  stage: "growing",
};

export function StrategyPlanner() {
  const [form, setForm] = useState<FormState>(defaultState);
  const [strategy, setStrategy] = useState<StrategyOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Unable to generate strategy right now.");
      }

      const data = (await response.json()) as StrategyOutput;
      setStrategy(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const heroTitle = useMemo(() => {
    if (!strategy) {
      return "Design a breakout YouTube channel that compounds every upload.";
    }
    return "Here's your automation-first growth system.";
  }, [strategy]);

  return (
    <section className="grid gap-10">
      <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-10 shadow-2xl ring-1 ring-slate-800">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-emerald-300">
            <Sparkles className="size-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Automation YouTube Agent
            </span>
          </div>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {heroTitle}
          </h1>
          <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
            Drop in the high-level positioning for the channel you want to build. The agent will assemble
            a full-stack game plan across content pillars, production systems, SEO levers, monetization plays,
            and growth experiments you can run this quarter.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="mt-10 grid gap-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Field
              label="Channel Niche"
              hint="What primary topic or promise anchors the channel?"
            >
              <input
                required
                value={form.niche}
                onChange={(event) => setForm({ ...form, niche: event.target.value })}
                className="input"
                placeholder="e.g. bootstrapping AI-enabled products"
              />
            </Field>
            <Field
              label="Target Audience"
              hint="Who are you obsessed with helping?"
            >
              <input
                required
                value={form.audience}
                onChange={(event) => setForm({ ...form, audience: event.target.value })}
                className="input"
                placeholder="e.g. builders juggling 9-5 jobs"
              />
            </Field>
            <Field
              label="Signature Differentiator"
              hint="What edge or proof do you bring that others can't replicate?"
            >
              <input
                required
                value={form.differentiator}
                onChange={(event) => setForm({ ...form, differentiator: event.target.value })}
                className="input"
                placeholder="e.g. open dashboard, real revenue experiments"
              />
            </Field>
            <Field label="Primary Goal" hint="Pick the dominant focus for the next 90 days.">
              <select
                value={form.goal}
                onChange={(event) => setForm({ ...form, goal: event.target.value })}
                className="input"
              >
                <option value="rapid-growth">Rapid growth</option>
                <option value="monetize">Monetize</option>
                <option value="authority">Authority</option>
                <option value="community">Community</option>
              </select>
            </Field>
            <Field label="Monetization Focus" hint="Where should the agent direct revenue plays?">
              <select
                value={form.monetization}
                onChange={(event) => setForm({ ...form, monetization: event.target.value })}
                className="input"
              >
                <option value="adsense">YouTube AdSense + sponsorships</option>
                <option value="affiliate">Affiliate ecosystems</option>
                <option value="products">Digital products / templates</option>
                <option value="services">Done-for-you / coaching</option>
              </select>
            </Field>
            <Field label="Publishing Cadence" hint="Match the volume you can sustain.">
              <select
                value={form.frequency}
                onChange={(event) => setForm({ ...form, frequency: event.target.value })}
                className="input"
              >
                <option value="daily">Daily</option>
                <option value="twice-weekly">Twice Weekly</option>
                <option value="weekly">Weekly</option>
                <option value="biweekly">Bi-Weekly</option>
              </select>
            </Field>
            <Field label="On-Camera Tone" hint="How should the content feel?">
              <select
                value={form.tone}
                onChange={(event) => setForm({ ...form, tone: event.target.value })}
                className="input"
              >
                <option value="educational">Educational</option>
                <option value="entertaining">Entertaining</option>
                <option value="motivational">Motivational</option>
                <option value="analytical">Analytical</option>
                <option value="cinematic">Cinematic</option>
              </select>
            </Field>
            <Field label="Channel Stage" hint="Where are you today?">
              <select
                value={form.stage}
                onChange={(event) => setForm({ ...form, stage: event.target.value })}
                className="input"
              >
                <option value="zero">Starting from scratch</option>
                <option value="growing">Gaining traction (1k-25k subs)</option>
                <option value="scaling">Scaling (25k+ subs)</option>
              </select>
            </Field>
          </div>
          <button
            type="submit"
            className={clsx(
              "group flex items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-900 transition disabled:cursor-not-allowed disabled:opacity-70",
              "shadow-[0_20px_60px_rgba(16,_255,_173,_0.25)] hover:bg-emerald-300",
            )}
            disabled={loading}
          >
            {loading ? (
              <>
                <Bolt className="size-4 animate-spin" />
                Crunching systems...
              </>
            ) : (
              <>
                <Rocket className="size-4 transition-transform group-hover:translate-x-1" />
                Generate Growth OS
              </>
            )}
          </button>
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
        </form>
      </div>

      {loading && (
        <div className="grid gap-6 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-3xl border border-slate-800 bg-slate-900/40"
            />
          ))}
        </div>
      )}

      {strategy ? <StrategyResult strategy={strategy} /> : <EmptyState />}
    </section>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="group grid gap-2">
      <div>
        <span className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-300">
          {label}
        </span>
        {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
      </div>
      {children}
    </label>
  );
}

function EmptyState() {
  return (
    <div className="overflow-hidden rounded-3xl border border-dashed border-slate-800 bg-slate-950/40 p-10 text-center">
      <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-emerald-300">
        <BrainCircuit className="size-8" />
      </div>
      <h2 className="mt-6 text-2xl font-semibold text-white">
        Prime the agent with your channel blueprint.
      </h2>
      <p className="mt-3 text-sm text-slate-400">
        Share the niche, audience, and ambition. The agent will respond with a 360-degree operating system --
        from binge-worthy pillars to automation stacks, long-form scripts, Shorts remixes, and monetization plays.
      </p>
    </div>
  );
}

function StrategyResult({ strategy }: { strategy: StrategyOutput }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3 text-emerald-300">
            <Compass className="size-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Positioning Core
            </span>
          </div>
          <h2 className="text-2xl font-semibold text-white">Mission Statement</h2>
          <p className="text-base text-slate-300">{strategy.missionStatement}</p>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Differentiated Angle
            </h3>
            <p className="mt-3 text-sm text-slate-300">{strategy.uniqueAngle}</p>
          </div>
          <div className="grid gap-4 text-sm text-slate-300 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Collaboration Play
              </h3>
              <p className="mt-2 text-slate-300">{strategy.collaborationPlay}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Monetization Moves
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {strategy.monetizationMoves.map((move) => (
                  <li key={move} className="flex items-start gap-2">
                    <Sparkles className="mt-1 size-3 text-emerald-300" />
                    <span>{move}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<Target className="size-4" />} title="Content Pillars" />
        <div className="mt-5 space-y-5">
          {strategy.contentPillars.map((pillar) => (
            <div key={pillar.name} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {pillar.name}
              </h3>
              <p className="mt-2 text-sm text-slate-200">{pillar.promise}</p>
              <p className="mt-3 text-xs text-slate-400">{pillar.contentExamples}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<Rocket className="size-4" />} title="Video Launchpad" />
        <div className="mt-5 space-y-5">
          {strategy.videoIdeas.map((idea) => (
            <div key={idea.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {idea.format}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-white">{idea.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{idea.hook}</p>
              <p className="mt-3 text-xs text-slate-400">{idea.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {idea.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-300"
                  >
                    #{keyword}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs font-medium text-emerald-300">
                Automation Tip: {idea.automationTip}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<CalendarCheck className="size-4" />} title="Publishing Cadence" />
        <p className="mt-3 text-sm text-slate-300">{strategy.publishingCadence.cadenceLabel}</p>
        <div className="mt-5 space-y-4">
          {strategy.publishingCadence.recommendedFlow.map((item) => (
            <div key={item.phase} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {item.phase}
              </h3>
              <p className="mt-2 text-sm text-slate-200">{item.focus}</p>
              <p className="mt-1 text-xs text-slate-400">{item.deliverable}</p>
              <p className="mt-2 text-xs font-medium text-emerald-300">Automation: {item.automation}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Batching Accelerator
          </h3>
          <ul className="mt-3 space-y-2 text-xs text-slate-300">
            {strategy.publishingCadence.batchingTips.map((tip) => (
              <li key={tip} className="flex gap-2">
                <Sparkles className="mt-0.5 size-3 shrink-0 text-emerald-300" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<Bolt className="size-4" />} title="Automation Stack" />
        <div className="mt-5 space-y-5">
          {strategy.automationStack.map((category) => (
            <div key={category.category} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {category.category}
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-slate-200">
                {category.stack.map((tool) => (
                  <li key={tool} className="flex gap-2">
                    <Sparkles className="mt-1 size-3 shrink-0 text-emerald-300" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-400">{category.playbook}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<BrainCircuit className="size-4" />} title="SEO + Retention Engine" />
        <div className="mt-5 grid gap-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Keyword Blueprint
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {strategy.seoPlan.keywordBlueprint.map((keyword) => (
                <li key={keyword}>• {keyword}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Metadata Framework
            </h3>
            <p className="mt-2 text-sm text-slate-200">{strategy.seoPlan.metadataFramework}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Retention Signals
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {strategy.seoPlan.retentionSignals.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Community Flywheel
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {strategy.seoPlan.communityFlywheel.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<Rocket className="size-4" />} title="90-Day Roadmap" />
        <div className="mt-5 space-y-5">
          {strategy.ninetyDayRoadmap.map((sprint) => (
            <div key={sprint.sprint} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  {sprint.sprint}
                </h3>
                <span className="text-xs text-slate-400">{sprint.theme}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {sprint.actions.map((action) => (
                  <li key={action}>• {action}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionHeader icon={<Rocket className="size-4" />} title="Growth Experiments" />
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {strategy.growthExperiments.map((experiment) => (
            <li key={experiment} className="flex gap-2">
              <Sparkles className="mt-1 size-3 shrink-0 text-emerald-300" />
              <span>{experiment}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <SectionHeader icon={<BarChart3 className="size-4" />} title="Metric North Stars" />
        <div className="mt-5 space-y-4">
          {strategy.metrics.map((metric) => (
            <div key={metric.metric} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
              <h3 className="text-sm font-semibold text-white">{metric.metric}</h3>
              <p className="mt-2 text-xs text-slate-400">{metric.whyItMatters}</p>
              <p className="mt-2 text-xs font-medium text-emerald-300">
                Optimization Move: {metric.optimizationMove}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-950/70 to-slate-950/20 p-8 shadow-xl ring-1 ring-slate-900/60",
        className,
      )}
    >
      {children}
    </div>
  );
}

function SectionHeader({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 text-emerald-300">
      <div className="flex size-8 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70">
        {icon}
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
        {title}
      </span>
    </div>
  );
}
