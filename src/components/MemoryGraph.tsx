"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BST_LINE_MAP } from "../bst/bstSource";

type BstNode = {
  id: string;
  value: number;
  x: number;
  y: number;
  highlighted?: boolean;
};

type BstLink = {
  from: string;
  to: string;
};

type Phase = "insert" | "postorder";

type BstStep = {
  nodes: BstNode[];
  links: BstLink[];
  /** Marker into BST_LINE_MAP for line highlighting. */
  marker: keyof typeof BST_LINE_MAP;
  phase: Phase;
  /** Value being visited in postorder phase (used for output). */
  visitValue?: number;
};

// Detailed animation sequence with line-by-line highlighting
const BST_STEPS: BstStep[] = [
  // Insert 10: Start insert function
  {
    nodes: [],
    links: [],
    marker: "insert_start",
    phase: "insert",
  },
  // Insert 10: Check root is null
  {
    nodes: [],
    links: [],
    marker: "insert_check_root",
    phase: "insert",
  },
  // Insert 10: Create root node
  {
    nodes: [{ id: "n10", value: 10, x: 320, y: 80, highlighted: true }],
    links: [],
    marker: "insert_create_root",
    phase: "insert",
  },
  
  // Insert 5: Start insert function
  {
    nodes: [{ id: "n10", value: 10, x: 320, y: 80 }],
    links: [],
    marker: "insert_start",
    phase: "insert",
  },
  // Insert 5: Call insertNode helper
  {
    nodes: [{ id: "n10", value: 10, x: 320, y: 80, highlighted: true }],
    links: [],
    marker: "insert_call_helper",
    phase: "insert",
  },
  // Insert 5: Compare value < node.value
  {
    nodes: [{ id: "n10", value: 10, x: 320, y: 80, highlighted: true }],
    links: [],
    marker: "insert_node_compare",
    phase: "insert",
  },
  // Insert 5: Check left is null
  {
    nodes: [{ id: "n10", value: 10, x: 320, y: 80, highlighted: true }],
    links: [],
    marker: "insert_check_left",
    phase: "insert",
  },
  // Insert 5: Create left node
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
    ],
    links: [{ from: "n10", to: "n5" }],
    marker: "insert_create_left",
    phase: "insert",
  },
  
  // Insert 15: Start insert function
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
    ],
    links: [{ from: "n10", to: "n5" }],
    marker: "insert_start",
    phase: "insert",
  },
  // Insert 15: Call insertNode helper
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
    ],
    links: [{ from: "n10", to: "n5" }],
    marker: "insert_call_helper",
    phase: "insert",
  },
  // Insert 15: Compare value > node.value
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
    ],
    links: [{ from: "n10", to: "n5" }],
    marker: "insert_node_compare",
    phase: "insert",
  },
  // Insert 15: Check right is null
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
    ],
    links: [{ from: "n10", to: "n5" }],
    marker: "insert_check_right",
    phase: "insert",
  },
  // Insert 15: Create right node
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160, highlighted: true },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
    ],
    marker: "insert_create_right",
    phase: "insert",
  },
  
  // Insert 3: Start insert function
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
    ],
    marker: "insert_start",
    phase: "insert",
  },
  // Insert 3: Call insertNode helper
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
    ],
    marker: "insert_call_helper",
    phase: "insert",
  },
  // Insert 3: Compare and recurse left
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
    ],
    marker: "insert_recurse_left",
    phase: "insert",
  },
  // Insert 3: Compare at node 5
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
    ],
    marker: "insert_node_compare",
    phase: "insert",
  },
  // Insert 3: Check left is null
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
    ],
    marker: "insert_check_left",
    phase: "insert",
  },
  // Insert 3: Create left node
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240, highlighted: true },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
    ],
    marker: "insert_create_left",
    phase: "insert",
  },
  
  // Insert 7: Start insert function
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
    ],
    marker: "insert_start",
    phase: "insert",
  },
  // Insert 7: Call insertNode helper
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
    ],
    marker: "insert_call_helper",
    phase: "insert",
  },
  // Insert 7: Compare and recurse left
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
    ],
    marker: "insert_recurse_left",
    phase: "insert",
  },
  // Insert 7: Compare at node 5
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
    ],
    marker: "insert_node_compare",
    phase: "insert",
  },
  // Insert 7: Check right is null
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
    ],
    marker: "insert_check_right",
    phase: "insert",
  },
  // Insert 7: Create right node
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240, highlighted: true },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "insert_create_right",
    phase: "insert",
  },
  
  // Postorder traversal starts
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_start",
    phase: "postorder",
  },
  // Postorder: Initialize result array
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_init",
    phase: "postorder",
  },
  // Postorder: Call helper with root
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_call_helper",
    phase: "postorder",
  },
  // Postorder: Recurse left from root
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_recurse_left",
    phase: "postorder",
  },
  // Postorder: Recurse left from node 5
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240, highlighted: true },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_recurse_left",
    phase: "postorder",
  },
  // Postorder: Visit node 3 (leaf)
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240, highlighted: true },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_visit",
    phase: "postorder",
    visitValue: 3,
  },
  // Postorder: Recurse right from node 5
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240, highlighted: true },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_recurse_right",
    phase: "postorder",
  },
  // Postorder: Visit node 7 (leaf)
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240, highlighted: true },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_visit",
    phase: "postorder",
    visitValue: 7,
  },
  // Postorder: Visit node 5
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160, highlighted: true },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_visit",
    phase: "postorder",
    visitValue: 5,
  },
  // Postorder: Recurse right from root
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160, highlighted: true },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_recurse_right",
    phase: "postorder",
  },
  // Postorder: Visit node 15 (leaf)
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80 },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160, highlighted: true },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_visit",
    phase: "postorder",
    visitValue: 15,
  },
  // Postorder: Visit root node 10
  {
    nodes: [
      { id: "n10", value: 10, x: 320, y: 80, highlighted: true },
      { id: "n5", value: 5, x: 220, y: 160 },
      { id: "n15", value: 15, x: 420, y: 160 },
      { id: "n3", value: 3, x: 160, y: 240 },
      { id: "n7", value: 7, x: 280, y: 240 },
    ],
    links: [
      { from: "n10", to: "n5" },
      { from: "n10", to: "n15" },
      { from: "n5", to: "n3" },
      { from: "n5", to: "n7" },
    ],
    marker: "postorder_visit",
    phase: "postorder",
    visitValue: 10,
  },
];

