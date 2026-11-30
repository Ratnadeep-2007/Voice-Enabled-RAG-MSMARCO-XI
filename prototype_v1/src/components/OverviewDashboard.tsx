import React, { useState } from 'react';
import { 
  PIPELINE_STAGES, 
  HISTORICAL_LATENCY_SERIES, 
  SAMPLE_TRACE 
} from '../mockData';
import { PipelineStageMetric, NavigationTab } from '../types';
import { 
  TrendingDown, 
  TrendingUp, 
  Clock, 
  Zap, 
  Layers, 
  Play, 
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Server,
  Activity,
  ArrowUpRight,
  Cpu,
  BarChart2
} from 'lucide-react';

interface OverviewDashboardProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ onNavigate }) => {
  const [selectedStage, setSelectedStage] = useState<PipelineStageMetric | null>(null);
  const [timeFilter, setTimeFilter] = useState<'15m' | '1h' | '6h' | '24h' | '7d'>('1h');

  return (
    <div className="space-y-8">
      {/* Spacious Operational Header */}
      <div className="ui-card p-8 bg-gradient-to-r from-white via-indigo-50/20 to-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="badge badge-purple text-xs px-3 py-1">
              <span className="dot bg-indigo-600"></span>
              Live Pipeline Active
            </span>
            <span className="text-xs font-mono text-slate-500 font-semibold">
              Corpus: ai4bharat/MSMARCO-XI
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
            Voice RAG Intelligence Console
          </h1>
          <p className="text-sm text-slate-500 max-w-3xl leading-relaxed">
            Real-time observability, dense vector retrieval telemetry, and sub-200ms latency enforcement across Sarvam Indic STT, local ONNX embedding, Qdrant HNSW vector search, and fast LLM generation.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => onNavigate('live-query')}
            className="btn btn-primary h-11 px-5 text-sm shadow-md shadow-indigo-200"
          >
            <Play size={16} className="fill-current" />
            <span>Launch Live Voice Query</span>
          </button>
          <button 
            onClick={() => onNavigate('benchmarks')}
            className="btn btn-secondary h-11 px-5 text-sm"
          >
            <Layers size={16} className="text-slate-500" />
            <span>Evaluation Suite</span>
          </button>
        </div>
      </div>

