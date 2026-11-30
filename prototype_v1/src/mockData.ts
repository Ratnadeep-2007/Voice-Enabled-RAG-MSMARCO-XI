import { 
  PipelineStageMetric, 
  GroundedChunk, 
  QueryResult, 
  BenchmarkExperiment, 
  ServiceHealth, 
  RequestTrace 
} from './types';

export const PIPELINE_STAGES: PipelineStageMetric[] = [
  {
    id: 'stt',
    name: 'Sarvam STT',
    latencyMs: 48,
    targetMs: 70,
    status: 'healthy',
    description: 'Converts user spoken voice input to text via streaming API',
    technology: 'Sarvam AI Speech API (Indic/Multilingual)'
  },
  {
    id: 'embed',
    name: 'Embedding',
    latencyMs: 12,
    targetMs: 20,
    status: 'healthy',
    description: 'Generates 768-dim dense query vector using local ONNX runtime',
    technology: 'bge-m3 / FastEmbed ONNX Runtime'
  },
  {
    id: 'qdrant',
    name: 'Qdrant Vector DB',
    latencyMs: 9,
    targetMs: 15,
    status: 'healthy',
    description: 'Performs ANN similarity search over MSMARCO-XI HNSW index',
    technology: 'Qdrant HNSW (m=16, ef_search=32)'
  },
  {
    id: 'context',
    name: 'Context Builder',
    latencyMs: 3,
    targetMs: 5,
    status: 'healthy',
    description: 'Deduplicates, ranks, and structures context in JSON/TOON format',
    technology: 'Rust / Local Context Serializer'
  },
  {
    id: 'llm',
    name: 'Fast LLM',
    latencyMs: 68,
    targetMs: 80,
    status: 'healthy',
    description: 'Generates grounded final answer with low TTFT',
    technology: 'Groq / Llama-3 8B Instruct (vLLM / FP8)'
  }
];

export const MOCK_CHUNKS: GroundedChunk[] = [
  {
    id: 'chk_101',
    chunkId: 'chunk_8921',
    docId: 'doc_ms_48201',
    score: 0.923,
    vectorDistance: 0.077,
    language: 'Hindi / English',
    source: 'MSMARCO-XI / passage_8921',
    text: 'Dense Retrieval-Augmented Generation (RAG) uses dense embedding vectors stored in a vector database such as Qdrant. By performing Hierarchical Navigable Small World (HNSW) search, candidate passages are retrieved in under 10ms with high recall.',
    position: 1,
    tokenCount: 48
  },
  {
    id: 'chk_102',
    chunkId: 'chunk_8922',
    docId: 'doc_ms_48201',
    score: 0.887,
    vectorDistance: 0.113,
    language: 'English',
    source: 'MSMARCO-XI / passage_8922',
    text: 'To achieve ultra-low latency (<200 ms end-to-end), speech recognition is performed using Sarvam STT, while query embedding is run locally on ONNX runtime to avoid public network round-trips.',
    position: 2,
    tokenCount: 42
  },
  {
    id: 'chk_103',
    chunkId: 'chunk_8923',
    docId: 'doc_ms_48202',
    score: 0.841,
    vectorDistance: 0.159,
    language: 'Marathi',
    source: 'MSMARCO-XI / passage_8923',
    text: 'MSMARCO-XI contains over 10 million training records and 2 million evaluation records across 14+ Indic languages, providing extensive evaluation benchmarks for dense retrieval accuracy.',
    position: 3,
    tokenCount: 39
  },
  {
    id: 'chk_104',
    chunkId: 'chunk_8924',
    docId: 'doc_ms_48205',
    score: 0.795,
    vectorDistance: 0.205,
    language: 'Bengali',
    source: 'MSMARCO-XI / passage_8924',
    text: 'Grounding guardrails check the cosine similarity score threshold before generation. If top scores drop below the tuned cutoff, the system gracefully refrains from hallucination.',
    position: 4,
    tokenCount: 36
  }
];

export const SAMPLE_QUERIES: QueryResult[] = [
  {
    id: 'qry_901',
    timestamp: '13:31:42',
    queryText: 'How does dense RAG achieve sub-200ms voice query latency?',
    language: 'English',
    totalLatencyMs: 140,
    stageTimings: {
      sttMs: 48,
      embedMs: 12,
      qdrantMs: 9,
      contextMs: 3,
      llmMs: 68
    },
    retrievedChunks: MOCK_CHUNKS,
    generatedAnswer: 'Dense RAG achieves sub-200ms voice query latency by pairing low-overhead Sarvam STT (48ms) with local ONNX query embedding (12ms) and Qdrant HNSW vector search (9ms). The retrieved passages are formatted into a compact context and passed to a low-latency LLM, eliminating heavy online re-ranking steps.',
    groundingConfidence: 'High',
    tokenCountJson: 245,
    tokenCountToon: 182,
    isSufficientEvidence: true
  },
  {
    id: 'qry_902',
    timestamp: '13:28:15',
    queryText: 'Qdrant vector database me HNSW index parameters me M scale kya hai?',
    language: 'Hindi (Hinglish)',
    totalLatencyMs: 152,
    stageTimings: {
      sttMs: 52,
      embedMs: 14,
      qdrantMs: 10,
      contextMs: 4,
      llmMs: 72
    },
    retrievedChunks: [
      {
        id: 'chk_201',
        chunkId: 'chunk_1204',
        docId: 'doc_ms_1102',
        score: 0.912,
        vectorDistance: 0.088,
        language: 'Hindi',
        source: 'MSMARCO-XI / passage_1204',
        text: 'Qdrant vector database me HNSW parameter M specify karta hai ki har node ke kitne bi-directional links graph structure me construct hote hain. Standard recommendation M=16 hai fast recall aur memory balance ke liye.',
        position: 1,
        tokenCount: 44
      }
    ],
    generatedAnswer: 'Qdrant me HNSW parameter M graph ke har vector point ke bi-directional connections ki number define karta hai. Benchmark results dikhate hain ki M=16 memory footprint aur low-latency retrieval ke beech optimal balance deta hai.',
    groundingConfidence: 'High',
    tokenCountJson: 190,
    tokenCountToon: 148,
    isSufficientEvidence: true
  },
  {
    id: 'qry_903',
    timestamp: '13:20:04',
    queryText: 'What is the quantum state of superconductivity in high atmosphere?',
    language: 'English',
    totalLatencyMs: 84,
    stageTimings: {
      sttMs: 42,
      embedMs: 11,
      qdrantMs: 8,
      contextMs: 2,
      llmMs: 21
    },
    retrievedChunks: [],
    generatedAnswer: 'We couldn\'t find enough relevant information in the MSMARCO-XI knowledge base to answer this query. (Top retrieval confidence: 0.31)',
    groundingConfidence: 'Insufficient',
    tokenCountJson: 85,
    tokenCountToon: 62,
    isSufficientEvidence: false
  }
];