type MemoryGraphProps = {
  isRunning: boolean;
  onHighlightLine: (line: number | null) => void;
  onPhaseChange: (phase: "idle" | "insert" | "postorder") => void;
  onOutputChange: (values: number[]) => void;
};

export function MemoryGraph({
  isRunning,
  onHighlightLine,
  onPhaseChange,
  onOutputChange,
}: MemoryGraphProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!isRunning) {
      onHighlightLine(null);
      onPhaseChange("idle");
      setStepIndex(0);
      return;
    }

    let cancelled = false;
    const visited: number[] = [];

    const run = (index: number) => {
      if (cancelled) return;
      const step = BST_STEPS[index];
      const line = BST_LINE_MAP[step.marker];

      onHighlightLine(line ?? null);
      onPhaseChange(step.phase === "insert" ? "insert" : "postorder");

      if (step.phase === "postorder" && typeof step.visitValue === "number") {
        visited.push(step.visitValue);
        onOutputChange([...visited]);
      }

      setStepIndex(index);

      if (index < BST_STEPS.length - 1) {
        setTimeout(() => run(index + 1), 800);
      }
    };

    run(0);

    return () => {
      cancelled = true;
    };
  }, [isRunning, onHighlightLine, onPhaseChange, onOutputChange]);

  const currentStep = BST_STEPS[stepIndex] ?? BST_STEPS[0];

  return (
    <div className="flex h-full flex-col border-r border-zinc-800/80 bg-[#020617]">
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-3 py-2 text-[11px] text-zinc-400">
        <span className="font-medium text-zinc-200">BST ANIMATION</span>
        <span className="rounded-sm bg-zinc-900/80 px-1.5 py-0.5 text-[10px]">
          Step {stepIndex + 1} / {BST_STEPS.length}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-black">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.18),_transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative flex h-full w-full items-center justify-center p-6"
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 640 360"
            className="rounded-xl border border-slate-800/80 bg-black/40 shadow-[0_0_40px_rgba(0,0,0,0.9)]"
          >
            {/* Links */}
            {currentStep.links.map((link) => {
              const from = currentStep.nodes.find((n) => n.id === link.from);
              const to = currentStep.nodes.find((n) => n.id === link.to);
              if (!from || !to) return null;
              return (
                <line
                  key={`${link.from}-${link.to}`}
                  x1={from.x}
                  y1={from.y + 10}
                  x2={to.x}
                  y2={to.y - 10}
                  stroke="rgba(148,163,184,0.9)"
                  strokeWidth={2}
                />
              );
            })}

            {/* Nodes */}
            {currentStep.nodes.map((node) => (
              <g key={node.id} transform={`translate(${node.x},${node.y})`}>
                <circle
                  r={18}
                  fill={node.highlighted ? "rgb(34,197,94)" : "rgb(15,23,42)"}
                  stroke={
                    node.highlighted
                      ? "rgba(34,197,94,0.9)"
                      : "rgba(148,163,184,0.9)"
                  }
                  strokeWidth={2}
                />
                <text
                  x={0}
                  y={4}
                  textAnchor="middle"
                  fill="rgb(226,232,240)"
                  fontSize={12}
                  fontFamily="system-ui, sans-serif"
                >
                  {node.value}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
