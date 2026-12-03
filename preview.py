"""Local-only portfolio preview. Run: python3 preview.py"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from functools import partial

class PreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Always show current source during local development.
        if self.path.split('?', 1)[0].endswith(('.html', '.css', '.js')) or self.path == '/':
            self.send_header('Cache-Control', 'no-store')
        super().end_headers()

if __name__ == '__main__':
    root = Path(__file__).resolve().parent
    handler = partial(PreviewHandler, directory=str(root))
    try:
        server = ThreadingHTTPServer(('127.0.0.1', 8000), handler)
    except OSError as error:
        raise SystemExit(f'Cannot start preview: {error}. Another server may already be using port 8000.')
    print('Portfolio preview: http://127.0.0.1:8000/', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
