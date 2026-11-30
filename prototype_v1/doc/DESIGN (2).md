# DESIGN.md — Voice RAG Intelligence Dashboard

**Product:** Low-Latency Voice-Enabled Dense RAG System  
**Design Direction:** Professional AI infrastructure / observability dashboard  
**Primary Goal:** Make the RAG pipeline, retrieval quality, latency, and system health immediately understandable.

---

## 1. Design Vision

The dashboard should feel like a **professional AI operations console**, not a generic chatbot.

The visual language should communicate:

- AI infrastructure
- Search/retrieval intelligence
- Real-time performance
- Reliability
- Technical credibility
- Enterprise readiness

Avoid a playful chatbot aesthetic.

### Design keywords

> **Clean · Technical · Premium · Data-driven · Calm · Enterprise · AI-native**

---

# 2. Recommended Visual Style

## Overall Style

Use a dark-first dashboard with a restrained, high-contrast interface.

### Color System

| Purpose | Color |
|---|---|
| Background | `#080B12` |
| Primary surface | `#0E131D` |
| Secondary surface | `#121925` |
| Border | `#202938` |
| Primary text | `#F5F7FA` |
| Secondary text | `#8B96A8` |
| Accent | `#7C6CFF` |
| Success | `#35D39A` |
| Warning | `#F5B94C` |
| Error | `#FF6678` |
| Info | `#49A7FF` |

Use accent colors sparingly.

Do not make every card colorful.

---

# 3. Typography

Recommended:

### Primary Font

**Inter**

Use for:

- navigation
- headings
- metrics
- buttons
- labels

### Technical Font

**JetBrains Mono**

Use for:

- latency values
- vector dimensions
- request IDs
- API status
- logs
- system metrics

### Typography hierarchy

```text
Dashboard title       24–28px / 600
Section title         16–18px / 600
Metric value          24–32px / 650
Body                  13–14px / 400
Metadata              11–12px / 400
Technical data        11–13px monospace
```

---

# 4. Application Layout

Use a fixed left sidebar and a fluid dashboard workspace.

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                                TOP BAR                                     │
├───────────────┬────────────────────────────────────────────────────────────┤
│               │                                                            │
│   SIDEBAR     │                     MAIN DASHBOARD                         │
│               │                                                            │
│  Overview     │                                                            │
│  Live Query   │                                                            │
│  Retrieval    │                                                            │
│  Evaluation   │                                                            │
│  Dataset      │                                                            │
│  System       │                                                            │
│               │                                                            │
│               │                                                            │
│  Settings     │                                                            │
│               │                                                            │
└───────────────┴────────────────────────────────────────────────────────────┘
```

### Sidebar width

```text
240–260px
```

### Main content

Use a max-width around:

```text
1440–1600px
```

with responsive behavior.

---

# 5. Sidebar

## Header

```text
◈  VoiceRAG
    Intelligence Console
```

Use a small abstract AI/search icon rather than a generic robot icon.

## Navigation

```text
OVERVIEW

◉ Dashboard
◌ Live Query

RETRIEVAL

⌁ Retrieval Explorer
▦ Dataset
◈ Vector Index

EVALUATION

◒ Benchmarks
⌁ Latency
✓ Quality

SYSTEM

◫ Services
⚙ Settings
```

### Active navigation

Active item should have:

- subtle accent background
- 2–3px accent indicator
- brighter text
- icon emphasis

Do not use huge filled pills.

---

# 6. Top Bar

Top bar:

```text
┌──────────────────────────────────────────────────────────────────────┐
│ VoiceRAG / Overview        ● SYSTEM HEALTHY       Dataset: MSMARCO-XI │
│                                             Last indexed: 12m ago     │
└──────────────────────────────────────────────────────────────────────┘
```

Right side:

```text
[● System Healthy] [Dataset ▼] [⌕] [Avatar]
```

### System status

Use:

```text
● Healthy
```

with a subtle green indicator.

If degraded:

```text
● Degraded
```

If unavailable:

```text
● Offline
```

---

# 7. Main Dashboard — Overview

The overview page should answer five questions immediately:

1. Is the system healthy?
2. Is it meeting the <200 ms target?
3. How fast is retrieval?
4. Is retrieval accurate?
5. What is happening right now?

---

## 7.1 Hero Header

```text
Good afternoon