export const HISTORICAL_LATENCY_SERIES = [
  { time: '12:00', p50: 138, p70: 154, p100: 182 },
  { time: '12:15', p50: 144, p70: 161, p100: 189 },
  { time: '12:30', p50: 139, p70: 156, p100: 184 },
  { time: '12:45', p50: 146, p70: 164, p100: 194 },
  { time: '13:00', p50: 141, p70: 158, p100: 186 },
  { time: '13:15', p50: 142, p70: 159, p100: 188 }
];

export const RECALL_BY_LANGUAGE = [
  { language: 'English', recall: 95.2, count: '4.2M docs' },
  { language: 'Hindi', recall: 94.1, count: '3.1M docs' },
  { language: 'Marathi', recall: 91.5, count: '1.8M docs' },
  { language: 'Bengali', recall: 88.7, count: '1.5M docs' },
  { language: 'Tamil', recall: 87.4, count: '1.4M docs' },
  { language: 'Telugu', recall: 86.9, count: '1.2M docs' }
];

export const BENCHMARK_EXPERIMENTS: BenchmarkExperiment[] = [
  {
    id: 'exp_01',
    name: 'Quantized bge-m3 + Qdrant HNSW',
    embeddingModel: 'bge-m3-onnx-int8',
    indexType: 'HNSW (M=16, ef=32)',
    recallAt5: 91.8,
    p50LatencyMs: 121,
    p100LatencyMs: 176,
    recommended: true
  },
  {
    id: 'exp_02',
    name: 'Baseline bge-m3 FP32 + Qdrant HNSW',
    embeddingModel: 'bge-m3-fp32',
    indexType: 'HNSW (M=16, ef=32)',
    recallAt5: 92.4,
    p50LatencyMs: 146,
    p100LatencyMs: 198,
    recommended: false
  },
  {
    id: 'exp_03',
    name: 'Lightweight Multilingual-Mini',
    embeddingModel: 'paraphrase-multilingual-v2',
    indexType: 'HNSW (M=12, ef=24)',
    recallAt5: 88.2,
    p50LatencyMs: 112,
    p100LatencyMs: 165,
    recommended: false
  }
];

export const SERVICES_HEALTH: ServiceHealth[] = [
  {
    id: 'sarvam',
    name: 'Sarvam STT Service',
    status: 'operational',
    latencyMs: 48,
    endpoint: 'https://api.sarvam.ai/speech-to-text',
    lastChecked: 'Just now'
  },
  {
    id: 'embedding',
    name: 'Local ONNX Embedding Engine',
    status: 'operational',
    latencyMs: 12,
    endpoint: 'localhost:8001 / FastEmbed',
    lastChecked: 'Just now'
  },
  {
    id: 'qdrant',
    name: 'Qdrant Vector Cluster',
    status: 'operational',
    latencyMs: 9,
    endpoint: 'localhost:6333 / msmarco_xi',
    lastChecked: 'Just now'
  },
  {
    id: 'llm',
    name: 'Groq Llama-3 8B Inference Engine',
    status: 'operational',
    latencyMs: 68,
    endpoint: 'api.groq.com/v1/chat/completions',
    lastChecked: 'Just now'
  }
];

export const SAMPLE_TRACE: RequestTrace = {
  id: 'req_8f21a91',
  queryText: 'How does dense RAG achieve sub-200ms voice query latency?',
  timestamp: '13:31:42.001',
  totalMs: 140,
  logs: [
    { time: '13:31:42.001', stage: 'Request', durationMs: 0, detail: 'Voice stream payload received (84 KB audio/wav)' },
    { time: '13:31:42.049', stage: 'Sarvam STT', durationMs: 48, detail: 'Transcribed audio to "How does dense RAG achieve sub-200ms voice query latency?"' },
    { time: '13:31:42.061', stage: 'Embedding', durationMs: 12, detail: 'Generated 768-dim query vector via local ONNX runtime' },
    { time: '13:31:42.070', stage: 'Qdrant', durationMs: 9, detail: 'HNSW top-5 search completed (5 chunks retrieved, score max 0.923)' },
    { time: '13:31:42.073', stage: 'Context Builder', durationMs: 3, detail: 'Built grounded JSON prompt (182 tokens context)' },
    { time: '13:31:42.141', stage: 'LLM Generation', durationMs: 68, detail: 'Generated final grounded answer stream (64 response tokens)' }
  ]
};
