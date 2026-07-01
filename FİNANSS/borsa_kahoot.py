import http.server
import socketserver
import socket
import json
import webbrowser
import threading
import time
import os

PORT = 5000

def get_local_ip():
    """Returns the host computer's active local IP address on the network."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        ip = s.getsockname()[0]
    except Exception:
        ip = '127.0.0.1'
    finally:
        s.close()
    return ip

class BorsaHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Custom API to serve local IP address to frontend for QR code generation
        if self.path == '/api/ip':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Cache-Control', 'no-cache')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            response = {
                'ip': get_local_ip(),
                'port': PORT
            }
            self.wfile.write(json.dumps(response).encode('utf-8'))
        else:
            # Serve files from the current folder (where index.html, style.css, app.js are located)
            super().do_GET()

def start_server():
    # Set the working directory to the directory where the script is located
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    # Allow address reuse
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), BorsaHTTPRequestHandler) as httpd:
        local_ip = get_local_ip()
        print("\n" + "="*50)
        print("=== BORSA KAHOOT SUNUCUSU BASLATILDI ===")
        print("="*50)
        print(f"PC'den oynamak icin:  http://localhost:{PORT}")
        print(f"Mobilden oynamak icin: http://{local_ip}:{PORT}")
        print("="*50)
        print("Kapatmak icin terminalde Ctrl+C tuslarina basin.\n")
        
        # Open web browser on host PC after 1.5 seconds
        def launch_browser():
            time.sleep(1.5)
            print("Tarayici otomatik olarak aciliyor...")
            webbrowser.open(f"http://localhost:{PORT}")
        
        threading.Thread(target=launch_browser, daemon=True).start()
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nSunucu durduruluyor...")

if __name__ == "__main__":
    start_server()
