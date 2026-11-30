export type NavigationTab = 
  | 'dashboard'
  | 'live-query'
  | 'retrieval-explorer'
  | 'dataset'
  | 'vector-index'
  | 'benchmarks'
  | 'latency'
  | 'quality'
  | 'services'
  | 'api-config';

export interface PipelineStageMetric {
  id: string;
  name: string;
  latencyMs: number;
  targetMs: number;
  status: 'healthy' | 'degraded' | 'offline';
  description: string;
  technology: string;
}

export interface GroundedChunk {
  id: string;
  chunkId: string;
  docId: string;
  score: number;
  vectorDistance: number;
  language: string;
  source: string;
  text: string;
  position: number;
  tokenCount: number;
}

export interface QueryResult {
  id: string;
  timestamp: string;
  queryText: string;
  language: string;
  totalLatencyMs: number;
  stageTimings: {
    sttMs: number;
    embedMs: number;
    qdrantMs: number;
    contextMs: number;
    llmMs: number;
  };
  retrievedChunks: GroundedChunk[];
  generatedAnswer: string;
  groundingConfidence: 'High' | 'Medium' | 'Low' | 'Insufficient';
  tokenCountJson: number;
  tokenCountToon: number;
  isSufficientEvidence: boolean;
}

export interface BenchmarkExperiment {
  id: string;
  name: string;
  embeddingModel: string;
  indexType: string;
  recallAt5: number;
  p50LatencyMs: number;
  p100LatencyMs: number;
  recommended?: boolean;
}

export interface ServiceHealth {
  id: string;
  name: string;
  status: 'operational' | 'degraded' | 'offline';
  latencyMs: number;
  endpoint: string;
  lastChecked: string;
}

export interface RequestTrace {
  id: string;
  queryText: string;
  timestamp: string;
  totalMs: number;
  logs: {
    time: string;
    stage: string;
    durationMs: number;
    detail: string;
  }[];
}
