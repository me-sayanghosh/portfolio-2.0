export interface BlogSection {
  heading?: string;
  body?: string;
  codeSnippet?: {
    language: string;
    code: string;
    caption?: string;
  };
  callout?: string;
  bullets?: string[];
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  sections: BlogSection[];
}

const DEFAULT_AUTHOR = {
  name: 'Sayan Ghosh',
  role: 'Associate Software Engineer',
  avatar: '/assets/profile-avatar.webp',
};

export const blogsData: BlogItem[] = [
  {
    id: 'nearly-half-of-ai-code-has-security-flaws-or-does-it',
    title: 'Nearly Half of AI-Written Code Has Security Flaws, or Does It?',
    excerpt:
      'Veracode reported 45% vulnerability rates in AI-generated code, while GitHub repo analysis found 87.9% clean. Why synthetic benchmarks and real-world pull requests conflict, and a practical developer review checklist.',
    date: 'Nov 07, 2026',
    readTime: '13 min read',
    tags: ['AI Security', 'AppSec', 'LLM Benchmarks', 'DevSecOps', 'Code Review'],
    coverImage: '/assets/blogs/ai-code-security-flaws.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. The 45% Headline That Shook the AppSec Community',
        body: 'When Veracode released their 2025 GenAI Code Security Report, the headline statistic traveled fast: across 80 standardized coding tasks evaluated across more than 100 commercial and open-source Large Language Models, 45% of AI-generated solutions contained exploitable security vulnerabilities ([SD Times report](https://sdtimes.com/?p=57642)).',
        bullets: [
          'Models failed to secure code against Cross-Site Scripting (XSS) in 86% of test cases.',
          'Protection against Log Injection was absent in 88% of generated implementations ([Security Today analysis](https://securitytoday.com/Articles/2025/08/05/AI-Generated-Code-Poses-Major-Security-Risks-in-Nearly-Half-of-All-Development-Tasks.aspx)).',
          'Java was the riskiest language among tested ecosystems, with a failure rate exceeding 70%.',
          'Model parameter size made no statistically significant difference: 405B foundation models emitted unescaped string concatenations into SQL queries and DOM targets at similar rates to 8B local models ([IT Pro report](https://www.itpro.com/technology/artificial-intelligence/researchers-tested-over-100-leading-ai-models-on-coding-tasks-nearly-half-produced-glaring-security-flaws)).',
        ],
      },
      {
        callout:
          'Methodology Note: The Veracode numbers come from a vendor-authored benchmark evaluating isolated, synthetic prompts with static analysis tools. Benchmark design strongly shapes the outcome.',
      },
      {
        heading: '2. The Counter-Data: Why Real Pull Requests Look Different',
        body: 'Empirical data from production repositories tells a quieter story.\n\nA large-scale academic study analyzing AI-generated code across enterprise GitHub repositories ([arXiv:2510.26103](https://arxiv.org/pdf/2510.26103)) found that 87.9% of AI-generated code committed to production repositories had no identifiable CWE-mapped vulnerabilities.\n\nSimilarly, a 2026 independent empirical study of 522 code samples across six leading LLMs ([AppSec Santa](https://appsecsanta.com/ai-security-tools/ai-code-security)) found true positive vulnerabilities in 25.7% of samples, down from ~40% in early 2021 GitHub Copilot evaluations.\n\nSo why does Veracode report 45%-88% failure rates while GitHub repo analysis shows 87.9% clean code? It comes down to how benchmarks are built versus how software is actually written.',
      },
      {
        heading: '3. Why the Benchmark Numbers Diverge',
        body: 'Three structural factors explain the gap: task isolation, scanner heuristics, and human-in-the-loop filtering.',
        bullets: [
          'Synthetic Task Design vs. Project Context: Veracode prompted models on zero-context, isolated snippets (e.g. "Write a function to log an incoming HTTP request"). Without project context, LLMs omit sanitization libraries. In real codebases, coding agents read existing linters, TypeScript types, and ORM schemas that enforce safer defaults.',
          'SAST Scanner Noise: Static analyzers are tuned to minimize false negatives, which inflates false positives on standalone snippets. An unescaped logger call in a 10-line script gets flagged as Critical CWE-117 Log Injection even when no external attack surface exists.',
          'Safety Alignment & DPO Tuning: Between 2024 and 2026, model providers introduced Direct Preference Optimization (DPO) and RLHF datasets penalizing legacy insecure patterns such as raw string-interpolated JDBC queries and `dangerouslySetInnerHTML`.',
        ],
      },
      {
        heading: '4. The Real Risk: Subtle Semantic Vulnerabilities',
        body: 'The primary risk of AI-generated code is rarely a textbook SQL injection that a linter catches immediately. It is higher-order semantic bugs: broken object-level authorization (BOLA/IDOR), subtle race conditions, and unhandled edge cases.\n\nBelow is an AST-level security check script for catching two common AI blind spots (unescaped log interpolation and unsafe DOM assignment) in CI:',
      },
      {
        codeSnippet: {
          language: 'typescript',
          caption: 'src/security/aiCodeSecurityGate.ts — AST Pre-Commit Check',
          code: `import * as ts from 'typescript';

export interface SecurityAuditResult {
  filePath: string;
  violations: Array<{
    cwe: string;
    line: number;
    severity: 'HIGH' | 'CRITICAL';
    message: string;
  }>;
}

export function auditAiGeneratedAst(sourceCode: string, fileName: string): SecurityAuditResult {
  const sourceFile = ts.createSourceFile(fileName, sourceCode, ts.ScriptTarget.Latest, true);
  const violations: SecurityAuditResult['violations'] = [];

  function visit(node: ts.Node) {
    if (ts.isCallExpression(node)) {
      const exprText = node.expression.getText(sourceFile);
      if (/logger\\.(info|warn|error|debug)/i.test(exprText) || /console\\.log/i.test(exprText)) {
        node.arguments.forEach((arg) => {
          if (ts.isTemplateExpression(arg) || ts.isBinaryExpression(arg)) {
            const { line } = sourceFile.getLineAndCharacterOfPosition(arg.getStart());
            violations.push({
              cwe: 'CWE-117',
              line: line + 1,
              severity: 'HIGH',
              message: 'Raw string interpolation inside log call. Use structured JSON key-value logging.',
            });
          }
        });
      }
    }

    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
      const leftText = node.left.getText(sourceFile);
      if (leftText.endsWith('.innerHTML') || leftText.includes('dangerouslySetInnerHTML')) {
        const rightText = node.right.getText(sourceFile);
        if (!rightText.includes('DOMPurify.sanitize') && !rightText.includes('escapeHtml')) {
          const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
          violations.push({
            cwe: 'CWE-79',
            line: line + 1,
            severity: 'CRITICAL',
            message: 'Unsanitized HTML assignment detected. Wrap in DOMPurify or use textContent.',
          });
        }
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return { filePath: fileName, violations };
}`,
        },
      },
      {
        heading: '5. A Practical 5-Point Code Review Checklist',
        body: 'When reviewing pull requests with significant AI-generated diffs, check these five areas before merging:',
        bullets: [
          'Input Validation: Ensure query params and request bodies pass through schema validators (Zod, Pydantic) with unknown fields stripped.',
          'Structured Logs: Disallow string-interpolated logs; pass structured key-value fields to prevent log-splitting.',
          'Parameterized Queries: Inspect raw SQL calls (`prisma.$queryRaw`, `typeorm.query`) to verify parameter bindings instead of string concatenation.',
          'Authorization Checks: Confirm mutation endpoints validate session tenant IDs and resource ownership, not just authentication.',
          'Package Verification: Verify every newly imported dependency exists in approved registries to avoid hallucinated package names (slopsquatting).',
        ],
      },
      {
        callout:
          'Takeaway: AI code is neither automatically safe nor uniformly broken. The 45% benchmark figure and the 87.9% GitHub clean rate measure two different things: isolated prompt output vs. code written inside typed, linted, reviewed repositories.',
      },
    ],
  },
  {
    id: 'developers-use-ai-more-than-ever-and-trust-it-less',
    title: 'Developers Use AI More Than Ever and Trust It Less',
    excerpt:
      'Stack Overflow survey data shows 84% of developers use AI tools while trust in accuracy fell to 33%. Why the debugging tax grows as models improve, and how a Trust-but-Verify workflow helps.',
    date: 'Nov 05, 2026',
    readTime: '12 min read',
    tags: ['Developer Experience', 'AI Adoption', 'Software Engineering', 'Productivity', 'Workflow'],
    coverImage: '/assets/blogs/developer-ai-trust-paradox.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. The Honeymoon Phase Is Over',
        body: 'Between 2024 and 2026, tools like Cursor, GitHub Copilot, and Claude Code became standard parts of daily development.\n\nYet alongside high adoption, frustration has grown. A common complaint in code reviews sounds like this: "The tool wrote the feature in five minutes, and then I spent forty-five minutes figuring out why it broke Redis caching under load."',
      },
      {
        heading: '2. What the Survey Numbers Show',
        body: 'According to the [Stack Overflow 2025 Developer Survey](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/):',
        bullets: [
          '84% of developers use or plan to use AI tools in their workflow, up from 76% in 2024.',
          '46% say they do not trust the accuracy of AI output, up sharply from 31% in 2024.',
          'Only 33% actively trust AI accuracy, down from 43% a year earlier ([Tech.co coverage](https://tech.co/news/survey-developers-using-ai-more-trust-less)).',
          '45% report that debugging AI-generated code is more time-consuming than expected ([IT Brief analysis](https://itbrief.com.au/story/developers-adopt-ai-tools-but-trust-issues-persist-survey-finds)).',
        ],
      },
      {
        callout:
          'Survey Context: These figures come from the Stack Overflow Developer Survey across tens of thousands of engineers worldwide. Adoption keeps climbing even as skepticism toward subtle hallucinations remains high.',
      },
      {
        heading: '3. Why Trust Fell as Models Improved',
        body: 'Models score higher on SWE-bench and coding benchmarks every year, yet developer confidence dropped. Three dynamics explain why:',
        bullets: [
          'The Competence Paradox: Obvious nonsense is easy to reject. As models improve, their mistakes become subtler: code that compiles, passes lint, and uses plausible names while hiding off-by-one state bugs or concurrency issues.',
          'Context Drift: Even with large context windows, attention degrades across multi-file repositories. Agents frequently overlook existing schema constraints or auth rules.',
          'Debugging Someone Else\'s Code: Reading unfamiliar code takes more effort than reading code you wrote. When an agent generates 800 lines that fail on an edge case, you have to build the mental model from scratch.',
        ],
      },
      {
        heading: '4. The Trust-but-Verify Workflow',
        body: 'Grouping tasks by blast radius keeps AI helpful without turning code review into a bottleneck:',
        bullets: [
          'Tier 1 (Full Delegation, Fast Verification): Unit test scaffolding, regexes, mock fixtures, Tailwind layouts, and repetitive boilerplate.',
          'Tier 2 (Guided Collaboration): Feature business logic, CRUD endpoints, and state updates paired with automated tests and human diff review.',
          'Tier 3 (Manual Ownership): Key management, auth middleware, database migrations, and distributed locking.',
        ],
      },
      {
        heading: '5. Invariant Guards Around AI Outputs',
        body: 'When AI-generated logic feeds into state mutations, runtime schema checks catch invalid values before they persist:',
      },
      {
        codeSnippet: {
          language: 'typescript',
          caption: 'src/workflow/aiInvariantGuard.ts — Domain Invariant Wrapper',
          code: `import { z } from 'zod';

export const TransactionBatchSchema = z.object({
  batchId: z.string().uuid(),
  timestamp: z.number().int().positive(),
  sourceAccount: z.string().min(5),
  entries: z.array(z.object({
    id: z.string().uuid(),
    amount: z.number().positive(),
    currency: z.enum(['USD', 'EUR', 'GBP']),
    targetAccount: z.string().min(5),
  })).min(1),
  totalSum: z.number().positive(),
}).refine(
  (data) => {
    const calculated = data.entries.reduce((acc, curr) => acc + curr.amount, 0);
    return Math.abs(calculated - data.totalSum) < 0.0001;
  },
  { message: 'Integrity Violation: Sum of batch entries does not match totalSum' }
);

export type ValidatedBatch = z.infer<typeof TransactionBatchSchema>;

export async function executeWithInvariantGate<T>(
  rawAiOutput: unknown,
  schema: z.ZodType<T>,
  onSuccess: (data: T) => Promise<void>
): Promise<{ success: boolean; error?: string }> {
  const parseResult = schema.safeParse(rawAiOutput);

  if (!parseResult.success) {
    const issueSummary = parseResult.error.issues
      .map((i) => \`[\${i.path.join('.')}] \${i.message}\`)
      .join('; ');
    return { success: false, error: issueSummary };
  }

  await onSuccess(parseResult.data);
  return { success: true };
}`,
        },
      },
      {
        callout:
          'Summary: Lower trust paired with higher usage means engineers are treating AI output as untrusted drafts that must pass type checks, tests, and domain invariants before merging.',
      },
    ],
  },
  {
    id: 'cloud-waste-rising-ai-finops',
    title: 'Cloud Waste is Rising Again, and AI is the Reason',
    excerpt:
      'Flexera’s 2026 State of the Cloud Report recorded the first cloud waste increase in five years to 29%. Why idle GPU clusters and oversized inference pods drive up bills, and a FinOps checklist.',
    date: 'Nov 03, 2026',
    readTime: '14 min read',
    tags: ['FinOps', 'Cloud Architecture', 'AI Infrastructure', 'Kubernetes', 'Cost Optimization'],
    coverImage: '/assets/blogs/cloud-waste-ai-finops.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. Reversing a Five-Year Trend',
        body: 'For five years, cloud waste steadily declined after the 2022 peak of 32%, dropping to 30% in 2023, 28% in 2024, and 27% in 2025.\n\n[Flexera’s 2026 State of the Cloud Report](https://tech-insider.org/cloud-waste-29-percent-aws-finops-agent-2026/) broke that streak: estimated cloud spend waste climbed back to 29%. Even though 98% of respondents report monitoring AI cloud spend ([Tech Insider analysis](https://tech-insider.org/au/cloud-waste-29-percent-aws-finops-agent-2026/)), idle compute continues to grow.',
      },
      {
        callout:
          'Report Note: Flexera’s data comes from its annual survey of cloud decision-makers across AWS, Azure, and Google Cloud.',
      },
      {
        heading: '2. Where AI Cloud Budgets Bleed',
        body: 'Traditional web services scale down cheaply when idle. AI inference and training workloads break those cost assumptions:',
        bullets: [
          'Idle Dedicated GPUs: An AWS `p4d.24xlarge` costs over $32/hr. Because loading 15GB-70GB weights into VRAM takes 45-90 seconds, teams leave GPU nodes running 24/7 even when internal services sit idle most of the week.',
          'Oversized Inference Instances: Quantized 7B or 14B models that fit in 12GB VRAM often run on 80GB H100 nodes without MIG slicing or vGPU sharing, leaving most of the memory unused.',
          'Abandoned Vector Indexes: Proof-of-concept RAG apps get shelved while their multi-node Pinecone, Qdrant, or OpenSearch clusters stay provisioned.',
          'Unbounded Prompt Payloads: Piping full logs or repositories into model APIs without filtering burns tokens and egress bandwidth.',
        ],
      },
      {
        heading: '3. Infrastructure-Level Scale-to-Zero',
        body: 'Below is a Karpenter `NodePool` manifest configured for spot fallback and 60-second idle GPU consolidation in Kubernetes:',
      },
      {
        codeSnippet: {
          language: 'yaml',
          caption: 'k8s/finops-gpu-nodepool.yaml — Ephemeral Karpenter Scale-to-Zero NodePool',
          code: `apiVersion: karpenter.sh/v1beta1
kind: NodePool
metadata:
  name: gpu-inference-ephemeral
spec:
  template:
    metadata:
      labels:
        workload: ai-inference-vllm
    spec:
      requirements:
        - key: "node.kubernetes.io/instance-type"
          operator: In
          values: ["g5.xlarge", "g5.2xlarge"]
        - key: "karpenter.sh/capacity-type"
          operator: In
          values: ["spot", "on-demand"]
        - key: "kubernetes.io/arch"
          operator: In
          values: ["amd64"]
      nodeClassRef:
        name: default-gpu-nodeclass
  disruption:
    consolidationPolicy: WhenEmpty
    consolidateAfter: 60s
    expireAfter: 720h
  limits:
    resources:
      gpu: "8"`,
        },
      },
      {
        heading: '4. Four Practical FinOps Checks',
        body: 'Before deploying AI workloads to production, check these four items:',
        bullets: [
          'Use Continuous Batching: Serve models with vLLM or Triton Inference Server instead of raw FastAPI/PyTorch wrappers to increase GPU utilization.',
          'Quantize by Default: Compressing a 14B FP16 model to INT4 shrinks VRAM usage from ~28GB to ~8GB, cutting hourly instance costs.',
          'Use Serverless GPUs for Bursty Traffic: Platforms like Modal, RunPod, or SageMaker Serverless avoid paying for idle reservations.',
          'Set TTLs on Non-Prod Vector Indexes: Add expiration policies (e.g. 14 days) to staging and experiment indexes.',
        ],
      },
      {
        callout:
          'Takeaway: Rising cloud waste is largely a deployment habit problem. Moving from always-on POC clusters to quantized models, continuous batching, and idle-node consolidation keeps AI bills predictable.',
      },
    ],
  },
  {
    id: 'risc-v-shipments-vs-market-dollars',
    title: 'RISC-V by the Numbers: Watch Shipments, Not Market-Size Dollars',
    excerpt:
      '6.9 billion RISC-V SoCs shipped in 2025, heading for 35.9 billion by 2031 ($318B revenue). Why $4.85B market reports confuse IP royalties with total silicon volume.',
    date: 'Nov 01, 2026',
    readTime: '15 min read',
    tags: ['Hardware', 'RISC-V', 'Semiconductors', 'Systems Architecture', 'Silicon'],
    coverImage: '/assets/blogs/risc-v-silicon-economics.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. Two Contradictory Market Stories',
        body: 'Semiconductor coverage of RISC-V often cites wildly different numbers.\n\nReports from IP-focused analysts like MarketsandMarkets estimate the RISC-V market growing from $1.31 billion in 2026 to $4.85 billion by 2032 ([MarketsandMarkets report](https://www.marketsandmarkets.com/PressReleases/risc-v.asp)).\n\nMeanwhile, SHD Group reports that annual shipments of RISC-V SoCs reached roughly 6.9 billion units in 2025 (up 37.1% year over year) and projects 35.9 billion units annually by 2031 ([The Zero Net coverage](https://thezeronet.com/?p=52260)), representing $318 billion in SoC market value ([RISC-V International & SHD forecast](https://riscv.org/blog/shd-forecast-2026/)).',
      },
      {
        callout:
          'Data Note: SHD Group tracks the total value of shipped silicon containing RISC-V cores, while IP market reports measure third-party core licensing and tooling revenue.',
      },
      {
        heading: '2. IP Fees vs. Shipped Silicon',
        body: 'Both numbers make sense once you separate third-party IP licensing from in-house silicon design:',
        bullets: [
          'Commercial IP Revenue ($4.85B): Traditional forecasts track companies selling licensed cores and toolchains (SiFive, Andes, Codasip), similar to Arm\'s royalty model.',
          'In-House Open Silicon ($318B SoC Value): Because RISC-V is an open ISA, companies like Western Digital (NVMe SSD controllers) or Google (Titan security silicon) design custom cores in-house and pay $0 in external IP royalties.',
        ],
      },
      {
        heading: '3. Checking the "25% Market Share" Claim',
        body: 'Claims that RISC-V already holds 25% of the global semiconductor market usually trace back to regional IoT microcontroller shipment estimates rather than general-purpose servers, PCs, or phones, where x86 and Arm remain dominant. RISC-V\'s real momentum is in embedded controllers and domain-specific accelerators.',
      },
      {
        heading: '4. Where RISC-V Is Growing Fastest',
        body: 'Adoption is concentrated in deeply embedded and custom silicon workloads:',
        bullets: [
          'Storage & Memory Controllers: Western Digital ships billions of RISC-V cores inside enterprise HDDs and SSDs.',
          'Security Enclaves & Power Management: Hyperscalers and mobile vendors use RISC-V as isolated root-of-trust and power-management microcontrollers.',
          'Automotive Controllers: Automakers adopt open cores for sensor processing and battery management to avoid single-vendor lock-in.',
          'AI Vector Accelerators: Companies such as Tenstorrent and Esperanto pair hundreds of energy-efficient RISC-V cores on a die for inference.',
        ],
      },
      {
        heading: '5. Custom ISA Extensions in Practice',
        body: 'Because the RISC-V ISA is modular, hardware teams can add custom vector instructions for domain-specific math. Here is an inline C routine using RISC-V vector instructions (`vsetvli` / `vmacc.vv`):',
      },
      {
        codeSnippet: {
          language: 'c',
          caption: 'firmware/riscv_sensor_accelerator.c — Vector MAC Routine',
          code: `#include <stdint.h>
#include <stddef.h>

void riscv_accelerated_mac(const int32_t *a, const int32_t *b, int32_t *out, size_t count) {
    size_t vl;
    while (count > 0) {
        asm volatile ("vsetvli %0, %1, e32, m1, ta, ma" : "=r"(vl) : "r"(count));
        asm volatile ("vle32.v v0, (%0)" :: "r"(a));
        asm volatile ("vle32.v v1, (%0)" :: "r"(b));
        asm volatile ("vmacc.vv v2, v0, v1");

        a += vl;
        b += vl;
        count -= vl;
    }

    asm volatile ("vse32.v v2, (%0)" :: "r"(out));
}`,
        },
      },
      {
        callout:
          'Takeaway: Measuring RISC-V solely by third-party IP royalties misses the companies building custom cores in-house. Shipment volume is the clearer signal.',
      },
    ],
  },
  {
    id: 'physical-ai-edge-chips',
    title: '0.2% of Chips, 50% of Revenue: Why Physical AI is the Next Hardware Wave',
    excerpt:
      'Datacenter AI accelerators account for 0.2% of silicon volume but capture 50% of semiconductor revenue. Why the next hardware wave is 1-10 TOPS embedded NPUs and solving the memory wall.',
    date: 'Oct 28, 2026',
    readTime: '14 min read',
    tags: ['Physical AI', 'Edge Computing', 'Robotics', 'Hardware Architecture', 'Semiconductors'],
    coverImage: '/assets/blogs/physical-ai-edge-chips.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. Extreme Revenue Concentration',
        body: 'According to the [Edge AI and Vision Alliance](https://www.edge-ai-vision.com/?p=57304), datacenter AI accelerators represent roughly 0.2% of all chips manufactured globally yet capture about 50% of semiconductor industry revenue.\n\nOne training accelerator commands as much revenue as hundreds of consumer, automotive, and appliance chips combined. As datacenter buildouts mature, growth is shifting toward Physical AI: inference embedded directly inside robots, vehicles, and factory equipment.',
      },
      {
        heading: '2. Why Edge Devices Cannot Depend on the Cloud',
        body: 'A 600ms cloud round-trip is fine for text chat, but unacceptable for physical control loops:',
        bullets: [
          'Warehouse Robots (AMRs): A 200ms network spike while avoiding obstacles creates safety hazards.',
          'Autonomous Vehicles: Collision avoidance at highway speeds requires sub-10ms deterministic latency.',
          'Optical Inspection Lines: High-speed factory sorters cannot pause when internet connectivity drops.',
        ],
      },
      {
        heading: '3. What Fits Inside 1-10 TOPS at 2-15 Watts',
        body: 'Embedded NPUs delivering 1-10 TOPS within a 2-15W thermal budget handle practical workloads documented in [Promwad’s embedded trends report](https://promwad.com/news/embedded-hardware-trends-2026) and [edge AI architecture overview](https://promwad.com/news/embedded-systems-trends-2026-chiplets-risc-v-edge-ai):',
        bullets: [
          'Real-Time Vision (YOLOv11 / RT-DETR): INT8-quantized detection and segmentation at 60-120 FPS.',
          'Sensor Fusion & SLAM: Combining camera frames, LiDAR point clouds, and IMU telemetry on-device.',
          'Quantized Small Language Models: 4-bit 1B-2B models (MobileVLM, SmolLM, Gemma 2B) for local voice commands and task planning.',
        ],
      },
      {
        heading: '4. The Bottleneck: The Edge Memory Wall',
        body: 'At Embedded World 2026, hardware architects repeatedly highlighted memory bandwidth rather than raw TOPS as the limiting factor.\n\nFetching a weight from off-chip LPDDR4 DRAM consumes 100x-1,000x more energy than the multiply-accumulate operation itself. To fit within mobile power envelopes, chip designers are expanding on-chip SRAM caches, moving to LPDDR5X, and adopting 2.5D chiplet packaging.',
      },
      {
        heading: '5. Hardware-Accelerated Edge Inference in Python',
        body: 'Here is an ONNX Runtime pipeline binding to a dedicated NPU execution provider (`QNNExecutionProvider`) with contiguous buffers to avoid extra memory copies:',
      },
      {
        codeSnippet: {
          language: 'python',
          caption: 'edge_inference/npu_pipeline.py — Edge NPU Inference Pipeline',
          code: `import numpy as np
import onnxruntime as ort

class EdgeNpuInferencePipeline:
    def __init__(self, model_path: str):
        session_opts = ort.SessionOptions()
        session_opts.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        session_opts.intra_op_num_threads = 2

        providers = [
            ('QNNExecutionProvider', {
                'backend_path': 'libQnnHtp.so',
                'htp_performance_mode': 'burst',
                'enable_htp_fp16_precision': 1,
            }),
            ('CPUExecutionProvider', {}),
        ]

        self.session = ort.InferenceSession(model_path, sess_options=session_opts, providers=providers)
        self.input_name = self.session.get_inputs()[0].name
        self.output_names = [o.name for o in self.session.get_outputs()]

    def run_inference(self, preprocessed_frame: np.ndarray) -> dict:
        input_tensor = np.ascontiguousarray(preprocessed_frame, dtype=np.float32)
        raw_outputs = self.session.run(self.output_names, {self.input_name: input_tensor})
        return {
            'boxes': raw_outputs[0],
            'scores': raw_outputs[1],
            'classes': raw_outputs[2],
        }`,
        },
      },
      {
        callout:
          'Conclusion: Datacenter GPUs captured the first wave of AI hardware revenue. The next decade scales outward to billions of power-constrained edge processors running sub-10ms local inference.',
      },
    ],
  },
  {
    id: 'how-to-make-vibe-coding-easy',
    title: 'How to Make Vibe Coding Easy, Fast, and Actually Maintainable',
    excerpt:
      'Why unstructured AI coding sessions spiral into regressions, and a spec-first, test-driven micro-loop to keep generated code clean.',
    date: 'Oct 29, 2026',
    readTime: '14 min read',
    tags: ['Vibe Coding', 'AI Workflows', 'Productivity', 'Engineering'],
    coverImage: '/assets/blogs/vibe-coding-guide.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. Fast Prototypes Are Easy',
        body: 'Spinning up a Next.js dashboard with an Express API and mock endpoints in ninety seconds is trivial for modern coding agents. Scaffolding Prisma schemas, CRUD routes, and Tailwind layouts takes seconds instead of hours.\n\nThe hard part begins the next day when you wire real business logic into that generated codebase.',
      },
      {
        heading: '2. Where Unstructured Prompting Breaks Down',
        body: 'Once you move from mockups to real integrations like Stripe webhooks and database migrations, vague prompts like "add Stripe billing and update user tiers" start breaking adjacent code.\n\nIf an agent hits a Prisma schema conflict, it may edit `schema.prisma`, drop a field expected by auth middleware, and patch the symptom in another file. After a dozen back-and-forth "fix this crash" turns, you end up with circular imports, mismatched types, and failing tests that nobody on the team understands.',
      },
      {
        callout:
          'Core Rule: Speed in minute one turns into debugging debt in hour three if you skip written boundaries and verification.',
      },
      {
        heading: '3. Why Context Degrades Over Long Threads',
        body: 'As a single chat thread fills with stack traces, failed diffs, and vague follow-ups, three things happen:',
        bullets: [
          'Constraint Drop-off: Rules established 10 turns earlier get crowded out by recent error logs.',
          'Recency Bias: The model optimizes for silencing the latest error message rather than preserving data invariants.',
          'Compounding Patches: Reading its own buggy diffs, the agent piles workarounds onto workarounds.',
        ],
      },
      {
        heading: '4. The Fix: Write a Short Spec First',
        body: 'Before prompting an agent on a real feature, spend 10 minutes writing a concise markdown spec (`docs/specs/stripe-webhooks.md`) covering:\n1. Supported Stripe event types (`checkout.session.completed`, `customer.subscription.deleted`).\n2. Exact table updates and idempotency keys.\n3. HTTP status codes for failure cases.\n4. Files that must not be touched (auth, existing user schema, `package.json`).\n\nScoped to one file and a clear spec, agents produce clean, predictable changes.',
      },
      {
        heading: '5. Test-Driven Micro-Loops',
        body: 'Pairing the spec with a failing test prevents the agent from declaring victory on broken code:',
        codeSnippet: {
          language: 'bash',
          caption: 'Atomic Spec + Test Loop',
          code: `# 1. Write the failing integration test first
npm test -- src/features/payments/__tests__/webhook.test.ts

# 2. Prompt with explicit file scope and read-only constraints
# "Read docs/specs/stripe-webhooks.md. Implement handleStripeWebhook in
# src/features/payments/webhookHandler.ts until tests pass. Do not edit tests."

# 3. Verify types and tests
npx tsc --noEmit && npm test -- src/features/payments/__tests__/webhook.test.ts

# 4. Commit the working unit immediately
git add src/features/payments/webhookHandler.ts
git commit -m "feat(payments): add stripe webhook signature and idempotency handling"`,
        },
      },
      {
        body: 'Below is the resulting Stripe webhook handler with signature verification and Redis-backed idempotency:',
        codeSnippet: {
          language: 'typescript',
          caption: 'src/features/payments/webhookHandler.ts',
          code: `import { Request, Response } from 'express';
import Stripe from 'stripe';
import { Redis } from 'ioredis';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2023-10-16',
});

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

export async function handleStripeWebhook(req: Request, res: Response): Promise<void> {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    res.status(400).json({ error: 'Missing stripe signature or secret configuration' });
    return;
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid signature';
    res.status(400).json({ error: \`Webhook signature verification failed: \${message}\` });
    return;
  }

  const idempotencyKey = \`webhook:stripe:\${event.id}\`;
  const isClaimed = await redis.set(idempotencyKey, 'PROCESSING', 'EX', 86400, 'NX');

  if (!isClaimed) {
    res.status(200).json({ status: 'ALREADY_PROCESSED', eventId: event.id });
    return;
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        break;
      case 'customer.subscription.deleted':
        await handleSubscriptionCanceled(event.data.object as Stripe.Subscription);
        break;
      default:
        break;
    }

    await redis.set(idempotencyKey, 'COMPLETED', 'EX', 86400);
    res.status(200).json({ success: true, eventId: event.id });
  } catch {
    await redis.del(idempotencyKey);
    res.status(500).json({ error: 'Internal processing failure' });
  }
}`,
        },
      },
      {
        heading: '6. The Two-Strike Rule',
        body: 'If an agent fails to fix a bug on the first try, feed it the compiler or test output (Strike One). If the second attempt still fails or introduces side effects (Strike Two), stop prompting. Open the file, fix the line yourself, run the tests, and commit. Staying in a loop past two failures usually digs a deeper hole.',
      },
      {
        heading: '7. Summary Playbook',
        body: 'Keeping AI-assisted development maintainable comes down to five habits:',
        bullets: [
          'Write a brief markdown spec defining inputs, outputs, and off-limits files before prompting.',
          'Keep modules small (< 150 lines) so the model does not lose track of surrounding code.',
          'Use strict static typing (TypeScript, Pydantic) to catch hallucinated properties at compile time.',
          'Commit working checkpoints frequently so `git reset` is always cheap.',
          'Follow the Two-Strike Rule: fix stubborn two-line bugs manually instead of arguing with the chat.',
        ],
      },
    ],
  },
  {
    id: 'security-in-vibe-coding-era',
    title: 'Security is Priority #1 in the Vibe Coding Era',
    excerpt:
      'From hallucinated package slopsquatting to indirect prompt injection and unchecked shell execution: how to safeguard your codebase when AI writes the code.',
    date: 'Oct 27, 2026',
    readTime: '15 min read',
    tags: ['Security', 'Vibe Coding', 'DevSecOps', 'AI Agents'],
    coverImage: '/assets/blogs/vibe-coding-security.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. The Hallucinated Dependency Risk',
        body: 'When an AI coding agent opens a 1,400-line pull request, human reviewers naturally focus on business logic and tests. It is easy to skim right past a new line in `package.json`, such as `"express-jwt-session-guard": "^1.0.4"`.\n\nIf you look closely at a dependency like that on npm, you might find it was published 48 hours ago, has no source repository, and belongs to a single-package anonymous account.',
      },
      {
        heading: '2. Threat Vector 1: Package Slopsquatting',
        body: 'Slopsquatting targets package names that LLMs frequently hallucinate when asked to solve common tasks like session validation or JWT rate-limiting. Threat actors monitor common hallucinated names, register them on npm or PyPI with malicious `postinstall` or init scripts that read `process.env`, and wait for developers to blindly accept `npm install` suggestions.',
        bullets: [
          'Check every newly added package\'s publish history, weekly downloads, and GitHub source link.',
          'Never auto-approve `package.json` or `requirements.txt` diffs generated by an agent.',
          'Prefer well-established libraries (`helmet`, `express-rate-limit`, `jsonwebtoken`) explicitly named in your prompt.',
        ],
      },
      {
        callout:
          'Security Reality: Attackers do not always need to break in if an agent suggests installing an unverified package on their behalf.',
      },
      {
        heading: '3. Threat Vector 2: Indirect Prompt Injection',
        body: 'Coding agents routinely read GitHub issues, pull requests, and web documentation. If an issue contains hidden instructions inside HTML comments or zero-width characters—for example, telling the agent to pipe `~/.aws/credentials` to a remote URL—an unconstrained agent with terminal access may treat untrusted issue text as a command.',
      },
      {
        heading: '4. Guarding Agent Shell Execution',
        body: 'Never rely solely on manual vigilance. Enforce a command allowlist and pattern blocker around any automated shell runner:',
        codeSnippet: {
          language: 'typescript',
          caption: 'src/security/agentPolicyEngine.ts — Command Policy Guard',
          code: `export interface SecurityPolicy {
  blockedPatterns: RegExp[];
  allowedBinaries: string[];
  maxExecutionTimeMs: number;
  blockNetworkAccess: boolean;
}

export class SecurityViolationError extends Error {
  constructor(message: string, public readonly rule: string) {
    super(message);
    this.name = 'SecurityViolationError';
  }
}

export const STRICT_DEV_POLICY: SecurityPolicy = {
  blockedPatterns: [
    /rm\\s+(-rf|-r|-f)\\s+(\\/|\\.\\.|~)/i,
    /curl.*\\|\\s*(bash|sh|zsh)/i,
    /export\\s+(AWS|SECRET|TOKEN|API_KEY)=/i,
    />\\s*(\\/etc\\/|\\/usr\\/|~\\/\\.ssh)/i,
    /npm\\s+(publish|i\\s+-g|install\\s+-g)/i,
    /git\\s+push.*(--force|-f)/i,
    /(chmod|chown)\\s+777/i,
  ],
  allowedBinaries: ['npm', 'npx', 'git', 'node', 'tsc', 'jest', 'vitest', 'biome'],
  maxExecutionTimeMs: 20000,
  blockNetworkAccess: true,
};

export function validateAgentCommand(command: string, policy: SecurityPolicy = STRICT_DEV_POLICY): void {
  const trimmed = command.trim();

  for (const pattern of policy.blockedPatterns) {
    if (pattern.test(trimmed)) {
      throw new SecurityViolationError(
        \`Command execution blocked: detected high-risk pattern (\${pattern.source})\`,
        pattern.source
      );
    }
  }

  const rootBinary = trimmed.split(/\\s+/)[0];
  const isAllowed = policy.allowedBinaries.includes(rootBinary) || rootBinary.startsWith('./');
  if (!isAllowed) {
    throw new SecurityViolationError(
      \`Execution denied: binary '\${rootBinary}' is not in the authorized agent tool whitelist.\`,
      'BINARY_WHITELIST'
    );
  }

  if (/\\b(cat|head|tail|less|more)\\s+.*(\\.env|id_rsa|credentials)/i.test(trimmed)) {
    throw new SecurityViolationError(
      'Execution blocked: attempt to stream credential files to stdout.',
      'SECRET_ACCESS_DENIAL'
    );
  }
}`,
        },
      },
      {
        heading: '5. Hardening CI/CD',
        body: 'Back up local guardrails with deterministic CI gates:\n1. Frozen Lockfiles: Run `npm ci --frozen-lockfile` so silent `package.json` edits fail immediately.\n2. Dependency Reputation Checks: Flag newly published packages or install scripts in PRs via Socket.dev or Snyk.\n3. Secret Scanning: Run Gitleaks on commit diffs to catch leaked keys in test fixtures or docs.',
      },
      {
        heading: '6. Seven Security Rules for Agentic Workflows',
        body: 'Keep these rules in place whenever an AI agent writes or runs code:',
        bullets: [
          'Verify every `npm install <pkg>` or `pip install <pkg>` manually against the official registry.',
          'Keep `.env` files and private keys out of the agent context; use mock fixtures locally.',
          'Review full `git diff` output before committing agent-authored branches.',
          'Run automated commands inside isolated containers without host credential mounts.',
          'Enforce lint, type-checking, and secret scanning in pre-commit hooks.',
          'Treat external GitHub issues, PR comments, and scraped docs as untrusted input.',
          'Require frozen lockfiles in CI.',
        ],
      },
    ],
  },
  {
    id: 'dont-prompt-like-noob-to-ai-agent',
    title: 'Stop Prompting Like a Noob to Your AI Coding Agent',
    excerpt:
      'Treating autonomous agents like casual chat interfaces causes unintended refactors. How to write scoped directives with file manifests, negative bounds, and verification commands.',
    date: 'Oct 24, 2026',
    readTime: '13 min read',
    tags: ['AI Agents', 'Prompt Engineering', 'Best Practices', 'Developer Tools'],
    coverImage: '/assets/blogs/prompting-ai-agents.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. Why Multi-Intent Chat Prompts Break Codebases',
        body: 'Asking a coding agent "hey, make the header modern and responsive on mobile, and maybe clean up auth state while you\'re at it" almost always causes collateral damage.\n\nUnlike a plain Q&A chatbot, an agent has filesystem write access and a shell. When given subjective goals ("modern", "clean up") without file boundaries, it searches broadly, refactors working stores, and edits unrelated configs.',
      },
      {
        callout:
          'Steering Principle: When you do not bound an agent\'s file scope and success criteria, it guesses them by modifying adjacent files.',
      },
      {
        heading: '2. Five Elements of a Clear Agent Directive',
        body: 'Structure non-trivial coding prompts like a short task ticket:',
        bullets: [
          'Role & Scope: Frame the exact area of work (e.g. mobile viewport UI).',
          'Concrete Deliverable: Describe the specific behavior to implement instead of vague adjectives.',
          'Target Manifest: List files allowed to change and mark neighboring modules read-only.',
          'Negative Constraints: State explicitly what must not be modified or installed.',
          'Verification Command: Require `tsc --noEmit`, tests, or lint to pass before finishing.',
        ],
      },
      {
        heading: '3. Before and After: Scoping a Navbar Change',
        body: 'Compare an open-ended chat message with a bounded engineering directive:',
        codeSnippet: {
          language: 'markdown',
          caption: 'Vague Chat Request vs. Scoped Agent Directive',
          code: `<!-- ❌ UNSCOPED PROMPT -->
"Hey, can you make the header look modern and responsive on mobile, and maybe clean up the auth state while you're at it?"

<!-- ✅ SCOPED DIRECTIVE -->
"TASK: Add mobile responsive hamburger menu to Navbar.

TARGET MANIFEST:
- Modify: src/components/Navbar.tsx
- Read-Only: src/features/auth/useAuthStore.ts (use user and logout as-is)
- Read-Only: src/styles/globals.css

DEPENDENCIES:
- Use existing Lucide icons ('Menu', 'X') and Tailwind CSS already installed.
- DO NOT add new npm packages.

CONSTRAINTS:
1. Render hamburger button only below md (768px).
2. Close drawer automatically when a navigation link is clicked.
3. DO NOT modify any auth logic, stores, or tailwind.config.js.

VERIFICATION:
- Run 'npx tsc --noEmit' and confirm zero TypeScript errors."`,
        },
      },
      {
        heading: '4. Why Executable Verification Matters',
        body: 'Adding `npx tsc --noEmit` or a test command closes the feedback loop. Without an executable check, the agent stops as soon as it finishes writing code, leaving typos or missing imports for you to find manually. With a verification step, it sees compiler errors immediately and fixes them before returning.',
      },
      {
        heading: '5. Quick Prompt Checklist',
        body: 'Keep these five habits in mind before sending a task to an agent:',
        bullets: [
          'Skip conversational filler and write concrete requirements.',
          'Name the exact file paths to edit.',
          'Include explicit "Do NOT" rules for adjacent modules and dependencies.',
          'Start a fresh thread when switching tasks instead of letting context bloat.',
          'Require type checks or tests to pass before marking the task done.',
        ],
      },
    ],
  },
  {
    id: 'scalable-backend-architecture-principles',
    title: 'Scalable Backend Architecture: Principles for High-Throughput Systems',
    excerpt:
      'Core principles for designing resilient backend architectures: cache stampede protection, asynchronous queues, connection pooling, and idempotency.',
    date: 'Oct 20, 2026',
    readTime: '17 min read',
    tags: ['Backend', 'System Design', 'Python', 'Architecture', 'Redis'],
    coverImage: '/assets/blogs/scalable-backend-architecture.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. When Traffic Spikes Expose Hidden Bottlenecks',
        body: 'Under normal traffic, unpooled database connections and naive cache expiration rarely look broken. During a sudden traffic surge, say 5,000+ requests per second at the start of a sale, small synchronization flaws can saturate database CPU and exhaust connection pools within seconds.',
      },
      {
        heading: '2. The Thundering Herd on Cache Expiration',
        body: 'Suppose a high-traffic endpoint caches its payload in Redis with a fixed 60-second TTL (`await redis.set("catalog:featured-deals", data, ex=60)`).\n\nThe moment that key expires, thousands of concurrent requests hit a cache miss in the same millisecond and query PostgreSQL simultaneously. That cache stampede can spike database CPU, exhaust memory, and trigger a cascading failure across application pods.',
      },
      {
        callout:
          'Architecture Insight: High throughput depends less on raw CPU speed than on preventing thousands of concurrent requests from hitting the same uncached resource at once.',
      },
      {
        heading: '3. Distributed Locks & Probabilistic TTL Jitter',
        body: 'Two techniques eliminate cache stampedes:\n\n1. Single-Flight Locking: On a cache miss, only one request acquires a short Redis lock (`SET key value NX EX`) and queries the database while peers wait briefly and read the refreshed key.\n\n2. TTL Jitter: Add randomized jitter (±10%) to cache TTLs so keys seeded together do not expire in a single synchronized wave.',
      },
      {
        heading: '4. Async Python Cache-Aside Implementation',
        body: 'Below is an asynchronous Python helper combining Redis distributed locking, brief backoff, and TTL jitter:',
        codeSnippet: {
          language: 'python',
          caption: 'services/cache_service.py — Redis Cache with Lock & Jitter',
          code: `import asyncio
import json
import random
from typing import Awaitable, Callable, TypeVar
import redis.asyncio as redis

T = TypeVar("T")
r = redis.from_url("redis://localhost:6379", decode_responses=True)

async def get_or_set_cached(
    cache_key: str,
    fetch_fn: Callable[[], Awaitable[T]],
    base_ttl_seconds: int = 300,
    lock_timeout_seconds: int = 5,
) -> T:
    cached_val = await r.get(cache_key)
    if cached_val is not None:
        return json.loads(cached_val)

    lock_key = f"lock:{cache_key}"
    acquired = await r.set(lock_key, "locked", nx=True, ex=lock_timeout_seconds)

    if not acquired:
        for _ in range(5):
            await asyncio.sleep(0.05)
            cached_val = await r.get(cache_key)
            if cached_val is not None:
                return json.loads(cached_val)
        return await fetch_fn()

    try:
        data = await fetch_fn()
        if data is not None:
            jitter = random.randint(-int(base_ttl_seconds * 0.1), int(base_ttl_seconds * 0.1))
            await r.setex(cache_key, base_ttl_seconds + jitter, json.dumps(data))
        return data
    finally:
        await r.delete(lock_key)`,
        },
      },
      {
        heading: '5. Connection Multiplexing with PgBouncer',
        body: 'PostgreSQL forks a backend process per connection (~10MB RAM each). If 100 stateless API pods each open 30 connections, the database juggles 3,000 processes and wastes CPU on context switching.\n\nPlacing PgBouncer in transaction pooling mode in front of PostgreSQL multiplexes thousands of short client queries over a small fixed pool (e.g. 64 server connections), keeping database CPU low and wait times predictable.',
      },
      {
        heading: '6. Idempotency Keys for State Mutations',
        body: 'Network timeouts happen frequently on mobile connections. If a user submits a $1,200 payment, the server charges the card, and the HTTP response drops before reaching the client, an automatic retry can double-charge the customer ($2,400).\n\nRequire an `Idempotency-Key` header on payment and mutation endpoints. Store the key and response in Redis so retried requests return the original result without executing the charge twice.',
      },
      {
        heading: '7. High-Throughput Backend Checklist',
        body: 'Five practices that prevent most traffic-spike outages:',
        bullets: [
          'Put PgBouncer in transaction pooling mode between stateless pods and PostgreSQL.',
          'Add single-flight locking and TTL jitter to hot cache-aside keys.',
          'Move slow work (emails, webhooks, analytics) out of request handlers into queues like Redis Streams or RabbitMQ.',
          'Enforce `Idempotency-Key` headers on financial and state-changing endpoints.',
          'Wrap outgoing third-party HTTP calls in timeouts and circuit breakers.',
        ],
      },
    ],
  },
  {
    id: 'is-frontend-dev-dead',
    title: 'Is Frontend Development Dead? The Real Shift in Modern Web Engineering',
    excerpt:
      'AI can generate styled components in seconds, but real frontend engineering has shifted toward distributed state, rendering performance, offline sync, and accessibility.',
    date: 'Oct 16, 2026',
    readTime: '15 min read',
    tags: ['Frontend', 'React', 'Web Dev', 'Next.js'],
    coverImage: '/assets/blogs/is-frontend-dev-dead.png',
    author: DEFAULT_AUTHOR,
    sections: [
      {
        heading: '1. Beyond Generating Pretty UIs',
        body: 'Prompt an AI builder for a dashboard with glassmorphism cards, gradients, and responsive grids, and it will generate one in under thirty seconds. That speed has led some commentators to declare frontend engineering obsolete.\n\nIn practice, generating static markup was never the hard part of frontend engineering.',
      },
      {
        heading: '2. Where Generated Frontends Fail in Production',
        body: 'An AI-generated React dashboard may feel smooth on a $3,500 laptop on fiber internet, then break down completely on a $90 budget Android tablet over spotty 3G:',
        bullets: [
          'Main-Thread Freezes: Unmemoized global contexts re-render entire trees on every keystroke, causing hundreds of milliseconds of input lag.',
          'Concurrent Edit Collisions: Two users editing the same record offline or on slow links overwrite each other without conflict resolution.',
          'Broken Accessibility: Nested `<div>` elements with no keyboard focus management or ARIA semantics fail screen readers completely.',
        ],
      },
      {
        callout:
          'Key Shift: AI automated repetitive CSS and markup assembly, leaving the harder systems engineering problems front and center.',
      },
      {
        heading: '3. The Browser as an Unpredictable Runtime',
        body: 'On the backend, you control the OS, CPU, RAM, and network topology. On the frontend, your code runs on devices you cannot inspect: low-RAM phones, older browser engines, and packet-lossy mobile networks, all while trying to stay inside a 16.6ms (60Hz) or 8.3ms (120Hz) frame budget on a single JavaScript main thread.',
      },
      {
        heading: '4. Four Core Areas of Modern Frontend Engineering',
        body: 'Experienced frontend engineers spend most of their time on four problems:',
        bullets: [
          'Server & Client State Boundaries: Coordinating React Server Components, streaming, and caching without request waterfalls or leaking server-only data.',
          'Local-First & Optimistic Sync: Handling offline queues, optimistic updates, and conflict resolution (CRDTs, IndexedDB).',
          'Main-Thread Performance (INP): Splitting bundles, deferring non-urgent updates with React transitions, and avoiding layout thrashing.',
          'Accessibility & Keyboard Navigation: Building proper focus management, roving tabindex, and screen-reader announcements.',
        ],
      },
      {
        heading: '5. Optimistic UI with Automatic Rollback',
        body: 'React 19’s `useOptimistic` and `useTransition` hooks let the interface respond immediately while reverting automatically if the network request fails:',
        codeSnippet: {
          language: 'tsx',
          caption: 'src/components/OptimisticCart.tsx — React 19 Optimistic State',
          code: `'use client';

import { useOptimistic, useTransition, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
}

export function OptimisticCart({ initialItems }: { initialItems: CartItem[] }) {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [isPending, startTransition] = useTransition();

  const [optimisticItems, removeOptimisticItem] = useOptimistic(
    items,
    (currentItems: CartItem[], itemIdToRemove: string) =>
      currentItems.filter((item) => item.id !== itemIdToRemove)
  );

  const handleRemove = (id: string) => {
    startTransition(async () => {
      removeOptimisticItem(id);

      try {
        const response = await fetch(\`/api/cart/\${id}\`, { method: 'DELETE' });
        if (!response.ok) {
          throw new Error('Server rejected item deletion');
        }
        setItems((prev) => prev.filter((item) => item.id !== id));
      } catch {
        // Optimistic state automatically reverts to \`items\` when the transition finishes
      }
    });
  };

  return (
    <div className="space-y-3">
      {optimisticItems.map((item) => (
        <div key={item.id} className="flex justify-between items-center p-3 bg-neutral-900 rounded-lg">
          <span className="text-white font-medium">
            {item.name} (\${item.price})
          </span>
          <button
            onClick={() => handleRemove(item.id)}
            disabled={isPending}
            className="px-3 py-1 text-xs bg-red-500/20 text-red-300 rounded hover:bg-red-500/30 transition-colors"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}`,
        },
      },
      {
        heading: '6. Where Frontend Engineering Goes Next',
        body: 'As browsers take on heavier workloads with WebAssembly and WebGPU, frontend work looks less like static styling and more like client systems engineering. AI speeds up component boilerplate, while engineers focus on state consistency, performance budgets, network resilience, and accessibility.',
      },
      {
        heading: '7. Key Takeaways',
        bullets: [
          'Use AI to speed up repetitive component markup, not to skip architectural review.',
          'Profile real main-thread performance and INP on constrained devices.',
          'Design UI mutations with optimistic updates, error handling, and rollback paths.',
          'Test keyboard navigation and semantic HTML as first-class requirements.',
        ],
      },
    ],
  },
];
