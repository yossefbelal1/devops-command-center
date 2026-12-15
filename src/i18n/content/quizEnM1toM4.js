export const quizEnM1toM4 = {
  'module-1': {
    title: 'Module 1: Welcome to the DevOps World',
    description:
      'Practical quiz on SDLC stages, Agile vs DevOps vs DevSecOps, Shift-Left Security, CALMS pillars, 12-Factor App intro, and Kanban + Pull Request discipline.',
    questions: {
      'q1-1': {
        question:
          'Shortly after launching a new production feature, the team notices a sudden spike in API latency two hours post-release. Which SDLC stage is directly responsible for detecting this behavior and feeding improvement data back to the team?',
        options: [
          'Build stage, because it packages artifacts and measures file sizes',
          'Monitor stage, because it collects metrics and logs and triggers production alerts',
          'Plan stage, because it defines business requirements before coding',
          'Code stage, because it relies on peer review in Git'
        ],
        hint: 'Think of the infinite DevOps loop: which stage follows Operate and feeds real telemetry back into Plan?',
        explanation:
          'The Monitor stage tracks production performance and availability (Metrics, Logs, Traces), fires alerts on latency regressions, and feeds actionable telemetry into the next planning cycle.'
      },
      'q1-2': {
        question:
          'A company practices Scrum and finishes every two-week Sprint on time, yet shipping code to production takes an extra 3 weeks of manual handoffs between developers and operations. What is the most accurate diagnosis?',
        options: [
          'Adopting DevOps means eliminating all Agile ceremonies',
          'The team needs two-month Sprints to fix deployment delays',
          'The programming language is too slow and must be rewritten',
          'The team practices Agile but lacks DevOps automation and shared delivery ownership'
        ],
        hint: 'Where does Agile typically stop, and where does DevOps bridge the gap to production?',
        explanation:
          'Agile accelerates iteration between product and developers, whereas DevOps extends that flow all the way through production operations using CI/CD, automation, and shared ownership.'
      },
      'q1-3': {
        question:
          'During pre-release QA one day before launch, SQL injection flaws and hardcoded API keys are repeatedly discovered, delaying releases by a week. Which action best aligns with Shift-Left Security?',
        options: [
          'Integrate secret scanning, SAST, and linting automatically in the IDE and on every Pull Request',
          'Defer security checks until after production release to ship faster',
          'Hire a larger manual QA team two days before release',
          'Ban developers from using any third-party libraries'
        ],
        hint: '"Left" means moving earlier in the SDLC (local development and early CI).',
        explanation:
          'Shift-Left moves testing and security gates earlier into the developer IDE and CI pipeline on every PR, catching defects when they are orders of magnitude cheaper and faster to fix.'
      },
      'q1-4': {
        question:
          'What is the core difference between placing a manual security gate at the end of deployment vs adopting true DevSecOps culture?',
        options: [
          'DevSecOps removes security engineers from the organization completely',
          'DevSecOps only means putting a firewall in front of servers',
          'In DevSecOps, security is automated, continuous, and a shared responsibility across every stage from code to runtime',
          'A single late manual gate is faster because it scans code only once'
        ],
        hint: 'Think about why "Sec" sits in the middle of DevSecOps rather than at the end.',
        explanation:
          'DevSecOps embeds automated security checks (SAST, container scanning, policy checks) into every phase of CI/CD as a shared responsibility rather than a late bottleneck.'
      },
      'q1-5': {
        question:
          'An enterprise purchased expensive CI/CD and monitoring tools, yet teams still blame each other during outages and refuse to share deployment ownership. Which DevOps pillar was neglected?',
        options: [
          'Cloud Storage',
          'Hardware Scaling',
          'Virtualization',
          'Culture & Shared Ownership'
        ],
        hint: 'Tools alone cannot fix siloed teams.',
        explanation:
          'DevOps starts with Culture—breaking down silos and building trust and shared ownership—before Automation and Measurement can deliver lasting value.'
      },
      'q1-6': {
        question:
          'Your engineering manager wants to measure software delivery improvement after adopting DevOps rather than counting hours worked or commit counts. Which metric set is the industry standard?',
        options: [
          'Lines of code written per developer per day',
          'DORA Metrics: Deployment Frequency, Lead Time for Changes, Change Failure Rate, MTTR',
          'RAM usage on developer laptops',
          'Number of weekly team meetings attended'
        ],
        hint: 'Look for the four standard metrics balancing delivery speed and operational stability.',
        explanation:
          'DORA metrics measure both throughput (Deployment Frequency, Lead Time for Changes) and stability (Change Failure Rate, MTTR), giving a balanced view.'
      },
      'q1-7': {
        question:
          'A team increased Deployment Frequency from monthly to 10x/day, but Change Failure Rate jumped from 4% to 38% and MTTR spiked. What is the sound engineering conclusion?',
        options: [
          'Performance is great because speed is the only goal in DevOps',
          'Stop using Git and go back to manual FTP uploads',
          'Speed increased at the expense of quality gates, automated tests, and rollback strategy—quality guardrails must be strengthened',
          'A 38% Change Failure Rate is normal and does not affect users'
        ],
        hint: 'Speed without tests, observability, and fast rollback simply pushes bugs to production faster.',
        explanation:
          'Throughput and stability are coupled; frequent deployments without automated test gates, Canary/Rollback mechanisms, and observability lead to recurring outages.'
      },
      'q1-8': {
        question:
          'A developer committed a database URL and password inside `config.py` to Git, forcing separate Docker images to be built for Dev, Staging, and Prod. Which 12-Factor App principle was violated?',
        options: [
          'Factor III (Config): Store config and secrets in Environment Variables decoupled from code',
          'Factor IX (Disposability): Fast startup and graceful shutdown',
          'Factor XI (Logs): Treat logs as event streams to stdout',
          'Factor I (Codebase): One codebase tracked in version control'
        ],
        hint: 'Environment differences should never require changing code or rebuilding the image.',
        explanation:
          '12-Factor Config requires storing environment-specific settings in Environment Variables so the exact same immutable build artifact runs across Dev, Staging, and Prod.'
      },
      'q1-9': {
        question:
          'A web app stores user sessions and uploaded files on the container’s local disk. When scaled to two replicas behind a Load Balancer, users get randomly logged out. Which principle was violated?',
        options: [
          'Admin Processes',
          'Dev/Prod Parity',
          'Processes (Stateless & Share-Nothing): App processes must be stateless and persist state in external Backing Services',
          'Build, Release, Run'
        ],
        hint: 'Where should shared state live when multiple replicas serve requests?',
        explanation:
          '12-Factor Processes must be stateless and share-nothing; sessions belong in external stores like Valkey/Redis and uploaded files in Object Storage like S3/MinIO.'
      },
      'q1-10': {
        question:
          'Why does the 12-Factor App recommend writing logs as an event stream to `stdout` instead of managing log rotation files inside the application?',
        options: [
          'Because `stdout` is slower and prevents disk usage',
          'To hide error messages from developers',
          'Because Linux does not support writing text files',
          'Because the execution environment (Docker/Kubernetes/Log Collector) uniformly aggregates, routes, and stores logs'
        ],
        hint: 'Decouple app logic from log aggregation infrastructure.',
        explanation:
          'Apps emit unbuffered logs to stdout/stderr, while the runtime platform (Fluent Bit, Promtail/Loki) handles collection, indexing, and retention.'
      },
      'q1-11': {
        question:
          'On the HiveBox Kanban board, 9 cards have been stuck in "In Progress" for one developer for two weeks with nothing moving to "Done". What is the right corrective action?',
        options: [
          'Enforce a WIP (Work In Progress) Limit and finish open tasks before pulling new ones',
          'Create 5 new cards in Todo to compensate for slowness',
          'Delete the In Progress column and move cards straight to Done',
          'Abandon Kanban and track tasks over email'
        ],
        hint: 'Too many parallel open tasks cause context switching and stall delivery.',
        explanation:
          'Kanban relies on WIP limits to reduce context switching, surface bottlenecks early, and enforce "stop starting, start finishing."'
      },
      'q1-12': {
        question:
          'What is the main engineering reason for banning direct pushes to `main` and requiring Pull Requests even on solo projects like HiveBox?',
        options: [
          'To slow down code commits unnecessarily',
          'To trigger automated CI checks, keep changes small and reviewable, and preserve a clean audit trail before merging',
          'Because GitHub technically forbids editing files on `main`',
          'To shrink Git repository disk size'
        ],
        hint: 'What runs automatically whenever a Pull Request is opened before merge?',
        explanation:
          'Protected branches with PRs ensure every change passes CI tests and security scans, keeping commits atomic, auditable, and easy to revert.'
      },
      'q1-13': {
        question:
          'Why does the Dynamic DevOps Roadmap build HiveBox iteratively (v0.0.1 → API → K8s → Cache/Storage → GitOps) in one repo rather than building the entire architecture on day one?',
        options: [
          'To rewrite the project from scratch in every phase',
          'Because GitHub rejects commits with more than 10 files',
          'Because Kubernetes cannot run simple Python scripts',
          'To avoid premature complexity, validate each layer with testable value, and mirror real production system evolution'
        ],
        hint: 'Compare Iterative MVP delivery vs Big Bang architecture.',
        explanation:
          'Iterative delivery reduces technical risk by proving each layer (code, container, CI, orchestration, observability) before adding the next.'
      },
      'q1-14': {
        question:
          'A junior engineer accidentally broke production by running a destructive migration command. In a DevOps post-mortem, what is the first question to ask?',
        options: [
          'Who is at fault and why didn’t they read the docs?',
          'How many points should be docked from their annual review?',
          'Why did the system and operational guardrails allow a dangerous command to run without automated verification or protection?',
          'How do we hide this outage from other teams?'
        ],
        hint: 'Blameless Post-mortems focus on systemic gaps, not blaming individuals.',
        explanation:
          'Human error is inevitable; SRE/DevOps focuses on improving automated guardrails (staging checks, least privilege, confirmation gates) so the same mistake cannot recur regardless of who is on call.'
      },
      'q1-15': {
        question:
          'A Python app works on a developer’s Windows machine (Python 3.12) but fails on the production RHEL server (Python 3.9). What is this issue called and what is the root fix?',
        options: [
          'Environment Drift — solved by packaging runtime dependencies in containers for Dev/Prod Parity',
          'Network Latency — solved by upgrading internet bandwidth',
          'Memory Leak — solved by increasing swap space',
          'Race Condition — solved by removing logs'
        ],
        hint: 'Which 12-Factor principle addresses "Works on my machine"?',
        explanation:
          'Environment Drift violates Dev/Prod Parity; packaging the application and its exact runtime dependencies in a Container Image guarantees consistency everywhere.'
      }
    }
  },
  'module-2': {
    title: 'Module 2: Basics — DevOps Core',
    description:
      'Practical quiz on RHEL Linux (systemd, journalctl, permissions, inodes), network troubleshooting, Git & Conventional Commits, Docker core, the 6 Python DevOps libraries + FastAPI, and production Bash scripts.',
    questions: {
      'q2-1': {
        question:
          '`hivebox.service` stopped unexpectedly on a RHEL server. Which command displays the timestamped logs for ONLY this service since the last system boot?',
        options: [
          'systemctl list-units --all',
          'dmesg | grep network',
          'journalctl -u hivebox.service -b',
          'cat /etc/systemd/system/hivebox.service'
        ],
        hint: 'Filter the systemd journal by unit (`-u`) and current boot (`-b`).',
        explanation:
          '`journalctl -u hivebox.service -b` filters systemd logs for that specific unit during the current boot, pinpointing exit codes and error messages.'
      },
      'q2-2': {
        question:
          'An app fails to write temp files with `No space left on device`, yet `df -h` shows 40% free space on `/var`. What is the most logical next check?',
        options: [
          'Check CPU usage with `top`',
          'Change directory permissions to 777',
          'Restart the SSH service',
          'Run `df -i` to check for Inode exhaustion caused by millions of tiny files'
        ],
        hint: 'A filesystem can run out of capacity in two ways: blocks or file metadata slots.',
        explanation:
          'Every file on ext4/xfs consumes an Inode; millions of tiny files can exhaust all Inodes even while block space remains free, which `df -i` immediately reveals.'
      },
      'q2-3': {
        question:
          'You created `/opt/scripts/healthcheck.sh` with mode `640` owned by `root:devops`. A regular user in the `devops` group runs `/opt/scripts/healthcheck.sh` and gets `Permission denied`. Why?',
        options: [
          'Scripts cannot run inside `/opt`',
          'Mode 640 grants read/write to owner and read-only to group without the execute bit `x`',
          'RHEL blocks running any `.sh` script',
          'The group needs write permission `w` to execute a script'
        ],
        hint: 'Decode octal 640 into r/w/x bits for owner, group, and others.',
        explanation:
          'Octal `640` is `rw-r-----`: the group has read (`4`) only, lacking execute (`x`). Granting `chmod 750` (plus `x` on parent directories) allows group execution.'
      },
      'q2-4': {
        question:
          'A FastAPI app runs on RHEL port 8000 and responds locally to `curl localhost:8000`, but connections from another machine on the LAN time out. Which two commands check the listening interface and firewall first?',
        options: [
          'lsblk and fdisk -l',
          'git status and git log',
          'ss -tulpn | grep 8000 (verify 0.0.0.0 vs 127.0.0.1) and firewall-cmd --list-all',
          'chmod +x /etc/hosts and ping 127.0.0.1'
        ],
        hint: 'Verify the app binds to all interfaces rather than loopback only, and check firewalld rules.',
        explanation:
          'Binding to `127.0.0.1:8000` rejects external traffic, and RHEL `firewalld` blocks non-allowed ports by default; `ss -tulpn` and `firewall-cmd --list-all` diagnose both.'
      },
      'q2-5': {
        question:
          'Why run `dig +short api.opensensemap.org` or `nslookup` before debugging HTTP when an external API call fails?',
        options: [
          'To verify whether DNS resolves the domain name to a valid IP address or DNS is failing',
          'To compress TCP packets for faster transfer',
          'To issue a new TLS certificate for the domain',
          'To start a Docker container automatically'
        ],
        hint: 'Name resolution happens before any TCP connection can be opened.',
        explanation:
          '`dig` tests DNS resolution directly and reveals NXDOMAIN, SERVFAIL, or DNS timeout errors before HTTP debugging.'
      },
      'q2-6': {
        question:
          'You added the `/temperature` endpoint to HiveBox. Which commit message follows Conventional Commits accurately for changelog and SemVer tooling?',
        options: [
          'updated code and fixed stuff',
          'Version 2 added today!!!',
          'feat(api): add /temperature endpoint with openSenseMap integration',
          'git commit -m "done"'
        ],
        hint: 'Standard format starts with change type (`feat`, `fix`) + optional scope + colon.',
        explanation:
          'Conventional Commits uses `<type>(<scope>): <description>`, such as `feat(api): ...` for new features (Minor) and `fix:` for bug fixes (Patch).'
      },
      'q2-7': {
        question:
          'While opening a Pull Request from `feature/bash-check` into `main`, a Merge Conflict appears in `README.md`. What is the safe resolution workflow?',
        options: [
          'Run `git push --force` directly onto `main`',
          'Ignore the conflict because GitHub resolves it randomly',
          'Delete the repository and recreate it',
          'Fetch `main`, merge or rebase onto your feature branch locally, resolve conflicts, re-run tests, and push to the feature branch'
        ],
        hint: 'Always resolve conflicts on the feature branch after pulling the latest `main`.',
        explanation:
          'Pull `origin/main` into your feature branch, resolve conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), verify tests pass, and `git push` to update the PR cleanly.'
      },
      'q2-8': {
        question:
          'FastAPI listens inside a container on port `8000`, and you want to reach it from the host browser on port `8080`. What is the correct `-p` flag in `docker run`?',
        options: [
          'docker run -p 8080:8000 hivebox:0.0.1',
          'docker run -p 8000:8080 hivebox:0.0.1',
          'docker run -e PORT=8080:8000 hivebox:0.0.1',
          'docker run --expose 8080 hivebox:0.0.1'
        ],
        hint: '`-p` order is always `HOST_PORT:CONTAINER_PORT`.',
        explanation:
          '`-p <host_port>:<container_port>` maps host port `8080` to container port `8000`, whereas `--expose` only documents metadata without publishing to the host.'
      },
      'q2-9': {
        question:
          'After installing Docker on RHEL VM, running `docker ps` as user `yossef` fails with `permission denied while trying to connect to the Docker daemon socket`. What is the standard fix?',
        options: [
          'Docker Daemon is broken; uninstall and reinstall Docker',
          'Add the user to the `docker` group (or enable Rootless Docker) so they can access `/var/run/docker.sock`, then re-login',
          'Run Docker only from inside `/root`',
          'Rename `/var/run/docker.sock` to `.exe`'
        ],
        hint: 'The Docker socket is owned by `root:docker`.',
        explanation:
          'Adding the user via `usermod -aG docker $USER` (and refreshing the login session) or using Rootless Docker grants non-sudo access safely.'
      },
      'q2-10': {
        question:
          'Why create a virtual environment (`python3 -m venv .venv`) and freeze dependencies into `requirements.txt` instead of running global `pip install` on RHEL?',
        options: [
          'To skip writing a `Dockerfile`',
          'Because `pip` never works without `venv` on Linux',
          'Because `venv` compiles Python into C automatically',
          'To isolate per-project dependencies and avoid version conflicts or breaking RHEL system tools that rely on system Python'
        ],
        hint: 'RHEL’s `dnf` package manager depends on system Python libraries.',
        explanation:
          'Virtual environments prevent version clashes across projects, protect OS Python packages, and ensure `pip freeze > requirements.txt` captures only project dependencies.'
      },
      'q2-11': {
        question:
          'In a Python script calling `openSenseMap API` with `requests`, what is the best practice to avoid hanging forever or silently swallowing HTTP errors?',
        options: [
          'Call `requests.get(url)` with no arguments and print `response.text`',
          'Call `json.dumps()` before sending the GET request',
          'Pass `timeout=(5, 10)` and call `response.raise_for_status()` inside `try/except requests.RequestException` before `response.json()`',
          'Wrap the request in an infinite `while True` loop with no delay'
        ],
        hint: 'By default, `requests.get()` has no timeout and does not raise on 404/500.',
        explanation:
          'Always specify `timeout` and call `raise_for_status()` with `RequestException` handling so hanging sockets and HTTP errors fail cleanly.'
      },
      'q2-12': {
        question:
          'You need to invoke a Linux command from Python passing a `username` variable received from an API request. Which `subprocess` pattern prevents Command Injection?',
        options: [
          'subprocess.run(["id", username], shell=False, check=True, capture_output=True, text=True)',
          'os.system("id " + username)',
          'subprocess.run(f"id {username}", shell=True)',
          'eval(f"id {username}")'
        ],
        hint: 'Never invoke a shell (`shell=True`) with untrusted string interpolation; pass an argument array.',
        explanation:
          'Passing `["id", username]` with `shell=False` passes `username` as a literal OS argument without shell interpretation of metacharacters like `;` or `&&`.'
      },
      'q2-13': {
        question:
          'In FastAPI, you define `@app.get("/sensors/{box_id}")` with Python type hints (`box_id: str`) and a Pydantic response model. What built-in benefits do you get immediately?',
        options: [
          'Automatic PostgreSQL database creation inside the same container',
          'Automatic input/output data validation and interactive OpenAPI/Swagger docs at `/docs`',
          'Automatic Kubernetes cluster provisioning when starting `uvicorn`',
          'Background Terraform test execution'
        ],
        hint: 'Remember why FastAPI pairs type hints with Pydantic.',
        explanation:
          'FastAPI leverages type hints and Pydantic for automatic request/response validation, serialization, and interactive OpenAPI docs at `/docs`.'
      },
      'q2-14': {
        question:
          'At the top of a RHEL maintenance Bash script, you see `set -euo pipefail`. What does `o pipefail` specifically do and why is it critical in CI/CD?',
        options: [
          'Prints every line before executing it',
          'Closes all network connections during execution',
          'Disables environment variables inside the script',
          'Makes a pipeline (`cmd1 | cmd2`) return the exit code of the first failing command instead of only the last command'
        ],
        hint: 'Without `pipefail`, what is the exit status of `failing_cmd | tee log.txt`?',
        explanation:
          'By default Bash returns the exit code of the last command in a pipe (`tee`, which succeeds), masking earlier failures. `pipefail` ensures any failed stage fails the pipeline.'
      },
      'q2-15': {
        question:
          'You write a Bash script that creates a temp file with `mktemp` and must delete it automatically whether the script succeeds, fails, or is interrupted with `Ctrl+C`. What is the standard mechanism?',
        options: [
          'Define a `cleanup` function and register `trap cleanup EXIT INT TERM`',
          'Put `rm -f "$TMPFILE"` only on the very last line',
          'Run `chmod 000 "$TMPFILE"` at the start',
          'Wrap the script in an infinite `for` loop'
        ],
        hint: 'Which Bash built-in intercepts exit and termination signals?',
        explanation:
          '`trap cleanup EXIT INT TERM` guarantees cleanup runs on normal exit, errors (`-e`), or signals, whereas a trailing `rm` is skipped on early exit.'
      }
    }
  },
  'module-3': {
    title: 'Module 3: Start — Laying the Foundation',
    description:
      'Practical quiz on modular code architecture, Pylint, pytest unit testing with mocking, Docker Best Practices (Multi-stage, Non-root, Hadolint), GitHub Actions CI, OIDC/ARC, and OpenSSF Scorecard.',
    questions: {
      'q3-1': {
        question:
          'In HiveBox, env config, openSenseMap calls, averaging logic, and FastAPI routes initially lived in one `main.py` file. What is the direct benefit of splitting them into modules (`config.py`, `sensors.py`, `app.py`)?',
        options: [
          'Doubles network card throughput',
          'Reduces repository files to one',
          'Enables isolated unit testing, reduces coupling, and simplifies maintenance and reuse',
          'Eliminates the need for `requirements.txt`'
        ],
        hint: 'Why is averaging logic hard to unit-test when tightly coupled to live HTTP calls and FastAPI routes?',
        explanation:
          'Separation of concerns lets you unit-test temperature averaging independently from network I/O and web framework routing.'
      },
      'q3-2': {
        question:
          'You added `pylint src/` to GitHub Actions CI. When should the Pylint step fail a Pull Request build?',
        options: [
          'Whenever `pylint` exits non-zero due to errors or score falling below `--fail-under`',
          'Only when a filename exceeds 10 characters',
          'Whenever source code includes docstrings',
          'Pylint formats disks and does not inspect code'
        ],
        hint: 'How do CI runners determine pass vs fail for any linter step?',
        explanation:
          'Pylint checks code quality and PEP8 compliance; returning a non-zero exit code or scoring below `--fail-under` blocks broken code from merging into `main`.'
      },
      'q3-3': {
        question:
          'You are testing `/temperature` in `pytest`, which calls the live `openSenseMap API`. What is the risk of hitting the real API inside CI unit tests, and what is the proper fix?',
        options: [
          'Delete the `/temperature` test and test manually post-deploy',
          'Retry the test 100 times until it passes once',
          'Tests become slow and flaky when internet or upstream API blips occur; use `monkeypatch` or `unittest.mock.patch` to mock responses',
          'Copy live API data into the `Dockerfile`'
        ],
        hint: 'Unit tests must be fast, deterministic, and network-isolated.',
        explanation:
          'Hitting external APIs introduces flakiness unrelated to your code. Mocking lets you deterministically test success, empty payloads, and timeouts in milliseconds.'
      },
      'q3-4': {
        question:
          'HiveBox specs require excluding sensor readings older than 1 hour from the average temperature. How should a `pytest` unit test verify this rule cleanly?',
        options: [
          'Sleep for 1 hour in CI between tests',
          'Manually change the GitHub Actions runner clock',
          'Only assert HTTP 200 OK without checking the returned value',
          'Freeze time or pass relative mock timestamps (one 10m old, one 90m old) and assert the stale reading is excluded'
        ],
        hint: 'Control timestamps via mock fixtures or time freezing.',
        explanation:
          'Testing boundary conditions with mocked fresh and stale timestamps validates the 1-hour filter deterministically in milliseconds.'
      },
      'q3-5': {
        question:
          'A Python Docker image grew to 980MB because `gcc`, `build-essential`, and `pip` caches stayed in the final image. What is the security and operational impact of rewriting it as a Multi-stage Build?',
        options: [
          'Copy only built packages into a lean runtime image (e.g. `python:3.11-slim`), shrinking image size, removing compilers, and reducing attack surface',
          'Doubles the image size by keeping both stages',
          'Prevents the container from reading env vars',
          'Removes the need for `CMD` or `ENTRYPOINT`'
        ],
        hint: 'Stage 1 builds dependencies; Stage 2 ships only runtime artifacts.',
        explanation:
          'Multi-stage builds discard build toolchains and caches, producing smaller, faster-pulling images with far fewer packages and CVEs.'
      },
      'q3-6': {
        question:
          'Every time you edit one line in `app.py`, Docker re-downloads and reinstalls all `requirements.txt` packages during `docker build`. What `Dockerfile` ordering fixes this?',
        options: [
          'Run `COPY . .` then `RUN pip install -r requirements.txt`',
          'Copy `requirements.txt` and run `pip install` first, then `COPY src/ ...` in a later layer',
          'Always pass `docker build --no-cache`',
          'Delete `.dockerignore` to speed up builds'
        ],
        hint: 'Docker invalidates layer cache from the first modified layer onward.',
        explanation:
          'Installing `requirements.txt` before copying source code lets Docker reuse the cached dependency layer whenever `requirements.txt` is unchanged.'
      },
      'q3-7': {
        question:
          'Why is adding `USER appuser` (non-root) in a `Dockerfile` a golden rule of container security?',
        options: [
          '`USER appuser` compresses image size by 50%',
          'Docker refuses to run more than one root container',
          'Non-root users automatically bypass firewalls',
          'Running as `root` increases container breakout impact and allows modifying system files if an app flaw is exploited'
        ],
        hint: 'Principle of Least Privilege inside the container.',
        explanation:
          'Running as an unprivileged UID limits blast radius upon compromise and satisfies Kubernetes Pod Security Standards.'
      },
      'q3-8': {
        question:
          'Running `hadolint Dockerfile` warns about `DL3008: Pin versions in apt get install` and using `:latest` in `FROM`. Why fix these warnings?',
        options: [
          'Only to improve terminal colors',
          'To speed up writing `README.md`',
          'To ensure reproducible builds and prevent unexpected breakage when moving tags or upstream packages change',
          'To convert the Dockerfile into a Helm Chart'
        ],
        hint: 'What happens if you build today vs next month using a mutable `:latest` tag?',
        explanation:
          'Pinning base image tags/digests and package versions ensures deterministic, repeatable builds across developer machines and CI.'
      },
      'q3-9': {
        question:
          'In `.github/workflows/ci.yml`, you want the image build/push job to run ONLY if `pylint`, `pytest`, and `hadolint` jobs succeed. How do you express that dependency?',
        options: [
          'Use `needs: [lint, test]` on the build/push job',
          'Split jobs into separate repos and trigger manually',
          'Add `if: always()` on the deploy step',
          'Run `sleep 60` at the start of the build job'
        ],
        hint: 'GitHub Actions jobs run in parallel by default unless dependencies are declared.',
        explanation:
          '`needs` enforces execution order and skips downstream jobs if any upstream check fails, unlike `if: always()` which runs even on failure.'
      },
      'q3-10': {
        question:
          'In a CI smoke test, you ran `docker run -d -p 8000:8000` and immediately ran `curl -f http://localhost:8000/version` on the next line, intermittently failing with `Connection refused`. Why?',
        options: [
          'The image is corrupted inside GitHub Actions',
          'Race condition: `curl` ran before FastAPI finished booting inside the container; fix with a retry/healthcheck wait loop',
          'Port 8000 is reserved for Windows on GitHub runners',
          'Replace `curl` with `git pull`'
        ],
        hint: '`docker run -d` returns as soon as the container starts, not when the HTTP server is listening.',
        explanation:
          'Waiting with `curl --retry` or a bounded readiness loop removes startup race conditions and eliminates flaky CI smoke tests.'
      },
      'q3-11': {
        question:
          'Why is GitHub Actions **OIDC (OpenID Connect)** recommended for authenticating to AWS/Cloud instead of storing long-lived `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` secrets?',
        options: [
          'Static AWS keys expire after one hour automatically',
          'GitHub Secrets do not support English strings',
          'OIDC removes internet requirements from builds',
          'OIDC issues short-lived, scoped temporary credentials via IAM trust policies without static keys that could leak or need manual rotation'
        ],
        hint: 'Eliminate standing long-lived credentials.',
        explanation:
          'OIDC exchanges a signed, repo/branch-scoped JWT for temporary cloud STS tokens, eliminating static credential leakage risks.'
      },
      'q3-12': {
        question:
          'An organization needs self-hosted GitHub Actions runners inside its private Kubernetes cluster that spin up ephemeral Pods per workflow and autoscale. What is the standard tool?',
        options: [
          'Actions Runner Controller (ARC) on Kubernetes',
          'Jenkins Master-Agent Plugin',
          'Manual CronJob on a RHEL host',
          'Installing GitHub Desktop on every node'
        ],
        hint: 'Official Kubernetes operator for self-hosted GitHub runners.',
        explanation:
          'ARC is a Kubernetes operator that provisions ephemeral runner Pods on demand, scales with workflow queue depth, and tears down cleanly after each job.'
      },
      'q3-13': {
        question:
          'After enabling **OpenSSF Scorecard** on HiveBox, `Pinned-Dependencies` and `Token-Permissions` scored low. What change raises the security score?',
        options: [
          'Grant `GITHUB_TOKEN` `write-all` and pin actions to `@main`',
          'Make private repos public without a LICENSE',
          'Restrict workflow `permissions` to least privilege (`read-all` default) and pin GitHub Actions to full Commit SHAs instead of mutable tags like `@v4`',
          'Disable branch protection on `main`'
        ],
        hint: 'OpenSSF checks least-privilege `GITHUB_TOKEN` scopes and protection against tag hijacking.',
        explanation:
          'Pinning actions by full SHA prevents supply-chain tag hijacking, and scoped `permissions` limit blast radius if a workflow step is compromised.'
      },
      'q3-14': {
        question:
          'What is the practical difference between `actions/cache` and `actions/upload-artifact` in GitHub Actions?',
        options: [
          'No difference; both push images to Docker Hub',
          '`actions/cache` stores DB passwords publicly unencrypted',
          '`upload-artifact` works only on Linux while `cache` works only on Windows',
          '`actions/cache` reuses dependencies across future runs to speed up builds, while `upload-artifact` saves build outputs/reports for jobs or downloads in the current run'
        ],
        hint: 'One accelerates repeated builds; the other preserves outputs/reports from a run.',
        explanation:
          'Use `actions/cache` for `pip` or Docker build layers across runs, and `upload-artifact` for test reports, binaries, or SBOMs produced by a workflow run.'
      },
      'q3-15': {
        question:
          'You added `ci.yml` to the repository, yet a collaborator merged a Pull Request even though `pytest` failed. What GitHub setting is missing?',
        options: [
          'Renaming the file to `cd.yml`',
          'Enabling Branch Protection Rules (or Rulesets) on `main` requiring specific Status Checks to pass before merge',
          'Adding `#required` in Python files',
          'Reducing the number of `pytest` tests'
        ],
        hint: 'CI only reports status; what actually blocks the Merge button?',
        explanation:
          'Workflows report check statuses, but Branch Protection / Rulesets enforce required checks before allowing a PR merge.'
      }
    }
  },
  'module-4': {
    title: 'Module 4: Expand — Constructing a Shell',
    description:
      'In-depth quiz on 12-Factor App, Kubernetes architecture & objects (Kind, Ingress-Nginx, Probes, HPA), Prometheus `/metrics` & Grafana, AWS Core services, and System Design patterns.',
    questions: {
      'q4-1': {
        question:
          'In HiveBox Phase 4, `SENSEBOX_IDS` is passed via an environment variable instead of hardcoding it. What benefit does this unlock in Kubernetes?',
        options: [
          'Compiles Python to binaries automatically',
          'Speeds up physical sensors in Germany',
          'Removes the need for a Kubernetes Service',
          'Reuse the exact same container image across Dev, Staging, and Prod while changing only ConfigMap/Env Vars'
        ],
        hint: 'Build once, run anywhere with different config.',
        explanation:
          'Decoupling config from the image satisfies 12-Factor Config & Build/Release/Run so one immutable image serves all environments.'
      },
      'q4-2': {
        question:
          'When you run `kubectl apply -f deployment.yaml`, which Control Plane component receives the request, validates auth/schema, and writes desired state to `etcd`?',
        options: ['kube-apiserver', 'kubelet', 'kube-proxy', 'Container Runtime (containerd)'],
        hint: 'The sole component that talks directly to `etcd`.',
        explanation:
          '`kube-apiserver` is the central front-end of the Kubernetes Control Plane, handling auth, admission, validation, and `etcd` persistence.'
      },
      'q4-3': {
        question:
          'After deploying, a Pod stays `Pending` and `kubectl describe pod` shows `0/2 nodes are available: 2 Insufficient memory`. Which component made this decision and why?',
        options: [
          'CoreDNS failed to resolve the image name',
          'kube-scheduler found no node with enough unallocated memory to satisfy `resources.requests.memory`',
          'Ingress-Nginx closed port 80',
          'etcd ran out of log space'
        ],
        hint: 'Remember: `requests` controls scheduling placement, whereas `limits` caps runtime usage.',
        explanation:
          '`kube-scheduler` places Pods based on `resources.requests`; if no node has enough available requested memory, the Pod stays `Pending`.'
      },
      'q4-4': {
        question:
          'One app hangs in an internal deadlock needing a restart, while another takes 20s to warm a large cache at startup. Which probes fit each case?',
        options: [
          'Readiness Probe to restart the deadlocked app, Liveness Probe for initial cache loading',
          'NodePort Service instead of probes',
          'Remove all probes and use HPA',
          'Liveness Probe to restart the deadlocked container, and Startup/Readiness Probe to hold traffic until ready without killing slow startups'
        ],
        hint: 'Liveness = "Should I restart?", Readiness = "Should Service send traffic?", Startup = "Has boot finished?"',
        explanation:
          'Failing `livenessProbe` restarts the container; failing `readinessProbe` pulls it from Service Endpoints; `startupProbe` protects slow-booting apps.'
      },
      'q4-5': {
        question:
          'In local Kind, you deployed a `ClusterIP` Service and an `Ingress` backed by `Ingress-Nginx` routing `/temperature` to it. Why does the app Service NOT need type `LoadBalancer`?',
        options: [
          'Kind deletes Services when Ingress exists',
          '`ClusterIP` exposes a public internet IP automatically',
          'Ingress-Nginx acts as a Layer 7 Reverse Proxy inside the cluster and routes internally to the `ClusterIP` Service’s Endpoints',
          '`Ingress` operates only at Layer 2 Data Link'
        ],
        hint: 'From a single Ingress entry point, how does traffic reach multiple internal services?',
        explanation:
          'The Ingress Controller terminates external HTTP/TLS and routes at Layer 7 directly to internal `ClusterIP` Service Pod Endpoints.'
      },
      'q4-6': {
        question:
          'You created an HPA targeting 70% CPU, but `kubectl get hpa` shows `<unknown>/70%` and never scales. What are the two most common causes?',
        options: [
          'Missing `metrics-server` in the cluster or missing `resources.requests.cpu` on the Pod spec',
          'Using `ClusterIP` instead of `NodePort`',
          'Writing YAML instead of JSON manifests',
          'Running more than one container in the cluster'
        ],
        hint: 'Where does HPA read live CPU usage and what baseline does it divide by?',
        explanation:
          'HPA needs `metrics-server` for live utilization metrics and `resources.requests.cpu` as the denominator for percentage calculation.'
      },
      'q4-7': {
        question:
          'A Pod enters `CrashLoopBackOff` with last termination reason `OOMKilled (Exit Code 137)`. What is the exact diagnosis and fix?',
        options: [
          'Image missing from registry; fix `imagePullSecrets`',
          'Container exceeded `resources.limits.memory` and was killed by the Linux kernel OOM killer; inspect memory usage/leaks and adjust limits appropriately',
          'Disk full of logs; delete `ConfigMap`',
          'YAML syntax error in Ingress'
        ],
        hint: 'OOM = Out Of Memory; Exit Code 137 = 128 + 9 (SIGKILL).',
        explanation:
          '`OOMKilled` (137) means the kernel cgroup OOM killer terminated the process for breaching its memory limit; profile memory/leaks and right-size limits.'
      },
      'q4-8': {
        question:
          'How does Prometheus collect `/metrics` from HiveBox by default, and how do `Counter` and `Gauge` differ?',
        options: [
          'App pushes metrics over UDP; `Counter` decreases over time',
          '`Gauge` does not accept decimal numbers',
          'Prometheus queries the SQL database directly',
          'Prometheus pulls metrics periodically via HTTP (`scrape`); `Counter` only increases monotonically (e.g. requests) while `Gauge` goes up and down (e.g. temperature/memory)'
        ],
        hint: 'Pull/Scrape model: cumulative totals vs current fluctuating values.',
        explanation:
          'Prometheus scrapes HTTP `/metrics` endpoints. Use `Counter` for cumulative counts (analyzed via `rate()`) and `Gauge` for point-in-time values like temperature or RAM.'
      },
      'q4-9': {
        question:
          'You have a Counter metric `http_requests_total` and want to graph requests per second (RPS) in Grafana over a 5-minute window. Which PromQL query is right?',
        options: [
          'rate(http_requests_total[5m])',
          'sum(http_requests_total)',
          'avg_over_time(http_requests_total[5m])',
          'delta(http_requests_total)'
        ],
        hint: 'The standard per-second rate function for Counters that handles counter resets.',
        explanation:
          '`rate(http_requests_total[5m])` computes per-second average increase over 5m and automatically handles Pod restart counter resets.'
      },
      'q4-10': {
        question:
          'An app on an AWS EC2 instance only needs to read objects from one specific S3 Bucket. What is the most secure way to grant this access?',
        options: [
          'Put Root User keys in EC2 environment variables',
          'Make the S3 Bucket Public Read to the entire internet',
          'Attach an IAM Role (via Instance Profile) with `s3:GetObject` scoped to that Bucket ARN',
          'Commit IAM User keys in Git'
        ],
        hint: 'Prefer temporary IAM Roles over static credentials on AWS compute.',
        explanation:
          'EC2 Instance Profiles deliver short-lived, auto-rotated credentials via instance metadata with least-privilege ARN scoping.'
      },
      'q4-11': {
        question:
          'You placed a database in a Private Subnet and the web app in a Public Subnet in an AWS VPC. Why should the DB lack a Public IP and use a restricted Security Group?',
        options: [
          'To reduce EBS disk usage',
          'Because Security Groups replace the Linux OS',
          'Because AWS technically bans databases in Public Subnets',
          'To isolate the DB from the public internet and allow inbound traffic solely from the app’s Security Group on the DB port'
        ],
        hint: 'Defense in Depth in VPC network design.',
        explanation:
          'Private Subnets have no direct Internet Gateway route, and SG-to-SG referencing restricts DB access exclusively to authorized app instances.'
      },
      'q4-12': {
        question:
          'What is the proper architectural role for Amazon S3 vs Amazon ECR on AWS?',
        options: [
          'S3 runs containers; ECR stores relational databases',
          'ECR is a managed private Docker/OCI container registry, while S3 is durable Object Storage for files, backups, static assets, and Terraform state',
          'Both are DNS routing services',
          'ECR only stores Terraform state files'
        ],
        hint: 'ECR = Elastic Container Registry.',
        explanation:
          'ECR stores and scans container images integrated with EKS/ECS, while S3 provides high-durability object storage for assets, backups, and state.'
      },
      'q4-13': {
        question:
          'A read service receives 5,000 req/s for weather data that updates every 5 minutes, hammering the DB and upstream API. Which System Design pattern fits best?',
        options: [
          'Skip caching and call the upstream API on every request',
          'Write CSV files onto local Pod disk per request',
          'Apply Cache-Aside with a fast in-memory store (Valkey/Redis) and a 5-minute TTL',
          'Scale down to 1 Pod'
        ],
        hint: 'Absorb hot reads in RAM with an explicit expiration window.',
        explanation:
          'Cache-Aside with a 5m TTL serves hot reads in sub-millisecond memory latency while shielding databases and rate-limited upstream APIs.'
      },
      'q4-14': {
        question:
          'During user registration, the server sends a welcome email and processes a large image, taking 6 seconds and blocking the UI. How do you fix this architecturally?',
        options: [
          'Decouple heavy async tasks by publishing a job to a Message Queue (RabbitMQ/SQS) for background workers and returning an immediate HTTP response',
          'Increase browser timeout to 10 minutes',
          'Move image processing into DNS',
          'Stop sending emails and processing images'
        ],
        hint: 'Async processing & decoupling between interactive API path and background work.',
        explanation:
          'Message queues keep the API responsive, absorb traffic spikes (load leveling), and enable reliable worker retries on transient failures.'
      },
      'q4-15': {
        question:
          'What is the architectural difference between Database **Replication** and Kubernetes **Self-Healing**?',
        options: [
          'Self-Healing replicates databases across AWS and Azure automatically',
          'Both mean taking monthly manual backups onto external disks',
          'Replication copies data across nodes for HA and read scaling, whereas K8s Self-Healing restarts/reschedules failed Pods to match desired state',
          'Replication works only with text files'
        ],
        hint: 'One protects data durability and read throughput; the other maintains compute availability.',
        explanation:
          'Database replication protects against node loss and scales reads (Read Replicas), while Kubernetes reconciliation loops self-heal failed Pods.'
      }
    }
  }
};
