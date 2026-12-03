from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, unquote
import webbrowser

# Run from this file's directory so the correct extracted frontend is served.
ROOT = Path(__file__).resolve().parent


class QuietHandler(SimpleHTTPRequestHandler):
    """Static preview that behaves like Netlify: /services -> services.html, unknown URLs -> 404.html (status 404)."""
    force_status = None

    def _route(self):
        parsed = urlparse(self.path)
        p = unquote(parsed.path)
        rel = p.strip("/")
        query = f"?{parsed.query}" if parsed.query else ""
        self.force_status = None
        if rel == "":
            self.path = "/index.html" + query
            return
        target = ROOT / rel
        if target.is_file():
            return
        if not Path(rel).suffix and (ROOT / (rel + ".html")).is_file():
            self.path = "/" + rel + ".html" + query
            return
        self.path = "/404.html"
        self.force_status = 404

    def do_GET(self):
        self._route()
        super().do_GET()

    def do_HEAD(self):
        self._route()
        super().do_HEAD()

    def send_response(self, code, message=None):
        if self.force_status and code == 200:
            code = self.force_status
        super().send_response(code, message)

    def end_headers(self):
        # Preview must always show the files on disk, never a browser-cached copy.
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        print("[preview] " + (fmt % args))


if __name__ == "__main__":
    import os
    os.chdir(ROOT)
    server = ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
    port = server.server_address[1]
    url = f"http://127.0.0.1:{port}/"
    print("\nAlmuazzin Tech preview is serving this folder:")
    print(ROOT)
    print("\nOpen:", url)
    print("Keep this window open while using the preview. Press Ctrl+F5 once if the page looks stale. Press Ctrl+C to stop.\n")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nPreview server stopped.")
        server.server_close()
