import json
import os
import re
import shutil
import socket
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler

try:
    from http.server import ThreadingHTTPServer as HttpServerClass
except ImportError:
    from http.server import HTTPServer as HttpServerClass

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DIST_DIR = os.path.join(BASE_DIR, "dist")
SERVER_DATA_DIR = os.path.join(BASE_DIR, "server_data")
USER_STATE_FILE = os.path.join(SERVER_DATA_DIR, "user_state.json")
USER_STATE_BACKUP_FILE = os.path.join(SERVER_DATA_DIR, "user_state.backup.json")
USER_STATE_TMP_FILE = os.path.join(SERVER_DATA_DIR, "user_state.json.tmp")
HOST = "0.0.0.0"
PORT = 8080

CANONICAL_PROGRESS_PRIMARY_URL = (
    os.environ.get("CANONICAL_PROGRESS_PRIMARY_URL")
    or "https://yossefbelal1.github.io/sre-dev-roadmap/data/progress.json"
)
CANONICAL_PROGRESS_FALLBACK_URL = (
    os.environ.get("CANONICAL_PROGRESS_FALLBACK_URL")
    or "https://raw.githubusercontent.com/yossefbelal1/sre-dev-roadmap/main/static/data/progress.json"
)


def _read_positive_int_env(name, default):
    try:
        val = int(os.environ.get(name, str(default)))
        return val if val >= 0 else default
    except ValueError:
        return default


def _read_positive_float_env(name, default):
    try:
        val = float(os.environ.get(name, str(default)))
        return val if val > 0 else default
    except ValueError:
        return default


CANONICAL_PROGRESS_TTL_SECONDS = _read_positive_int_env("CANONICAL_PROGRESS_TTL_SECONDS", 60)
CANONICAL_PROGRESS_TIMEOUT_SECONDS = _read_positive_float_env("CANONICAL_PROGRESS_TIMEOUT_SECONDS", 5.0)
CANONICAL_MAX_BYTES = 5 * 1024 * 1024

_SECRET_PATTERN = re.compile(
    r"(ghp_[A-Za-z0-9_]+|github_pat_[A-Za-z0-9_]+|Bearer\s+[A-Za-z0-9._\-]+|token=[A-Za-z0-9._\-]+)",
    re.IGNORECASE,
)


def utc_now_iso():
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def sanitize_error_message(exc_or_msg):
    """Return a concise, token-free error description safe for API responses."""
    raw = str(exc_or_msg or "Unknown error").strip()
    cleaned = _SECRET_PATTERN.sub("[REDACTED]", raw)
    if len(cleaned) > 220:
        cleaned = cleaned[:217] + "..."
    return cleaned


class CanonicalProgressCache:
    """Thread-safe short-TTL in-memory cache for canonical progress snapshots."""

    def __init__(self):
        self._lock = threading.Lock()
        self._entry = None

    def get_snapshot(self):
        with self._lock:
            return dict(self._entry) if self._entry is not None else None

    def set_snapshot(self, *, data, source, upstream_url, fetched_at_iso, fetched_monotonic):
        with self._lock:
            self._entry = {
                "data": data,
                "source": source,
                "upstream_url": upstream_url,
                "fetched_at_iso": fetched_at_iso,
                "fetched_monotonic": fetched_monotonic,
            }

    def clear(self):
        with self._lock:
            self._entry = None


CANONICAL_CACHE = CanonicalProgressCache()


def _fetch_json_url(url, *, opener=urllib.request.urlopen, timeout_seconds=5.0):
    parsed_url = urllib.parse.urlsplit(url)
    if parsed_url.scheme.lower() not in {"http", "https"} or not parsed_url.netloc:
        raise ValueError("Unsupported canonical progress URL scheme; expected http or https")
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/json",
            "User-Agent": "devops-command-center/1.0",
        },
        method="GET",
    )
    with opener(req, timeout=timeout_seconds) as resp:
        status = getattr(resp, "status", None)
        if status is None and hasattr(resp, "getcode"):
            status = resp.getcode()
        if status is not None and int(status) >= 400:
            raise ValueError(f"HTTP {status}")
        raw_bytes = resp.read(CANONICAL_MAX_BYTES + 1)
        if len(raw_bytes) > CANONICAL_MAX_BYTES:
            raise ValueError("Canonical progress payload exceeded 5MB safety limit")
        parsed = json.loads(raw_bytes.decode("utf-8"))
        if not isinstance(parsed, dict) or not isinstance(parsed.get("items"), list):
            raise ValueError("Invalid canonical progress schema: expected JSON object with 'items' list")
        return parsed


