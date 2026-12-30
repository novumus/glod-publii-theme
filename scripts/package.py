"""Validate and package the existing source; Python 3 standard library only."""
from pathlib import Path
import sys,json,struct,zipfile,hashlib,re,shutil
root=Path(__file__).resolve().parent.parent
theme=root/'glod';dist=root/'dist';dist.mkdir(exist_ok=True)
config=json.loads((theme/'config.json').read_text())
match=re.fullmatch(r'(\d+\.\d+\.\d+)\.0',config['version'])
if not match:
 raise SystemExit('Expected Publii version X.Y.Z.0')
version=match.group(1)
if sys.argv[1:] and sys.argv[1:] != ['v'+version]:
 raise SystemExit(f'Expected tag v{version} for this theme')
install=f'glod-{version}.zip'
source=f'glod-{version}-source.zip'
# The css helper hashes this file even during an initial page preview.
# Publii replaces it with generated CSS during normal site rendering.
shutil.copyfile(theme/'assets/css/main.css', theme/'assets/css/style.css')
assert all(config.get(k) for k in ('name','version','author'))
for file in ['index.hbs','post.hbs','page.hbs','tag.hbs','tags.hbs','author.hbs','404.hbs','thumbnail.png','assets/css/main.css','assets/css/style.css','assets/js/main.js','assets/js/mode-init.js','glod.lang.json']:
 assert (theme/file).is_file(),file
assert struct.unpack('>II',(theme/'thumbnail.png').read_bytes()[16:24])==(400,300)
en=json.loads((theme/'glod.lang.json').read_text());sv=json.loads((root/'translations/sv/glod.lang.json').read_text())
assert en['ui'].keys()==sv['ui'].keys()
keys=set()
for f in theme.rglob('*.hbs'):
 for key in re.findall(r"translate ['\"]ui\.([^'\"]+)",f.read_text()): keys.add(key)
assert keys<=en['ui'].keys(),keys-en['ui'].keys()
assert keys==en['ui'].keys()-{'authors'},'Unused or missing translation key'
# Ship all user documentation inside the installed theme as well.
shutil.copyfile(root/'README.md',theme/'README.md')
shutil.copyfile(root/'docs/KOMPATIBILITET.md',theme/'KOMPATIBILITET.md')
shutil.copyfile(root/'translations/sv/glod.lang.json',theme/'glod.sv.reference.json')
for name,files in [(install,sorted(theme.rglob('*'))),(source,[f for folder in ['glod','translations','scripts','docs','tests'] for f in (root/folder).rglob('*') if 'generated' not in f.parts and '__pycache__' not in f.parts and not f.name.endswith('-results.json')]+[root/'README.md',root/'LICENSE',root/'.gitignore'])]:
 with zipfile.ZipFile(dist/name,'w',zipfile.ZIP_DEFLATED) as z:
  for file in sorted(set(files)):
   if file.is_file() and file.name!='.DS_Store':
    info=zipfile.ZipInfo(file.relative_to(root).as_posix(),(2026,10,28,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16
    z.writestr(info,file.read_bytes())
 with zipfile.ZipFile(dist/name) as z: assert z.testzip() is None
checks=''.join(hashlib.sha256((dist/n).read_bytes()).hexdigest()+'  '+n+'\n' for n in [install,source])
(dist/'SHA256SUMS.txt').write_text(checks)
print('PASS: config, files, translation keys, 400x300 thumbnail, ZIP integrity.\n'+checks)
