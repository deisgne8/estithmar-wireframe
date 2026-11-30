"""Build the standalone static site using only Python standard-library modules."""
from pathlib import Path
import base64,json
ROOT=Path(__file__).resolve().parents[1]
src=ROOT/'src'
data=json.loads((src/'content.json').read_text())
logo=base64.b64encode((src/'logo.png').read_bytes()).decode()
css='\n'.join((src/name).read_text() for name in ['styles.css','website.css'])
js='\n'.join((src/name).read_text() for name in ['features.js','app.js'])
html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>Estithmar Holding</title><style>'+css+'</style></head><body><div id="app"></div><dialog id="dialog" aria-labelledby="dialog-title"></dialog><script>window.LOGO="data:image/png;base64,'+logo+'";</script><script>window.WIREFRAME_DATA='+json.dumps(data,ensure_ascii=False)+';</script><script>'+js+'</script></body></html>'
(ROOT/'index.html').write_text(html)
print(f"Built {len(data['pages'])} routes into index.html")
