import json
import os
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from unittest import mock

from playwright.sync_api import sync_playwright

import server


def _build_mock_canonical_doc():
    sections_m1 = [
        {
            "id": f"sec-1-{i}",
            "category": "section",
            "title": f"1.{i} Section",
            "track": "Track A",
            "applicable": True,
            "status": "Completed",
            "study_stages": {"studied": True, "quiz_completed": True, "reviewed": True},
        }
        for i in range(1, 8)
    ]
    sections_m2 = [
        {
            "id": "sec-2-1",
            "category": "section",
            "title": "2.1 Code - Python Fundamentals",
            "track": "Track A",
            "applicable": True,
            "status": "Studied",
            "study_stages": {"studied": True, "quiz_completed": False, "reviewed": False},
            "subtopic_coverage": {"checked": 14, "total": 14},
            "assessment_metadata": {
                "section_id": "sec-2-1",
                "question_count": 5,
                "topic_coverage": {"covered": 14, "total": 14},
                "score": 4,
                "critical_gaps": [],
                "remediation_status": "in_progress",
                "assessment_date": "2026-12-12",
            },
        },
        {
            "id": "sec-2-2",
            "category": "section",
            "title": "2.2 Code - Common Development Tools",
            "track": "Track A",
            "applicable": True,
            "status": "Completed",
            "study_stages": {"studied": True, "quiz_completed": True, "reviewed": True},
            "subtopic_coverage": {"checked": 10, "total": 10},
        },
        {
            "id": "sec-2-3",
            "category": "section",
            "title": "2.3 Code - Git Basics",
            "track": "Track A",
            "applicable": True,
            "status": "Completed",
            "study_stages": {"studied": True, "quiz_completed": True, "reviewed": True},
            "subtopic_coverage": {"checked": 18, "total": 18},
        },
        {
            "id": "sec-2-4",
            "category": "section",
            "title": "2.4 Operating System - Linux Fundamentals",
            "track": "Track A",
            "applicable": True,
            "status": "Studied",
            "study_stages": {"studied": True, "quiz_completed": False, "reviewed": False},
            "subtopic_coverage": {"checked": 13, "total": 13},
        },
    ]

    return {
        "schema_version": "1.1.0",
        "project": "sre-dev-roadmap",
        "last_updated": "2026-12-13",
        "experience_summary": {
            "learning_stage": "Module 2 -> Python DevOps Libraries Integrated Practical Recall Lab",
            "practical_implementation": "Module 1 Completed & HiveBox P2 Completed",
            "operational_experience_years": 0,
            "separation_note": "Official Roadmap % tracks official sections only.",
        },
        "completion_manifest": {
            "modules": {
                "module-01": {
                    "official_sections": [f"sec-1-{i}" for i in range(1, 8)],
                    "extension_sections": ["ext-1-1"],
                    "module_quiz": "quiz-m1",
                    "module_interview": "interview-m1",
                    "practical_labs": ["lab-m1"],
                    "hivebox_phase": "hivebox-phase-1",
                },
                "module-02": {
                    "official_sections": ["sec-2-1", "sec-2-2", "sec-2-3", "sec-2-4"],
                    "extension_sections": ["ext-2-1"],
                    "module_quiz": "quiz-m2",
                    "module_interview": "interview-m2",
                    "practical_labs": ["m2-python-libs-recall"],
                    "hivebox_phase": "hivebox-phase-2",
                },
            }
        },
        "items": [
            {"id": "module-01", "category": "module", "title": "Module 1", "status": "Completed", "applicable": True},
            {"id": "module-02", "category": "module", "title": "Module 2", "status": "In Progress", "applicable": True},
            *sections_m1,
            *sections_m2,
            {
                "id": "ext-1-1",
                "category": "extension_section",
                "title": "M1 Extension",
                "status": "Needs Review",
                "applicable": True,
                "study_stages": {"studied": True, "quiz_completed": False, "reviewed": False},
            },
            {
                "id": "ext-2-1",
                "category": "extension_section",
                "title": "M2 Extension A",
                "status": "In Progress",
                "applicable": True,
                "study_stages": {"studied": False, "quiz_completed": False, "reviewed": False},
            },
            {"id": "quiz-m1", "category": "quiz", "title": "Module 1 Quiz", "status": "Completed", "applicable": True},
            {"id": "quiz-m2", "category": "quiz", "title": "Module 2 Quiz", "status": "Not Started", "applicable": True},
            {"id": "interview-m1", "category": "interview", "title": "Module 1 Interview", "status": "Completed", "applicable": True},
            {"id": "interview-m2", "category": "interview", "title": "Module 2 Interview", "status": "Not Started", "applicable": True},
            {"id": "lab-m1", "category": "lab", "title": "Module 1 Lab", "status": "Completed", "applicable": True},
            {"id": "m2-python-libs-recall", "category": "supporting", "title": "Python Libs Recall", "status": "In Progress", "applicable": True},
            {
                "id": "hivebox-phase-1",
                "category": "hivebox",
                "title": "HiveBox Phase 1",
                "status": "Completed",
                "applicable": True,
                "evidence_urls": ["https://github.com/yossefbelal1/Hivebox"],
                "completion_date": "2026-12-12",
                "governance_note": {
                    "status": "Needs Review",
                    "note": "Repository metadata has fork: false; kept separate from learning workflow completion.",
                },
            },
            {
                "id": "hivebox-phase-2",
                "category": "hivebox",
                "title": "HiveBox Phase 2",
                "status": "Completed",
                "applicable": True,
                "evidence_urls": ["https://github.com/yossefbelal1/Hivebox/pull/6"],
                "completion_date": "2026-12-12",
            },
            {"id": "gate-r0", "category": "gate", "title": "Gate R0", "status": "Not Started", "applicable": True},
            {"id": "capstone-module-7", "category": "capstone", "title": "Capstone", "status": "Not Started", "applicable": True},
        ],
        "history": [],
    }


