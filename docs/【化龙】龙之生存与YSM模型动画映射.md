# 【化龙】龙之生存与 YSM 模型动画映射

> 基准：DS 侧 = 整合包内 `kubejs/assets/dragonsurvival/animations/liebel.animation.json`（莉贝尔，44 个动画）；
> YSM 侧 = `D:\Minecraft\Models\YSM\莉贝尔原模`（`main.animation.json` 39 个 + `extra.animation.json` 8 个）；施法部分参照 `D:\Minecraft\Models\YSM\default`（官方模板，含 `iss.animation.json` 19 个）。
> 版本：DS 2.0.78 / OpenYSM（YSM）1.21.1 分支。

## 零、结论速览

| 域 | DS 动画 | YSM 里能不能直接对上 | 结论 |
|---|---|---|---|
| 基础动作 | 走/跑/跳/潜行/游泳/飞/坐/睡 | ✅ 基本 1:1（莉贝尔 YSM 模型就是这套动作的移植版） | 按 §2.1 表直接对应 |
| 飞行特化 | 俯冲/盘旋/落地/坠落 | ⚠️ YSM 只有 `fly`/`elytra_fly`/`jump` 三个空中状态 | 归并映射，见 §2.1 |
| 攀爬 | 上/下 | ✅ 对应 `ladder_up`/`ladder_down`（YSM 无"攀墙"状态） | 见 §2.1 |
| 交互/攻击 | 用物品/吃/咬/挖 | ⚠️ 只有 `use_mainhand`/`use_offhand`/`swing_hand` | 见 §2.1 |
| 表情 | 9 个 `liebel_*` | ✅ 8 个是 `extra0~7` 的同源移植（逐帧内容差 0.0~0.7，见 §2.3） | 见 §2.3，仅 `relax` 缺 |
| 施法 | 8 个 `cast/self/mass/breath/…` | ❌ 莉贝尔 YSM 模型没有 `iss` 系列；且 DS 文件里 3 条施法键复用了表情内容（见 §2.4） | 需按 §3 设计映射到 `iss:*` |

一句话：**莉贝尔的 YSM 模型与 DS 动画是同一套动作的两份资产**，基础状态几乎逐条对应；真正的空白只有"施法"一类，用 `iss` 系列补齐。另有几处**动画内容本身**的问题（`run`=扇翅、`bite`=`dig`、施法键=表情、`breath` 静态），已在 §2.4 按源码功能逐条标注。

## 一、判定方法

分两步：**先按源码功能框定候选，再用逐帧内容比对确认**（只比骨头名字会漏掉"名字对、内容错"的情况）。

1. **功能层**：读两侧源码，列出"某个状态下各自播放哪条动画"——DS 侧见 `DragonEntity.java` 的 `predicate/bitePredicate/breathPredicate/emotePredicate`，YSM 侧见 `AnimationRegister.java:16-44` 的状态谓词。功能相同的两条动画互为候选。
2. **内容层**：对候选对做逐帧比对——把两侧动画的每个通道（骨骼 × rotation/position/scale × 轴）按各自时长归一化到 41 个采样点做线性插值，求平均绝对差（度/模型单位）。YSM 的关键帧是 `{"post":[…],"lerp_mode":…}` 形式，DS 是 `[…,…,…]` 直给，比对时都要按各自动画时长归一化，否则会得出"零差异"的假象。

判定阈值（莉贝尔实测）：**≤1.0 视为同一份内容**，1.0~5 为"同动作不同变体"，>5 基本是不同动作。

| DS 动画 | 功能对应的 YSM 动画 | 内容差 | 结论 |
|---|---|---|---|
| `walk` | `walk` | 0.0 | 同一份 |
| `run` | `run` | 0.1 | 同一份 |
| `idle` | `idle` | 0.2 | 同一份 |
| `sneak` | `sneaking` | 0.0 | 同一份 |
| `sneak_walk` | `sneak` | 0.0 | 同一份 |
| `swim` | `swim_stand` | 0.0 | 同一份 |
| `swim_fast` | `swim` | 0.0 | 同一份 |
| `fly` | `fly` | 0.1 | 同一份 |
| `fly_soaring` | `elytra_fly` | 0.0 | 同一份 |
| `fly_spin` | `riptide` | 0.0 | 同一份 |
| `climbing_up` / `climbing_down` | `ladder_up` / `ladder_down` | 0.0 | 同一份 |
| `bite` / `dig` | `swing_hand` | 0.0（子集） | DS 侧只保留了右臂两条骨骼，见 §4.4 |
| `sit` / `sleep_left` | `sit` / `sleep` | 0.0 | 同一份 |
| `liebel_*` 表情 | `extra0~7` | 0.0~0.7 | 一一对应，见 §2.3 |

