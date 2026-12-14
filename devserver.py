#!/usr/bin/env python3
"""Local dev server that disables all caching, so every reload shows the latest files."""
import http.server
import socketserver
import sys
from functools import partial


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()


if __name__ == '__main__':
    port = int(sys.argv[1])
    directory = sys.argv[2]
    handler = partial(NoCacheHandler, directory=directory)
    with socketserver.TCPServer(('127.0.0.1', port), handler) as httpd:
        httpd.serve_forever()
