# 创世神殿原生拼图拆分计划

已在整合包部署 v1，离线四向反拼通过。游戏内生成、玩法与性能由玩家验收，本轮没有启动实例或操作存档。

## 实施结果

- [起始池](../../kubejs/data/dungeons_arise/worldgen/template_pool/keep_kayra/keep_kayra_start.json)已指向稀疏根。实际生成 188 个 NBT 和 188 个池，含 187 个建筑件，最大单件 31,574 条记录。母版文件哈希未变，原结构定义和结构集未动。
- [反拼清单](keep-kayra/pieces.csv)记录各件实际位置、尺寸、父接口位置、子接口局部位置、记录数和文件 SHA-256。根行的两组接口坐标均为原起点。两次独立构建的清单一致。
- [验证器](../tools/keep-kayra/Verify.java)从实际起始池出发，按接头推导偏移，不读取切面和生成清单。四个方向打乱拼接顺序，用 1.21.1 的 Shapes 检查包围盒占用。确认所有件与根同向，再逆变换回母版坐标比对原始状态和带类型的 NBT。新增接口分别还原为不写入或空气。唯一原起点出池改为 minecraft:empty，已单独核验此预期差异及最终空气。
- 临时构建和已部署数据在 0°、90°、180°、270° 下均覆盖 1,159,313 条原记录，包括 943 条带 NBT 记录，无意外差异。另在临时副本把祭坛 RitualTicks 改为 99，验证器按预期拒绝并报出 (81,170,81)。
- 原 169 个刷怪接口全部保留。其中 (90,59,141) 原朝向为 south_up，九个候选均朝下，水平旋转也无法接入。保留原状，另 168 个向上接口通过空间检查。实测时不要将该原有空位误判为切割缺失。
- 按实际清单估算，四个朝向的主建筑遍历量分别为 5,210,605、7,170,034、9,862,554、7,073,392 条。未实测运行时间、区块生成或已生成区域的帧率。

在整合包根目录用 PowerShell 7 和 JDK 21 运行 `./docs/tools/keep-kayra/kayra.ps1 verify` 即可复核。模式 `build` 在独立的 `.probe` 子目录生成并验证，`install` 额外安装、复核并拒绝覆盖不同内容的文件。[生成器](../tools/keep-kayra/Generate.java)锁定本次母版，更新母版后需要重新审查切面和哈希。游戏验收请重启实例，前往尚未生成结构起点的末地区域，用 `/execute in minecraft:the_end run locate structure dungeons_arise:keep_kayra` 定位。旧建筑不会自动重建。

## 1. 目标与基线

保持 `dungeons_arise:keep_kayra` 的末地选址、朝向、场地、刷怪、战利品和任务行为。用原生 `minecraft:jigsaw` 让每个区块只处理相交的建筑子件，优先降低首次探索时服务端的生成卡顿。

唯一母版为 [整合包现用模板](../../kubejs/data/dungeons_arise/structure/keep_kayra/keep_kayra_main_0.nbt)。压缩文件 SHA-256 为 `fbe19170e7a1032b2a6c088ddf7c83073785c646b8475ff3fff277fb16811aa8`。实施时若有变化，重新分析当前文件。禁止以 Dungeons Arise 2.1.68 JAR 中的同名原版替代。

母版尺寸 163 × 250 × 163，DataVersion 3955，解压后 42,079,956 字节。包括 1,159,313 条方块记录、854 种调色板状态、943 条带 NBT 的记录、0 个独立实体。以下为模板局部坐标，顺序为 X、Y、Z，范围含两端。

| 核对项 | 母版实测 | 保留要求 |
|---|---|---|
| 起点 | (88,0,81)，down_east | 原名、位置、朝向和最终空气，不能改到几何中心 |
| 屏障 | 3,992 格，X 53–109，Y 168–169，Z 63–99 | 逐格保留原缺口，禁止按外框填满 |
| 基岩 | 19 格，X 79–83，Y 167–169，Z 79–83 | 保留悬浮造型 |
| 暗影祭坛 | (81,170,81)，仅 1 个 | 保留 darkdoppelganger:shadow_altar 的方块状态、RitualActive、RitualTicks、ReturnOrb 和全部其余标签 |
| 传送锚点 | (27,12,81)，仅 1 个 | 保留 teleportwaypoint:waypoint、waypoint_id=keep_kayra 和原 uid，实测多座神殿是否串点 |
| Lootr 箱 | 84 个 | 保留朝向、战利品表、种子及完整方块实体 |
| 刷怪拼图 | 低 23、中 78、高 68 | 保留原 169 个接口、原池和 9 个候选模板，不固化随机结果 |
| 显式空气 | 210,607 格 | 仍应清除原地形。未记录的位置继续不写入 |

