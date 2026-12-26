"""化龙配方冲突复查。Python 3.10+、JDK 21，无第三方 Python 依赖。"""
import argparse
from collections import Counter, defaultdict
from datetime import datetime
from pathlib import Path
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile

HERE = Path(__file__).resolve().parent
PACK = HERE.parents[1]
CRAFT = "minecraft:crafting"
SMITH = "minecraft:smithing"
CUT = "minecraft:stonecutting"
VANILLA = {CRAFT, SMITH, CUT, "minecraft:smelting", "minecraft:blasting",
           "minecraft:smoking", "minecraft:campfire_cooking"}
UNORDERED = {CRAFT, "touhou_little_maid:altar_recipe", "eternal_starlight:alloy"}


def java_bin(name):
    home = os.environ.get("JAVA_HOME")
    exe = shutil.which(name, path=str(Path(home) / "bin")) if home else None
    exe = exe or shutil.which(name)
    if not exe:
        raise RuntimeError(f"找不到 {name}，请安装 JDK 21 并设置 JAVA_HOME。")
    return exe


def build_probe(work):
    # @argfile avoids the Windows command-line length limit.
    libs = [p.relative_to(work).as_posix() for p in (work / "libraries").rglob("*.jar")
            if "/minecraft/server/" not in p.as_posix() or p.name.endswith("-srg.jar")]
    args = work / "compile.args"
    args.write_text('-classpath "' + os.pathsep.join(libs) + '"', encoding="utf8")
    subprocess.run([java_bin("javac"), "--release", "21", "-encoding", "UTF-8", "-proc:none",
                    "@compile.args", "-d", "classes", str(HERE / "RecipeProbe.java")], cwd=work, check=True)
    with zipfile.ZipFile(work / "mods/beloong_recipe_probe.jar", "x") as jar:
        jar.writestr("META-INF/neoforge.mods.toml", '''modLoader="javafml"
loaderVersion="[4,)"
license="All Rights Reserved"
[[mods]]
modId="beloong_recipe_probe"
version="1.0.0"
displayName="BeLoong Recipe Probe"
''')
        for f in (work / "classes").rglob("*.class"):
            jar.write(f, f.relative_to(work / "classes"))


def prepare(server, pack, work):
    if not re.search(r"(?m)^eula=true\s*$", (server / "eula.txt").read_text(encoding="utf8")):
        raise RuntimeError("服务端模板未接受 Minecraft EULA。")
    options = list((server / "libraries/net/neoforged/neoforge").glob("*/win_args.txt"))
    if len(options) != 1:
        raise RuntimeError("服务端模板需要包含唯一一份 NeoForge 启动参数 win_args.txt。")
    args = options[0]
    for name in ["libraries", "config", "ldlib2", "template", "defaultconfigs"]:
        if (server / name).is_dir():
            shutil.copytree(server / name, work / name)
    shutil.copyfile(server / "eula.txt", work / "eula.txt")
    (work / "mods").mkdir()
    dev = {f.name: f for f in (pack / "mods").glob("*.jar")}
    only_server = []
    for jar in (server / "mods").glob("*.jar"):
        if "polymorph" in jar.name.lower():
            continue
        actual = dev.pop(jar.name, None)
        if not actual:
            only_server.append(jar.name)
        shutil.copyfile(actual or jar, work / "mods" / jar.name)
    # Copy the current scripts, never the original world's saves or server credentials.
    for name in ["server_scripts", "startup_scripts", "data", "config"]:
        shutil.copytree(pack / "kubejs" / name, work / "kubejs" / name)
    for name in ["paxi/datapacks", "openloader/data"]:
        source = pack / "config" / name
        if source.is_dir():
            target = work / "config" / name
            if target.exists():
                shutil.rmtree(target)
            shutil.copytree(source, target)
    for config in (work / "config").glob("*-common.toml"):
        current = pack / "config" / config.name
        if current.is_file():
            shutil.copyfile(current, config)
    (work / "server.properties").write_text(
        "server-ip=127.0.0.1\nserver-port=0\nonline-mode=true\nwhite-list=true\nmax-players=1\n"
        "max-tick-time=-1\nview-distance=2\nsimulation-distance=3\nenable-query=false\nenable-rcon=false\n",
        encoding="ascii")
    return args.relative_to(server).as_posix(), sorted(only_server), sorted(dev)


