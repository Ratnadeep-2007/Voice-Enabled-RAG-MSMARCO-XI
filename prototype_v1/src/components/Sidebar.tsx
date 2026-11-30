import React from 'react';
import { NavigationTab } from '../types';
import { 
  Activity, 
  Mic, 
  Search, 
  Database, 
  Layers, 
  BarChart3, 
  CheckCircle2, 
  Cpu, 
  KeyRound,
  Radio,
  Zap
} from 'lucide-react';

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItem = (id: NavigationTab, label: string, icon: React.ReactNode) => {
    const isActive = activeTab === id;
    return (
      <button
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all text-left ${
          isActive 
            ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100/80 shadow-xs' 
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
        }`}
      >
        <span className={`shrink-0 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          {icon}
        </span>
        <span className="truncate">{label}</span>
      </button>
    );
  };

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="h-[68px] border-b border-slate-200/80 px-6 flex items-center gap-3 bg-white shrink-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shrink-0 shadow-sm shadow-indigo-200">
          <Activity size={20} />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-[15px] text-slate-900 leading-tight">VoiceRAG</span>
          <span className="text-[11px] text-slate-500 font-mono leading-tight">Intelligence Console</span>
        </div>
      </div>

      {/* Navigation Groups with Generous Spacing */}
      <div className="p-4 flex-1 overflow-y-auto space-y-6 bg-white">
        {/* OVERVIEW */}
        <div>
          <div className="px-4 mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Overview & Telemetry
          </div>
          <div className="space-y-1">
            {navItem('dashboard', 'Performance Dashboard', <Activity size={18} />)}
            {navItem('live-query', 'Live Voice RAG', <Mic size={18} />)}
          </div>
        </div>

        {/* RETRIEVAL */}
        <div>
          <div className="px-4 mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Dense Retrieval Engine
          </div>
          <div className="space-y-1">
            {navItem('retrieval-explorer', 'Vector Explorer', <Search size={18} />)}
            {navItem('dataset', 'MSMARCO Corpus', <Database size={18} />)}
            {navItem('vector-index', 'HNSW Vector Index', <Layers size={18} />)}
          </div>
        </div>

        {/* EVALUATION */}
        <div>
          <div className="px-4 mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Quality & Benchmarks
          </div>
          <div className="space-y-1">
            {navItem('benchmarks', 'Model Benchmarks', <BarChart3 size={18} />)}
            {navItem('quality', 'Retrieval Quality', <CheckCircle2 size={18} />)}
          </div>
        </div>

        {/* SYSTEM */}
        <div>
          <div className="px-4 mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Infrastructure & Config
          </div>
          <div className="space-y-1">
            {navItem('services', 'Microservices & Logs', <Cpu size={18} />)}
            {navItem('api-config', 'API Credentials', <KeyRound size={18} />)}
          </div>
        </div>
      </div>

      {/* Spacious Footer Info */}
      <div className="p-5 border-t border-slate-200/80 bg-slate-50/80">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-600 font-semibold flex items-center gap-1.5">
            <Zap size={14} className="text-emerald-600" />
            <span>Target Budget</span>
          </span>
          <span className="font-mono text-emerald-700 font-bold bg-emerald-100/60 px-2 py-0.5 rounded text-[11px]">
            &lt; 200 ms
          </span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div className="bg-emerald-600 h-full w-[70%] rounded-full" title="Current P100: 188ms"></div>
        </div>
      </div>
    </aside>
  );
};
