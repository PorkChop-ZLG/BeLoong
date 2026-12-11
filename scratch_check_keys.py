import json, re, os, zipfile, glob

jar = glob.glob(r'mods/*dragonsurvival*.jar')[0]
union = {}
per_file = {}
with zipfile.ZipFile(jar) as z:
    for n in z.namelist():
        if not (n.startswith('assets/dragonsurvival/animations/dragon_') and n.endswith('.json')):
            continue
        d = json.loads(z.read(n).decode('utf-8-sig'))
        ks = set(d.get('animations', {}).keys())
        per_file[os.path.basename(n)] = ks
        for k in ks:
            union.setdefault(k, []).append(os.path.basename(n))

doc = open(r'docs/【化龙】龙之生存与YSM模型动画映射.md', encoding='utf-8').read()
# keys in tables (first column backticked) and inline backticked mentions
table_keys = re.findall(r'^\|\s*`([^`]+)`', doc, re.M)
all_mentions = set(re.findall(r'`([^`]+)`', doc))

print('union size', len(union))
missing = sorted(k for k in union if k not in all_mentions)
print('in DS files but NOT mentioned in doc:', len(missing))
for k in missing:
    print('  ', k, per_file and [f for f in per_file if k in per_file[f]])

print()
print('mentioned in doc but not a bundled dragon_* key:', sorted(k for k in all_mentions if k not in union and re.fullmatch(r'[a-z0-9_:]+', k)))
