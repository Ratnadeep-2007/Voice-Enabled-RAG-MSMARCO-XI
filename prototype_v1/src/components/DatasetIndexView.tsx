import React from 'react';
import { Database, Layers, Server, Cpu, HardDrive, CheckCircle2 } from 'lucide-react';

export const DatasetIndexView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="heading-xl text-slate-900">Dataset & Vector Index Telemetry</h1>
        <p className="text-sm text-slate-600 mt-1">
          Detailed corpus specifications, vector collection parameters, and Qdrant cluster telemetry.
        </p>
      </div>

      {/* Dataset Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Dataset Card */}
        <div className="card">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100">
              <Database size={20} />
            </div>
            <div>
              <h2 className="heading-lg text-slate-900">Primary Knowledge Corpus</h2>
              <span className="font-mono text-xs text-indigo-600 font-semibold">ai4bharat/MSMARCO-XI</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 font-mono text-xs">
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">TOTAL RECORDS</span>
              <strong className="text-slate-900 text-lg">12.0M</strong>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">RAW STORAGE</span>
              <strong className="text-slate-900 text-lg">~52.4 GB</strong>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">LANGUAGES</span>
              <strong className="text-slate-900 text-base">14+ Indic</strong>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">TRAIN / EVAL SPLIT</span>
              <strong className="text-slate-900 text-base">10M / 2M</strong>
            </div>
          </div>

          {/* Indexing Progress Bar */}
          <div className="mt-5 pt-4 border-t border-slate-200">
            <div className="flex justify-between text-xs font-mono mb-2">
              <span className="text-slate-600 font-semibold font-sans">OFFLINE INDEXING STATUS</span>
              <span className="text-emerald-700 font-bold">86% COMPLETE</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
              <div className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-full w-[86%]"></div>
            </div>
            <div className="text-[11px] text-slate-500 font-mono mt-1 text-right">
              8,600,000 / 10,000,000 records processed
            </div>
          </div>
        </div>

        {/* Vector Index Card */}
        <div className="card">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100">
              <Layers size={20} />
            </div>
            <div>
              <h2 className="heading-lg text-slate-900">Qdrant HNSW Index Configuration</h2>
              <span className="font-mono text-xs text-emerald-700 font-semibold">Collection: msmarco_xi</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 font-mono text-xs">
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">TOTAL VECTORS</span>
              <strong className="text-slate-900 text-lg">12,482,193</strong>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">VECTOR DIMENSION</span>
              <strong className="text-slate-900 text-lg">768-dim</strong>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">DISTANCE METRIC</span>
              <strong className="text-indigo-600 text-base">Cosine Similarity</strong>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-500 block mb-1 font-sans font-semibold">INDEX MEMORY</span>
              <strong className="text-slate-900 text-base">31.4 GB RAM</strong>
            </div>
          </div>

          {/* HNSW Parameters Table */}
          <div className="mt-5 pt-4 border-t border-slate-200">
            <div className="text-xs font-mono text-slate-600 mb-2 uppercase font-semibold font-sans">HNSW Graph Parameters</div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <div className="text-slate-500 text-[10px] font-sans font-semibold">M (LINKS)</div>
                <div className="text-slate-900 font-bold text-sm">16</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <div className="text-slate-500 text-[10px] font-sans font-semibold">EF_CONSTRUCT</div>
                <div className="text-slate-900 font-bold text-sm">100</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <div className="text-slate-500 text-[10px] font-sans font-semibold">EF_SEARCH</div>
                <div className="text-emerald-700 font-bold text-sm">32</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