def wait_for(proc, marker, deadline):
    while not marker.is_file() or not marker.stat().st_size:
        if proc.poll() is not None:
            raise RuntimeError("临时服务端提前退出。")
        if time.monotonic() > deadline:
            raise RuntimeError("等待临时服务端超时。")
        time.sleep(0.5)


def run_server(work, args, log):
    cmd = [java_bin("java"), "-Xms1G", "-Xmx6G", "-XX:ActiveProcessorCount=6",
           "-Dbeloong.recipeProbe=true", "@" + args, "nogui"]
    with log.open("wb") as output, subprocess.Popen(cmd, cwd=work, stdin=subprocess.DEVNULL,
                                                    stdout=output, stderr=subprocess.STDOUT) as proc:
        try:
            wait_for(proc, work / "ready", time.monotonic() + 600)
            count = int((work / "ready").read_text())
            print(f"已加载 {count} 条配方，正在比对材料和形状……", flush=True)
            rows = [json.loads(s) for s in (work / "recipes.jsonl").read_text(encoding="utf8").splitlines()]
            queries, report = analyze(rows)
            print(f"正在用游戏匹配器复核 {len(queries)} 组输入……", flush=True)
            with (work / "requests.tmp").open("w", encoding="utf8") as f:
                for query in queries:
                    print(json.dumps(query), file=f)
            (work / "requests.tmp").rename(work / "queries.jsonl")
            if proc.wait(timeout=360) != 0 or not (work / "done").exists():
                raise RuntimeError("配方复核未正常完成。")
        finally:
            if proc.poll() is None:
                proc.kill()
                proc.wait()
    log_text = (work / "logs/kubejs/server.log").read_text(encoding="utf8", errors="replace")
    summary = re.findall(r"Added .*?with (\d+) failed recipes", log_text)
    if not summary or int(summary[-1]) or "[ERROR]" in log_text:
        raise RuntimeError("KubeJS 配方加载不完整或存在错误，请检查启动日志。")
    matches = (work / "matches.jsonl").read_text(encoding="utf8").splitlines()
    seen = set()
    for query, line in zip(queries, matches, strict=True):
        classify(query, json.loads(line), report, seen)
    return count, report



def overlap(a, b):
    """Yield concrete grids. Each ingredient consumes one distinct occupied slot."""
    left, right = a["slots"], b["slots"]
    wa, wb = a.get("width"), b.get("width")
    if not wa and wb:
        yield from overlap(b, a)
        return
    if (wa and wb) or a["type"] not in UNORDERED:
        if wa != wb or len(left) != len(right):
            return
        seen = set()
        for mirror in ([False, True] if wa and wa > 1 else [False]):
            grid = []
            for i, slot in enumerate(left):
                j = i - i % wa + wa - 1 - i % wa if mirror else i
                other = right[j]
                if not slot and not other:
                    grid.append("-")
                elif common := slot & other:
                    grid.append(min(common))
                else:
                    break
            else:
                if tuple(grid) not in seen:
                    yield "左右镜像" if mirror else "相同位置", wa or len(left), grid
                    seen.add(tuple(grid))
        return

    # Bipartite matching avoids greedily assigning a broad tag to a required exact item.
    targets = [s for s in right if s]
    edges = {i: [j for j, t in enumerate(targets) if not s.isdisjoint(t)]
             for i, s in enumerate(left) if s}
    if len(edges) != len(targets) or not all(edges.values()):
        return
    assigned = {}

    def bind(i, visited):
        for j in edges[i]:
            if j not in visited:
                visited.add(j)
                if j not in assigned or bind(assigned[j], visited):
                    assigned[j] = i
                    return True
        return False

    if not all(bind(i, set()) for i in edges):
        return
    grid = ["-"] * len(left)
    for j, i in assigned.items():
        grid[i] = min(left[i] & targets[j])
    width = wa or min(len(grid), 3)
    grid += ["-"] * (-len(grid) % width)
    yield "有序与无序重叠" if wa else "无序材料重叠", width, grid


