export const quizEnM5toM7 = {
  'module-5': {
    title: 'Module 5: Transform — Finishing the Structure',
    description:
      'Practical quiz on Valkey Cache & MinIO Object Storage, smart `/readyz` logic, Integration Tests vs Venom E2E, Terraform IaC (State, Locking, Modules), and Helm & Kustomize packaging.',
    questions: {
      'q5-1': {
        question:
          'In HiveBox Phase 5, why did we replace calling `openSenseMap` on every `/temperature` request with **Valkey** refreshed on a 5-minute cycle?',
        options: [
          'Because Valkey compiles Python into Go automatically',
          'To store Docker images inside RAM',
          'Because Kubernetes blocks containers from reaching the internet',
          'To slash response latency, avoid upstream API rate limits, and keep serving cached readings during brief upstream blips'
        ],
        hint: 'Benefits of in-memory caching in front of a slowly changing external API.',
        explanation:
          'Valkey (open-source Redis fork) delivers microsecond in-memory reads, shields against openSenseMap rate limits, and boosts resilience.'
      },
      'q5-2': {
        question:
          'Why use **MinIO** inside local development and Kubernetes instead of saving historical snapshots to container disk or paying for cloud SaaS during dev?',
        options: [
          'Because it scans container images for CVEs',
          'Because it is a relational SQL database supporting JOINs',
          'Because MinIO exposes an open-source S3-compatible API runnable locally in K8s with the exact same `boto3` SDK code used for AWS S3 later',
          'Because it replaces cluster DNS'
        ],
        hint: 'Dev/Prod Parity with standard S3 object storage.',
        explanation:
          'MinIO speaks the AWS S3 protocol, letting you build and test object storage logic locally with `boto3` and switch to cloud S3 without code changes.'
      },
      'q5-3': {
        question:
          'Per HiveBox specs, when MUST `/readyz` return 503 Service Unavailable even if the FastAPI process is alive?',
        options: [
          'When fewer than 50% + 1 of sensors are reachable OR Valkey/MinIO data is older than 2 cycles (10 minutes), making the service unready for reliable traffic',
          'When all sensors are healthy and Valkey was updated 1 minute ago',
          'Whenever a client calls `/version`',
          'Every time Prometheus scrapes `/metrics`'
        ],
        hint: 'Readiness asks: "Can this Pod serve fresh, reliable data to users right now?"',
        explanation:
          'Smart `/readyz` checks sensor quorum (50%+1) and cache/object-store freshness (<2 cycles), pulling stale Pods out of Service traffic cleanly.'
      },
      'q5-4': {
        question:
          'A developer put Valkey and MinIO connectivity checks inside `livenessProbe` instead of `readinessProbe`. What happens if Valkey blips for 30 seconds?',
        options: [
          'Response latency improves automatically',
          'All app Pods enter a cascading restart storm instead of simply pausing Service traffic until Valkey recovers',
          'Kubernetes upgrades Valkey automatically',
          'Nothing happens because Kubernetes ignores `livenessProbe`'
        ],
        hint: 'Does restarting the app Pod fix an external Valkey outage?',
        explanation:
          'External dependency checks belong in `readinessProbe`, never `livenessProbe`—restarting healthy app Pods won’t fix Valkey and causes cascading restart loops.'
      },
      'q5-5': {
        question:
          'What is the practical difference between `pytest` Integration Tests and **Venom E2E** tests on a live Kind cluster?',
        options: [
          'No difference; both replace `pylint`',
          'Venom only lints Dockerfiles before build',
          'Integration tests run only in production',
          'Integration tests verify component wiring (FastAPI + Valkey/MinIO), while Venom E2E tests the entire deployed system externally through Ingress, networking, and live pods'
        ],
        hint: 'Compare component integration vs full black-box End-to-End cluster testing.',
        explanation:
          'Integration tests validate module/service wiring, whereas Venom executes real HTTP/CLI suites against the live Ingress-to-storage Kind stack.'
      },
      'q5-6': {
        question:
          'Running `terraform init` generates `.terraform.lock.hcl`. What does this file do and why commit it to Git?',
        options: [
          'Pins exact provider versions and cryptographic hashes so every engineer and CI runner uses identical providers',
          'Stores database passwords in plaintext',
          'Locks GitHub repositories against pushes',
          'Contains the live cloud resource state'
        ],
        hint: 'Analogous to `package-lock.json` for Terraform providers.',
        explanation:
          '`.terraform.lock.hcl` guarantees deterministic provider selection across local machines and CI/CD pipelines, so it belongs in version control.'
      },
      'q5-7': {
        question:
          'Why is committing `terraform.tfstate` to Git a severe mistake in production projects, and what is the proper alternative?',
        options: [
          'Terraform refuses `terraform plan` if a local state file exists',
          'State files always exceed 100GB',
          'State files can contain plaintext secrets and cause team conflicts; use an encrypted Remote Backend (e.g. S3) with State Locking',
          'GitHub deletes `.tfstate` files automatically'
        ],
        hint: 'Think about Secrets in state and concurrent team collaboration.',
        explanation:
          'Terraform state may store sensitive outputs/credentials in plaintext and lacks concurrency safety in Git; an encrypted Remote Backend with locking solves both.'
      },
      'q5-8': {
        question:
          'Two engineers run `terraform apply` simultaneously on the same environment. What mechanism prevents State Corruption and resource races?',
        options: [
          'Using `locals` instead of `variables`',
          'Renaming `main.tf` mid-run',
          'Running `terraform fmt` before apply',
          'Remote Backend State Locking, which blocks concurrent state-mutating runs until the active lock releases'
        ],
        hint: 'Prevents concurrent writes to the same state object.',
        explanation:
          'State Locking acquires an exclusive lock during `apply`/`destroy`, rejecting overlapping runs immediately to protect state integrity.'
      },
      'q5-9': {
        question:
          'A teammate manually edited a Security Group rule in the AWS Console. When you run `terraform plan` later, what does Terraform do?',
        options: [
          'Notices nothing because Terraform never reads live cloud state',
          'Detects Configuration Drift during refresh and proposes restoring the resource to match the `.tf` code',
          'Deletes the entire VPC without warning',
          'Automatically rewrites `.tf` files to match the manual console change'
        ],
        hint: 'Terraform reconciles `.tf` code, state file, and live cloud API during refresh.',
        explanation:
          'During `plan` refresh, Terraform detects drift between live cloud attributes and desired HCL code, generating a plan to converge back.'
      },
      'q5-10': {
        question:
          'You manage `dev`, `staging`, and `prod` with identical VPC and Kubernetes layouts differing only in sizing. How do you avoid copy-pasting hundreds of Terraform lines?',
        options: [
          'Drop `dev` and `staging` and work directly on `prod`',
          'Put all environments into one giant `main.tf` with random names',
          'Create reusable Terraform Modules parameterized via `variables` / `.tfvars`',
          'Run `sed` search-and-replace before every apply'
        ],
        hint: 'Apply DRY (Don’t Repeat Yourself) in IaC.',
        explanation:
          'Terraform Modules encapsulate reusable infrastructure patterns invoked cleanly per environment with input variables.'
      },
      'q5-11': {
        question:
          'In HiveBox Phase 5, when is **Helm** preferred over **Kustomize** (or how do they complement each other)?',
        options: [
          'Helm excels at templating, packaging, and versioned releases/rollbacks, while Kustomize excels at template-free per-environment YAML overlays',
          'Kustomize provisions AWS S3 while Helm manages SQL databases',
          'Helm does not support variables while Kustomize uses Go templates',
          'Kustomize requires running a Tiller server in the cluster'
        ],
        hint: 'Helm = Package Manager & Templating; Kustomize = Template-free Overlays.',
        explanation:
          'Helm manages parameterized app charts and release history, while Kustomize patches clean base YAML per environment—and both can even be chained.'
      },
      'q5-12': {
        question:
          'You deployed a broken Helm upgrade for release `hivebox`. Which command rolls back immediately to the previous healthy revision?',
        options: [
          'helm delete hivebox --purge',
          'kubectl delete namespace default',
          'helm rollback hivebox <revision>',
          'helm init --force'
        ],
        hint: 'Helm tracks release revisions inside namespace Secrets.',
        explanation:
          '`helm rollback hivebox <revision>` (or omitting revision for the prior one) restores the previous release manifest cleanly.'
      },
      'q5-13': {
        question:
          'You have a shared `base/` directory for Valkey and MinIO and only want `replicas: 3` and a custom image tag in `prod` without duplicating YAML. How does Kustomize handle this?',
        options: [
          'Run `helm template` inside `Dockerfile`',
          'Duplicate the entire `base/` folder manually',
          'Write `if/else` blocks inside raw `Deployment.yaml`',
          'Create `overlays/prod/kustomization.yaml` referencing `../../base` with patches and an `images` transformer'
        ],
        hint: 'Base + Overlays pattern in `kustomization.yaml`.',
        explanation:
          'Kustomize composes `base/` with environment-specific patches and `replicas`/`images` transformers inside `overlays/<env>/kustomization.yaml`.'
      },
      'q5-14': {
        question:
          'How do you protect a production database or S3 Bucket in Terraform against accidental deletion from `terraform destroy` or a renamed resource?',
        options: [
          'Add `lifecycle { prevent_destroy = true }` on the critical resource alongside strict CI production permissions',
          'Only leave a comment in Git',
          'Rename the file extension to `.txt`',
          'Remove the provider block'
        ],
        hint: 'A built-in `lifecycle` meta-argument guards critical resources.',
        explanation:
          '`lifecycle { prevent_destroy = true }` forces Terraform to error out during planning if any change would destroy the resource.'
      },
      'q5-15': {
        question:
          'Before deploying a Helm Chart to a live cluster, which two commands validate chart syntax and render final Kubernetes YAML locally without touching the cluster?',
        options: [
          'helm uninstall and helm repo remove',
          'helm lint and helm template',
          'kubectl exec and kubectl logs',
          'terraform taint and terraform import'
        ],
        hint: 'One checks chart structure/values; the other outputs rendered YAML locally.',
        explanation:
          '`helm lint` catches chart/schema errors and `helm template` renders manifests locally so CI tools like Terrascan or Kyverno can scan them.'
      }
    }
  },
  'module-6': {
    title: 'Module 6: Optimize — Keep Improving',
    description:
      'Advanced quiz on DevSecOps & Supply Chain Security, Trivy CVE gates, SonarQube/Semgrep vs Terrascan, Kyverno policies, Grafana Loki logging, and GitOps with Argo CD, ExternalDNS & Cert-Manager.',
    questions: {
      'q6-1': {
        question:
          'A critical Zero-Day vulnerability drops in a popular Python library. How does an **SBOM (Software Bill of Materials)** help pinpoint affected services immediately?',
        options: [
          'Speeds up `pip` downloads from the internet',
          'Accurately catalogs every package, OS library, and version inside each built image for instant querying without manual source inspection',
          'Automatically patches source code without review',
          'Blocks DNS traffic for all users'
        ],
        hint: 'An SBOM is like an exact ingredient label for every build artifact.',
        explanation:
          'SBOM formats (SPDX/CycloneDX) list every dependency inside an artifact so tools like Trivy can match new CVEs against deployed images in seconds.'
      },
      'q6-2': {
        question:
          'In CI, you want **Trivy** to fail the build only on fixable `CRITICAL` or `HIGH` CVEs without breaking builds for unpatched upstream vulnerabilities. Which flags fit?',
        options: [
          'docker inspect <image> | grep CVE',
          'trivy image --severity LOW --exit-code 0 <image>',
          'trivy fs --skip-files "*" .',
          'trivy image --severity CRITICAL,HIGH --ignore-unfixed --exit-code 1 <image>'
        ],
        hint: 'Filter severity, ignore unfixed CVEs, and return non-zero exit code 1.',
        explanation:
          '`--severity CRITICAL,HIGH --ignore-unfixed --exit-code 1` blocks actionable severe vulnerabilities while eliminating unactionable noise.'
      },
      'q6-3': {
        question:
          'In HiveBox, what are the complementary roles of **SonarQube / Semgrep** vs **Terrascan** in the CI pipeline?',
        options: [
          'SonarQube/Semgrep perform SAST on application source code (Python), while Terrascan scans IaC manifests (Kubernetes/Terraform/Dockerfile) for security misconfigurations',
          'Both only measure browser memory usage',
          'Terrascan scans Python while SonarQube manages TLS certificates',
          'SonarQube builds Docker containers while Semgrep deletes databases'
        ],
        hint: 'Distinguish application SAST from IaC misconfiguration scanning.',
        explanation:
          'SAST catches code logic and injection flaws; IaC scanners catch insecure infra defaults like `privileged: true` or open ports.'
      },
      'q6-4': {
        question:
          'You want a cluster-wide Kubernetes guard that rejects any Pod missing `resources.limits`, using `:latest`, or running as `root`—even if applied manually outside CI. How does **Kyverno** enforce this?',
        options: [
          'Replaces `kube-apiserver` entirely',
          'Acts as a web browser for Grafana dashboards',
          'Runs as a Kubernetes Admission Controller validating/mutating resources at creation time (`Enforce` or `Audit`) using native YAML policies',
          'Builds Docker images instead of GitHub Actions'
        ],
        hint: 'Policy-as-Code at the Kubernetes Admission gate.',
        explanation:
          'Kyverno evaluates `ClusterPolicy` rules inside the admission path, blocking or auditing non-compliant manifests before `etcd` persistence.'
      },
      'q6-5': {
        question:
          'What is the practical value of enabling **Dependabot** in the HiveBox GitHub repository?',
        options: [
          'Eliminates the need for `pytest` tests',
          'Runs Kind clusters free forever on GitHub servers',
          'Converts FastAPI code into JavaScript',
          'Automatically opens Pull Requests to update Python packages, GitHub Actions, and base images when security patches or newer versions ship'
        ],
        hint: 'Automated dependency hygiene via tested Pull Requests.',
        explanation:
          'Dependabot watches `requirements.txt`, `Dockerfile`, and workflows, opening automated PRs that run right through your CI gates.'
      },
      'q6-6': {
        question:
          'How does **Grafana Loki** differ from Elasticsearch (ELK) for Kubernetes log aggregation?',
        options: [
          'Loki cannot search log text at all',
          'Loki indexes only metadata labels (`namespace`, `pod`, `app`) and stores compressed log chunks in Object Storage instead of full-text indexing, slashing RAM and cost',
          'Loki runs only on Windows',
          'Loki stores all logs directly inside `etcd`'
        ],
        hint: 'Loki’s motto: "Like Prometheus, but for logs."',
        explanation:
          'Indexing only Prometheus-style labels rather than full-text inverted indexes makes Loki dramatically lighter and cheaper to operate.'
      },
      'q6-7': {
        question:
          'In Kubernetes, why is a log collector (Promtail or Grafana Alloy) typically deployed as a **DaemonSet**?',
        options: [
          'To turn a DaemonSet into an external LoadBalancer',
          'Because Kubernetes only allows one Pod per cluster',
          'To ensure one collector Pod runs on every Node, tailing `/var/log/pods` locally and shipping logs with K8s metadata to Loki',
          'To stop containers from writing to `stdout`'
        ],
        hint: 'Container log files live on each Node’s local disk.',
        explanation:
          'A `DaemonSet` places one agent on every node to collect local container logs and enrich them with Pod/Namespace labels.'
      },
      'q6-8': {
        question:
          'What is the primary security and operational advantage of **Argo CD (Pull-based GitOps)** over Push-based CI (`kubectl apply` from GitHub Actions)?',
        options: [
          'GitHub Actions never needs cluster admin kubeconfigs; Argo CD runs inside the cluster, pulls desired state from Git, and continuously self-heals drift',
          'Push-based is faster because code is emailed',
          'Argo CD removes the need for Git repositories',
          'Argo CD builds Docker images instead of GitHub Actions'
        ],
        hint: 'Where do cluster credentials reside, and how is manual drift handled?',
        explanation:
          'Pull-based GitOps keeps cluster credentials inside the cluster and continuously reconciles live state against Git.'
      },
      'q6-9': {
        question:
          'You set `automated: { prune: true, selfHeal: true }` on an Argo CD Application. What happens if someone runs a manual `kubectl scale` vs deleting a Service file from the GitOps repo?',
        options: [
          'Argo CD ignores both until reinstalled',
          '`prune` restarts the cluster and `selfHeal` deletes the Git repo',
          '`selfHeal` reverts the manual replica change back to Git state, and `prune` deletes the removed Service from the cluster',
          'Argo CD deletes all Namespaces'
        ],
        hint: 'Self-Heal corrects manual in-cluster drift; Prune cleans up resources removed from Git.',
        explanation:
          '`selfHeal: true` overrides unauthorized manual cluster edits, while `prune: true` removes orphaned cluster objects deleted from Git.'
      },
      'q6-10': {
        question:
          'Why is separating the application source repo from the GitOps manifests repo (or using path filters) a best practice?',
        options: [
          'GitHub allows only one branch per repo',
          'Argo CD refuses YAML if `.py` files exist in the same account',
          'To increase GitHub storage usage',
          'So updating an image tag in manifests does not trigger endless Docker rebuilds, while cleanly separating developer vs deployment permissions and audit history'
        ],
        hint: 'Avoid infinite CI loops and separate audit trails & permissions.',
        explanation:
          'Separating repos (or isolating paths) prevents CI trigger loops and provides clear deployment auditability and RBAC boundaries.'
      },
      'q6-11': {
        question:
          'What problem does **ExternalDNS** solve when exposing multiple Kubernetes Ingress or Service resources?',
        options: [
          'Watches Kubernetes Ingress/Service resources and automatically creates/updates DNS records (Route53, Cloudflare, etc.) without manual entries',
          'Builds Docker images on every commit',
          'Encrypts Kubernetes node disks',
          'Replaces `kube-proxy` on worker nodes'
        ],
        hint: 'Automating DNS record sync with LoadBalancer/Ingress hostnames.',
        explanation:
          'ExternalDNS keeps external DNS providers automatically synchronized with Ingress/Service hostnames and IPs.'
      },
      'q6-12': {
        question:
          'To automate HTTPS certificates on Kubernetes using **Cert-Manager** and **Let’s Encrypt**, which resource defines the ACME issuer and challenge mechanism (HTTP-01 / DNS-01)?',
        options: [
          'HorizontalPodAutoscaler',
          'ClusterIssuer (or Issuer) referenced by Ingress annotations to automatically provision Certificate and TLS Secret objects',
          'PersistentVolumeClaim',
          'ConfigMap in `kube-public`'
        ],
        hint: 'The Issuer represents the CA; Ingress triggers TLS Secret creation.',
        explanation:
          'Cert-Manager uses `ClusterIssuer`/`Issuer` to complete ACME challenges, store the signed certificate in a Kubernetes TLS Secret, and auto-renew before expiry.'
      },
      'q6-13': {
        question:
          'By default in Kubernetes, can a Pod in namespace `default` connect to a database in namespace `data`? How do you enforce Zero Trust?',
        options: [
          'Put a password inside `Ingress.yaml`',
          'No, Kubernetes blocks all Pod-to-Pod traffic by default',
          'Run `chmod 700` on the Service file',
          'Yes, Kubernetes networking is open by default; apply `NetworkPolicy` (default-deny plus explicit label/port allow rules)'
        ],
        hint: 'Default Kubernetes networking is flat/open unless NetworkPolicies restrict it.',
        explanation:
          'Kubernetes allows all Pod communication unless restricted by `NetworkPolicy` (enforced by CNIs like Calico/Cilium) at L3/L4.'
      },
      'q6-14': {
        question:
          'In GitOps, why must you NEVER commit plain Kubernetes `Secret` manifests (Base64-encoded) to a public Git repo, and what are safe alternatives?',
        options: [
          'Argo CD deletes any file named `secret.yaml`',
          'Kubernetes cannot decode Base64',
          'Base64 is trivial encoding, not encryption; use External Secrets Operator (Vault/AWS Secrets Manager), Sealed Secrets, or SOPS',
          'Base64 inflates file sizes 100x'
        ],
        hint: '`echo "..." | base64 -d` decodes plain Kubernetes Secrets in one second.',
        explanation:
          'Base64 offers zero confidentiality. Safe GitOps workflows use External Secrets Operator or encrypted-at-rest Sealed Secrets / SOPS.'
      },
      'q6-15': {
        question:
          'What is the security impact of setting `readOnlyRootFilesystem: true` and `allowPrivilegeEscalation: false` in a container’s `securityContext`?',
        options: [
          'Prevents the app or an attacker from modifying system binaries or escalating privileges, restricting necessary temp writes to an explicit `emptyDir` volume',
          'Blocks reading environment variables',
          'Disables HTTP GET requests',
          'Deletes `kubectl logs` output'
        ],
        hint: 'Runtime container hardening.',
        explanation:
          'An immutable root filesystem plus blocking privilege escalation severely hampers post-exploitation persistence inside a compromised Pod.'
      }
    }
  },
  'module-7': {
    title: 'Module 7: Capstone Project & Career Readiness',
    description:
      'Interview-level comprehensive quiz: End-to-End architecture, SRE principles (SLI/SLO/SLA/Error Budgets, Incident Management, Post-mortems), System Design trade-offs, containerized AI/ML & LLM serving, and CV/interview scenarios.',
    questions: {
      'q7-1': {
        question:
          'Which statement accurately defines the relationship between **SLI**, **SLO**, and **SLA** in Site Reliability Engineering (SRE)?',
        options: [
          'SLO must always be 100% or the team fails',
          'SLA is the live Prometheus metric and SLI is the legal contract',
          'SLI is the measured indicator (e.g. success rate), SLO is the internal reliability target (e.g. 99.9%), and SLA is the external customer contract with penalties at a looser threshold',
          'All three terms are identical synonyms'
        ],
        hint: 'Indicator (measurement) → Objective (internal goal) → Agreement (external contract).',
        explanation:
          'SLIs quantify service behavior, SLOs set internal targets driving Error Budgets, and SLAs define external legal commitments with commercial consequences.'
      },
      'q7-2': {
        question:
          'Your service has a 99.9% monthly availability SLO (~43 minutes Error Budget). By day 20, unstable releases have consumed 100% of the Error Budget. Under SRE methodology, what should happen?',
        options: [
          'Raise the SLO to 100% immediately so developers work harder',
          'Fire the on-call engineer',
          'Disable monitoring for the rest of the month',
          'Freeze new feature launches and redirect engineering effort toward reliability, testing, and automated recovery until the Error Budget recovers'
        ],
        hint: 'Error Budgets objectively balance feature velocity vs production stability.',
        explanation:
          'Exhausting the Error Budget triggers a feature freeze so the team prioritizes stability, test coverage, and rollback safety before risking an SLA breach.'
      },
      'q7-3': {
        question:
          'During a SEV-1 production outage, 6 engineers are restarting different services in the same Slack channel without coordination. How does the **Incident Commander (IC)** restore order?',
        options: [
          'Write the hotfix personally and mute the channel',
          'Coordinate the response, assign clear roles (Operations/Comms), make decisive calls, and prevent conflicting actions until recovery',
          'Wait until the outage resolves and update their CV',
          'Blame the cloud provider and close the ticket'
        ],
        hint: 'Command and coordination vs doing every task yourself.',
        explanation:
          'The IC owns overall incident coordination and role delegation (Ops, Comms) to minimize MTTR and avoid conflicting remediation steps.'
      },
      'q7-4': {
        question:
          'An on-call engineer receives 80 midnight pages because CPU briefly hit 75% for 30 seconds before recovering with zero user impact. How should alerting policy be fixed?',
        options: [
          'Mute all phone alerts at night',
          'Lower the CPU threshold to 30% for even more alerts',
          'Alert on user-facing symptoms or SLO burn rate (symptom-based / actionable alerts) and demote transient resource spikes to dashboards/tickets',
          'Hire 10 engineers to read noisy alerts'
        ],
        hint: 'Every alert that wakes a human should be urgent and actionable.',
        explanation:
          'Reducing alert fatigue means paging on real user symptoms (5xx, latency, SLO burn rate) rather than noisy, self-recovering CPU blips.'
      },
      'q7-5': {
        question:
          'In an end-to-end Capstone architecture, what is the accurate change flow from developer commit to a live user request?',
        options: [
          'Git Push → CI (Lint, Unit/Integration Tests, SAST, Build Image, Trivy Scan, Push Registry) → GitOps Repo Update → Argo CD Sync to K8s → User request via DNS/TLS Ingress to healthy `/readyz` Pod',
          'SSH directly to server → delete tests → open port 22 to 0.0.0.0/0',
          'Argo CD builds code first → developer commits → run Hadolint',
          'Terraform sends user HTTP traffic straight to Valkey'
        ],
        hint: 'Trace CI → Artifact → CD/GitOps → Live runtime request path.',
        explanation:
          'Clean separation runs CI verification and artifact publishing first, declarative GitOps sync via Argo CD second, and TLS/Ingress/Probe-protected runtime serving third.'
      },
      'q7-6': {
        question:
          'You are releasing a high-risk payment service update and want only 5% of users routed to it initially while watching error metrics, without doubling full cluster capacity for a month. Which strategy fits best?',
        options: [
          'Recreate Deployment (kill all old Pods before starting new ones)',
          'Blue-Green running 200% fixed capacity for a month unmonitored',
          'Canary Release with automated metric checks and instant rollback',
          'Shut down the Load Balancer during deploy'
        ],
        hint: 'Gradually shift a small slice of live traffic to validate behavior.',
        explanation:
          'Canary deployments limit blast radius to a small traffic percentage (e.g. 5%), enabling metric-driven promotion or instant rollback without 2x permanent overhead.'
      },
      'q7-7': {
        question:
          'A 3-engineer startup is comparing self-hosting replicated PostgreSQL with backups inside Kubernetes vs using a managed service like AWS RDS. What is the key engineering consideration?',
        options: [
          'Self-hosting everything manually is always easier',
          'Kubernetes cannot connect to external databases',
          'AWS RDS does not support TLS encryption',
          'Managed services cut operational toil and data-loss risk so small teams focus on product; self-hosting is only justified by strict cost, compliance, or custom control constraints'
        ],
        hint: 'Weigh hidden operational toil against direct cloud billing.',
        explanation:
          'Operating stateful HA databases with PITR backups demands significant SRE effort; small teams usually gain reliability and velocity from managed databases.'
      },
      'q7-8': {
        question:
          'You deploy an AI/ML Inference container on Kubernetes whose 6GB model weights cause `livenessProbe` failures and bloated Docker images. What is the right design?',
        options: [
          'Separate model weights from the code image (via InitContainer or shared Volume/S3-MinIO), configure a `startupProbe` for load time, and set accurate GPU/CPU/Memory limits',
          'Bake the 6GB weights into the Docker image with `initialDelaySeconds: 5`',
          'Remove probes and reload the 6GB model on every HTTP request',
          'Run as `root` with unlimited memory'
        ],
        hint: 'Separate large weights from code images and protect slow model loading from premature kills.',
        explanation:
          'Decoupling multi-GB weights into Volumes/Object Storage keeps images agile, while `startupProbe` prevents `livenessProbe` from killing the Pod while loading weights.'
      },
      'q7-9': {
        question:
          'When autoscaling an LLM Inference API in Kubernetes with Prometheus, why is `CPU Utilization` alone insufficient for HPA, and which metrics are better?',
        options: [
          'Prometheus cannot scrape Python apps',
          'LLM workloads bottleneck on GPU VRAM/utilization, KV-cache, queue depth, and TTFT (Time To First Token), so custom/external metrics (e.g. KEDA + Prometheus) scale accurately',
          'CPU always stays at 100% even with zero traffic',
          'Kubernetes HPA only works on SQL databases'
        ],
        hint: 'LLM bottlenecks differ from typical CPU-bound CRUD APIs.',
        explanation:
          'LLM inference is commonly GPU-memory or queue-bound; scaling on request queue depth, TTFT, or GPU metrics via KEDA/Prometheus avoids sluggish scaling.'
      },
      'q7-10': {
        question:
          'Cloud Kubernetes bills spiked despite low traffic because developers set `requests: 4Gi` on tiny services using only 150Mi. How do you fix this waste?',
        options: [
          'Shut down the cluster during business hours',
          'Delete all `requests` and `limits` in production',
          'Merge all microservices into one huge Pod',
          'Audit actual usage (Prometheus/VPA), enforce `LimitRange` & `ResourceQuota` per Namespace, and rightsize Pod requests'
        ],
        hint: 'Cluster Autoscaler provisions nodes based on `requests`, not actual usage.',
        explanation:
          'Over-provisioned `requests` strand capacity and spin up unnecessary nodes; rightsizing via telemetry plus Namespace quotas keeps costs controlled.'
      },
      'q7-11': {
        question:
          'In a technical interview you are asked: "Users get `502 Bad Gateway` from Ingress-Nginx on `/api/temperature`. How do you troubleshoot systematically?" What is the sharpest sequence?',
        options: [
          'Restart your laptop and switch browsers',
          'Delete the Cert-Manager TLS certificate immediately',
          'Check Service Endpoints (`kubectl get endpoints`), Pod readiness & `/readyz` (`describe pod`), `targetPort` alignment, then inspect Pod and Ingress Controller logs',
          'Increase AWS S3 bucket size'
        ],
        hint: '`502` means the reverse proxy could not get a valid response from its upstream backend.',
        explanation:
          'Tracing top-down (`Ingress` → `Service/Endpoints` → `Pod Readiness/Port` → `App Logs`) quickly isolates unready Pods, mismatched ports, or app crashes.'
      },
      'q7-12': {
        question:
          'On an ATS-friendly CV for HiveBox or AutoTele, which bullet point carries the strongest technical signal for hiring managers?',
        options: [
          '"Engineered a FastAPI microservice & Multi-stage non-root Docker image with GitHub Actions CI/CD (pytest, Hadolint, Trivy), Argo CD GitOps on Kubernetes, and Prometheus/Loki observability."',
          '"Worked with Docker, Kubernetes, and CI/CD in a training project."',
          '"Wrote all files quickly and saved them on my desktop."',
          '"Know 100% of all DevOps tools."'
        ],
        hint: 'Replace vague tool lists with concrete engineering context, quality gates, and outcomes.',
        explanation:
          'Specificity—naming concrete practices (non-root, Trivy, GitOps, observability) and system scope—boosts ATS matching and sparks strong technical discussions.'
      },
      'q7-13': {
        question:
          'Regarding **AutoTele** (multiple workers + PostgreSQL + Docker), an interviewer asks: "What happens if a worker retries and processes the same job twice?" Which principle protects data integrity?',
        options: [
          'Wipe the database on every failed attempt',
          'Idempotency: designing operations with idempotency keys/unique DB constraints so re-deliveries never create duplicate side effects',
          'Disable worker retries on all network errors',
          'Run a single worker and disable concurrency'
        ],
        hint: 'Under at-least-once delivery, duplicate message delivery will happen.',
        explanation:
          'Distributed queues deliver at-least-once; enforcing idempotency via idempotency keys and database constraints prevents duplicate actions or corrupted balances.'
      },
      'q7-14': {
        question:
          'After resolving a production outage, what are the mandatory outputs of a professional Post-mortem that genuinely closes the incident?',
        options: [
          'Delete Grafana Loki logs from the incident day',
          'Write one line: "Fixed" and close the chat',
          'Email the responsible developer’s name to executives',
          'Timeline summary, user impact, root causes (5 Whys), what went well/poorly, and tracked Action Items with owners and due dates'
        ],
        hint: 'Turn operational pain into concrete, tracked systemic improvements.',
        explanation:
          'A blameless post-mortem documents objective facts, identifies systemic root causes, and assigns owned action items to prevent recurrence.'
      },
      'q7-15': {
        question:
          'At the end of an interview, the team lead asks: "When would you reject adding Kubernetes or microservices to a new project and pick a simpler architecture?" Which answer shows engineering maturity?',
        options: [
          'When team size, traffic, and domain complexity do not justify K8s/distributed operational overhead—a Modular Monolith or simpler managed containers ships faster and more reliably until scale demands more',
          'Never; Kubernetes is mandatory even for a static one-page site',
          'When the dashboard lacks pretty icons',
          'Because Kubernetes cannot run databases or networking'
        ],
        hint: 'Good engineering avoids Resume-Driven Development and matches complexity to real needs.',
        explanation:
          'Senior-mindset engineers balance operational complexity against team size and scale, choosing the simplest architecture that reliably satisfies current and near-term goals.'
      }
    }
  }
};