def _make_mock_upstream_handler(doc_bytes):
    class MockUpstream(BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(doc_bytes)))
            self.end_headers()
            self.wfile.write(doc_bytes)

        def log_message(self, format, *args):
            pass

    return MockUpstream


class PlaywrightRuntimeSmokeTest(unittest.TestCase):
    def test_dist_and_server_with_mocked_canonical_progress(self):
        self.assertTrue(
            os.path.isdir(server.DIST_DIR),
            f"Missing dist/ directory at {server.DIST_DIR}; run 'npm run build' first.",
        )

        mock_doc = _build_mock_canonical_doc()
        doc_bytes = json.dumps(mock_doc).encode("utf-8")
        upstream = HTTPServer(("127.0.0.1", 0), _make_mock_upstream_handler(doc_bytes))
        upstream_port = upstream.server_address[1]
        upstream_thread = threading.Thread(target=upstream.serve_forever, daemon=True)
        upstream_thread.start()

        cache = server.CanonicalProgressCache()
        with tempfile.TemporaryDirectory() as tmpdir:
            data_dir = os.path.join(tmpdir, "server_data")
            state_file = os.path.join(data_dir, "user_state.json")
            backup_file = os.path.join(data_dir, "user_state.backup.json")
            tmp_file = os.path.join(data_dir, "user_state.json.tmp")

            env_without_proxy = {k: v for k, v in os.environ.items() if k.upper() not in {"HTTP_PROXY", "HTTPS_PROXY"}}
            env_without_proxy["NO_PROXY"] = "127.0.0.1,localhost"

            with (
                mock.patch.dict(os.environ, env_without_proxy, clear=True),
                mock.patch.object(server, "SERVER_DATA_DIR", data_dir),
                mock.patch.object(server, "USER_STATE_FILE", state_file),
                mock.patch.object(server, "USER_STATE_BACKUP_FILE", backup_file),
                mock.patch.object(server, "USER_STATE_TMP_FILE", tmp_file),
                mock.patch.object(
                    server,
                    "CANONICAL_PROGRESS_PRIMARY_URL",
                    f"http://127.0.0.1:{upstream_port}/progress.json",
                ),
                mock.patch.object(server, "CANONICAL_PROGRESS_FALLBACK_URL", ""),
                mock.patch.object(server, "CANONICAL_CACHE", cache),
            ):
                app_server = HTTPServer(("127.0.0.1", 0), server.DistHandler)
                app_port = app_server.server_address[1]
                app_thread = threading.Thread(target=app_server.serve_forever, daemon=True)
                app_thread.start()

                try:
                    base_url = f"http://127.0.0.1:{app_port}"
                    with sync_playwright() as p:
                        browser = p.chromium.launch(headless=True)
                        context = browser.new_context(viewport={"width": 1440, "height": 900})
                        page = context.new_page()

                        console_errors = []
                        page_errors = []
                        page.on(
                            "console",
                            lambda msg: console_errors.append(msg.text)
                            if msg.type == "error"
                            else None,
                        )
                        page.on("pageerror", lambda err: page_errors.append(str(err)))

                        # 1. Dashboard (/)
                        page.goto(base_url, wait_until="networkidle")
                        page.wait_for_selector('[data-testid="canonical-sync-banner"]')
                        banner_text = page.locator('[data-testid="canonical-sync-banner"]').inner_text()
                        self.assertIn("GitHub Pages (Canonical)", banner_text)
                        self.assertIn("2026-12-13", banner_text)
                        body_text = page.locator("body").inner_text()
                        self.assertIn("Module 2 -> Python DevOps Libraries", body_text)
                        # 9 completed sections out of 11 total in mock = 82%
                        self.assertIn("82%", body_text)

                        # 2. Roadmap Module 2 (/roadmap?module=module-2) — read-only canonical sections & zero completion checkboxes
                        page.goto(f"{base_url}/roadmap?module=module-2", wait_until="networkidle")
                        page.wait_for_selector('[data-testid="canonical-module-breakdown"]')
                        breakdown_text = page.locator('[data-testid="canonical-module-breakdown"]').inner_text()
                        self.assertIn("2.1 Code - Python Fundamentals", breakdown_text)
                        self.assertIn("Subtopics: 14/14", breakdown_text)
                        # Open topic m2-5 and assert no fake completion checkboxes exist
                        page.locator('#roadmap-topic-m2-5 [role="button"]').click()
                        self.assertEqual(page.locator('#roadmap-topic-m2-5 input[type="checkbox"]').count(), 0)

                        # 3. HiveBox (/hivebox) — hb-1 Completed + independent governance_note Needs Review, read-only
                        page.goto(f"{base_url}/hivebox", wait_until="networkidle")
                        page.wait_for_selector('[data-testid="hivebox-governance-hb-1"]')
                        gov_text = page.locator('[data-testid="hivebox-governance-hb-1"]').inner_text()
                        self.assertIn("Needs Review", gov_text)
                        hb1_card_text = page.locator("#hivebox-phase-hb-1").inner_text()
                        self.assertIn("Completed", hb1_card_text)
                        self.assertEqual(page.locator('#hivebox-phase-hb-1 input[type="checkbox"]').count(), 0)

                        # 4. Quiz, Analytics, Career, Resources, Playbook smoke routes
                        page.goto(f"{base_url}/quiz", wait_until="networkidle")
                        self.assertIn("Official Quizzes: 1/2 Completed", page.locator("body").inner_text())

                        for route in ["/analytics", "/career", "/resources", "/playbook"]:
                            page.goto(f"{base_url}{route}", wait_until="networkidle")
                            self.assertGreater(len(page.locator("body").inner_text().strip()), 50)

                        browser.close()

                        self.assertEqual(console_errors, [], f"Console errors: {console_errors}")
                        self.assertEqual(page_errors, [], f"Page errors: {page_errors}")
                finally:
                    app_server.shutdown()
                    app_server.server_close()
                    upstream.shutdown()
                    upstream.server_close()


if __name__ == "__main__":
    unittest.main()