def fetch_canonical_progress(
    *,
    primary_url=None,
    fallback_url=None,
    ttl_seconds=None,
    timeout_seconds=None,
    cache=None,
    opener=urllib.request.urlopen,
    clock=time.monotonic,
    force_refresh=False,
):
    """Fetch read-only canonical progress.json with short TTL cache and raw GitHub fallback."""
    primary = primary_url if primary_url is not None else CANONICAL_PROGRESS_PRIMARY_URL
    fallback = fallback_url if fallback_url is not None else CANONICAL_PROGRESS_FALLBACK_URL
    ttl = CANONICAL_PROGRESS_TTL_SECONDS if ttl_seconds is None else max(0, int(ttl_seconds))
    timeout = (
        CANONICAL_PROGRESS_TIMEOUT_SECONDS
        if timeout_seconds is None
        else float(timeout_seconds)
    )
    target_cache = cache if cache is not None else CANONICAL_CACHE

    now_mono = float(clock())
    snapshot = target_cache.get_snapshot()
    if snapshot is not None and not force_refresh and ttl > 0:
        age = max(0.0, now_mono - float(snapshot["fetched_monotonic"]))
        if age < ttl:
            return 200, {
                "ok": True,
                "status": "ok",
                "readOnly": True,
                "source": snapshot["source"],
                "upstreamUrl": snapshot["upstream_url"],
                "cached": True,
                "stale": False,
                "cacheAgeSec": round(age, 2),
                "cacheTtlSec": ttl,
                "fetchedAt": snapshot["fetched_at_iso"],
                "error": None,
                "errors": [],
                "data": snapshot["data"],
            }

    attempts = [
        ("github_pages", primary),
        ("github_raw", fallback),
    ]
    errors = []
    for source_name, url in attempts:
        if not url:
            continue
        try:
            parsed = _fetch_json_url(url, opener=opener, timeout_seconds=timeout)
            fetched_at = utc_now_iso()
            target_cache.set_snapshot(
                data=parsed,
                source=source_name,
                upstream_url=url,
                fetched_at_iso=fetched_at,
                fetched_monotonic=float(clock()),
            )
            return 200, {
                "ok": True,
                "status": "ok",
                "readOnly": True,
                "source": source_name,
                "upstreamUrl": url,
                "cached": False,
                "stale": False,
                "cacheAgeSec": 0.0,
                "cacheTtlSec": ttl,
                "fetchedAt": fetched_at,
                "error": None,
                "errors": errors,
                "data": parsed,
            }
        except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, OSError, UnicodeDecodeError, json.JSONDecodeError, ValueError) as exc:
            errors.append({
                "source": source_name,
                "message": sanitize_error_message(exc),
            })

    if snapshot is not None:
        age = max(0.0, float(clock()) - float(snapshot["fetched_monotonic"]))
        return 200, {
            "ok": True,
            "status": "stale",
            "readOnly": True,
            "source": snapshot["source"],
            "upstreamUrl": snapshot["upstream_url"],
            "cached": True,
            "stale": True,
            "cacheAgeSec": round(age, 2),
            "cacheTtlSec": ttl,
            "fetchedAt": snapshot["fetched_at_iso"],
            "error": "Canonical upstream refresh failed; serving stale cached snapshot.",
            "errors": errors,
            "data": snapshot["data"],
        }

    return 502, {
        "ok": False,
        "status": "unavailable",
        "readOnly": True,
        "source": None,
        "upstreamUrl": None,
        "cached": False,
        "stale": False,
        "cacheAgeSec": None,
        "cacheTtlSec": ttl,
        "fetchedAt": utc_now_iso(),
        "error": "Unable to load canonical progress from primary or fallback upstream.",
        "errors": errors,
        "data": None,
    }


def get_lan_ip():
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"


class DistHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".json": "application/json; charset=utf-8",
        ".webmanifest": "application/manifest+json; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def _send_json(self, status_code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _handle_get_state(self):
        if not os.path.isfile(USER_STATE_FILE):
            self._send_json(200, {"ok": True, "state": None, "updatedAt": None})
            return

        try:
            with open(USER_STATE_FILE, "r", encoding="utf-8") as f:
                raw = json.load(f)
            if isinstance(raw, dict) and "state" in raw and isinstance(raw["state"], dict):
                state = raw["state"]
                updated_at = raw.get("updatedAt") or state.get("updatedAt")
            elif isinstance(raw, dict):
                state = raw
                updated_at = raw.get("updatedAt")
            else:
                state = None
                updated_at = None
            self._send_json(200, {"ok": True, "state": state, "updatedAt": updated_at})
        except (OSError, json.JSONDecodeError) as exc:
            self._send_json(500, {"ok": False, "error": f"Failed to read state: {exc}"})

    def _handle_post_state(self):
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "Invalid Content-Length"})
            return

        if content_length <= 0 or content_length > 10 * 1024 * 1024:
            self._send_json(400, {"ok": False, "error": "Invalid request body size"})
            return

        try:
            raw_body = self.rfile.read(content_length)
            payload = json.loads(raw_body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            self._send_json(400, {"ok": False, "error": f"Invalid JSON: {exc}"})
            return

        if not isinstance(payload, dict) or not isinstance(payload.get("state"), dict):
            self._send_json(
                400,
                {"ok": False, "error": "Request body must be a JSON object with a 'state' object"},
            )
            return

        state = payload["state"]
        updated_at = state.get("updatedAt") or payload.get("updatedAt") or utc_now_iso()
        state["updatedAt"] = updated_at

        record = {
            "ok": True,
            "updatedAt": updated_at,
            "state": state,
        }

        try:
            os.makedirs(SERVER_DATA_DIR, exist_ok=True)
            if os.path.isfile(USER_STATE_FILE):
                shutil.copy2(USER_STATE_FILE, USER_STATE_BACKUP_FILE)

            with open(USER_STATE_TMP_FILE, "w", encoding="utf-8") as tmp_f:
                json.dump(record, tmp_f, ensure_ascii=False, indent=2)
                tmp_f.flush()
                os.fsync(tmp_f.fileno())

            os.replace(USER_STATE_TMP_FILE, USER_STATE_FILE)
            self._send_json(200, {"ok": True, "updatedAt": updated_at})
        except OSError as exc:
            self._send_json(500, {"ok": False, "error": f"Failed to persist state: {exc}"})

    def _handle_get_canonical_progress(self, query_string=""):
        params = urllib.parse.parse_qs(query_string, keep_blank_values=False)
        refresh_vals = [v.lower() for v in params.get("refresh", [])]
        force_refresh = any(v in {"1", "true", "yes"} for v in refresh_vals)
        status_code, payload = fetch_canonical_progress(force_refresh=force_refresh)
        self._send_json(status_code, payload)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        request_path = parsed.path
        if request_path == "/api/state":
            self._handle_get_state()
            return
        if request_path == "/api/canonical-progress":
            self._handle_get_canonical_progress(parsed.query)
            return

        rel_path = request_path.lstrip("/")
        full_path = os.path.normpath(os.path.join(DIST_DIR, rel_path))
        dist_root = os.path.normpath(DIST_DIR)

        try:
            in_dist = os.path.commonpath([full_path, dist_root]) == dist_root
        except ValueError:
            in_dist = False
        if not in_dist:
            self.send_error(403, "Forbidden")
            return

        # Serve real static files/directories if they exist; otherwise fallback to index.html for SPA routes
        if rel_path and os.path.isfile(full_path):
            return super().do_GET()

        # Do not rewrite missing static assets (e.g., .js, .css, .png, .svg, .ico, .map, .json) to HTML
        _, ext = os.path.splitext(rel_path)
        if ext and ext.lower() not in {".html"}:
            self.send_error(404, "File not found")
            return

        self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        request_path = urllib.parse.urlsplit(self.path).path
        if request_path == "/api/state":
            self._handle_post_state()
            return
        if request_path == "/api/canonical-progress":
            self._send_json(
                405,
                {
                    "ok": False,
                    "readOnly": True,
                    "error": "Canonical progress is read-only. Update progress via the sre-dev-roadmap pipeline.",
                },
            )
            return
        self._send_json(404, {"ok": False, "error": "Unknown API endpoint"})

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def log_message(self, format, *args):
        sys.stdout.write(f"[{self.log_date_time_string()}] {format % args}\n")


def is_port_in_use(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        return s.connect_ex(("127.0.0.1", port)) == 0


class ReusableHttpServer(HttpServerClass):
    allow_reuse_address = True


if __name__ == "__main__":
    if not os.path.isdir(DIST_DIR):
        print(f"Error: Build directory not found at {DIST_DIR}. Run 'npm run build' first.")
        sys.exit(1)

    if is_port_in_use(PORT):
        print(f"Server already running on http://localhost:{PORT}. Opening browser...")
        webbrowser.open(f"http://localhost:{PORT}")
        sys.exit(0)

    lan_ip = get_lan_ip()
    print("=" * 60)
    print("   Youssef.DevOps Command Center Server")
    print(f"   Serving: {DIST_DIR}")
    print(f"   Local:   http://localhost:{PORT}")
    print(f"   LAN:     http://{lan_ip}:{PORT}")
    print(f"   State:   {USER_STATE_FILE}")
    print("=" * 60)
    webbrowser.open(f"http://localhost:{PORT}")

    try:
        httpd = ReusableHttpServer((HOST, PORT), DistHandler)
        print("Server active on 0.0.0.0:8080. Keep this window open while using the app.")
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
