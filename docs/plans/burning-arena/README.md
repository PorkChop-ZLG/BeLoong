# 烬冠岛 · 熔岩竞技场实装与离线验收

2026-12-31 已装入 BeLoong 客户端实例。Minecraft 1.21.1，灾变 3.33，化龙核心 1.1.10，传送锚点 0.5.0。源建筑为天灾结构工程 `bbdd17b` 的 `preview/天灾-烬冠岛.html`，SHA-256 为 `b3de6dc0f93664482cfdd0a112b2cf7e947b3680d11d66da8722a9727961273d`。定稿后仅将两笼的检测半径从 16 格改为 10 格，预览内嵌数据仍保留旧值。

## 生成与保留项

- [结构入口](../../../kubejs/data/cataclysm/worldgen/structure/burning_arena.json)沿用 `cataclysm:burning_arena`，类型切换为 `minecraft:jigsaw`。使用[起始池](../../../kubejs/data/beloong/worldgen/template_pool/burning_arena/v1/root.json)和具名起点 `beloong:burning_arena/v1/start`。90 个固定刚性件，每池单候选，最大边长 32，最深 7 层，配置深度 8，生成半径上限 128。保留原群系、生成阶段、忽略含水、无地形适配及怪物生成限制。[天灾天空结构集](../../../kubejs/data/beloong/worldgen/structure_set/disaster_sky_set.json)权重仍为 5。
- 原 8 份 `cataclysm:burning_arena1–8` 模板留作基线。新岛保留原建筑所有非空气格，唯有两个一次性守卫标记换成了[剑盾双试炼](炽燃遗魂试炼.md)。保留烈焰祭坛及下方隐藏宝箱的完整方块实体数据。原模板范围内剩余的显式空气照常写入，外围未建造的位置留空，接头用 `minecraft:structure_void` 跳过写入。
- [锚点白名单](../../../kubejs/data/teleportwaypoint/tags/worldgen/structure/waypoint_whitelist.json)只移除本结构。北门落脚平台手放一枚 `teleportwaypoint:waypoint`，标识 `cataclysm.burning_arena`，无预填 UID。保留[天灾岛屿保护标签](../../../kubejs/data/beloong/tags/worldgen/structure/protected_disaster_islands.json)和[禁飞规则](../../../kubejs/data/beloong/beloong/structure_effects/disaster.json)。获得 `cataclysm:kill_ignis` 前，整体包围盒包含巨剑附近的空域。

## B 方案高度

以未旋转的原 1 号件为局部原点。根接头位于 (42, 0, 42)，最终状态还原为下界砖块。H 在 230–290 均匀抽样，计入原版刚性件的 1 格落差，世界 Y = H − 1 + 局部 Y。未旋转范围为 X −24 至 139、Y −53 至 112、Z −38 至 109，共 164 × 166 × 148 格。天灾维度有效 Y 为 −64 至 447。

| 部位 | 局部坐标或高度 | 世界 Y |
|---|---|---|
| 岛底 | −53 | 176–236 |
| 北门锚点 | (49, 21, −27) | 250–310 |
| 剑厅、盾厅 | (42, 32, 16)、(42, 32, 68) | 261–321 |
| 隐藏宝箱 | (42, 41, 42) | 270–330 |
| 烈焰祭坛 | (42, 44, 42) | 273–333 |
| 巨剑顶端 | 112 | 341–401 |

## 离线复核

在实例根目录用 PowerShell 7、Java 21 和天灾工程的 Python 依赖执行。工具位于本机被 Git 忽略的 `docs/tools/burning-arena/`。安装前的结构入口及白名单备份在本机 `.probe/arena-6ad7a63a58f64661958ca9fafa01fd52/backup/`。

```powershell
./docs/tools/burning-arena/arena.ps1 verify
```

1. `split.py` 校验定稿摘要、原始 8 件哈希和 592,450 个原模板格点。从页面解码最终格点，用原 NBT 读回祭坛与宝箱。检查两条入口路线、试炼净空、灯具支撑及新增 1,450 格熔岩源的底部与围边。
2. `Replay.java` 用 1.21.1 原生 Codec 解析结构、池及试炼数据，注册离线群系标签和空处理器。用尺寸和接头调用 `JigsawPlacement.addPieces`，按引擎返回的位置与旋转逆算局部坐标，再从完整模板比对方块状态、接头最终状态与带类型 NBT。奖励表先检查物品 ID 和数量，再仅在内存中将模组物品映射为原版物品，校验战利品表语法。
3. 暂存和实装目录均在 H=230、290 跑过四向反拼，独立 `verify` 复验通过。每次完整到达 90 件，475,654 格方块及流体、452,245 格显式空气、5 份方块实体数据，未发现缺件、重写或非预期差异。[清单](pieces.csv)中的 928,056 条原始记录包含 157 个不写入的接头。两次构建清单哈希一致。仅在临时副本把北厅半径改回 16 时，验证器拒绝通过。

## 游戏验收

重启客户端，在天灾未探索区域定位新生成的竞技场。旧区块的建筑、守卫和锚点不会自动迁移。

```mcfunction
/execute in beloong:disaster run locate structure cataclysm:burning_arena
```

检查巨剑和火山有无缺件、山体穿插、入口落脚与锚点激活、传送和重载。按[试炼验收表](炽燃遗魂试炼.md)用生存模式核对普通及不祥出生属性、多人计数、双重奖励和冷却重开。确认上层祭坛能正常召唤焰魔。离线验证未模拟整合包运行时注册、流体更新、战斗或实际地形。
