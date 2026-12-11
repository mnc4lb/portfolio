import http.server,os,sys
root=sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=root,**k)
    def send_head(s):
        p=s.path.split('?')[0]
        if p!='/' and '.' not in os.path.basename(p) and os.path.exists(os.path.join(root,p.strip('/')+'.html')):
            s.path='/'+p.strip('/')+'.html'+(s.path[len(p):])
        return super().send_head()
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('',8080),H).serve_forever()