def candidates(rows):
    # A valid match must contain an alternative for the least frequent slot.
    index = defaultdict(set)
    for row in rows:
        slots = [s for s in row["slots"] if s]
        base = row["type"], row.get("variant"), len(slots)
        keys = [[(base, item) for item in s] for s in slots]
        smallest = min(keys, key=lambda group: sum(len(index[k]) for k in group))
        for rid in sorted(set().union(*(index[k] for k in smallest))):
            yield rid, row
        for group in keys:
            for key in group:
                index[key].add(row["id"])


def describe(query):
    w, grid = query["width"], query["grid"]
    pattern = " / ".join(" ".join(grid[i:i+w]) for i in range(0, len(grid), w))
    return f'{query["type"]} · {query["reason"]} · 输入 `{pattern}`'


def analyze(rows):
    report = {"冲突": [], "重复": [], "待复查": [], "覆盖限制": [], "数量": Counter()}
    usable, requests = {}, {}
    for row in sorted(rows, key=lambda r: r["id"]):
        rid, kind = row["id"], row["type"]
        report["数量"][kind] += 1
        slots = [frozenset(s) for s in row.get("inputs", [])]
        if row.get("error") or row.get("emptyTag") or not any(slots):
            reason = row.get("error") or ("空材料标签" if row.get("emptyTag") else "未提供可枚举材料")
            report["覆盖限制"].append(f"{rid} · {reason}")
            continue
        if row.get("complex"):
            report["覆盖限制"].append(f"{rid} · 自定义材料条件，仅验证代表物品")
        if (kind == SMITH and len(slots) != 3) or (kind == CRAFT and len(slots) > 9):
            report["覆盖限制"].append(f"{rid} · 非标准槽位")
            continue
        if kind in VANILLA - {CRAFT, SMITH} and len(slots) != 1:
            report["覆盖限制"].append(f"{rid} · 非标准槽位")
            continue
        row["slots"] = slots
        usable[rid] = row

    def request(kind, reason, width, grid, ids):
        key = kind, width, tuple(grid)
        q = requests.setdefault(key, dict(type=kind, reason=reason, width=width, grid=grid, ids=[]))
        q["ids"] = sorted(set(q["ids"]).union(ids))

    for aid, b in candidates(usable.values()):
        a = usable[aid]
        kind = a["type"]
        # Stonecutting is a choice menu. Different products are intended.
        if kind == CUT and a["output"] != b["output"]:
            continue
        ids = [aid, b["id"]]
        for reason, width, grid in overlap(a, b):
            if kind in VANILLA:
                request(kind, reason, width, grid, ids)
            else:
                detail = describe(dict(type=kind, reason=reason, grid=grid, width=width))
                for r in (a, b):
                    detail += "\n  - " + r["id"]
                    if r.get("tool"):
                        detail += " · 工具 " + r["tool"]
                report["待复查"].append(detail)
    # Try a real sample even where non-enumerable recipes couldn't enter the index.
    for rid, row in usable.items():
        if row["type"] != CRAFT:
            continue
        grid = [min(s) if s else "-" for s in row["slots"]]
        w = row.get("width", min(3, len(grid)))
        grid += ["-"] * (-len(grid) % w)
        request(CRAFT, "工作台抽查", w, grid, [rid])
    if not any(q["type"] == CRAFT for q in requests.values()):
        raise RuntimeError("没有读到工作台配方，无法检查。")
    return list(requests.values()), report


