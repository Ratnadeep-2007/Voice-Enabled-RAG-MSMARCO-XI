import React from 'react';
import { NavigationTab } from '../types';
import { Database, RefreshCw, Key, ShieldCheck } from 'lucide-react';

interface TopBarProps {
  activeTab: NavigationTab;
  onOpenApiModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeTab, onOpenApiModal }) => {
  const getTabTitle = (tab: NavigationTab) => {
    switch (tab) {
      case 'dashboard': return 'Overview & Telemetry';
      case 'live-query': return 'Live Voice RAG Pipeline';
      case 'retrieval-explorer': return 'Vector Retrieval Explorer';
      case 'dataset': return 'MSMARCO-XI Knowledge Corpus';
      case 'vector-index': return 'HNSW Vector Index';
      case 'benchmarks': return 'Evaluation & Model Benchmarks';
      case 'quality': return 'Retrieval Accuracy & Language Recall';
      case 'services': return 'System Services & Traces';
      case 'api-config': return 'API Credentials';
      default: return 'VoiceRAG Intelligence Console';
    }
  };

  return (
    <header className="top-bar">
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-400 font-mono font-medium">Console /</span>
        <span className="text-base font-bold text-slate-900">{getTabTitle(activeTab)}</span>
      </div>

      <div className="flex items-center gap-4">
        {/* System Health Badge */}
        <div className="badge badge-healthy text-xs font-semibold px-3 py-1">
          <span className="dot dot-healthy"></span>
          <span className="font-mono">CLUSTER HEALTHY</span>
        </div>

        {/* Dataset Tag */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-100/80 border border-slate-200 px-3 py-1.5 rounded-lg text-xs">
          <Database size={14} className="text-indigo-600 shrink-0" />
          <span className="text-slate-500">Corpus:</span>
          <span className="font-mono text-slate-900 font-bold">MSMARCO-XI</span>
        </div>

        {/* Last Indexed */}
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-mono">
          <RefreshCw size={13} className="text-emerald-600 shrink-0" />
          <span>Sync: <strong className="text-slate-700">12m ago</strong></span>
        </div>

        {/* API Credentials Button */}
        <button 
          onClick={onOpenApiModal}
          className="btn btn-secondary btn-sm"
          title="Configure API Keys (Sarvam, Qdrant, LLM)"
        >
          <Key size={14} className="text-indigo-600 shrink-0" />
          <span>API Keys</span>
        </button>
      </div>
    </header>
  );
};
