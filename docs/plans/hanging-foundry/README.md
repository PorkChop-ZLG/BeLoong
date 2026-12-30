# 悬炉岛 · 灵魂锻造厂实装与离线验收

2026-12-30，Minecraft 1.21.1，NeoForge 21.1.268，灾变 3.33，传送锚点 0.5.0。样板取自天灾结构工程提交 `755cfbb` 生成的离线预览。原厂覆盖、实体模板、天灾结构集、效果和语言文件均保留。

## 生成与入口

- [结构定义](../../../kubejs/data/cataclysm/worldgen/structure/soul_black_smith.json)仍以 `cataclysm:soul_black_smith` 注册。使用原版 `minecraft:jigsaw`、[起始池](../../../kubejs/data/beloong/worldgen/template_pool/soul_black_smith/v1/root.json) 和具名起点 `beloong:soul_black_smith/v1/start`。深度 8，半径 128，无地形适配。天灾天空结构集权重仍为 5。
- [反拼清单](pieces.csv)按未旋转的原厂 4 号件局部坐标列出实际模板和哈希。77 个刚性建筑件用相邻面接头连接，最深 7 层，最大单件 29,670 条记录，每边不超过 42 格。每池只有一个候选。原有巨兽和迷你巨兽作为两个内部实体件接入，复用灾变原池和整合包的 `monstrosity.nbt`，巨兽没有固定 Health。
- 明确写入的空气保持为空气。省略位置的接头最终状态为 `minecraft:structure_void`，不会挖空地形。可替换实心格仅使用无方向属性的原状态。5 格由实体模板写入的空气已从建筑件扣除。
- [锚点白名单](../../../kubejs/data/teleportwaypoint/tags/worldgen/structure/waypoint_whitelist.json)仅去掉该结构。保留全局 WHITELIST 模式。北门东侧局部 (33, −27, −52) 手放一枚 `teleportwaypoint:waypoint`，标识 `cataclysm.soul_black_smith`，无预置 UID。沿铜轨从空港走向门洞时在左手边，实际方向随岛旋转。

## 高度和边界

原抽样高度 H 仍为 150 至 250。旧厂 4 号件原点位于 H−1，若继续沿用，新增的炉尖最低会落到 Y=46。现在将局部 (27, −86, −10) 对准起始区块的西北角，计入刚性模板的 1 格落差后，局部 y 对应世界高度 H+85+y。相同 H 下厂房上移 86 格。

| 位置 | 世界 Y 范围 |
| --- | --- |
| 炉尖 | 132–232 |
| 手放锚点 | 208–308 |
| 下界合金巨兽脚点 | 218–318 |
| 最高实体方块 | 267–367 |
| 含显式空气的模板上界 | 275–375 |

天灾维度配置下界 −64、上界 447。结构总包围盒 149 × 144 × 149。化龙核心的 StructureCandidates 读取整个 StructureStart 的包围盒，未达成 `cataclysm:kill_monstrosity` 时，禁飞会覆盖岛间空隙及空港上方。保留现有效果规则。实机请留意从岛外飞入时的落点和高山穿插。

## 反拼与复查

在实例根目录用 PowerShell 7、Java 21 和天灾工程的 Python 依赖执行以下命令。工具位于 Git 忽略的 docs/tools，离线输出及安装前两份 JSON 备份在本机 .probe 的独立子目录中。

```powershell
./docs/tools/hanging-foundry/foundry.ps1 verify
```

1. [切割工具](../../tools/hanging-foundry/split.py)核对 21 份原始输入和定稿场景摘要，从 HTML 读取方块，结合原模板的显式空气掩码和原始带类型 NBT 生成独立比对数据。原结构配置保存在天灾工程 forge-baseline.json，以便切换后继续复算。
2. [验证器](../../tools/hanging-foundry/Replay.java)用实例内 1.21.1 的原生结构和模板池 Codec 解析配置。离线注册所需池、空处理器和群系标签占位，用实际尺寸和接头调用 JigsawPlacement.addPieces。布局只读取接头，方块和实体对比读取完整原始 NBT。坐标从引擎返回的每件位置、旋转和具名起点逆算，不依赖清单。
3. 暂存和实装后的 0°、90°、180°、270° 每向均到达 79 件。逐格核对 340,557 格方块与流体、121,563 格显式空气、77 份方块实体 NBT、2 份生物 NBT 与脚点。无缺件、重复写入或非预期差异。清单中 462,265 条原始记录包含 145 个不写入的接头。两次构建的反拼清单一致。临时副本改错 waypoint_id 后验证器在 (33, −27, −52) 拒绝通过。
4. `build` 只在暂存区构建和验证。`install` 在验证成功后再拷贝，最后切换结构入口并从实装目录反拼。未启动游戏，未验证整合包运行时注册、动态流体、性能或实际战斗。

## 游戏验收

重启客户端后，在天灾未探索区域定位新生成的结构。旧结构和已放出的旧锚点不会自动改变。

```mcfunction
/execute in beloong:disaster run locate structure cataclysm:soul_black_smith
```

检查八臂悬炉、东西副岛与空港是否连续，北门手放锚点是否唯一且能激活、传送和重载，巨兽是否满血、迷你巨兽是否在原房间，击杀前后的禁飞是否符合预期。
