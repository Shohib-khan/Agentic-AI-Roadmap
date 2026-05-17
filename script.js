const scrollProgress = document.getElementById("scrollProgress");
const cursorGlow = document.getElementById("cursorGlow");
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");
const pageOverlay = document.getElementById("pageOverlay");
const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".desktop-nav a");
const sections = [...document.querySelectorAll("main section[id]")];
const trackButtons = document.querySelectorAll(".track-tab");
const trackSummary = document.getElementById("trackSummary");
const moduleList = document.getElementById("moduleList");
const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");

const sharedResources = {
  ml: [
    ["Google ML Crash Course", "https://developers.google.com/machine-learning/crash-course"],
    ["3Blue1Brown Neural Networks", "https://www.3blue1brown.com/topics/neural-networks"]
  ],
  llm: [
    ["DeepLearning.AI Short Courses", "https://www.deeplearning.ai/short-courses/"],
    ["OpenAI Cookbook", "https://cookbook.openai.com/"]
  ],
  rag: [
    ["LangChain RAG Tutorials", "https://python.langchain.com/docs/tutorials/rag/"],
    ["LlamaIndex Docs", "https://docs.llamaindex.ai/en/stable/"]
  ],
  agents: [
    ["LangChain Agents", "https://python.langchain.com/docs/tutorials/agents/"],
    ["Hugging Face Agents Course", "https://huggingface.co/learn/agents-course/unit0/introduction"]
  ],
  orchestration: [
    ["LangGraph Tutorials", "https://langchain-ai.github.io/langgraph/tutorials/"],
    ["Microsoft AutoGen", "https://github.com/microsoft/autogen"],
    ["CrewAI", "https://github.com/crewAIInc/crewAI"]
  ],
  evals: [
    ["OpenAI Evals", "https://github.com/openai/evals"],
    ["Ragas", "https://docs.ragas.io/"]
  ],
  deploy: [
    ["FastAPI Docs", "https://fastapi.tiangolo.com/"],
    ["Docker Getting Started", "https://docs.docker.com/get-started/"]
  ]
};

