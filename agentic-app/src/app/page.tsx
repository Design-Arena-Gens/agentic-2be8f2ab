import { StrategyPlanner } from "@/components/strategy-planner";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[120px]" />
        <div className="absolute right-[-10%] top-1/3 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute left-[-5%] bottom-[-20%] h-[420px] w-[420px] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-0 lg:py-24">
        <StrategyPlanner />
      </div>
    </main>
  );
}
