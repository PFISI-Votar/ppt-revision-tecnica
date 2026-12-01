#!/usr/bin/env python3
"""Local no-cache HTTP server with live mtime endpoint for presentacion-votar.html."""
import argparse
import functools
import http.server
import json
import os
import socket
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def compute_mtime_ns() -> int:
    """Return latest mtime (ns) across presentacion-votar.html and assets/."""
    latest = 0
    html = ROOT / "presentacion-votar.html"
    if html.exists():
        latest = max(latest, html.stat().st_mtime_ns)
    assets = ROOT / "assets"
    if assets.is_dir():
        for dirpath, _, filenames in os.walk(assets):
            for name in filenames:
                try:
                    st = (Path(dirpath) / name).stat()
                    if st.st_mtime_ns > latest:
                        latest = st.st_mtime_ns
                except OSError:
                    pass
    return latest


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    """Serve files with strict no-store headers and expose /__mtime for auto-reload."""

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def do_GET(self):
        path_only = self.path.split("?", 1)[0]
        if path_only == "/__mtime":
            payload = json.dumps({"mtime": compute_mtime_ns()}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if path_only == "/":
            self.path = "/presentacion-votar.html"
        super().do_GET()

    def log_message(self, format, *args):
        # Keep terminal quiet except startup banner and errors
        pass


def pick_port(preferred: int) -> int:
    for port in [preferred, *range(8765, 8785), 0]:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
            except OSError:
                continue
    return 0


def main():
    parser = argparse.ArgumentParser(description="Servidor local sin caché para la presentación VOTAR")
    parser.add_argument("--port", type=int, default=8765, help="Puerto preferido (default: 8765)")
    parser.add_argument("--no-open", action="store_true", help="No abrir Google Chrome automáticamente")
    args = parser.parse_args()

    port = pick_port(args.port)
    handler = functools.partial(NoCacheHandler, directory=str(ROOT))
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    actual_port = server.server_address[1]
    url = f"http://127.0.0.1:{actual_port}/presentacion-votar.html"

    print(f"VOTAR Presentation Server activo en: {url}")
    print("Sin caché + auto-recarga al guardar presentacion-votar.html o assets/")
    print("Presioná Ctrl+C para detener.")
    sys.stdout.flush()

    if not args.no_open:
        try:
            subprocess.Popen(["open", "-a", "Google Chrome", url])
        except Exception:
            try:
                subprocess.Popen(["open", url])
            except Exception:
                pass

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
