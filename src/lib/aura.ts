import { portfolioData as d } from "@/data/portfolio";
import type { ImpactStat, ProjectItem } from "@/data/portfolio";

export interface AuraLink {
  label: string;
  href: string;
  download?: string;
}

export interface AuraReply {
  text: string;
  links?: AuraLink[];
  followUps?: string[];
}

interface Intent {
  id: string;
  patterns: Array<[RegExp, number]>;
  reply: () => AuraReply;
}

export const STARTER_QUESTIONS = [
  "What results has Murali delivered?",
  "Walk me through his experience",
  "What is Security Guard?",
  "What is Aegis?",
  "Which cloud and security tools does he use?",
  "How can I contact him?",
];

export const WELCOME: AuraReply = {
  text: "Hi, I'm AURA, a guide to Mutyala Murali's portfolio. I answer only from the content on this site: his experience, results, projects, architecture lab, skills and credentials. What would you like to know?",
  followUps: STARTER_QUESTIONS,
};

const current = d.journey.find((role) => role.current) ?? d.journey[0];
const email = d.contact.email;

const LINKS = {
  projects: { label: "Open projects", href: "#projects" },
  lab: { label: "Open architecture lab", href: "#engine" },
  experience: { label: "Open experience", href: "#journey" },
  education: { label: "Open education", href: "#education" },
  impact: { label: "See the numbers", href: "#impact" },
  skills: { label: "Open arsenal", href: "#capabilities" },
  learning: { label: "Open approach", href: "#learning" },
  contact: { label: "Open contact form", href: "#contact" },
  email: { label: "Email Murali", href: `mailto:${email}` },
  linkedin: { label: "LinkedIn", href: d.contact.linkedin },
  resume: { label: "Download resume (PDF)", href: d.contact.resume, download: "Mutyala-Murali-Resume.pdf" },
} satisfies Record<string, AuraLink>;

const bullets = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

const formatStat = (stat: ImpactStat) =>
  `${stat.prefix ?? ""}${stat.value.toLocaleString("en-US", {
    minimumFractionDigits: stat.decimals,
    maximumFractionDigits: stat.decimals,
  })}${stat.suffix}`;

const normalise = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9+#/.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const score = (query: string, patterns: Intent["patterns"]) =>
  patterns.reduce((total, [pattern, weight]) => (pattern.test(query) ? total + weight : total), 0);

const projectReply = (project: ProjectItem, index: number): AuraReply => {
  const others = [1, 2].map((offset) => d.projects[(index + offset) % d.projects.length]);
  return {
    text: `${project.title} (${project.badge})\n\n${project.description}\n\nHighlights:\n${bullets(project.highlights)}\n\nStack: ${project.stack.join(", ")}.`,
    links: [LINKS.projects, LINKS.lab],
    followUps: [...others.map((p) => `Tell me about ${p.title}`), "Walk me through the architecture lab"],
  };
};

const PROJECT_PATTERNS: Record<string, Intent["patterns"]> = {
  "ai-triage": [
    [/\btriage\b/, 5],
    [/\b(false positives?|langchain|groq)\b/, 3],
  ],
  "security-guard": [
    [/\bsecurity ?guard\b/, 7],
    [/\b(extension|plugin|intellij|vs ?code|sonar ?lint|ide)\b/, 4],
  ],
  aegis: [
    [/\baegis\b/, 7],
    [/\b(mcp|graph ?rag|sharepoint|wiz)\b/, 4],
  ],
  "vulnerability-rag": [[/\brag\b.*\bvulnerab\w*|\bvulnerab\w*.*\brag\b/, 6]],
  "self-healing": [
    [/\bself.?heal\w*/, 7],
    [/\bci\/?cd\b.*\b(agent|ai)\b|\b(agent|ai)\b.*\bci\/?cd\b/, 4],
  ],
  "ai-testing": [
    [/\bpen(etration)?.?test\w*/, 7],
    [/\bscan extension\b/, 5],
  ],
};