def classify(query, matches, report, seen):
    detail = describe(query)
    valid = {}
    for rid, entry in matches.items():
        if "error" in entry or entry["item"] == "-":
            report["待复查"].append(f"{detail} · {rid} · {entry.get('error', '空产物')}")
        else:
            valid[rid] = entry
    if len(valid) < 2:
        return
    outputs = {(v["output"], tuple(v["remaining"])) for v in valid.values()}
    label = "重复" if len(outputs) == 1 else "冲突"
    if query["type"] == CUT and label == "冲突":
        label = "待复查"
    signature = label, tuple(sorted(valid))
    if signature in seen:
        return
    seen.add(signature)
    lines = []
    for rid, entry in valid.items():
        remains = entry["remaining"]
        extra = "，剩余 " + str(remains) if any(s != "-" for s in remains) else ""
        lines.append(f"  - {rid} → {entry['output']}{extra}")
    report[label].append(detail + "\n" + "\n".join(lines))



def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--server", type=Path, default=Path("D:/Minecraft/BeLoong-Server"),
                        help="已安装依赖并接受 EULA 的独立服务端目录")
    parser.add_argument("--server-only", action="store_true", help="完全使用服务端的脚本、模组和配置")
    opts = parser.parse_args()
    server = opts.server.resolve()
    pack = server if opts.server_only else PACK
    path = PACK / "logs" / ("recipe-check-server.md" if opts.server_only else "recipe-check.md")
    log = path.with_suffix(".log")
    path.parent.mkdir(exist_ok=True)
    title = f"# 化龙配方检查 · {datetime.now():%Y-%m-%d %H:%M:%S}\n\n"
    path.write_text(title + "本轮尚未完成，请勿使用旧结果。\n", encoding="utf8")
    print(f"KubeJS 来源：{pack}\n正在准备临时服务端……", flush=True)
    with tempfile.TemporaryDirectory(prefix="BeLoongRecipeCheck-") as tmp:
        work = Path(tmp)
        args, only_server, only_dev = prepare(server, pack, work)
        build_probe(work)
        print("正在启动本地隔离实例，通常需要几分钟……", flush=True)
        count, report = run_server(work, args, log)
    counts = report.pop("数量")
    summary = "，".join(f"{name} {len(items)}" for name, items in report.items())
    lines = [title.rstrip(), "", f"服务端模板：{server}", "", f"KubeJS 来源：{pack}", "",
             f"全服注册 {count} 条，纳入检查 {sum(counts.values())} 条。{summary}。", "",
             "输入按行排列，斜线分行，短横线代表空格。相同判定下同组配方只列一个样例。", "",
             "冲突和重复已由游戏匹配器复核。专用工作站仅列材料重叠候选，仍需核对工具、流体和其他条件。"]
    for name, values in report.items():
        lines.extend(["", f"## {name}（{len(values)}）", ""])
        lines.extend("- " + s for s in values)
    for name, values in [("纳入的配方类型", [f"{k} × {v}" for k, v in sorted(counts.items())]),
                         ("仅服务端有的文件（保留模板版本）", only_server),
                         ("仅开发端有的文件（未加载）", only_dev)]:
        if values:
            lines.extend(["", "## " + name, ""] + ["- " + s for s in values])
    path.write_text("\n".join(lines) + "\n", encoding="utf8")
    print(summary, "\n报告：", path)
    return 1 if report["冲突"] else 0


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        if not stream.isatty():
            stream.reconfigure(encoding="utf8")
    try:
        sys.exit(main())
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError) as exc:
        print(f"检查失败：{exc}\n请检查服务端目录、JDK 21 及 logs 下对应的 recipe-check 日志。", file=sys.stderr)
        sys.exit(2)