Voice RAG Intelligence
Monitor retrieval quality, latency, and pipeline health.

[ Run Live Query ]   [ Open Evaluation ]
```

Do not use a large marketing hero.

This is an operational dashboard.

---

# 8. KPI Cards

First row:

```text
┌────────────────┐ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ E2E P50        │ │ E2E P100       │ │ Recall@5       │ │ Queries        │
│                │ │                │ │                │ │                │
│ 142 ms         │ │ 188 ms         │ │ 91.4%          │ │ 24,812         │
│ ↓ 8.2%         │ │ ● Under target │ │ ↑ 2.1%         │ │ ↑ 14.8%        │
└────────────────┘ └────────────────┘ └────────────────┘ └────────────────┘
```

### Important

The **<200 ms target** should always be visually visible.

Example:

```text
P100 188 ms
Target <200 ms
```

This creates immediate accountability.

---

# 9. Latency Performance Card

Large card:

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ End-to-End Latency                                      Last 1,000 queries│
│                                                                          │
│ 200ms ─────────────────────────────────────────────────── Target          │
│                                                                          │
│        ╭────╮                                                            │
│ 150ms ─╯    ╰──╮        ╭────╮                                           │
│                 ╰────────╯    ╰──────                                    │
│                                                                          │
│ 100ms ────────────────────────────────────────────────────────────────── │
│                                                                          │
│         12:00   12:15   12:30   12:45   13:00                            │
│                                                                          │
│ P50 142ms     P70 159ms     P100 188ms                                   │
└──────────────────────────────────────────────────────────────────────────┘
```

Show:

- P50
- P70
- P100
- target line
- time window selector

Filters:

```text
[15m] [1h] [6h] [24h] [7d]
```

---

# 10. Pipeline Performance

Create a horizontal pipeline visualization.

```text
┌────────┐    ┌────────┐    ┌───────────┐    ┌────────┐    ┌────────┐
│  STT   │ →  │ Embed  │ →  │  Qdrant  │ →  │ Context│ →  │  LLM   │
│ 48 ms  │    │ 12 ms  │    │   9 ms   │    │  3 ms  │    │ 68 ms  │
└────────┘    └────────┘    └───────────┘    └────────┘    └────────┘
```

Each stage should show:

```text
Stage name
Current latency
Health
```

Clicking a stage opens detailed metrics.

---

# 11. Live Query Page

This should be the most visually impressive page.

## Layout

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ Live Query                                                                 │
│ Real-time voice → retrieval → answer                                      │
│                                                                            │
│ ┌──────────────────────────────┐  ┌────────────────────────────────────┐ │
│ │                              │  │ Pipeline                            │ │
│ │          ◉                   │  │                                    │ │
│ │       Hold to Speak         │  │ STT          48 ms   ✓              │ │
│ │                              │  │ Embedding    12 ms   ✓              │ │
│ │       "Ask a question"      │  │ Qdrant        9 ms   ✓              │ │
│ │                              │  │ Context       3 ms   ✓              │ │
│ │                              │  │ LLM          68 ms   ✓              │ │
│ └──────────────────────────────┘  └────────────────────────────────────┘ │
│                                                                            │
│ Query                                                                      │
│ "What is the best way to..."                                               │
│                                                                            │
│ Retrieved Evidence                                                         │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │ #1  Score 0.92   Chunk 8,921                                           │ │
│ │ Relevant passage...                                                    │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│                                                                            │
│ Answer                                                                     │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │ Generated grounded response...                                        │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────┘
```

---

# 12. Voice Interaction

The microphone control should look premium and minimal.

Idle:

```text
        ◉
    Hold to speak
```

Recording:

```text
      ╭─────────╮
      │  ▂▅▇▅▂  │
      ╰─────────╯
       Listening...
```

Processing:

```text
      ◌  Processing
```

Completed:

```text
      ✓  Complete
```

Avoid excessive animations.

---

# 13. Retrieval Explorer

This page is for technical inspection.

Header:

```text
Retrieval Explorer

