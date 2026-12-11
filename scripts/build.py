"""Create a static release using only public site files. No dependencies."""
from pathlib import Path
import re
import shutil
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'dist'
PUBLIC = ['index.html', 'privacy.html', 'en.html', 'privacy-en.html', 'styles.css', 'capodanno.css', 'app.js', 'config.js', 'favicon.ico']

def build():
    # Refuse a non-empty output: never ship stale or unintended files.
    if OUT.exists() and any(OUT.iterdir()):
        raise SystemExit('dist/ contains a previous build. Move it aside before rebuilding.')
    for name in PUBLIC:
        if not (ROOT / name).is_file():
            raise SystemExit(f'Missing file: {name}')
    for name in ['index.html', 'privacy.html', 'styles.css', 'capodanno.css']:
        for asset in re.findall(r'assets/[^\s\"\'()<>]+', (ROOT / name).read_text()):
            if not (ROOT / unquote(asset)).is_file():
                raise SystemExit(f'Missing asset in {name}: {asset}')
    OUT.mkdir(exist_ok=True)
    for name in PUBLIC:
        shutil.copy2(ROOT / name, OUT / name)
    shutil.copytree(ROOT / 'assets', OUT / 'assets')
    (OUT / '.nojekyll').touch()
    print(f'Static site ready: {OUT}')

if __name__ == '__main__':
    build()