> 注意：DS 的 `sneak` = 潜行**静止**，`sneak_walk` = 潜行**移动**；YSM 恰好相反——`sneaking` = 潜行静止，`sneak` = 潜行移动。两者名字相同、语义对调，是最容易写错的一处。

## 二、映射总表（DS → YSM，按必选/可选/其他分类）

> 分类口径对齐《【龙之生存】自定义模型总结》§三：**必选** = 主状态机引用的 28 个；**可选** = 按存在性启用的 2 个 + 能力动画；**其他** = 内置表情与模型内的剩余动画。**其他动画只有莉贝尔这类自带表情的模型需要映射**；DS 自带模型的约 60 条表情不在本表，也不需要映射。

### 2.1 必选动画（28 个）

| # | 分类 | DS 动画 ID | YSM 动画 ID | 说明 |
|---|---|---|---|---|
| 1 | 待机 | `idle` | `idle` | 站立不动 |
| 2 | 行走 | `walk` | `walk` | 水平移动 |
| 3 | 疾跑 | `run` | `run` | 疾跑。⚠️ DS 内容与 `fly` 完全相同（扇翅），见 §2.4 |
| 4 | 跳跃 | `jump` | `jump` | 起跳；两边的 `jump` 都是单帧静态姿态 |
| 5 | 潜行 | `sneak` | `sneaking` | 潜行静止（语义对调，见下） |
| 6 | 潜行 | `sneak_walk` | `sneak` | 潜行移动（语义对调，见下） |
| 7 | 潜行 | `dig_sneak` | `sneaking` | 潜行挖掘；YSM 无挖掘动作，用潜行姿态近似 |
| 8 | 挖掘 | `dig` | `swing_hand` | 站立挖掘；DS 内容=右臂挥击（与 `bite` 同内容） |
| 9 | 下落 | `fall_loop` | `jump` | 离地且未飞行；YSM 用 `jump` 覆盖全部离地状态 |
| 10 | 攀爬 | `climbing_up` | `ladder_up` | 爬梯/爬墙向上 |
| 11 | 攀爬 | `climbing_down` | `ladder_down` | 向下（YSM 只有梯子三态，无墙面攀爬） |
| 12 | 游泳 | `swim` | `swim_stand` | 水中慢速/待机 |
| 13 | 游泳 | `swim_fast` | `swim` | 快速游动 |
| 14 | 飞行 | `fly` | `fly` | 悬停/平飞 |
| 15 | 飞行 | `fly_soaring` | `elytra_fly` | 展翼滑翔；YSM 归在鞘翅飞行 |
| 16 | 飞行 | `fly_dive` | `fly` | 俯冲；YSM 无独立俯冲 |
| 17 | 飞行 | `fly_dive_alt` | `fly` | 俯冲变体 |
| 18 | 飞行 | `fly_spin` | `riptide` | 翻滚飞行；与三叉戟旋转姿态完全一致（0.00） |
| 19 | 飞行 | `fly_land` | `fly` | 降落过程；YSM 无 |
| 20 | 飞行 | `fly_land_end` | `jump` | 落地收尾，用 `jump` 的落地帧近似 |
| 21 | 坐/卧 | `sit` | `sit` | 骑乘中（乘客） |
| 22 | 坐/卧 | `sit_on_magic_source` | `sit` | 静止站在魔力源上；DS 的坐姿变体，YSM 只保留一个 `sit` |
| 23 | 坐/卧 | `sleep_left` | `sleep` | 睡觉/财宝休息（YSM 不支持左右镜像，共用 `sleep`） |
| 24 | 交互 | `bite` | `swing_hand` | 空手攻击；DS 侧只有右臂两条骨骼（大臂 48°+前臂 116°），无头颈咬合 |
| 25 | 交互 | `eat_item_right` | `use_mainhand` | 进食；YSM 无独立进食身体动画，手部细节在 `arm.animation.json` 的 `use_mainhand:eat` |
| 26 | 交互 | `eat_item_left` | `use_offhand` | 同上（`use_offhand:eat`） |
| 27 | 交互 | `use_item_right` | `use_mainhand` | 使用物品（右手） |
| 28 | 交互 | `use_item_left` | `use_offhand` | 使用物品（左手） |

