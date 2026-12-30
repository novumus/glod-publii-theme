from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit,unquote
import json
base=Path('tests/generated');checks=0
class Links(HTMLParser):
 def __init__(self):super().__init__();self.urls=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  for k in ('src','href'):
   if a.get(k):self.urls.append(a[k])
  if a.get('srcset'):
   self.urls.extend(part.strip().split()[0] for part in a['srcset'].split(','))
for variant in ['list-en','grid-sv-dark','grid-en-relative-index','list-en-empty','list-en-plugins','list-en-logo','list-en-settings','list-en-footer','list-en-footer-off','list-en-social-only','list-en-favicon-png','list-en-favicon-svg','list-en-favicon-ico','grid-en-favicon-relative-index']:
 out=base/variant/'output'
 for f in out.rglob('*.html'):
  html=f.read_text();assert '[MISSING TRANSLATION]' not in html;assert '#PUBLII_RELATIVE_URL_BASE#' not in html
  assert html.count('<h1')==(0 if variant=='list-en-settings' and f.name=='about.html' else 1)
  p=Links();p.feed(html);url='http://127.0.0.1:4173/'+variant+'/'+str(f.relative_to(out))
  for link in p.urls:
   u=urlsplit(urljoin(url,link))
   if u.netloc!='127.0.0.1:4173':continue
   prefix='/'+variant+'/'
   assert u.path.startswith(prefix),(f,link,u.path)
   target=out/unquote(u.path[len(prefix):])
   if target.is_dir():target=target/'index.html'
   assert target.is_file(),(f,link,target)
   checks+=1
 print('PASS:',variant)
print('PASS:',checks,'internal resource/page references across every generated HTML file.')
