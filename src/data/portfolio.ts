import { assetPath } from "@/lib/paths";

export interface ProjectFlowStep {
  label: string;
  detail: string;
  kind: "input" | "process" | "control" | "output";
}

export interface ProjectItem {
  id: string;
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  flow?: ProjectFlowStep[];
  previewType: "pipeline" | "vault" | "observability" | "aiops";
}

export interface ImpactStat {
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
}

export interface ImpactGroup {
  title: string;
  badge?: string;
  stats: ImpactStat[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface LabStage {
  id: string;
  stage: string;
  title: string;
  work: string;
  summary: string;
  controls: string[];
  tools: string[];
  boundary: string;
  question: string;
  link: { label: string; href: string };
}

export interface JourneyResult {
  value: string;
  label: string;
}

export interface JourneyItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  results: JourneyResult[];
  highlights: string[];
  skills: string[];
}

export const portfolioData = {
  brand: {
    name: "MUTYALA MURALI",
  },
  contact: {
    email: "mutyalamurali1@gmail.com",
    phone: "+91 79951 44917",
    linkedin: "https://www.linkedin.com/in/mutyala-murali-2a6386187",
    location: "Bengaluru, Karnataka, India",
    resume: assetPath("/resume/mutyala-murali-resume.pdf"),
  },
  intro: {
    bio2: "At Renault Nissan I lead application security across about 5,000 repositories and built a custom AI triage system that removed about 50,000 false positives. I help teams embed security throughout the software development lifecycle, from source code and dependencies to containers and deployment pipelines. As a vibe coder, I also prototype and ship AI-assisted security tools rapidly using RAG, AI agents, and LLM workflows.",
    education:
      "Master of Science, Electrical, Electronics and Communications Engineering - Sri Krishna Institute of Technology (Nov 2020 - Mar 2022).",
    certifications:
      "Certified LLM Security Expert (CLLMSE); GitLab Certified Security Specialist; GitLab Duo Enterprise Certified; IT Automation with Generative AI.",
  },
  impactGroups: [
    {
      title: "Current role · Renault Nissan (RNTBCI)",
      badge: "NOW",
      stats: [
        {
          value: 500000,
          decimals: 0,
          prefix: "~",
          suffix: "",
          label: "Critical & high (P0) vulnerabilities identified",
          context: "Across ~5,000 repositories via SAST, DAST, SCA, secrets and container scanning in GitLab CI/CD",
        },
        {
          value: 50000,
          decimals: 0,
          prefix: "~",
          suffix: "",
          label: "False positives eliminated",
          context: "Custom-built AI triage system, about 10% of all findings",
        },
        {
          value: 8000,
          decimals: 0,
          suffix: "+",
          label: "Engineering hours saved (estimated)",
          context: "About 10 minutes of manual review avoided per finding",
        },
        {
          value: 10,
          decimals: 0,
          prefix: "~",
          suffix: "",
          label: "Hours saved every week",
          context: "Python-automated vulnerability reporting and triage",
        },
      ],
    },
    {
      title: "Earlier roles",
      stats: [
        {
          value: 75,
          decimals: 0,
          suffix: "%",
          label: "Faster deployments",
          context: "Jenkins CI/CD pipelines · ViXR",
        },
        {
          value: 50,
          decimals: 0,
          suffix: "%",
          label: "Faster infrastructure provisioning",
          context: "Terraform & CloudFormation on AWS · ViXR",
        },
        {
          value: 99.99,
          decimals: 2,
          suffix: "%",
          label: "Application uptime",
          context: "CloudWatch & Elasticsearch monitoring · Sanghamithra",
        },
        {
          value: 70,
          decimals: 0,
          suffix: "%",
          label: "Higher deployment frequency",
          context: "Automated build & release · Saggraha",
        },
      ],
    },
  ] as ImpactGroup[],
  techMarquee: [
    "GitLab CI/CD", "SAST", "DAST", "SCA", "SBOM", "AWS", "Terraform",
    "Kubernetes", "Docker", "OWASP ZAP", "GitLab Duo", "RAG", "LangGraph",
    "AI/LLM Security", "MLSecOps", "STRIDE", "Vibe Coding", "Vulnerability Management",
  ],
  capabilities: [
    {
      id: "cicd",
      index: "01",
      title: "Secure CI/CD",
      description:
        "Integrating and troubleshooting security checks, quality gates, execution policies, and delivery workflows in GitLab CI/CD.",
      tags: ["GitLab CI/CD", "Security Policies", "Secure SDLC", "Jenkins"],
    },
    {
      id: "appsec",
      index: "02",
      title: "Application Security",
      description:
        "Working across SAST, DAST, SCA, secret detection, SBOM workflows, vulnerability analysis, and developer collaboration.",
      tags: ["SAST", "DAST", "SCA", "OWASP ZAP", "SBOM"],
    },
    {
      id: "cloud-native",
      index: "03",
      title: "Cloud-Native Security",
      description:
        "Investigating Kubernetes deployments, namespaces and RBAC, container builds, registries, Kustomize, and environment-specific delivery.",
      tags: ["Kubernetes", "Docker", "GKE", "Kaniko", "Kustomize"],
    },
    {
      id: "iac",
      index: "04",
      title: "Cloud & Infrastructure",
      description:
        "Building repeatable AWS environments and delivery workflows with infrastructure as code, monitoring, and cloud security practices.",
      tags: ["AWS", "Terraform", "CloudFormation", "CloudWatch"],
    },
    {
      id: "vulnerability",
      index: "05",
      title: "Vulnerability Management",
      description:
        "Triage findings, investigate scan-result consistency, track remediation, and translate security risk into actionable work for developers.",
      tags: ["Triage", "Remediation", "Risk Assessment", "GitLab Duo"],
    },
    {
      id: "ai-security",
      index: "06",
      title: "AI Security & RAG Exploration",
      description:
        "Exploring standard, hybrid, graph, multimodal, and agentic RAG, alongside retrieval evaluation, grounded answers, prompt-injection risks, and human oversight.",
      tags: ["LangGraph", "LangChain", "Neo4j", "ChromaDB", "BM25", "MCP", "Ollama", "Qwen3"],
    },
  ] as CapabilityItem[],
  projects: [
    {
      id: "ai-triage",
      number: "01.",
      badge: "Delivered · RNTBCI",
      title: "AI-Powered Vulnerability Triage",
      subtitle: "Python · LangChain · LLM analysis",
      tagline: "Cutting false-positive noise so developers fix real risk.",
      description:
        "A custom AI triage system built at Renault Nissan Technology & Business Centre India. It analyzes findings from automated SAST, DAST, SCA, secrets and container scanning across about 5,000 repositories (roughly 500,000 critical and high-severity findings) and eliminated about 50,000 false positives, saving an estimated 8,000+ engineering hours of manual review.",
      stack: ["Python", "LangChain", "Groq", "openai/gpt-oss-120b", "GitLab CI/CD"],
      highlights: [
        "~500,000 P0 findings analysed",
        "~50,000 false positives removed",
        "8,000+ hours saved (est.)",
        "~5,000 repositories covered",
      ],
      flow: [
        { label: "Scanner findings", detail: "SAST, DAST, SCA, secrets and container scans", kind: "input" },
        { label: "LLM analysis", detail: "LangChain with a Groq-hosted LLM", kind: "process" },
        { label: "False-positive filtering", detail: "About 50,000 noisy findings removed", kind: "process" },
        { label: "Risk-focused triage", detail: "Developers see real risk first", kind: "process" },
        { label: "Actionable tasks", detail: "Clear remediation tasks for developers", kind: "output" },
      ],
      previewType: "pipeline",
    },
    {
      id: "security-guard",
      number: "02.",
      badge: "Custom-built tool",
      title: "Security Guard",
      subtitle: "VS Code & IntelliJ security extension",
      tagline: "Security feedback while the developer is still writing code.",
      description:
        "An organization-specific IDE extension for VS Code and IntelliJ, in the spirit of SonarLint but built in-house. It integrates secret detection, SAST, IaC and SCA scanners and raises alerts as code is written. If a developer ignores the alerts and pushes to source control, an email with vulnerability count details goes to the relevant stakeholders.",
      stack: ["VS Code extension", "IntelliJ plugin", "Secret detection", "SAST", "IaC scanning", "SCA"],
      highlights: [
        "Alerts while writing code",
        "VS Code and IntelliJ",
        "Secrets, SAST, IaC and SCA",
        "Stakeholder email on push",
      ],
      flow: [
        { label: "Developer writes code", detail: "In VS Code or IntelliJ", kind: "input" },
        { label: "Scanners run", detail: "Secrets, SAST, IaC and SCA", kind: "process" },
        { label: "In-IDE alerts", detail: "Issues shown while code is written", kind: "control" },
        { label: "Push to SCM", detail: "If the alerts are ignored", kind: "process" },
        { label: "Stakeholder email", detail: "Vulnerability count details sent", kind: "control" },
      ],
      previewType: "pipeline",
    },
    {
      id: "aegis",
      number: "03.",
      badge: "Custom-built assistant",
      title: "Aegis",
      subtitle: "RAG and MCP AI assistant",
      tagline: "A ChatGPT-style assistant that answers from your own tools' data.",
      description:
        "An in-house AI assistant in the spirit of ChatGPT and Copilot, built with RAG and MCP. It collects data from tools such as GitLab, SharePoint and Wiz to answer users' questions and prepare reports for management, and uses Graph RAG to build the relationships between that data.",
      stack: ["RAG", "Graph RAG", "MCP", "GitLab", "SharePoint", "Wiz"],
      highlights: [
        "ChatGPT and Copilot-style answers",
        "Data from GitLab, SharePoint, Wiz",
        "Graph RAG builds relationships",
        "Reports for management",
      ],
      flow: [
        { label: "Enterprise tools", detail: "GitLab, SharePoint, Wiz and more", kind: "input" },
        { label: "MCP connectors", detail: "Collect data from each tool", kind: "process" },
        { label: "Graph RAG", detail: "Builds relationships across the data", kind: "process" },
        { label: "Assistant answers", detail: "Users ask in natural language", kind: "process" },
        { label: "Management reports", detail: "Reports prepared for management", kind: "output" },
      ],
      previewType: "aiops",
    },
    {
      id: "vulnerability-rag",
      number: "04.",
      badge: "In progress / PoC",
      title: "RAG-Powered Vulnerability Analysis",
      subtitle: "Evidence-grounded security",
      tagline: "Connecting vulnerability evidence to context and remediation guidance.",
      description:
        "Exploring a retrieval-augmented system for connecting vulnerability evidence with application context, risk assessment, and remediation guidance. The design considers vector and graph retrieval, authorization, source traceability, and answer evaluation.",
      stack: ["RAG", "Vector Retrieval", "Graph Retrieval", "Source Traceability"],
      highlights: ["Application context", "Evidence traceability", "Authorization", "Answer evaluation"],
      flow: [
        { label: "Authorized sources", detail: "Docs, scan results and repo context", kind: "input" },
        { label: "ACL-aware ingestion", detail: "Access control and data-poisoning checks", kind: "control" },
        { label: "Hybrid retrieval", detail: "Vector, keyword (BM25) and graph search", kind: "process" },
        { label: "Rerank and ground", detail: "Cross-encoder, evidence-only context", kind: "process" },
        { label: "Guardrails", detail: "Prompt-injection and output checks", kind: "control" },
        { label: "Cited answer", detail: "Verified citations or \"insufficient evidence\"", kind: "output" },
      ],
      previewType: "observability",
    },
    {
      id: "self-healing",
      number: "05.",
      badge: "Architecture concept",
      title: "AI-Assisted Self-Healing CI/CD",
      subtitle: "Human-reviewed automation",
      tagline: "Exploring agent-assisted diagnosis with human approval.",
      description:
        "An architecture concept in which LangGraph-coordinated agents analyze pipeline failures, propose remediations, run security and functional checks, and prepare pull requests for human approval. It is an explored design, not a claim of production deployment.",
      stack: ["LangGraph", "CI/CD", "Security Checks", "Human Approval"],
      highlights: ["Failure analysis", "Proposed remediation", "Security & functional checks", "Human approval"],
      flow: [
        { label: "Pipeline failure", detail: "A CI/CD job fails", kind: "input" },
        { label: "Agent analysis", detail: "LangGraph agents read logs and context", kind: "process" },
        { label: "Proposed fix", detail: "A draft remediation is prepared", kind: "process" },
        { label: "Checks", detail: "Security and functional checks re-run", kind: "control" },
        { label: "Human approval", detail: "A reviewer approves before any merge", kind: "control" },
        { label: "Pull request", detail: "A reviewed change is ready to merge", kind: "output" },
      ],
      previewType: "aiops",
    },
    {
      id: "ai-testing",
      number: "06.",
      badge: "Proof of concept",
      title: "AI-Assisted Penetration Testing Scan Extension",
      subtitle: "AI-assisted testing analysis",
      tagline: "Exploring AI support for security testing analysis and automation.",
      description:
        "A proof of concept exploring how AI can assist with security testing analysis and automation. Inputs, validation methods, human-review boundaries, and tested findings remain important details for the case study.",
      stack: ["AI-Assisted Analysis", "Security Testing", "Human Review"],
      highlights: ["Analysis assistance", "Testing automation", "Human review", "Validation to document"],
      flow: [
        { label: "Scan results", detail: "Output from security testing", kind: "input" },
        { label: "AI-assisted analysis", detail: "Group, explain and prioritise findings", kind: "process" },
        { label: "Suggested triage", detail: "Likely issues and next steps", kind: "process" },
        { label: "Human review", detail: "An analyst validates before action", kind: "control" },
        { label: "Validated findings", detail: "Only confirmed results move forward", kind: "output" },
      ],
      previewType: "vault",
    },
  ] as ProjectItem[],
  labStages: [
    {
      id: "code",
      stage: "CODE",
      title: "Catch issues while code is being written",
      work: "Security Guard",
      summary:
        "An in-house VS Code and IntelliJ extension runs secret detection, SAST, IaC and SCA scanners and alerts developers as they write code.",
      controls: [
        "Secret, SAST, IaC and SCA alerts inside the IDE",
        "Feedback before the code reaches source control",
      ],
      tools: ["VS Code", "IntelliJ", "Secret detection", "SAST", "IaC", "SCA"],
      boundary:
        "The developer workstation is the first line of defence: findings surface here, before anything is pushed.",
      question: "Are alerts accurate and quick enough that developers actually act on them?",
      link: { label: "See Security Guard", href: "#projects" },
    },
    {
      id: "push",
      stage: "PUSH",
      title: "Escalate when alerts are ignored",
      work: "Security Guard",
      summary:
        "If a developer ignores the in-IDE alerts and pushes to source control, an email with vulnerability count details goes to the relevant stakeholders.",
      controls: [
        "Stakeholder email with vulnerability counts",
        "Visibility when alerts are ignored",
      ],
      tools: ["Source control", "Email notification"],
      boundary:
        "The push to source control is the checkpoint where ignored issues become visible to other people.",
      question: "Does the right person get the right counts, without adding noise?",
      link: { label: "See Security Guard", href: "#projects" },
    },
    {
      id: "pipeline",
      stage: "PIPELINE",
      title: "Automated scanning with developer-friendly gates",
      work: "GitLab CI/CD",
      summary:
        "Automated SAST, DAST, SCA, secrets and container scanning run in GitLab CI/CD across about 5,000 repositories, with gates designed not to slow releases.",
      controls: [
        "SAST, DAST, SCA, secrets and container scanning",
        "Security gates that stay developer-friendly",
        "About 500,000 critical and high-severity findings identified",
      ],
      tools: ["GitLab CI/CD", "SAST", "DAST", "SCA", "Secrets", "Containers"],
      boundary:
        "Protect credentials and artifacts across source, CI runners and deployment environments.",
      question: "Do the gates catch real risk without blocking releases?",
      link: { label: "See the results", href: "#impact" },
    },
    {
      id: "triage",
      stage: "TRIAGE",
      title: "Separate real risk from noise",
      work: "AI-Powered Vulnerability Triage",
      summary:
        "A custom AI triage system analyzes scanner findings, eliminated about 50,000 false positives and saved an estimated 8,000+ engineering hours.",
      controls: [
        "LLM analysis of findings with LangChain and a Groq-hosted model",
        "False-positive filtering",
        "Developers see real risk first",
      ],
      tools: ["Python", "LangChain", "Groq", "openai/gpt-oss-120b"],
      boundary:
        "Wherever an LLM reads scanner output, its inputs and outputs are a trust boundary.",
      question: "Is the model removing noise without hiding real vulnerabilities?",
      link: { label: "See AI Triage", href: "#projects" },
    },
    {
      id: "runtime",
      stage: "CLOUD & RUNTIME",
      title: "Secure infrastructure and runtime",
      work: "AWS · Kubernetes · Terraform",
      summary:
        "Repeatable AWS environments built with Terraform and CloudFormation, container and Kubernetes security, and runtime protection with RASP.",
      controls: [
        "Infrastructure as code for repeatable, auditable environments",
        "Container and Kubernetes security checks",
        "RASP to detect and block attacks at runtime",
      ],
      tools: ["AWS", "Terraform", "CloudFormation", "Kubernetes", "Docker", "RASP"],
      boundary:
        "Separate runner, registry, cluster identity and environment permissions.",
      question: "Who and what can reach production, and with which permissions?",
      link: { label: "See my experience", href: "#journey" },
    },
    {
      id: "insight",
      stage: "INSIGHT",
      title: "Turn security data into answers and reports",
      work: "Aegis",
      summary:
        "Aegis, an in-house RAG and MCP assistant, collects data from tools such as GitLab, SharePoint and Wiz, builds relationships with Graph RAG, and prepares reports for management. I also track MTTR and vulnerability escape rate for leadership.",
      controls: [
        "Answers drawn from data collected across tools",
        "Reports prepared for management",
        "MTTR and vulnerability escape-rate metrics",
      ],
      tools: ["RAG", "Graph RAG", "MCP", "GitLab", "SharePoint", "Wiz"],
      boundary:
        "Where an assistant reads from many tools, every connection is a trust boundary.",
      question: "Is every answer grounded in evidence from the source tools?",
      link: { label: "See Aegis", href: "#projects" },
    },
  ] as LabStage[],
  aiGuardrails: [
    "Authentication, authorization and input guardrails",
    "Secure ingestion and data-poisoning defenses",
    "Prompt-injection protection across retrieval and tools",
    "Identity-aware ACL enforcement and least privilege",
    "Evidence-grounded answers with verified citations",
    "Observability, audit trails and bounded execution",
  ],
  approach: [
    "Start with the problem, affected systems, stakeholders, and expected outcomes.",
    "Trace configurations, dependencies, logs, and trust boundaries across the workflow.",
    "Design authentication, authorization, validation, and observability into the architecture.",
    "Prototype and evaluate grounding, retrieval quality, policies, and failure handling.",
    "Keep humans accountable for consequential security and production changes.",
  ],
  learning: {
    description:
      "I'm developing deeper expertise in cloud and Kubernetes security, threat modeling, software supply-chain security, AI/LLM security, agentic systems, RAG evaluation, and secure AI operations. My goal is to grow into broader DevSecOps and security architecture responsibilities while building practical AI-assisted security solutions.",
    topics: ["Secure RAG", "GitLab Security", "AI-Assisted DevSecOps", "Supply-Chain Security", "Agent Security"],
  },
  insights: [
    {
      title: "Five RAG Architectures End-to-End",
      description: "Mapping Standard, Hybrid (BM25 + RRF), Graph, Multimodal, and Agentic RAG with identity-aware ACLs, verified citations, and bounded execution.",
    },
    {
      title: "Threat Modeling Before Scanners (STRIDE)",
      description: "Catching architectural weaknesses like BOLA, broken trust boundaries, and excessive cloud permissions at design time before code is written.",
    },
    {
      title: "GenAI vs. AI Agents vs. Agentic AI",
      description: "Matching autonomy to the problem while enforcing least privilege, guardrails, observability, and human approval checkpoints.",
    },
  ],
  journey: [
    {
      id: "rntbci",
      period: "Feb 2025 – Present",
      role: "Senior DevSecOps Engineer",
      company: "Renault Nissan Technology & Business Centre India",
      location: "Chengalpattu, Tamil Nadu",
      current: true,
      results: [
        { value: "~500,000", label: "critical & high (P0) vulnerabilities identified" },
        { value: "~50,000", label: "false positives eliminated" },
        { value: "8,000+", label: "engineering hours saved (estimated)" },
        { value: "~10 hrs", label: "saved every week on reporting" },
      ],
      highlights: [
        "Lead application security vulnerability management across about 5,000 repositories, using automated SAST, DAST, SCA, secrets and container scanning in GitLab CI/CD with developer-friendly security gates.",
        "Designed and built a custom AI triage system (Python, LangChain, Groq-hosted openai/gpt-oss-120b) that eliminated about 50,000 false positives, roughly 10% of all findings, so developers focus on real risk.",
        "Automate vulnerability reporting and triage with Python, saving about 10 hours of manual effort every week.",
        "Prototype GenAI, RAG and Graph RAG solutions and AI agent workflows for security knowledge retrieval and vulnerability analysis (proofs of concept).",
        "Lead design reviews and threat modeling, including risks specific to AI and LLM features, and drive secure coding adoption through targeted code reviews.",
        "Deliver security awareness training on secure coding and the responsible use of AI coding assistants.",
        "Turn complex findings into clear remediation tasks and report MTTR and vulnerability escape rate to leadership.",
      ],
      skills: ["GitLab CI/CD", "Python", "LangChain", "Groq", "SAST", "DAST", "SCA", "Secrets", "Threat Modeling"],
    },
    {
      id: "vixr",
      period: "Jan 2024 – Feb 2025",
      role: "DevSecOps Engineer",
      company: "ViXR",
      location: "Bengaluru, Karnataka",
      results: [
        { value: "75%", label: "faster deployments" },
        { value: "50%", label: "faster infrastructure provisioning" },
      ],
      highlights: [
        "Ran penetration tests with OWASP ZAP, identified exploitable vulnerabilities and drove fixes with development teams.",
        "Implemented RASP (Runtime Application Self-Protection) to detect and block attacks at runtime.",
        "Performed fuzz testing with OWASP ZAP to uncover input-handling and robustness flaws before release.",
        "Architected hybrid cloud solutions on AWS covering network architecture, load balancing and security risk mitigation.",
        "Automated AWS provisioning with Terraform and CloudFormation, cutting provisioning time by 50%.",
        "Built Jenkins CI/CD pipelines that reduced deployment time by 75%.",
      ],
      skills: ["OWASP ZAP", "RASP", "Fuzzing", "AWS", "Terraform", "CloudFormation", "Jenkins"],
    },
    {
      id: "sanghamithra",
      period: "Jun 2023 – Dec 2023",
      role: "AWS DevOps Engineer",
      company: "Sanghamithra Rural Financial Services",
      location: "Bangalore Urban, Karnataka",
      results: [
        { value: "99.99%", label: "uptime sustained" },
        { value: "50%", label: "faster deployments" },
      ],
      highlights: [
        "Built infrastructure as code with Terraform and CloudFormation for a financial services platform, making AWS environments repeatable, consistent and auditable.",
        "Implemented CI/CD pipelines with AWS CodePipeline, Jenkins and GitLab CI, cutting deployment time by 50%.",
        "Applied blue-green deployments to release with minimal downtime and quick rollback.",
        "Developed monitoring and alerting with CloudWatch and Elasticsearch, sustaining 99.99% uptime for critical applications.",
      ],
      skills: ["Terraform", "CloudFormation", "AWS CodePipeline", "Blue-Green", "CloudWatch", "Elasticsearch"],
    },
    {
      id: "saggraha",
      period: "Apr 2022 – Jun 2023",
      role: "AWS / Cloud Engineer and Full Stack Engineer",
      company: "Saggraha Management Services Pvt Ltd",
      location: "Bengaluru, Karnataka",
      results: [
        { value: "50%", label: "less downtime" },
        { value: "70%", label: "higher deployment frequency" },
        { value: "20%", label: "team productivity gain" },
      ],
      highlights: [
        "Designed scalable, highly available AWS infrastructure for global banking and NBFC platforms in regulated environments, reducing downtime by 50%.",
        "Automated build and deployment with cross-functional teams, cutting release cycles from weeks to minutes and raising deployment frequency by 70%.",
        "Used canary deployments to roll releases out to a small share of users first, limiting risk and catching issues early.",
        "Mentored junior engineers on cloud and DevOps practices, improving team productivity by 20%.",
      ],
      skills: ["AWS", "Canary Deployments", "CI/CD", "Cloud Architecture", "Mentorship"],
    },
  ] as JourneyItem[],
  educationList: [
    {
      year: "Nov 2020 - Mar 2022",
      degree: "Master of Science — Electrical, Electronics & Communications Engineering",
      institution: "Sri Krishna Institute of Technology",
      highlights: ["Systems Engineering", "Communications", "Analytical Problem Solving"],
    },
  ],
  certificationsList: [
    {
      title: "Certified LLM Security Expert (CLLMSE)",
      issuer: "Red Team Leaders",
      focus: "Prompt Injection, Data Poisoning, Insecure Output Handling, Excessive Agency & GenAI Guardrails",
    },
    {
      title: "GitLab Certified Security Specialist",
      issuer: "GitLab",
      focus: "SAST, DAST, SCA, Secret Detection & Pipeline Security Policies",
    },
    {
      title: "GitLab Duo Enterprise Certified",
      issuer: "GitLab",
      focus: "AI-Assisted Vulnerability Explanation, Remediation & Workflow Automation",
    },
    {
      title: "IT Automation with Generative AI",
      issuer: "Generative AI Specialization",
      focus: "Prompt Engineering, LLM Workflows & Security Operations Automation",
    },
  ],
};
