import json
from pathlib import Path
def luminance(h):
 rgb=[int(h[i:i+2],16)/255 for i in (1,3,5)]
 rgb=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
 return sum(a*b for a,b in zip(rgb,[.2126,.7152,.0722]))
def contrast(a,b):
 x,y=sorted([luminance(a),luminance(b)])
 return (y+.05)/(x+.05)
results=[]
for mode,bgs,fgs in [('light',['#faf9f6','#ffffff'],{'body':'#24272d','metadata':'#59606a','accent':'#ac2635'}),('dark',['#181b20','#20242b'],{'body':'#f4f1eb','metadata':'#b8bec7','accent':'#ffad66'})]:
 for bg in bgs:
  for role,fg in fgs.items():
   ratio=contrast(bg,fg);assert ratio>=4.5
   results.append(dict(mode=mode,background=bg,role=role,color=fg,ratio=round(ratio,2)))
for role,fg in {'body':'#f4f4f5','metadata':'#d2d3d6','accent':'#f08a98'}.items():
 ratio=contrast('#292b2f',fg);assert ratio>=4.5
 results.append(dict(mode='footer',background='#292b2f',role=role,color=fg,ratio=round(ratio,2)))
ratio=contrast('#292b2f','#ffad66');assert ratio>=4.5
results.append(dict(mode='footer-dark',background='#292b2f',role='accent',color='#ffad66',ratio=round(ratio,2)))
Path('tests/contrast-results.json').write_text(json.dumps(results,indent=2)+'\n')
print('PASS: all 16 default text/background colour combinations exceed 4.5:1.')
