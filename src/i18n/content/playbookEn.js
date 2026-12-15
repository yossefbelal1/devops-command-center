export const playbookEn = {
  '01': {
    title: 'Bash vs Python',
    stage: 'Stage 1: Automation & Local Scripting',
    whatProblem: 'Automating repetitive system tasks, service health checks, and API interactions without manual work.',
    whenToUse:
      'Use Bash for quick system commands, Linux glue, and container entrypoints; use Python for REST APIs, JSON processing, and building services.',
    whenNotToUse:
      'Never write a 70+ line Bash script parsing complex JSON, and don’t spin up a full Python project just for a simple curl + grep command.',
    howItWorks:
      'Bash interacts directly with the shell and kernel via pipes and exit codes ($?), while Python provides rich data structures and libraries like requests, subprocess, and FastAPI.',
    practicalExample:
      'In HiveBox Phase 2: Python powers the app (v0.0.1 then FastAPI), while a Bash script performs the fast container health check on RHEL VM.',
    alternatives: 'Go (single-binary CLIs like kubectl), PowerShell (Windows environments).',
    tradeOffs:
      'Bash is pre-installed on every server, but error handling and complex data parsing are brittle compared to pytest-tested Python.',
    decisionScenario:
      'You need to fetch readings from 3 openSenseMap sensors, average them, and exclude readings older than 1 hour: choose Python without hesitation.'
  },
  '02': {
    title: 'Docker vs Virtual Machines',
    stage: 'Stage 2: Application Packaging & Runtime Isolation',
    whatProblem: 'Solving "it works on my machine" and isolating application dependencies from the host OS.',
    whenToUse:
      'Use Docker for lightweight microservices and fast second-scale startup; use VMs to isolate full operating systems (like your RHEL VM for Linux labs).',
    whenNotToUse:
      'Don’t run a heavy VM per microservice and waste RAM; don’t expect Docker containers to provide full kernel-level isolation like a VM.',
    howItWorks:
      'VMs boot a full guest OS via a hypervisor, whereas Docker containers share the host kernel and isolate processes using Linux Namespaces and cgroups.',
    practicalExample:
      'You run a RHEL VM as a simulated server host, and inside it run Docker 29.9.3 to isolate HiveBox and AutoTele workers.',
    alternatives: 'Podman (daemonless Docker alternative), Firecracker MicroVMs (serverless isolation).',
    tradeOffs:
      'Containers are 10x faster and leaner, while VMs offer stronger multi-tenant security boundaries.',
    decisionScenario:
      'You want to run FastAPI + Valkey + MinIO quickly on your machine and reproduce the exact environment in CI: choose Docker.'
  },
  '03': {
    title: 'Unit vs Integration vs End-to-End Tests (pytest vs Venom)',
    stage: 'Stage 3: Quality Assurance & Testing',
    whatProblem: 'Catching logic bugs and broken service integrations before code reaches production.',
    whenToUse:
      'Unit (pytest) for isolated function logic with mocks; Integration for FastAPI + Valkey/MinIO wiring; E2E (Venom) for testing the whole system inside Kubernetes.',
    whenNotToUse:
      'Don’t rely solely on slow, flaky E2E tests, and don’t stop at unit tests alone and miss real networking or configuration failures.',
    howItWorks:
      'pytest runs in milliseconds inside GitHub Actions, while Venom sends real HTTP test suites through Ingress to the live Kind cluster.',
    practicalExample:
      'In HiveBox Phase 3 we test /temperature via pytest with mocked openSenseMap, and in Phase 5 we run Venom against the live Kind cluster.',
    alternatives: 'unittest (Python stdlib), Postman/Newman, k6 (load testing).',
    tradeOffs:
      'The testing pyramid balances fast feedback (unit base) with full production realism (Venom E2E peak).',
    decisionScenario:
      'You want to verify that /readyz returns 503 when openSenseMap sensors fail inside the real cluster: use Venom E2E.'
  },
  '04': {
    title: 'SAST vs Image Vulnerability Scanning (SonarQube/Semgrep vs Trivy/Hadolint)',
    stage: 'Stage 4: Shift-Left Security Gates',
    whatProblem: 'Detecting code flaws, leaked secrets, Dockerfile mistakes, and OS packages with known CVEs.',
    whenToUse:
      'SonarQube/Semgrep for Python source code; Hadolint for Dockerfiles; Terrascan for K8s/Terraform YAML; Trivy for scanning the final built container image.',
    whenNotToUse:
      'Never rely on a single scanner — source SAST cannot detect a vulnerable OpenSSL package inside a Debian Slim base image.',
    howItWorks:
      'SAST parses source ASTs before building, while Trivy inspects built image layers and OS/language packages against CVE databases.',
    practicalExample:
      'In HiveBox we wire Pylint + Hadolint (Phase 3), SonarQube + Terrascan (Phase 4), and Trivy CVE gates (Phase 6).',
    alternatives: 'Snyk, Grype (Trivy alternative), Checkov (Terrascan alternative).',
    tradeOffs:
      'Security gates add seconds to CI time in exchange for supply-chain protection and blocking critical CVEs.',
    decisionScenario:
      'A Python image runs cleanly with zero code bugs but ships a critical OS CVE: Trivy catches it, not SonarQube.'
  },
  '05': {
    title: 'GitHub Actions CI vs CD',
    stage: 'Stage 5: Continuous Integration & Delivery Automation',
    whatProblem: 'Separating validation & build (CI) from artifact publishing & deployment (CD).',
    whenToUse:
      'Run CI on every Pull Request (lint + tests + build check); run CD on merge to main or release tags to push versioned images to GHCR and deploy.',
    whenNotToUse:
      'Never push Docker images to a registry or deploy to production from unreviewed commits on feature branches.',
    howItWorks:
      'GitHub Actions triggers isolated runners on pull_request events (CI) vs main/tag/release events (CD).',
    practicalExample:
      'In HiveBox, ci.yml validates code and Dockerfile on PRs, while the CD workflow pushes SemVer-tagged images to GHCR in Phase 4.',
    alternatives: 'GitLab CI, CircleCI, Jenkins (intentionally skipped in favor of GitHub Actions).',
    tradeOffs:
      'Decoupling CI from CD keeps the container registry clean of broken images and speeds up PR feedback.',
    decisionScenario:
      'A developer opens a PR modifying a HiveBox function: run the CI pipeline only without publishing a production image.'
  },
  '06': {
    title: 'Docker Compose vs Kubernetes',
    stage: 'Stage 6: Container Orchestration & Operations',
    whatProblem: 'Managing multi-container networking and ensuring resilience during scaling or node/pod failures.',
    whenToUse:
      'Docker Compose for fast single-host local dev; Kubernetes (Kind/Cloud) when you need self-healing, scaling, Ingress routing, and rolling updates.',
    whenNotToUse:
      'Don’t over-engineer a tiny single-server hobby app with Kubernetes, and don’t run a multi-node zero-downtime production SaaS on plain Compose.',
    howItWorks:
      'Compose manages containers on one Docker Engine; Kubernetes reconciles cluster state across nodes via its Control Plane.',
    practicalExample:
      'AutoTele starts cleanly with Docker on one host, while HiveBox Phase 4 moves to Kind Kubernetes with Ingress-Nginx and HPA.',
    alternatives: 'Docker Swarm (simpler, less ecosystem adoption), HashiCorp Nomad.',
    tradeOffs:
      'Kubernetes delivers high availability and declarative automation at the cost of a steeper operational learning curve.',
    decisionScenario:
      'You need automatic container restarts, path-based Ingress routing, and autoscaling under load: choose Kubernetes.'
  },
  '07': {
    title: 'Liveness vs Readiness Probes',
    stage: 'Stage 7: Kubernetes Reliability & Self-Healing',
    whatProblem: 'How Kubernetes knows whether a Pod is deadlocked (needs restart) vs temporarily unready to serve traffic.',
    whenToUse:
      'Readiness (/readyz) to temporarily pull a Pod from Service traffic until ready; Liveness to restart a container stuck in a deadlock.',
    whenNotToUse:
      'Never couple Liveness Probes to external dependencies (like openSenseMap), or transient internet blips will trigger cascading restart loops!',
    howItWorks:
      'kubelet polls HTTP endpoints periodically; failing Readiness removes the Pod from Service Endpoints, while failing Liveness kills and restarts the container.',
    practicalExample:
      'In HiveBox Phase 5, /readyz acts as the Readiness Probe checking 50%+1 senseBoxes plus Valkey and MinIO freshness.',
    alternatives: 'Startup Probe (for slow-booting workloads like large AI models).',
    tradeOffs:
      'Separating Readiness from Liveness prevents cascading restart storms across the cluster.',
    decisionScenario:
      'MinIO connectivity drops for 2 minutes: Readiness should fail to pause traffic without killing the app container via Liveness.'
  },
  '08': {
    title: 'Valkey vs MinIO',
    stage: 'Stage 8: Caching & Persistent Object Storage',
    whatProblem: 'Accelerating API responses and reducing upstream calls while preserving durable historical snapshots.',
    whenToUse:
      'Valkey (open-source Redis fork) for fast in-memory ephemeral cache (5m TTL); MinIO (S3-compatible) for durable historical files and snapshots.',
    whenNotToUse:
      'Don’t store years of bulky archives in Valkey RAM, and don’t treat MinIO object storage as a sub-millisecond hot cache.',
    howItWorks:
      'Valkey reads/writes in RAM in microseconds; MinIO exposes an S3 API for durable disk-backed object storage.',
    practicalExample:
      'In HiveBox Phase 5, /temperature reads from Valkey first while /store persists periodic snapshots to MinIO.',
    alternatives: 'Redis (original project prior to license change), AWS S3 (in cloud).',
    tradeOffs:
      'Combining both gives sub-millisecond read latency with durable low-cost archival storage.',
    decisionScenario:
      'You want <5ms /temperature responses plus daily historical archives retained for months: use Valkey + MinIO together.'
  },
  '09': {
    title: 'Terraform vs Ansible',
    stage: 'Stage 9: Infrastructure as Code & Configuration',
    whatProblem: 'Eliminating manual cloud/server setup and preventing configuration drift across environments.',
    whenToUse:
      'Terraform for provisioning cloud infrastructure and clusters (VPC, EKS/Kind, S3); Ansible for OS-level hardening and package configuration inside VMs.',
    whenNotToUse:
      'Don’t manage complex cloud VPC state graphs with Ansible, and don’t manage daily mutable OS packages inside live servers with Terraform.',
    howItWorks:
      'Terraform is declarative and tracks state files to plan diffs; Ansible connects agentlessly over SSH to execute idempotent playbooks.',
    practicalExample:
      'In HiveBox Phase 5 we provision the cluster with Terraform IaC; for server maintenance we use Ansible for SSH hardening and RHEL config.',
    alternatives: 'OpenTofu (open-source Terraform fork), Pulumi, Chef/Puppet.',
    tradeOffs:
      'Together they enable reproducible push-button infrastructure provisioning plus standardized OS configuration.',
    decisionScenario:
      'You need to create a Kubernetes Cluster + S3 + VPC on the cloud: choose Terraform.'
  },
  '10': {
    title: 'Helm vs Kustomize',
    stage: 'Stage 10: Kubernetes Packaging & Environment Management',
    whatProblem: 'Avoiding copy-pasted Kubernetes YAML across Dev, Staging, and Production.',
    whenToUse:
      'Helm for packaging apps with templates/releases and installing third-party charts (Argo CD, Prometheus, Loki); Kustomize for template-free per-environment overlays.',
    whenNotToUse:
      'Don’t write convoluted Go templates in Helm just to tweak replica counts between Dev and Prod — Kustomize is far cleaner.',
    howItWorks:
      'Helm renders templates against values.yaml; Kustomize applies declarative patches over standard base YAML.',
    practicalExample:
      'In HiveBox Phase 5 we package the app as a Helm Chart and manage Valkey/MinIO infrastructure overlays with Kustomize.',
    alternatives: 'Jsonnet, CDK8s, Timoni.',
    tradeOffs:
      'They can even be combined (Kustomize patching rendered Helm output) for full packaging and clean environment overlays.',
    decisionScenario:
      'Installing kube-prometheus-stack quickly? Use Helm. Customizing 3 YAML files for Prod? Use Kustomize.'
  },
  '11': {
    title: 'Prometheus vs Grafana Loki',
    stage: 'Stage 11: Observability & Log Aggregation',
    whatProblem: 'Seeing real-time system health and pinpointing the root cause of failures in seconds.',
    whenToUse:
      'Prometheus for numeric time-series metrics (/metrics, RPS, CPU, Latency); Grafana Loki for aggregating and querying text logs.',
    whenNotToUse:
      'Never put unbounded strings or stack traces into Prometheus metric labels (causes high-cardinality memory blowups)!',
    howItWorks:
      'Prometheus scrapes numeric /metrics endpoints; Grafana Agent/Promtail ships stdout logs to Loki; Grafana visualizes both side by side.',
    practicalExample:
      'In HiveBox Phases 4–6, the app exposes /metrics for Prometheus while Grafana Agent ships logs to Loki.',
    alternatives: 'Datadog (commercial SaaS), ELK Stack (heavier memory footprint than Loki).',
    tradeOffs:
      'Loki indexes only labels rather than full text, using far less RAM than Elasticsearch while pairing seamlessly with Prometheus.',
    decisionScenario:
      'A Prometheus panel shows a spike in HTTP 500s — jump straight into Loki logs to inspect the exact Python traceback.'
  },
  '12': {
    title: 'CI Push vs Argo CD Pull-based GitOps',
    stage: 'Stage 12: Continuous Deployment & Production GitOps',
    whatProblem: 'Delivering Kubernetes changes securely while preventing manual configuration drift.',
    whenToUse:
      'CI Push only for quick sandboxes; Argo CD Pull-based GitOps for production and multi-environment delivery.',
    whenNotToUse:
      'Don’t hand cluster-admin kubeconfigs to external CI runners when Pull-based GitOps can keep credentials inside the cluster.',
    howItWorks:
      'Instead of CI pushing manifests outward, Argo CD runs inside the cluster, pulls desired state from Git, and self-heals drift.',
    practicalExample:
      'In HiveBox Phase 6, Argo CD watches the GitOps manifests repo and syncs Dev/Stage/Prod alongside ExternalDNS and Cert-Manager.',
    alternatives: 'Flux CD (Argo CD alternative), Jenkins X.',
    tradeOffs:
      'Argo CD strengthens security and reduces rollback to a simple git revert, at the cost of running the GitOps controller in-cluster.',
    decisionScenario:
      'An engineer runs a manual kubectl edit on production and forgets to document it: Argo CD detects the drift and restores Git state automatically.'
  }
};
