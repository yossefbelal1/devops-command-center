import io
import json
import os
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import HTTPServer
from unittest import mock

import server


class _FakeHttpResponse:
    def __init__(self, payload_obj, status=200):
        self._body = json.dumps(payload_obj).encode("utf-8")
        self.status = status

    def read(self, n=-1):
        if n is None or n < 0:
            return self._body
        return self._body[:n]

    def getcode(self):
        return self.status

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        return False


def _sample_canonical_doc(last_updated="2026-12-12"):
    return {
        "schema_version": "1.1.0",
        "project": "sre-dev-roadmap",
        "last_updated": last_updated,
        "items": [
            {
                "id": "module-01",
                "category": "module",
                "title": "Module 1",
                "status": "Completed",
                "applicable": True,
            },
            {
                "id": "hivebox-phase-1",
                "category": "hivebox",
                "title": "HiveBox Phase 1",
                "status": "Completed",
                "applicable": True,
                "governance_note": {
                    "status": "Needs Review",
                    "note": "Repository metadata has fork: false; kept separate from learning workflow completion.",
                },
            },
        ],
    }


class CanonicalProgressServerTests(unittest.TestCase):
    def setUp(self):
        self.cache = server.CanonicalProgressCache()

    def test_primary_fetch_and_ttl_cache_hit(self):
        calls = []
        now = [100.0]

        def fake_opener(req, timeout=5.0):
            calls.append(req.full_url)
            return _FakeHttpResponse(_sample_canonical_doc("2026-12-12"))

        code1, body1 = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=60,
            cache=self.cache,
            opener=fake_opener,
            clock=lambda: now[0],
        )
        self.assertEqual(code1, 200)
        self.assertTrue(body1["ok"])
        self.assertEqual(body1["source"], "github_pages")
        self.assertFalse(body1["cached"])
        self.assertFalse(body1["stale"])
        self.assertEqual(len(calls), 1)

        # Within TTL -> served from cache without calling opener
        now[0] = 125.0
        code2, body2 = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=60,
            cache=self.cache,
            opener=fake_opener,
            clock=lambda: now[0],
        )
        self.assertEqual(code2, 200)
        self.assertTrue(body2["cached"])
        self.assertFalse(body2["stale"])
        self.assertAlmostEqual(body2["cacheAgeSec"], 25.0, places=2)
        self.assertEqual(len(calls), 1)

        # force_refresh bypasses TTL
        now[0] = 130.0
        code3, body3 = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=60,
            cache=self.cache,
            opener=fake_opener,
            clock=lambda: now[0],
            force_refresh=True,
        )
        self.assertEqual(code3, 200)
        self.assertFalse(body3["cached"])
        self.assertEqual(len(calls), 2)

    def test_fallback_to_raw_github_when_primary_fails(self):
        calls = []

        def fake_opener(req, timeout=5.0):
            calls.append(req.full_url)
            if "primary" in req.full_url:
                raise urllib.error.HTTPError(
                    req.full_url, 503, "Service Unavailable", hdrs=None, fp=io.BytesIO(b"")
                )
            return _FakeHttpResponse(_sample_canonical_doc("2026-12-13"))

        code, body = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=60,
            cache=self.cache,
            opener=fake_opener,
            clock=lambda: 10.0,
        )
        self.assertEqual(code, 200)
        self.assertTrue(body["ok"])
        self.assertEqual(body["source"], "github_raw")
        self.assertFalse(body["cached"])
        self.assertEqual(len(calls), 2)
        self.assertEqual(len(body["errors"]), 1)

    def test_stale_cache_served_when_both_upstreams_fail(self):
        now = [10.0]

        def seed_opener(req, timeout=5.0):
            return _FakeHttpResponse(_sample_canonical_doc("2026-12-12"))

        code1, _ = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=10,
            cache=self.cache,
            opener=seed_opener,
            clock=lambda: now[0],
        )
        self.assertEqual(code1, 200)

        now[0] = 50.0

        def failing_opener(req, timeout=5.0):
            raise urllib.error.URLError("network down token=secret_abc")

        code2, body2 = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=10,
            cache=self.cache,
            opener=failing_opener,
            clock=lambda: now[0],
        )
        self.assertEqual(code2, 200)
        self.assertTrue(body2["ok"])
        self.assertEqual(body2["status"], "stale")
        self.assertTrue(body2["stale"])
        self.assertTrue(body2["cached"])
        self.assertIsNotNone(body2["data"])
        self.assertNotIn("secret_abc", json.dumps(body2))

    def test_unavailable_and_secret_redaction_when_no_cache(self):
        def failing_opener(req, timeout=5.0):
            raise ValueError("auth failed ghp_1234567890ABCDEF and Bearer my.secret.jwt")

        code, body = server.fetch_canonical_progress(
            primary_url="https://primary.example/progress.json",
            fallback_url="https://fallback.example/progress.json",
            ttl_seconds=60,
            cache=self.cache,
            opener=failing_opener,
            clock=lambda: 10.0,
        )
        self.assertEqual(code, 502)
        self.assertFalse(body["ok"])
        self.assertEqual(body["status"], "unavailable")
        self.assertIsNone(body["data"])
        serialized = json.dumps(body)
        self.assertNotIn("ghp_1234567890ABCDEF", serialized)
        self.assertNotIn("my.secret.jwt", serialized)
        self.assertIn("[REDACTED]", serialized)

    def test_http_handler_canonical_and_local_state_endpoints(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            dist_dir = os.path.join(tmpdir, "dist")
            os.makedirs(dist_dir, exist_ok=True)
            with open(os.path.join(dist_dir, "index.html"), "w", encoding="utf-8") as f:
                f.write("<!doctype html><html><body>ok</body></html>")

            data_dir = os.path.join(tmpdir, "server_data")
            state_file = os.path.join(data_dir, "user_state.json")
            backup_file = os.path.join(data_dir, "user_state.backup.json")
            tmp_file = os.path.join(data_dir, "user_state.json.tmp")

            mock_doc = _sample_canonical_doc("2026-12-13")

            with (
                mock.patch.object(server, "DIST_DIR", dist_dir),
                mock.patch.object(server, "SERVER_DATA_DIR", data_dir),
                mock.patch.object(server, "USER_STATE_FILE", state_file),
                mock.patch.object(server, "USER_STATE_BACKUP_FILE", backup_file),
                mock.patch.object(server, "USER_STATE_TMP_FILE", tmp_file),
                mock.patch.object(
                    server,
                    "fetch_canonical_progress",
                    return_value=(
                        200,
                        {
                            "ok": True,
                            "status": "ok",
                            "readOnly": True,
                            "source": "github_pages",
                            "cached": False,
                            "stale": False,
                            "fetchedAt": "2026-12-13T00:00:00Z",
                            "error": None,
                            "data": mock_doc,
                        },
                    ),
                ),
            ):
                httpd = HTTPServer(("127.0.0.1", 0), server.DistHandler)
                port = httpd.server_address[1]
                thread = threading.Thread(target=httpd.serve_forever, daemon=True)
                thread.start()
                try:
                    local_opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
                    # GET /api/canonical-progress
                    with local_opener.open(
                        f"http://127.0.0.1:{port}/api/canonical-progress", timeout=5
                    ) as resp:
                        self.assertEqual(resp.status, 200)
                        self.assertEqual(
                            resp.headers.get("Cache-Control"), "no-store, must-revalidate"
                        )
                        payload = json.loads(resp.read().decode("utf-8"))
                        self.assertTrue(payload["ok"])
                        self.assertTrue(payload["readOnly"])
                        self.assertEqual(payload["data"]["last_updated"], "2026-12-13")

                    # POST /api/canonical-progress rejected as read-only (405)
                    req_post_canon = urllib.request.Request(
                        f"http://127.0.0.1:{port}/api/canonical-progress",
                        data=b"{}",
                        headers={"Content-Type": "application/json"},
                        method="POST",
                    )
                    with self.assertRaises(urllib.error.HTTPError) as ctx:
                        local_opener.open(req_post_canon, timeout=5)
                    self.assertEqual(ctx.exception.code, 405)

                    # POST /api/state & GET /api/state preserve local-only fields
                    local_state = {
                        "language": "en",
                        "targetWeeklyHours": 9.0,
                        "activeTimer": {"topicId": "m2-5", "isRunning": True},
                        "studySessions": [{"id": "s1", "actualActiveMinutes": 45}],
                        "topicNotes": {"m2-5": "Local study note"},
                    }
                    req_post_state = urllib.request.Request(
                        f"http://127.0.0.1:{port}/api/state",
                        data=json.dumps({"state": local_state}).encode("utf-8"),
                        headers={"Content-Type": "application/json"},
                        method="POST",
                    )
                    with local_opener.open(req_post_state, timeout=5) as resp:
                        self.assertEqual(resp.status, 200)

                    with local_opener.open(
                        f"http://127.0.0.1:{port}/api/state", timeout=5
                    ) as resp:
                        state_resp = json.loads(resp.read().decode("utf-8"))
                        self.assertEqual(state_resp["state"]["language"], "en")
                        self.assertEqual(state_resp["state"]["targetWeeklyHours"], 9.0)
                        self.assertEqual(state_resp["state"]["activeTimer"]["topicId"], "m2-5")
                        self.assertEqual(
                            state_resp["state"]["topicNotes"]["m2-5"], "Local study note"
                        )

                    # Sibling prefix traversal (e.g. /../dist_secret/secret.txt) must be forbidden (403/404, never 200)
                    sibling_dir = os.path.join(tmpdir, "dist_secret")
                    os.makedirs(sibling_dir, exist_ok=True)
                    with open(os.path.join(sibling_dir, "secret.txt"), "w", encoding="utf-8") as sf:
                        sf.write("TOP_SECRET")
                    with self.assertRaises(urllib.error.HTTPError) as trav_ctx:
                        local_opener.open(
                            f"http://127.0.0.1:{port}/../dist_secret/secret.txt", timeout=5
                        )
                    self.assertEqual(trav_ctx.exception.code, 403)
                finally:
                    httpd.shutdown()
                    httpd.server_close()

    def test_non_http_url_scheme_rejected(self):
        code, body = server.fetch_canonical_progress(
            primary_url="file:///etc/passwd",
            fallback_url="ftp://example.com/progress.json",
            ttl_seconds=60,
            cache=self.cache,
            clock=lambda: 10.0,
        )
        self.assertEqual(code, 502)
        self.assertFalse(body["ok"])
        self.assertEqual(len(body["errors"]), 2)
        self.assertIn("http or https", json.dumps(body["errors"]))


if __name__ == "__main__":
    unittest.main()
