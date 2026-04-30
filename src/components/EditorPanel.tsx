"use client";

import { useEffect, useRef, useState } from "react";
import Editor, { OnMount } from "@monaco-editor/react";
import type * as Monaco from "monaco-editor";
import { BST_SOURCE } from "../bst/bstSource";

type EditorPanelProps = {
  /** Current line to highlight (1-based). */
  currentLine: number | null;
};

export function EditorPanel({ currentLine }: EditorPanelProps) {
  const [code] = useState(BST_SOURCE);
  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof Monaco | null>(null);
  const decorationIdsRef = useRef<string[]>([]);

  const handleMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
  };

  useEffect(() => {
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    if (!editor || !monaco) return;

    // Clear previous decorations
    decorationIdsRef.current = editor.deltaDecorations(
      decorationIdsRef.current,
      currentLine
        ? [
            {
              range: new monaco.Range(currentLine, 1, currentLine, 1),
              options: {
                isWholeLine: true,
                className: "bst-active-line",
                marginClassName: "bst-active-line-margin",
              },
            },
          ]
        : []
    );

    if (currentLine) {
      editor.revealLineInCenter(currentLine);
    }
  }, [currentLine]);

  return (
    <div className="flex h-full flex-col border-r border-zinc-800/80 bg-[#050816]">
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-3 py-2 text-[11px] text-zinc-400">
        <span className="font-medium text-zinc-200">BST SOURCE</span>
        <span className="rounded-sm bg-zinc-900/80 px-1.5 py-0.5 text-[10px]">
          BST.js (read‑only)
        </span>
      </div>
      <div className="flex-1 bg-[#050816]">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onMount={handleMount}
          options={{
            fontSize: 12,
            minimap: { enabled: false },
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            padding: { top: 12 },
            readOnly: true,
          }}
        />
      </div>
    </div>
  );
}