const roadmaps = {
  fresher: {
    title: "Fresher to Agentic AI Engineer",
    duration: "16 weeks",
    goal: "Get employable for junior Gen AI, AI app developer, RAG developer, and ML engineer roles.",
    bullets: ["No prior job experience needed", "Heavy focus on foundations and portfolio", "Apply after project 2, not after everything is perfect"],
    modules: [
      {
        title: "Python, Git, APIs, and SQL foundation",
        meta: "Weeks 1-2",
        learn: ["Python functions, OOP basics, virtual environments", "Git/GitHub workflow and clean README writing", "REST APIs, JSON, SQL joins and aggregations"],
        build: "A small API that reads data, stores it, and exposes search/filter endpoints.",
        prove: "Public GitHub repo with setup steps, screenshots, and 5 test cases.",
        resources: [...sharedResources.ml, ["FastAPI Tutorial", "https://fastapi.tiangolo.com/tutorial/"]]
      },
      {
        title: "ML, NLP, embeddings, and vector search",
        meta: "Weeks 3-5",
        learn: ["Supervised ML workflow and metrics", "Tokenization, chunking, TF-IDF, embeddings", "Vector DB concepts and semantic search"],
        build: "Semantic search over PDFs or notes with chunking and retrieval scores.",
        prove: "Compare keyword search vs embedding search and document failure cases.",
        resources: [...sharedResources.ml, ["Sentence Transformers", "https://www.sbert.net/"], ["FAISS Wiki", "https://github.com/facebookresearch/faiss/wiki"]]
      },
      {
        title: "LLM apps, prompting, and structured outputs",
        meta: "Weeks 6-7",
        learn: ["Prompt patterns, system instructions, examples", "JSON outputs and validation", "Cost, latency, and context limits"],
        build: "A structured resume or document analyzer with JSON output validation.",
        prove: "Show prompts, outputs, invalid-output handling, and before/after prompt improvements.",
        resources: sharedResources.llm
      },
      {
        title: "RAG from basic to production-like",
        meta: "Weeks 8-10",
        learn: ["Chunk strategies, metadata, reranking basics", "Citation-based answers and fallback behavior", "Evaluation datasets for retrieval and answers"],
        build: "Customer-support RAG assistant with source citations and confidence notes.",
        prove: "Add 20 question-answer evals with pass/fail notes and demo video.",
        resources: [...sharedResources.rag, ...sharedResources.evals]
      },
      {
        title: "Agentic AI: tools, memory, planning, and guardrails",
        meta: "Weeks 11-13",
        learn: ["Tool calling and function schemas", "Planner-executor and reflection loops", "Human approval, security, rate limits, and rollback"],
        build: "Research agent that browses/searches given sources, summarizes, cites, and saves a report.",
        prove: "Log every tool call and include examples where the agent refuses unsafe actions.",
        resources: [...sharedResources.agents, ...sharedResources.orchestration]
      },
      {
        title: "Deployment, interviews, and applications",
        meta: "Weeks 14-16",
        learn: ["FastAPI deployment, Docker, environment variables", "Agent evaluation, monitoring, and cost tracking", "Interview questions around RAG and agent failures"],
        build: "Deploy one project with a simple UI and public README architecture diagram.",
        prove: "Apply to 40 roles with project-specific cover notes and track responses.",
        resources: [...sharedResources.deploy, ["Made With ML MLOps", "https://madewithml.com/"]]
      }
    ]
  },
  mid: {
    title: "5+ Years Engineer to Agentic AI Specialist",
    duration: "10 weeks",
    goal: "Convert existing software/data experience into production agent capability.",
    bullets: ["Skip slow basics, deepen architecture", "Use your domain knowledge as advantage", "Target AI engineer, platform engineer, RAG engineer, and automation roles"],
    modules: [
      {
        title: "LLM system design for experienced engineers",
        meta: "Week 1",
        learn: ["Model selection tradeoffs", "Token budgets, streaming, caching, retries", "Data privacy and compliance basics"],
        build: "Architecture decision record for an LLM feature in your current domain.",
        prove: "Publish a system-design note with diagrams and tradeoffs.",
        resources: sharedResources.llm
      },
      {
        title: "Advanced RAG and knowledge systems",
        meta: "Weeks 2-3",
        learn: ["Hybrid search, reranking, metadata filters", "Document pipelines and incremental indexing", "Retrieval and answer evaluation"],
        build: "RAG assistant over a realistic domain dataset with eval harness.",
        prove: "Benchmark retrieval precision, answer quality, latency, and cost.",
        resources: [...sharedResources.rag, ...sharedResources.evals]
      },
      {
        title: "Agent workflows and tool safety",
        meta: "Weeks 4-5",
        learn: ["Function calling, state machines, graph orchestration", "Approval gates, audit logs, permissions", "Failure recovery and idempotency"],
        build: "Workflow agent that uses three tools and pauses for human approval before writes.",
        prove: "Add logs, retries, invalid-action tests, and safety examples.",
        resources: [...sharedResources.agents, ...sharedResources.orchestration]
      },
      {
        title: "Production engineering and observability",
        meta: "Weeks 6-7",
        learn: ["Queues, background jobs, tracing", "Prompt/version management", "Security review for prompt injection and data exfiltration"],
        build: "Agent service with monitoring dashboard for success rate, latency, and cost.",
        prove: "Include deployment docs, alerts, and regression tests.",
        resources: [...sharedResources.deploy, ["OWASP LLM Top 10", "https://genai.owasp.org/llm-top-10/"]]
      },
      {
        title: "Career switch packaging",
        meta: "Weeks 8-10",
        learn: ["AI system design interviews", "Portfolio storytelling for experienced engineers", "Role-specific resume conversion"],
        build: "Two polished case studies: one RAG, one agent automation.",
        prove: "Apply to 50 targeted roles and message hiring managers with project evidence.",
        resources: [["Google Interview Warmup", "https://grow.google/certificates/interview-warmup/"], ["System Design Primer", "https://github.com/donnemartin/system-design-primer"]]
      }
    ]
  },
  senior: {
    title: "10+ Years Leader to Agentic AI Architect",
    duration: "8 weeks",
    goal: "Lead agentic AI strategy, architecture, governance, and high-impact implementation.",
    bullets: ["Focus on architecture, ROI, governance, and team enablement", "Target principal, staff, architect, AI lead, and head-of-AI tracks", "Create boardroom-ready and engineering-ready artifacts"],
    modules: [
      {
        title: "AI strategy and opportunity mapping",
        meta: "Week 1",
        learn: ["Agentic use-case selection", "ROI, risk, and build-vs-buy", "Team capability assessment"],
        build: "Agentic AI opportunity map for one business domain.",
        prove: "Score use cases by impact, feasibility, data readiness, and risk.",
        resources: [["Google Cloud AI Agents Whitepapers", "https://cloud.google.com/resources/ai"], ["Microsoft AI Adoption Hub", "https://adoption.microsoft.com/ai/"]]
      },
      {
        title: "Reference architecture for enterprise agents",
        meta: "Weeks 2-3",
        learn: ["Agent orchestration patterns", "Data access controls and auditability", "Multi-model and vendor-neutral architecture"],
        build: "Reference architecture with identity, retrieval, tools, approvals, and observability.",
        prove: "Publish diagrams, threat model, and migration plan.",
        resources: [...sharedResources.orchestration, ["OWASP LLM Top 10", "https://genai.owasp.org/llm-top-10/"]]
      },
      {
        title: "Evaluation, governance, and risk controls",
        meta: "Weeks 4-5",
        learn: ["Offline and online evals", "Human-in-the-loop review", "Policy, compliance, and incident response"],
        build: "Governance playbook and evaluation dashboard template.",
        prove: "Define release gates for accuracy, safety, privacy, cost, and business KPIs.",
        resources: [...sharedResources.evals, ["NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"]]
      },
      {
        title: "Leading delivery and hiring AI teams",
        meta: "Weeks 6-7",
        learn: ["Team structure and role definitions", "Vendor evaluation", "Roadmap planning and executive communication"],
        build: "90-day implementation plan for an agentic AI pilot.",
        prove: "Include staffing, milestones, risks, metrics, budget, and adoption plan.",
        resources: [["GitHub AI Engineering Resources", "https://github.com/resources/articles/ai"], ["McKinsey AI Insights", "https://www.mckinsey.com/capabilities/quantumblack/our-insights"]]
      },
      {
        title: "Executive portfolio and interview loop",
        meta: "Week 8",
        learn: ["Principal/staff AI interview stories", "Architecture review presentation", "Negotiating AI leadership scope"],
        build: "Leadership case study plus technical deep-dive deck.",
        prove: "Apply to 20 high-fit senior roles with architecture artifacts and measurable outcomes.",
        resources: [["Staff Engineer Book", "https://staffeng.com/book"], ["Manager Tools Interviewing", "https://www.manager-tools.com/"]]
      }
    ]
  }
};

