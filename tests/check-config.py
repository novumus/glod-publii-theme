import json
from pathlib import Path
c=json.loads(Path('glod/config.json').read_text())
valid={'text','number','textarea','select','checkbox','upload','colorpicker','separator','range','radio','wysiwyg','smallupload','repeater'}
for f in c['customConfig']:
 assert f['type'] in valid,(f['name'],f['type'])
for kind in ['post','page','author','tag']:
 assert c[kind+'Config']
 for f in c[kind+'Config']:
  assert f['type']=='select' and {o['value'] for o in f['options']}=={0,1}
print('PASS: all custom setting types and four editable option groups use Publii field types.')
