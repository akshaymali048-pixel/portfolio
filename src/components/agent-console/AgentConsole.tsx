"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  agentPrompts,
  lineTypeLabels,
  type AgentPrompt,
  type ConsoleLine,
} from "@/lib/agent-console";

const LINE_DELAY_MS = 520;
const CHAR_DELAY_MS = 12;

type DisplayLine = ConsoleLine & { id: string };

function linePrefix(type: ConsoleLine["type"]) {
  return `[${lineTypeLabels[type]}]`;
}

function ConsoleLineRow({ line }: { line: DisplayLine }) {
  const prefix = linePrefix(line.type);

  return (
    <div
      className={`console-line console-line--${line.type} flex flex-wrap gap-x-2 leading-relaxed`}
    >
      <span className="shrink-0 font-semibold">{prefix}</span>
      <span className="min-w-0 break-words">{line.content}</span>
    </div>
  );
}

export function AgentConsole() {
  const [activePromptId, setActivePromptId] = useState<string | null>(null);
  const [displayLines, setDisplayLines] = useState<DisplayLine[]>([]);
  const [streamingLine, setStreamingLine] = useState<DisplayLine | null>(null);
  const [streamingText, setStreamingText] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const runIdRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => setReduceMotion(media.matches);
    applyPreference();
    media.addEventListener("change", applyPreference);
    return () => media.removeEventListener("change", applyPreference);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [displayLines, streamingText, reduceMotion]);

  const runScript = useCallback(
    async (prompt: AgentPrompt) => {
      const runId = ++runIdRef.current;
      setActivePromptId(prompt.id);
      setDisplayLines([]);
      setStreamingLine(null);
      setStreamingText("");
      setIsRunning(true);

      if (reduceMotion) {
        const instantLines = prompt.script.map((line, index) => ({
          ...line,
          id: `${prompt.id}-${index}`,
        }));
        setDisplayLines(instantLines);
        setIsRunning(false);
        return;
      }

      for (let index = 0; index < prompt.script.length; index += 1) {
        if (runId !== runIdRef.current) return;

        const line = prompt.script[index];
        const lineId = `${prompt.id}-${index}`;
        const displayLine: DisplayLine = { ...line, id: lineId };

        setStreamingLine(displayLine);
        setStreamingText("");

        for (let charIndex = 0; charIndex <= line.content.length; charIndex += 1) {
          if (runId !== runIdRef.current) return;
          setStreamingText(line.content.slice(0, charIndex));
          if (charIndex < line.content.length) {
            await new Promise((resolve) =>
              window.setTimeout(resolve, CHAR_DELAY_MS),
            );
          }
        }

        setDisplayLines((prev) => [...prev, displayLine]);
        setStreamingLine(null);
        setStreamingText("");

        if (index < prompt.script.length - 1) {
          await new Promise((resolve) =>
            window.setTimeout(resolve, LINE_DELAY_MS),
          );
        }
      }

      if (runId === runIdRef.current) {
        setIsRunning(false);
      }
    },
    [reduceMotion],
  );

  const handlePromptClick = (prompt: AgentPrompt) => {
    if (isRunning && activePromptId === prompt.id) return;
    void runScript(prompt);
  };

  return (
    <section id="agent-console" className="border-b-2 border-border-sharp">
      <div className="mx-auto max-w-6xl px-6 py-20 leading-comfortable md:py-24">
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Interactive Demo
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Agent Console
          </h2>
          <p className="mt-4 text-muted">
            A simulated agentic workflow — select a prompt to watch tool calls,
            vector searches, and reasoned responses stream line-by-line.
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted/80">
            Frontend simulation — no live LLM backend
          </p>
        </div>

        <div className="panel-border overflow-hidden bg-[#080808] font-mono text-[13px] leading-comfortable shadow-[inset_0_0_60px_rgba(229,9,20,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border-sharp bg-surface-elevated px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-accent" aria-hidden="true" />
              <span className="h-2.5 w-2.5 bg-border-sharp" aria-hidden="true" />
              <span className="h-2.5 w-2.5 bg-border-sharp" aria-hidden="true" />
              <span className="ml-2 text-xs uppercase tracking-[0.2em] text-muted">
                agent-console — workflow runner
              </span>
            </div>
            <span
              className={`text-xs uppercase tracking-[0.2em] ${
                isRunning ? "text-accent" : "text-muted"
              }`}
            >
              {isRunning ? "Running" : "Idle"}
            </span>
          </div>

          <div className="border-b-2 border-border-sharp bg-background px-4 py-4">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">
              Example Queries
            </p>
            <div className="flex flex-wrap gap-2">
              {agentPrompts.map((prompt) => {
                const isActive = activePromptId === prompt.id;
                return (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => handlePromptClick(prompt)}
                    disabled={isRunning && isActive}
                    className={`border-2 px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors disabled:cursor-not-allowed ${
                      isActive
                        ? "border-accent bg-accent text-foreground"
                        : "border-border-sharp bg-surface-elevated text-muted hover:border-accent hover:text-foreground"
                    }`}
                  >
                    {prompt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={scrollRef}
            className="console-output max-h-[420px] min-h-[320px] overflow-y-auto px-4 py-5 md:min-h-[360px]"
            aria-live="polite"
            aria-label="Agent workflow terminal output"
          >
            {displayLines.length === 0 && !streamingLine ? (
              <div className="space-y-2 text-muted">
                <p>
                  <span className="text-accent">&gt;</span> Agent runtime initialized.
                </p>
                <p>
                  <span className="text-accent">&gt;</span> Select a prompt chip to
                  begin simulated inference.
                  <span className="terminal-cursor ml-1 inline-block h-4 w-2 bg-accent align-middle" />
                </p>
              </div>
            ) : null}

            <div className="space-y-3">
              {displayLines.map((line) => (
                <ConsoleLineRow key={line.id} line={line} />
              ))}

              {streamingLine ? (
                <div
                  className={`console-line console-line--${streamingLine.type} flex flex-wrap gap-x-2 leading-relaxed`}
                >
                  <span className="shrink-0 font-semibold">
                    {linePrefix(streamingLine.type)}
                  </span>
                  <span className="min-w-0 break-words">
                    {streamingText}
                    <span className="terminal-cursor ml-0.5 inline-block h-4 w-2 bg-accent align-middle" />
                  </span>
                </div>
              ) : null}

              {!isRunning && displayLines.length > 0 ? (
                <div className="flex flex-wrap gap-x-2 pt-2 text-muted">
                  <span className="text-accent">&gt;</span>
                  <span>
                    Workflow complete. Run another query.
                    <span className="terminal-cursor ml-1 inline-block h-4 w-2 bg-accent align-middle" />
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