const projectIntents: Intent[] = d.projects.flatMap((project, index) => {
  const patterns = PROJECT_PATTERNS[project.id];
  return patterns ? [{ id: project.id, patterns, reply: () => projectReply(project, index) }] : [];
});

const exploratoryProjects = d.projects.filter((project) => /concept|proof|poc|progress/i.test(project.badge));

const companyIntents: Intent[] = d.journey
  .filter((role) => !role.current)
  .map(
    (role): Intent => ({
      id: role.id,
      patterns: [[new RegExp(`\\b${escapeRegExp(role.company.split(" ")[0].toLowerCase())}\\b`), 6]],
      reply: () => ({
        text: `${role.role} at ${role.company}, ${role.location} (${role.period}).\n\nWhat he did:\n${bullets(role.highlights.slice(0, 3))}\n\nKey results: ${role.results.map((r) => `${r.value} ${r.label}`).join("; ")}.`,
        links: [LINKS.experience],
        followUps: ["Walk me through his experience", "What does he do in his current role?"],
      }),
    }),
  );

const INTENTS: Intent[] = [
  {
    id: "private",
    patterns: [[/\b(salary|ctc|compensation|pay|notice period|expected|visa|relocat\w*|remote|hybrid|marital|family|address|age)\b/, 5]],
    reply: () => ({
      text: `That isn't something Murali has published on this site, so I can't answer it. The best way to ask is directly: ${email}.`,
      links: [LINKS.email, LINKS.contact],
      followUps: ["Is he open to new roles?", "Download his resume"],
    }),
  },
  {
    id: "resume",
    patterns: [[/\b(resume|cv|curriculum)\b/, 5]],
    reply: () => ({
      text: "Here is Murali's resume as a PDF.",
      links: [LINKS.resume],
      followUps: ["Walk me through his experience", "How can I contact him?"],
    }),
  },
  {
    id: "social",
    patterns: [[/\b(linkedin|github|git hub|twitter|social|blog|medium)\b/, 5]],
    reply: () => ({
      text: "A GitHub profile isn't listed on this site, so LinkedIn and email are the best ways to connect with Murali.",
      links: [LINKS.linkedin, LINKS.email],
      followUps: ["How can I contact him?", "Download his resume"],
    }),
  },
  {
    id: "availability",
    patterns: [[/\b(available|availability|open to|looking for|opportunit\w*|freelance|consult\w*|job change)\b/, 4]],
    reply: () => ({
      text: `Murali is open to Senior DevSecOps, Cloud Security and AI-assisted security engineering conversations. Email (${email}) or the Let's Connect form is the quickest way to start one.`,
      links: [LINKS.email, LINKS.contact],
      followUps: ["Download his resume", "How can I contact him?"],
    }),
  },
  {
    id: "contact",
    patterns: [[/\b(contact|e-?mail|mail|reach|hire|hiring|connect|message|talk|call|phone|number|get in touch|interview)\b/, 4]],
    reply: () => ({
      text: `You can reach Murali at ${email} or on LinkedIn, or use the Let's Connect form at the bottom of the page, where his phone number is also listed.`,
      links: [LINKS.email, LINKS.linkedin, LINKS.contact],
      followUps: ["Is he open to new roles?", "Download his resume"],
    }),
  },
  ...projectIntents,
  ...companyIntents,
  {
    id: "lab",
    patterns: [[/\b(architecture|lab|lifecycle|stages?|trust boundar\w*|end.to.end|devsecops flow)\b/, 4]],
    reply: () => ({
      text: `Murali frames security as a lifecycle, with his own work at each stage:\n${bullets(
        d.labStages.map((stage) => `${stage.stage}: ${stage.work} - ${stage.title}`),
      )}\n\nThe Architecture Lab shows the controls, trust boundary and a design question for each stage.`,
      links: [LINKS.lab, LINKS.projects],
      followUps: ["What is Security Guard?", "What is Aegis?", "How does he approach AI security?"],
    }),
  },
  {
    id: "ai",
    patterns: [
      [/\b(ai|llm|genai|gen ai|rag|agents?|agentic|mlsecops|prompt injection|guardrails?|vibe|vibe.?cod\w*)\b/, 4],
      [/\bai security\b/, 2],
    ],
    reply: () => {
      const capability = d.capabilities.find((item) => item.id === "ai-security");
      const explorations = exploratoryProjects.map((p) => `${p.title} (${p.badge})`).join("; ");
      return {
        text: `On AI security and RAG, Murali's focus is: ${(capability?.description ?? "").replace(/^Exploring/, "exploring")}\n\nGuardrails he designs into AI systems:\n${bullets(d.aiGuardrails.slice(0, 4))}\n\nStatus matters: ${explorations} are explorations, not production claims. His delivered AI work is the triage system at Renault Nissan, and Aegis.`,
        links: [LINKS.lab, LINKS.projects],
        followUps: ["What is Aegis?", "Tell me about the AI-powered vulnerability triage", "Walk me through the architecture lab"],
      };
    },
  },
  {
    id: "insights",
    patterns: [[/\b(insights?|articles?|posts?|writes?|writing|stride|five rag|architectures)\b/, 3]],
    reply: () => ({
      text: `Topics Murali has been working through:\n${bullets(d.insights.map((item) => `${item.title}: ${item.description}`))}`,
      links: [LINKS.learning],
      followUps: ["How does he approach engineering?", "How does he approach AI security?"],
    }),
  },
  {
    id: "certs",
    patterns: [[/\b(cert\w*|certified|credentials?|cllmse|gitlab duo)\b/, 4]],
    reply: () => ({
      text: `Murali's certifications:\n${bullets(d.certificationsList.map((cert) => `${cert.title} (${cert.issuer})`))}`,
      links: [LINKS.education],
      followUps: ["Where did he study?", "Which cloud and security tools does he use?"],
    }),
  },
  {
    id: "education",
    patterns: [[/\b(education|degree|studied|study|university|college|school|qualification|graduat\w*|masters?|msc|academic)\b/, 4]],
    reply: () => {
      const edu = d.educationList[0];
      return {
        text: `${edu.degree}, ${edu.institution} (${edu.year}). Focus areas: ${edu.highlights.join(", ")}.`,
        links: [LINKS.education],
        followUps: ["What certifications does he hold?", "Walk me through his experience"],
      };
    },
  },
  {
    id: "location",
    patterns: [
      [/\b(location|located|based|city|bengaluru|bangalore)\b/, 4],
      [/\bwhere (is|are|does|do) (he|murali|you) (live|stay|work)\b/, 5],
    ],
    reply: () => ({
      text: `Murali is based in ${d.contact.location}. His current role (${current.company}) is in ${current.location}.`,
      links: [LINKS.contact],
      followUps: ["How can I contact him?", "Is he open to new roles?"],
    }),
  },
  {
    id: "current-role",
    patterns: [
      [/\b(current|currently|present|right now|today)\b/, 2],
      [/\b(role|job|company|position|employer|working)\b/, 1],
      [/\b(renault|nissan|rntbci)\b/, 4],
    ],
    reply: () => ({
      text: `${current.role} at ${current.company}, ${current.location} (${current.period}).\n\nWhat he does:\n${bullets(current.highlights.slice(0, 3))}\n\nKey results: ${current.results.map((r) => `${r.value} ${r.label}`).join("; ")}.`,
      links: [LINKS.experience, LINKS.impact],
      followUps: ["What results has Murali delivered?", "What is Security Guard?", "What is Aegis?"],
    }),
  },
  {
    id: "experience",
    patterns: [
      [/\b(experience|career|history|timeline|journey|previous|earlier|past)\b/, 3],
      [/\b(roles|jobs|companies|employers)\b/, 2],
      [/\byears?\b/, 2],
    ],
    reply: () => ({
      text: `Murali describes about five years of experience in DevSecOps and application security:\n${bullets(
        d.journey.map((role) => `${role.period}: ${role.role}, ${role.company}`),
      )}`,
      links: [LINKS.experience, LINKS.resume],
      followUps: ["What does he do in his current role?", "What certifications does he hold?", "Download his resume"],
    }),
  },
  {
    id: "results",
    patterns: [
      [/\b(results?|impact|achievements?|accomplishments?|numbers|metrics|outcomes?|delivered|saved|savings)\b/, 4],
      [/\b(false positives?|p0)\b/, 2],
    ],
    reply: () => ({
      text: `${d.impactGroups
        .map((group) => `${group.title}:\n${bullets(group.stats.map((stat) => `${formatStat(stat)} - ${stat.label}`))}`)
        .join("\n\n")}\n\nThese figures come from his resume; the hours saved is an estimate.`,
      links: [LINKS.impact, LINKS.experience],
      followUps: ["Tell me about the AI-powered vulnerability triage", "Walk me through his experience", "How can I contact him?"],
    }),
  },
  {
    id: "skills",
    patterns: [[/\b(stack|skills?|tech|technolog(y|ies)|tools?|expertise|proficien\w*|capabilit\w*|arsenal|good at|strengths?)\b/, 3]],
    reply: () => ({
      text: `Core stack: ${d.techMarquee.join(", ")}.\n\nBy area:\n${bullets(d.capabilities.map((cap) => `${cap.title}: ${cap.tags.join(", ")}`))}`,
      links: [LINKS.skills],
      followUps: ["What are his AI and RAG skills?", "What certifications does he hold?", "Show me his projects"],
    }),
  },
  {
    id: "projects",
    patterns: [[/\b(projects?|portfolio|initiatives?|pocs?|built|builds?|showcase|selected work)\b/, 3]],
    reply: () => ({
      text: `Selected work:\n${bullets(d.projects.map((p) => `${p.number} ${p.title} (${p.badge})`))}\n\nThe status labels separate delivered systems from proofs of concept and architecture concepts.`,
      links: [LINKS.projects, LINKS.lab],
      followUps: ["What is Security Guard?", "What is Aegis?", "Walk me through the architecture lab"],
    }),
  },
  {
    id: "learning",
    patterns: [[/\b(learn\w*|approach|methodolog\w*|process|philosophy|growing|exploring|direction|goals?|future)\b/, 3]],
    reply: () => ({
      text: `How he approaches engineering:\n${bullets(d.approach)}\n\nCurrently exploring: ${d.learning.topics.join(", ")}.`,
      links: [LINKS.learning],
      followUps: ["What insights has he shared?", "What are his AI and RAG skills?"],
    }),
  },
  {
    id: "about",
    patterns: [
      [/\bwho (is|are)\b/, 4],
      [/\b(introduce|introduction|overview|summary|profile)\b/, 3],
      [/\btell me about (him|murali|mutyala|yourself)\b/, 4],
      [/^(murali|mutyala|mutyala murali)$/, 4],
    ],
    reply: () => ({
      text: `Mutyala Murali is a ${current.role} at ${current.company}, based in ${d.contact.location}. ${d.intro.bio2}`,
      links: [LINKS.experience, LINKS.projects],
      followUps: ["What results has Murali delivered?", "Walk me through his experience", "Which cloud and security tools does he use?"],
    }),
  },
  {
    id: "help",
    patterns: [[/\b(help|what can you (do|answer)|what (should|can) i ask|options|menu)\b/, 5]],
    reply: () => ({
      text: "I can answer questions about Murali's experience, results, projects (like Security Guard and Aegis), the architecture lab, skills, certifications, education and how to get in touch. Pick a question below or type your own.",
      followUps: STARTER_QUESTIONS,
    }),
  },
];