Inspect exactly what Qdrant returned for a query.
```

Search box:

```text
[ Enter query ........................................ ] [Search]
```

Results:

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ Rank 1                                                   Score 0.923     │
│ Chunk ID: 8921                                                          │
│ Language: Hindi        Source: MSMARCO-XI                               │
│                                                                          │
│ Retrieved passage text...                                               │
│                                                                          │
│ Vector distance: 0.077      Latency: 8.4 ms                              │
└──────────────────────────────────────────────────────────────────────────┘
```

Repeat for Top-K.

### Useful controls

```text
Top-K: [5 ▼]
Language: [All ▼]
Score threshold: [────●──]
```

---

# 14. Retrieval Quality Page

This page answers:

> "Is the system retrieving the correct information?"

Display:

```text
┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ Recall@5       │ │ MRR            │ │ nDCG@10        │
│ 91.4%          │ │ 0.87           │ │ 0.90           │
└────────────────┘ └────────────────┘ └────────────────┘
```

Then:

```text
Recall by Language
────────────────────────────────────────────

Hindi       ███████████████████  94%
Marathi     ██████████████████   91%
Bengali     █████████████████    88%
Tamil       █████████████████    87%
English     ███████████████████  95%
```

Use charts sparingly.

---

# 15. Evaluation / Benchmark Page

This page should look like an ML evaluation console.

Header:

```text
Benchmark Center

Compare embedding, indexing and retrieval configurations.
```

### Experiment table

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ Experiment       Model       Index     Recall@5   P50    P100   Status │
├─────────────────────────────────────────────────────────────────────────┤
│ Baseline         Model A     HNSW      89.2%      138ms  191ms  ✓      │
│ Multilingual B   Model B     HNSW      92.4%      146ms  198ms  ✓      │
│ Quantized        Model B     HNSW      91.8%      121ms  176ms  ✓      │
└─────────────────────────────────────────────────────────────────────────┘
```

Use a clear winner indicator.

```text
★ Recommended
```

---

# 16. Dataset Page

Show corpus information:

```text
Dataset
MSMARCO-XI

Records
12.0M

Storage
~52 GB

Languages
14+

Indexed Chunks
...

Embedding Dimension
...

Index
HNSW
```

### Index status

```text
Indexing

██████████████████████████░░░░  86%

8.6M / 10M records
```

When complete:

```text
● Index Ready
```

---

# 17. Vector Index Page

Technical dashboard:

```text
Vector Index

Qdrant
● Healthy

Vectors                 12,482,193
Dimension               768
Index                   HNSW
Memory                  31.4 GB
Collection              msmarco_xi
```

### HNSW configuration

```text
M              16
ef_construct   100
ef_search      32
Distance       Cosine
```

These values should be displayed from actual configuration, not hardcoded UI text.

---

# 18. System Health Page

Use service cards:

```text
┌──────────────────────┐
│ Sarvam STT           │
│ ● Operational        │
│ Latency 48 ms        │
└──────────────────────┘

┌──────────────────────┐
│ Qdrant               │
│ ● Operational        │
│ Latency 9 ms         │
└──────────────────────┘

┌──────────────────────┐
│ Embedding            │
│ ● Operational        │
│ Latency 12 ms        │
└──────────────────────┘

┌──────────────────────┐
│ LLM                  │
│ ● Operational        │
│ TTFT 68 ms           │
└──────────────────────┘
```

---

# 19. Logs / Request Trace

Every request should have a trace view.

Example:

```text
Request ID
req_8f21a91

13:31:42.001  Request received
13:31:42.049  STT completed          +48ms
13:31:42.061  Embedding completed    +12ms
13:31:42.070  Qdrant completed        +9ms
13:31:42.073  Context built           +3ms
13:31:42.141  LLM first token        +68ms
13:31:42.156  Response completed      +15ms

