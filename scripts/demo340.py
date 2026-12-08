import io, json, os, sys, tarfile
sys.path.insert(0, sys.argv[1])
import file_scan
root = sys.argv[2]
buf = io.BytesIO()
with tarfile.open(fileobj=buf, mode='w:gz') as tar:
    for name in ['tsconfig.json', 'src/a.ts', 'src/b.ts', 'src/lib/db.ts']:
        tar.add(os.path.join(root, name), arcname=name)
cfg = open(os.path.join(root, 'tsconfig.json'), encoding='utf-8').read()
print('# tsconfig.json as read by file_scan._loose_json():')
print(json.dumps(file_scan._loose_json(cfg)))
print()
result = file_scan.scan_archive(buf.getvalue())
print('# file_scan.scan_archive(project.tar.gz) -> reach per file:')
for f in sorted(result['files'], key=lambda f: f['path']):
    r = f['reach'] or {}
    print(f"{f['path']:<15} direct_dependents={r.get('direct')}  dependents={r.get('dependents')}  level={f['level']}")
print()
print('# import edges found:', result['summary']['edges'])