> ⚠️ 其中 7 个键（`fly`、`fly_dive`、`fly_dive_alt`、`fly_land`、`fly_land_end`、`fall_loop`、`run`）在 DS 文件里**共用同一份内容**（逐帧完全一致），所以"归并到 `fly`/`jump`"不是偷懒——源文件本身就是一份动画，见 §2.4、§4.4。
> 另：DS 的 `sneak` = 潜行**静止**、`sneak_walk` = 潜行**移动**；YSM 恰好相反（`sneaking` = 潜行静止、`sneak` = 潜行移动）。名字相同、语义对调，是最容易写错的一处。

### 2.2 可选动画

#### 2.2.1 按存在性启用的动画（2 个）

| DS 动画 ID | YSM 动画 ID | 说明 |
|---|---|---|
| `fly_idle` | `fly` | 飞行中几乎静止（速度 < 0.3）时播放；DS 缺这个键就直接播 `fly` |
| `create_skyhook_riding` | `ride` | 乘坐 Create 天空钩；YSM 无钩爪姿态，用骑乘近似 |

> 两者都由 `AnimationUtils.doesAnimationExist` 运行时判断，**可以故意不写**来关闭对应表现。

#### 2.2.2 能力动画

- 三种层：`BASE`（主控制器）、`BREATH`（独立控制器，可与其它动作叠加）、`BITE`（咬控制器）。
- 数据格式：`SimpleAbilityAnimation`（`animation_key`/`layer`/`transition_length`/`locks_neck`/`locks_tail`）或 `CompoundAbilityAnimation`（`starting_animation_key` + `looping_animation_key`）。
- 不写这些键时技能照常生效，只是没有施法动作（日志各报一次 `Unable to find animation`）。

| DS 动画 ID | 循环方式 | 时长 | 用途 | 莉贝尔的 YSM 侧 |
|---|---|---|---|---|
| `spell_charge` | hold_on_last_frame | 4.0s | 蓄力型技能读条 | `iss:charge_*`（§3.3） |
| `cast_magic_alt` | hold_on_last_frame | 1.5s | 引导型技能起手 | `iss:cross_arms`（§3.4） |
| `magic_alt` | hold_on_last_frame | 1.5s | 引导型技能循环 | `iss:long_cast` |
| `cast_self_buff` | loop | 1.0s | 自身增益起手 | `iss:charge_raised_hand` |
| `self_buff` | loop | 1.0s | 自身增益循环 | `iss:instant_self` |
| `cast_mass_buff` | loop | 0.83s | 群体增益起手（化形技能也用它） | `iss:cast_t_pose` |
| `mass_buff` | loop | 0.83s | 群体增益循环 | `iss:cast_t_pose` |
| `breath` | loop | 1.0s | 吐息（layer=BREATH） | `iss:charge_spit` + `charge_spit_finish` |
| `fly_animation_magic` | loop | 0.67s | 飞行中施法（整合包自加） | `iss:continuous_overhead` |

> 注：`spell_charge` 是唯一内容到位的施法动画；`cast_magic_alt`/`magic_alt`、`cast_mass_buff`/`mass_buff`、`cast_self_buff`/`self_buff` 的实际内容分别是表情"招手/大笑/欢呼"，`breath` 是单帧静态——详见 §2.4。
> 附属模组还用了 `ground_stomp`、`tailswipe_*`、`pawswipe_*`、`breath_laser` 等自定义键；莉贝尔模型没做这些动作，需要时按 §3 的方式新增。

### 2.3 其他动画（内置表情，仅莉贝尔需要映射）

DS 内置表情约 60 条（见《自定义模型总结》§3.4）。DS 自带模型里，剔除 28 个必选、2 个存在性动画和无效键之后，剩下的就是这些表情与休息/娱乐类动画（`sitting_*`、`resting_*`、`lying_*`、`rocking_*`、`vibing_*` 等）。**用 DS 自带模型时它们不需要映射**；只有模型自己带表情时才需要映射（莉贝尔属于这种情况）。

