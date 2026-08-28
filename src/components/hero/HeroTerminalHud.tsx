'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Zap, Activity, CheckCircle2, Play, RefreshCw, Copy, Check } from 'lucide-react';

interface CodeSnippet {
  id: string;
  name: string;
  lang: string;
  metric: string;
  code: string;
  output: string;
}

const SNIPPETS: CodeSnippet[] = [
  {
    id: 'jarvis',
    name: 'JarvisAgent.py',
    lang: 'Python (AsyncIO)',
    metric: '12ms dispatch',
    code: `class IntentDispatcher:
    def __init__(self, agents: List[BaseAgent]):
        self.registry = {a.domain: a for a in agents}
        self.fast_ast = DeterministicASTMatcher()
        
    async def dispatch(self, user_voice_cmd: str) -> ExecutionResult:
        # Fast-path local AST bypassing LLM roundtrip
        if direct_match := self.fast_ast.parse(user_voice_cmd):
            return await self.registry["system"].execute(direct_match)
            
        # Async semantic intent routing
        intent = await self.classify_intent(user_voice_cmd)
        return await self.registry[intent.domain].execute_isolated(intent.payload)`,
    output: `[JarvisCore] Voice input tokenized in 4.2ms
[Dispatcher] Matched direct OS action: <sys.audio_set(80%)>
[SystemAgent] State committed. Zero LLM latency overhead.`
  },
  {
    id: 'aegis',
    name: 'AegisTelemetry.py',
    lang: 'FastAPI + WebSockets',
    metric: '<85ms sync latency',
    code: `@router.websocket("/ws/telemetry/{incident_id}")
async def stream_incident_telemetry(
    websocket: WebSocket, 
    incident_id: UUID,
    repo: IncidentRepository = Depends()
):
    await manager.connect(websocket, incident_id)
    try:
        async for delta in redis_pubsub.listen_channel(incident_id):
            # Atomic state broadcast across active responders
            await websocket.send_json({
                "type": "GEOSPATIAL_UPDATE",
                "delta": delta,
                "timestamp": time.time_ns()
            })
    except WebSocketDisconnect:
        manager.disconnect(websocket, incident_id)`,
    output: `[AEGIS-Gateway] WS Connection established (Client #402)
[PostGIS] Spatial index hit in 1.4ms (Query: R_TREE)
[PubSub] Telemetry broadcast synced to 500+ active field units.`
  },
  {
    id: 'metrics',
    name: 'Benchmarks.json',
    lang: 'Telemetry Metrics',
    metric: '9.85 SPI Peak',
    code: `{
  "system_telemetry": {
    "academic_peak_spi": 9.85,
    "shipped_architectures": 4,
    "dispatch_latency_p99": "14.2ms",
    "concurrent_units_tested": 500,
    "uptime_availability": "99.98%"
  },
  "core_competencies": [
    "Autonomous Multi-Agent Systems",
    "Event-Driven WebSocket Pub/Sub",
    "High-Performance Full-Stack AI"
  ]
}`,
    output: `[Telemetry] All system health checks PASSING
[Verification] NPTEL IIT Madras + IIT Kharagpur Certified
[Status] Ready for Summer 2025/2026 FAANG Internships.`
  }
];

export function HeroTerminalHud() {
  const [activeSnippetIndex, setActiveSnippetIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const activeSnippet = SNIPPETS[activeSnippetIndex];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunSimulation = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
    }, 1200);
  };

  return (
    <div className="w-full max-w-xl mx-auto lg:max-w-none rounded-2xl border border-white/[0.12] bg-[#0A0D14]/90 backdrop-blur-xl shadow-2xl shadow-cyan-950/20 overflow-hidden">
      {/* Terminal Window Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-[11px] font-mono text-zinc-400 ml-2 hidden sm:inline">
            aryan@systems-core: ~/production
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/[0.06]">
          {SNIPPETS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveSnippetIndex(idx)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all ${
                activeSnippetIndex === idx
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed relative bg-[#06080E]/70 overflow-x-auto min-h-[220px]">
        {/* Subtle background circuit watermark */}
        <div className="absolute right-3 top-3 opacity-5 pointer-events-none">
          <Cpu className="w-32 h-32 text-cyan-400" />
        </div>

        <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-3 pb-2 border-b border-white/[0.04]">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-semibold">{activeSnippet.lang}</span>
            <span>•</span>
            <span className="text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
              ⚡ {activeSnippet.metric}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              title="Copy code snippet"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="text-[10px]">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.pre
            key={activeSnippet.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="text-zinc-300 font-mono text-xs sm:text-xs overflow-x-auto whitespace-pre selection:bg-cyan-500/30 selection:text-white"
          >
            <code>{activeSnippet.code}</code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Terminal Live Output & Execution HUD */}
      <div className="px-4 py-3 bg-black/80 border-t border-white/[0.08] flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              Live Telemetry Simulation
            </span>
          </div>

          <button
            onClick={handleRunSimulation}
            disabled={isExecuting}
            className="flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-mono bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all active:scale-95 disabled:opacity-50"
          >
            {isExecuting ? (
              <>
                <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" />
                <span>Executing Pipeline...</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                <span>Run Test Suite</span>
              </>
            )}
          </button>
        </div>

        <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-white/[0.04] text-[11px] font-mono text-zinc-400 leading-snug">
          <pre className="whitespace-pre-wrap text-emerald-400/90 font-mono">
            {isExecuting ? '>>> Executing asynchronous test fixtures across mock cluster...\n>>> Verification in progress...' : activeSnippet.output}
          </pre>
        </div>
      </div>
    </div>
  );
}