const TECH_TERMS = new Map<string, string>();
const addTerm = (term: string) => {
  const key = term.toLowerCase();
  if (key.length >= 3 && !TECH_TERMS.has(key)) TECH_TERMS.set(key, term);
};
d.techMarquee.forEach(addTerm);
d.capabilities.forEach((cap) => cap.tags.forEach(addTerm));
d.journey.forEach((role) => role.skills.forEach(addTerm));
d.projects.forEach((project) => project.stack.forEach(addTerm));
d.labStages.forEach((stage) => stage.tools.forEach(addTerm));

const mentions = (query: string, term: string) =>
  new RegExp(`(^|[^a-z0-9])${escapeRegExp(term)}($|[^a-z0-9])`).test(query);

const techReply = (query: string): AuraReply | null => {
  const found = [...TECH_TERMS.keys()]
    .filter((key) => mentions(query, key))
    .sort((a, b) => b.length - a.length)
    .reduce<string[]>((kept, key) => (kept.some((k) => k.includes(key)) ? kept : [...kept, key]), [])
    .slice(0, 3);
  if (found.length === 0) return null;

  const lines = found.map((key) => {
    const term = TECH_TERMS.get(key) ?? key;
    const has = (items: string[]) => items.some((item) => item.toLowerCase() === key);
    const areas = d.capabilities.filter((cap) => has(cap.tags)).map((cap) => cap.title);
    const projects = d.projects.filter((project) => has(project.stack)).map((project) => project.title);
    const roles = d.journey.filter((role) => has(role.skills)).map((role) => role.company);
    const parts = [
      areas.length ? `capability areas: ${areas.join(", ")}` : "",
      projects.length ? `projects: ${projects.join(", ")}` : "",
      roles.length ? `roles: ${roles.join(", ")}` : "",
    ].filter(Boolean);
    return `• ${term}: ${parts.length ? parts.join("; ") : "listed among his core skills"}`;
  });

  return {
    text: `${found.length === 1 ? `${TECH_TERMS.get(found[0]) ?? found[0]} is part of Murali's toolkit.` : "Those are all part of Murali's toolkit."}\n${lines.join("\n")}`,
    links: [LINKS.skills, LINKS.experience],
    followUps: ["Which cloud and security tools does he use?", "Show me his projects"],
  };
};

