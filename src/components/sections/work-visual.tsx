import type { WorkVisual as Kind } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Art-directed, code-drawn product mockups — crisp at any DPI, theme-aware,
 * and zero image weight. Swap for real case-study shots when available.
 */
const shell = "absolute rounded-[22px] bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] ring-1 ring-black/5";

function Fintech() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_10%,#ffb38a_0%,#ff5a1f_45%,#c2370b_100%)]">
      <div className={cn(shell, "left-1/2 top-[14%] h-[115%] w-[44%] -translate-x-1/2 p-3.5")}>
        <div className="flex items-center justify-between">
          <div className="h-2 w-10 rounded-full bg-neutral-200" />
          <div className="size-5 rounded-full bg-neutral-900" />
        </div>
        <div className="mt-4 rounded-2xl bg-neutral-900 p-3.5 text-white">
          <div className="text-[8px] uppercase tracking-widest text-white/50">Balance</div>
          <div className="mt-1 text-[18px] font-semibold tracking-tight">$24,580.20</div>
          <div className="mt-4 flex gap-1.5">
            <div className="h-5 flex-1 rounded-full bg-[#ff5a1f]" />
            <div className="h-5 flex-1 rounded-full bg-white/15" />
          </div>
        </div>
        {[62, 40, 78, 30].map((w, i) => (
          <div key={i} className="mt-3 flex items-center gap-2.5">
            <div className="size-7 rounded-full bg-neutral-100" />
            <div className="flex-1">
              <div className="h-1.5 rounded-full bg-neutral-200" style={{ width: `${w}%` }} />
              <div className="mt-1.5 h-1.5 w-1/3 rounded-full bg-neutral-100" />
            </div>
            <div className="h-1.5 w-8 rounded-full bg-neutral-300" />
          </div>
        ))}
      </div>
      <div className={cn(shell, "left-[8%] top-[46%] w-[30%] rotate-[-8deg] p-3")}>
        <div className="text-[8px] font-medium text-neutral-400">Sent to Emma</div>
        <div className="text-[14px] font-semibold text-neutral-900">+$1,200</div>
        <div className="mt-2 h-1 w-full rounded-full bg-emerald-400" />
      </div>
    </div>
  );
}

