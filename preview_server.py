from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import webbrowser

# Run from this file's directory so the correct extracted frontend is served.
ROOT = Path(__file__).resolve().parent
class QuietHandler(SimpleHTTPRequestHandler):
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
    print("Keep this window open while using the preview. Press Ctrl+C to stop.\n")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nPreview server stopped.")
        server.server_close()