## 2. 1.21.1 源码依据

核对 Gradle NeoForge 转换源码的 `SharedConstants.VERSION_STRING=1.21.1`、`WORLD_VERSION=3955`，并以实例 1.21.1 SRG 和 NeoForge 21.1.268 client JAR 的 javap 输出复核内部空间分支及方块处理顺序。源码以 `net.minecraft.world.level` 为起点，结构类位于 `levelgen.structure` 下。

1. `StructureStart.placeInChunk` 仅调用与当前区块生成盒相交的 piece。`templatesystem.StructureTemplate.placeInWorld` 先调用 NeoForge 的 `processBlockInfos` 处理模板列表，再逐项判断生成盒。大模板会跨区块反复遍历，单纯重新压缩无法解决这部分工作。
2. `structures.JigsawStructure.findGenerationPoint` 从区块最小 X/Z 起步。`pools.JigsawPlacement.addPieces` 先按具名接头对齐，再用旋转后的根包围盒中心采样高度。普通外接空间在 Y 轴也受距离和维度上下界限制，当前起点 Y=0、距离 114，直接向上外接会截断。1.21.1 的距离上限为 128，深度上限为 20。
3. `JigsawPlacement.Placer.tryPlacingChildren` 判断的是父接头朝前一格是否仍在父包围盒内。若在，就用该父件独立的内部空间，初始为整个父盒。每放入一个子件就扣除它的包围盒。各子件可以位于根盒内，兄弟盒不能交叠。刷怪件再使用所属建筑子件的内部空间。
4. `block.JigsawBlock.canAttach` 要求正面相反、父 target 等于子 name，aligned 还要求顶部同向。`pools.SinglePoolElement.getSettings` 默认清理拼图方块，`templatesystem.JigsawReplacementProcessor` 对 minecraft:structure_void 返回空结果，minecraft:air 则实际写空气。不能互换。
5. 内部拼接不会抬高世界上限。原根也可能越界，必须按相同种子、位置和旋转比较实际裁切。若原版场地已因地表过高而丢失，单列为高度问题，不在本轮擅自下移建筑。

## 3. 拆分设计

### 3.1 稀疏根模板和两层子件

保持[结构定义](../../kubejs/data/dungeons_arise/worldgen/structure/keep_kayra.json)不变。只覆盖 JAR 提供的起始池 `kubejs/data/dungeons_arise/worldgen/template_pool/keep_kayra/keep_kayra_start.json`，唯一候选指向 `beloong:keep_kayra/v1/root`。原主 NBT 原路径保留，供旧存档已记录的旧 piece 继续读取。

- 根为原尺寸的稀疏 NBT，仅含 1 个原起点和 187 个调度接头。起点保留 `dungeons_arise:keep_kayra_start`，将其出池设为 minecraft:empty，避免自引用。原起点的空气只由根写入一次。
- 第 1 层挂接 187 个建筑件，每件一个专用池、一个权重 1 的候选，统一使用 minecraft:single_pool_element、rigid、minecraft:empty 处理器及 minecraft:empty fallback。模板放在 `kubejs/data/beloong/structure/keep_kayra/v1/`，池放在 `kubejs/data/beloong/worldgen/template_pool/keep_kayra/v1/`。用各件最小坐标生成稳定 ID。
- 第 2 层沿用 `dungeons_arise:keep_kayra/keep_kayra_spawners`。JAR 中 9 个候选均为 1×2×1，接头在局部 (0,1,0)，朝下，最终为 structure_void。原向上接口及其上方一格必须同属一件。上方有 3 个 Lootr 箱、6 条锁链等，禁止清空。原深度 size=7 足够，保留原配置。
- 保留 WORLD_SURFACE_WG、absolute 0、距离 114、use_expansion_hack=false、ignore_waterlogging、末地生物群系和 [末地结构集](../../kubejs/data/beloong/worldgen/structure_set/the_end_ground_set.json)。不改模组 JAR、化龙核心、任务、罗盘、进度或召唤逻辑。

### 3.2 已试算的切面

相邻数字形成左闭右开区间。保留每个非空格子的完整尺寸，不能按非空气方块再缩盒。仅跳过完全没有记录的格子。

