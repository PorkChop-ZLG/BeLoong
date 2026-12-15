# 【化龙】龙之生存与 YSM 模型动画映射

## 零、结论速览

本文用于把 YSM 动作移植到 BeLoong 的 Dragon Survival 2.0.78。龙娘先完成 34 个必选键和 8 个项目要求的通用施法键，再按能力和表情需求补其他动作。原模和新模同名的骨骼仍可能有不同枢轴、父骨或默认角度。总表新增「循环」列，以 DS 代码为准判定，共 24 处 YSM 素材需要调整，见 §4.5。

莉贝尔·苔原战裙和莉贝尔·图书管理员共用一份动画和一套表情。 [动画](../kubejs/assets/dragonsurvival/animations/liebel.animation.json) · [表情集](../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/liebel_emotes.json)

**星辰龙「末影龙娘」** · [55 条动画](../kubejs/assets/dragonsurvival/animations/mo.animation.json) · [9 项表情](../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/mo_emotes.json) · [逐组映射](./plans/2026-12-13-star-dragon-mo-human-migration.md#三实施顺序)。2026-12-15 动画和表情已通过玩家验收。原模空轨 `jump / elytra_fly / hover` 分别从起跳和下落、滑翔与扇翼、飞行起伏拆出。待机沿用 NPC 的 `idle` 并校正朝向。星辉闪耀保留 NPC 版本 `mo_dance`，其余八项从 `extra.animation.json` 的中文键转成 `mo_` 开头的玩家键，见[正式轮盘逐键表](./【化龙】龙娘模型替换与适配设计.md#五正式表情轮盘)。

| 末影龙娘的施法键 | 星辰龙入口 |
| --- | --- |
| `spell_charge → breath` | `stellar_breath` 使用两段，`black_hole / white_hole` 使用蓄力 |
| `cast_magic_alt → magic_alt` | `stardust_armor / gravitational_field` |
| `cast_mass_buff → mass_buff` | `supernova_explosion` 使用两段，`be_star_human` 仅用维持段 |
| `cast_self_buff → self_buff` | 预留，当前星辰龙技能未直接使用 |

## 一、判定方法

1. 看动作在两边何时触发。YSM 先查 `ysm.json` 和实际动画文件，DS 用下表确定目标键。
2. 在新旧模型中对照起手、中间帧和末帧。检查头、手、脚、尾和道具的位置，核对骨骼的父子关系与枢轴。
3. 把缺少专用素材的动作记为近似。两边动作名字相同也要看实际姿势，例如 DS 的 `sneak` 是静止潜行，而 YSM 的 `sneak` 是移动潜行。
4. 循环看 DS 代码而不是动画文件的 `loop` 标记：常规状态由 `DragonAnimations` 的 `thenLoop`/`PLAY_ONCE` 决定，能力动画由 `start_and_charging`、`looping`、`end` 三种槽位决定，详见 §4.5。

## 二、映射总表（DS → YSM，按必选和可选分类）

必选键覆盖常规动作和界面预览。可选键用于能力、表情、常驻效果和特定兼容场景，也包含仍留在内置资产里的旧键。旧键的实际用途见备注。

### 2.1 必选动画（34 个）

| DS 键 | YSM 候选 | 循环 | 用途与备注 |
| --- | --- | --- | --- |
| `idle` | `idle` | 是（无需调整） | 站立待机 |
| `walk` | `walk` | 是（无需调整） | 行走 |
| `run` | `run` | 是（无需调整） | 疾跑 |
| `jump` | `jump` | 否（需要调整） | 起跳，单次播放 |
| `sneak` | `sneaking` | 是（无需调整） | 原地潜行 |
| `sneak_walk` | `sneak` | 是（无需调整） | 潜行移动 |
| `dig_sneak` | `sneaking` | 是（无需调整） | 潜行挖掘，需要 sneaking 和 swing_hand 合成 |
| `dig` | `swing_hand` | 是（需要调整） | 挖掘，可用挥臂近似 |
| `fall_loop` | `jump` | 是（无需调整） | 下落循环，从离地姿势制作 |
| `climbing_up` | `ladder_up` | 是（无需调整） | 向上攀爬 |
| `climbing_down` | `ladder_down` | 是（无需调整） | 向下攀爬 |
| `swim` | `swim_stand` | 是（无需调整） | 水中慢速或停留 |
| `swim_fast` | `swim` | 是（无需调整） | 快速游动 |
| `fly` | `fly` | 是（无需调整） | 普通飞行 |
| `fly_soaring` | `elytra_fly` | 是（无需调整） | 滑翔，避免再次加入渲染器的整体倾斜 |
| `fly_dive` | `fly` | 是（无需调整） | 俯冲，按目标模型调整 |
| `fly_dive_alt` | `fly` | 是（无需调整） | 另一种俯冲 |
| `fly_spin` | `riptide` | 是（无需调整） | 旋转飞行 |
| `fly_land` | `fly` | 是（无需调整） | 下降接近地面 |
| `fly_land_end` | `jump` | 否（需要调整） | 落地收尾，单次播放 |
| `sit` | `sit` | 是（需要调整） | 乘坐姿势 |
| `sit_on_magic_source` | `sit` | 是（需要调整） | 魔力源上的坐姿 |
| `sleep_left` | `sleep` | 是（需要调整） | 常规睡眠 |
| `bite` | `swing_hand` | 是（需要调整） | 咬击，缺咬合素材时可暂用挥臂 |
| `eat_item_right` | `arm/use_mainhand:eat` | 是（需要调整） | 右手进食 |
| `eat_item_left` | `arm/use_offhand:eat` | 是（需要调整） | 左手进食 |
| `use_item_right` | `use_mainhand` | 是（需要调整） | 右手使用物品 |
| `use_item_left` | `use_offhand` | 是（需要调整） | 左手使用物品 |
| `fly_animation_magic` | `fly` | 是（无需调整） | 皮肤预览，悬停扇翼、轻微起伏 |
| `sit_dentist` | `idle` | 是 | 造型编辑器默认预览，沿用自然站立待机 |
| `spinning_on_back` | `sleep` | 是（需要调整） | 改为仰卧，绕身体中心竖轴旋转，4.16 秒转三圈 |
| `vibing_sitting` | `sit` | 是（需要调整） | 固定坐姿，随节拍点头左右摆动，3.2 秒一轮 |
| `shy_sitting` | `sit` | 是（需要调整） | 坐姿含胸低头，双手遮脸，4.2 秒一轮 |
| `rocking_on_back` | `sleep` | 是（需要调整） | 改为仰卧，屈膝前后摇摆，3.04 秒一轮 |

### 2.2 可选动画

下表包括 DS 内置五份动画文件的其余键，以及原生可用的常驻槽。数据包和附属模组可以引用额外的自定义键，按能力或表情配置补齐。

#### 2.2.1 按存在性启用的动画

| DS 键 | YSM 候选 | 循环 | 备注 |
| --- | --- | --- | --- |
| `fly_idle` | `fly` | 是（无需调整） | 接近悬停时播放，缺失时继续用 fly |
| `create_skyhook_riding` | `ride` | 是（需要调整） | 机械动力 天空钩 的可选骑乘动作，需要把 ride 倒过来 |
| `continuous_0` | `并行动画` | 是（无需调整） | 有这个键时由第 1 个常驻槽读取 |
| `continuous_1` | `并行动画` | 是（无需调整） | 有这个键时由第 2 个常驻槽读取 |
| `continuous_2` | `并行动画` | 是（无需调整） | 有这个键时由第 3 个常驻槽读取 |
| `continuous_3` | `并行动画` | 是（无需调整） | 有这个键时由第 4 个常驻槽读取 |

#### 2.2.2 特殊的占位动画

| DS 键 | YSM 候选 | 循环 | 备注 |
| --- | --- | --- | --- |
| `empty` | — | — | 空白动作，默认表情集仍用来配合锁头等效果。 |
| `spell_shot` | — | — | 默认表情集的咬击混合动作使用。 |

#### 2.2.3 常用的施法动画

| DS 键 | YSM 候选 | 循环 | 备注 |
| --- | --- | --- | --- |
| `spell_charge` | `iss:charge_spit` | 是（需要调整） | 收臂蓄力，头部轻颤 |
| `breath` | `iss:charge_spit_finish` | 是（需要调整） | 前倾持续吐息 |
| `cast_magic_alt` | `fly` + `iss:long_cast_finish` | 是（需要调整） | 悬停引导，双手蓄势 |
| `magic_alt` | `iss:long_cast_finish` + `fly` | 否（需要调整） | 双手前推，收翼回正 |
| `cast_mass_buff` | `iss:long_cast` + `fly` | 是（需要调整） | 双臂高举，展翼维持 |
| `mass_buff` | `iss:long_cast` + `iss:cast_t_pose` | 否（需要调整） | 双臂向外展开后落下 |
| `cast_self_buff` | `iss:instant_self` + `idle` | 是（需要调整） | 单手靠胸，随呼吸起伏 |
| `self_buff` | `iss:instant_self` | 否（需要调整） | 手向内收，低头回正 |

**合并备注**　按 `default/animations/iss.animation.json` 的秒数取帧，`fly`、`idle` 取自 `main.animation.json`。把选中的轨道合成一个 DS 键。同一骨骼只保留一条同类轨道，循环首尾对齐，结束动作从维持姿势接起。以下节奏参考 `dragon_center`，可按目标模型调整。

- **蓄力与吐息**　取 `charge_spit` 末帧的屈肘姿势，头部略低，每 0.08 秒左右交替侧倾 1°，0.32 秒一轮。吐息取 `charge_spit_finish` 的 0.125 秒展臂姿势和 0.25 秒头部角度，保持口部朝前，2.08 秒内轻抬头再回落。有下颌骨时补两次小幅开合。两段均不写根骨和腿部。
- **引导与释放**　取 `fly` 的悬停起伏和腿姿，双臂固定在 `long_cast_finish` 第 0 秒的屈肘姿势，配合 2.52 秒的低头、抬头循环。释放时把原 0～0.1667 秒的前推拉到 0.44 秒，0.84 秒收手，1.16 秒回正。翼骨按目标模型补扇动，结束时收翼。
- **群体增益**　取 `long_cast` 0.75 秒的双臂高举姿势，去掉随机抖动，叠加 `fly` 的上身起伏和目标模型的展翼动作。维持时只做小幅起伏，避免每轮重新举手。释放时从高举姿势过渡到 `cast_t_pose` 0.125 秒的展臂姿势，跳过交叉臂起手。0.36 秒展平，0.60 秒微俯身，0.84 秒回正。
- **自身增益**　保留 `idle` 的呼吸，取 `instant_self` 0.125 秒的右臂和前臂，将手调到胸前，左臂放松，4.2 秒一轮。结束时用 0.125～0.375 秒的收手段，先让手贴近胸口，0.28 秒低头，0.52 秒放手回正。

#### 2.2.4 默认表情集实际引用的动画

| DS 键 | YSM 候选 | 循环 | 备注 |
| --- | --- | --- | --- |
| `blend_angry` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_blep` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_close_eyes` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_dig` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_hand_paper` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_hand_rock` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_hand_scissors` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_licking` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_maw` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_sad` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_sniffing` | — | — | 可作为混合表情，按表情集引用。 |
| `blend_yawning` | — | — | 可作为混合表情，按表情集引用。 |
| `flapping_wings_standing` | — | — | 内置表情素材，按需从表情集引用。 |
| `flapping_wings_standing_biped` | — | — | 内置表情素材，按需从表情集引用。 |
| `holding_passenger_standing_biped` | — | — | 内置表情素材，按需从表情集引用。 |
| `holding_paws_sitting` | — | — | 内置表情素材，按需从表情集引用。 |
| `hugging_sitting` | — | — | 内置表情素材，按需从表情集引用。 |
| `hugging_sitting_winged` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_covering_with_wing_left` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_covering_with_wing_right` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_leaning_on_wall` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_left` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_on_back` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_right` | — | — | 内置表情素材，按需从表情集引用。 |
| `resting_straight` | — | — | 内置表情素材，按需从表情集引用。 |
| `sad_sitting` | — | — | 内置表情素材，按需从表情集引用。 |
| `shaking_standing` | — | — | 内置表情素材，按需从表情集引用。 |
| `shy_lying` | — | — | 内置表情素材，按需从表情集引用。 |
| `sitting_curled_tail_left` | — | — | 内置表情素材，按需从表情集引用。 |
| `sitting_curled_tail_right` | — | — | 内置表情素材，按需从表情集引用。 |
| `sitting_spinning_item` | — | — | 内置表情素材，按需从表情集引用。 |
| `sleep_right` | — | — | 默认表情集仍引用，常规睡眠读取 sleep_left。 |
| `sleeping_on_side_left` | — | — | 内置表情素材，按需从表情集引用。 |
| `sleeping_on_side_straight_left` | — | — | 内置表情素材，按需从表情集引用。 |
| `vibing_standing` | — | — | 内置表情素材，按需从表情集引用。 |

#### 2.2.5 动画文件里保留但无用的动画

| DS 键 | YSM 候选 | 循环 | 备注 |
| --- | --- | --- | --- |
| `blend_wing_hug` | — | — | 内置混合素材，仅部分动画文件存在，默认表情集未引用。 |
| `kissing_sitting` | — | — | 内置动画素材，默认表情集未引用。 |
| `kissing_sitting_winged` | — | — | 内置动画素材，默认表情集未引用。 |
| `resting_sleepy_left` | — | — | 内置动画素材，默认表情集未引用。 |
| `resting_sleepy_right` | — | — | 内置动画素材，默认表情集未引用。 |
| `sad_lying` | — | — | 内置动画素材，默认表情集未引用。 |
| `sleeping_on_back` | — | — | 内置动画素材，默认表情集未引用。 |
| `sleeping_on_side_right` | — | — | 内置动画素材，默认表情集未引用。 |
| `sleeping_on_side_straight_right` | — | — | 内置动画素材，默认表情集未引用。 |
| `sleeping_right` | — | — | 内置动画素材，默认表情集未引用。 |
| `sleeping_straight` | — | — | 内置动画素材，默认表情集未引用。 |
| `spinning_on_back_fast` | — | — | 内置动画素材，默认表情集未引用。 |

#### 2.2.6 已经废弃的动画

| DS 键 | YSM 候选 | 循环 | 备注 |
| --- | --- | --- | --- |
| `fly_alt` | — | — | 旧键，当前飞行状态不读取。 |
| `land` | — | — | 旧键，当前落地改用 fly_land、fly_land_end。 |
| `head_turn` | — | — | 旧键，当前控制器未单独读取。 |
| `sleep` | — | — | 旧键，当前常规睡眠读取 sleep_left。 |
| `tail_turn` | — | — | 旧键，内置文件保留，当前控制器未单独读取。 |
| `statue_pose_0` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_1` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_10` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_11` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_12` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_2` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_3` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_4` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_5` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_6` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_7` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_8` | — | — | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_9` | — | — | 内置雕像姿势，常规状态机不调用。 |

### 2.3 模型专有动画

#### 莉贝尔

| DS 键 | YSM 来源 | 备注 |
| --- | --- | --- |
| `liebel_reading` | `extra0` | 0.5 秒起手后保持末帧 |
| `liebel_hello` | `extra1` | 招呼 |
| `liebel_clap` | `extra2` | 鼓掌 |
| `liebel_yes` | `extra3` | 点头 |
| `liebel_no` | `extra4` | 摇头 |
| `liebel_cheer` | `extra5` | 欢呼 |
| `liebel_dance` | `extra6` | 跳舞 |
| `liebel_laugh` | `extra7` | 大笑 |
| `liebel_relax` | `原 idle 后半段` | 悬浮、起伏和翻书，单次播放 56 秒 |

莉贝尔共 55 条动画，正式轮盘只收录表中的 9 个专有表情。它的 `continuous_0` 用于头眼跟随和眨眼，`continuous_1` 用于头发和尾巴随动。两个名字都是 DS 的通用槽。

#### 青龙（以太龙娘）

青龙以 YSM「青龙正式版」为动作来源，共 54 条动画，正式轮盘只收录下表的 8 个专有动作。两条 DS 常驻动画分别负责头眼与光环、头发与尾巴和裙摆。几何保留单套服装、Z=+8 基准和原 UV 布局。 [青龙几何](../kubejs/assets/dragonsurvival/geo/qinglong.geo.json) · [青龙动画](../kubejs/assets/dragonsurvival/animations/qinglong.animation.json) · [青龙表情集](../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/qinglong_emotes.json)

| 青龙专有键 | YSM 来源 | 备注 |
| --- | --- | --- |
| `dance` | `extra7` | 铃兰摇，10.5 秒循环。表情轮盘、以太龙娘化形能力和 `weather_dance` 共用此键。 |
| `qinglong_duck_sit` | `extra6` | 鸭子坐，1.25 秒起手后保持末帧。按新骨架调整了落座高度、裙摆和尾梢，避免穿地。 |
| `qinglong_wave` | `extra1` | 打招呼，单次播放 1.5 秒。 |
| `qinglong_formal_stance` | `extra2` | 前腹式站姿，0.75 秒起手后保持末帧。 |
| `qinglong_ground_sleep` | `extra3` | 席地而眠，1.375 秒起手后保持末帧。按目标骨架调整了接地姿势。 |
| `qinglong_cross_arms` | `extra4` | 抱胸拒绝，单次播放 1.5 秒。 |
| `qinglong_shy` | `extra5` | 羞涩，使用正式版的 3 秒动作。 |
| `qinglong_zombie_dance` | `extra0` | 僵尸舞，单次播放 18.5 秒。在 DS 表情轮盘中作为独立动作。 |

## 三、施法映射设计（`iss` 系列）

下列来源是可复用的候选。先看能力配置的目标键和阶段，再挑接近的原动作。

### 3.1 为什么是 `iss`

OpenYSM 的 `SpellbookBinding.determinePlayState` 从铁魔法当前动画的 `extraData.name` 取名，拼接 `iss:` 后查找同名动作。§2.2.3 的组合是移植方案，需在导出前合并。模板在 `default/animations/iss.animation.json`，莉贝尔原模的施法素材是从该模板补入 DS 侧的。

### 3.2 设计原则

区分起手、持续和收尾。吐息持续阶段会反复播放，使用稳定喷吐姿势做循环。迁移通道时检查新模型能否做出原姿势。

## 四、现有覆盖与移植建议

### 4.1 DS 侧覆盖情况

青龙和莉贝尔均已通过玩家验收。两人各有 §2.1 的 34 个必选键和 §2.2.3 的 8 个通用施法键。通用施法在 DS 中可选，在本项目的龙娘交付清单中要求做齐。

造型编辑器和祭坛使用的 5 个展示键均已补齐。`fly_animation_magic` 用于皮肤预览，播放 2.52 秒悬停循环。上述动作保留在动画文件中，正式轮盘仅开放角色专属表情。具体清单见[适配设计第五节](./【化龙】龙娘模型替换与适配设计.md#五正式表情轮盘)。

下表记录青龙原模缺少的平台坐姿、进食和物品使用动作所采用的素材。

| 补齐的 DS 键 | 青龙 YSM 来源 |
| --- | --- |
| `sit_on_magic_source` | 主动画 `sit` |
| `eat_item_right` | 手部动画 `use_mainhand:eat` |
| `eat_item_left` | 手部动画 `use_offhand:eat` |
| `use_item_right` | 主动画 `use_mainhand` |
| `use_item_left` | 主动画 `use_offhand` |

青龙体型现在引用 `dragonsurvival:qinglong.animation`，旧动画文件已移除。扶摇直上 `fair_wind` 改为引用 `fly_idle`。 [青龙体型](../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/aether_body_human.json) · [扶摇直上](../kubejs/data/dragonsurvival/dragonsurvival/dragon_ability/fair_wind.json)

### 4.2 YSM 侧缺口

YSM 模型可以只包含部分动作。如果找不到 DS 所需姿势，按用途选近似动作，记录共用情况，再补专用素材。

### 4.3 建议移植顺序

1. 查阅原模的 `ysm.json`，列出实际使用的主体、手部、表情和并行动画文件。
2. 从体型配置找到目标模型和动画，对照 §2.1 逐项核对 DS 键。青龙平台坐姿与双手交互的素材选择见 §4.1。原模与正式版同时存在时，先核对版本、表情名称和实际动作，再迁移对应素材。保留目标模型的骨骼比例和贴图，并核对 DS 功能挂点。
3. 为龙娘做齐 §2.2.3 的 8 个施法动作，再按能力和表情集补其他可选动作。检查双手、头颈、接地姿势和道具，再导出并回到游戏中确认。 [青龙体型](../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/aether_body_human.json) · [青龙几何](../kubejs/assets/dragonsurvival/geo/qinglong.geo.json)

### 4.4 莉贝尔阅读修复

阅读的前 0.5 秒来自 `extra0`，末帧保持由动画和表情集配合。原局部位移照搬后，Blockbench 预览的书底约为 `y = -2.75`。先抬高末帧根骨，再把书本所需的世界偏移换算到右手的局部坐标。两份新模预览中的书底约为 `y = 0.60`。其他模型应重新测量自己的位置。

### 4.5 循环一致性核对

「循环」列的判断依据是 DS 的播放请求，而不是动画文件里的 `loop` 字段。常规状态由 `DragonAnimations` 决定：只有 `jump` 和 `fly_land_end` 用 `PLAY_ONCE`，其余（含 `fly_idle`、`create_skyhook_riding`）都是 `thenLoop`。能力动画由 `SimpleAbilityAnimation` 决定：`start_and_charging` 与 `looping` 走 `AnimationType.LOOPING`，`end` 走 `PLAY_ONCE`；`CompoundAbilityAnimation` 则是「起手单次 + 后续循环」。界面预览即使没有直接对应的 YSM 素材，也按 `thenLoop` 标明循环。

DS 自带的动画文件本身就和代码不一致，不能拿文件反推：`dragon_center.json` 把 `jump`、`mass_buff`、`magic_alt`、`self_buff` 标成了循环，`dragon_west.json` 把 `cast_mass_buff` 标成了不循环，实机都以代码请求为准。GeckoLib 侧要分两种请求：`thenLoop` 强制循环、忽略 JSON 的 `loop`；`thenPlay`（`LoopType.DEFAULT`）会回落到 JSON 的 `loop` 标记（`true` 循环、`false` 单次、`hold_on_last_frame` 停在末帧）。所以 DS 用 `thenPlay` 的路径（表情、`continuous_*`、单次状态、能力 `end` 槽）仍受 JSON 影响。

按此标准，需要调整的 YSM 素材共 24 处：

| 问题 | DS 键（YSM 来源） | 处理方向 |
| --- | --- | --- |
| 单次被当成循环 | `jump`、`fly_land_end`（`jump`） | 在 YSM 侧改为单次，或按单次重新裁剪 |
| 循环被当成单次 | `dig`、`bite`（`swing_hand`）、`sleep_left`（`sleep`）、`sit`、`sit_on_magic_source`（`sit`）、`use_item_right`、`use_item_left`（`use_mainhand`、`use_offhand`）、`eat_item_right`、`eat_item_left`（`use_mainhand:eat`、`use_offhand:eat`） | DS 会持续循环，需补循环素材或做成首尾同帧 |
| 常驻动作用了单次 | `create_skyhook_riding`（`ride`） | 同上 |
| 展示动作需重制 | `spinning_on_back`、`rocking_on_back`（`sleep`）、`vibing_sitting`、`shy_sitting`（`sit`） | 取模板基础姿势，按默认龙 `dragon_center` 的节奏制作循环 |
| 施法动作分段 | §2.2.3 的 8 个键 | 5 个维持循环、3 个单次收尾，按表后备注取帧合并 |

模型之间还有两处差异：青龙的 `sit` 是单次、莉贝尔是循环，所以 `sit` 与 `sit_on_magic_source` 在青龙侧必须调整；`use_mainhand:eat`、`use_offhand:eat` 在青龙是循环、莉贝尔是单次，进食键在莉贝尔侧需要调整。青龙没有 `ladder_up`、`ladder_down`，攀爬两键要另找素材，这与循环无关。

§2.3 的模型专有表情（`dance`、`liebel_*`、`qinglong_*`）按动画文件自身的 `loop` 决定：`true` 用 `loops:true`、`duration:-1`；单次用 `loops:false`、`duration:-1`；`hold_on_last_frame` 用 `loops:false`、`duration: 2147483647` 以停在末帧。表情集与动画文件要同步，改一处就要改另一处。

## 五、落地要点（YSM 侧怎么触发这些动画）

自动状态、按键表情和其他模组触发的动画需要分别查找。

### 5.1 YSM 自动状态

从原模的行走、潜行、游泳、攀爬、飞行和睡觉状态找候选。不同模型可有不同素材，优先核对该模型自己的配置和实际姿势。

### 5.2 触发通道

手部文件常包含物品和进食动作，`extra_animation` 对应手动表情，`parallel_controllers.json` 可驱动头发、尾巴或眨眼。迁移并行动画时，把持续随动放进 DS 原生 `continuous` 槽，并用独立父骨承载随动。

### 5.3 循环与时长的坑

以 DS 的实际调用为准。需要起手一次后保持时，在动画文件写 `hold_on_last_frame`，表情集写 `loops: false`，另给表情较长的 `duration`。莉贝尔当前用整数上限 `2147483647` tick，约 3.4 年连续游戏时间，可提前手动取消。

本包的 `start_and_charging`、`looping` 请求循环，`end` 请求单次。以施法阶段的时长为准，增益持续时间不决定动画时长。默认五种龙的 `cast_mass_buff` 长度为 8.24～11.24 秒，无需统一为 8.5 秒。

## 附录 A：莉贝尔 YSM 原模动画全表

`main.animation.json`：`GUI`、`attacked`、`boat`、`climb`、`climbing`、`death`、`elytra_fly`、`fly`、`idle`、`jump`、`ladder_down`、`ladder_stillness`、`ladder_up`、`parallel0`~`parallel6`、`pre_parallel0`~`pre_parallel4`、`ride`、`ride_pig`、`riptide`、`run`、`sit`、`sleep`、`sneak`、`sneaking`、`swim`、`swim_stand`、`swing_hand`、`use_mainhand`、`use_offhand`、`walk`、`变身`。

`extra.animation.json`：`extra0`~`extra7`。

另有 `arm.animation.json`（手臂渲染专用动画）、`tac.animation.json`（永恒枪械工坊）、`swem.animation.json`（马术）、`carryon.animation.json`（搬运）。

## 附录 B：default 的 19 个 `iss` 动画用途

| ID | 时长 | 循环 | 设计用途 |
|---|---|---|---|
| `iss:cast_t_pose` | 0.25 | 否 | 交叉臂向两侧展开 |
| `iss:charge_arrow` | 1.5 | 否 | 拉弓蓄力 |
| `iss:charge_black_hole` | 5.0 | **是** | 右手举起后维持，首尾姿势不同 |
| `iss:charge_raised_hand` | 1.5 | 否 | 单手上举蓄力 |
| `iss:charge_spit` | 0.71 | 否 | 口部蓄力（吐息前摇） |
| `iss:charge_spit_finish` | 0.25 | 否 | 收臂转为前倾喷吐 |
| `iss:charge_wavy` | 0.67 | 否 | 波动蓄力 |
| `iss:charged_throw` | 2.0 | 否 | 蓄力投掷 |
| `iss:continuous_overhead` | 0.88 | 否 | 单手过头持续施法 |
| `iss:continuous_thrust` | 0.44 | 否 | 单手前推持续施法 |
| `iss:cross_arms` | 1.0 | **是** | 双臂交叉，首尾姿势不同 |
| `iss:horizontal_slash_one_handed` | 0.96 | 否 | 单手横斩 |
| `iss:instant_projectile` | 0.5 | 否 | 瞬间弹道施法 |
| `iss:instant_self` | 0.375 | 否 | 瞬间自身施法 |
| `iss:instant_slash` | 0.5 | 否 | 瞬间斩击 |
| `iss:long_cast` | 5.0 | 否 | 双臂上举后维持 |
| `iss:long_cast_finish` | 0.375 | 否 | 屈肘后双手前推 |
| `iss:stomp` | 1.04 | 否 | 踏地爆发 |
| `iss:touch_ground` | 0.71 | 否 | 触地施法 |

## 附录 C：验证方法与源码索引

查看 DS 的 `DragonAnimations`、`DragonEntity`，以及 YSM 的 `AnimationRegister` 和原模配置。用 Blockbench 查看两套模型在关键帧的实际位置，保存动画 JSON 并同步各自的 `.bbmodel`，保留工程内嵌贴图。
