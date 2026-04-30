"use client";

type Phase = "idle" | "insert" | "postorder";

type OutputPanelProps = {
  phase: Phase;
  values: number[];
};

export function OutputPanel({ phase, values }: OutputPanelProps) {
  const label =
    phase === "postorder" ? "Postorder traversal" : phase === "insert" ? "Building tree" : "Ready";

  return (
    <aside className="flex h-full flex-col bg-[#020617]">
      <div className="border-b border-zinc-800/80 px-3 py-2 text-[11px] text-zinc-400">
        <span className="font-medium text-zinc-200">OUTPUT</span>
      </div>
      <div className="flex-1 space-y-3 overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-slate-950 to-black px-3 py-3 text-[11px] text-zinc-200">
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2">
          <div className="mb-1 text-[10px] uppercase tracking-wide text-emerald-300/90">
            {label}
          </div>
          <div className="text-zinc-100">
            {values.length === 0 ? (
              <span className="text-zinc-500">Run the animation to see postorder output.</span>
            ) : (
              <code className="text-[11px]">
                [{values.join(", ")}]
              </code>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}