const GREETING = /^(hi+|hello|hey+|namaste|good (morning|afternoon|evening))( there| aura)?$/;
const THANKS = /^(thanks|thank you|thx|cheers|great|awesome|nice|cool|ok|okay)( .*)?$/;
const FAREWELL = /^(bye|goodbye|see you|cya)\b/;

const FALLBACK: AuraReply = {
  text: "I can only answer from what is on this portfolio, and I couldn't match that question. Try asking about his experience, results, projects such as Security Guard or Aegis, the architecture lab, skills, certifications, or how to get in touch.",
  followUps: STARTER_QUESTIONS.slice(0, 4),
};

export function getReply(input: string): AuraReply {
  const query = normalise(input);
  if (!query) return FALLBACK;

  const wordCount = query.split(" ").length;
  if (wordCount <= 4) {
    if (GREETING.test(query)) return WELCOME;
    if (THANKS.test(query)) {
      return {
        text: "Happy to help. Ask me anything else about Murali's work, or jump straight to a section.",
        links: [LINKS.projects, LINKS.contact],
        followUps: STARTER_QUESTIONS.slice(0, 3),
      };
    }
    if (FAREWELL.test(query)) {
      return { text: "Thanks for stopping by. You can reach Murali any time through the Let's Connect form.", links: [LINKS.contact] };
    }
  }

  let best: Intent | undefined;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const intentScore = score(query, intent.patterns);
    if (intentScore > bestScore) {
      best = intent;
      bestScore = intentScore;
    }
  }

  if (best && bestScore >= 4) return best.reply();
  const tech = techReply(query);
  if (tech) return tech;
  if (best && bestScore >= 2) return best.reply();
  return FALLBACK;
}
