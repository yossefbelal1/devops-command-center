export const roadmapEn = {
  meta: {
    studentName: 'Youssef Belal (yossefbelal1)',
    location: 'Damietta, Egypt',
    pace: '7.5 hours/week (1.5h × 5 days = ~32.5h/month)',
    timelineRange: 'Dec 2026 – Jul 2027 (~7.9 months)',
    portfolioRepos: {
      Hivebox: {
        desc: 'Primary Dynamic DevOps Roadmap project (Iterative MVP on a single repository)'
      },
      AutoTele: {
        desc: 'Telegram Ad-Exchange SaaS platform (Python asyncio, Telethon, Multiple Workers, PostgreSQL, Docker)'
      }
    }
  },
  bonusTrack: {
    title: 'Post-Roadmap / Bonus Track (Locked until Core Modules 1–7 are completed)',
    description:
      'Advanced courses saved in your KodeKloud library. Do not open them or get distracted before closing Modules 1–7 and delivering HiveBox completely.'
  },
  modules: {
    'module-1': {
      badge: 'Foundations',
      title: 'Welcome to the DevOps World',
      subtitle: 'SDLC, Agile vs DevOps vs DevSecOps, Shift-Left Security, 12-Factor App Intro + HiveBox Phase 1.',
      monthRange: 'Previously Completed',
      sections: ['Foundational Concepts', 'Assessment & Project']
    },
    'module-2': {
      badge: 'DevOps Core',
      title: 'Basics — DevOps Core',
      subtitle: 'Linux, Git & Docker Core done — Current focus on the 6 Python DevOps libraries, KodeKloud labs, Bash & HiveBox Phase 2.',
      monthRange: 'December 2026 (Month 1)',
      sections: [
        'Completed Basics (Linux, Git, Docker Core, CS50P Theory)',
        'Current Focus (Python DevOps Tools, Bash Labs, HiveBox Phase 2)'
      ]
    },
    'module-3': {
      badge: 'Jan 2027 • Month 2',
      title: 'Start — Laying the Foundation',
      subtitle: 'Modularity, pytest unit testing, Docker Best Practices (Multi-stage, Non-root, Hadolint) & GitHub Actions CI + OpenSSF.',
      monthRange: 'January 2027 (Month 2)',
      sections: ['Code Quality & Testing', 'Docker Best Practices & GitHub Actions CI']
    },
    'module-4': {
      badge: 'Feb – Mar 2027 • 2 Months',
      title: 'Expand — Constructing a Shell',
      subtitle: '12-Factor App, Kubernetes (Kind + Ingress-Nginx), Prometheus & Grafana, AWS Core, System Design Part 2 & HiveBox Phase 4.',
      monthRange: 'February – March 2027 (Months 3 & 4)',
      sections: [
        '12-Factor, Nginx HTTP Routing Bridge & Kubernetes Core',
        'Observability, System Design (Pre-Cloud), AWS Core & Manual Provisioning',
        'HiveBox Phase 4 Delivery'
      ]
    },
    'module-5': {
      badge: 'Apr 2027 • Month 5',
      title: 'Transform — Finishing the Structure',
      subtitle: 'Valkey Cache, MinIO Storage, Venom E2E Tests, Terraform IaC & Helm & Kustomize + HiveBox Phase 5.',
      monthRange: 'April 2027 (Month 5)',
      sections: ['Caching, Storage & Packaging', 'Terraform IaC & Venom E2E']
    },
    'module-6': {
      badge: 'May 2027 • Job Prep Launch',
      title: 'Optimize — Keep Improving',
      subtitle: 'DevSecOps (Trivy, KCSA, Kyverno), Grafana Loki logs & GitOps via Argo CD + ExternalDNS/Cert-Manager + HiveBox Phase 6.',
      monthRange: 'May 2027 (Month 6)',
      sections: ['Supply Chain Security & Loki Logs', 'GitOps via Argo CD & Phase 6']
    },
    'module-7': {
      badge: 'Jun – Jul 2027 • Market Ready',
      title: 'Capstone Project & Career Readiness',
      subtitle: 'Standalone Capstone Project + SRE & Mock Interviews + ATS-friendly CV + unlocking the Bonus AI Infra Track.',
      monthRange: 'June – July 2027 (Months 7 & 8)',
      sections: ['Standalone Capstone & SRE', 'CV, Interviews & Market Readiness']
    }
  },
  topics: {
    'm1-1': {
      title: 'Software Development Lifecycle (SDLC), DevOps Culture & 12-Factor Intro',
      objectives: [
        'Understand the 7 SDLC stages: Plan, Code, Build, Test, Deploy, Operate, Monitor.',
        'Distinguish Agile, DevOps, DevSecOps, and Shift-Left Security in practice.',
        'Master the 3 DevOps pillars (Culture, Automation, Measurement) and 12-Factor App basics.'
      ],
      bestPractices: [
        'Apply Shift-Left by integrating tests and security checks at code/PR time rather than post-deploy.',
        'Tie each SDLC stage to measurable DORA Metrics (Lead Time, Deployment Frequency, MTTR).',
        'Build stateless services that separate configuration from code (12-Factor App).'
      ],
      exampleCode: `# Automated DevOps SDLC Flow:
Plan (Kanban) -> Code (Feature Branch + PR) -> Build (Docker)
  -> Test (Lint + pytest + Security Scan) -> Deploy (CD / GitOps)
  -> Operate & Monitor (Prometheus + Grafana + Loki)`,
      commonFailures: [
        'Treating DevOps as a siloed tools team instead of a shared culture of collaboration and automation.',
        'Deferring security scans until after build and deployment.'
      ],
      masteryCriteria: 'Ability to map and explain the full SDLC flow and where automation and security live at every step.',
      whatYouDo: 'Study core foundations from Dynamic DevOps Roadmap and KodeKloud DevOps Pre-Requisite.',
      deliverable: 'Mental map of SDLC stages and DevOps engineer responsibilities at each stage.',
      subtasks: {
        'm1-1-s1': {
          text: 'Master SDLC stages (Plan → Code → Build → Test → Deploy → Operate → Monitor)',
          details: 'Define inputs, outputs, and automation checkpoints to reduce manual errors',
          hint: 'Map the 7 stages and pair each one with a concrete tool in HiveBox.'
        },
        'm1-1-s2': {
          text: 'Distinguish Agile, DevOps, DevSecOps & Shift-Left Security',
          details: 'Compare Agile iteration loops with continuous delivery and early security in DevSecOps',
          hint: 'Remember: Agile bridges Product & Dev, DevOps bridges Dev & Ops, and DevSecOps shifts security left to Code.'
        },
        'm1-1-s3': {
          text: 'Master core pillars (Culture, Automation, Measurement) & 12-Factor App intro',
          details: 'Review decoupling configuration from code and building stateless processes',
          hint: 'Focus on Factor III (Store config in env) and Factor VI (Stateless processes).'
        },
        'm1-1-s4': {
          text: 'Connect the 4 DORA Metrics to production delivery quality',
          details: 'Document Deployment Frequency, Lead Time for Changes, Change Failure Rate, and MTTR',
          hint: 'Tie each DORA metric to a concrete pipeline improvement like faster tests or automated rollback.'
        }
      }
    },
    'm1-2': {
      title: 'Pass Module 1 Interview Quiz',
      objectives: ['Validate mastery of Module 1 theoretical concepts through interview questions.'],
      bestPractices: [
        'Explain every concept with a production example instead of a textbook definition.',
        'Review wrong answers and understand why distractors are eliminated.'
      ],
      exampleCode: `# Common Module 1 Interview Questions:
- Difference between CI, Continuous Delivery, and Continuous Deployment?
- Why separate config from code in 12-Factor App?
- How does Shift-Left reduce vulnerability remediation cost?`,
      commonFailures: [
        'Confusing Continuous Delivery (manual approval gate) with Continuous Deployment (fully automated release).',
        'Memorizing definitions without practical context.'
      ],
      masteryCriteria: 'Pass all Module 1 quiz questions with full confidence.',
      whatYouDo: 'Review theoretical interview questions on DevOps culture, SDLC, and Shift-Left.',
      deliverable: 'Module 1 quiz passed cleanly.',
      subtasks: {
        'm1-2-s1': {
          text: 'Pass the Module 1 interview quiz cleanly',
          details: 'Solve all comprehension and applied questions for SDLC & DevOps concepts',
          hint: 'Aim for 15/15 on the Quizzes page without relying on Reveal Answer.'
        },
        'm1-2-s2': {
          text: 'Summarize CI / Continuous Delivery / Continuous Deployment differences',
          details: 'Write crisp interview-ready answers',
          hint: 'State clearly where automation stops and where human approval is required.'
        },
        'm1-2-s3': {
          text: 'Review Shift-Left Security scenarios and MTTR reduction',
          details: 'Connect early checks with faster recovery and fewer incidents',
          hint: 'Compare the cost of fixing a vulnerability in a PR vs after production deploy.'
        },
        'm1-2-s4': {
          text: 'Verify 12-Factor App alignment on the HiveBox project plan',
          details: 'Prepare a checklist aligning the upcoming service with the 12 factors',
          hint: 'Ensure Dev/Prod parity in HiveBox from day one.'
        }
      }
    },
    'm1-3': {
      title: 'Deliver HiveBox Phase 1 (Setup & GitHub Kanban)',
      objectives: [
        'Set up the public repository yossefbelal1/Hivebox.',
        'Organize the Kanban board and pick 3 openSenseMap senseBox IDs.'
      ],
      bestPractices: [
        'Open every HiveBox phase via an independent Pull Request linked to the Kanban board.',
        'Never jump ahead into advanced code before closing current phase requirements.'
      ],
      exampleCode: `git clone https://github.com/yossefbelal1/Hivebox.git
cd Hivebox
git remote -v
# Setup README + Kanban (Todo / In Progress / Done)`,
      commonFailures: [
        'Pushing directly to main without opening a Pull Request.',
        'Leaving the repository without .gitignore or a structured README.'
      ],
      masteryCriteria: 'Clean public repo with README, active Kanban board, and Phase 1 card in Done.',
      whatYouDo: 'Create the Hivebox repo, write README, set up GitHub Project Kanban, and pick 3 senseBox IDs.',
      deliverable: 'HiveBox repository ready with Kanban board and PR workflow.',
      subtasks: {
        'm1-3-s1': {
          text: 'Create public repository Hivebox on GitHub (yossefbelal1/Hivebox)',
          details: 'Initialize the public repo and add a license and Python .gitignore',
          hint: 'Confirm via git remote -v that the repo points to your yossefbelal1 account.'
        },
        'm1-3-s2': {
          text: 'Write README.md explaining the project idea and phase roadmap',
          details: 'Describe the iterative service goal and all six phases',
          hint: 'Include a link to the official HiveBox spec at the top of README.'
        },
        'm1-3-s3': {
          text: 'Create GitHub Project Kanban (Todo, In Progress, Done) & finish Phase 1',
          details: 'Set up columns and track deliverables as clear cards',
          hint: 'Create a dedicated card per phase with a checklist inside.'
        },
        'm1-3-s4': {
          text: 'Enforce PR-only workflow and protect the main branch',
          details: 'Document contribution rules and forbid direct pushes to main',
          hint: 'Always use git checkout -b feat/... even when working solo.'
        }
      }
    },
    'm2-1': {
      title: 'Linux & Networking (RH124/RH134 + CCNA Troubleshooting)',
      objectives: [
        'Master Red Hat administration (RH124/RH134): permissions, systemd, journalctl, and storage.',
        'Apply practical network troubleshooting: DNS, routing, firewall, and ports with ss/dig/curl.'
      ],
      bestPractices: [
        'Work as an unprivileged user with scoped sudo instead of staying logged in as root.',
        'Use journalctl -u, ss -tulpn, and dig systematically before editing configs.',
        'Configure firewalld and SELinux properly instead of disabling them.'
      ],
      exampleCode: `# Troubleshoot service, port & network on RHEL VM:
sudo systemctl status docker --no-pager
journalctl -u docker -n 50 --no-pager
ss -tulpn | grep 8080
dig +short opensensemap.org && curl -I https://api.opensensemap.org/boxes`,
      commonFailures: [
        'Disabling firewalld or SELinux instead of opening the port or fixing security contexts.',
        'Skipping DNS or service checks before assuming a network outage.'
      ],
      masteryCriteria: 'Ability to diagnose service and network failures on RHEL VM strictly from CLI.',
      whatYouDo: 'Administer Linux & networking while sharpening practical troubleshooting habits.',
      deliverable: 'RHEL VM (yossef@RedHatLap) configured and ready.',
      subtasks: {
        'm2-1-s1': {
          text: 'Linux administration at RH124 / RH134 level (Alaa Mohamed & KodeKloud Labs)',
          details: 'Master permissions (chmod/chown), systemd services, journal logs, and storage',
          hint: 'Use journalctl -xeu <service> to inspect why any systemd unit failed.'
        },
        'm2-1-s2': {
          text: 'Networking fundamentals (CCNA: IP, Subnetting, Routing, DNS, Firewall, Ports)',
          details: 'Understand CIDR, NAT, DNS resolution, and debug connectivity with ss and dig',
          hint: 'Use ss -tulpn instead of legacy netstat to verify listening interfaces.'
        },
        'm2-1-s3': {
          text: 'Set up RHEL VM (yossef@RedHatLap) with non-root user & Python 3.9.25',
          details: 'Configure the RedHatLap dev environment with SSH and GitHub keys',
          hint: 'Verify version and identity with python3 --version && whoami && id.'
        },
        'm2-1-s4': {
          text: 'Hands-on troubleshooting practice in KodeKloud Linux Playgrounds',
          details: 'Fix broken services, ports, and file permissions without a GUI',
          hint: 'Always check: Is the process running? Is the port listening? Does the firewall allow it?'
        }
      }
    },
    'm2-2': {
      title: 'Git & GitHub Workflow',
      objectives: [
        'Master branching, Pull Requests, and resolving merge conflicts.',
        'Follow Conventional Commits across GitHub repositories.'
      ],
      bestPractices: [
        'Keep commits small and atomic using Conventional Commits (feat:, fix:, chore:, docs:).',
        'Never git push --force on shared branches; keep feature branches clean.'
      ],
      commonFailures: [
        'Accidentally committing .env, __pycache__, or .venv before adding .gitignore.',
        'Bundling massive unrelated edits into a single commit.'
      ],
      masteryCriteria: 'Never push directly to main; always ship via clean Pull Requests.',
      whatYouDo: 'Master the core Git cycle (clone, config, add, commit, branch, push, pull) with VS Code & GitHub.',
      deliverable: 'GitHub account wired to VS Code with clean PR workflow.',
      subtasks: {
        'm2-2-s1': {
          text: 'Master clone, config, add, commit, branch, push, pull',
          details: 'Configure user.name, user.email, and SSH authentication with GitHub',
          hint: 'Test SSH connectivity with ssh -T git@github.com.'
        },
        'm2-2-s2': {
          text: 'Master Branching, PRs & Conventional Commits',
          details: 'Create focused feature branches and merge via clean Pull Requests',
          hint: 'Format titles as feat(scope): description for automated changelog generation.'
        },
        'm2-2-s3': {
          text: 'Resolve Merge Conflicts & basic Rebase',
          details: 'Safely handle conflicting edits in VS Code and the terminal',
          hint: 'Run git pull --rebase origin main before opening a PR to catch conflicts early.'
        },
        'm2-2-s4': {
          text: 'Use .gitignore and git diff to inspect changes before committing',
          details: 'Prevent temp files, venvs, and secrets from entering the repo',
          hint: 'Run git status && git diff --staged before every git commit.'
        }
      }
    },
    'm2-3': {
      title: 'Docker Core (Completed up to Compose)',
      objectives: [
        'Build Docker images and run containers with port mappings and env vars.',
        'Run Docker without sudo on RHEL VM.'
      ],
      bestPractices: [
        'Add your user to the docker group and avoid unnecessary root privileges.',
        'Pin base image tags and pass runtime config via -e or .env.'
      ],
      commonFailures: [
        'Swapping host:container ports in -p or binding the app to 127.0.0.1 instead of 0.0.0.0.',
        'Losing data on container removal due to missing Volumes.'
      ],
      masteryCriteria: 'Write a basic Dockerfile and build, run, and inspect containers locally.',
      whatYouDo: 'Understand images vs containers, write starter Dockerfiles, and manage ports & env vars.',
      deliverable: 'Docker 29.9.3 running smoothly without sudo on RHEL VM.',
      subtasks: {
        'm2-3-s1': {
          text: 'Understand Images & Containers and write a starter Dockerfile',
          details: 'Grasp layers and FROM, WORKDIR, COPY, RUN, CMD directives',
          hint: 'Image = read-only template; Container = runnable instance with a writable layer.'
        },
        'm2-3-s2': {
          text: 'Manage Ports & Env Vars and run Docker 29.9.3 without sudo on RHEL',
          details: 'Bind ports with -p, pass -e variables, and run as user yossef',
          hint: 'Verify docker ps works without sudo after re-logging in.'
        },
        'm2-3-s3': {
          text: 'Manage Volumes & Networks and run multi-service apps with Docker Compose',
          details: 'Connect app and database containers over isolated Compose networks',
          hint: 'Inside Compose, containers reach each other by YAML service name, not localhost.'
        },
        'm2-3-s4': {
          text: 'Inspect & debug containers using docker logs, docker exec & docker inspect',
          details: 'Tail container logs and attach interactive shells to diagnose issues',
          hint: 'Use docker exec -it <container> sh to inspect env vars and networking inside.'
        }
      }
    },
    'm2-4': {
      title: 'Python Fundamentals Theory (CS50P Arabic — Completed)',
      objectives: ['Master core Python theory before applying it to DevOps automation and APIs.'],
      bestPractices: [
        'Handle exceptions explicitly with try/except for expected network or JSON failures.',
        'Write small, typed, pure functions that are easy to unit-test with pytest.'
      ],
      commonFailures: [
        'Using bare except: clauses that swallow real bugs silently.',
        'Mutating a list while iterating over it.'
      ],
      masteryCriteria: 'Solid grasp of Functions, Loops, Dicts, Exceptions, File I/O, and Unit Tests.',
      whatYouDo: 'Complete Python theoretical foundations from the CS50P Arabic playlist (Super Salman).',
      deliverable: 'Strong programming base ready for DevOps tooling.',
      subtasks: {
        'm2-4-s1': {
          text: 'Complete CS50P Arabic theory (Variables..Unit Tests; intentionally skipping RegEx & OOP)',
          details: 'Cover variables, conditionals, loops, functions, dicts, files, and unit tests',
          hint: 'Do not re-watch theory videos here — focus on applying them in 2.5.'
        },
        'm2-4-s2': {
          text: 'Master data structures (Lists, Dicts, Sets) & List Comprehensions',
          details: 'Transform complex JSON payloads into clean structures for DevOps scripts',
          hint: 'Use dict.get("key", default) to avoid KeyError on external API responses.'
        },
        'm2-4-s3': {
          text: 'Handle Exceptions (try/except/finally) & File I/O (with open)',
          details: 'Prevent unexpected script crashes and ensure file handles close automatically',
          hint: 'Always pass encoding="utf-8" in with open(...) to avoid encoding mismatches.'
        },
        'm2-4-s4': {
          text: 'Practice writing basic Unit Tests & assertions',
          details: 'Test standalone functions before moving to DevOps libraries',
          hint: 'Keep business logic in pure functions that return values for trivial assertions.'
        }
      }
    },
    'm2-5': {
      title: 'Python DevOps Libraries & FastAPI (Current Focus)',
      objectives: [
        'Master the 6 DevOps Python libraries in order: venv → pip → json → requests → os → subprocess.',
        'Complete KodeKloud Python Basics labs starting from Literals.',
        'Build FastAPI endpoints (Sanjeev T. course) for HiveBox.'
      ],
      bestPractices: [
        'Create a dedicated venv per project and pin dependencies in requirements.txt.',
        'Always pass timeout=5 to requests.get() and call response.raise_for_status().',
        'Never pass untrusted input with shell=True in subprocess.run(); use an argument list.'
      ],
      exampleCode: `python3 -m venv .venv && source .venv/bin/activate
pip install requests fastapi uvicorn && pip freeze > requirements.txt

# Safe requests + timeout + subprocess example:
import os, requests, subprocess
res = requests.get("https://api.opensensemap.org/boxes/5eba5fbad46fb8001b799786", timeout=5)
res.raise_for_status()
subprocess.run(["docker", "ps"], check=True)`,
      commonFailures: [
        'Installing packages into global system pip instead of activating .venv first.',
        'Omitting timeout in requests, causing the service to hang on slow upstreams.'
      ],
      masteryCriteria: 'Isolated venv scripts calling openSenseMap API and running system commands safely via subprocess.',
      whatYouDo: 'Implement all 6 Corey Schafer videos on RHEL VM + finish KodeKloud labs + FastAPI.',
      deliverable: 'Clean automation scripts + KodeKloud Python Basics labs completed.',
      subtasks: {
        'm2-5-s1': {
          text: 'Practice 1 & 2: venv + pip (environment isolation & requirements.txt)',
          details: 'Create .venv on RHEL VM, install packages, and freeze dependencies',
          hint: 'Verify which python3 points to .venv/bin/python3 before running pip.'
        },
        'm2-5-s2': {
          text: 'Practice 3 & 4: json + requests (calling APIs & parsing JSON)',
          details: 'Fetch senseBox data from openSenseMap and parse temperatures with timeouts',
          hint: 'Use res = requests.get(url, timeout=5); res.raise_for_status(); data = res.json().'
        },
        'm2-5-s3': {
          text: 'Practice 5 & 6: os + subprocess (running Linux commands safely from Python)',
          details: 'Read os.environ variables and invoke subprocess.run without shell=True',
          hint: 'Use subprocess.run(["cmd", "arg"], capture_output=True, text=True, check=True).'
        },
        'm2-5-s4': {
          text: 'Complete remaining KodeKloud Python Basics labs (starting from Literals)',
          details: 'Close all interactive KodeKloud exercises to build coding fluency',
          hint: 'Jump straight into the Literals lab and skip theory videos already covered in CS50P.'
        },
        'm2-5-s5': {
          text: 'Learn FastAPI fundamentals (Sanjeev T.) for HiveBox Endpoints',
          details: 'Build GET routes, Pydantic schemas, and run with uvicorn',
          hint: 'Run uvicorn main:app --reload and inspect auto-generated Swagger docs at /docs.'
        }
      }
    },
    'm2-6': {
      title: 'Bash Scripting Practical Labs & RHEL Health Check',
      objectives: [
        'Turn Bash theory into strict production-grade scripts (set -euo pipefail).',
        'Build a practical Health Check script on RHEL VM.'
      ],
      bestPractices: [
        'Start every production script with #!/usr/bin/env bash and set -euo pipefail.',
        'Double-quote "${VAR}" expansions and lint every script with ShellCheck.'
      ],
      commonFailures: [
        'Leaving variables unquoted, breaking paths with spaces.',
        'Missing set -o pipefail, masking failures in mid-pipeline commands.'
      ],
      masteryCriteria: 'Finish Shell Scripts for Beginners labs and run a working Health Check script.',
      whatYouDo: 'Complete labs-only from Shell Scripts for Beginners + Mostafa Magdy projects + RHEL VM script.',
      deliverable: 'Tested Health Check script running on RHEL VM.',
      subtasks: {
        'm2-6-s1': {
          text: 'Review theory (Shebang, Args, Conditions, Loops, $?, Signals & Trap)',
          details: 'Solidify exit codes and signal trapping',
          hint: '$? holds the exit code of the last command; 0 means success.'
        },
        'm2-6-s2': {
          text: 'Complete labs-only from KodeKloud Shell Scripts for Beginners',
          details: 'Run hands-on labs without re-watching lectures',
          hint: 'Run bash -x script.sh to trace execution line by line while debugging.'
        },
        'm2-6-s3': {
          text: 'Build Mostafa Magdy Bash Crash Course projects + RHEL Health Check',
          details: 'Write a script checking Docker, systemd services, and disk cleanup',
          hint: 'Check curl HTTP status, disk space with df -h, and systemctl unit health.'
        },
        'm2-6-s4': {
          text: 'Enforce set -euo pipefail and lint scripts with ShellCheck',
          details: 'Eliminate unbound variable and word-splitting bugs',
          hint: 'Install the ShellCheck VS Code extension or run shellcheck scripts/*.sh.'
        }
      }
    },
    'm2-7': {
      title: 'Deliver HiveBox Phase 2 + Module 2 Quiz',
      objectives: [
        'Write HiveBox v0.0.1 (prints version and exits cleanly).',
        'Containerize with Dockerfile, run on RHEL VM, and submit via PR.'
      ],
      bestPractices: [
        'Stay strictly within v0.0.1 scope (print version and exit) — defer FastAPI to Phase 3.',
        'Document build, run, and verification steps in README before opening the PR.'
      ],
      commonFailures: [
        'Adding web endpoints in Phase 2 instead of waiting for Phase 3.',
        'Pushing directly to main without a Pull Request.'
      ],
      masteryCriteria: 'v0.0.1 container builds, prints version accurately, and Module 2 Quiz passed.',
      whatYouDo: 'Finish HiveBox Phase 2 deliverables, document tests, and update Kanban.',
      deliverable: 'Module 2 closed cleanly and ready for Module 3.',
      subtasks: {
        'm2-7-s1': {
          text: 'Implement HiveBox v0.0.1, build Dockerfile, and run on RHEL VM',
          details: 'Print "HiveBox version: v0.0.1" and exit 0 from inside the container',
          hint: 'Verify: docker run --rm hivebox:v0.0.1 && echo "Exit OK".'
        },
        'm2-7-s2': {
          text: 'Document test steps, open PR to yossefbelal1/Hivebox & update Kanban',
          details: 'Include verification script, update README, and merge the Pull Request',
          hint: 'Paste sample container output in the PR description for reviewers.'
        },
        'm2-7-s3': {
          text: 'Pass Module 2 Quiz cleanly',
          details: 'Score 15/15 on Module 2 Quiz (Linux, Networking, Git, Docker, Python, Bash)',
          hint: 'Use Retry Incorrect Questions Only mode until all 15 are mastered.'
        },
        'm2-7-s4': {
          text: 'Verify all Phase 2 deliverables closed before starting Module 3',
          details: 'Confirm clean repo state and v0.0.1 readiness',
          hint: 'Do not start FastAPI/CI until Phase 2 is merged into main.'
        }
      }
    },
    'm3-1': {
      title: 'Code Modularity, Pylint & Conventional Commits',
      objectives: ['Separate business logic from configuration, enforce Pylint, and follow Conventional Commits.'],
      bestPractices: [
        'Separate API routes from openSenseMap fetching and averaging logic for clean testing.',
        'Enforce Pylint in both IDE and CI to keep code quality consistent.'
      ],
      exampleCode: `@app.get("/version")
def get_version():
    return {"version": APP_VERSION}

@app.get("/temperature")
def get_temperature():
    # Exclude any reading older than 60 minutes
    return {"average_temperature": compute_recent_avg()}`,
      commonFailures: [
        'Cramming all logic into a single main.py file, making mocking painful.',
        'Ignoring Pylint warnings until they accumulate and break CI.'
      ],
      masteryCriteria: 'Zero Pylint warnings and a clean modular directory layout.',
      whatYouDo: 'Structure HiveBox modules and implement /version and /temperature connected to openSenseMap.',
      deliverable: 'Clean, Pylint-compliant REST API.',
      subtasks: {
        'm3-1-s1': {
          text: 'Decouple business logic from config and enable Pylint in VS Code',
          details: 'Split src/ into config, sensor service, and API route modules',
          hint: 'Create src/__init__.py, src/sensors.py, and src/main.py and run pylint src/.'
        },
        'm3-1-s2': {
          text: 'Apply Conventional Commits and build /version & /temperature',
          details: 'Implement both endpoints and average readings across the 3 sensors',
          hint: 'Test locally via curl http://localhost:8000/temperature | jq.'
        },
        'm3-1-s3': {
          text: 'Filter out sensor readings older than 1 hour in /temperature',
          details: 'Compare each reading timestamp against current UTC time',
          hint: 'Use datetime.fromisoformat(ts.replace("Z", "+00:00")) for Python 3.9 compatibility.'
        },
        'm3-1-s4': {
          text: 'Handle openSenseMap API failures with clear HTTP errors',
          details: 'Enforce timeouts and handle network errors without crashing the server',
          hint: 'Return HTTP 503 or a structured error if all sensors fail or have no recent readings.'
        }
      }
    },
    'm3-2': {
      title: 'Quality Assurance & Unit Testing (pytest)',
      objectives: ['Write isolated Unit Tests for all endpoints using pytest and mocking.'],
      bestPractices: [
        'Completely isolate unit tests from external networks using monkeypatch or unittest.mock.',
        'Cover edge cases such as readings older than 1 hour or empty sensor responses.'
      ],
      commonFailures: [
        'Calling live internet APIs inside unit tests, making CI slow and flaky.',
        'Forgetting to test the case where zero valid readings exist in the past hour.'
      ],
      masteryCriteria: 'All /version and /temperature tests pass including the 1-hour staleness filter.',
      whatYouDo: 'Write automated Python unit tests.',
      deliverable: 'Fast, deterministic pytest suite.',
      subtasks: {
        'm3-2-s1': {
          text: 'Write Unit Tests for /version and temperature averaging',
          details: 'Verify JSON payload shape and HTTP 200 via TestClient',
          hint: 'Define a reusable client fixture in tests/conftest.py.'
        },
        'm3-2-s2': {
          text: 'Test 1-hour stale reading exclusion using mocked openSenseMap data',
          details: 'Simulate fresh and stale readings and assert stale ones are ignored',
          hint: 'Pass one 30-minute-old reading and one 65-minute-old reading and verify only the fresh one counts.'
        },
        'm3-2-s3': {
          text: 'Test failure modes (Timeout / 5xx from openSenseMap)',
          details: 'Verify graceful handling when upstream API fails',
          hint: 'Use side_effect=requests.Timeout to simulate upstream timeouts.'
        },
        'm3-2-s4': {
          text: 'Measure coverage with pytest-cov across core logic',
          details: 'Generate coverage reports and keep test execution fast',
          hint: 'Run pytest --cov=src --cov-report=term-missing to spot uncovered lines.'
        },
        'm3-2-s5': {
          text: 'API Contracts (AuthN/AuthZ, Idempotency, 429) + SQL/NoSQL & DB Mocking + CI Caching + AI CI Guardrails',
          details: 'Cover auth/rate-limit tests, PostgreSQL vs Valkey concepts before storage, safe CI caching, and Jenkinsfile vs GitHub Actions',
          hint: 'Test 401/403 and 429 Retry-After via pytest mocks and never merge AI-generated code without gitleaks & Trivy.'
        }
      }
    },
    'm3-3': {
      title: 'Docker Best Practices (Multi-stage, Non-root & Hadolint)',
      objectives: [
        'Apply Multi-stage builds to shrink container image size.',
        'Run as a Non-root user and pass Hadolint with zero warnings.'
      ],
      bestPractices: [
        'Copy and install requirements.txt before copying app source to maximize build cache hits.',
        'Create an explicit non-root UID and pin base image versions in FROM.'
      ],
      commonFailures: [
        'Running COPY . . before pip install, busting cache on every code edit.',
        'Forgetting --chown on copied files so the non-root user lacks read permissions.'
      ],
      masteryCriteria: 'Lean production image passing Hadolint 100% cleanly.',
      whatYouDo: 'Upgrade the HiveBox Dockerfile using the 15 Container Best Practices rules.',
      deliverable: 'Secure, lean Multi-stage Dockerfile.',
      subtasks: {
        'm3-3-s1': {
          text: 'Apply Multi-stage Build, minimal base image & .dockerignore',
          details: 'Separate dependency build stage from runtime stage to shrink image size',
          hint: 'Exclude .git, .venv, __pycache__, and tests in .dockerignore.'
        },
        'm3-3-s2': {
          text: 'Run as Non-root user and pass Hadolint checks',
          details: 'Set a non-root USER and resolve every hadolint Dockerfile warning',
          hint: 'Verify container identity with docker run --rm <img_id> id.'
        },
        'm3-3-s3': {
          text: 'Pin base image version and use Exec Form in CMD',
          details: 'Ensure SIGTERM reaches PID 1 directly for clean shutdown',
          hint: 'Use JSON array syntax ["uvicorn", ...] instead of shell-form CMD.'
        },
        'm3-3-s4': {
          text: 'Benchmark image size before and after optimization',
          details: 'Compare docker images output and test running with restricted permissions',
          hint: 'Run docker images hivebox and document the size reduction in the PR.'
        }
      }
    },
    'm3-4': {
      title: 'GitHub Actions CI & OpenSSF Scorecard',
      objectives: [
        'Build an automated CI Pipeline combining Pylint + Hadolint + pytest + Docker Build.',
        'Enable OpenSSF Scorecard and remediate security findings.'
      ],
      bestPractices: [
        'Pin third-party GitHub Actions to full Commit SHAs and restrict permissions: read-all.',
        'Boot the built container in CI and smoke-test /version before merging any PR.'
      ],
      commonFailures: [
        'Running curl immediately after docker run -d without waiting/retrying.',
        'Leaving GITHUB_TOKEN permissions wide open, lowering the OpenSSF score.'
      ],
      masteryCriteria: 'Green CI on every PR with a live container smoke test on /version.',
      whatYouDo: 'Complete GitHub Actions Certification and implement ci.yml in HiveBox.',
      deliverable: 'Full CI workflow in .github/workflows/ci.yml.',
      subtasks: {
        'm3-4-s1': {
          text: 'Build ci.yml to run Pylint, Hadolint, pytest & Docker build',
          details: 'Configure parallel or staged jobs that fail fast on any quality issue',
          hint: 'Use actions/setup-python with cache: pip to speed up workflow runs.'
        },
        'm3-4-s2': {
          text: 'Run container in CI and live-test /version endpoint',
          details: 'Start the built image and verify response via curl inside the runner',
          hint: 'Use curl --retry 5 --retry-connrefused -f http://localhost:8000/version.'
        },
        'm3-4-s3': {
          text: 'Add OpenSSF Scorecard Action and resolve findings',
          details: 'Enable supply-chain checks, least-privilege tokens, and SHA-pinned actions',
          hint: 'Use the official ossf/scorecard-action template with strict Token-Permissions.'
        },
        'm3-4-s4': {
          text: 'Learn OIDC Authentication & Self-hosted Runners (ARC)',
          details: 'Follow glich.stream series to replace static cloud secrets with OIDC tokens',
          hint: 'Focus on id-token: write and short-lived federation without long-lived keys.'
        }
      }
    },
    'm3-5': {
      title: 'Deliver HiveBox Phase 3',
      objectives: ['Merge complete Phase 3 deliverables via clean PR and update Kanban.'],
      bestPractices: [
        'Verify all CI and OpenSSF checks are green on the PR before merging.',
        'Tag semantic release v0.1.0 after merging into main.'
      ],
      commonFailures: [
        'Forgetting to bump APP_VERSION to v0.1.0 before tagging.',
        'Bypassing Pylint or Hadolint warnings with continue-on-error.'
      ],
      masteryCriteria: 'All CI and OpenSSF checks passing on the repository.',
      whatYouDo: 'Verify and deliver all Phase 3 requirements.',
      deliverable: 'HiveBox Phase 3 closed cleanly.',
      subtasks: {
        'm3-5-s1': {
          text: 'Merge Phase 3 PR and move Kanban card to Done',
          details: 'Open a clean PR with code, unit tests, and CI workflows',
          hint: 'Wait for all status checks to turn green before merging.'
        },
        'm3-5-s2': {
          text: 'Document /version & /temperature endpoints and test commands in README',
          details: 'Update API documentation and local run instructions',
          hint: 'Include sample JSON request/response payloads for each endpoint.'
        },
        'm3-5-s3': {
          text: 'Pass Module 3 Quiz (15/15) & review OpenSSF notes',
          details: 'Validate full comprehension of CI and Container Best Practices',
          hint: 'Review any missed quiz questions before starting Kubernetes.'
        },
        'm3-5-s4': {
          text: 'Create Git tag v0.1.0 after merging Phase 3',
          details: 'Link the release with a clear changelog on GitHub',
          hint: 'Use git tag -a v0.1.0 to prepare for automated CD releases.'
        }
      }
    },
    'm4-1': {
      title: 'Twelve-Factor App & REST API Enhancements',
      objectives: ['Make senseBox IDs configurable via Env Vars and add a status field to /temperature.'],
      bestPractices: [
        'Read all environment-specific settings from Environment Variables with safe dev defaults.',
        'Update pytest tests to cover all three temperature thresholds.'
      ],
      commonFailures: [
        'Hardcoding senseBox IDs inside source code, breaking image portability.',
        'Missing boundary tests (e.g. 10, 36, 37) for the status classification.'
      ],
      masteryCriteria: 'Same container image works with any senseBox IDs via env vars alone.',
      whatYouDo: 'Apply Twelve-Factor App principles and enhance /temperature.',
      deliverable: 'Stateless 12-Factor app configured via Env Vars.',
      subtasks: {
        'm4-1-s1': {
          text: 'Read senseBox IDs from Environment Variables',
          details: 'Remove hardcoded IDs and parse SENSEBOX_IDS from environment',
          hint: 'Strip whitespace cleanly: [x.strip() for x in raw.split(",") if x.strip()].'
        },
        'm4-1-s2': {
          text: 'Add status classification (<10 Too Cold, 11–36 Good, >37 Too Hot)',
          details: 'Return status in /temperature JSON with boundary unit tests',
          hint: 'Write test_temperature_status_thresholds using @pytest.mark.parametrize.'
        },
        'm4-1-s3': {
          text: 'Implement Logs as Event Streams (stdout)',
          details: 'Emit structured logs ready for Kubernetes log collectors',
          hint: 'Configure Python logging to sys.stdout rather than local files.'
        },
        'm4-1-s4': {
          text: 'Implement Disposability via Graceful Shutdown',
          details: 'Verify fast startup and clean connection draining on SIGTERM',
          hint: 'Ensure background tasks finish within terminationGracePeriodSeconds.'
        }
      }
    },
    'm4-2': {
      title: 'Kubernetes Core & Kind + Ingress-Nginx',
      objectives: [
        'Master Kubernetes architecture and core objects (Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, Probes, HPA).',
        'Run local Kind cluster with Ingress-Nginx and develop K8s troubleshooting fluency.'
      ],
      bestPractices: [
        'Set requests, limits, livenessProbe, and readinessProbe on every production Deployment.',
        'Follow a structured debug loop: kubectl get pods -> describe -> logs -> events.'
      ],
      commonFailures: [
        'Mismatched label selectors between Service and Deployment leaving Endpoints empty.',
        'Using local images without loading them into Kind via kind load docker-image.'
      ],
      masteryCriteria: 'App deployed in Kind, reachable via Ingress, with Probes and HPA active.',
      whatYouDo: 'Complete KodeKloud K8s, CKA & Troubleshooting courses + Kind labs.',
      deliverable: 'Working Deployment, Service, and Ingress manifests on Kind.',
      subtasks: {
        'm4-2-s1': {
          text: 'Master Architecture (API Server, etcd, Scheduler, Kubelet) & run Kind',
          details: 'Understand Control Plane vs Worker Nodes and boot a local Kind cluster',
          hint: 'Verify node readiness with kubectl get nodes -o wide.'
        },
        'm4-2-s2': {
          text: 'Write Manifests: Deployment, Service, ConfigMap, Secret, Ingress-Nginx',
          details: 'Route Ingress-Nginx traffic to Service and inject config via ConfigMap',
          hint: 'Run kubectl get endpoints <svc-name> to verify Service-to-Pod matching.'
        },
        'm4-2-s3': {
          text: 'Configure Probes, Resource Limits & HPA + K8s Troubleshooting course',
          details: 'Set up autoscaling and debug CrashLoopBackOff & ImagePullBackOff',
          hint: 'Use kubectl logs --previous when a container crashes in CrashLoopBackOff.'
        },
        'm4-2-s4': {
          text: 'Complete core CKA labs (Networking, Storage, RBAC, Scheduling)',
          details: 'Practice hands-on Kubernetes administration exercises',
          hint: 'Speed up YAML authoring with kubectl create ... --dry-run=client -o yaml.'
        }
      }
    },
    'm4-3': {
      title: 'Observability Basics (/metrics, Prometheus & Grafana)',
      objectives: ['Export Prometheus metrics on /metrics and connect Grafana dashboards.'],
      bestPractices: [
        'Use Counter and Histogram for requests and latency; avoid high-cardinality labels.',
        'Track RED signals (Rate, Errors, Duration) for every key endpoint.'
      ],
      exampleCode: `# PromQL query for error rate & p95 latency:
rate(http_requests_total{status=~"5.."}[5m])
histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))`,
      commonFailures: [
        'Adding user_id or timestamps as metric labels, causing cardinality explosions.',
        'Using rate() on a Gauge instead of a Counter.'
      ],
      masteryCriteria: '/metrics exports HTTP and process metrics scraped cleanly by Prometheus.',
      whatYouDo: 'Complete Prometheus Certified Associate (PCA) prep course and instrument /metrics.',
      deliverable: 'Live HiveBox monitoring with Prometheus & Grafana.',
      subtasks: {
        'm4-3-s1': {
          text: 'Add /metrics endpoint exporting default Prometheus metrics',
          details: 'Integrate prometheus_client or prometheus-fastapi-instrumentator',
          hint: 'Test curl http://localhost:8000/metrics and verify # TYPE http_requests...'
        },
        'm4-3-s2': {
          text: 'Wire Prometheus & Grafana and build dashboards',
          details: 'Configure scrape targets and visualize HTTP request rate and latency',
          hint: 'Check Status -> Targets in Prometheus to confirm the endpoint is UP.'
        },
        'm4-3-s3': {
          text: 'Master core PromQL queries (rate, sum by, histogram_quantile)',
          details: 'Complete PCA course labs on KodeKloud',
          hint: 'Use rate() on Counters with a range window >= 4x scrape_interval.'
        },
        'm4-3-s4': {
          text: 'Configure starter Alerting Rules for downtime & 5xx spikes',
          details: 'Define clear alerts when target goes down or errors surge',
          hint: 'Test up{job="hivebox"} == 0 for instant downtime alerting.'
        }
      }
    },
    'm4-4': {
      title: 'Cloud Computing Fundamentals (AWS Core)',
      objectives: ['Understand and practice core AWS services: EC2, VPC, Subnets, Security Groups, IAM, S3, ECR.'],
      bestPractices: [
        'Enforce Least Privilege in IAM policies and prefer IAM Roles over static access keys.',
        'Isolate databases and internal services inside Private Subnets in a VPC.'
      ],
      exampleCode: `# Build and push image to Amazon ECR:
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <acct>.dkr.ecr.us-east-1.amazonaws.com
docker push <acct>.dkr.ecr.us-east-1.amazonaws.com/hivebox:v0.2.0`,
      commonFailures: [
        'Opening SSH port 22 to 0.0.0.0/0 or leaving S3 Buckets publicly readable.',
        'Forgetting an Internet Gateway or Route Table entry on a Public Subnet.'
      ],
      masteryCriteria: 'Configure an isolated VPC, least-privilege IAM roles, and push images to ECR.',
      whatYouDo: 'Study AWS courses on KodeKloud and AWS SAA-C03 Arabic.',
      deliverable: 'Foundational AWS architecture ready for automation.',
      subtasks: {
        'm4-4-s1': {
          text: 'IAM (Users, Roles, Policies) + S3 + ECR',
          details: 'Configure access control, object storage, and container registry',
          hint: 'Distinguish Identity-based Policies from Resource-based Policies in S3 and ECR.'
        },
        'm4-4-s2': {
          text: 'VPC (Subnets, Route Tables, Security Groups) + EC2',
          details: 'Design Public/Private Subnets with Internet Gateway and NAT',
          hint: 'Remember: Security Groups are stateful, while NACLs are stateless.'
        },
        'm4-4-s3': {
          text: 'Understand Load Balancers (ALB/NLB) & Auto Scaling Groups',
          details: 'Distribute traffic and achieve High Availability across Availability Zones',
          hint: 'Use ALB for Layer 7 HTTP path/host routing and NLB for ultra-low-latency Layer 4.'
        },
        'm4-4-s4': {
          text: 'Complete hands-on AWS For Beginners / SAA labs',
          details: 'Deploy a sample service behind a Load Balancer on AWS',
          hint: 'Always clean up temporary cloud resources right after finishing labs ($0 surprise bills).'
        },
        'm4-4-s5': {
          text: 'Nginx->FastAPI bridge + Full manual Provisioning (CIDR, Routes, NAT, TLS, S3) & teardown before Terraform + OpenShift/OpenStack awareness',
          details: 'Proxy Nginx locally to FastAPI before Ingress-Nginx, manually build & tear down VPC/NAT/VM with Cost Checklist and SIGTERM/cgroups test',
          hint: 'Never start Terraform in Module 5 before building, inspecting, and tearing down the network manually at $0 cost.'
        }
      }
    },
    'm4-5': {
      title: 'System Design Part 2 (Modules 2–5 + 7 Labs)',
      objectives: ['Complete Modules 2–5 and the 7 remaining labs (building on Module 1 already done).'],
      bestPractices: [
        'Use Cache-Aside with appropriate TTLs to reduce load on upstream APIs and databases.',
        'Offload slow or retryable work to asynchronous Message Queues.'
      ],
      exampleCode: `# Architectural decision in HiveBox:
Client -> Ingress -> FastAPI -> Valkey Cache (TTL 5m)
                             -> MinIO S3 (Snapshot Archive)`,
      commonFailures: [
        'Implementing caching without a clear invalidation or TTL strategy.',
        'Creating a Single Point of Failure (SPOF) in storage or load balancing.'
      ],
      masteryCriteria: 'Solid grasp of Caching, Queues, Replication, and Self-Healing patterns.',
      whatYouDo: 'Finish System Design For Beginners on KodeKloud.',
      deliverable: 'Full System Design course completed.',
      subtasks: {
        'm4-5-s1': {
          text: 'Module 1 Foundations (Previously Completed)',
          details: 'Initial distributed systems fundamentals',
          hint: 'Skip re-watching Module 1; jump directly to Module 2.'
        },
        'm4-5-s2': {
          text: 'Complete Modules 2–5 + 7 Labs (Caching, Queues, Replication, Self-Healing)',
          details: 'Study and apply scaling, caching, and reliability architecture patterns',
          hint: 'Compare when to pick Read Replicas vs Sharding vs Caching.'
        },
        'm4-5-s3': {
          text: 'Solve all 7 practical System Design Labs on KodeKloud',
          details: 'Practice load balancing, caching, and replication scenarios',
          hint: 'Sketch the architecture diagram for each scenario before choosing the answer.'
        },
        'm4-5-s4': {
          text: 'Align Caching & Storage concepts with the HiveBox Phase 5 plan',
          details: 'Map cache and object storage flows before writing Phase 5 code',
          hint: 'Define how /temperature handles Cache Hit vs Cache Miss with Valkey.'
        }
      }
    },
    'm4-6': {
      title: 'Deliver HiveBox Phase 4 (Integration Tests, SonarQube, Terrascan & CD)',
      objectives: ['Wire Integration Tests + SonarQube/Semgrep + Terrascan + versioned GHCR CD publishing.'],
      bestPractices: [
        'Enforce Quality Gates in SonarQube/Semgrep and IaC scanning via Terrascan on every PR.',
        'Tag GHCR images with Semantic Versions and never rely on :latest.'
      ],
      exampleCode: `# In CD Workflow after merge to main:
docker build -t ghcr.io/yossefbelal1/hivebox:v0.2.0 .
docker push ghcr.io/yossefbelal1/hivebox:v0.2.0`,
      commonFailures: [
        'Leaving :latest tags in Kubernetes Deployment manifests or CD workflows.',
        'Failing Terrascan due to missing SecurityContext or Resource Limits.'
      ],
      masteryCriteria: 'CI scans code and manifests while CD pushes version-tagged images to GHCR.',
      whatYouDo: 'Implement full Phase 4 deliverables and submit via PR.',
      deliverable: 'HiveBox Phase 4 closed on GitHub.',
      subtasks: {
        'm4-6-s1': {
          text: 'Run Integration Tests + SonarQube/Semgrep + Terrascan in CI',
          details: 'Verify app integration, code quality, and Kubernetes manifest security',
          hint: 'Run terrascan locally first to fix high-severity YAML findings.'
        },
        'm4-6-s2': {
          text: 'Build CD Workflow to publish SemVer-tagged image to GHCR',
          details: 'Push versioned images automatically using GITHUB_TOKEN',
          hint: 'Ensure GHCR package visibility allows pulling inside Kind.'
        },
        'm4-6-s3': {
          text: 'Deploy HiveBox to Kind + Ingress-Nginx and verify /temperature & /metrics',
          details: 'Test Ingress routing and Prometheus metrics scraping',
          hint: 'Verify curl -i http://localhost/metrics after installing Ingress-Nginx.'
        },
        'm4-6-s4': {
          text: 'Merge Phase 4 PR, update Kanban & pass Module 4 Quiz',
          details: 'Close Phase 4 cleanly before starting Module 5',
          hint: 'Review Module 4 Quiz thoroughly to cement K8s, AWS, and Prometheus concepts.'
        }
      }
    },
    'm5-1': {
      title: 'Valkey Cache, MinIO Object Storage & /readyz Probe',
      objectives: [
        'Integrate Valkey (5m cycle) + /cache and MinIO S3-compatible (5m cycle) + /store.',
        'Build smart /readyz readiness probe and custom Prometheus metrics.'
      ],
      bestPractices: [
        'Refresh cache in the background every 5 minutes while supporting manual refresh via /cache and /store.',
        'Tie /readyz to 50%+1 sensor availability and Valkey/MinIO freshness (< 2 cycles = 10 min).'
      ],
      exampleCode: `# /readyz conditions:
if unavailable_boxes > total_boxes / 2:
    raise HTTPException(503, "Too many sensors unreachable")
if cache_age_sec > 600 or minio_age_sec > 600:
    raise HTTPException(503, "Stale cache/storage (>2 cycles)")
return {"status": "ready"}`,
      commonFailures: [
        'Returning HTTP 200 unconditionally from /readyz without checking cache/MinIO freshness.',
        'Committing unencrypted MinIO/Valkey credentials in values.yaml.'
      ],
      masteryCriteria: '/readyz enforces 50%+1 sensor availability and Valkey/MinIO freshness (< 2 cycles).',
      whatYouDo: 'Integrate Valkey & MinIO into HiveBox and update /temperature to read from cache.',
      deliverable: 'Working /cache, /store, /readyz endpoints and custom metrics.',
      subtasks: {
        'm5-1-s1': {
          text: 'Integrate Valkey Cache (5m cycle) + /cache endpoint',
          details: 'Cache sensor readings in memory and refresh via background task',
          hint: 'Use redis-py (Valkey-compatible) with TTL or an explicit timestamp key.'
        },
        'm5-1-s2': {
          text: 'Integrate MinIO S3-compatible Storage + /store endpoint',
          details: 'Persist periodic snapshots into an S3 bucket via SDK',
          hint: 'Test boto3 with endpoint_url="http://minio:9000" and ensure bucket creation on startup.'
        },
        'm5-1-s3': {
          text: 'Build smart /readyz Probe and custom /metrics gauges/counters',
          details: 'Verify dependency health & freshness and expose cache/storage metrics',
          hint: 'Expose metrics like hivebox_cache_hits_total and hivebox_sensor_availability_ratio.'
        },
        'm5-1-s4': {
          text: 'Write Integration Tests for /cache, /store & /readyz',
          details: 'Test Valkey outage and stale-cache 503 scenarios',
          hint: 'Assert HTTP 503 from /readyz when cache age exceeds 10 minutes.'
        }
      }
    },
    'm5-2': {
      title: 'Kubernetes Packaging: Helm & Kustomize',
      objectives: ['Package the app with Helm and manage Valkey & MinIO via Kustomize + K8s Security.'],
      bestPractices: [
        'Use Helm for configurable application templates driven by values.yaml.',
        'Use Kustomize Overlays to manage multi-environment infra without duplicating YAML.'
      ],
      commonFailures: [
        'Breaking YAML indentation in Helm templates due to missing nindent.',
        'Forgetting to wire /readyz as readinessProbe, sending traffic to unready Pods.'
      ],
      masteryCriteria: 'Full stack deployed with Helm & Kustomize with /readyz wired as Readiness Probe.',
      whatYouDo: 'Study KodeKloud Helm & Kustomize courses and apply them to HiveBox.',
      deliverable: 'Complete Helm Chart + Kustomize Overlays.',
      subtasks: {
        'm5-2-s1': {
          text: 'Create Helm Chart for HiveBox and wire /readyz probe',
          details: 'Author Chart.yaml, values.yaml, and templates/ passing helm lint',
          hint: 'Inspect rendered YAML with helm template --debug before deploying.'
        },
        'm5-2-s2': {
          text: 'Create Kustomize manifests for infra (Valkey, MinIO) & review K8s Security',
          details: 'Set up base/ and overlays/ with Secrets and SecurityContext',
          hint: 'Preview output with kubectl kustomize k8s/infra/overlays/dev before applying.'
        },
        'm5-2-s3': {
          text: 'Test full deployment (App + Valkey + MinIO) on Kind via Helm & Kustomize',
          details: 'Verify service DNS resolution and /readyz passing in Kubernetes',
          hint: 'Double-check internal cluster DNS names (e.g., valkey.default.svc.cluster.local).'
        },
        'm5-2-s4': {
          text: 'Apply NetworkPolicy rules and resource limits for every component',
          details: 'Restrict internal network traffic to protect Valkey and MinIO',
          hint: 'Allow ingress to Valkey port 6379 only from HiveBox app Pods.'
        }
      }
    },
    'm5-3': {
      title: 'Infrastructure as Code: Terraform & Grafana Agent',
      objectives: ['Provision a Kubernetes cluster as code with Terraform and deploy Grafana Agent for Logs/Metrics.'],
      bestPractices: [
        'Organize Terraform into reusable Modules with State Locking and a Remote Backend.',
        'Never commit .tfstate files or secrets to Git.'
      ],
      commonFailures: [
        'Pushing terraform.tfstate to GitHub and exposing infrastructure secrets.',
        'Editing cloud resources manually in Console and causing State Drift.'
      ],
      masteryCriteria: 'Full cluster provisioned declaratively with Terraform IaC without manual steps.',
      whatYouDo: 'Complete Terraform Basics (Vijin Palazhi) and build Phase 5 infrastructure.',
      deliverable: 'Modular Terraform codebase with secure state management.',
      subtasks: {
        'm5-3-s1': {
          text: 'Master Providers, Resources, State, Variables, Outputs, Modules',
          details: 'Complete all KodeKloud Terraform Basics Training labs',
          hint: 'Understand lifecycle rules and count vs for_each to avoid unintended resource recreation.'
        },
        'm5-3-s2': {
          text: 'Provision Kubernetes Cluster with Terraform + deploy Grafana Agent',
          details: 'Define cluster, Ingress, and telemetry agents as code',
          hint: 'Add *.tfstate and .terraform/ to .gitignore before your first commit.'
        },
        'm5-3-s3': {
          text: 'Configure secure Remote State and run terraform fmt & validate',
          details: 'Protect state and prevent concurrent corruption in CI',
          hint: 'Add terraform fmt -check -recursive && terraform validate to CI.'
        },
        'm5-3-s4': {
          text: 'Wire Terrascan scanning on Terraform files in CI',
          details: 'Block insecure cloud/IaC misconfigurations prior to apply',
          hint: 'Run terrascan scan -t aws -d infra/ locally to catch issues early.'
        },
        'm5-3-s5': {
          text: 'KMS encryption for Terraform/S3 state + Distributed Systems (CAP/Replication) & OpenTelemetry + Ansible, Multi-Cloud & Serverless',
          details: 'Encrypt remote state with KMS, master consistency/replication before caching, link trace_id with OTel, and compare Ansible/Multi-Cloud/Serverless conceptually',
          hint: 'Do not force Serverless before VPC/timeout fundamentals or heavy Ansible labs during Core.'
        }
      }
    },
    'm5-4': {
      title: 'Venom E2E Tests & Deliver HiveBox Phase 5',
      objectives: ['Write End-to-End tests using Venom against the live Kind cluster.'],
      bestPractices: [
        'Test the complete in-cluster flow: /readyz -> /cache -> /store -> /temperature.',
        'Automate Kind cluster creation and teardown inside the CI job for clean E2E verification.'
      ],
      commonFailures: [
        'Starting Venom tests before Kubernetes Pods are Ready.',
        'Forgetting to verify actual data in Valkey and MinIO after /cache and /store.'
      ],
      masteryCriteria: 'CI spins up Kind, deploys the full stack, and passes all Venom E2E assertions.',
      whatYouDo: 'Build the Venom Test Suite and complete Phase 5.',
      deliverable: 'HiveBox Phase 5 closed cleanly.',
      subtasks: {
        'm5-4-s1': {
          text: 'Build Venom E2E Test Suite and run on Kind with the full stack',
          details: 'Cover /version, /temperature, /cache, /store, /readyz, and /metrics',
          hint: 'Wait with kubectl wait --for=condition=ready pod -l app=hivebox --timeout=120s before Venom.'
        },
        'm5-4-s2': {
          text: 'Integrate Venom Test Job automatically in GitHub Actions',
          details: 'Boot Kind, deploy Helm/Kustomize, and execute Venom in CI',
          hint: 'Print kubectl get events and logs in an if: failure() step to debug E2E failures.'
        },
        'm5-4-s3': {
          text: 'Update README with Valkey/MinIO/Terraform architecture & tag v0.3.0',
          details: 'Document local full-stack run instructions',
          hint: 'Include the updated flow diagram from Ingress to Valkey and MinIO.'
        },
        'm5-4-s4': {
          text: 'Merge Phase 5 PR, move card to Done & pass Module 5 Quiz',
          details: 'Score 15/15 on Module 5 Quiz and close the phase',
          hint: 'Review Terraform State, Helm vs Kustomize, and /readyz logic in the quiz.'
        }
      }
    },
    'm6-1': {
      title: 'DevSecOps & Supply Chain Security (Trivy, KCSA & Kyverno)',
      objectives: [
        'Scan container images with Trivy, block critical CVEs, and enforce Least Privilege.',
        'Enable Dependabot and explore Kyverno Policy-as-Code.'
      ],
      bestPractices: [
        'Fail the pipeline automatically when HIGH or CRITICAL CVEs are found in Trivy.',
        'Enable Dependabot to continuously update Python, Docker, and GitHub Actions dependencies.'
      ],
      commonFailures: [
        'Running Trivy without --exit-code 1, allowing vulnerable images to pass.',
        'Flipping Kyverno policies straight to Enforce without testing in Audit mode first.'
      ],
      masteryCriteria: 'Full automation for container, dependency, and cluster policy security.',
      whatYouDo: 'Study DevSecOps & KCSA courses and apply them to HiveBox.',
      deliverable: 'End-to-end hardened supply chain from code to runtime.',
      subtasks: {
        'm6-1-s1': {
          text: 'Enable Trivy Scanner & Dependabot and enforce Least Privilege',
          details: 'Integrate Trivy image/IaC scans and add .github/dependabot.yml',
          hint: 'Only use --ignore-unfixed when justified and documented.'
        },
        'm6-1-s2': {
          text: 'Configure Kyverno policies or KCSA security controls',
          details: 'Block root containers and untagged images via policy-as-code',
          hint: 'Start with validationFailureAction: Audit to avoid breaking existing workloads.'
        },
        'm6-1-s3': {
          text: 'Enforce RBAC, secure Kubernetes Secrets & Pod Security Standards',
          details: 'Scope down ServiceAccount permissions across namespaces',
          hint: 'Set automountServiceAccountToken: false on Pods that do not call the K8s API.'
        },
        'm6-1-s4': {
          text: 'Complete DevSecOps & KCSA labs on KodeKloud',
          details: 'Review supply-chain security, SBOMs, and image signing',
          hint: 'Generate a sample SBOM via trivy image --format spdx-json.'
        }
      }
    },
    'm6-2': {
      title: 'Log Aggregation & Observability (Grafana Loki)',
      objectives: ['Deploy Grafana Loki and replace external SaaS with in-cluster open-source tooling.'],
      bestPractices: [
        'Index only low-cardinality labels in Loki — never user_id or request_id.',
        'Correlate Loki logs with Prometheus metrics in unified Grafana dashboards.'
      ],
      exampleCode: `# LogQL query to trace HiveBox errors:
{app="hivebox", namespace="default"} |= "ERROR" | json`,
      commonFailures: [
        'Turning high-cardinality values into Loki labels and blowing up index size.',
        'Skipping structured JSON logging, making LogQL parsing harder.'
      ],
      masteryCriteria: 'All container logs aggregated and queried smoothly in Grafana Loki.',
      whatYouDo: 'Complete Grafana Loki course (Nourhan M.) and run it inside Kubernetes.',
      deliverable: 'Self-hosted open-source observability and logging stack.',
      subtasks: {
        'm6-2-s1': {
          text: 'Deploy Grafana Loki & Promtail and inspect logs in Grafana',
          details: 'Install Loki stack in Kubernetes and configure the Grafana data source',
          hint: 'Verify Loki via kubectl port-forward and test queries in Grafana Explore.'
        },
        'm6-2-s2': {
          text: 'Master LogQL queries to filter app errors and Ingress logs',
          details: 'Diagnose 5xx errors and locate root causes in logs rapidly',
          hint: 'Use | json and |= "status" to filter structured log lines fast.'
        },
        'm6-2-s3': {
          text: 'Build unified Observability dashboard (Prometheus Metrics + Loki Logs)',
          details: 'Correlate service health signals in one Grafana view',
          hint: 'Place the error log stream beside the HTTP latency panel for instant triage.'
        },
        'm6-2-s4': {
          text: 'Replace paid SaaS tools with self-hosted in-cluster stack',
          details: 'Verify full independence of the in-cluster observability stack',
          hint: 'Version-control Grafana dashboards in ConfigMaps as IaC.'
        }
      }
    },
    'm6-3': {
      title: 'GitOps & Continuous Deployment (Argo CD, ExternalDNS & Cert-Manager)',
      objectives: [
        'Automate deployments via declarative Pull-based GitOps with Argo CD.',
        'Configure ExternalDNS and Cert-Manager for automated TLS certificates.'
      ],
      bestPractices: [
        'Adopt Pull-based GitOps with Git as the single Source of Truth.',
        'Enable automated sync + prune + selfHeal on Argo CD Applications.'
      ],
      commonFailures: [
        'Leaving Argo CD sync manual or forgetting selfHeal.',
        'Hitting Let’s Encrypt Production rate limits during early testing.'
      ],
      masteryCriteria: 'Any GitOps repo update reconciles automatically with valid HTTPS TLS.',
      whatYouDo: 'Complete GitOps with ArgoCD and Ahmed Elfakharany’s Argo CD walkthrough and apply them.',
      deliverable: 'Full GitOps deployment pipeline with automated TLS & DNS.',
      subtasks: {
        'm6-3-s1': {
          text: 'Install Argo CD and enable Auto-Sync & Self-Heal',
          details: 'Connect Argo CD to the manifests repo and verify automatic sync',
          hint: 'Test deleting a Service manually with kubectl delete svc and watch Argo CD restore it.'
        },
        'm6-3-s2': {
          text: 'Configure ExternalDNS & Cert-Manager (Let’s Encrypt)',
          details: 'Set up ClusterIssuer and automated TLS renewal for Ingress',
          hint: 'Debug certificate issuance with kubectl describe certificate,order,challenge.'
        },
        'm6-3-s3': {
          text: 'Test image tag bump in Git triggering automatic Argo CD rollout',
          details: 'Verify safe automated rollout without manual kubectl apply',
          hint: 'Update the image tag in values.yaml and watch Sync Status become Synced/Healthy.'
        },
        'm6-3-s4': {
          text: 'Complete GitOps with ArgoCD labs & multi-environment management',
          details: 'Understand App-of-Apps pattern and automated rollbacks',
          hint: 'Practice rollbacks using argocd app history and argocd app rollback.'
        },
        'm6-3-s5': {
          text: 'Calculate Error Budgets & Incident Lifecycle + Conceptual Istio, AIOps/MCP, MLOps & LLM/RAG',
          details: 'Practice Error Budget math and rollback drills, plus conceptual understanding (no heavy labs) of Istio, AIOps, MLOps & RAG ahead of post-Gate R5',
          hint: 'Keep MLOps, RAG, and Istio conceptual in M6; defer full builds until after M7.'
        }
      }
    },
    'm6-4': {
      title: 'Deliver HiveBox Phase 6 & Launch Upwork',
      objectives: ['Close HiveBox Phase 6 completely and start taking focused Upwork micro-tasks.'],
      bestPractices: [
        'Close core Phase 6 requirements first while keeping optional items (Kyverno/TestKube/Operator) separate.',
        'Showcase the documented HiveBox repo as proof of work on Upwork and GitHub.'
      ],
      exampleCode: `argocd app get hivebox
kubectl get certificate -A
# Update Kanban status & launch focused Upwork proposals`,
      commonFailures: [
        'Delaying Phase 6 delivery by getting bogged down in optional enhancements.',
        'Submitting generic freelance proposals without linking real GitHub deliverables.'
      ],
      masteryCriteria: 'HiveBox completed end-to-end from Phase 1 to Phase 6 at production quality.',
      whatYouDo: 'Finish hardening, document architecture, and launch Upwork micro-task proposals.',
      deliverable: 'Complete HiveBox flagship project in your portfolio.',
      subtasks: {
        'm6-4-s1': {
          text: 'Deliver complete HiveBox Phase 6 on GitHub',
          details: 'Merge Phase 6 PR and close out the HiveBox Kanban board',
          hint: 'Tag final release v1.0.0 after verifying the entire stack.'
        },
        'm6-4-s2': {
          text: 'Start applying for focused Upwork micro-tasks (Docker, Nginx, Backup, CI)',
          details: 'Polish profile with real HiveBox and AutoTele portfolio links',
          hint: 'Target scoped tasks like Dockerizing Python apps or fixing GitHub Actions CI.'
        },
        'm6-4-s3': {
          text: 'Document final HiveBox architecture (Phases 1–6) in a polished README',
          details: 'Add architecture diagram, quickstart commands, and measurable outcomes',
          hint: 'Include an Architecture Decisions section explaining trade-offs.'
        },
        'm6-4-s4': {
          text: 'Pass Module 6 Quiz (15/15) reviewing DevSecOps & GitOps',
          details: 'Verify interview readiness on security and GitOps concepts',
          hint: 'Make sure Pull vs Push CD, Trivy, and Loki are second nature.'
        }
      }
    },
    'm7-1': {
      title: 'Separate End-to-End Capstone Project (Full SDLC + AI/ML Workload)',
      objectives: [
        'Design and build a standalone End-to-End project (separate from HiveBox) combining IaC + CI/CD + K8s + GitOps + Observability.',
        'Include a containerized AI/ML Inference service on Kubernetes monitored by Prometheus.'
      ],
      bestPractices: [
        'Build in a completely separate repository from HiveBox to prove from-scratch architecture skills.',
        'Integrate IaC + CI/CD + Trivy + K8s + Argo CD + Observability + Containerized AI/ML Workload.'
      ],
      exampleCode: `# New standalone Capstone repo (alongside AutoTele):
terraform apply -> GitHub Actions CI/CD -> GHCR -> Argo CD -> K8s + AI Inference Pod`,
      commonFailures: [
        'Putting the capstone inside the HiveBox repository instead of a dedicated repo.',
        'Running heavy AI models without Memory Limits or Startup/Readiness Probes.'
      ],
      masteryCriteria: 'Original documented system with clear architecture, CI/CD, and full observability.',
      whatYouDo: 'Apply strategic end-to-end project blueprints and upgrade AutoTele.',
      deliverable: 'Standalone Capstone repository + upgraded AutoTele documentation.',
      subtasks: {
        'm7-1-s1': {
          text: 'Build standalone Capstone Project combining IaC + CI/CD + K8s + GitOps + Observability',
          details: 'Design an original system in a separate repo with C4 diagrams, Terraform, and Argo CD',
          hint: 'Start with a concise Architecture Decision Record in the new repository.'
        },
        'm7-1-s2': {
          text: 'Deploy containerized AI/ML Inference API on Kubernetes with performance monitoring',
          details: 'Containerize an inference or LLM proxy service with HPA and Prometheus metrics',
          hint: 'Expose a lightweight FastAPI inference endpoint and track p95 latency and memory.'
        },
        'm7-1-s3': {
          text: 'Upgrade AutoTele with architecture diagrams & enhanced CI/CD',
          details: 'Add Dockerfiles, automated tests, and C4 diagrams to the AutoTele repo',
          hint: 'Highlight AutoTele’s multi-worker topology and PostgreSQL integration visually.'
        },
        'm7-1-s4': {
          text: 'Run load & security hardening checks (Trivy + K8s Hardening) + lightweight Golden Path template',
          details: 'Document reliability benchmarks and include a reusable CI/Kustomize template without heavy Backstage IDP',
          hint: 'Embed HPA scaling results and Grafana screenshots in README with a clean Golden Path template.'
        }
      }
    },
    'm7-2': {
      title: 'Fundamentals of SRE & KodeKloud Engineer Practice',
      objectives: ['Master SLIs/SLOs/Error Budgets and complete daily real-world tasks on KodeKloud Engineer.'],
      bestPractices: [
        'Write Blameless Post-mortems focused on systemic root causes and prevention.',
        'Balance feature velocity against Error Budgets to protect production reliability.'
      ],
      commonFailures: [
        'Confusing SLI (measurement), SLO (internal target), and SLA (external contract).',
        'Jumping into fixes before reading logs and identifying root causes.'
      ],
      masteryCriteria: 'Solving realistic production troubleshooting tasks cleanly under time pressure.',
      whatYouDo: 'Complete Fundamentals of SRE and solve KodeKloud Engineer & 100 Days of DevOps tasks.',
      deliverable: 'High operational readiness for daily production troubleshooting.',
      subtasks: {
        'm7-2-s1': {
          text: 'Complete Fundamentals of SRE (Jake P.)',
          details: 'Master SLIs/SLOs/SLAs, Error Budgets, and Incident Management',
          hint: 'Remember: Error Budget = 100% - SLO.'
        },
        'm7-2-s2': {
          text: 'Solve daily challenges on KodeKloud Engineer & 100 Days of DevOps',
          details: 'Execute timed Linux, Docker, Kubernetes, and Git tasks',
          hint: 'Spend 20 minutes daily solving one hands-on task without external hints.'
        },
        'm7-2-s3': {
          text: 'Write a Blameless Post-mortem template for a simulated production outage',
          details: 'Document timeline, root cause, and concrete preventive action items',
          hint: 'Focus on system guardrails and alerts rather than blaming individuals.'
        },
        'm7-2-s4': {
          text: 'Author practical Runbooks for recurring failures',
          details: 'Document triage steps for CPU spikes, disk full, and CrashLoopBackOff',
          hint: 'Structure every runbook with: Symptoms, Diagnostic Commands, Remediation.'
        }
      }
    },
    'm7-3': {
      title: 'CV / LinkedIn Optimization (MIS ATS) & Skills Radar',
      objectives: ['Craft an ATS-friendly CV highlighting Bachelor’s in MIS, HiveBox, AutoTele & Capstone.'],
      bestPractices: [
        'Use strong action verbs with measurable results and avoid complex tables in the CV.',
        'Link HiveBox, AutoTele, and Capstone GitHub repos prominently at the top.'
      ],
      commonFailures: [
        'Using two-column templates or icons that break ATS text parsers.',
        'Listing tool names without tying them to projects or impact.'
      ],
      masteryCriteria: 'Crisp one-page ATS CV with metrics + optimized LinkedIn profile.',
      whatYouDo: 'Draft CV, Cover Letter, and Skills Radar.',
      deliverable: 'Job-ready CV and LinkedIn profile.',
      subtasks: {
        'm7-3-s1': {
          text: 'Craft ATS-ready CV listing Bachelor’s in MIS & project outcomes',
          details: 'Single-page, single-column ATS-parseable resume',
          hint: 'Export as selectable-text PDF with no tables or floating graphics.'
        },
        'm7-3-s2': {
          text: 'Write Cover Letter, update Skills Radar & optimize LinkedIn',
          details: 'Update headline, summary, and featured projects on LinkedIn',
          hint: 'Use a clear headline: Junior DevOps / Cloud Engineer | Python, Docker, K8s, Terraform, CI/CD.'
        },
        'm7-3-s3': {
          text: 'Polish GitHub Profile README & pin HiveBox, AutoTele & Capstone',
          details: 'Optimize the first impression for engineering hiring managers',
          hint: 'Add concise tech-stack summaries to every pinned repository.'
        },
        'm7-3-s4': {
          text: 'Final keyword audit against Junior DevOps / SRE job postings',
          details: 'Ensure resume keywords align honestly with shipped repository evidence',
          hint: 'Compare your CV against 5 live job descriptions in Egypt, Gulf, and Europe.'
        }
      }
    },
    'm7-4': {
      title: 'Mock Interviews, System Design Prep & CKA Readiness',
      objectives: ['Pass technical mock interviews and finalize the CKA exam plan.'],
      bestPractices: [
        'Use the STAR method for behavioral answers and articulate architectural trade-offs clearly.',
        'Practice explaining the full HiveBox architecture from scratch in 5 minutes.'
      ],
      exampleCode: `# Interview Prep Blueprint:
1) 3-min HiveBox & AutoTele Architecture Pitch
2) Linux / Networking / Docker / K8s Troubleshooting Scenarios
3) CI/CD + Terraform + GitOps Trade-offs`,
      commonFailures: [
        'Giving yes/no answers without explaining trade-offs or reasoning.',
        'Hesitating on hands-on Linux and Kubernetes debugging questions.'
      ],
      masteryCriteria: 'Full confidence in Junior DevOps / Cloud / SRE interviews.',
      whatYouDo: 'Complete DevOps Interview Prep and System Design for Interview Prep on KodeKloud.',
      deliverable: 'Full job-market readiness in mid-2027 + CKA exam plan.',
      subtasks: {
        'm7-4-s1': {
          text: 'Complete DevOps Interview Prep & System Design for Interview Prep',
          details: 'Practice real interview scenarios and distributed system design questions',
          hint: 'Practice explaining build speedups and Helm vs Kustomize trade-offs.'
        },
        'm7-4-s2': {
          text: 'Launch intensive job applications & CKA exam preparation',
          details: 'Execute structured applications to local/remote companies alongside CKA mocks',
          hint: 'Rely strictly on kubernetes.io/docs during CKA mock exams.'
        },
        'm7-4-s3': {
          text: 'Complete 3 Mock Interviews and log improvement areas',
          details: 'Practice pitching HiveBox & AutoTele and debugging live failure scenarios',
          hint: 'Write down every tough question and refine an ideal answer in your notes.'
        },
        'm7-4-s4': {
          text: 'Pass Final Module 7 Quiz (15/15) & close the core roadmap',
          details: 'Finish Modules 1–7 completely before unlocking the Bonus Track',
          hint: 'Once Module 7 is closed, you can safely explore the advanced AI Infra Bonus Track.'
        }
      }
    }
  }
};