function Dashboard() {
  const bars = [38, 62, 45, 80, 56, 92, 70, 84, 60, 96, 74, 88];
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_80%_0%,#c9d6ff_0%,#6d7cff_45%,#2a2f8f_100%)]">
      <div className={cn(shell, "left-[8%] top-[14%] h-[100%] w-[96%] p-4")}>
        <div className="flex gap-3">
          <div className="hidden w-[18%] space-y-2 sm:block">
            {[80, 60, 70, 50, 65].map((w, i) => (
              <div key={i} className={cn("h-2 rounded-full", i === 1 ? "bg-indigo-500" : "bg-neutral-200")} style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-3 gap-2">
              {["$84.2k", "12.4%", "3,204"].map((v) => (
                <div key={v} className="rounded-xl bg-neutral-50 p-2.5 ring-1 ring-neutral-100">
                  <div className="h-1.5 w-1/2 rounded-full bg-neutral-200" />
                  <div className="mt-2 text-[13px] font-semibold text-neutral-900">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex h-28 items-end gap-1.5 rounded-xl bg-neutral-50 p-3 ring-1 ring-neutral-100">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className={cn("flex-1 rounded-t-md", i === 9 ? "bg-indigo-500" : "bg-indigo-200")}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-3 rounded-xl bg-neutral-50 p-3 ring-1 ring-neutral-100">
              <svg viewBox="0 0 200 50" className="h-14 w-full" preserveAspectRatio="none" aria-hidden>
                <defs>
                  <linearGradient id="dash-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#6d7cff" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#6d7cff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 40 C20 36 30 18 50 22 S80 38 100 26 S140 6 160 14 S190 8 200 4 V50 H0Z" fill="url(#dash-fill)" />
                <path d="M0 40 C20 36 30 18 50 22 S80 38 100 26 S140 6 160 14 S190 8 200 4" fill="none" stroke="#6d7cff" strokeWidth="2" />
              </svg>
            </div>
            {[70, 55, 82].map((w, i) => (
              <div key={i} className="mt-2.5 flex items-center gap-3 px-1">
                <div className="size-5 rounded-md bg-indigo-100" />
                <div className="h-1.5 rounded-full bg-neutral-200" style={{ width: `${w * 0.5}%` }} />
                <div className="ml-auto h-1.5 w-10 rounded-full bg-neutral-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Health() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(110%_100%_at_30%_0%,#c8f5e1_0%,#2fbf8a_50%,#0d6b4c_100%)]">
      {[
        { l: "18%", t: "20%", r: "-6deg" },
        { l: "52%", t: "12%", r: "5deg" },
      ].map((p, idx) => (
        <div
          key={idx}
          className={cn(shell, "h-[110%] w-[32%] p-3")}
          style={{ left: p.l, top: p.t, transform: `rotate(${p.r})` }}
        >
          <div className="h-2 w-12 rounded-full bg-neutral-200" />
          <div className="mt-3 rounded-xl bg-emerald-50 p-2.5">
            <div className="text-[9px] font-semibold text-emerald-700">{idx ? "Tomorrow" : "Dr. Rahman"}</div>
            <div className="mt-1.5 grid grid-cols-4 gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={cn("h-4 rounded-md", i === (idx ? 5 : 2) ? "bg-emerald-500" : "bg-white")} />
              ))}
            </div>
          </div>
          {[70, 50, 60].map((w, i) => (
            <div key={i} className="mt-2.5 flex items-center gap-2">
              <div className="size-6 rounded-lg bg-neutral-100" />
              <div className="h-1.5 rounded-full bg-neutral-200" style={{ width: `${w}%` }} />
            </div>
          ))}
          <div className="mt-3 h-6 rounded-full bg-neutral-900" />
        </div>
      ))}
    </div>
  );
}

function System() {
  const swatches = ["#121210", "#ff5a1f", "#ffd166", "#06d6a0", "#118ab2", "#ef476f"];
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,#3a3a36_0%,#161614_70%)]">
      <div className="absolute inset-[10%] grid grid-cols-6 grid-rows-4 gap-2.5">
        <div className="col-span-3 row-span-2 rounded-2xl bg-white p-3">
          <div className="text-[22px] font-semibold leading-none tracking-tight text-neutral-900">Aa</div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-neutral-200" />
            <div className="h-1.5 w-3/5 rounded-full bg-neutral-200" />
          </div>
        </div>
        <div className="col-span-3 row-span-1 grid grid-cols-6 gap-1.5 rounded-2xl bg-white/10 p-2">
          {swatches.map((c) => (
            <div key={c} className="rounded-lg" style={{ background: c }} />
          ))}
        </div>
        <div className="col-span-3 row-span-1 flex items-center gap-2 rounded-2xl bg-white/10 px-3">
          <div className="h-6 flex-1 rounded-full bg-[#ff5a1f]" />
          <div className="h-6 flex-1 rounded-full ring-1 ring-white/40" />
        </div>
        <div className="col-span-2 row-span-2 rounded-2xl bg-white/10 p-3">
          <div className="h-5 w-9 rounded-full bg-[#ff5a1f] p-0.5">
            <div className="ml-auto size-4 rounded-full bg-white" />
          </div>
          <div className="mt-3 size-5 rounded-md bg-white/80" />
        </div>
        <div className="col-span-4 row-span-2 rounded-2xl bg-white p-3">
          <div className="flex gap-2">
            <div className="size-8 rounded-full bg-neutral-200" />
            <div className="flex-1 space-y-1.5 pt-1">
              <div className="h-1.5 w-1/2 rounded-full bg-neutral-300" />
              <div className="h-1.5 w-1/3 rounded-full bg-neutral-200" />
            </div>
          </div>
          <div className="mt-3 h-7 rounded-lg bg-neutral-100 ring-1 ring-neutral-200" />
        </div>
      </div>
    </div>
  );
}

const map: Record<Kind, () => React.JSX.Element> = {
  fintech: Fintech,
  dashboard: Dashboard,
  health: Health,
  system: System,
};

export function WorkVisual({ kind }: { kind: Kind }) {
  const Comp = map[kind];
  return <Comp />;
}