      {/* Spacious KPI Cards Grid */}
      <div className="kpi-grid">
        {/* KPI 1: P50 Latency */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <span className="kpi-title">E2E Latency (P50)</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Clock size={18} />
            </div>
          </div>
          <div className="kpi-value">
            142 <span className="text-sm font-normal text-slate-500 font-sans">ms</span>
          </div>
          <div className="kpi-footer text-emerald-700">
            <div className="flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
              <TrendingDown size={14} />
              <span>8.2% faster than SLA</span>
            </div>
          </div>
        </div>

        {/* KPI 2: P100 Max vs Target */}
        <div className="kpi-card bg-emerald-50/30 border-emerald-200">
          <div className="flex items-center justify-between">
            <span className="kpi-title text-emerald-800">E2E Latency (P100 Max)</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <Zap size={18} />
            </div>
          </div>
          <div className="kpi-value text-emerald-700">
            188 <span className="text-sm font-normal text-emerald-600 font-sans">ms</span>
          </div>
          <div className="kpi-footer text-emerald-800 font-semibold">
            <div className="flex items-center gap-1.5 bg-emerald-100/80 px-2.5 py-1 rounded-lg border border-emerald-200 text-xs font-mono">
              <CheckCircle2 size={14} className="text-emerald-700" />
              <span>TARGET &lt; 200 ms PASSED</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Recall@5 */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <span className="kpi-title">Retrieval Recall @ 5</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <Layers size={18} />
            </div>
          </div>
          <div className="kpi-value">
            91.4 <span className="text-sm font-normal text-slate-500 font-sans">%</span>
          </div>
          <div className="kpi-footer text-blue-700">
            <div className="flex items-center gap-1.5 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
              <TrendingUp size={14} />
              <span>+2.1% benchmark gain</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Total Queries */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <span className="kpi-title">Total Queries (24H)</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Server size={18} />
            </div>
          </div>
          <div className="kpi-value">
            24,812
          </div>
          <div className="kpi-footer text-slate-500 font-mono text-xs">
            <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>100% Grounded Execution</span>
            </div>
          </div>
        </div>
      </div>

      {/* Spacious Latency Performance Profile Chart */}
      <div className="ui-card">
        <div className="ui-card-header p-6">
          <div>
            <div className="flex items-center gap-2.5">
              <Activity size={18} className="text-indigo-600" />
              <h2 className="text-base font-bold text-slate-900 tracking-tight">End-to-End Latency Profile</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">Continuous telemetry tracking against strict 200ms latency ceiling</p>
          </div>

          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 gap-1">
            {(['15m', '1h', '6h', '24h', '7d'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeFilter(tf)}
                className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg transition-all ${
                  timeFilter === tf 
                    ? 'bg-white text-indigo-700 shadow-xs border border-slate-200' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="ui-card-body p-6 space-y-6">
          {/* SVG Latency Chart */}
          <div className="relative h-[240px] w-full bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 600 180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="p50GradSpacious" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Target 200ms Line */}
              <line x1="0" y1="20" x2="600" y2="20" stroke="#EF4444" strokeDasharray="5 5" strokeWidth="2" />
              <text x="590" y="14" textAnchor="end" fill="#DC2626" fontSize="10" fontFamily="JetBrains Mono" fontWeight="800">
                MAX SLA CEILING: 200 ms
              </text>

              {/* Grid Lines */}
              <line x1="0" y1="65" x2="600" y2="65" stroke="#E2E8F0" strokeDasharray="3 3" />
              <text x="6" y="60" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">150ms</text>

              <line x1="0" y1="120" x2="600" y2="120" stroke="#E2E8F0" strokeDasharray="3 3" />
              <text x="6" y="115" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">100ms</text>

              {/* P50 Area Fill */}
              <path
                d="M 0,76 L 100,70 L 200,74 L 300,68 L 400,72 L 500,70 L 600,68 L 600,180 L 0,180 Z"
                fill="url(#p50GradSpacious)"
              />

              {/* P100 Curve */}
              <path
                d="M 0,34 L 100,28 L 200,32 L 300,24 L 400,30 L 500,28 L 600,26"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.5"
              />

              {/* P70 Curve */}
              <path
                d="M 0,60 L 100,54 L 200,58 L 300,50 L 400,56 L 500,54 L 600,52"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
              />

              {/* P50 Curve */}
              <path
                d="M 0,76 L 100,70 L 200,74 L 300,68 L 400,72 L 500,70 L 600,68"
                fill="none"
                stroke="#059669"
                strokeWidth="3"
              />

              {/* Data points */}
              {[0, 100, 200, 300, 400, 500, 600].map((x, i) => (
                <g key={i}>
                  <circle cx={x} cy={68 + (i % 2 * 4)} r="4.5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx={x} cy={26 + (i % 2 * 4)} r="4" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
                </g>
              ))}
            </svg>

            {/* Time Axis */}
            <div className="flex justify-between text-xs font-mono text-slate-500 mt-3 border-t border-slate-200/80 pt-2.5">
              {HISTORICAL_LATENCY_SERIES.map((pt, i) => (
                <span key={i}>{pt.time}</span>
              ))}
            </div>
          </div>

          {/* Legend with Generous Spacing */}
          <div className="flex items-center justify-center gap-10 pt-2 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 ring-4 ring-emerald-50"></span>
              <span className="text-slate-600">P50 Median: <strong className="text-slate-900">142 ms</strong></span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded-full bg-blue-600 ring-4 ring-blue-50"></span>
              <span className="text-slate-600">P70 Profile: <strong className="text-slate-900">159 ms</strong></span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded-full bg-amber-600 ring-4 ring-amber-50"></span>
              <span className="text-slate-600">P100 Max: <strong className="text-slate-900">188 ms</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Pipeline Breakdown */}
      <div className="ui-card">
        <div className="ui-card-header p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Pipeline Stage Latency Budget
            </h2>
            <p className="text-xs text-slate-500 mt-1">Click any stage to inspect execution details and SLA limits</p>
          </div>
          <span className="badge badge-healthy font-mono text-xs px-3.5 py-1.5 font-bold">
            TOTAL: 140 ms / &lt; 200 ms SLA
          </span>
        </div>

        <div className="ui-card-body p-6">
          <div className="pipeline-grid">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.id}
                onClick={() => setSelectedStage(stage)}
                className={`pipeline-card ${selectedStage?.id === stage.id ? 'active' : ''}`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-slate-800 text-sm">{stage.name}</span>
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">✓</span>
                </div>
                <div className="font-mono text-2xl font-black text-slate-900 my-2 tracking-tight">
                  {stage.latencyMs} <span className="text-xs font-normal text-slate-500">ms</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden my-2.5">
                  <div 
                    className="bg-indigo-600 h-full rounded-full" 
                    style={{ width: `${Math.min((stage.latencyMs / stage.targetMs) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-mono">
                  <span>Target SLA</span>
                  <span className="text-slate-800 font-bold">&lt;{stage.targetMs}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for Pipeline Stage Detail */}
      {selectedStage && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-6 z-50">
          <div className="bg-white border border-slate-200 max-w-lg w-full rounded-3xl p-8 shadow-2xl relative space-y-5">
            <button
              onClick={() => setSelectedStage(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 text-sm font-bold w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center"
            >
              ✕
            </button>
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{selectedStage.name}</h3>
                <span className="badge badge-healthy text-xs font-mono mt-1">Latency: {selectedStage.latencyMs} ms</span>
              </div>
            </div>
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <div>
                <strong className="text-slate-900 block mb-1">Component Responsibility:</strong>
                <p>{selectedStage.description}</p>
              </div>
              <div>
                <strong className="text-slate-900 block mb-1">Underlying Runtime Engine:</strong>
                <p className="font-mono text-xs text-indigo-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200 font-semibold">
                  {selectedStage.technology}
                </p>
              </div>
              <div className="flex justify-between pt-4 border-t border-slate-200 font-mono text-xs">
                <span>Budget SLA: &lt;{selectedStage.targetMs}ms</span>
                <span className="text-emerald-700 font-bold">Passed & Verified</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Request Trace Stream */}
      <div className="ui-card">
        <div className="ui-card-header p-6">
          <div className="flex items-center gap-2.5">
            <Cpu size={18} className="text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Latest Execution Trace</h2>
          </div>
          <span className="font-mono text-xs text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-200 font-bold">
            Trace ID: {SAMPLE_TRACE.id}
          </span>
        </div>

        <div className="ui-card-body p-6">
          <div className="space-y-2">
            {SAMPLE_TRACE.logs.map((log, i) => (
              <div key={i} className="trace-step">
                <div className="w-28 font-mono text-xs text-slate-500 shrink-0 font-medium">{log.time}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-sm text-slate-900">{log.stage}</span>
                    {log.durationMs > 0 && (
                      <span className="font-mono text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200 font-bold">
                        +{log.durationMs}ms
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 font-mono truncate">{log.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
