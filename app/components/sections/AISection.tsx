'use client';

import { useState, useEffect, useRef } from 'react';
import { aiProjects } from '../../lib/data';
import LazyVideo from '../ui/LazyVideo';

const BOOT_STEPS = [
  { time: '00.90s', text: 'Mounting TensorFlow & PyTorch runtimes... [OK]', pct: 18 },
  { time: '01.80s', text: 'Loading OCR & CAD Vision weights... [OK]', pct: 36 },
  { time: '02.70s', text: 'Indexing RAG vector embeddings... [OK]', pct: 55 },
  { time: '03.60s', text: 'Epoch 50/50 converged (loss: 0.012)... [OK]', pct: 78 },
  { time: '04.50s', text: 'All 7 AI/ML pipelines online and ready.', pct: 100 },
];

export default function AISection() {
  const [status, setStatus] = useState<'idle' | 'booting' | 'ready'>('idle');
  const [logs, setLogs] = useState<typeof BOOT_STEPS>([]);
  const [progress, setProgress] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const consoleRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!consoleRef.current) return;
    if (status === 'booting') {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [logs, status]);

  const runPipeline = () => {
    if (status === 'booting') return;

    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setStatus('booting');
    setLogs([]);
    setProgress(5);
    setSelectedId(null);

    BOOT_STEPS.forEach((step, idx) => {
      const t = setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        setProgress(step.pct);
        if (idx === BOOT_STEPS.length - 1) {
          const doneTimer = setTimeout(() => {
            setStatus('ready');
            setSelectedId(aiProjects[0]?.id ?? null);
          }, 1300);
          timersRef.current.push(doneTimer);
        }
      }, (idx + 1) * 900);
      timersRef.current.push(t);
    });
  };

  return (
    <section
      id="ai-ml"
      className="py-16 sm:py-20 lg:py-24 bg-ink-surface text-bone overflow-visible relative border-t border-white/10"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 text-left">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-coral font-semibold mb-2">
            03 // Intelligent Systems
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-bone leading-none">
              AI &amp; Machine Learning
            </h2>
            <p className="text-bone/70 text-sm sm:text-base max-w-xl leading-relaxed">
              From predictive analytics and RAG semantic search to automated OCR pipelines and multilingual voice agents.
            </p>
          </div>
        </div>

        {/* Unified Hardware/Software Telemetry Deck */}
        <div className="rounded-3xl bg-ink-card border border-white/10 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
          {/* Top Instrument Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-ink border-b border-white/10 flex flex-wrap items-center justify-between gap-3 select-none">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-coral text-ink font-mono text-[10px] font-bold tracking-wider">
                ZD
              </span>
              <span className="font-mono text-xs text-bone/80 tracking-wide">
                ZYRODEV // AI TELEMETRY WORKBENCH
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span
                className={`w-2 h-2 rounded-full ${
                  status === 'ready'
                    ? 'bg-emerald-400'
                    : status === 'booting'
                    ? 'bg-coral animate-ping'
                    : 'bg-bone/35'
                }`}
              />
              <span className="text-bone/70 uppercase tracking-wider">
                {status === 'idle' && 'STANDBY'}
                {status === 'booting' && `EXECUTING (${progress}%)`}
                {status === 'ready' && `ONLINE · ${aiProjects.length} MODULES`}
              </span>
            </div>
          </div>

          {/* 2-Column Instrument Body */}
          <div className="flex flex-col lg:flex-row items-stretch">
            {/* Left Control Deck */}
            <div className="w-full lg:w-[32%] bg-ink p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-6">
              {/* Telemetry Readout */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-ink-card border border-white/10 p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone/45">
                      Modules
                    </div>
                    <div className="font-mono text-xl font-bold text-bone mt-0.5">
                      0{aiProjects.length}
                    </div>
                  </div>
                  <div className="rounded-xl bg-ink-card border border-white/10 p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone/45">
                      State
                    </div>
                    <div className="font-mono text-sm font-bold text-coral mt-1.5 uppercase">
                      {status}
                    </div>
                  </div>
                </div>

                {/* Live Signal Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-bone/50 uppercase">
                    <span>Pipeline Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-coral transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Tactile Launch Switch */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={runPipeline}
                  disabled={status === 'booting'}
                  className={`w-full min-h-[54px] px-5 py-4 rounded-xl font-mono text-sm sm:text-base font-bold tracking-wider uppercase transition-all duration-150 active:translate-y-0.5 select-none ${
                    status === 'booting'
                      ? 'bg-white/10 text-bone/45 border border-white/10 cursor-not-allowed'
                      : 'bg-coral hover:bg-coral-hover text-ink shadow-[0_6px_0_#9E3B20] active:shadow-[0_2px_0_#9E3B20] cursor-pointer'
                  }`}
                >
                  {status === 'idle' && '▶ RUN AI PIPELINE'}
                  {status === 'booting' && 'EXECUTING...'}
                  {status === 'ready' && '↻ RE-RUN PIPELINE'}
                </button>
                <p className="text-[11px] font-mono text-coral/75 tracking-widest uppercase text-center animate-[pulse_2.8s_ease-in-out_infinite] select-none">
                  {status === 'ready'
                    ? 'Select any module to inspect'
                    : '> Press switch to execute'}
                </p>
              </div>
            </div>

            {/* Right Execution & Module Inspector */}
            <div
              ref={consoleRef}
              data-lenis-prevent
              style={{ WebkitOverflowScrolling: 'touch', scrollbarGutter: 'stable' }}
              className="w-full lg:w-[68%] h-[360px] sm:h-[420px] lg:h-[460px] bg-ink-surface p-4 sm:p-6 overflow-y-auto overscroll-y-contain"
            >
              {status === 'idle' && (
                <div className="h-full flex flex-col justify-center items-start font-mono text-xs sm:text-sm text-bone/70 space-y-2">
                  <div>
                    <span className="text-coral mr-2">zyrodev@ai:~$</span>
                    <span>telemetry idle — {aiProjects.length} AI/ML pipelines staged</span>
                    <span className="inline-block w-2 h-4 bg-coral ml-2 animate-pulse align-middle" />
                  </div>
                  <p className="text-bone/45 text-xs">
                    Click &ldquo;RUN AI PIPELINE&rdquo; on the control deck to initialize diagnostics and inspect solutions.
                  </p>
                </div>
              )}

              {status === 'booting' && (
                <div className="font-mono text-xs sm:text-sm space-y-2.5">
                  <div className="text-bone/50">zyrodev@ai:~$ ./execute_pipeline.sh --all</div>
                  {logs.map((entry, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-bone/85">
                      <span className="text-coral flex-shrink-0">[{entry.time}]</span>
                      <span>{entry.text}</span>
                    </div>
                  ))}
                  <span className="inline-block w-2 h-4 bg-coral animate-pulse" />
                </div>
              )}

              {status === 'ready' && (
                <div className="space-y-2.5">
                  {aiProjects.map((project, idx) => {
                    const isOpen = selectedId === project.id;
                    const modCode = `AI-${String(idx + 1).padStart(2, '0')}`;
                    return (
                      <div
                        key={project.id}
                        className={`rounded-2xl border transition-colors ${
                          isOpen
                            ? 'bg-ink-card border-coral/50'
                            : 'bg-ink/60 border-white/10 hover:border-white/25'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            const next = isOpen ? null : project.id;
                            setSelectedId(next);
                            if (next) {
                              const card = e.currentTarget.parentElement;
                              requestAnimationFrame(() => {
                                card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                              });
                            }
                          }}
                          className="w-full px-4 py-3.5 min-h-[44px] flex items-center justify-between gap-3 text-left"
                          aria-expanded={isOpen}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-xs font-bold text-coral flex-shrink-0">
                              {modCode}
                            </span>
                            <span className="font-semibold text-sm sm:text-base text-bone truncate">
                              {project.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 flex-shrink-0">
                            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              LOADED
                            </span>
                            <span className="font-mono text-xs text-coral">
                              {isOpen ? '[-]' : '[+]'}
                            </span>
                          </div>
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-3 border-t border-white/10 space-y-4">
                            <p className="text-bone/80 text-xs sm:text-sm leading-relaxed">
                              {project.description}
                            </p>

                            {project.videoUrl && (
                              <div className="relative aspect-[21/10] w-full rounded-xl overflow-hidden bg-ink border border-white/10">
                                <LazyVideo
                                  src={project.videoUrl}
                                  alt={project.title}
                                  className="w-full h-full object-contain bg-ink"
                                  sizes="(max-width: 640px) 100vw, 800px"
                                />
                              </div>
                            )}

                            {project.techStack && (
                              <div className="flex flex-wrap gap-1.5">
                                {project.techStack.split(' | ').map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 font-mono text-[11px] text-coral"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
