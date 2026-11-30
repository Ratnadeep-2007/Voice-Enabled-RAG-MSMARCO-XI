import React from 'react';
import { BENCHMARK_EXPERIMENTS, RECALL_BY_LANGUAGE } from '../mockData';
import { BarChart3, CheckCircle2, Award, Zap, Layers, Trophy } from 'lucide-react';

export const EvaluationView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="heading-xl text-slate-900">Evaluation & Benchmarking Center</h1>
        <p className="text-sm text-slate-600 mt-1">
          Comparative benchmarks for embedding models, vector quantization, and multilingual retrieval accuracy.
        </p>
      </div>

      {/* Metric Cards Top Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card">
          <div className="card-title">RECALL @ 5</div>
          <div className="metric-huge text-emerald-600">91.4 %</div>
          <div className="metric-sub text-slate-500">Tested on 100K MSMARCO-XI eval set</div>
        </div>

        <div className="card">
          <div className="card-title">MEAN RECIPROCAL RANK (MRR)</div>
          <div className="metric-huge text-indigo-600">0.87</div>
          <div className="metric-sub text-slate-500">First relevant hit rank quality</div>
        </div>

        <div className="card">
          <div className="card-title">nDCG @ 10</div>
          <div className="metric-huge text-blue-600">0.90</div>
          <div className="metric-sub text-slate-500">Normalized DCG evaluation</div>
        </div>
      </div>

      {/* Benchmark Experiments Table */}
      <div className="card">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <h2 className="heading-lg text-slate-900 flex items-center gap-2">
            <Trophy size={18} className="text-amber-500" />
            <span>Model & Index Benchmark Experiments</span>
          </h2>
          <span className="text-xs font-mono text-slate-500 font-medium">Target: &lt; 200 ms E2E</span>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>EXPERIMENT</th>
                <th>EMBEDDING MODEL</th>
                <th>INDEX CONFIG</th>
                <th>RECALL@5</th>
                <th>P50 LATENCY</th>
                <th>P100 LATENCY</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {BENCHMARK_EXPERIMENTS.map((exp) => (
                <tr key={exp.id} className={exp.recommended ? 'bg-indigo-50/50 border-l-[3px] border-indigo-600' : ''}>
                  <td className="font-semibold text-slate-900">
                    <div className="flex items-center gap-2">
                      {exp.name}
                      {exp.recommended && (
                        <span className="badge badge-purple text-[10px] font-bold">
                          ★ RECOMMENDED
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="font-mono text-xs text-slate-600">{exp.embeddingModel}</td>
                  <td className="font-mono text-xs text-slate-600">{exp.indexType}</td>
                  <td className="font-mono text-sm font-bold text-emerald-600">{exp.recallAt5}%</td>
                  <td className="font-mono text-sm text-slate-900 font-semibold">{exp.p50LatencyMs} ms</td>
                  <td className="font-mono text-sm text-amber-600 font-semibold">{exp.p100LatencyMs} ms</td>
                  <td>
                    <span className="badge badge-healthy text-[11px]">
                      <CheckCircle2 size={12} />
                      <span>Validated</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multilingual Recall Breakdown */}
      <div className="card">
        <h2 className="heading-lg text-slate-900 mb-4">Recall Accuracy by Language</h2>
        <div className="space-y-4">
          {RECALL_BY_LANGUAGE.map((item) => (
            <div key={item.language} className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-900 font-semibold">{item.language} <span className="text-slate-500 font-normal">({item.count})</span></span>
                <span className="text-emerald-700 font-bold">{item.recall}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-full transition-all duration-500" 
                  style={{ width: `${item.recall}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
