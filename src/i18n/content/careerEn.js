export const careerEn = {
  benchmarkNote:
    'The years listed are indicative industry benchmarks, not automatic promotions. Advancing between stages depends on real production experience and operating systems under pressure.',
  stages: {
    'stage-1': {
      userStatus: 'Current Target — Full focus on completing the roadmap and building the portfolio',
      roleScope: 'Executing well-defined daily tasks under engineering supervision while building technical fundamentals.',
      responsibilities: [
        'Manage foundational Linux servers and troubleshoot network and port issues.',
        'Write automation scripts in Python and Bash (health checks, backups).',
        'Containerize services with Docker and build initial CI/CD pipelines with GitHub Actions.',
        'Deploy simple applications on AWS and local Kubernetes, and explore AI workloads.'
      ],
      productionExpectations:
        'Ability to debug broken containers and CI pipelines and write clear operational runbooks without breaking production.',
      practicalProjects: ['HiveBox Phases 1–4', 'AutoTele SaaS Dockerization'],
      readinessChecklist: [
        'Deliver HiveBox Phases 1–4 in a public repository.',
        'Prepare an ATS-ready CV listing Bachelor’s in MIS and solve 105+ questions in the interview quiz bank.',
        'Complete focused micro-tasks on Upwork during months 5–6.'
      ]
    },
    'stage-2': {
      userStatus: 'Future Stage — Requires real production experience (2–4 years)',
      roleScope: 'Owning day-to-day deployments and automating infrastructure across environments.',
      responsibilities: [
        'Build and maintain multi-environment CI/CD pipelines (Dev / Stage / Prod).',
        'Provision cloud infrastructure as code with Terraform and package apps with Helm & Kustomize.',
        'Operate GitOps via Argo CD and manage caching (Valkey) and storage (MinIO/S3).',
        'Support deploying and monitoring AI/ML services in production.'
      ],
      productionExpectations:
        'Deliver updates reliably with zero downtime and handle recurring operational failures independently.',
      practicalProjects: ['HiveBox Phases 5–6', 'Standalone Capstone Project'],
      readinessChecklist: [
        '2–4 years of real production experience operating clusters (not just theoretical study).',
        'Earn a practical certification such as CKA or AWS SAA.'
      ]
    },
    'stage-3': {
      userStatus: 'Future Stage — Requires real production experience (4–6 years)',
      roleScope: 'Shifting from tool administration to systems engineering: reliability, security, scaling, and incident management.',
      responsibilities: [
        'Lead system reliability (SLIs/SLOs/Error Budgets) and incident management (post-mortems).',
        'Design integrated observability stacks (Prometheus + Grafana + Loki) with actionable alerting.',
        'Enforce DevSecOps and supply chain security (Trivy, Kyverno, KCSA, least privilege).',
        'Enable engineering teams to run AI/ML workflows at scale.'
      ],
      productionExpectations:
        'Improve latency, reduce MTTR, and lead critical architectural decisions under pressure.',
      practicalProjects: ['Multi-region HA Production Architecture', 'Zero-Trust Supply Chain Pipeline'],
      readinessChecklist: [
        '4+ years leading large-scale production systems and real incident response.',
        'Distinguish between tool-level fixes and architectural system design solutions.'
      ]
    },
    'stage-4': {
      userStatus: 'Future Stage — Requires real production experience (6–8 years)',
      roleScope: 'Building Internal Developer Platforms (IDPs) and operating AI infrastructure and GPU clusters.',
      responsibilities: [
        'Design and build self-service Internal Developer Platforms for engineering teams.',
        'Architect GPU clusters and operate model serving (vLLM, KServe, LLM-D).',
        'Optimize cloud and AI inference cost (FinOps), performance, and security.',
        'Enable ML teams to train and ship models rapidly with standardized guardrails.'
      ],
      productionExpectations:
        'Boost productivity for dozens of developers via unified platforms that cut service launch time from weeks to minutes.',
      practicalProjects: ['Internal Developer Platform', 'Kubernetes FinOps & LLM Serving Infra'],
      readinessChecklist: [
        'Master the advanced track (Bonus Track: Golang, Istio, KServe, vLLM & GPUs).',
        'Deep 6–8 years of experience building integrated platforms.'
      ]
    },
    'stage-5': {
      userStatus: 'Future Stage — Requires architectural and leadership experience (8–10 years)',
      roleScope: 'Cross-system, organization-wide decisions — setting standards, governance, and long-term scalability.',
      responsibilities: [
        'Define platform strategy and engineering standards across multiple teams.',
        'Architect highly available distributed systems balancing cost, security, and performance.',
        'Lead automation and AI infrastructure initiatives across the organization.'
      ],
      productionExpectations:
        'Prevent major technical debt and guide company-wide cloud and engineering investments.',
      practicalProjects: ['Enterprise Multi-Cloud Standard Blueprint'],
      readinessChecklist: ['Documented leadership and architecture track record across complex systems for 8+ years.'],
      skillsGapNote: 'Requires real multi-year architectural experience; not measured solely by finishing roadmap courses.'
    },
    'stage-6': {
      userStatus: 'Future Stage — Requires executive & strategic experience (10+ years)',
      roleScope: 'Defining long-term cloud and AI strategy and aligning infrastructure with business ROI.',
      responsibilities: [
        'Set long-term technical roadmaps for cloud and AI infrastructure.',
        'Build and mentor high-performing engineering teams and technical leaders.',
        'Align architectural investments with business impact and ROI.'
      ],
      productionExpectations:
        'Lead enterprise-wide technical transformation and govern multi-million-dollar risk and infrastructure budgets.',
      practicalProjects: ['Company-wide AI & Cloud Transformation'],
      readinessChecklist: ['10+ years of sustained leadership and enterprise architecture impact.']
    }
  },
  salary: {
    disclaimer:
      'Indicative market estimates — actual compensation varies by company size, English fluency, and interview performance.',
    sourceNote:
      'Sources: Egyptian tech job market surveys, published job offers, and remote salary boards (Glassdoor / Levels.fyi / Remote boards).',
    lastVerified: 'November 2026',
    markets: [
      {
        market: 'Local Egyptian Tech Companies',
        currency: 'EGP / month',
        junior: '18,000 – 32,000 EGP',
        mid: '38,000 – 65,000 EGP',
        senior: '75,000 – 130,000+ EGP',
        notes: 'Driven by hands-on Linux, Docker, GitHub Actions, and AWS skills; welcomes MIS graduates with a strong portfolio.'
      },
      {
        market: 'Multinationals & Outsourcing in Egypt (_VOIS, DXC, Orange, Wipro)',
        currency: 'EGP / month',
        junior: '35,000 – 55,000 EGP',
        mid: '65,000 – 105,000 EGP',
        senior: '120,000 – 190,000+ EGP',
        notes: 'Primary gateway to European/banking enterprise projects without requiring an Engineering faculty degree. Requires strong English and Kubernetes.'
      },
      {
        market: 'International Remote Opportunities (USD / EUR)',
        currency: 'USD / EUR',
        junior: '$1,500 – $2,800 (~€1,400–€2,600) / mo',
        mid: '$3,500 – $6,000 (~€3,250–€5,550) / mo',
        senior: '$6,500 – $11,000+ (~€6,000–€10,200+) / mo',
        notes: 'Degree-agnostic; evaluated purely on GitHub repository quality (HiveBox + AutoTele) and troubleshooting speed.'
      }
    ]
  },
  timeline: {
    'app-m1': {
      phase: 'Phase 1: Quiet Building (Modules 2–4 | Dec 2026 – Mar 2027)',
      status: 'Do not apply for full-time roles yet',
      details:
        'Finish all 6 Corey Schafer Python videos, KodeKloud labs, and HiveBox Phases 2, 3, 4 (Docker + CI + Kind K8s) first so you don’t burn market interviews prematurely.'
    },
    'app-m2': {
      phase: 'Phase 2: Market Testing via Micro-Tasks (Module 5 | Apr – May 2027)',
      status: 'Focused Freelancing on Upwork',
      details:
        'After Terraform, Helm, and HiveBox Phase 5, start taking targeted Upwork tasks (Dockerizing, Nginx SSL, Bash Backup, GitHub Actions).'
    },
    'app-m3': {
      phase: 'Phase 3: Full Company & Outsourcing Applications (Module 6 | Jun 2027)',
      status: 'Active Job Applications Launch',
      details:
        'After closing HiveBox Phase 6 (Argo CD + Trivy + Loki), finalize your ATS CV with Bachelor’s in MIS and apply to 10–15 companies per week.'
    },
    'app-m4': {
      phase: 'Phase 4: Roadmap Graduation & CKA (Module 7 | Jul – Aug 2027)',
      status: 'Interview Bootcamp + First Offer + CKA',
      details:
        'Finish the Capstone Project + AutoTele + 105+ interview quiz questions, land your first offer, then schedule the CKA exam.'
    }
  }
};
