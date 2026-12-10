# 【化龙】龙之生存与 YSM 模型动画映射

本文记录莉贝尔在 BeLoong 中的实际移植。运行规则见[《【龙之生存】自定义模型总结》](./【龙之生存】自定义模型总结.md)。

## 当前资产

- 苔原版和图书馆员版使用独立几何，共用动画和表情集。动画文件共有 50 条，含 28 个常规动作键、2 个按存在性启用的键、9 条施法及吐息、2 条常驻动画、9 条表情。 [苔原几何](../kubejs/assets/dragonsurvival/geo/liebel_tundra.geo.json) · [图书馆员几何](../kubejs/assets/dragonsurvival/geo/liebel_librarian.geo.json) · [动画文件](../kubejs/assets/dragonsurvival/animations/liebel.animation.json) · [表情集](../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/liebel_emotes.json)
- 原模在 `D:\Minecraft\Models\YSM\莉贝尔原模`，主要参考 `main.animation.json`、`extra.animation.json` 和 `arm.animation.json`。施法参考 `D:\Minecraft\Models\YSM\default\animations\iss.animation.json`。
- 编辑源文件是 `D:\Minecraft\Models\YSM\liebel_tundra.bbmodel` 和 `liebel_librarian.bbmodel`。改共用动画后同步两份工程，保留各自的内嵌预览贴图。整合包读取仓库里的导出文件。

## 常规动作来源

同一行中的 DS 键可以共用素材作为起点。动作名称和原始轨道相近时，仍要在目标模型上检查结果。

| DS 动画键 | YSM 来源与取舍 |
| --- | --- |
| `idle` / `walk` / `run` | YSM `main` 中有同名状态。当前 `idle` 保留原来的 3 秒基础待机，长段悬浮翻书已拆到 `liebel_relax`。`run` 有躯干和四肢轨道。 |
| `sneak` / `sneak_walk` / `dig_sneak` | 分别用 `sneaking`（静止）、`sneak`（移动）、`sneaking`（挖掘近似）。 |
| `dig` / `bite` | `swing_hand`。两项来自同一套挥臂素材，咬击目前仍以挥臂近似。 |
| `jump` / `fall_loop` / `fly_land_end` | `jump`。起跳和落地收尾单次播放，下落循环。 |
| `climbing_up` / `climbing_down` | `ladder_up` / `ladder_down`。 |
| `swim` / `swim_fast` | `swim_stand` / `swim`。 |
| `fly` / `fly_dive` / `fly_dive_alt` / `fly_land` / `fly_idle` | `fly`。飞行、俯冲和降落仍有共用素材，`fly_idle` 为可选键。 |
| `fly_soaring` / `fly_spin` | `elytra_fly` / `riptide`。滑翔的整体俯仰和滚转由 DS 渲染器处理。当前滑翔动画已移除重复的俯仰和滚转，保留少量转向。 |
| `sit` / `sit_on_magic_source` / `sleep_left` | `sit` / `sit` / `sleep`。莉贝尔已有 `sleep_left`，常规睡眠走这个键。 |
| `use_item_right` / `use_item_left` | `main` 的 `use_mainhand` / `use_offhand`。 |
| `eat_item_right` / `eat_item_left` | `arm` 的 `use_mainhand:eat` / `use_offhand:eat`。 |
| `create_skyhook_riding` | `ride`，以骑乘姿势近似 Create 天空钩，属于可选键。 |

## 表情与施法来源