let particles = [];

function setMenu(open) {
  mobileMenu.classList.toggle("open", open);
  pageOverlay.classList.toggle("show", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
}

function updateActiveNav() {
  const current = sections.filter((section) => window.scrollY >= section.offsetTop - 130).pop();
  navLinks.forEach((link) => {
    link.classList.toggle("active", Boolean(current) && link.getAttribute("href") === `#${current.id}`);
  });
}

function resourceLinks(resources) {
  return resources
    .map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`)
    .join("");
}

function renderRoadmap(trackKey) {
  const track = roadmaps[trackKey];

  trackSummary.innerHTML = `
    <strong>${track.duration}</strong>
    <h3>${track.title}</h3>
    <p>${track.goal}</p>
    <ul>${track.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
  `;

  moduleList.innerHTML = track.modules
    .map((module, index) => `
      <article class="module-card ${index === 0 ? "open" : ""}">
        <button class="module-button" type="button" aria-expanded="${index === 0}">
          <span class="module-number">${String(index + 1).padStart(2, "0")}</span>
          <span>
            <span class="module-meta">${module.meta}</span>
            <h3>${module.title}</h3>
            <p>${module.build}</p>
          </span>
          <span class="module-icon">+</span>
        </button>
        <div class="module-panel">
          <div class="module-box">
            <h4>Learn</h4>
            <ul>${module.learn.map((item) => `<li>${item}</li>`).join("")}</ul>
          </div>
          <div class="module-box">
            <h4>Build and prove</h4>
            <ul><li>${module.build}</li><li>${module.prove}</li></ul>
          </div>
          <div class="module-box">
            <h4>Free resources</h4>
            ${resourceLinks(module.resources)}
          </div>
        </div>
      </article>
    `)
    .join("");

  moduleList.querySelectorAll(".module-button").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".module-card");
      const isOpen = card.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(95, Math.max(38, Math.floor(window.innerWidth / 18)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.42,
    vy: (Math.random() - 0.5) * 0.42,
    r: Math.random() * 1.9 + 0.8
  }));
}

function drawCanvas() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
    if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;

    ctx.beginPath();
    ctx.fillStyle = "rgba(49, 230, 196, 0.82)";
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();

    for (let j = index + 1; j < particles.length; j += 1) {
      const other = particles[j];
      const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (distance < 122) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(248, 251, 255, ${0.13 * (1 - distance / 122)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawCanvas);
}

menuButton.addEventListener("click", () => setMenu(true));
closeMenu.addEventListener("click", () => setMenu(false));
pageOverlay.addEventListener("click", () => setMenu(false));
document.querySelectorAll(".mobile-menu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

trackButtons.forEach((button) => {
  button.addEventListener("click", () => {
    trackButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRoadmap(button.dataset.track);
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.025}px, ${y * 0.025}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

window.addEventListener("mousemove", (event) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

window.addEventListener("scroll", () => {
  updateScrollProgress();
  updateActiveNav();
});

window.addEventListener("resize", resizeCanvas);

renderRoadmap("fresher");
resizeCanvas();
drawCanvas();
updateScrollProgress();
updateActiveNav();
