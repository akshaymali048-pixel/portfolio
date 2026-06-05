"use client";

import { useEffect, useState } from "react";

type TerminalLine = {
  prefix: string;
  text: string;
  suffix?: string;
  suffixClass?: string;
};

const INIT_LINES: TerminalLine[] = [
  { prefix: "[init]", text: " Booting agent orchestrator..." },
  { prefix: "[init]", text: " Multi-Agent Orchestration...", suffix: " OK", suffixClass: "text-accent" },
  { prefix: "[init]", text: " Semantic Retrieval...", suffix: " OK", suffixClass: "text-accent" },
  { prefix: "[init]", text: " Loading RAG pipelines...", suffix: " OK", suffixClass: "text-accent" },
  { prefix: "[init]", text: " Checking memory buffers...", suffix: " OK", suffixClass: "text-accent" },
  { prefix: "[init]", text: " Syncing vector index...", suffix: " OK", suffixClass: "text-accent" },
  { prefix: "[system]", text: " All agents online. Ready for inference.", suffixClass: "text-foreground" },
];

const CHAR_DELAY_MS = 28;
const LINE_PAUSE_MS = 420;

export function AgentTerminal() {
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => setReduceMotion(media.matches);
    applyPreference();
    media.addEventListener("change", applyPreference);
    return () => media.removeEventListener("change", applyPreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleLines(INIT_LINES);
      setIsComplete(true);
      return;
    }

    if (currentLineIndex >= INIT_LINES.length) {
      setIsComplete(true);
      return;
    }

    const line = INIT_LINES[currentLineIndex];
    const fullText = line.text;

    if (typedText.length < fullText.length) {
      const timeout = window.setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, CHAR_DELAY_MS);
      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setVisibleLines((prev) => [...prev, line]);
      setTypedText("");
      setCurrentLineIndex((prev) => prev + 1);
    }, LINE_PAUSE_MS);

    return () => window.clearTimeout(timeout);
  }, [currentLineIndex, typedText, reduceMotion]);

  const activeLine = INIT_LINES[currentLineIndex];

  return (
    <div className="panel-border bg-surface font-mono text-sm leading-comfortable">
      <div className="flex items-center gap-2 border-b-2 border-border-sharp bg-surface-elevated px-4 py-3">
        <span className="h-2.5 w-2.5 bg-accent" aria-hidden="true" />
        <span className="h-2.5 w-2.5 bg-border-sharp" aria-hidden="true" />
        <span className="h-2.5 w-2.5 bg-border-sharp" aria-hidden="true" />
        <span className="ml-2 text-xs uppercase tracking-[0.2em] text-muted">
          system-boot — init
        </span>
      </div>

      <div
        className="min-h-[280px] space-y-2 px-4 py-5 text-[13px] md:min-h-[320px]"
        aria-live="polite"
        aria-label="Agent initialization terminal"
      >
        {visibleLines.map((line, index) => (
          <div key={`${line.prefix}-${index}`} className="flex flex-wrap gap-x-2">
            <span className="text-accent">{line.prefix}</span>
            <span className="text-muted">{line.text}</span>
            {line.suffix ? (
              <span className={line.suffixClass ?? "text-accent"}>{line.suffix}</span>
            ) : null}
          </div>
        ))}

        {!isComplete && activeLine ? (
          <div className="flex flex-wrap gap-x-2">
            <span className="text-accent">{activeLine.prefix}</span>
            <span className="text-muted">
              {typedText}
              <span className="terminal-cursor ml-0.5 inline-block h-4 w-2 bg-accent align-middle" />
            </span>
          </div>
        ) : null}

        {isComplete ? (
          <div className="flex flex-wrap gap-x-2 pt-1">
            <span className="text-accent">&gt;</span>
            <span className="text-muted">
              Awaiting query
              <span className="terminal-cursor ml-0.5 inline-block h-4 w-2 bg-accent align-middle" />
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