| 区域 | X 切面 | Z 切面 | 非空件 |
|---|---|---|---:|
| 普通层 | 0,24,56,88,120,152,163 | 0,17,49,81,113,145,163 | 162 |
| 战场层 | 0,24,52,111,136,163 | 0,32,61,102,129,163 | 25 |

Y 切面为 0,42,84,126,164,212,250。只有 [164,212) 使用战场层。中心件 [52,111) × [164,212) × [61,102) 包含 8,405 条原始记录，覆盖全部屏障、基岩和祭坛。普通层尽量沿起点对应的区块边界分割。最大子件有 31,574 条原始记录。切面不分开任何刷怪接口及其上方一格。

### 3.3 接口生成规则

1. 在每件 X 最小面或最大面找原本未记录或显式空气的位置 Q，避开棱角、起点、刷怪接口及其上方、方块实体和已用坐标。P 为 Q 外侧相邻一格，要求 P 仍在根盒内。内存试选 187 件全部可行。
2. 根在 P 放接头，朝向 Q，final_state 固定为 minecraft:structure_void。P 所在位置的真实方块由其所属建筑件独立写入。子件在 Q 放反向接头，原来缺省则恢复 structure_void，原来显式空气则恢复 air。子件坐标为原坐标减本件最小坐标。
3. 例如从西面接入，父 east_up、子 west_up，joint=aligned。父 pool 指向专用池，target 与子 name 使用同一唯一资源 ID。子 pool、target 均为 minecraft:empty。写入 id=minecraft:jigsaw、name、target、pool、joint、final_state、selection_priority、placement_priority，新增优先级均为整数 0。避免任何可被反向匹配的多余名称。
4. 每件重映射局部调色板，保留属性字符串、方块实体 NBT 类型和原始相对顺序。输出 gzip NBT。生成清单记录边界、接头、池和文件摘要。用独立读取器从最终文件反拼验证，不复用生成器的预期结果替代解析。

## 4. 实施与验收顺序

- [ ] **先测旧版**。隔离实例使用相同 JVM、模组、视距和种子。保存未生成区域的基线副本。分别记录冷启动首次发现、结构起点计算、连续探索全部覆盖区块、重载已生成区域的耗时、最慢 tick、P95 和 GC。用 JFR 区分 NBT 解析、拼图搜索、方块放置和客户端渲染。
- [x] **离线生成**。在临时数据包中生成根、子件、池和清单。验证所有引用存在、每件有且仅有一个可接入口、兄弟盒互斥、根内包含关系和刷怪空间。输出文件名固定，禁止删除未列入清单的用户资源。
- [x] **反拼核验**。四种旋转下还原接头的最终语义，按局部坐标比较状态和方块实体 NBT，检查重复写入、误清空气和遗漏。原始刷怪接口在展开前逐项比对。根起点单独按原最终空气核验。要求差异为零。
- [ ] **实际引擎验证**。在 NeoForge 21.1.268 隔离服重启加载数据，取多个种子覆盖四向及高低地形。先查序列化结构起点，要求 1 根、187 建筑件，逐项比对刷怪挂接及所有位置。查日志是否存在缺池、解析失败和越界异常。再实际走近并生成所有区块，检查跨缝、多方块、流体、Lootr 和方块实体。不能只靠 /place template 验收。
- [ ] **玩法验证**。末地 /locate structure dungeons_arise:keep_kayra、结构罗盘、find_keep_kayra 进度和 FTB 隐藏任务正常。测试两座锚点激活、往返和重登。检查屏障碰撞、基岩、祭坛首召、黑暗二重身阶段切换、复召及离场。随机候选抽取顺序可能变化，必须保留分级、权重和落点。
- [ ] **性能复测**。同条件从未生成副本反复测试，分别报告起点与后续区块。四向静态估算中，旧主件覆盖 132 个区块，约 1.53 亿次记录遍历，新根加建筑件约 521 万至 986 万次。估算按各件记录数乘相交区块数，忽略高度裁切、新增子入口和刷怪件。它不代表实际加速倍数。若首卡主要来自批量读模板或拼图碰撞，优先减少纵向分层并复测。若已生成区域仍卡，另查渲染和方块实体。
- [ ] **旧档与回退**。本地整合包已部署待验收。用旧版已生成一半的结构测试续生成。回退时撤下本次新增的起始池覆盖，恢复 JAR 原池，保留 v1 模板供新存档已登记的 piece 使用。不要直接删模板、清区块或重置末地。已有完整建筑不自动重建。
