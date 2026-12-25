# 【化龙】星辰龙化形「末影龙娘」迁移与适配计划

## 当前交付（2026-12-15）

玩家已验收两轮动作修复和九项专属表情。现有 55 条动画，含 34 个必选、4 个扩展、8 个施法和 9 个专属表情。测试轮盘已撤下，正式顺序及播放参数见[适配设计第五节](../【化龙】龙娘模型替换与适配设计.md#五正式表情轮盘)。

- 玩家几何累计后移 5 单位，修正翼膜背面。待机改用 NPC 版本，调整朝向、颈部和接地，跑步与吐息调整前倾，跑步另收小摆臂。
- `mo_dance` 保留已验收的舞步，显示名改为星辉闪耀。新增八项先转骨、换算位移和修正循环，再补裙甲随动、调整手臂避让并抽稀。八项合计第一批 5,287 个通道采样点，第二批补轨后 6,178 个，抽稀后 4,818 个。原 47 条未参与本次抽稀。
- 工程旁的 `mo_migration/emotes-20261215/` 存放 `before`、`batch1`、`batch2` 和 `stats.json`。

## 首版计划与交付记录（历史）

以下的 47 键、单项轮盘、未验收状态和文件哈希仅对应首版。后续维护按上方当前交付清单执行。

**2026-12-14 · 第 1 至 7 批已制作，第 8 批已整理首版交付。** 本次接续整合包 `d4ac3e78`，最初基线 `bf431a5e`，化龙核心素材基线 `4a0e2ad`。按本次要求不测试、不等待验收。没有实机反馈，未执行实机复现、回补或回归。

**目标**　星辰龙在成长值 100（新星巨龙）解锁双向化形。将化龙核心 NPC「末」的几何复制到独立玩家工程，等比缩至 1.8 格高。body 直接写入站立高度 1.8 格，体型与六个人形阶段均不配置 `minecraft:generic.scale`。玩家动作以 YSM「末影龙娘原模」的关键帧为主。单套服装、六段成长、47 条玩家动画，正式轮盘仅保留 NPC 的舞蹈。NPC、剧情及已有两位龙娘继续独立工作。

## 一、范围和决定

| 项目 | 已确认的做法 |
| --- | --- |
| 玩家模型 | 从化龙核心提取 NPC「末」的几何、骨架、UV 和贴图，建立独立 DS 玩家工程。只缩放玩家副本，按同一比例换算动画位移和原有挂点。保留 NPC 源文件和剧情渲染尺寸。 |
| 外观取舍 | 从玩家副本中删除武器和左手爪饰，保留左手本体、头饰、耳饰和发饰。YSM 额外配件不导入。DS 的手持物、背包和乘客仍由各自挂点承载。 |
| 动画主源 | 直接移植 YSM 原模 `main` 和 `arm` 的有效骨骼轨道。按原控制器还原动作分工与叠加关系，再由 DS 驱动。NPC 同名动作只用于对照和局部补缺。 |
| 派生动作与施法 | 用已迁移的原模动作制作缺少的 DS 状态和界面预览。8 个施法键按新版映射组合官方 `default` 的 ISS 姿势和原模底姿。 |
| 玩家表情 | 只迁移 NPC 的 `dance`。6 秒 `descend` 留在剧情中，不截取为表情、降落、预览或化形动作。 |
| 星光 | 人形使用独立的空惩罚标签，免除星光补给消耗与耗尽惩罚。回龙形按已有切换逻辑处理，接受星光可能回满。 |
| 边界 | 只做整合包侧资源和独立玩家工程。不改核心、NPC、第三方模组、教程、星辰龙平衡、青龙或莉贝尔。第一人称穿模专项继续暂缓。 |

**动画处理顺序**　先从控制器追到实际片段，保留原始关键帧，映射到 NPC 骨架。再转换 Molang、修复失效轨道并清理 YSM 依赖。完成 47 键后保留一份未抽稀版本，分动作抽稀并记录体积变化。接入整合包后按实机反馈逐项修复，复验并同步工程和游戏文件。

处理方法沿用[莉贝尔 Molang 转换](./2026-12-10-liebel-animation-molang-execution.md)、[青龙单模型迁移](./2026-12-11-qinglong-model-animation-execution.md)和[两轮实机修复记录](./qinglong-liebel-animation-repair-report.md)。键名、循环、施法分拍和展示动作以现行映射为准。

**尺寸基准**　以静态脚底至头顶为准，在玩家工程中将 X、Y、Z 等比缩放一次，目标为 28.8 个模型单位（1.8 格）。几何与动画的换算见第一批。参照[莉贝尔体型](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/tundra_body_human.json)，在 `star_body_human.json` 直接设置常态判定高 1.8 格、宽 0.6 格，详见第五批。

下文的 ID、外观分层、化形起手和文案是建议实施值。若需要调整，按引用链同步变更。既定规则见[龙娘化形设计](../【化龙】龙娘化形设计.md)、[模型替换与适配设计](../【化龙】龙娘模型替换与适配设计.md)、[动画映射](../【化龙】龙之生存与YSM模型动画映射.md)和[自定义模型总结](../【龙之生存】自定义模型总结.md)。

## 二、源文件与交付路径

### 化龙核心 · 玩家几何、贴图和专属舞蹈，只读

以 `D:\Minecraft\BeLoong-Core\src\main\resources\assets\beloong\` 为根。已对照当前整合包内核心 JAR，以下四份资产与源码目录逐字节一致。哈希只用于辨别后续源文件变更。

| 源文件 | SHA-256 前 14 位 | 处理 |
| --- | --- | --- |
| `geo/mo.geo.json` | `7944b50d759c7d` | 266 骨、858 个方块，UV 基准 512 × 512。保留当前轮廓、骨架比例和 UV。 |
| `textures/entity/mo.png` | `71b9d5a8f811e7` | 512 × 512 单张贴图。在玩家副本中按第五批清理已删区域并制作皮肤部件，成品不依赖 NPC 的资源路径。 |
| `animations/mo.animation.json` | `608f3d6dcbeaf8` | `idle / fly / sit / walk / run / attack` 用于对照 NPC 的体态和接地。原模缺少必要动作细节时可局部取帧，记录使用的骨骼与时段。 |
| `animations/mo.extra.animation.json` | `06cd61358b0b4f` | 额外动画回退文件。只提取 `dance`，排除 `descend`。 |

源码入口在 `D:\Minecraft\BeLoong-Core\src\main\java\com\zonlong\beloong\`。按 `client/model/MoModel.java` 的主文件和回退文件读素材。`client/MoRenderer.java` 的 `withScale(0.80F)` 只作用于剧情 NPC，玩家工程、动画和 body 均不继承这个倍数。参考 `entity/MoEntity.java` 与 `cg/instances/MoEntrance.java` 区分常规动作和过场。旧分析报告中已移除的 `wings_idle` 和旧骨架数量不作为制作依据。

### YSM 末影龙娘原模 · 玩家动画主源，只读

根目录 `D:\Minecraft\Models\YSM\末影龙娘原模`。按 `ysm.json` 的 `files.player` 查文件索引。原模 `models/main.json` 有 409 骨、1366 个方块，与 NPC 共有 265 个同名骨，父链一致。对应枢轴逐轴差值最大约 0.0005，默认旋转差小于 0.0005°。在裁剪玩家骨架前建立同名骨映射。NPC 独有 `mouth`，原模独有 144 根骨，逐动作处理这些差异。原模几何只用于对照父链、枢轴和坐标系。保留部件的外观、UV 和贴图均沿用 NPC。

| 文件 | SHA-256 前 14 位 | 用途 |
| --- | --- | --- |
| `controller/controller_ender_dragon.json` | `cf7a6e9561b3b6` | 查 `player.post_main` 的起跳、下落和飞行分流，`player.parallel_3` 的滑翔与扇翼切换，`player.parallel_0 / player.pre_parallel_0` 的并行动作。将有效结果分配到 DS 动作与常驻层。 |
| `animations/main.animation.json` | `ffb5c5ecab6553` | 69 条。提取躯干、四肢、翼、尾、发饰、眼部等关键帧与表达式。按控制器检查实际生效的片段，详见第二、三批。 |
| `animations/arm.animation.json` | `6767c4f601e13f` | 56 条。提取左右手进食及所需上身配合轨道，对齐玩家手掌和物品挂点。 |
| `animations/extra.animation.json` | `0daffc5ec875fa` | 57 条。需要时只查姿势与表情，正式舞蹈仍取 NPC 版本。两边的 `descend` 都留在玩家资源之外。 |
| `D:\Minecraft\Models\YSM\default\animations\iss.animation.json` | `37cc6952c62fbe` | 原模没有独立 ISS 文件。按项目映射从官方模板取施法姿势，合入迁移后的动作。 |

玩家包不携带原模控制器、脚本、声音、菜单按钮或未选用的动作库。

### 路径约定

下表均相对本整合包工作区。正文用路径前缀简写，花括号表示分别列出的文件。

| 简写 | 路径 |
| --- | --- |
| A | `kubejs/assets/dragonsurvival` |
| D | `kubejs/data/dragonsurvival/dragonsurvival` |
| T | `kubejs/data/dragonsurvival/tags/dragonsurvival` |
| M | `kubejs/data/dragonsurvival/data_maps/dragonsurvival` |
| S | `kubejs/data/star_dragon` |
| L | `kubejs/assets/kubejs/lang` |

原龙为 [`star_dragon:star_dragon`](../../kubejs/data/star_dragon/dragonsurvival/dragon_species/star_dragon.json)，与星界龙 `astral_dragon` 分开。人形沿用前两位龙娘的 `dragonsurvival` 命名空间。

| 用途 | 建议注册 ID | 新增文件 |
| --- | --- | --- |
| 隐藏物种 | `dragonsurvival:star_dragon_human` | `D/dragon_species/star_dragon_human.json` |
| 单套体型 | `dragonsurvival:star_body_human` | `D/dragon_body/star_body_human.json` |
| 玩家模型 | `dragonsurvival:mo` | `A/geo/mo.geo.json` |
| 玩家动画 | `dragonsurvival:mo.animation` | `A/animations/mo.animation.json` |
| 表情集 | `dragonsurvival:mo_emotes` | `D/dragon_emote_set/mo_emotes.json` |
| 双向技能 | `dragonsurvival:be_star_human` | `D/dragon_ability/be_star_human.json` |
| 六段成长 | `dragonsurvival:star_human_1` 至 `star_human_6` | `D/dragon_stage/star_human_{1,2,3,4,5,6}.json` |
| 空惩罚标签 | `#dragonsurvival:star_dragon_human` | `T/dragon_penalty/star_dragon_human.json` |

独立编辑工程拟放在 `D:\Minecraft\Models\YSM\mo.bbmodel`，与青龙、莉贝尔工程同级，内嵌贴图。若路径已有文件，先确认归属，不能覆盖同名 NPC 工程。游戏只读取整合包内资源。

## 三、实施顺序

每批先记录原始状态，再制作和核对。临时调试入口不进入正式包。

### 2026-12-14 首版交付记录

- 第 3、4 批已通过 Blockbench MCP 更新 `D:\Minecraft\Models\YSM\mo.bbmodel` 与[玩家动画](../../kubejs/assets/dragonsurvival/animations/mo.animation.json)。共 47 键，含 34 个必选、4 个扩展、8 个施法与 1 个专属表情。[轮盘](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/mo_emotes.json)只开放星辉闪耀。
- 第 5 批已接入[隐藏物种](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_species/star_dragon_human.json)、六段成长、[六份默认装配](../../kubejs/assets/dragonsurvival/skin/default_parts/star_dragon_human/)及 9 个部件。底图锁定原色，八个部件沿用完整 UV，发光回退图透明。
- 第 6、7 批已接入[化形技能](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_ability/be_star_human.json)、三组物种规则、空惩罚、食谱和阶段资源，补齐图标、进度与中英越文本。星光沿用原切换逻辑。龙魂使用模组现有物品模型。两档技能图标由玩家头部渲染生成。
- 第 8 批的逐键记录位于 `D:\Minecraft\Models\YSM\mo_migration\batch-03-08\动画来源表.md`。同目录 `before` 保存修改前副本，`unthinned.animation.json` 保存未抽稀版，`stats.json` 为逐键统计。线性数值通道保留端点和主要极值，单独保护眨眼、显隐和非线性帧。翻滚保留一周并收窄发翼摆幅，近地收翼接屈膝站稳。潜行挖掘保留三秒底姿。
- 单骨单通道按时间点计数，常量计一次，抽稀前 684,530 个，抽稀后 218,530 个。相同排版下动画文件从 27,108,731 字节减至 8,905,591 字节。游戏动画 SHA-256 为 `72a2cecb99c40051582fad83c17a962bb1275e26ad31774e45e9c06213f99822`。
- 第四、五节保留为后续核对清单。未做工程重开、播放或游戏测试。手口接触、挂载、收翼、飞行姿态、施法切换与跨阶段皮肤仍待实机观察。

**第 2 批交接（历史）**

- 用 Blockbench MCP 接续 `D:\Minecraft\Models\YSM\mo.bbmodel`，已同步[玩家几何](../../kubejs/assets/dragonsurvival/geo/mo.geo.json)和[玩家动画](../../kubejs/assets/dragonsurvival/animations/mo.animation.json)。现为 265 骨、709 个方块，新增的 7 个挂点标记使用透明 UV，保留第一批的几何比例与底图。新增父骨保持原子树静态位置。回退副本、逐键来源表、转换前后骨名和表达式索引见 `D:\Minecraft\Models\YSM\mo_migration\batch-02\` 中的 `before.*`、`动画来源表.md` 与 `batch-02.json`。
- 头部链为 `UpperBody → Neck → AllHead → FlightHeadTilt → Head_Molang → Head`。飞行时以限幅速度和转向量驱动躯干，`FlightHeadTilt` 做小幅反向补偿。转头只在 `continuous_0` 执行。走、跑以限幅偏航角分别除以 8、3。坐姿移除了 6 根眼部辅助骨和 2 根手部定位骨的恒等轨道，保留原骨与手部动作。
- `continuous_0` 包含转头、四条视线轨道和独立的眨眼父骨，8.4 秒一轮，含一次单眨与一次双眨。`continuous_1` 使用长发、侧发、披风和尾部四段父骨，保留主动作已有的发、翼、尾轨道。现有 8 键共 77,210 个通道采样点，未抽稀。后续导入新动作仍需按第二批规则转换。
- [体型](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/star_body_human.json)直接设高 1.8、宽 0.6、眼高 1.58，只收起 `Wings`。DS 的 `DragonBody.MODEL_CODEC` 要求 `emotes` 引用已注册的表情集，故先建[空表情集](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/mo_emotes.json)。第四批只填入 `mo_dance`。尚未注册玩家物种。
- 第三批复用现有 `idle / walk / run / fly / sit / continuous_0 / continuous_1`，补 31 个新键并适配骑乘。第三批清单应有 38 键，另有已导入的 `mo_dance`，整个工程届时共 39 键。第四批再补 8 个施法键至 47。不要重复导入舞蹈或对已换算的位移再次缩放。
- 本批按要求未做测试。手持挂点按掌心及莉贝尔左右手校准值初配，嘴叼挂点沿用 DS 的双父骨朝向。实际握持、吐息位置、眨眼、飞行补偿、收翼、背包、骑乘与 Carry On 留待实机反馈校准。

**第 1 批交接（历史）**

- 已用 Blockbench MCP 保存 `D:\Minecraft\Models\YSM\mo.bbmodel`，导出[玩家几何](../../kubejs/assets/dragonsurvival/geo/mo.geo.json)和[完整底图](../../kubejs/assets/dragonsurvival/textures/dragon/star_human/mo.png)。现有 241 骨、702 个方块，保留原逐面 UV。静态足底至头顶 28.8 单位，眼位约 1.577 格。底图保留 25,768 个非透明像素，八张局部图留到第五批。
- `idle / walk / run / fly / sit / mo_dance` 已导入工程，共 77,056 个通道采样点。几何和六段动作的位移都已换算一次。后续从工程派生时不要重复缩放。新增原尺寸轨道仍按本批比例处理。当前 `sit` 为坐姿底稿，第三批再引入 `ride`。
- 仓库外的 `D:\Minecraft\Models\YSM\mo_migration\batch-01\` 保存 47 键的 `动画来源表.md`、逐骨索引与哈希 `sources.json`、源片段、裁剪清单以及原始、裁剪后、缩放后三个工程副本。第二批从 `mo.bbmodel` 接续功能骨、显隐和 Molang 转换。尚未导出游戏动画或接入物种。按本批要求未做重开、播放或实机测试。

### 第 1 批 · 玩家工程、部件裁剪与几何缩放

**文件**　第二节列出的化龙核心与 YSM 源文件、`mo.bbmodel`、`A/geo/mo.geo.json`、`A/textures/dragon/star_human/mo.png`。

1. 复核工作区和两套资产的版本。备份拟改动的共用文件，用 Blockbench MCP 建立独立 Bedrock 玩家工程，导入 NPC 原尺寸几何和贴图。原始素材、转换中间稿和可回退副本放在游戏加载目录之外。
2. 按第三、四批建立逐键来源表。记录 DS 键、源文件与片段、截取区间、原始时长、循环方式、骨名、通道、关键帧数、表达式与时间线、未命中骨及处理结果。先在原始 JSON 中留底，防止编辑器导入时静默丢弃未匹配的轨道。
3. 按下表只裁剪玩家副本。先记录两棵待删子树的所有骨名，再从工程与几何中删除整棵子树。将清单用于每次导入，过滤动画、显隐、控制变量和空引用。不能仅用 `scale: 0` 隐藏。YSM 端仅取选中动作，缺少的配件不随动作补回。

| 玩家副本中的部件 | 处理与核对 |
| --- | --- |
| `AllBody_Molang → Weapen` | 删除武器及所有子骨，共 15 骨、109 个方块。清除对应的显示、隐藏和动作轨道，包含 NPC 舞蹈里的隐藏轨道。 |
| `LeftHand → LeftClaw_Root` | 删除左手爪饰及所有子骨，共 10 骨、47 个方块。保留 `LeftHand` 本体及其下与爪饰同级的 `LeftHandLocator`，重新校对左手握持和进食。 |
| `Headwear`、`RightEarDeco / LeftEarDeco`、`BackDecor` | 保留 NPC 自带的头饰、左右耳饰和发饰，随头部或原父骨运动。保留原来的角、发、服装、披风、翼与尾。 |
| 原模额外配件 | 不导入 YSM 可切换配件、演出特效、替换部件和无关定位骨。只引入玩家动作或 DS 挂载实际需要的辅助骨。 |

4. 以当前 NPC 文件为基线，裁剪合计 25 骨、156 个方块。添加 DS 功能骨前应余 **241 骨、702 个方块**。保存裁剪后、缩放前的副本，供后续迁移、复算和回退。
5. 测量原始静态几何。当前脚底 Y 约 −0.215，`Head` 主方块顶面 Y 为 39.822，脚底至头顶为 40.037 个模型单位（约 2.502 格）。排除角、发饰、翼尖和动画起伏。按每格 16 单位计算，目标高度为 `1.8 × 16 = 28.8`，统一比例 `k = 28.8 / 40.037 ≈ 0.719335`。使用未舍入的比例计算。若源几何变化，重测后按同一公式换算。
6. 围绕玩家模型原点按 `k` 等比缩放骨骼枢轴、方块原点、方块旋转中心、三轴尺寸、膨胀量及原有定位点。保留父链、角度、逐面 UV、512 × 512 画布与贴图。核对脚底与地面，按需要统一校正基准，重查展翼和滑翔时的可见范围。NPC 渲染倍率和 YSM 元数据中的 0.7 均不参与计算。
7. 移植原模 `idle / walk / run / fly / sit` 和 NPC `dance`，沿用同一裁剪清单。先在原始坐标系中对齐父链、枢轴和默认姿态，必要时重算父骨局部变换。将原尺寸的局部位置常量、关键帧、`pre / post` 和位置表达式的位移输出乘 `k` 一次。保留旋转、无量纲缩放、时间、插值和相位。后续导入的原尺寸轨道按同一规则处理，在玩家工程中派生的动作及新建挂点直接使用目标尺寸。
8. 以 `Root` 枢轴 Y 从 −0.3 变为约 −0.2158、原模 `idle` 的 `Root.position.y` 从约 0.332 变为约 0.2388 为换算示例。逐键记录是否已换算。只针对接地、姿态和接触差异做局部校正，避免重复缩放或用根骨、常驻层补偿身高。

**通过条件**　工程重开后内嵌贴图与 UV 正确，静态脚底至头顶为 28.8 个模型单位，人物比例与 NPC 一致。删除的两棵子树无几何和轨道残留。检查站立接地、手口对齐及翼尾摆幅，记录缩放后眼位供第五批配置 body。

### 第 2 批 · 挂点、显隐和随动

**文件**　`mo.bbmodel`、`A/geo/mo.geo.json`、`A/animations/mo.animation.json`、`D/dragon_body/star_body_human.json`。参照[莉贝尔体型](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/tundra_body_human.json)与[青龙几何](../../kubejs/assets/dragonsurvival/geo/qinglong.geo.json)。

| 部位 | 改造方式 | 检查点 |
| --- | --- | --- |
| 颈部与口部 | 在 `UpperBody → AllHead → Head_Molang → Head` 中，于 `AllHead` 上方插入零变换 `Neck`，保留原子树世界位置。以 `mouth` 为参照在 `Head` 下加 `BreathSource`。 | 第一人称随头隐藏，第三人称头饰跟随，吐息源随嘴移动。 |
| 左右手 | 以 `RightHandLocator / LeftHandLocator` 和实际掌心共同定位，在相应手骨下建 `RightItem / LeftItem`。保留 DS 固定旋转与左右手差异，左手按去掉爪饰后的掌心定位。 | 双手静止、交互、移动和进食对齐。嘴叼模式单独检查 `RightItem_jaw / LeftItem_jaw`。 |
| 翼尾与肩背 | 收翼配置指向 `Wings`。在 `UpperBody` 下独立添加 `MountingBone / BackpackBone`。背包骨初始旋转 [0, 180, 0]，体型偏移旋转归零，缩放从 0.5 起调。 | 翼开关不连带隐藏尾巴、乘客和背包。分别看精妙背包、骑乘及 Carry On，另查披风和翼根。 |
| 保留装饰 | 头饰、耳饰与发饰沿用 NPC 的原始父链，转头、睡眠和俯冲时随头移动。 | 头部隐藏时无悬空装饰。切换、取消与点播舞蹈都不会带回武器、左手爪饰或额外配件。 |
| 眼神与眨眼 | `continuous_0` 在 `Head_Molang` 与眼部辅助骨上实现视线、眨眼。转换 `parallel0` 的四条虹膜与瞳孔轨道。用 NPC 已有眼睑、睫毛和眼部几何做闭眼。 | 原模 `pre_parallel3` 的 27 个目标中只有 `face` 同名，不引入不存在的表情切换骨。头锁定时无重复转头。 |
| 长发、披风、尾巴 | `continuous_1` 使用独立父骨带动 `BackHair / SideHangHair / Cloak / Tail…Tail11`，保持主动作的细分摆动。对缺少次级动作的片段，从 `pre_parallel2` 按需补入局部轨道。 | 急转、下落、坐姿、倒卧和锁尾时不与主动作争夺同一通道。 |

#### Molang 转换与控制层拆分

先逐骨列出表达式的输入、单位、正负方向、输出通道及控制器条件。保留数值关键帧，将可迁移的动态响应写成 DS 可求值的表达式。以下为转换起点，最终幅度以实机为准。

| 原模位置 | DS 处理 |
| --- | --- |
| `parallel0`、`walk / run` 的 `Root_Molang` | 源 `ysm.head_yaw` 对应同号 `query.head_yaw`，`ysm.head_pitch` 对应 `-query.head_pitch`。保留原式已有符号、左右眼差异及限幅。走、跑的 Z 轴侧倾分别从原来的偏航角除以 8、除以 3 起调，转头由 `continuous_0` 统一承担。 |
| `fly / swim_stand` 的 `AllBody_Molang / Head_Molang` | `ysm.input_vertical / input_horizontal` 和 `ysm.ground_speed2` 无直接等价输入。拆出前倾、侧倾和头部补偿，按 DS 状态给基础姿势，用限幅速度和转向量补小幅变化。无法可靠判断的方向回到中性，不用速度大小猜前后方向。 |
| `swim / elytra_fly_loop / elytra_fly_flapping_wing` 与发尾摆动 | 拆掉 `ysm.second_order` 的状态依赖，按用途用 `query.head_pitch / head_yaw`、`query.body_yaw_change`、`query.tail_motion_up`、`query.ground_speed` 等已有平滑量。扣除渲染器自带的整体俯仰、翻滚及常驻层已提供的转头。 |
| 速度、锁定和静止 | 只有确认原式按格/秒计算时，才把 DS 的格/tick 乘 20。除法先处理零速，限幅并检查非有限值。禁用在 DS 替身实体上无效的 `query.yaw_speed` 等查询。锁头、锁尾和预览时即使输入归零也要保留动作主体。 |

#### YSM 残留清理与缺轨修复

- 原模 `pre_parallel2` 的 181 根骨与 `idle` 里的对应轨道逐条相同。两者均先排除 8 根爪饰目标骨，再按保留清单取帧。待机保留一份，走、跑、飞等优先用各自的摆动。攀爬、骑乘等缺轨片段只补空缺部分，按动作重调相位和幅度。`continuous_1` 只做额外随动，避免二次扇翼。
- `parallel1` 中的 `v.player_size`、`v.player_Position_*` 与 `v.roaming.*` 分别由玩家几何尺寸、动作姿态和 DS 显隐规则接管。删除爪饰开关及配套逻辑。移除 `parallel2` 的定位变量和 `pre_parallel1` 的手部控制器依赖。物品对齐以 DS 挂点为准。
- 舍弃 `pre_parallel0` 的道具轨道，按玩家几何重做 `pre_parallel3` 所需的表情。将必要的闭眼和口型重建在现有骨骼上。有效的 `ysmGlow*` 外观骨和 `*_Molang` 辅助骨按实际用途保留，清理时区分骨名与脚本表达式。
- `elytra_fly_loop` 在第 4 秒通过 `timeline` 递增 `v.flapping_wing`。把所需的扇翼段编入动作后移除计数和脚本。逐条处理其余时间线、音效、粒子及控制器事件，避免直接删脚本造成姿势丢失。
- 对照最终几何逐键核对每条轨道。记录改名、合并、重做或舍弃的原因。扫描全部通道和 `pre / post`，清除 `ysm.*`、`v.*`、`variable.*`、`ctrl.*`、失效查询及未定义变量。核查同骨同通道没有重复控制，禁止用全局替零掩盖缺失的行为。

**通过条件**　几何父链完整，挂点齐全。已迁移动作无缺骨、无未解析表达式和 YSM 脚本依赖。分别开关两层常驻，检查静止、转头、收翼、锁头锁尾和挂载前后。第三、四批每次引入新轨道都重复上述转换与清理。

### 第 3 批 · 34 个必选键和 4 个扩展键

**文件**　`mo.bbmodel` 和 `A/animations/mo.animation.json`。下表的源键默认来自原模 `main`，`arm/` 指原模手部动画。只在派生副本上编辑。常规动作仅 `jump` 与 `fly_land_end` 播一次，其余循环。原模单次入座、入睡、使用物品等需裁出稳定段或重接首尾。

| 分组 | 导出键 | 取帧与修复 |
| --- | --- | --- |
| 地面 3 | `idle`、`walk`、`run` | 移植同名动作，分别为 3 秒、1 秒、约 0.6667 秒。三者分别有 198、193、194 根源骨与 NPC 同名。保留支撑足、重心和发翼节拍，按第一批排除已删部件的轨道。 |
| 潜行挖掘 4 | `sneak`、`sneak_walk`、`dig_sneak`、`dig` | 静止取 `sneaking`，移动取 `sneak`。从 `swing_hand` 取 0.375 秒的右臂和前臂，制作可循环的挥臂，潜行挖掘合入静止潜行底姿。 |
| 起跳下落 2 | `jump`、`fall_loop` | 原模 `jump` 是 100 秒空轨。按 `player.post_main` 取 `jump_up` 约 0.5667 秒起跳，取 `jump_fall` 约 0.5167 秒的空中姿势接循环。避免与实体位移叠加跳高。 |
| 攀爬游泳 4 | `climbing_up`、`climbing_down`、`swim`、`swim_fast` | `ladder_up / ladder_down` 各有 16/74 根同名骨。保留躯干与四肢交替支撑，补发、翼、尾并校正掌心贴梯。水中停留取 `swim_stand`，快速游动取 `swim`，检查转头和身体倾斜。 |
| 飞行 7 | `fly`、`fly_soaring`、`fly_dive`、`fly_dive_alt`、`fly_spin`、`fly_land`、`fly_land_end` | 普通飞行取 `fly` 约 1.3333 秒。`elytra_fly` 为空，滑翔取 `elytra_fly_loop`，按 `player.parallel_3` 从 `elytra_fly_flapping_wing` 补扇翼。用移植后的飞行与滑翔派生两档俯冲。旋转取 `riptide`，保留完整一圈，重定向缺失的 `MAllBody / MHead`，补发尾。近地循环从 `fly` 收翼降速，接下落姿势、屈膝缓冲和单次站稳。 |
| 坐卧 3 | `sit`、`sit_on_magic_source`、`sleep_left` | 骑乘对照 `sit` 与 `ride`，从 `ride` 的 16/39 根同名骨取四肢和承托姿势，校正髋高、偏航和衣摆。魔源用 `sit` 的稳定坐姿，按台面定位。`sleep` 有 260/261 根同名骨，缺失的 `Eyes` 闭眼效果改用现有眼睑，兼顾床和宝藏。 |
| 交互 5 | `bite`、`eat_item_right`、`eat_item_left`、`use_item_right`、`use_item_left` | `bite` 从 `swing_hand` 改出攻击响应。进食取 `arm/use_mainhand:eat` 和 `arm/use_offhand:eat`，去掉爪饰和演出特效轨道，保留手到嘴的接触。使用物品取 `use_mainhand / use_offhand`。只保留必要上身通道，移动时下身继续播放。 |
| 展示 6 | `fly_animation_magic`、`sit_dentist`、`spinning_on_back`、`vibing_sitting`、`shy_sitting`、`rocking_on_back` | `fly` 派生皮肤预览原地扇翼，`idle` 派生编辑器自然站姿。`sleep` 改为仰卧后分别制作 4.16 秒三圈和 3.04 秒摇摆。`sit` 派生 3.2 秒律动及 4.2 秒遮脸。全部循环。 |
| 扩展 4 | `fly_idle`、`create_skyhook_riding`、`continuous_0`、`continuous_1` | `hover` 为空，从 `fly` 分离悬停起伏和扇翼。`ride` 改为天空钩双手悬挂。两层常驻按第二批拆分，均不进入轮盘。 |

表中同名骨数按裁剪前的原始文件统计，分母为该片段目标骨总数。清理道具、补入辅助骨后按最终几何复核。缺少的骨先确认用途，保留有效的父子联动，避免将无关的原模部件引入玩家模型。

**通过条件**　第三批累计 38 个不同键。骑乘与魔源坐姿不反复入座，仰卧时翼根、角和长发不承担支撑。旋转围绕肩背与髋部之间的竖轴匀速完成 1080°，皮肤预览零速扇翼。

### 第 4 批 · 8 个施法键和唯一专属表情

**文件**　`mo.bbmodel`、`A/animations/mo.animation.json`、`D/dragon_emote_set/mo_emotes.json`。时长参考[既有分拍](../【化龙】龙娘模型替换与适配设计.md)，手掌、肩肘和翼尖按「末影龙娘」重设。以下调用来自 [S/dragonsurvival/dragon_ability](../../kubejs/data/star_dragon/dragonsurvival/dragon_ability/)。

| 目标键 | 参考与节奏 | 实际入口与层 |
| --- | --- | --- |
| `spell_charge → breath` | `iss:charge_spit / charge_spit_finish`，0.32 秒蓄力、2.08 秒吐息，均循环。 | `stellar_breath` 用两段，`black_hole / white_hole` 用蓄力。均在 `BREATH` 层，只写上身、头和手臂，口前挂点随头。 |
| `cast_magic_alt → magic_alt` | 原模 `fly` 悬停段加 `iss:long_cast_finish`，2.52 秒维持，1.16 秒单次推出再收势。 | `stardust_armor / gravitational_field` 的 `BASE` 层。中断时不得残留根骨抬升。 |
| `cast_mass_buff → mass_buff` | 原模 `fly` 起伏加 `iss:long_cast / cast_t_pose`，持续高举展翼，收势 0.84 秒单次展开回正。 | `supernova_explosion` 的 `BASE` 层会锁头锁尾，起手过渡 2 tick。维持动作不依赖视角和尾部查询。 |
| `cast_self_buff → self_buff` | 原模 `idle` 呼吸加 `iss:instant_self`，4.2 秒收掌呼吸，0.52 秒单次放手。 | 按统一交付标准保留。现有星辰龙标签内无直接引用，不为展示新增技能。 |
| `mo_dance` | 使用 NPC `mo.extra.animation.json → dance`，保留 20.5 秒循环。 | 仅供玩家点播。保留舞中翼尾隐藏，退出时恢复之前的翼开关与尾巴，取消后不影响下一动作。 |

- ISS 姿势按目标骨父链换算。`long_cast_finish` 第 0.1667 秒按正视基准取姿，`long_cast` 第 0.75 秒去除随机量。施法使用迁移后的呼吸、悬停和翼尾，手部偏移不覆盖 `RightItem / LeftItem`。每个键合并成独立动作。
- 正式轮盘只写 `mo_dance`，建议中文「星辉闪耀」。参照[莉贝尔舞蹈](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/liebel_emotes.json)，`speed: 1.0`、`duration: -1`、`loops: true`、`blend: false`、`can_move: false`。锁头、锁尾及第三人称先沿用莉贝尔舞蹈的设置，再看实机效果。
- 常规动作、展示、施法不写入正式轮盘。检查动作时如需临时点播，仅使用隔离副本。禁止覆盖通用 `dance` 或引入 NPC 运镜、黑场、剧情事件。
- 工程编辑后通过 Blockbench MCP 导出 Bedrock 几何与动画。几何用 1.12.0，动画用 1.8.0，按现有项目整理时间戳与插值。按每段源动画实际时间点选吸附率，保留不同片段的拍点，避免统一重采样。

#### 关键帧抽稀与体积优化

原模按每骨的旋转、位置、缩放分别计数，每个时间点计 1，常量通道计 1。`swim` 有 57,467 个采样点，`elytra_fly_loop` 有 49,029 个，`idle` 有 33,608 个。先处理这类高密度片段及其派生动作。源文件包含未选用的动作和骨骼，不能用原包大小计算抽稀收益。

1. **保留对照版本。** 完成转骨、Molang 转换、残留修复和 47 键组装后，保存未抽稀工程和同次导出的游戏 JSON。记录每键时长、循环、骨数、通道采样点数和整份动画字节数。后续保留抽稀版与实机修复版，三版采用相同排版。
2. **先消除冗余。** 完全恒定的数值轨道折成常量，保留层叠时承担重置、显隐和锁定的零值。相同循环只在各骨相位与接缝均一致时缩短。表达式保持动态，避免把整套骨架逐帧烘焙。
3. **分骨分段抽稀。** 锁定首尾、支撑换脚、手口接触、换向极值、眨眼、显隐、施法起收和循环接缝。对其余数值帧按原插值重建，比较原采样点及帧间的误差。优先精简平滑重复段，长链检查末端世界坐标。保留 `fly_spin` 的完整转角、仰卧三圈的累计角和中心补偿。出现脚滑、手漂、翼尖跳动或相位偏移就把对应帧补回，避免按固定间隔抽帧。
4. **整理导出。** 时间戳按数值升序，整数秒写成 `"1.0"`。一般数值先试保留 4 位小数，若出现时间戳碰撞或姿态误差就保留更高精度。保留不同的 `pre / post` 及插值语义。含 Molang 的旋转通道用线性插值，与 `catmullrom` 分骨处理。保持 Blockbench 多行、Tab 缩进、短数组同行。
5. **核对收益与画面。** 对照未抽稀版逐键记录删减点数、保留比例、异常及回补原因，比较同格式动画 JSON 的实际字节数。工程重开和游戏导出均需一致。旧项目的几何体积目标不用于动画，优先保住动作节拍和接触效果。

**通过条件**　34 + 8 + 4 + 1 = **47**。工程与游戏文件逐键一致，`attack` 和 `descend` 不作为玩家键导出。8 个施法键中 5 个维持循环、3 个单次收尾。轮盘恰好 1 项。

### 第 5 批 · 六段成长、体型与装配

**文件**　第二节注册表所列物种、阶段、体型、惩罚标签和以下资源。

| 原阶段文件名，位于 [S/dragonsurvival/dragon_stage](../../kubejs/data/star_dragon/dragonsurvival/dragon_stage/) | 人形文件名，位于 D/dragon_stage | 成长值 | 默认装配文件名 |
| --- | --- | --- | --- |
| `stardust.json` | `star_human_1.json` 炼气 | 10–50 | `star_human_1.json` |
| `nebula.json` | `star_human_2.json` 筑基 | 50–100 | `star_human_2.json` |
| `nova.json` | `star_human_3.json` 金丹 | 100–150 | `star_human_3.json` |
| `stellar.json` | `star_human_4.json` 元婴 | 150–200 | `star_human_4.json` |
| `void.json` | `star_human_5.json` 化神 | 200–250 | `star_human_5.json` |
| `progenitor.json` | `star_human_6.json` 合道 | 250–300 | `star_human_6.json` |

1. 物种取原星辰龙的 `mana_handling / misc_resources`，能力仍为 `#star_dragon:star_dragon`。人形设 `always_hidden`，仅绑定 `star_body_human`。不加入选种顺序，不改原种教程解锁条件。新建人形空惩罚标签，`values` 为空数组。
2. 六段沿用各自的成长区间、耗时、成长物品、自然成长开关与属性。复制原龙阶段时移除 `minecraft:generic.scale` 修饰符，其他属性保留。`is_default` 设为 false，去掉后期 `destruction_data`。体型先不加额外战斗属性，保留原种变大、变小能力。
3. 体型设 `is_default: false`、`rideable: true`、`can_hide_wings: true`，`bones_to_hide_for_toggle` 仅含 `Wings`。单套隐藏体型沿用[青龙](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/aether_body_human.json)模式。体型引用 `dragonsurvival:mo.animation`，贴图画布 512 × 512。按本批的 body 配置表直接设置尺寸，复查第二批挂点。
#### 由 NPC 单张贴图制作 DS 皮肤

沿用[青龙和莉贝尔的分层规则](../【化龙】龙娘化形设计.md#23-底图和透明部件如何拆分)与[部件制作流程](../【化龙】龙娘模型替换与适配设计.md#b4-制作皮肤和可编辑部件)。第一批已生成完整底图，第五批从该底图提取八张换色图并登记部件。维持单套服装，保留原色和原始穿戴效果。

**UV 核对。** 对原始 `mo.geo.json` 逐面读取 `uv / uv_size`，镜像面交换端点，按 512 × 512 画布统计各骨骼子树覆盖的非透明像素，同组去重。源贴图共 27,728 个非透明像素，其中 `Weapen` 与 `LeftClaw_Root` 两棵子树独占 1,960 个，与保留部件没有交集。仅在玩家贴图副本清空这些位置，剩余 25,768 个。表中 8 组局部区域之间，以及它们与其余保留区域之间未发现非透明像素共用。若源文件变化或重新排 UV，制作前重算。几何等比缩到 1.8 格时保留 UV 和贴图分辨率。

**建议做一张完整底图和八张局部换色图。** 底图保留全部穿戴像素，单独换色时覆盖对应区域。清除颜色层后露出原色，不会丢掉要求保留的角、饰品或翼尾。收翼仍交给 `Wings` 骨骼开关。下表的局部像素已包含在底图中。

| 默认槽位 | 建议部件键 | 取图范围 | 非透明像素 |
| --- | --- | --- | ---: |
| `base` | `mo_base` | 清理后的完整玩家底图 | 25,768 |
| `horns` | `mo_horns` | `Horn` | 764 |
| `spikes` | `mo_hair` | `Hair` 子树 | 4,448 |
| `extra` | `mo_wings` | `Wings` 子树 | 8,047 |
| `extra1` | `mo_tail` | `Tail` 子树 | 5,192 |
| `extra2` | `mo_cloak` | `Cloak` 子树 | 338 |
| `extra3` | `mo_headwear` | `Headwear` | 228 |
| `extra4` | `mo_ear_deco` | `LeftEarDeco / RightEarDeco` | 116 |
| `extra5` | `mo_hair_deco` | `BackDecor` | 124 |

1. **贴图。** 完整底图写到 `A/textures/dragon/star_human/mo.png`，独立工程内嵌同一份清理后的预览图。8 张部件图放在 `A/textures/dragon/custom/<部件键>.png`，其余区域全透明。保留一张 512 × 512 全透明的 `A/textures/dragon/star_human/mo_glow.png` 给阶段默认皮肤。源文件只有一张主图，初版不依据 `ysmGlow` 骨名推断发光。不复制 YSM 贴图。
2. **部件。** 在 `A/skin/parts/<层>/star_dragon_human/<部件键>.json` 登记上表各项。所有编号额外槽统一放在 `extra/`。`applicable_species` 仅列 `dragonsurvival:star_dragon_human`，`applicable_bodies` 仅列 `dragonsurvival:star_body_human`。`texture` 填 `dragonsurvival:textures/dragon/…png` 的实际路径。各图按可见像素的平均 RGB 转 HSV 求 `average_hue`。建议底图关闭 `is_colorable` 和 `is_hue_randomizable`，保留随机候选资格，避免随机改变肤色。局部层允许换色，均默认不发光。
3. **六段装配。** `A/skin/default_parts/star_dragon_human/star_human_N.json` 中 `N` 依次为 1 至 6。`species` 为 `dragonsurvival:star_dragon_human`，`stage` 为 `dragonsurvival:star_human_N`，`model` 为 `dragonsurvival:mo`，省略 `body`。各阶段 `parts` 按上表逐槽引用，9 项共 54 处引用。其余槽保持 `none`，不为已删部件预留选项。
4. **核对。** 默认合成图的非透明范围和原色应与清理后的完整底图一致。单独改变一个颜色层并清除，核对只影响目标区域且还原原色。检查所有阶段、静态回退、动态预设、随机、发光和重登。原始 NPC 的皮肤与剧情不受影响。

#### body 直接设置 1.8 格站立高度

第一批已将人物几何缩到目标高度。`D/dragon_body/star_body_human.json` 直接配置常态判定，体型和六个人形阶段的 `modifiers` 均省略 `minecraft:generic.scale`，不用零值占位。原龙物种、原龙阶段和既有临时变大、变小能力保持原样。

| `scaling_proportions` 字段 | 配置值 | 核对方式 |
| --- | --- | --- |
| `height` | `1.8` | 常态站立高度与玩家几何一致。 |
| `width` | `0.6` | 常态碰撞宽度保持 0.6 格。 |
| `eye_height` | 初值 `1.58` | 原虹膜枢轴 Y 为 34.859，换算得 `(34.859 + 0.215) × k / 16 ≈ 1.577` 格。按实机眼位微调。 |
| `scale_multiplier`、`shadow_multiplier` | 均为 `0` | 沿用莉贝尔的偏移设置。 |

排除临时效果后核对站立、蹲伏、眼位和挂点。若人物可见高度偏差，回查第一批几何与位置轨道的换算，保持 body 的 `height` 为 1.8。

**通过条件**　六个阶段各自解析到同一套装配，常态身高均为 1.8 格。切换阶段不随机换体，正常选种列表不多出「末影龙娘」。皮肤预览、龙翼切换、重新登录后外观正确。

### 第 6 批 · 双向化形和星辰龙规则

**文件**　`D/dragon_ability/be_star_human.json`、[S/tags/dragonsurvival/dragon_ability/star_dragon.json](../../kubejs/data/star_dragon/tags/dragonsurvival/dragon_ability/star_dragon.json)、[T/dragon_ability/order.json](../../kubejs/data/dragonsurvival/tags/dragonsurvival/dragon_ability/order.json)、新增 `S/config/dragon_species_rules.json`。

1. 对照[苔原化形](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_ability/be_tundra_human.json)的 `dragonsurvival:simple`、成长解锁与 `beloong:behuman`。建议同样消耗 1 魔力、可移动施法 100 tick、冷却 200 tick、最高 1 级。起手用双方都有的 `cast_mass_buff`，在 `BASE` 层维持，避免挪用剧情动作。保留结束粒子与音效。
2. `transform` 的四个值按下表写入。开启 `sync_growth / sync_mana / sync_cooldown / sync_extra_abilities / sync_hotbar / dismount`。保留核心现行体型记忆逻辑，原龙先取记忆中的可用体型，仅在缺少记录时回退。不要给原星辰龙强制设置唯一体型。

| 字段 | 值 |
| --- | --- |
| `dragon_species` | `star_dragon:star_dragon` |
| `dragon_body` | `dragonsurvival:center` |
| `human_species` | `dragonsurvival:star_dragon_human` |
| `human_body` | `dragonsurvival:star_body_human` |

3. 在原龙能力标签及技能顺序中加入 `dragonsurvival:be_star_human`，不替换原标签。当前整合包文件列出 24 项，模组还贡献 `star_dragon:astral_view` 与 `star_dragon:star_claws`。制作时检查实际合并结果。保留同名被动 `star_dragon:star_dragon`，不要将它误当成物种或标签而删除。
4. 单独处理星辰龙模组的三份物种名单。以安装包内部 `data/star_dragon/config/dragon_species_rules.json` 为基准，覆盖到上面的 S 路径。建议 `higher_dimension_gaze`、`casting_starfield`、`star_source_of_magic` 三个数组均完整保留原物种并加入新物种。读取器按字段取资源栈配置，需要保留两侧 ID。仅扩展适用身份，保留原来的达成条件，不直接授予高维凝视。
5. **空惩罚与星光技能分开处理。** 不挂 `star_dragon:starlight_flux`、`dragonsurvival:item_blacklist` 或 `dragonsurvival:fear`。保留技能及环境星光查询，不全局删除星光效果、食物或 `S/config/starlight_dimensions.json`。人形免除补给消耗与耗尽惩罚。技能仍可能触发环境亮度提示，不承诺全局屏蔽相关 UI。

**为何变回龙形可能回满**　核心 `ability/BeHumanEffect.java` 调用 DS `DragonStateHandler.setSpecies`，换物种时清空 `PenaltySupply`。DS `DragonPenalty.apply` 在缺少记录时按上限初始化。星辰龙 `StarlightBarHandler` 仅在具有 `starlight_flux` 时调用 `updateStarBar`。此判断来自源码和现有 JAR，尚未实测。已接受回满可能，不增加核心附件、脚本补偿或新同步包。

**通过条件**　成长 99 与 100 分别验证未解锁和可用。化形后仍能施放同一技能回龙。技能等级、冷却、魔力、快捷栏、额外能力和原体型按既有规则恢复。人形没有星光耗尽伤害，回龙形重新启用原星光规则。分别验证魔源、高维凝视资格和星域施法。

### 第 7 批 · 数据映射、进度和本地化

**文件及修改方式**

| 路径 | 处理 |
| --- | --- |
| `M/dragon_species/{diet_entries,dragon_beacon_data,end_platforms}.json` | 以各自的 `values["star_dragon:star_dragon"]` 为基准，为人形添加独立条目。保留原食谱、信标和末地平台配置。 |
| `M/dragon_species/stage_resources.json` | 人形六阶段键改用 `dragonsurvival:star_human_N`，成长图标依次复用星辰龙各阶段图标。`default_skin.skin` 和 `default_skin.glow_skin` 分别指向 `dragonsurvival:textures/dragon/star_human/mo.png` 和同目录 `mo_glow.png`，两项均保留。 |
| `M/dragon_body/body_icons.json` | 以体型为外层键、物种为内层键。初版可复用 `star_dragon:textures/gui/custom/body/center/star_dragon.png`，与体型的 `default_icon` 一致。 |
| `A/custom_soul_icons/star_dragon_human_soul.json` | 物种为新人形，模型优先复用模组已提供的 `star_dragon:item/star_dragon_soul`。若需对应人形物品模型，按现有约定新增 `A/models/item/star_dragon_human_soul.json`，纹理用 `star_dragon:item/star_soul`。 |
| `A/textures/gui/sprites/abilities/star/be_star_human_{0,1}.png` | 两档技能图标，按既有化形技能风格制作。与技能 JSON 的 `dragonsurvival:abilities/star/be_star_human_0` 和 `_1` 对齐。 |
| `L/{zh_cn,en_us,vi_vn}.json` | 同步物种、体型、六阶段、化形技能、皮肤部件、龙翼开关、进度与唯一正式表情。部件键按 `skin_part.dragonsurvival.star_dragon_human.<key>` 填写，另配空白 `.none`。建议中文名「末影龙娘」，描述注明星辰龙化形。 |
| `S/advancement/star/be_human.json` | 建议父进度为 `star_dragon:star/be_old_dragon`，触发器为 `dragonsurvival:be_dragon`，只匹配人形，奖励 120 经验。父进度现有 1% 阶段要求保留，技能仍按成长值 100 解锁。 |

**进度条件要逐处处理。** 在 [星辰龙进度目录](../../kubejs/data/star_dragon/advancement/star/) 中按以下方式补人形分支，保持其他要求、奖励和父子关系。

- `be_young.json / be_old_dragon.json / be_stellar.json / be_archean.json / be_progenitor.json` 依次对应人形第 2 至 6 段。复制原条件、更换物种和阶段、保留 `growth_percentage.min = 0.01`。把龙形和人形条件放入同一个 `requirements` 子数组，按任意一项达成处理。
- `higher_dimension_gaze.json` 只为 `reach_ancient_growth` 增加同组人形分支，成长下限仍为 250。保留 `reach_level_300` 的玩家等级要求、其他技能条件及奖励，不要把整条进度改成任选其一。
- `be_dragon.json` 保留原种入门奖励。`the_protection_of_the_stars.json` 目前要求原龙身份及星光回复效果，建议保留龙形专属，避免人形免除星光后改变原入门路线。新化形成就独立完成。

**通过条件**　三种语言均能显示正式表情、技能和体型。首次化形进度只奖励一次，回原形不重复发入门奖励。六阶段图标、皮肤及龙魂能被读取，原星辰龙的默认模型和贴图保持原样。

### 第 8 批 · 实机反馈、逐项修复与交付

1. **交付首版供实机观察。** 完成第四节核对，记录工程版本、游戏动画文件哈希和抽稀结果。按第五节从真实入口触发，优先观察动作间的切换。分开记录玩家与 NPC 表现。编辑器预览、轮盘点播和实机状态分别标注。
2. **按反馈定位。** 每个问题记录版本、场景、DS 键、前后动作、视角、装备与挂载、触发条件、异常时刻及截图或视频。先确认实际播放的键和层，再对比主动作、两层常驻、技能覆盖、渲染器倾斜和挂点。若仅抽稀后出现异常，回到未抽稀版本恢复局部关键帧。若两版都有异常，回查原模控制器、骨骼映射、几何与位移换算、body 参数、Molang 与循环接缝。
3. **修复后回到相同场景。** 通过 Blockbench MCP 在独立工程中修改，重新导出、核对残留与体积，复查原问题和共用该动作的派生键。按反馈继续修复，记录每轮改动、仍待实机确认的项与玩家验收结论。没有反馈的项目保持待验收状态。
4. **收尾。** 玩家确认后，仅更新[化形设计](../【化龙】龙娘化形设计.md)、[模型适配设计](../【化龙】龙娘模型替换与适配设计.md)、[动画映射](../【化龙】龙之生存与YSM模型动画映射.md)和[自定义模型总结](../【龙之生存】自定义模型总结.md)中的相关清单。保留青龙、莉贝尔的 54 / 55 条动画和 8 / 9 项正式表情。「末影龙娘」只保留 `mo_dance`。
5. **交付与回退。** 交付玩家工程、整合包资源、逐键来源和缺轨处理表、抽稀前后统计及实机修复记录。回退时只撤销本次新增的文件、共用 JSON 中新增的条目和进度条件。若已有存档处于人形，先备份并变回原龙，再撤除物种及其阶段注册。保留用户同期改动。

## 四、实施时的核对方法

在整合包根目录执行以下 PowerShell。第一组用于建模前留底，其余在对应文件制作完成后执行。以下命令为计划中的检查步骤。

**第 1 批 · 资产与工作区**

```powershell
git status --short
$npc = 'D:\Minecraft\BeLoong-Core\src\main\resources\assets\beloong'
'geo/mo.geo.json','textures/entity/mo.png','animations/mo.animation.json','animations/mo.extra.animation.json' |
  ForEach-Object { Get-FileHash -LiteralPath (Join-Path $npc $_) -Algorithm SHA256 }
$ysm = 'D:\Minecraft\Models\YSM\末影龙娘原模'
'ysm.json','models/main.json','controller/controller_ender_dragon.json',
'animations/main.animation.json','animations/arm.animation.json','animations/extra.animation.json' |
  ForEach-Object { Get-FileHash -LiteralPath (Join-Path $ysm $_) -Algorithm SHA256 }
Get-FileHash -LiteralPath 'D:\Minecraft\Models\YSM\default\animations\iss.animation.json' -Algorithm SHA256
```

**第 2 至 4 批 · 骨骼、键名与轮盘**

```powershell
$assets = 'kubejs/assets/dragonsurvival'
$dataRoot = 'kubejs/data/dragonsurvival/dragonsurvival'
$geo = Get-Content -Raw "$assets/geo/mo.geo.json" | ConvertFrom-Json
$bones = $geo.'minecraft:geometry'[0].bones.name
'Headwear','RightEarDeco','LeftEarDeco','BackDecor','LeftHand','LeftHandLocator',
'Neck','BreathSource','RightItem','LeftItem','MountingBone','BackpackBone','Wings' |
  Where-Object { $_ -cnotin $bones }
$clips = (Get-Content -Raw "$assets/animations/mo.animation.json" | ConvertFrom-Json -AsHashtable).animations
$clips.Count
$npcGeo = Get-Content -Raw 'D:\Minecraft\BeLoong-Core\src\main\resources\assets\beloong\geo\mo.geo.json' | ConvertFrom-Json
$discard = @('Weapen','LeftClaw_Root')
do {
  $added = @($npcGeo.'minecraft:geometry'[0].bones | Where-Object {
    $_.parent -cin $discard -and $_.name -cnotin $discard
  } | ForEach-Object { $_.name })
  $discard += $added
} while ($added.Count)
$bones | Where-Object { $_ -cin $discard }
$clips.Values | ForEach-Object { $_.bones.Keys } | Sort-Object -Unique -CaseSensitive |
  Where-Object { $_ -cnotin $bones }
$original = (Get-Content -Raw "$assets/animations/qinglong.animation.json" | ConvertFrom-Json -AsHashtable).animations
$shared = $original.Keys | Where-Object { $_ -notmatch '^qinglong_' -and $_ -ne 'dance' }
Compare-Object -CaseSensitive -ReferenceObject (@($shared) + 'mo_dance') -DifferenceObject @($clips.Keys)
$project = Get-Content -Raw 'D:\Minecraft\Models\YSM\mo.bbmodel' | ConvertFrom-Json -AsHashtable
Compare-Object -CaseSensitive -ReferenceObject @($clips.Keys) -DifferenceObject @($project.animations | ForEach-Object { $_.name })
(Get-Content -Raw "$dataRoot/dragon_emote_set/mo_emotes.json" | ConvertFrom-Json).emotes.animation_key
```

第 1 批按原始父链确认清单，当前 `$discard.Count` 应为 25，核对裁剪后的骨数与方块数，再检查缩放后脚底至头顶为 28.8 个单位、位移只换算一次。第 2 批检查保留装饰和挂点，第 3 批按分组核对 38 项。第 4 批完成后期望只输出 47 和 `mo_dance`，没有缺骨或键名差异。若青龙键表已发生改变，按第三、四批逐名核对。再用实际 GeckoLib 加载并检查时长、循环与插值。静态清单不能替代画面验收。

**第 2 至 4 批及每轮实机修复后 · 残留与体积**

```powershell
$animPath = 'kubejs/assets/dragonsurvival/animations/mo.animation.json'
Select-String -LiteralPath $animPath -Pattern '\b(ysm|v|variable|ctrl)\.|\b(q|query)\.yaw_speed\b|"timeline"\s*:|\b(NaN|Infinity)\b'
Get-Item -LiteralPath $animPath | Select-Object Name,Length
Get-FileHash -LiteralPath $animPath -Algorithm SHA256
```

首行扫描期望无命中。另用实际加载器核对查询白名单、表达式结果和插值，逐骨检查工程重开后的轨道。留存未抽稀版、抽稀版和实机修复版的统计，按同一口径计算 `(未抽稀字节数 − 当前字节数) / 未抽稀字节数`。记录关键帧减少量和最终体积，避免把删除未选动作或改变排版计为抽稀收益。

**第 5 至 7 批 · 引用与数据**

```powershell
$dataRoot = 'kubejs/data/dragonsurvival/dragonsurvival'
$parts = 'kubejs/assets/dragonsurvival/skin/default_parts/star_dragon_human'
$species = Get-Content -Raw "$dataRoot/dragon_species/star_dragon_human.json" | ConvertFrom-Json
$species | Select-Object abilities,penalties,bodies,custom_stage_progression | Format-List
$body = Get-Content -Raw "$dataRoot/dragon_body/star_body_human.json" | ConvertFrom-Json
$dimensions = $body.scaling_proportions
[PSCustomObject]@{
  Height = $dimensions.height
  Width = $dimensions.width
  EyeHeight = $dimensions.eye_height
  BodyScaleEntries = @($body.modifiers | Where-Object attribute -eq 'minecraft:generic.scale').Count
}

1..6 | ForEach-Object {
  $stage = Get-Content -Raw "$dataRoot/dragon_stage/star_human_$_.json" | ConvertFrom-Json
  $skin = Get-Content -Raw "$parts/star_human_$_.json" | ConvertFrom-Json
  $scaleEntries = @($stage.modifiers | Where-Object attribute -eq 'minecraft:generic.scale').Count
  [PSCustomObject]@{ Stage=$skin.stage; Model=$skin.model; Min=$stage.growth_range.min; Max=$stage.growth_range.max; StageScaleEntries=$scaleEntries }
}
Get-Content -Raw 'kubejs/data/star_dragon/config/dragon_species_rules.json' | ConvertFrom-Json | Format-List
Get-Content -Raw 'kubejs/data/dragonsurvival/tags/dragonsurvival/dragon_penalty/star_dragon_human.json'
```

确认 body 高 1.8 格、宽 0.6 格，`BodyScaleEntries` 和六行 `StageScaleEntries` 均为 0。按成长表核对六阶段使用同一个模型，另查三组双物种资格和空惩罚列表。完整重启后检查数据包、客户端资源加载日志与实际合并后的技能树。第 8 批使用 `git diff --check` 和 `git status --short` 核对范围，另行记录仓库外工程。

## 五、实机验收顺序

| 场景 | 观察结果 |
| --- | --- |
| 玩家身高与碰撞 | 排除临时缩放，在六阶段核对常态站立高度 1.8 格、宽度 0.6 格和实际眼位。检查双足接地、头顶、门洞、蹲伏、视点、乘客与背包，变大或变小效果结束后恢复基准。 |
| NPC 与玩家同屏 | 玩家保留 NPC 的头饰、耳饰和发饰，没有武器、左手爪饰及其他 YSM 配件。NPC 沿用自己的渲染比例和完整剧情资源，对话、登场与舞蹈独立。 |
| 99 → 100 → 化形 → 换回 | 解锁、可移动施法、取消、扣魔、冷却、成长值、体型记忆、快捷栏与额外能力符合原规则。 |
| 空惩罚与星辰龙专用功能 | 在有星光消耗的环境先记录原龙星光，再化形、停留、返回。人形无耗尽惩罚。记录是否回满，允许回满。保留环境查询并校验星辰魔源、星域与高维凝视。 |
| 地面、攀爬与交互 | 站 → 走 → 跑 → 急停，潜行中移动、挖掘与转头。看支撑足、发尾延迟和左右臂叠加。上下梯、双手进食与使用物品时检查接触点。 |
| 起跳、飞行与游泳 | 起跳 → 下落，悬停 → 飞行 → 滑翔 → 两档俯冲 → 翻滚 → 近地 → 落地。水中停留切换快速游动。看头身是否重复旋转、扇翼停顿、接缝抖动和脚底离地。 |
| 坐卧与挂载 | 骑乘、魔源、床、宝藏、天空钩分开看承托点。检查收展翼、背包、乘客和 Carry On。用正常视角与锁头锁尾状态对照头、发、尾和手部挂点。 |
| 技能与锁定 | 逐一触发第四批的 6 个现有技能，覆盖移动、空中、中止和收尾。没有实战入口的自身增益对单列预览结果。 |
| 皮肤编辑 | 对照完整底图、默认装配与重置结果。逐层试色和清空，再收展龙翼。已删部件始终不可选。核对跨阶段、保存重登、三语部件名及随机外观。 |
| 预览与舞蹈 | 造型编辑器、祭坛、皮肤界面按实际可达入口观察，隐藏物种无法直接进入的页面标注限制，不修改解锁逻辑。轮盘只有一支舞，连续播放两轮，取消后翼尾恢复。 |
| 保存与回归 | 重登、跨维度、死亡后核对存档和服装。另一位玩家可见正确外观。青龙、莉贝尔、原星辰龙及 NPC 无新增异常。 |

**结项边界**　玩家模型按清单裁剪并等比缩至 1.8 格。body 直接写入 1.8 格高度，体型和人形阶段均无 `minecraft:generic.scale` 修饰符。完成 47 条动画、单项轮盘、双向化形和周边数据。动画有逐键来源记录，无失效骨骼和 YSM 运行时依赖，完成抽稀与体积对照。按实机反馈修复后由玩家确认实际表现。未授权的核心改造、剧情动作移植、额外表情和星辰龙数值重平衡均不计入本次交付。