TOTAL: 155ms
```

This is extremely useful during development and demonstrations.

---

# 20. Response Grounding UI

Every generated answer should show a subtle grounding indicator.

Example:

```text
┌────────────────────────────────────────────────────────────┐
│ Answer                                                     │
│                                                            │
│ Your answer here...                                        │
│                                                            │
│ ✓ Grounded in 4 retrieved passages                         │
│   Retrieval confidence: High                               │
└────────────────────────────────────────────────────────────┘
```

Clicking the indicator opens the supporting chunks.

This makes the RAG behavior transparent.

---

# 21. Off-Topic / No Evidence State

Do not show a generic error.

Use a professional state:

```text
┌──────────────────────────────────────────────┐
│                  ◌                           │
│            Insufficient Evidence             │
│                                              │
│ We couldn't find enough relevant information │
│ in the knowledge base to answer this query.  │
│                                              │
│ Retrieval confidence: 0.31                   │
└──────────────────────────────────────────────┘
```

This demonstrates that the system does not hallucinate.

---

# 22. Error States

### Service unavailable

```text
● Qdrant unavailable

Retrieval is temporarily unavailable.
Please try again.
```

### STT failure

```text
Microphone input could not be processed.
Please try again.
```

### Timeout

```text
Request exceeded the configured latency budget.
Trace ID: req_8f21a91
```

Never expose raw stack traces in the user interface.

---

# 23. Dashboard Cards

Use a consistent card system.

```text
border: 1px solid #202938
radius: 12px
background: #0E131D
padding: 18–24px
```

Cards should have:

```text
small label
large metric
secondary comparison
optional status
```

Avoid excessive shadows.

Use borders and subtle surface contrast instead.

---

# 24. Spacing System

Use an 8px spacing grid.

```text
4px
8px
12px
16px
24px
32px
48px
64px
```

Main dashboard:

```text
Page padding: 28–32px
Card gap: 16px
Section gap: 28–40px
```

---

# 25. Icons

Use one icon family consistently.

Recommended:

**Lucide**

Use icons for:

- dashboard
- microphone
- database
- search
- activity
- chart
- settings
- shield
- clock
- check
- warning

Do not mix multiple icon styles.

---

# 26. Charts

Charts should communicate a decision.

Recommended:

### Latency

Line chart.

### Retrieval quality

Bar chart.

### Pipeline breakdown

Horizontal bar.

### Query volume

Area/line chart.

Avoid:

- pie charts
- 3D charts
- decorative charts
- excessive gradients

---

# 27. Responsive Design

Desktop is the primary target because this is a technical dashboard.

### Desktop

```text
Sidebar + 3/4 column dashboard
```

### Tablet

```text
Collapsible sidebar
2-column cards
```

### Mobile

```text
Bottom/slide navigation
1-column cards
```

The Live Query screen should remain usable on mobile.

---

# 28. Dashboard Information Hierarchy

Priority order:

```text
1. System health
2. E2E latency
3. Retrieval quality
4. Live pipeline
5. Evidence
6. System internals
7. Logs
```

The user should understand system status within **3 seconds**.

---

# 29. Motion Design

Use subtle motion only where it provides feedback.

### Recommended

- microphone waveform
- query processing indicator
- pipeline stage activation
- number transitions
- chart updates

### Avoid

- bouncing cards
- excessive particle effects
- constant background animations
- flashy AI gradients
- unnecessary page transitions

Animation duration:

```text
120–250ms
```

---

# 30. Recommended Page Map

```text
/overview
/live-query
/retrieval
/evaluation
/dataset
/vector-index
/system
/settings
```

### Navigation hierarchy

```text
Overview
│
├── Live Query
│
├── Retrieval
│   └── Vector Index
│
├── Evaluation
│   ├── Benchmarks
│   ├── Latency
│   └── Quality
│
├── Dataset
│
└── System
    └── Logs
