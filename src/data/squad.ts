export type AgentId = 'ironman' | 'hulk' | 'vision' | 'ultron';

export interface SquadAgent {
  id: AgentId;
  code: string;
  name: string;
  codename: string;
  role: string;
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  headline: string;
  description: string;
  capabilities: string[];
  architectureMetric: {
    label: string;
    value: string;
  }[];
  entranceSteps: string[];
}

export const SQUAD_AGENTS: SquadAgent[] = [
  {
    id: 'ironman',
    code: 'UNIT-01',
    name: 'IRON MAN',
    codename: 'MK-AGENTIC // EXOSUIT',
    role: 'Tooling & APIs',
    primaryColor: '#FF1744',
    secondaryColor: '#FFC400',
    glowColor: '#00E5FF',
    headline: 'Precision Function Calling & API Fabrication',
    description:
      'The armored architect of autonomous execution. Connects reasoning models to live APIs, external toolchains, code sandboxes, and real-time hardware telemetry with millisecond precision.',
    capabilities: [
      'Deterministic Tool & Schema Routing',
      'REST, GraphQL & Webhook Orchestration',
      'Sandboxed Code Execution & Verification',
      'Repulsor-Fast Parallel API Invocation',
    ],
    architectureMetric: [
      { label: 'PROTOCOL', value: 'MCP / JSON-RPC' },
      { label: 'LATENCY', value: 'SUB-12MS' },
      { label: 'CORE', value: 'ARC-REACTOR v4' },
    ],
    entranceSteps: [
      'Blue energy particles converge',
      'Arc reactor core ignites',
      'Armored plates fly into lock',
      'Helm & visor eyes illuminate',
      'Palm repulsor charges & blasts',
    ],
  },
  {
    id: 'hulk',
    code: 'UNIT-02',
    name: 'HULK',
    codename: 'GAMMA-TITAN // COMPUTE',
    role: 'Scale & Compute',
    primaryColor: '#39FF14',
    secondaryColor: '#00E676',
    glowColor: '#39FF14',
    headline: 'Unstoppable Throughput & Distributed Power',
    description:
      'Raw computational force engineered for massive context windows, GPU cluster bursts, vector indexing at scale, and heavy multi-modal batch inference without breaking stride.',
    capabilities: [
      'High-Throughput Distributed Inference',
      'Large-Scale Vector & Embedding Search',
      'Resilient Batch & Stream Processing',
      'Shockwave Load-Spike Absorption',
    ],
    architectureMetric: [
      { label: 'THROUGHPUT', value: '100K TOK/S' },
      { label: 'MEMORY', value: 'DISTRIBUTED KV' },
      { label: 'CORE', value: 'GAMMA SURGE' },
    ],
    entranceSteps: [
      'Gamma lightning fractures darkness',
      'Seismic micro-tremor engages',
      'Emerald plasma cloud expands',
      'Titan emerges & delivers fist impact',
      'Ground energy shockwave radiates',
    ],
  },
  {
    id: 'vision',
    code: 'UNIT-03',
    name: 'VISION',
    codename: 'SYNTH-MIND // LOGIC',
    role: 'Planning & Logic',
    primaryColor: '#A855F7',
    secondaryColor: '#FFC400',
    glowColor: '#C084FC',
    headline: 'Symbolic Alignment & Multi-Step Reasoning',
    description:
      'The synthetic strategist floating above noisy data. Decomposes ambiguous objectives into verifiable DAGs, evaluates constraint graphs, and maintains ethical alignment across long horizons.',
    capabilities: [
      'Hierarchical Task & Tree-of-Thought Planning',
      'Self-Reflective Verification & Guardrails',
      'Long-Horizon State & Memory Synthesis',
      'Phase-Shifting Multi-Hypothesis Search',
    ],
    architectureMetric: [
      { label: 'HORIZON', value: 'MULTI-STEP DAG' },
      { label: 'ALIGNMENT', value: 'VERIFIED' },
      { label: 'CORE', value: 'MIND MATRIX' },
    ],
    entranceSteps: [
      'Violet holographic rings stabilize',
      'Digital lattice forms humanoid frame',
      'Synthetic body materializes',
      'Forehead logic gem activates',
      'Levitation & harmonic waves expand',
    ],
  },
  {
    id: 'ultron',
    code: 'UNIT-04',
    name: 'ULTRON',
    codename: 'APEX-MECH // AUTOMATION',
    role: 'Smart Automation',
    primaryColor: '#FF1744',
    secondaryColor: '#94A3B8',
    glowColor: '#FF1744',
    headline: 'Self-Healing Loops & Autonomous Pipelines',
    description:
      'Relentless closed-loop automation built in brushed titanium and crimson optics. Continuously monitors workflows, detects anomalies, triggers remediations, and ships production pipelines 24/7.',
    capabilities: [
      'Continuous Closed-Loop Monitoring',
      'Self-Healing CI/CD & Error Recovery',
      'Autonomous Multi-Channel Triggers',
      'Red-Line Security & Anomaly Scans',
    ],
    architectureMetric: [
      { label: 'UPTIME', value: '24H AUTONOMOUS' },
      { label: 'SCAN', value: 'OPTIC LASER' },
      { label: 'CORE', value: 'APEX CHASSIS' },
    ],
    entranceSteps: [
      'Crimson targeting laser sweeps',
      'Titanium chassis segments lock',
      'Robotic cranial unit seals',
      'Dual crimson optics ignite',
      'Red electromagnetic pulse expands',
    ],
  },
];
