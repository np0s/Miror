 "use client";

import { useState, useCallback } from "react";
import { EditorPanel } from "../components/EditorPanel";
import { MemoryGraph } from "../components/MemoryGraph";
import { OutputPanel } from "../components/OutputPanel";
import { Play, Rewind, FastForward } from "lucide-react";

type Phase = "idle" | "insert" | "postorder";

export default function Home() {
  const [currentLine, setCurrentLine] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [output, setOutput] = useState<number[]>([]);

  const handleRun = () => {
    setIsRunning(false);
    setPhase("insert");
    setOutput([]);
    // Small timeout so dependent effects see the transition.
    setTimeout(() => setIsRunning(true), 0);
  };

  const handleHighlightLine = useCallback((line: number | null) => {
    setCurrentLine(line);
  }, []);

  const handlePhaseChange = useCallback((p: Phase) => {
    setPhase(p);
  }, []);

  const handleOutputChange = useCallback((values: number[]) => {
    setOutput(values);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#050816] text-sm text-zinc-100">
      {/* Top bar */}
      <header className="flex h-11 items-center justify-between border-b border-zinc-800/80 bg-[#050816]/90 px-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-3 font-medium text-zinc-200">FlowTrace</span>
          <span className="mx-2 text-zinc-500">•</span>
          <span className="text-zinc-400">Binary Search Tree Visualization</span>
        </div>
        <div className="flex items-center gap-3 text-zinc-400">
          <span className="rounded-md border border-zinc-700/80 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wide">
            JavaScript
          </span>
          <span className="rounded-md border border-zinc-700/80 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wide">
            Local session
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left: Code editor */}
        <section className="w-[36%] min-w-[320px]">
          <EditorPanel currentLine={currentLine} />
        </section>

        {/* Center: BST animation */}
        <section className="flex-1">
          <MemoryGraph
            isRunning={isRunning}
            onHighlightLine={handleHighlightLine}
            onPhaseChange={handlePhaseChange}
            onOutputChange={handleOutputChange}
          />
        </section>

        {/* Right: Output column */}
        <section className="w-[26%] min-w-[260px]">
          <OutputPanel phase={phase} values={output} />
        </section>
      </main>

      {/* Bottom controls */}
      <footer className="flex items-center justify-between border-t border-zinc-800/80 bg-black/90 px-4 py-2 text-[11px] text-zinc-400">
        <div className="flex items-center gap-3 text-[11px]">
          <button className="inline-flex items-center gap-1 rounded-full border border-zinc-700/80 bg-zinc-900/80 px-2 py-1 text-zinc-200 hover:bg-zinc-800">
            <Rewind className="h-3 w-3" />
          </button>
          <button
            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/80 bg-emerald-500/90 px-4 py-1 text-[11px] font-medium text-black shadow-[0_0_20px_rgba(16,185,129,0.6)] hover:bg-emerald-400"
            onClick={handleRun}
          >
            <Play className="h-3 w-3" />
            RUN
          </button>
          <button className="inline-flex items-center gap-1 rounded-full border border-zinc-700/80 bg-zinc-900/80 px-2 py-1 text-zinc-200 hover:bg-zinc-800">
            <FastForward className="h-3 w-3" />
          </button>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-zinc-500">
          <span>Speed</span>
          <div className="h-1.5 w-24 rounded-full bg-zinc-800">
            <div className="h-1.5 w-1/3 rounded-full bg-emerald-400" />
          </div>
          <span>1x</span>
        </div>
      </footer>
    </div>
  );
}
