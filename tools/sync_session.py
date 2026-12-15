#!/usr/bin/env python3
"""Inline src/session.js into index.html between the SESSION markers.
  python3 tools/sync_session.py          rewrite index.html
  python3 tools/sync_session.py --check  exit 1 if index.html is out of date (used by CI)
"""
import pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
html_path, js = root / "index.html", (root / "src" / "session.js").read_text()
html = html_path.read_text()
pat = re.compile(r"/\*SESSION_BEGIN\*/.*?/\*SESSION_END\*/", re.S)
new = pat.sub(lambda m: "/*SESSION_BEGIN*/\n" + js.strip() + "\n/*SESSION_END*/", html)
if "--check" in sys.argv:
    if new != html:
        print("index.html is out of sync with src/session.js. Run: python3 tools/sync_session.py"); sys.exit(1)
    print("in sync")
else:
    html_path.write_text(new); print("index.html updated")
