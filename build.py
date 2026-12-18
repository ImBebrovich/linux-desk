"""Build portable release archives with Python 3.10+ and official Electron ZIPs."""
import hashlib
import json
from pathlib import Path
import shutil
import sys
import tarfile
import tempfile
from urllib.request import urlretrieve
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'
VERSION = json.loads((ROOT / 'package.json').read_text())['devDependencies']['electron']
HASHES = {
    'linux-x64': 'fac4e412c83c71d4fe78c098aba46486db84e76e7511bce28dfe914ee2c737a3',
    'linux-arm64': '95495383472fad0dd0ad369db46ec53b59ec74b47ce44efc3f67011b8b31eecc',
    'win32-x64': '995589212d0daceb6e37e828dcc565765c343aba9bf2b7acbc4f912c8b1be3b3',
    'win32-arm64': '5d12016a128e277d8f765daccd6102ceae349f526b6f77879fb7b75fe8a55e94',
}


def build(target, cache):
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp) / 'LinuxDesk'
        if target == 'web':
            app = root
        else:
            digest = HASHES[target]
            src = cache / f'electron-v{VERSION}-{target}.zip'
            if not src.exists():
                urlretrieve(f'https://github.com/electron/electron/releases/download/v{VERSION}/{src.name}', src)
            if hashlib.sha256(src.read_bytes()).hexdigest() != digest:
                raise ValueError(f'Checksum mismatch: {src}')
            with ZipFile(src) as archive:
                for entry in archive.infolist():
                    path = Path(archive.extract(entry, root))
                    if entry.external_attr >> 16 & 0o111:
                        path.chmod(0o755)
            (root / 'resources/default_app.asar').unlink(missing_ok=True)
            exe = '.exe' if target.startswith('win') else ''
            (root / ('electron'+exe)).rename(root / ('LinuxDesk'+exe))
            app = root / 'resources/app'
            app.mkdir(parents=True, exist_ok=True)
            for name in ['main.js', 'package.json']:
                shutil.copy(ROOT / name, app)
        for name in ['LICENSE', 'NOTICE.md']:
            shutil.copy(ROOT / name, app if target != 'web' else tmp)
        shutil.copytree(ROOT / 'web', app if target == 'web' else app / 'web')
        if target == 'web':
            for name in ['LICENSE', 'NOTICE.md']:
                shutil.move(Path(tmp) / name, root)
        title = 'LinuxDesk-' + target.replace('win32', 'windows')
        if target.startswith('linux'):
            with tarfile.open(DIST / (title + '.tar.gz'), 'w:gz', compresslevel=5) as archive:
                archive.add(root, arcname=root.name)
        else:
            shutil.make_archive(str(DIST / title), 'zip', tmp, root.name)


if __name__ == '__main__':
    DIST.mkdir(exist_ok=True)
    build(sys.argv[1] if len(sys.argv)>1 else 'web', Path(sys.argv[2]) if len(sys.argv)>2 else DIST)
