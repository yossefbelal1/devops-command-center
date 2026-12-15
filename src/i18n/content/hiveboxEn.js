export const hiveboxEn = {
  title: 'HiveBox — Dynamic DevOps Roadmap Project',
  overview:
    'Build a scalable Python RESTful API around the openSenseMap platform for beekeepers, evolving across 6 iterative MVP phases in a single repository (yossefbelal1/Hivebox) via Pull Requests — from a v0.0.1 CLI script to Kubernetes, Valkey, MinIO, Terraform, and Argo CD.',
  kanbanColumns: {
    todo: { title: 'Todo', subtitle: 'Upcoming Phases' },
    in_progress: { title: 'In Progress', subtitle: 'Currently Active' },
    done: { title: 'Done', subtitle: 'Completed & Merged via PR' }
  },
  phases: {
    'hb-1': {
      title: 'Phase 1: Kickoff & Preparation',
      dependencies: ['None (Starting Point)'],
      purpose:
        'Establish disciplined engineering workflow (Kanban & Pull Requests), set up the public yossefbelal1/Hivebox repository, and select 3 openSenseMap sensors.',
      bestPractices: [
        'Protect the main branch and forbid direct git push — every change goes through a Feature Branch and Pull Request.',
        'Stick strictly to current phase scope (no scope creep) and document decisions in README from day one.',
        'Pick 3 geographically close, regularly updated openSenseMap sensors for accurate temperature averages.'
      ],
      requiredTasks: [
        'Create/fork a public repository named yossefbelal1/Hivebox on GitHub.',
        'Write README.md explaining the project idea and the 6-phase roadmap.',
        'Create a Kanban board with Todo / In Progress / Done columns.',
        'Select and document 3 nearby openSenseMap senseBox IDs and prepare a PR branch for Phase 2.'
      ],
      exampleImplementation: `# 3 nearby openSenseMap senseBox IDs:
5eba5fbad46fb8001b799786
5c21ff8f919f80001adf2488
5ade1acf223bd80019a1011c

# Prepare Phase 2 branch:
git checkout -b feat/phase-2-basic-api
# Strict rule: never git push directly to main — every phase goes via Pull Request!`,
      acceptanceCriteria: [
        'Public repository yossefbelal1/Hivebox exists with a clear README.',
        'Kanban board exists with Todo / In Progress / Done columns.',
        '3 senseBox IDs documented in README/Issues and Phase 2 branch prepared.'
      ],
      definitionOfDone: 'All 3 sensor IDs documented, working branch created, and Phase 1 card moved to Done on Kanban.',
      commonFailures: [
        'Pushing directly to main without opening a Pull Request.',
        'Writing Phase 3 or Phase 4 code prematurely (Scope Creep).'
      ],
      deliverables: {
        'hb1-1': {
          text: 'Create public repository yossefbelal1/Hivebox on GitHub',
          details: 'Verify public visibility and link it locally via Git remote',
          hint: 'Verify via git remote -v and confirm the repository is Public, not Private.'
        },
        'hb1-2': {
          text: 'Write README.md explaining the project and 6-phase plan',
          details: 'Document the purpose, openSenseMap links, and phase progression',
          hint: 'Include a phase table and quick-start commands so any engineer understands the repo in under a minute.'
        },
        'hb1-3': {
          text: 'Create GitHub Project Kanban board (Todo / In Progress / Done) & move Phase 1',
          details: 'Organize deliverables across board columns',
          hint: 'Link Kanban cards to Issues and Pull Requests so they move automatically on merge.'
        },
        'hb1-4': {
          text: 'Select & document 3 nearby openSenseMap senseBox IDs and open Phase 2 PR branch',
          details: 'Document the three IDs in README/Issues and create a branch like feat/phase-2-basic-api',
          hint: 'Test with curl -s https://api.opensensemap.org/boxes/5eba5fbad46fb8001b799786 | head then run git checkout -b feat/phase-2-basic-api.'
        }
      }
    },
    'hb-2': {
      title: 'Phase 2: Basic API & Container (v0.0.1)',
      dependencies: ['Phase 1 Completed', '6 Corey Schafer Python videos + Bash labs'],
      purpose:
        'Build the smallest runnable MVP (v0.0.1) that prints the version and exits, package it in Docker, and run it locally on RHEL VM with a Bash verification script.',
      bestPractices: [
        'Keep the MVP minimal and testable: Phase 2 only requires printing the version and exiting cleanly (Exit Code 0) without premature complexity.',
        'Use a slim base image (python:3.9-slim) and isolate dependencies cleanly.',
        'Guard verification scripts with set -euo pipefail to catch container failures immediately.'
      ],
      requiredTasks: [
        'Implement a Python function that prints Semantic Version v0.0.1 and exits with code 0.',
        'Write a Dockerfile, build the image, and run the container locally on RHEL VM without errors.',
        'Write a Bash verification script and document test steps in README.',
        'Open a Pull Request from a feature branch, merge to main, and move the card to Done.'
      ],
      acceptanceCriteria: [
        'Function prints version v0.0.1 and exits cleanly (Exit code 0).',
        'Container builds and runs on RHEL VM without errors and without sudo.',
        'Run/test instructions documented in the repo + Bash check script.'
      ],
      definitionOfDone: 'Phase 2 PR merged after verifying the container prints the version cleanly.',
      commonFailures: [
        'Forgetting to exit after printing or starting a web server prematurely.',
        'Forgetting to document build/run/test commands in README.'
      ],
      deliverables: {
        'hb2-1': {
          text: 'Implement function printing current version (SemVer v0.0.1) and exiting',
          details: 'Create src/app.py that prints v0.0.1 and exits with status 0',
          hint: 'Do not start FastAPI yet in this phase; test via python src/app.py && echo $?.'
        },
        'hb2-2': {
          text: 'Create Dockerfile, build image, and run container locally on RHEL VM',
          details: 'Build with docker build and verify rootless/non-sudo execution',
          hint: 'Use python:3.9-slim and docker run --rm hivebox:v0.0.1 to auto-clean after exit.'
        },
        'hb2-3': {
          text: 'Write Bash verification script and document testing steps in repo',
          details: 'health_check.sh builds and runs the container and asserts v0.0.1 in output',
          hint: 'Enable set -euo pipefail, check output with grep -q "v0.0.1", and chmod +x the script.'
        },
        'hb2-4': {
          text: 'Submit code via Pull Request and update Kanban board',
          details: 'Review changes, merge PR on GitHub, and move Phase 2 card to Done',
          hint: 'Use a clear commit message like feat(phase-2): add v0.0.1 container and health script.'
        }
      }
    },
    'hb-3': {
      title: 'Phase 3: Quality, Endpoints & Continuous Integration',
      dependencies: ['Phase 2 merged into main'],
      purpose:
        'Transform the app into a FastAPI/Flask REST API connected to openSenseMap with pytest unit tests, code linting, multi-stage Docker, and a CI pipeline with OpenSSF Scorecard.',
      bestPractices: [
        'Use Dependency Injection / Mocking when testing openSenseMap API calls in pytest.',
        'Harden the container with a non-root user and multi-stage build, passing Hadolint with zero warnings.',
        'Use Conventional Commits for clean release tracking and CI integration.'
      ],
      requiredTasks: [
        'Build REST API with /version and /temperature endpoints excluding openSenseMap readings older than 1 hour.',
        'Write comprehensive pytest Unit Tests (with Mocking) and pass Pylint checks.',
        'Apply Container Best Practices (Multi-stage + Non-root + .dockerignore) and pass Hadolint.',
        'Set up GitHub Actions CI to run checks, live-test /version, and enable OpenSSF Scorecard.'
      ],
      exampleImplementation: `# Required Endpoints:
GET /version      -> {"version": "v0.1.0"}
GET /temperature  -> {"average_temperature": 24.5}

# Critical rule: ignore any openSenseMap reading older than 1 hour!
# CI (.github/workflows/ci.yml):
# 1) Pylint + Hadolint
# 2) pytest (Unit Tests)
# 3) Docker Build + run container and curl /version
# 4) OpenSSF Scorecard GitHub Action`,
      acceptanceCriteria: [
        '/version endpoint returns the exact released version.',
        '/temperature calculates average sensor temperature excluding readings older than 1 hour.',
        'pytest unit tests cover all endpoints using mocking.',
        'Container Best Practices applied (Multi-stage + Non-root), passing Hadolint, Pylint, and OpenSSF Scorecard.'
      ],
      definitionOfDone: 'All CI checks (Pylint, Hadolint, pytest, /version test, OpenSSF) pass green on the PR.',
      commonFailures: [
        'Making /temperature unit tests hit the live internet instead of mocking.',
        'Forgetting to filter out sensor readings older than 1 hour.',
        'Ignoring OpenSSF Scorecard security warnings in the workflow.'
      ],
      deliverables: {
        'hb3-1': {
          text: 'Apply Conventional Commits and build /version & /temperature with openSenseMap',
          details: 'Compute average temperature while excluding readings older than 60 minutes',
          hint: 'Parse createdAt to UTC datetime and compare against datetime.now(timezone.utc) <= 3600s.'
        },
        'hb3-2': {
          text: 'Write Unit Tests with pytest + pass Pylint',
          details: 'Use unittest.mock to isolate API tests and configure .pylintrc',
          hint: 'Never hit the live internet in pytest; use monkeypatch to fix responses and timestamps.'
        },
        'hb3-3': {
          text: 'Apply Container Best Practices (Multi-stage + Non-root) & pass Hadolint',
          details: 'Update Dockerfile with separate build/runtime stages, non-root user, and .dockerignore',
          hint: 'Lint via docker run --rm -i hadolint/hadolint < Dockerfile.'
        },
        'hb3-4': {
          text: 'Build GitHub Actions CI + live /version smoke test + OpenSSF Scorecard',
          details: 'Start the container in CI, verify /version, and enable Scorecard workflow',
          hint: 'Set permissions: read-all at workflow top and pin actions by SHA to boost OpenSSF score.'
        }
      }
    },
    'hb-4': {
      title: 'Phase 4: Kubernetes (Kind), Metrics & Security Gates',
      dependencies: ['Phase 3 merged', 'Kubernetes Basics & Kind completed'],
      purpose:
        'Run HiveBox inside local Kubernetes (Kind + Ingress-Nginx), export Prometheus metrics on /metrics, add temperature status classification, add SonarQube/Terrascan gates, and publish images to GHCR.',
      bestPractices: [
        'Follow 12-Factor App principles by injecting SENSEBOX_IDS via Environment Variables / ConfigMap.',
        'Tag published GHCR images with Semantic Versions and avoid :latest.',
        'Enforce static security gates (SonarQube/Semgrep + Terrascan) before building and pushing images.'
      ],
      requiredTasks: [
        'Read senseBox IDs from Environment Variables (12-Factor) and add /metrics plus status field in /temperature.',
        'Write Integration Tests and set up Kind + Ingress-Nginx + Kubernetes Manifests.',
        'Add SonarQube/Semgrep and Terrascan gates to the CI Pipeline.',
        'Create a GitHub Actions CD workflow to publish version-tagged images to GHCR.'
      ],
      exampleImplementation: `# /temperature classification in Phase 4:
if avg_temp < 10:      status = "Too Cold"
elif avg_temp <= 36:   status = "Good"
else:                  status = "Too Hot"  # > 37

# Read SENSEBOX_IDS from Environment Variable (12-Factor)
# Add GET /metrics for Prometheus default metrics`,
      acceptanceCriteria: [
        'senseBox IDs are configured via Environment Variables (12-Factor).',
        '/temperature returns accurate status field + /metrics exposes Prometheus metrics.',
        'Kind cluster running with Ingress-Nginx and Kubernetes Manifests.',
        'Integration Tests + SonarQube/Semgrep + Terrascan in CI + CD workflow pushing tagged image to GHCR.'
      ],
      definitionOfDone: 'App responds through Ingress-Nginx in Kind and CD pushes versioned images to GHCR.',
      commonFailures: [
        'Leaving senseBox IDs hardcoded in Python source files.',
        'Forgetting to install Ingress-Nginx Controller inside the Kind cluster.',
        'Using :latest instead of a version tag in the CD workflow.'
      ],
      deliverables: {
        'hb4-1': {
          text: 'Configure senseBox IDs via Env Vars + add /metrics + status field in /temperature',
          details: 'Implement Too Cold / Good / Too Hot classification and export prometheus_client metrics',
          hint: 'Handle empty or comma-separated SENSEBOX_IDS cleanly.'
        },
        'hb4-2': {
          text: 'Write Integration Tests & set up Kind + Ingress-Nginx + K8s Manifests',
          details: 'Run Deployment, Service, ConfigMap, and Ingress locally on Kind cluster',
          hint: 'Map extraPortMappings for ports 80 and 443 in kind-config.yaml before installing Ingress-Nginx.'
        },
        'hb4-3': {
          text: 'Run SonarQube/Semgrep & Terrascan in CI Pipeline',
          details: 'Scan code quality and Kubernetes IaC manifests to catch issues before merge',
          hint: 'Run terrascan scan -t k8s -d k8s/ locally first to fix securityContext and resource limits.'
        },
        'hb4-4': {
          text: 'Build GitHub Actions CD workflow to publish versioned image to GHCR',
          details: 'Automatically build and push SemVer-tagged images to GitHub Container Registry',
          hint: 'Grant packages: write in CD workflow and use docker/metadata-action for version tags.'
        }
      }
    },
    'hb-5': {
      title: 'Phase 5: Valkey Cache, MinIO Storage, Terraform, Helm & Venom E2E',
      dependencies: ['Phase 4 merged', 'Terraform + Helm + Kustomize'],
      purpose:
        'Add a 5-minute Valkey cache and MinIO object storage layer, package with Helm & Kustomize, provision infrastructure with Terraform, deploy Grafana Agent, and run Venom E2E tests.',
      bestPractices: [
        'Keep the app stateless while isolating cache state in Valkey and object archives in MinIO S3.',
        'Design /readyz to reflect true dependency readiness (50%+1 sensors + cache freshness < 10m).',
        'Run full End-to-End tests inside Kind via Venom in CI.'
      ],
      requiredTasks: [
        'Integrate Valkey (5m cycle) and MinIO (5m cycle) + /cache, /store, /readyz endpoints and custom metrics.',
        'Build a Helm Chart for the app + Kustomize for Valkey/MinIO + wire /readyz as Readiness Probe.',
        'Deploy Grafana Agent for logs/metrics + provision cluster via Terraform IaC.',
        'Write and run End-to-End Tests with Venom on Kind.'
      ],
      exampleImplementation: `# New Endpoints in Phase 5:
GET  /temperature -> Reads from Valkey Cache (refreshes if stale)
POST /cache       -> Forces immediate Valkey cache refresh
POST /store       -> Forces immediate snapshot upload to MinIO (S3)
GET  /readyz      -> Returns HTTP 200 unless:
  1) 50% + 1 of senseBoxes are unreachable, OR
  2) Valkey Cache is older than 2 cycles (10 minutes), OR
  3) MinIO snapshot is older than 2 cycles.`,
      acceptanceCriteria: [
        '5-minute refresh cycle working for both Valkey and MinIO.',
        '/cache, /store, /readyz work per exact rules plus custom metrics on /metrics.',
        'Helm Chart for app + Kustomize for Valkey/MinIO + /readyz wired as Readiness Probe.',
        'Grafana Agent deployed + Kubernetes Cluster provisioned via Terraform IaC + Venom E2E Tests passing.'
      ],
      definitionOfDone: 'Pipeline provisions Kind with Terraform, Helm, and Kustomize and passes all Venom E2E tests.',
      commonFailures: [
        'Forgetting the 50%+1 sensor rule or the 2-cycle freshness check in /readyz.',
        'Mismatched MinIO/Valkey credentials across Kubernetes Secrets.'
      ],
      deliverables: {
        'hb5-1': {
          text: 'Integrate Valkey (5m) & MinIO (5m) + /cache, /store, /readyz & custom /metrics',
          details: 'Read temperature from cache, archive snapshots to MinIO, and validate readiness accurately',
          hint: 'Store last-updated timestamps in a Valkey key and MinIO metadata for fast /readyz freshness checks.'
        },
        'hb5-2': {
          text: 'Build app Helm Chart + Valkey/MinIO Kustomize + wire /readyz Readiness Probe',
          details: 'Package templates, enable readinessProbe on /readyz, and isolate secrets',
          hint: 'Give the app Pod a suitable initialDelaySeconds so the first cache/store cycle completes.'
        },
        'hb5-3': {
          text: 'Deploy Grafana Agent (Loki/Grafana) + provision cluster via Terraform IaC',
          details: 'Define cluster and infra as modular code and ship logs and metrics',
          hint: 'Run terraform validate and terraform plan in CI before any apply.'
        },
        'hb5-4': {
          text: 'Write and run End-to-End Tests with Venom on Kind',
          details: 'Automatically verify /temperature, /cache, /store, and /readyz on the live cluster',
          hint: 'Call POST /cache and POST /store in the first Venom steps so /readyz turns green immediately.'
        }
      }
    },
    'hb-6': {
      title: 'Phase 6: GitOps (Argo CD), Supply Chain Security & Production Hardening',
      dependencies: ['Phase 5 merged'],
      purpose:
        'Elevate the project to production grade via declarative Argo CD GitOps, automated DNS/TLS, and self-hosted observability — clearly separating required core tasks from optional enhancements.',
      bestPractices: [
        'Enable Pull-based GitOps via Argo CD with Auto-Sync and Self-Heal instead of manual kubectl pushes.',
        'Clearly separate required Phase 6 deliverables from optional advanced enhancements.',
        'Enforce continuous Trivy scanning and Dependabot updates to secure the supply chain.'
      ],
      requiredTasks: [
        'Deploy the application declaratively via Argo CD with Automated Sync & Self-Heal.',
        'Configure ExternalDNS & Cert-Manager (TLS certificates) and enable Dependabot.',
        'Replace external SaaS with in-cluster Open-Source observability (Loki/Grafana/Prometheus) + Trivy scanning.'
      ],
      optionalEnhancements: [
        'Enforce Kyverno Policy-as-Code to block unsigned or root containers.',
        'Configure multi-environment clusters (Dev / Stage / Prod) via Terraform Workspaces + Kustomize Overlays.',
        'Add TestKube for in-cluster testing or build a Custom Kubernetes Operator.'
      ],
      exampleImplementation: `# Core Required / Recommended Tasks:
- Declarative GitOps sync via Argo CD
- ExternalDNS + Cert-Manager (Let's Encrypt TLS)
- Dependabot automated dependency PRs
- Self-hosted Open-Source Grafana/Loki/Terraform state (replacing external SaaS) + Trivy

# Optional Advanced Enhancements:
- Kyverno Policy-as-Code
- Multi-env clusters (Dev / Stage / Prod) via Terraform + Kustomize
- TestKube + Custom Kubernetes Operator`,
      acceptanceCriteria: [
        'Argo CD automatically syncs GitOps manifest changes to the cluster.',
        'Cert-Manager & ExternalDNS manage domains and TLS certificates automatically.',
        'Dependabot & Trivy enabled, relying on in-cluster open-source services.',
        'Clear separation between required core deliverables and optional enhancements.'
      ],
      definitionOfDone: 'Stable Argo CD deployment + TLS + self-hosted observability + supply chain security.',
      commonFailures: [
        'Leaving Argo CD on manual sync instead of Automated Sync & Self-Heal.',
        'Treating optional enhancements (Operator/Kyverno/TestKube) as blockers for closing Phase 6.'
      ],
      deliverables: {
        'hb6-1': {
          text: '[Required] Deploy application declaratively with Argo CD GitOps',
          details: 'Configure Application manifest with Automated Sync, Prune, and Self-Heal',
          hint: 'Point Argo CD at your Helm/Kustomize path and test deleting a Service to verify Self-Heal.'
        },
        'hb6-2': {
          text: '[Required] Configure ExternalDNS & Cert-Manager (TLS) + enable Dependabot',
          details: 'Issue HTTPS certificates automatically, sync DNS records, and automate dependency PRs',
          hint: 'Test with Let’s Encrypt Staging Issuer first to avoid hitting production rate limits.'
        },
        'hb6-3': {
          text: '[Required] Replace external SaaS with in-cluster Open-Source stack (Loki/Grafana) + Trivy',
          details: 'Run Loki/Grafana/Prometheus in-cluster and enforce Trivy CVE gate in CI',
          hint: 'Run trivy image --exit-code 1 --severity HIGH,CRITICAL before every CD release.'
        },
        'hb6-4': {
          text: '[Optional] Kyverno Policy-as-Code / Multi-env Dev-Stage-Prod / TestKube / K8s Operator',
          details: 'Optional advanced enhancements that do not block Phase 6 completion',
          hint: 'Start with a single Kyverno policy like disallow-root-user in Audit mode before Enforce.'
        }
      }
    }
  },
  capstone: {
    repoHint: 'Dedicated Separate Repository — NOT HiveBox',
    title: 'End-to-End Original Capstone Project (Beyond HiveBox)',
    subtitle:
      'A completely separate project from HiveBox in its own repository — design and implement an original system from scratch applying the full SDLC & DevOps stack (IaC + CI/CD + Kubernetes + GitOps + Observability + Containerized AI/ML Workload).',
    purpose:
      'Prove your ability to architect and ship a complete production-ready system from scratch in a standalone repository with containerized AI/ML workloads and full observability.',
    bestPractices: [
      'Create a brand-new standalone repository separate from HiveBox with clear C4 architecture diagrams.',
      'Integrate the full stack: Terraform IaC + GitHub Actions CI/CD + Trivy + Kubernetes + Argo CD + Loki/Prometheus.',
      'Include a containerized AI/ML Inference or LLM Proxy service with resource monitoring and HPA.'
    ],
    exampleImplementation: `# Standalone Capstone Repository Structure:
├── infra/terraform/       # Provisioning K8s + Network + Storage
├── k8s/argocd/            # Declarative GitOps Application manifests
├── services/api/          # Core Backend / AutoTele Workers
├── services/ai-inference/ # Containerized AI/ML Inference / LLM Proxy
└── .github/workflows/     # Lint + Tests + Trivy + Build -> GHCR`,
    acceptanceCriteria: [
      'Standalone repository with clear C4 architecture diagrams.',
      'Full CI/CD pipeline with Trivy security gates.',
      'Live Kubernetes deployment via GitOps with full Observability.',
      'Containerized AI/ML workload governed by HPA.'
    ],
    definitionOfDone: 'Public standalone repository fully documented with architecture diagrams and live screenshots ready for interviews.',
    commonFailures: [
      'Building the capstone inside the HiveBox repository instead of a separate repo.',
      'Skipping architecture decision records and metrics documentation in README.'
    ],
    whySeparate:
      'In the Dynamic DevOps Roadmap, Module 7 asks: "What is your next project?" — the goal is proving you can engineer a new project in a standalone repo without guided steps, alongside upgrading AutoTele into a production SaaS architecture.',
    autoteleUpgrades: [
      'Redesign AutoTele architecture with clear C4 Model diagrams in its separate repository.',
      'Implement GitHub Actions CI + Hadolint + Trivy + Multi-stage Docker.',
      'Deploy a containerized AI/ML Inference or LLM Proxy service on Kubernetes with Autoscaling and Prometheus.'
    ],
    deliverables: {
      'cap-1': {
        text: 'Define Capstone scope in a new standalone repo + design C4 Architecture Diagram',
        details: 'Create a dedicated repo and draw System Context & Container diagrams',
        hint: 'Build a fresh project or upgrade AutoTele with clean architecture; keep it strictly separate from HiveBox.'
      },
      'cap-2': {
        text: 'Build full CI/CD Pipeline (Lint + Unit/Integration Tests + Trivy + GHCR)',
        details: 'Automate testing, image scanning, and versioned GHCR publishing',
        hint: 'Reuse the quality gates proven in HiveBox (Pylint/Hadolint/Trivy/OIDC).'
      },
      'cap-3': {
        text: 'Run on Kubernetes + Terraform IaC + Argo CD GitOps + Loki/Grafana',
        details: 'Provision infra as code, sync via Argo CD, and aggregate logs & metrics',
        hint: 'Embed Argo CD and Grafana dashboard screenshots inside README for interviews.'
      },
      'cap-4': {
        text: 'Include Containerized AI/ML Workload (Inference/LLM Proxy) with HPA & metrics',
        details: 'Containerize an AI/ML inference service, configure HPA, and monitor in Grafana',
        hint: 'Expose inference_latency_seconds and requests_per_second on a Prometheus dashboard.'
      }
    }
  },
  audit: {
    'cbp-1': {
      title: 'Use Minimal Base Images (Slim / Distroless)',
      whatYouDo: 'Use python:3.9-slim or distroless instead of full OS images to shrink size by ~80% and reduce CVEs.',
      example: `FROM python:3.9-slim  # ~125MB instead of ~950MB`
    },
    'cbp-2': {
      title: 'Multi-stage Builds',
      whatYouDo: 'Separate dependency compilation/building from the lean final runtime image.'
    },
    'cbp-3': {
      title: 'Run as Non-Root USER',
      whatYouDo: 'Create an unprivileged user and run the application process under that UID.'
    },
    'cbp-4': {
      title: 'Comprehensive .dockerignore',
      whatYouDo: 'Exclude .git, .env, __pycache__, and .venv from the Docker build context.'
    },
    'cbp-5': {
      title: 'Ban :latest Tags in Production',
      whatYouDo: 'Pin base and deployment images to explicit version tags or Commit SHAs for reproducibility.'
    },
    'cbp-6': {
      title: 'Order Layers for Optimal Build Caching',
      whatYouDo: 'Copy and install requirements.txt before copying frequently changing application source code.'
    },
    'cbp-7': {
      title: 'Combine RUN Commands, Clean Cache & Pass Hadolint',
      whatYouDo: 'Chain apt commands with cache cleanup in a single layer and lint with Hadolint.'
    },
    'cbp-8': {
      title: 'Handle Shutdown Signals (SIGTERM / Exec Form)',
      whatYouDo: 'Use JSON Exec form in CMD so SIGTERM reaches PID 1 directly for graceful shutdown.'
    },
    'cbp-9': {
      title: 'Define Health & Readiness Checks',
      whatYouDo: 'Specify container HEALTHCHECK and Kubernetes Readiness Probes (/readyz).'
    },
    'cbp-10': {
      title: 'Automated Trivy Vulnerability Scanning in CI',
      whatYouDo: 'Fail the CI build if HIGH or CRITICAL CVEs are found before pushing to GHCR.'
    },
    'cbp-11': {
      title: 'Decouple Runtime Secrets from Image Layers',
      whatYouDo: 'Inject secrets strictly via Environment Variables or Kubernetes Secrets at runtime.',
      example: `# Never bake API keys or secrets into a Dockerfile`
    },
    'cbp-12': {
      title: 'Read-Only Root Filesystem',
      whatYouDo: 'Enable readOnlyRootFilesystem: true in Kubernetes Pod securityContext.'
    },
    'cbp-13': {
      title: 'Stream Logs to stdout/stderr',
      whatYouDo: 'Avoid writing log files inside containers; emit structured logs to stdout for Loki.'
    },
    'cbp-14': {
      title: 'Enforce CPU & Memory Resource Limits',
      whatYouDo: 'Define Requests and Limits to prevent noisy neighbors and unexpected OOMKilled crashes.'
    },
    'cbp-15': {
      title: 'Stateless Architecture & Externalized State',
      whatYouDo: 'Keep app pods stateless and store hot cache in Valkey and durable files in MinIO/S3.'
    }
  }
};
