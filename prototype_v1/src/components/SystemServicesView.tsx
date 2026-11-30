import React, { useState } from 'react';
import { SERVICES_HEALTH, SAMPLE_TRACE } from '../mockData';
import { Cpu, Server, Activity, Key, CheckCircle2, RefreshCw, Terminal, Eye, EyeOff } from 'lucide-react';

interface SystemServicesViewProps {
  onOpenApiModal: () => void;
}

export const SystemServicesView: React.FC<SystemServicesViewProps> = ({ onOpenApiModal }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="heading-xl text-slate-900">System Infrastructure & Telemetry</h1>
          <p className="text-sm text-slate-600 mt-1">
            Real-time status of microservices, API integrations, and step-by-step request traces.
          </p>
        </div>

        <button 
          onClick={onOpenApiModal}
          className="btn btn-primary shadow-xs"
        >
          <Key size={16} />
          <span>Configure API Keys</span>
        </button>
      </div>

      {/* Services Health Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVICES_HEALTH.map((srv) => (
          <div key={srv.id} className="card">
            <div className="flex items-center justify-between mb-3">
              <div className="badge badge-healthy text-[11px]">
                <span className="dot dot-healthy"></span>
                <span>Operational</span>
              </div>
              <span className="font-mono text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{srv.latencyMs} ms</span>
            </div>

            <h3 className="font-bold text-sm text-slate-900">{srv.name}</h3>
            <p className="font-mono text-[11px] text-slate-500 mt-1 truncate" title={srv.endpoint}>
              {srv.endpoint}
            </p>

            <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span>Status Check</span>
              <span className="text-slate-700 font-semibold">{srv.lastChecked}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Request Trace Inspector */}
      <div className="card">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-indigo-600" />
            <h2 className="heading-lg text-slate-900">Microsecond Request Trace Inspector</h2>
          </div>
          <span className="font-mono text-xs text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200 font-bold">
            Trace ID: {SAMPLE_TRACE.id}
          </span>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mt-4 font-mono text-xs">
          <div className="text-slate-600 mb-3 pb-2 border-b border-slate-200 flex justify-between">
            <span className="font-medium text-slate-800">Query: "{SAMPLE_TRACE.queryText}"</span>
            <span className="text-emerald-700 font-bold">Total Latency: {SAMPLE_TRACE.totalMs} ms</span>
          </div>

          <div className="space-y-2">
            {SAMPLE_TRACE.logs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-4 p-2.5 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition-colors">
                <span className="text-slate-500 w-24 shrink-0 font-medium">{log.time}</span>
                <span className="text-indigo-700 font-bold w-32 shrink-0">{log.stage}</span>
                <span className="text-emerald-700 font-semibold w-16 shrink-0">+{log.durationMs}ms</span>
                <span className="text-slate-800 flex-1">{log.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// API Key Credentials Modal Component
interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose }) => {
  const [sarvamKey, setSarvamKey] = useState('sarvam_live_9481a8f921bc');
  const [qdrantUrl, setQdrantUrl] = useState('http://localhost:6333');
  const [qdrantKey, setQdrantKey] = useState('qdrant_sec_991823a');
  const [groqKey, setGroqKey] = useState('gsk_groq_llama3_9281a');
  const [showKeys, setShowKeys] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-slate-200 max-w-lg w-full rounded-xl p-6 shadow-2xl relative space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Key size={20} className="text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">API Credentials & Endpoints</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-lg">✕</button>
        </div>

        <p className="text-xs text-slate-600">
          Configure production API endpoints and keys for Sarvam STT, Qdrant Vector Database, and LLM inference engines.
        </p>

        <div className="space-y-4">
          {/* Sarvam STT */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1 font-semibold">SARVAM STT API KEY</label>
            <div className="relative">
              <input
                type={showKeys ? 'text' : 'password'}
                value={sarvamKey}
                onChange={(e) => setSarvamKey(e.target.value)}
                className="input-text font-mono text-xs pr-10"
              />
              <button
                type="button"
                onClick={() => setShowKeys(!showKeys)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
              >
                {showKeys ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Qdrant URL */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1 font-semibold">QDRANT CLUSTER URL</label>
            <input
              type="text"
              value={qdrantUrl}
              onChange={(e) => setQdrantUrl(e.target.value)}
              className="input-text font-mono text-xs"
            />
          </div>

          {/* Qdrant API Key */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1 font-semibold">QDRANT API KEY</label>
            <input
              type={showKeys ? 'text' : 'password'}
              value={qdrantKey}
              onChange={(e) => setQdrantKey(e.target.value)}
              className="input-text font-mono text-xs"
            />
          </div>

          {/* Fast LLM (Groq / Llama) */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1 font-semibold">FAST LLM INFERENCE KEY (Groq / Llama-3)</label>
            <input
              type={showKeys ? 'text' : 'password'}
              value={groqKey}
              onChange={(e) => setGroqKey(e.target.value)}
              className="input-text font-mono text-xs"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-emerald-700 font-mono font-semibold">
            {savedSuccess ? '✓ Credentials Saved Successfully!' : ''}
          </span>
          <div className="flex gap-2">
            <button onClick={onClose} className="btn btn-secondary px-4">Cancel</button>
            <button onClick={handleSave} className="btn btn-primary px-5 shadow-xs">Save Configuration</button>
          </div>
        </div>
      </div>
    </div>
  );
};
