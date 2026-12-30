"""Check that changing the admin language leaves stored-setting compatibility intact."""
import json,zipfile,re
from pathlib import Path
with zipfile.ZipFile('dist/glod-1.10.0.zip') as z:
 before=json.loads(z.read('glod/config.json'))
after=json.loads(Path('glod/config.json').read_text())
def functional(c):
 c=json.loads(json.dumps(c));c.pop('version')
 for menu in c['menus'].values():menu.pop('name')
 c['renderer'].pop('customHTML')
 for section in ['config','customConfig','postConfig','pageConfig','authorConfig','tagConfig']:
  for f in c[section]:
   for key in ['label','note','group','parentgroup']:f.pop(key,None)
   for o in f.get('options',[]):o.pop('label',None)
 return c
assert functional(before)==functional(after),'A key, default value, option value or runtime configuration changed'
assert before['renderer']['customHTML'].keys()==after['renderer']['customHTML'].keys()
for section in ['config','customConfig','postConfig','pageConfig','authorConfig','tagConfig']:
 for f in after[section]:
  for key in ['label','note','group','parentgroup']:
   assert not re.search('[åäöÅÄÖ]',f.get(key,'')),(f['name'],key)
with zipfile.ZipFile('dist/glod-1.10.0.zip') as z:
 for p in Path('glod').rglob('*'):
  if p.is_file() and p.suffix in ['.hbs','.css','.js']:
   assert z.read(p.as_posix())==p.read_bytes(),p
 assert z.read('glod/glod.lang.json')==Path('glod/glod.lang.json').read_bytes()
 assert z.read('glod/glod.sv.reference.json')==Path('translations/sv/glod.lang.json').read_bytes()
print('PASS: English admin labels; identical setting keys, defaults, types and option values; unchanged templates, CSS, JS and visitor translations.')