```

---

# 31. Primary Dashboard Wireframe

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ◈ VoiceRAG       Overview                                      ● Healthy     │
├───────────────┬──────────────────────────────────────────────────────────────┤
│               │                                                              │
│ OVERVIEW      │  Voice RAG Intelligence                                    │
│               │  Monitor retrieval, latency and system health              │
│ ◉ Dashboard   │                                                              │
│ ◌ Live Query  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│               │  │ P50     │ │ P70     │ │ P100    │ │ Recall  │           │
│ RETRIEVAL     │  │ 142ms   │ │ 159ms   │ │ 188ms   │ │ 91.4%   │           │
│ ⌁ Explorer    │  │ ↓ 8.2%  │ │ Target  │ │ <200 ✓  │ │ ↑ 2.1%  │           │
│ ◈ Vector DB   │  └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│               │                                                              │
│ EVALUATION    │  ┌───────────────────────────────────────────────────────┐ │
│ ◒ Benchmarks  │  │ End-to-End Latency                                    │ │
│ ✓ Quality     │  │                                                       │ │
│               │  │                 ╭────╮                                │ │
│ SYSTEM        │  │ ───────────────╯    ╰────── Target 200ms              │ │
│ ◫ Services    │  │                                                       │ │
│ ⚙ Settings    │  └───────────────────────────────────────────────────────┘ │
│               │                                                              │
│               │  Pipeline                                                  │
│               │  ┌──────┐ → ┌──────┐ → ┌──────┐ → ┌──────┐ → ┌──────┐     │
│               │  │ STT  │   │Embed │   │Qdrant│   │Ctx   │   │ LLM  │     │
│               │  │ 48ms │   │ 12ms │   │  9ms │   │  3ms │   │ 68ms │     │
│               │  └──────┘   └──────┘   └──────┘   └──────┘   └──────┘     │
│               │                                                              │
│               │  ┌──────────────────────────┐ ┌──────────────────────────┐ │
│               │  │ Recent Queries           │ │ System Health            │ │
│               │  │                          │ │                          │ │
│               │  │ Query...       142ms ✓    │ │ ● Sarvam       48ms      │ │
│               │  │ Query...       161ms ✓    │ │ ● Qdrant        9ms      │ │
│               │  │ Query...       188ms ✓    │ │ ● Embedding    12ms      │ │
│               │  │                          │ │ ● LLM          68ms      │ │
│               │  └──────────────────────────┘ └──────────────────────────┘ │
└───────────────┴──────────────────────────────────────────────────────────────┘
```

---

# 32. UX Principles

### 1. Data before decoration

The dashboard should prioritize actual system information.

### 2. Latency is a first-class metric

The 200 ms target should be visible throughout the application.

### 3. Evidence is inspectable

Users should be able to see which chunks supported an answer.

### 4. Failures are understandable

Show what failed and why without exposing internal implementation details.

### 5. Progressive disclosure

Show:

```text
Simple overview
     ↓
Detailed metrics
     ↓
Raw retrieval
     ↓
Request trace
```

Do not expose every technical detail on the main screen.

---

# 33. Demo Flow

For a presentation/demo:

### Screen 1

Open Overview.

Show:

```text
P50
P70
P100
Recall
System Health
```

### Screen 2

Click **Live Query**.

User speaks.

### Screen 3

Show live pipeline:

```text
STT → Embedding → Qdrant → Context → LLM
```

### Screen 4

Show retrieved evidence.

### Screen 5

Show grounded answer.

### Screen 6

Open request trace.

Show:

```text
Total: <200ms
```

### Screen 7

Open Evaluation.

Show benchmark results.

This gives judges a clear story:

> **Input → Retrieval → Evidence → Answer → Performance → Proof**

---

# 34. Design Acceptance Criteria

The UI is considered ready when:

- Dashboard loads quickly.
- System health is immediately visible.
- P50/P70/P100 are visible.
- 200 ms target is visually clear.
- Live voice query works.
- Retrieval evidence can be inspected.
- Answer grounding is visible.
- Qdrant/index metrics are accessible.
- Benchmark results can be compared.
- Errors have dedicated states.
- UI remains readable at 1440px desktop width.
- Navigation is consistent.
- No page feels like a generic chatbot.

---

# 35. Final Design Direction

The final product should feel closer to:

```text
AI Infrastructure Console
        +
Search Analytics
        +
RAG Observability
```

and NOT:

```text
Generic Chatbot
```

The dashboard's strongest visual element should be the **live RAG pipeline and its measured performance**.

The central story of the UI is:

```text
VOICE
  ↓
UNDERSTAND
  ↓
RETRIEVE
  ↓
VERIFY
  ↓
GENERATE
  ↓
MEASURE
```

That is the product identity.