莉贝尔使用的是一套自制表情集（`kubejs/data/.../liebel_emotes.json` 引用的 9 条 `liebel_*`，不是 DS 内置那 60 条），它们被移植成了 YSM 的 `extra0~7`（逐帧内容差 0.0~0.7，一一对应）：

| DS 动画 ID | YSM 动画 ID | 来源文件 | YSM 槽位名（`ysm.json`） | 时长对照 |
|---|---|---|---|---|
| `liebel_reading` | `extra0` | extra | 看书 | 1.0s（hold）→ 10000s 循环 |
| `liebel_hello` | `extra1` | extra | 招呼 | 1.5s → 1.5s |
| `liebel_clap` | `extra2` | extra | 鼓掌 | 1.5s → 1.5s |
| `liebel_yes` | `extra3` | extra | 可以 | 1.5s → 1.5s |
| `liebel_no` | `extra4` | extra | 不行 | 1.5s → 1.5s |
| `liebel_cheer` | `extra5` | extra | 胜利 | 1.0s → 1.0s |
| `liebel_dance` | `extra6` | extra | 手摇（实际是跳舞） | 1.25s → 1.25s |
| `liebel_laugh` | `extra7` | extra | doodle（实际是笑） | 0.83s → 0.83s |
| `liebel_relax` | — | — | 无 | DS 独有（读书待机）；YSM 无对应，可新增 `extra8` 或复用 `extra0` |

> 实测内容差：`extra0` 0.0、`extra1` 0.4、`extra2` 0.2、`extra3` 0.1、`extra4` 0.1、`extra5` 0.2、`extra6` 0.7、`extra7` 0.1——全部是同一份动画。
> `ysm.json` 里 `extra6`/`extra7` 的显示名（手摇/doodle）与实际内容（跳舞/大笑）不符，但 ID 对应已由逐帧比对确认，按上表即可。
> **无效/兼容键不需要映射**：`sleep`、`sleep_right`（DS 兼容键，代码不单独引用）、`sit_dentist`（牙医椅变体）、`empty`（空动画占位）、`land`/`fly_alt`/`head_turn`（旧版遗留，代码已不引用）。

### 2.4 复核结论（按源码功能 + 逐帧内容）

把 44 条 DS 动画逐条查了"内容实况"与"DS 源码里的功能"是否对得上，结论如下——**映射表本身基本无误，真正有问题的是 DS 文件里若干条动画的内容**：

| DS 键 | 内容实况 | 与功能是否相符 | 处理建议 |
|---|---|---|---|
| `run` | 与 `fly` 完全相同：只有 wing2/3/5/6 扇翅 | ❌ 奔跑不该扇翅膀 | 单独做一条跑步循环（YSM 的 `run` 同样是扇翅，见 §4.4，需要两边一起修） |
| `fly_dive` / `fly_dive_alt` / `fly_land` / `fly_land_end` / `fall_loop` | 全是 `fly` 的副本 | ⚠️ 能看，但俯冲/落地/坠落没有区分 | 至少给俯冲、落地、坠落各做一条 |
| `bite` / `dig` | 同一份右臂挥击（大臂 48°+前臂 116°），无头部动作 | ⚠️ 挖掘可用，咬击不像咬 | 给 `bite` 补头颈前冲 |
| `cast_magic_alt` / `magic_alt` | 等于表情 `liebel_hello`（招手） | ❌ 引导施法像打招呼 | 换成 iss 施法或新做 |
| `cast_mass_buff` / `mass_buff` | 等于表情 `liebel_laugh`（大笑） | ❌ 群体增益像大笑 | 同上 |
| `cast_self_buff` / `self_buff` | 等于表情 `liebel_cheer`（欢呼） | ⚠️ 举手欢呼当自身增益，勉强可接受 | 可保留 |
| `spell_charge` | 独立动画：双手（含手指骨骼）前伸蓄力，7 骨骼 | ✅ 唯一像样的施法动作 | 保留，作蓄力基座 |
| `breath` | 单帧静态（0 自由度） | ❌ 吐息没有任何动作 | 新做 |
| `sit` / `sit_dentist` / `sit_on_magic_source` | 三键同内容（坐姿） | ✅ 可接受 | 保留 |
| `idle` | 只有 3° 级别的微动（肩/书/翼） | ⚠️ 基本算静态 | 可选：加呼吸起伏 |
| `liebel_relax` | 单帧静态（25 骨骼、0 自由度） | ⚠️ 只是"摆姿势" | 可选：加翻书小动作 |

