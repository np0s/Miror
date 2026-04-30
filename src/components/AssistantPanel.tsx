 "use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function AssistantPanel() {
  return (
    <aside className="flex h-full flex-col bg-[#020617]">
      <div className="border-b border-zinc-800/80 px-3 py-2 text-[11px] text-zinc-400">
        <span className="font-medium text-zinc-200">AI ASSISTANT</span>
      </div>
      <div className="flex-1 space-y-3 overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-slate-950 to-black px-3 py-3">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 text-[11px] text-zinc-100 shadow-[0_0_25px_rgba(129,140,248,0.5)]"
        >
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1 font-medium text-[11px] text-indigo-100">
              <Sparkles className="h-3 w-3 text-indigo-300" />
              HELPER AI
            </p>
            <span className="rounded-full bg-black/40 px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-indigo-200/80">
              beta
            </span>
          </div>
          <p className="mt-1 text-[11px] text-zinc-200">
            Hello! I am your AI debugging assistant. Step through your code and I can help
            explain it or find bugs.
          </p>
          <button className="mt-2 inline-flex items-center gap-1 rounded-full border border-indigo-400/60 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-100 hover:bg-indigo-500/20">
            View suggestions
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </motion.div>
      </div>
      <div className="border-t border-zinc-800/80 bg-[#020617] px-3 py-2">
        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black/60 px-2 py-1.5">
          <span className="flex-1 text-[11px] text-zinc-500">
            Ask about your code...
          </span>
          <button className="rounded-md bg-indigo-500 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white hover:bg-indigo-400">
            Send
          </button>
        </div>
      </div>
    </aside>
  );
}


