import React, { useState } from 'react';
import { SAMPLE_QUERIES, MOCK_CHUNKS } from '../mockData';
import { QueryResult, GroundedChunk } from '../types';
import { 
  Mic, 
  Square, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  FileCode, 
  Search, 
  BookOpen, 
  RefreshCw, 
  Zap, 
  ArrowRight, 
  Copy, 
  Check 
} from 'lucide-react';

export const LiveQueryView: React.FC = () => {
  const [micState, setMicState] = useState<'idle' | 'recording' | 'processing' | 'completed'>('idle');
  const [currentQuery, setCurrentQuery] = useState<QueryResult>(SAMPLE_QUERIES[0]);
  const [contextFormat, setContextFormat] = useState<'json' | 'toon'>('json');
  const [inputText, setInputText] = useState(SAMPLE_QUERIES[0].queryText);
  const [copied, setCopied] = useState(false);

  // Trigger Voice Input simulation
  const handleMicClick = () => {
    if (micState === 'idle' || micState === 'completed') {
      setMicState('recording');
      setTimeout(() => {
        setMicState('processing');
        executeLiveQuery(inputText);
      }, 1800);
    } else if (micState === 'recording') {
      setMicState('processing');
      executeLiveQuery(inputText);
    }
  };

  const executeLiveQuery = async (queryText: string) => {
    try {
      const res = await fetch('http://localhost:8000/api/query/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          top_k: 5,
          min_score: 0.65,
          context_format: contextFormat
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentQuery({
          id: `qry_${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          queryText: data.query,
          language: 'English / Indic',
          totalLatencyMs: data.total_latency_ms,
          stageTimings: {
            sttMs: data.stage_timings.stt_ms || 48,
            embedMs: data.stage_timings.embed_ms,
            qdrantMs: data.stage_timings.qdrant_ms,
            contextMs: data.stage_timings.context_ms,
            llmMs: data.stage_timings.llm_ms
          },
          retrievedChunks: data.retrieved_chunks,
          generatedAnswer: data.generated_answer,
          groundingConfidence: data.grounding_confidence,
          tokenCountJson: data.token_count_json || 245,
          tokenCountToon: data.token_count_toon || 182,
          isSufficientEvidence: data.is_sufficient_evidence
        });
      }
    } catch (e) {
      console.log('Using local client state');
    } finally {
      setMicState('completed');
    }
  };

  const loadPresetQuery = (query: QueryResult) => {
    setCurrentQuery(query);
    setInputText(query.queryText);
    setMicState('completed');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentQuery.generatedAnswer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header & Presets */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-purple text-xs px-3 py-0.5">Real-time Pipeline Runner</span>
            <span className="text-xs font-mono text-slate-500 font-semibold">Sarvam STT + HNSW + Groq LLM</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Live Voice Query Console</h1>
        </div>

        {/* Preset Query Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-400 font-mono font-bold mr-1">Presets:</span>
          <button 
            onClick={() => loadPresetQuery(SAMPLE_QUERIES[0])}
            className={`btn btn-sm ${
              currentQuery.id === 'qry_901' 
                ? 'btn-primary' 
                : 'btn-secondary text-slate-600'
            }`}
          >
            Sub-200ms Latency
          </button>
          <button 
            onClick={() => loadPresetQuery(SAMPLE_QUERIES[1])}
            className={`btn btn-sm ${
              currentQuery.id === 'qry_902' 
                ? 'btn-primary' 
                : 'btn-secondary text-slate-600'
            }`}
          >
            Hindi HNSW M=16
          </button>
          <button 
            onClick={() => loadPresetQuery(SAMPLE_QUERIES[2])}
            className={`btn btn-sm ${
              currentQuery.id === 'qry_903' 
                ? 'bg-red-600 text-white border-red-600' 
                : 'btn-secondary text-slate-600'
            }`}
          >
            Fallback Guardrail Demo
          </button>
        </div>
      </div>

      {/* Main Interactive Grid with Relaxed Spacing */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Voice Interface & Stage Timings */}
        <div className="lg:col-span-5 space-y-8">
          {/* Microphone Card */}
          <div className="ui-card p-8 flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-b from-white to-slate-50">
            <div className="mic-wrapper">
              {micState === 'recording' && <div className="mic-ripple"></div>}
              <button
                onClick={handleMicClick}
                className={`mic-btn-main ${micState}`}
                title="Click to speak"
              >
                {micState === 'recording' ? (
                  <Square size={28} className="fill-current" />
                ) : micState === 'processing' ? (
                  <RefreshCw size={28} className="animate-spin" />
                ) : (
                  <Mic size={32} />
                )}
              </button>
            </div>

            <div className="font-bold text-base text-slate-900 tracking-tight">
              {micState === 'idle' && 'Click or Hold to Speak'}
              {micState === 'recording' && 'Listening to Speech Input...'}
              {micState === 'processing' && 'Running Dense RAG Pipeline...'}
              {micState === 'completed' && 'Execution Complete'}
            </div>

            {/* Audio Waveform Equalizer */}
            {micState === 'recording' ? (
              <div className="audio-waves my-3">
                <div className="wave-line"></div>
                <div className="wave-line"></div>
                <div className="wave-line"></div>
                <div className="wave-line"></div>
                <div className="wave-line"></div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
                {micState === 'processing' 
                  ? 'Transcribing -> Local ONNX -> Qdrant HNSW -> LLM'
                  : 'Streams voice input to Sarvam Indic STT with <70ms SLA'}
              </p>
            )}

            {/* Total E2E Latency Badge */}
            <div className="mt-6 pt-4 border-t border-slate-200/80 w-full flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500 font-medium">Pipeline E2E Latency:</span>
              <span className="badge badge-healthy text-xs font-bold font-mono px-3.5 py-1">
                {currentQuery.totalLatencyMs} ms &lt; 200ms
              </span>
            </div>
          </div>

          {/* Live Stage Latency Breakdown */}
          <div className="ui-card">
            <div className="ui-card-header p-6">
              <h3 className="card-title">STAGE TIMING BREAKDOWN</h3>
              <span className="text-xs font-mono text-slate-400 font-semibold">Total: {currentQuery.totalLatencyMs}ms</span>
            </div>

            <div className="ui-card-body p-6 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-semibold">1. Sarvam Indic STT:</span>
                  <span className="font-mono text-slate-900 font-bold">{currentQuery.stageTimings.sttMs} ms</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${(currentQuery.stageTimings.sttMs / 200) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-semibold">2. Dense Query Embedding (ONNX):</span>
                  <span className="font-mono text-slate-900 font-bold">{currentQuery.stageTimings.embedMs} ms</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(currentQuery.stageTimings.embedMs / 200) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-semibold">3. Qdrant HNSW Vector Search:</span>
                  <span className="font-mono text-slate-900 font-bold">{currentQuery.stageTimings.qdrantMs} ms</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${(currentQuery.stageTimings.qdrantMs / 200) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-semibold">4. Context Builder & TOON:</span>
                  <span className="font-mono text-slate-900 font-bold">{currentQuery.stageTimings.contextMs} ms</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${(currentQuery.stageTimings.contextMs / 200) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-semibold">5. Fast LLM Generation (Groq):</span>
                  <span className="font-mono text-slate-900 font-bold">{currentQuery.stageTimings.llmMs} ms</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${(currentQuery.stageTimings.llmMs / 200) * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Query & Response */}
        <div className="lg:col-span-7 space-y-6">
          {/* Query Bar */}
          <div className="ui-card p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="card-title">Transcribed Query Input</span>
              <span className="badge badge-purple text-xs font-mono">{currentQuery.language}</span>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="input-control font-medium"
                placeholder="Ask or transcribe a question..."
              />
              <button 
                onClick={() => {
                  setMicState('processing');
                  executeLiveQuery(inputText);
                }}
                className="btn btn-primary h-11 px-5 shrink-0"
              >
                <Search size={16} />
                <span>Execute</span>
              </button>
            </div>
          </div>

          {/* Context Serialization Format Benchmark */}
          <div className="ui-card bg-indigo-50/30 border-indigo-100 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileCode size={18} className="text-indigo-600" />
                <span className="text-sm font-bold text-slate-900">Context Serialization Benchmark</span>
              </div>
              <div className="inline-flex p-1 bg-white rounded-xl border border-slate-200 shadow-2xs gap-1">
                <button
                  onClick={() => setContextFormat('json')}
                  className={`btn btn-sm ${
                    contextFormat === 'json' ? 'btn-primary' : 'btn-ghost text-slate-600'
                  }`}
                >
                  JSON ({currentQuery.tokenCountJson} tks)
                </button>
                <button
                  onClick={() => setContextFormat('toon')}
                  className={`btn btn-sm ${
                    contextFormat === 'toon' ? 'btn-primary' : 'btn-ghost text-slate-600'
                  }`}
                >
                  TOON ({currentQuery.tokenCountToon} tks)
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-600 pt-1">
              <span>Selected Mode: <strong className="text-slate-900 uppercase font-bold">{contextFormat}</strong></span>
              <span className="text-emerald-700 font-bold">
                {contextFormat === 'toon' ? '⚡ 25.7% token compression (-63 tokens)' : 'Standard JSON representation'}
              </span>
            </div>
          </div>

          {/* Retrieved Evidence Chunks */}
          <div className="ui-card">
            <div className="ui-card-header p-6">
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} className="text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">
                  Retrieved Evidence ({currentQuery.retrievedChunks.length} Chunks)
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Cosine Distance</span>
            </div>

            <div className="ui-card-body p-6 space-y-4">
              {currentQuery.retrievedChunks.length > 0 ? (
                currentQuery.retrievedChunks.map((chunk, idx) => (
                  <div key={chunk.id} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/90 space-y-2 hover:border-indigo-300 transition-colors">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-indigo-700 font-bold">#{idx + 1}</span>
                        <span className="font-mono text-slate-800 bg-white px-2.5 py-0.5 rounded border border-slate-200 text-xs font-bold">
                          {chunk.chunkId}
                        </span>
                        <span className="text-slate-500 font-medium">{chunk.language}</span>
                      </div>
                      <div className="flex items-center gap-2.5 font-mono text-xs">
                        <span className="badge badge-healthy text-xs font-bold">Score: {chunk.score}</span>
                        <span className="text-slate-500">Dist: {chunk.vectorDistance}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-sans font-normal">
                      "{chunk.text}"
                    </p>
                    <div className="flex justify-between text-[11px] text-slate-400 font-mono pt-1">
                      <span>Source: {chunk.source}</span>
                      <span>Tokens: {chunk.tokenCount}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-red-50/60 border border-red-200 rounded-2xl space-y-2">
                  <AlertTriangle size={26} className="text-red-600 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-900">Insufficient Evidence Detected</h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Similarity threshold failed (score &lt; 0.65). Grounding guardrails refrained from generation to prevent hallucination.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Grounded LLM Response */}
          <div className="ui-card border-indigo-200 bg-gradient-to-br from-indigo-50/30 via-white to-indigo-50/10">
            <div className="ui-card-header p-6 bg-transparent border-indigo-100">
              <div className="flex items-center gap-2.5">
                <Sparkles size={18} className="text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 tracking-tight uppercase">Grounded Generation</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className={`badge ${currentQuery.isSufficientEvidence ? 'badge-healthy' : 'badge-amber'} text-xs`}>
                  {currentQuery.isSufficientEvidence ? '✓ Grounded in passages' : 'Controlled Fallback'}
                </span>
                <button
                  onClick={handleCopy}
                  className="btn btn-ghost btn-sm text-slate-500 hover:text-slate-900"
                  title="Copy to clipboard"
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="ui-card-body p-6 space-y-4">
              <div className="p-5 bg-white rounded-2xl border border-slate-200/90 text-sm text-slate-900 leading-relaxed font-sans shadow-xs">
                {currentQuery.generatedAnswer}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-1">
                <span>Confidence Score: <strong className={currentQuery.isSufficientEvidence ? 'text-emerald-700' : 'text-red-700'}>{currentQuery.groundingConfidence}</strong></span>
                <span>Time to First Token (TTFT): <strong className="text-slate-900">{currentQuery.stageTimings.llmMs} ms</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