| DS 键 | 来源或当前行为 |
| --- | --- |
| `liebel_reading` | `extra0`。保留 0.5 秒原版起手，之后保持末帧，详见下节。 |
| `liebel_hello` / `liebel_clap` / `liebel_yes` / `liebel_no` | `extra1` / `extra2` / `extra3` / `extra4`。 |
| `liebel_cheer` / `liebel_dance` / `liebel_laugh` | `extra5` / `extra6` / `extra7`。 |
| `liebel_relax` | 原 `idle` 后半段，保留升起、悬浮起伏和翻页，单次播放 56 秒。 |
| `spell_charge` / `cast_magic_alt` / `magic_alt` | `iss:charge_black_hole` / `iss:cross_arms` / `iss:long_cast`。 |
| `cast_self_buff` / `self_buff` | `iss:charge_raised_hand` / `iss:instant_self`。 |
| `cast_mass_buff` / `mass_buff` | `iss:cast_t_pose`。 |
| `fly_animation_magic` | `iss:continuous_overhead`。 |
| `breath` | 以 `iss:charge_spit_finish` 的喷吐姿态制作 1 秒无缝循环。DS 持续播放 `BREATH` 层时会循环，避免把蓄力与收尾拼进同一个循环。 |

## 常驻层与 Molang

| 常驻动画 | 当前用途 |
| --- | --- |
| `continuous_0` | `MolangHandlerHead` 负责限幅转头，两侧 `EyelidBase` 负责眼球跟随，两侧 `Eyelid2` 每 4.5 秒眨眼一次，闭眼窗口约 0.25 秒，按实体 ID 错峰。 |
| `continuous_1` | 头发按头部俯仰、速度和转身随动，侧发小幅摆动。尾根 `Mtail` 和两根尾部处理骨分段响应升降与转身。 |

两份几何各有 7 根 `MolangHandler*` 空父骨。它们与原动作骨分开写关键帧，姿势通过父子层级传递。翼呼吸和主动摇尾写进适用动作，阅读保留原有翼、尾姿势，避免被常驻轨道抢写。普通待机与多数动作隐藏书本，阅读显式写 `book.scale = 1`。

- 头部转向以当前资产为准。头的 X 轴用 `math.clamp(query.head_pitch, -45, 45)`，Y 轴用 `-math.clamp(query.head_yaw, -75, 75)`。眼球位置使用经限幅的 `query.head_yaw / 180` 和 `-query.head_pitch / 720`。
- GeckoLib 速度查询返回格/tick。原式按格/秒设计时先换算，例如速度幅度为 0.5 倍的表达式迁移为 `math.clamp(10 * query.ground_speed, 0, 35)`。垂直速度为零时直接返回零，避免速度除以自身绝对值。
- 原 YSM 的 `ysm.second_order`、私有 `ysm.*` 查询及依赖 `timeline` 写入的中间变量需要替换。尾巴和头发改用 DS 的 `query.tail_motion_up`、`query.body_yaw_change` 和头部查询。原跑步和跳落的持物条件采用空手摆臂分支。

## 阅读移植实例

1. 从 `extra0` 保留原有的 0–0.5 秒关键帧，去掉原模用于延长姿势的 10000 秒时长。动画用 `"loop": "hold_on_last_frame"`，表情集用 `"loops": false` 和 `"duration": 2147483647`。前者控制动画末帧，后者让 DS 单次进入并在原生计时上限内保持到手动取消，详见[表情播放规则](./【龙之生存】自定义模型总结.md#表情播放与末帧保持)。
2. 书仍在 `Root → … → RightHand → book` 链上，但新旧模型的关节枢轴、比例和书页默认角度有变化。复制原局部值后，Blockbench MCP 测到末帧整本书低于地面，书底约为 `y = -2.75`。
3. 在两套模型的 0.5 秒末帧抬高 `Root.position` 的 Y 值，再按已变换的右手坐标系换算 `book.position`，让书在双手之间并贴近地面。当前导出末帧分别为 `[0, 6.4249, -2.4514]` 和 `[3.0677, 3.1982, 6.8006]`。两套模型在 Blockbench 中的书底均约为 `y = 0.60`，这组数据来自编辑器预览。
4. 迁移同类道具时，在目标模型上检查起手、中间帧和末帧的世界位置与最低点。先处理根骨和姿势，再用父骨变换把道具所需的世界偏移换到局部坐标。通过 Blockbench 导出坐标，避免把编辑器数值直接抄进游戏 JSON。
