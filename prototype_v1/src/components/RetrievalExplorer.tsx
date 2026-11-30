import React, { useState } from 'react';
import { MOCK_CHUNKS } from '../mockData';
import { GroundedChunk } from '../types';
import { Search, Sliders, Database, Layers, ArrowUpDown, Filter, BookOpen, Copy, Check } from 'lucide-react';

export const RetrievalExplorer: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('dense vector retrieval low latency HNSW');
  const [topK, setTopK] = useState<number>(5);
  const [minScore, setMinScore] = useState<number>(0.65);
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredChunks = MOCK_CHUNKS.filter(chunk => {
    if (chunk.score < minScore) return false;
    if (languageFilter !== 'all' && !chunk.language.toLowerCase().includes(languageFilter.toLowerCase())) return false;
    return true;
  });

  const handleCopyChunk = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="badge badge-purple text-[10px]">Vector Inspection</span>
          <span className="text-xs font-mono text-slate-500">Qdrant Collection: msmarco_xi</span>
        </div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">Vector Retrieval Explorer</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Inspect raw vector cosine similarity scores, distance metrics, and HNSW graph traversal payloads directly from Qdrant.
        </p>
      </div>

      {/* Query & Filter Bar */}
      <div className="ui-card p-5 space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter search query or vector keywords..."
              className="input-control pl-10 font-medium"
            />
          </div>
          <button className="btn btn-primary shrink-0">
            <Search size={14} className="shrink-0" />
            <span>Search Vectors</span>
          </button>
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3.5 border-t border-slate-200">
          {/* Top-K Selector */}
          <div>
            <label className="block text-[11px] font-mono text-slate-600 mb-1.5 font-bold uppercase">
              Top-K Chunks
            </label>
            <select
              value={topK}
              onChange={(e) => setTopK(Number(e.target.value))}
              className="select-control w-full"
            >
              <option value={3}>K = 3 (Ultra fast &lt;10ms)</option>
              <option value={5}>K = 5 (Standard baseline)</option>
              <option value={10}>K = 10 (Deep recall)</option>
            </select>
          </div>

          {/* Language Filter */}
          <div>
            <label className="block text-[11px] font-mono text-slate-600 mb-1.5 font-bold uppercase">
              Language Filter
            </label>
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="select-control w-full"
            >
              <option value="all">All Languages (14+ Indic)</option>
              <option value="hindi">Hindi</option>
              <option value="english">English</option>
              <option value="marathi">Marathi</option>
              <option value="bengali">Bengali</option>
            </select>
          </div>

          {/* Similarity Threshold Slider */}
          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-600 mb-1.5 font-bold uppercase">
              <span>Score Threshold</span>
              <span className="badge badge-purple font-bold text-xs">{minScore.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.05"
              value={minScore}
              onChange={(e) => setMinScore(parseFloat(e.target.value))}
              className="w-full cursor-pointer mt-2"
            />
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 font-medium">
        <span>RETRIEVED VECTOR RESULTS ({filteredChunks.length} MATCHES)</span>
        <span>HNSW INDEX: M=16, ef_search=32</span>
      </div>

      {/* Results Cards List */}
      <div className="space-y-3.5">
        {filteredChunks.map((chunk, idx) => (
          <div key={chunk.id} className="ui-card p-4 hover:border-indigo-300 transition-all space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  Rank #{idx + 1}
                </span>
                <span className="font-mono text-xs text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 font-semibold">
                  {chunk.chunkId}
                </span>
                <span className="badge badge-purple text-[10px]">{chunk.language}</span>
              </div>

              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="badge badge-healthy text-[10px] font-bold">
                  Score: {chunk.score}
                </span>
                <span className="text-slate-500 text-[11px]">
                  Distance: <strong className="text-slate-800">{chunk.vectorDistance}</strong>
                </span>
                <span className="text-slate-500 text-[11px]">
                  Latency: <strong className="text-slate-800">8.4 ms</strong>
                </span>
                <button
                  onClick={() => handleCopyChunk(chunk.id, chunk.text)}
                  className="btn btn-ghost btn-sm text-slate-400 hover:text-slate-700"
                  title="Copy chunk payload"
                >
                  {copiedId === chunk.id ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                </button>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono text-slate-400 mb-1 font-bold uppercase tracking-wider">Payload Text</div>
              <p className="text-xs text-slate-800 font-sans leading-relaxed bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/80">
                "{chunk.text}"
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
              <span>Source Document: {chunk.source}</span>
              <span>Tokens: {chunk.tokenCount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