**结论：映射表（DS 键 → YSM 键）经逐帧比对全部成立；DS 文件里存在 8 个键共用一份扇翅、`bite==dig`、三个施法键复用表情、`breath` 静态等问题，属于动画内容层面的缺陷，见 §4.4。**

## 三、施法映射设计（`iss` 系列）

### 3.1 为什么是 `iss`

YSM 的施法动画由铁魔法（Iron's Spells）驱动：`SpellbookBinding.extractSpellAnimationName` 读取玩家 PlayerAnimator 层上当前施法动画的名字（`instant_projectile`、`long_cast`…），加上 `iss:` 前缀后去找模型动画（`SpellbookBinding.java:23-56`）。所以：

- 模型只要提供 `iss:xxx` 动画，玩家施放对应铁魔法时就会播放；
- 莉贝尔原模没有 `iss.animation.json`（`ysm.json` 的 `files.player.animation` 里没有 `irons_spell_books`），因此现在施法时无动画；
- 官方 `default` 模型提供了 19 个 `iss:*`，可直接作为"施法姿态库"。

### 3.2 设计原则

1. **姿态语义优先**：DS 的 8 类施法按"蓄力/引导/自身增益/群体增益/吐息"五类语义，去 19 个 `iss` 里找最接近的手势；
2. **循环方式优先**：DS 的 `magic_alt`/`self_buff`/`mass_buff`/`breath` 是循环，尽量选 `iss` 里 `loop=true` 的（`charge_black_hole`、`cross_arms`）或加以改造；
3. **不新增骨骼**：只用 default 已有的 6~13 根骨骼动画，保证复制过来就能用。

### 3.3 映射表（设计）

| DS 动画 ID | YSM 动画 ID | 来源文件 | 取舍理由 |
|---|---|---|---|
| `spell_charge` | `iss:charge_black_hole` | iss | 5s 循环、双手在胸前凝聚法力，最贴合"蓄力读条"（DS 4s） |
| `cast_magic_alt` | `iss:cross_arms` | iss | 1s 循环、双手交叉起势，作引导起手 |
| `magic_alt` | `iss:long_cast` | iss | 5s 长施法、单手前推，作引导循环本体 |
| `cast_self_buff` | `iss:charge_raised_hand` | iss | 1.5s、单手上举蓄力，作自身增益起手 |
| `self_buff` | `iss:instant_self` | iss | 0.375s 自身施法（收于胸前），作增益循环（需改 `loop`） |
| `cast_mass_buff` | `iss:cast_t_pose` | iss | 0.25s 双臂展开，群体增益起手 |
| `mass_buff` | `iss:cast_t_pose` | iss | 同上，循环播放即为持续群体增益 |
| `breath` | `iss:charge_spit` → `iss:charge_spit_finish` | iss | 口部蓄力 0.708s + 收尾 0.25s，是 19 个里唯一"从嘴部发出"的动画，天然适合吐息 |
| `fly_animation_magic` | `iss:continuous_overhead` | iss | 0.88s 单手过头持续施法，适合飞行中吟唱 |

补充选项（若想要更"重"的表现）：`mass_buff` 可换 `iss:stomp`（1.04s、13 骨骼、踏地爆发）；`spell_charge` 可换 `iss:charge_wavy`（0.67s 波动蓄力）。

### 3.4 落地步骤（把施法动画装进莉贝尔模型）

1. 从 `default` 复制 `animations/iss.animation.json` 到 `莉贝尔原模\` 目录；
2. 在 `ysm.json` 的 `files.player.animation` 里加 `"irons_spell_books": "iss.animation.json"`；
3. 若要"DS 姿态版"，把 §3.3 映射的 DS 动画重命名成 `iss:xxx`（保留 DS 关键帧、骨骼名改成 YSM 的 `Root/UpBody/LeftArm…`），整体替换 default 那 19 条；
4. 循环需求：`long_cast`/`instant_self`/`cast_t_pose` 这类一次性动画若要当循环用，把 `"loop"` 改成 `true`（DS 原动画多为循环，直接沿用其 `loop` 值即可）。

> 若不想改任何文件：只要在 `ysm.json` 里注册 default 的 `iss.animation.json`，YSM 就会在铁魔法施法时播放 default 的施法动作（不含 DS 风格），这是零成本方案。

## 四、缺口与建议

### 4.1 DS 侧文件缺口（`liebel.animation.json` 自身）

| DS 必需键 | 莉贝尔文件 | 后果 |
|---|---|---|
| `sleep` | 缺 | 睡觉时 DS 记 error 并回退 |
| `sleep_right` | 缺（只有 `sleep_left`） | 朝右睡时报 error |
| `use_item_right` / `use_item_left` | 缺 | 用物品时无动画 |
| `eat_item_right` / `eat_item_left` | 缺 | 进食时无动画 |
| `fly_idle` | 缺（可选键） | 悬停退回 `fly` |
| `create_skyhook_riding` | 缺（可选键） | 钩爪骑乘退回 `fly` |

### 4.2 YSM 侧缺口

| 需要的 DS 行为 | YSM 现状 | 建议 |
|---|---|---|
| 坠落循环 | 只有 `jump` 覆盖离地 | 可接受 |
| 奔跑 | YSM 的 `run` 与 `fly` 内容相同（也是扇翅，差 0.1） | 与 DS 的 `run` 问题同源，两边一起修（§4.4） |
| 挖掘（站/潜行） | 无 | 用 `swing_hand`/`sneaking` 近似 |
| 咬击 | 无嘴部动画 | 用 `swing_hand` |
| 读书待机（`liebel_relax`） | 无 | 新增 `extra8`，或并入 `extra0` |
| 左右侧睡 | 只有 `sleep` | 可接受（YSM 不支持镜像） |
| 施法 8 类 | 无 `iss` | §3.3 |

### 4.3 建议新增（按性价比排序）

1. **`iss.animation.json`（最高优先）**：8 条施法映射直接决定"龙娘会不会施法"；
2. `extra8`（relax/读书待机）；
3. `bite` 专用嘴部动画（YSM 侧支持新增任意名称，由控制器条件触发）；
4. `dig`/`dig_sneak` 挖掘动画。

### 4.4 莉贝尔 DS 动画文件的重复/占位问题（复核发现）

逐帧比对后发现 `liebel.animation.json` 有 6 组"一键多表"和 5 条静态占位，这是"某些动画看起来不对"的根源：

| 重复组 | 成员（内容逐帧相同，差 0.0） | 问题 |
|---|---|---|
| 扇翅组（8 个键） | `run`、`fly`、`fly_dive`、`fly_dive_alt`、`fly_land`、`fly_land_end`、`fall_loop`、`fly_animation_magic` | 奔跑/俯冲/落地/坠落全是同一份扇翅膀 |
| 挥臂组 | `bite`、`dig` | 咬击与挖掘共用右臂挥击 |
| 招手组 | `cast_magic_alt`、`magic_alt`、`liebel_hello` | 引导施法 = 打招呼 |
| 大笑组 | `cast_mass_buff`、`mass_buff`、`liebel_laugh` | 群体增益 = 大笑 |
| 欢呼组 | `cast_self_buff`、`self_buff`、`liebel_cheer` | 自身增益 = 欢呼（勉强可接受） |
| 坐姿组 | `sit`、`sit_dentist`、`sit_on_magic_source` | 三种坐姿同内容（可接受） |
| 静态占位 | `breath`、`jump`、`sneak`、`sleep_left`、`liebel_relax` | 单帧、无自由度；`jump`/`sneak`/`sleep` 在 YSM 侧同样是静态姿态，属正常 |

> 补充：YSM 侧的 `run` 与 `fly` 也是同一份扇翅（内容差 0.1），所以"奔跑扇翅膀"不是 DS 移植时搞错的，而是莉贝尔原模本身如此——要修需两边一起修。

修复优先级（建议）：

1. `cast_magic_alt`/`magic_alt`（引导）→ 换成 §3.3 的 `iss:long_cast` 或新做"双手前推";
2. `cast_mass_buff`/`mass_buff` → 新做"双臂张开/画圈"；
3. `run` → 做真正的跑步循环（DS + YSM 同步）；
4. `bite` → 加头颈前冲（可参考 DS 自带龙的 `bite`：只有头/颈/躯干 3 根骨骼）；
5. `breath` → 新做口部吐息（参考 `iss:charge_spit`）；
6. `fly_dive`/`fly_land`/`fall_loop` → 至少各做一条变体；
7. `idle`/`liebel_relax` → 可选加呼吸/翻书微动。

## 五、落地要点（YSM 侧怎么触发这些动画）

### 5.1 YSM 自动状态（`AnimationRegister.java:16-44`）

优先级从高到低，先命中先播放：

| 优先级 | 动画（YSM ID） | 触发条件 |
|---|---|---|
| HIGHEST | `death` | 死亡（PLAY_ONCE） |
| HIGHEST | `riptide` | 三叉戟旋转 |
| HIGHEST | `sleep` | 睡觉姿态 |
| HIGHEST | `swim` | 游泳姿态 |
| HIGHEST | `climb` | 爬行姿态 + 移动 |
| HIGHEST | `climbing` | 爬行姿态 |
| HIGHEST | `ladder_up` / `ladder_stillness` / `ladder_down` | 在可攀爬物上，按竖直速度分三态 |
| HIGH | `fly` | 创造飞行/飞行中 |
| HIGH | `elytra_fly` | 鞘翅滑翔 |
| NORMAL | `swim_stand` | 在水中未着地 |
| NORMAL | `attacked` | 受击（PLAY_ONCE） |
| NORMAL | `jump` | 离地且不在水中 |
| NORMAL | `sneak` | 潜行 + 移动 |
| NORMAL | `sneaking` | 潜行 |
| LOW | `run` | 疾跑 |
| LOW | `walk` | 移动 |
| LOWEST | `idle` | 兜底 |

> DS 的 `fly_dive`/`fly_land`/`fall_loop` 在 YSM 无独立状态，都会落到 `fly` 或 `jump`，这就是 §2.1 归并映射的原因。

### 5.2 触发通道

| 通道 | 涉及动画 | 触发方式 |
|---|---|---|
| 状态机 | §5.1 全部 | 由代码条件自动切换 |
| 物品动作 | `use_mainhand` / `use_offhand` / `swing_hand` / `swing_offhand` | 使用物品/挥手时 |
| 铁魔法 | `iss:*` | 施法时按施法类型自动选取（`SpellbookBinding`） |
| 轮盘/按键 | `extra0~7` | 玩家按 `ysm.json` 的 `extra_animation` 名称手动触发 |
| 并行控制器 | `parallel0~7` / `pre_parallel0~4` | `parallel_controllers.json` 里的 molang 条件叠加（加性层，不放主体状态） |
| 其它模组 | `tac:*`、`swem:*`、`carryon:*`、`arm:*` | 对应模组/手部层自动调用 |

### 5.3 循环与时长的坑

- DS 的 `spell_charge`/`magic_alt`/`cast_magic_alt` 是 `hold_on_last_frame`（停在末帧），YSM 的 `iss` 多为一次性；移植时把 `loop` 改成 `true` 或保留 hold 语义；
- DS 的 `jump` 是 PLAY_ONCE（0.75s），YSM 的 `jump` 是 LOOP；在空中停留久时表现不同，介意的话给 YSM `jump` 设 `"loop": false`；
- DS 的 `sleep_left` 是 `hold_on_last_frame`，YSM `sleep` 无 loop 字段（默认），二者语义接近；
- 表情 `extra0` 时长 10000s 是作者故意的"无限循环"，移植 DS `liebel_reading` 时不要照搬 1s。

## 附录 A：莉贝尔 YSM 原模动画全表（47）

`main.animation.json`（39）：`GUI`、`attacked`、`boat`、`climb`、`climbing`、`death`、`elytra_fly`、`fly`、`idle`、`jump`、`ladder_down`、`ladder_stillness`、`ladder_up`、`parallel0`~`parallel6`、`pre_parallel0`~`pre_parallel4`、`ride`、`ride_pig`、`riptide`、`run`、`sit`、`sleep`、`sneak`、`sneaking`、`swim`、`swim_stand`、`swing_hand`、`use_mainhand`、`use_offhand`、`walk`、`变身`。

`extra.animation.json`（8）：`extra0`~`extra7`。

另有 `arm.animation.json`（62，手部层：`use_mainhand:eat`、`swing:sword` 等）、`tac.animation.json`（43，TACZ 枪械）、`swem.animation.json`（11，SWEM 马术）、`carryon.animation.json`（4）。

## 附录 B：default 的 19 个 `iss` 动画用途

| ID | 时长 | 循环 | 设计用途 |
|---|---|---|---|
| `iss:cast_t_pose` | 0.25 | 否 | 双臂展开（群体施法起手） |
| `iss:charge_arrow` | 1.5 | 否 | 拉弓蓄力 |
| `iss:charge_black_hole` | 5.0 | **是** | 双手凝聚（蓄力循环） |
| `iss:charge_raised_hand` | 1.5 | 否 | 单手上举蓄力 |
| `iss:charge_spit` | 0.71 | 否 | 口部蓄力（吐息前摇） |
| `iss:charge_spit_finish` | 0.25 | 否 | 吐息收尾 |
| `iss:charge_wavy` | 0.67 | 否 | 波动蓄力 |
| `iss:charged_throw` | 2.0 | 否 | 蓄力投掷 |
| `iss:continuous_overhead` | 0.88 | 否 | 单手过头持续施法 |
| `iss:continuous_thrust` | 0.44 | 否 | 单手前推持续施法 |
| `iss:cross_arms` | 1.0 | **是** | 双手交叉（引导起手） |
| `iss:horizontal_slash_one_handed` | 0.96 | 否 | 单手横斩 |
| `iss:instant_projectile` | 0.5 | 否 | 瞬间弹道施法 |
| `iss:instant_self` | 0.375 | 否 | 瞬间自身施法 |
| `iss:instant_slash` | 0.5 | 否 | 瞬间斩击 |
| `iss:long_cast` | 5.0 | 否 | 长施法（引导循环本体） |
| `iss:long_cast_finish` | 0.375 | 否 | 长施法收尾 |
| `iss:stomp` | 1.04 | 否 | 踏地爆发 |
| `iss:touch_ground` | 0.71 | 否 | 触地施法 |

## 附录 C：验证方法与源码索引

- DS 动画文件：`kubejs/assets/dragonsurvival/animations/liebel.animation.json`（44 条，骨骼 3~34 根）
- YSM 基准：`D:\Minecraft\Models\YSM\莉贝尔原模\{main,extra,arm,tac,swem,carryon}.animation.json`、`ysm.json`、`parallel_controllers.json`
- 判定脚本（临时，跑完已删）：
  - 第一步"功能框定"：按 DS `DragonEntity.predicate` 与 YSM `AnimationRegister` 的状态谓词列出候选对，不看骨头名；
  - 第二步"逐帧内容比对"：两侧每个通道（骨骼 × rotation/position/scale × 轴）按各自动画时长归一化到 41 个采样点做线性插值后求平均绝对差。DS 关键帧是三种格式（单值/三值/带时间戳），YSM 是 `post/lerp_mode` 带插值求值函数，两侧必须各按自身时长归一化；
  - 第三轮"重复组检测"：对每对动画算全通道差，差 0.0 的归为一组（用于发现 §4.4 的共用动画）。
- YSM 源码：`OpenYSM/common/src/main/java/com/elfmcys/yesstevemodel/client/animation/AnimationRegister.java:16-44`（状态机）、`.../predicate/LivingMovementAnimationPredicate.java:33-78`（骑乘/坐）、`.../predicate/InteractionHandAnimationPredicate.java`（用物品）、`.../predicate/ItemHoldAnimationPredicate.java:54`（挥手）
- 铁魔法/YSM 桥：`OpenYSM/forge/src/main/java/com/elfmcys/yesstevemodel/client/compat/ironsspellbooks/SpellbookBinding.java:23-56`；`IronsSpells` 的动画名定义：`SpellAnimations.java:10-37`
- DS 侧施法动画引用：技能 json 的 `activation.animations.start_and_charging.animation_key`（如化形技能用 `cast_mass_buff`，以太龙化形用 `dance`）
