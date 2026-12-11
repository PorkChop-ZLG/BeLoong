# 【化龙】龙之生存与 YSM 模型动画映射

## 零、结论速览

本文用于把 YSM 动作移植到 BeLoong 的 Dragon Survival 2.0.78。先完成 28 个必选键，再按能力和表情需求补可选键。原模和新模同名的骨骼仍可能有不同枢轴、父骨或默认角度。总表新增「循环」「形态」两列：「循环」以 DS 代码为准判定，共 16 处 YSM 素材需要调整，见 §4.5；「形态」区分必须单帧的姿势与必须有时间轴的动态动画，见 §4.6。

莉贝尔的苔原版和图书馆员版共用一份动画和一套表情。 [动画](../kubejs/assets/dragonsurvival/animations/liebel.animation.json) · [表情集](../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/liebel_emotes.json)

## 一、判定方法

1. 看动作在两边何时触发。YSM 先查 `ysm.json` 和实际动画文件，DS 用下表确定目标键。
2. 在新旧模型中对照起手、中间帧和末帧。检查头、手、脚、尾和道具的位置，核对骨骼的父子关系与枢轴。
3. 把缺少专用素材的动作记为近似。两边动作名字相同也要看实际姿势，例如 DS 的 `sneak` 是静止潜行，而 YSM 的 `sneak` 是移动潜行。
4. 循环看 DS 代码而不是动画文件的 `loop` 标记：常规状态由 `DragonAnimations` 的 `thenLoop`/`PLAY_ONCE` 决定，能力动画由 `start_and_charging`、`looping`、`end` 三种槽位决定，详见 §4.5。
5. 静态/动态同样看播放方式：单帧姿势用于叠加表情、雕像与朝向；常驻槽、单次计时播放和动作类必须动态，见 §4.6。

## 二、映射总表（DS → YSM，按必选和可选分类）

必选键覆盖原生常规动作。可选键用于能力、表情、常驻效果和特定兼容场景，也包含仍留在内置资产里的旧键。旧键的实际用途见备注。

### 2.1 必选动画（28 个）

| DS 键 | YSM 候选 | 循环 | 形态 | 用途与备注 |
| --- | --- | --- | --- | --- |
| `idle` | `idle` | 是（无需调整） | 动态 | 站立待机 |
| `walk` | `walk` | 是（无需调整） | 动态 | 行走 |
| `run` | `run` | 是（无需调整） | 动态 | 疾跑 |
| `jump` | `jump` | 否（需要调整） | 动态 | 起跳，单次播放 |
| `sneak` | `sneaking` | 是（无需调整） | 动态 | 原地潜行 |
| `sneak_walk` | `sneak` | 是（无需调整） | 动态 | 潜行移动 |
| `dig_sneak` | `sneaking` | 是（无需调整） | 动态 | 潜行挖掘，需要 sneaking 和 swing_hand 合成 |
| `dig` | `swing_hand` | 是（需要调整） | 动态 | 挖掘，可用挥臂近似 |
| `fall_loop` | `jump` | 是（无需调整） | 动态 | 下落循环，从离地姿势制作 |
| `climbing_up` | `ladder_up` | 是（无需调整） | 动态 | 向上攀爬 |
| `climbing_down` | `ladder_down` | 是（无需调整） | 动态 | 向下攀爬 |
| `swim` | `swim_stand` | 是（无需调整） | 动态 | 水中慢速或停留 |
| `swim_fast` | `swim` | 是（无需调整） | 动态 | 快速游动 |
| `fly` | `fly` | 是（无需调整） | 动态 | 普通飞行 |
| `fly_soaring` | `elytra_fly` | 是（无需调整） | 动态 | 滑翔，避免再次加入渲染器的整体倾斜 |
| `fly_dive` | `fly` | 是（无需调整） | 动态 | 俯冲，按目标模型调整 |
| `fly_dive_alt` | `fly` | 是（无需调整） | 动态 | 另一种俯冲 |
| `fly_spin` | `riptide` | 是（无需调整） | 动态 | 旋转飞行 |
| `fly_land` | `fly` | 是（无需调整） | 动态 | 下降接近地面 |
| `fly_land_end` | `jump` | 否（需要调整） | 动态 | 落地收尾，单次播放 |
| `sit` | `sit` | 是（需要调整） | 动态 | 乘坐姿势 |
| `sit_on_magic_source` | `sit` | 是（需要调整） | 动态 | 魔力源上的坐姿 |
| `sleep_left` | `sleep` | 是（需要调整） | 动态 | 常规睡眠 |
| `bite` | `swing_hand` | 是（需要调整） | 动态 | 咬击，缺咬合素材时可暂用挥臂 |
| `eat_item_right` | `arm/use_mainhand:eat` | 是（需要调整） | 动态 | 右手进食 |
| `eat_item_left` | `arm/use_offhand:eat` | 是（需要调整） | 动态 | 左手进食 |
| `use_item_right` | `use_mainhand` | 是（需要调整） | 动态 | 右手使用物品 |
| `use_item_left` | `use_offhand` | 是（需要调整） | 动态 | 左手使用物品 |

### 2.2 可选动画

下表包括 DS 内置五份动画文件的其余键，以及原生可用的常驻槽。数据包和附属模组可以引用额外的自定义键，按能力或表情配置补齐。

#### 2.2.1 按存在性启用的动画

| DS 键 | YSM 候选 | 循环 | 形态 | 备注 |
| --- | --- | --- | --- | --- |
| `fly_idle` | `fly` | 是（无需调整） | 动态 | 接近悬停时播放，缺失时继续用 fly |
| `create_skyhook_riding` | `ride` | 是（需要调整） | 动态 | 机械动力 天空钩 的可选骑乘动作，需要把 ride 倒过来 |
| `continuous_0` | `并行动画` | 是（无需调整） | 动态 | 有这个键时由第 1 个常驻槽读取 |
| `continuous_1` | `并行动画` | 是（无需调整） | 动态 | 有这个键时由第 2 个常驻槽读取 |
| `continuous_2` | `并行动画` | 是（无需调整） | 动态 | 有这个键时由第 3 个常驻槽读取 |
| `continuous_3` | `并行动画` | 是（无需调整） | 动态 | 有这个键时由第 4 个常驻槽读取 |

#### 2.2.2 特殊的占位动画

| DS 键 | YSM 候选 | 循环 | 形态 | 备注 |
| --- | --- | --- | --- | --- |
| `empty` | — | — | 静态 | 空白动作，默认表情集仍用来配合锁头等效果。 |
| `sit_dentist` | — | — | 动态 | 造型编辑器仍可选用。 |
| `spell_shot` | — | — | 动态 | 默认表情集的咬击混合动作使用。 |
| `fly_animation_magic` | `iss:continuous_overhead` | 是（需要调整） | 动态 | 飞行施法姿势，DS 皮肤界面也会引用 |

#### 2.2.3 常用的施法动画

| DS 键 | YSM 候选 | 循环 | 形态 | 备注 |
| --- | --- | --- | --- | --- |
| `breath` | `iss:charge_spit_finish` | 是（需要调整） | 动态 | 以喷吐末段重新制作持续循环 |
| `cast_magic_alt` | `iss:cross_arms` | 是（无需调整） | 动态 | 引导起手 |
| `cast_mass_buff` | `iss:cast_t_pose` | 是（需要调整） | 动态 | 群体增益起手；该键会被循环播放，需要重制为 8.5 秒循环（起手→维持→收势，首尾同帧） |
| `cast_self_buff` | `iss:charge_raised_hand` | 是（需要调整） | 动态 | 自身增益起手 |
| `magic_alt` | `iss:long_cast` | 否（无需调整） | 动态 | 引导阶段 |
| `mass_buff` | `iss:cast_t_pose` | 否（无需调整） | 动态 | 群体增益 |
| `self_buff` | `iss:instant_self` | 否（无需调整） | 动态 | 自身增益 |
| `spell_charge` | `iss:charge_black_hole` | 是（无需调整） | 动态 | 蓄力 |

#### 2.2.4 默认表情集实际引用的动画

| DS 键 | YSM 候选 | 循环 | 形态 | 备注 |
| --- | --- | --- | --- | --- |
| `blend_angry` | — | — | 静态 | 可作为混合表情，按表情集引用。 |
| `blend_blep` | — | — | 静态 | 可作为混合表情，按表情集引用。 |
| `blend_close_eyes` | — | — | 静态 | 可作为混合表情，按表情集引用。 |
| `blend_dig` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `blend_hand_paper` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `blend_hand_rock` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `blend_hand_scissors` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `blend_licking` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `blend_maw` | — | — | 静态 | 可作为混合表情，按表情集引用。 |
| `blend_sad` | — | — | 静态 | 可作为混合表情，按表情集引用。 |
| `blend_sniffing` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `blend_yawning` | — | — | 动态 | 可作为混合表情，按表情集引用。 |
| `flapping_wings_standing` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `flapping_wings_standing_biped` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `holding_passenger_standing_biped` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `holding_paws_sitting` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `hugging_sitting` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `hugging_sitting_winged` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_covering_with_wing_left` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_covering_with_wing_right` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_leaning_on_wall` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_left` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_on_back` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_right` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `resting_straight` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `rocking_on_back` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `sad_sitting` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `shaking_standing` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `shy_lying` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `shy_sitting` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `sitting_curled_tail_left` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `sitting_curled_tail_right` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `sitting_spinning_item` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `sleep_right` | — | — | 动态 | 默认表情集仍引用，常规睡眠读取 sleep_left。 |
| `sleeping_on_side_left` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `sleeping_on_side_straight_left` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `spinning_on_back` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `vibing_sitting` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |
| `vibing_standing` | — | — | 动态 | 内置表情素材，按需从表情集引用。 |

#### 2.2.5 动画文件里保留但无用的动画

| DS 键 | YSM 候选 | 循环 | 形态 | 备注 |
| --- | --- | --- | --- | --- |
| `blend_wing_hug` | — | — | 动态 | 内置混合素材，仅部分动画文件存在，默认表情集未引用。 |
| `kissing_sitting` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `kissing_sitting_winged` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `resting_sleepy_left` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `resting_sleepy_right` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `sad_lying` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `sleeping_on_back` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `sleeping_on_side_right` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `sleeping_on_side_straight_right` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `sleeping_right` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `sleeping_straight` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |
| `spinning_on_back_fast` | — | — | 动态 | 内置动画素材，默认表情集未引用。 |

#### 2.2.6 已经废弃的动画

| DS 键 | YSM 候选 | 循环 | 形态 | 备注 |
| --- | --- | --- | --- | --- |
| `fly_alt` | — | — | 动态 | 旧键，当前飞行状态不读取。 |
| `land` | — | — | 动态 | 旧键，当前落地改用 fly_land、fly_land_end。 |
| `head_turn` | — | — | 静态 | 旧键，当前控制器未单独读取。 |
| `sleep` | — | — | 动态 | 旧键，当前常规睡眠读取 sleep_left。 |
| `tail_turn` | — | — | 静态 | 旧键，内置文件保留，当前控制器未单独读取。 |
| `statue_pose_0` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_1` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_10` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_11` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_12` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_2` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_3` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_4` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_5` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_6` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_7` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_8` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |
| `statue_pose_9` | — | — | 静态 | 内置雕像姿势，常规状态机不调用。 |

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

莉贝尔共 50 条动画，其中 9 条是表中的专有表情。它的 `continuous_0` 用于头眼跟随和眨眼，`continuous_1` 用于头发和尾巴随动。两个名字都是 DS 的通用槽。

#### 青龙（以太龙娘）

青龙以 YSM「青龙正式版」为动作来源，共 49 条动画，其中包括下表的 8 条模型专有动作。两条 DS 常驻动画分别负责头眼与光环、头发与尾巴和裙摆。几何保留单套服装、Z=+8 基准和原 UV 布局。 [青龙几何](../kubejs/assets/dragonsurvival/geo/qinglong.geo.json) · [青龙动画](../kubejs/assets/dragonsurvival/animations/qinglong.animation.json) · [青龙表情集](../kubejs/data/dragonsurvival/dragonsurvival/dragon_emote_set/qinglong_emotes.json)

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

YSM 的铁魔法适配用 `iss:动作名` 选择素材。模板在 `default/animations/iss.animation.json`，莉贝尔原模的施法素材是从该模板补入 DS 侧的。

### 3.2 设计原则

区分起手、持续和收尾。吐息持续阶段会反复播放，使用稳定喷吐姿势做循环。迁移通道时检查新模型能否做出原姿势。

## 四、缺口与建议

先修补实际会触发且缺失的键，再处理已有素材的姿势和循环。

### 4.1 DS 侧文件缺口

莉贝尔和青龙均已具备 §2.1 的 28 个必选键。青龙重建动画时补齐了原来缺少的 5 个键。 [青龙动画](../kubejs/assets/dragonsurvival/animations/qinglong.animation.json)

| 补齐的 DS 键 | 青龙 YSM 来源 |
| --- | --- |
| `sit_on_magic_source` | 主动画 `sit` |
| `eat_item_right` | 手部动画 `use_mainhand:eat` |
| `eat_item_left` | 手部动画 `use_offhand:eat` |
| `use_item_right` | 主动画 `use_mainhand` |
| `use_item_left` | 主动画 `use_offhand` |

青龙体型现在引用 `dragonsurvival:qinglong.animation`，旧动画文件已移除。顺风能力 `fair_wind` 改为引用 `fly_idle`。 [青龙体型](../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/aether_body_human.json) · [顺风能力](../kubejs/data/dragonsurvival/dragonsurvival/dragon_ability/fair_wind.json)

### 4.2 YSM 侧缺口

YSM 模型可以只包含部分动作。如果找不到 DS 所需姿势，按用途选近似动作，记录共用情况，再补专用素材。

### 4.3 建议移植顺序

1. 查阅原模的 `ysm.json`，列出实际使用的主体、手部、表情和并行动画文件。
2. 从体型配置找到目标模型和动画，对照 §2.1 逐项核对 DS 键。青龙补齐五个键的素材选择见 §4.1。原模与正式版同时存在时，先核对版本、表情名称和实际动作，再迁移对应素材。保留目标模型的骨骼比例和贴图，并核对 DS 功能挂点。
3. 按能力和表情集补可选动作。检查双手、头颈、接地姿势和道具，再导出并回到游戏中确认。 [青龙体型](../kubejs/data/dragonsurvival/dragonsurvival/dragon_body/aether_body_human.json) · [青龙几何](../kubejs/assets/dragonsurvival/geo/qinglong.geo.json)

### 4.4 莉贝尔阅读修复

阅读的前 0.5 秒来自 `extra0`，末帧保持由动画和表情集配合。原局部位移照搬后，Blockbench 预览的书底约为 `y = -2.75`。先抬高末帧根骨，再把书本所需的世界偏移换算到右手的局部坐标。两份新模预览中的书底约为 `y = 0.60`。其他模型应重新测量自己的位置。

### 4.5 循环一致性核对

「循环」列的判断依据是 DS 的播放请求，而不是动画文件里的 `loop` 字段。常规状态由 `DragonAnimations` 决定：只有 `jump` 和 `fly_land_end` 用 `PLAY_ONCE`，其余（含 `fly_idle`、`create_skyhook_riding`）都是 `thenLoop`。能力动画由 `SimpleAbilityAnimation` 决定：`start_and_charging` 与 `looping` 走 `AnimationType.LOOPING`，`end` 走 `PLAY_ONCE`；`CompoundAbilityAnimation` 则是「起手单次 + 后续循环」。YSM 候选为「—」的行没有对应素材，循环列也填「—」。

DS 自带的动画文件本身就和代码不一致，不能拿文件反推：`dragon_center.json` 把 `jump`、`mass_buff`、`magic_alt`、`self_buff` 标成了循环，`dragon_west.json` 把 `cast_mass_buff` 标成了不循环，实机都以代码请求为准。GeckoLib 的 `AnimationController` 同样只认 `RawAnimation` 里带的循环类型，JSON 的 `loop` 标记不参与决策。

按此标准，需要调整的 YSM 素材共 16 处：

| 问题 | DS 键（YSM 来源） | 处理方向 |
| --- | --- | --- |
| 单次被当成循环 | `jump`、`fly_land_end`（`jump`） | 在 YSM 侧改为单次，或按单次重新裁剪 |
| 循环被当成单次 | `dig`、`bite`（`swing_hand`）、`sleep_left`（`sleep`）、`sit`、`sit_on_magic_source`（`sit`）、`use_item_right`、`use_item_left`（`use_mainhand`、`use_offhand`）、`eat_item_right`、`eat_item_left`（`use_mainhand:eat`、`use_offhand:eat`） | DS 会持续循环，需补循环素材或做成首尾同帧 |
| 常驻动作用了单次 | `create_skyhook_riding`（`ride`）、`fly_animation_magic`（`iss:continuous_overhead`） | 同上 |
| 施法循环不足 | `breath`（`iss:charge_spit_finish`）、`cast_mass_buff`（`iss:cast_t_pose`）、`cast_self_buff`（`iss:charge_raised_hand`） | 按循环重制，`cast_mass_buff` 见 §2.2.3 |

模型之间还有两处差异：青龙的 `sit` 是单次、莉贝尔是循环，所以 `sit` 与 `sit_on_magic_source` 在青龙侧必须调整；`use_mainhand:eat`、`use_offhand:eat` 在青龙是循环、莉贝尔是单次，进食键在莉贝尔侧需要调整。青龙没有 `ladder_up`、`ladder_down`，攀爬两键要另找素材，这与循环无关。

§2.3 的模型专有表情（`liebel_*`、`qinglong_*`）的循环由表情集的 `loops` 字段决定，不按本列判断。

### 4.6 静态 / 动态

「静态」指单帧姿势动画（整段只有一帧，GeckoLib 算出的长度为 0）；「动态」指有时间轴、会随时间变化的动画。

DS 没有「静态/动态」字段，但播放方式决定单帧动画的结果：

- 常驻槽 `continuous_0..3` 用 `thenPlay` 播一次（`DragonEntity.java:399`），单帧播完立即结束，等于没有 → 必须动态。
- 表情：`loops: false` 走 `thenPlay`（`DragonEntity.java:428`），`duration` 为 `-1`（`DragonEmote.NO_DURATION`）时按动画长度计时，单帧长度为 0，表情瞬间结束 → 必须动态。`loops: true` 走 `thenLoop`（`DragonEntity.java:439`），单帧会停在该帧，这正是 DS 叠加表情的写法：`default_emotes.json` 里 `blend_angry`、`blend_sad`、`blend_blep`、`blend_maw`、`blend_close_eyes` 都是 `loops: true` 的单帧动画 → 这类必须静态。
- 能力：`end` 槽走 `PLAY_ONCE`（`Activation.java:154`），单帧瞬间结束 → 必须动态；`start_and_charging`、`looping` 走 `thenLoop`（`Activation.java:134`、`144`），单帧只会保持同一姿势，通常也应动态。
- `statue_pose_*`、`head_turn`、`tail_turn` 是单帧姿势，默认模型实测长度为 0，只保留在旧资源里，常规状态机不调用 → 复刻时应为静态。

默认模型 `dragon_center.json` 里实测为单帧的键：`continuous_0`、`statue_pose_0..12`、`blend_sad`、`blend_blep`、`blend_angry`、`blend_maw`、`blend_close_eyes`、`head_turn`、`tail_turn`。

填表口径：`静态` = 必须是单帧姿势（雕像与朝向姿势、叠加表情、空动作）；`动态` = 必须有时间轴（位移与动作类、单次播放并按长度计时的动画、常驻槽）。`empty` 是空动作（DS 自带 8 秒长度），单帧即可达意，按静态处理。§2.3 的模型专有表情按表情集 `loops` 与「末帧保持」自行判断，`liebel_reading` 是起手后保持末帧，仍属动态。

## 五、落地要点（YSM 侧怎么触发这些动画）

自动状态、按键表情和其他模组触发的动画需要分别查找。

### 5.1 YSM 自动状态

从原模的行走、潜行、游泳、攀爬、飞行和睡觉状态找候选。不同模型可有不同素材，优先核对该模型自己的配置和实际姿势。

### 5.2 触发通道

手部文件常包含物品和进食动作，`extra_animation` 对应手动表情，`parallel_controllers.json` 可驱动头发、尾巴或眨眼。迁移并行动画时，把持续随动放进 DS 原生 `continuous` 槽，并用独立父骨承载随动。

### 5.3 循环与时长的坑

以 DS 的实际调用为准。需要起手一次后保持时，在动画文件写 `hold_on_last_frame`，表情集写 `loops: false`，另给表情较长的 `duration`。莉贝尔当前用整数上限 `2147483647` tick，约 3.4 年连续游戏时间，可提前手动取消。

施法键里只有 `end` 是一次性（`PLAY_ONCE`）；`start_and_charging` 和 `looping` 一律循环。`cast_mass_buff` 会在精密听觉这类 60–90 秒的增益期间持续循环，必须按“长循环”来做，不能拿 0.25 秒的起手片段顶替。逐键的循环判定和需要改的 YSM 素材见 §4.5。

## 附录 A：莉贝尔 YSM 原模动画全表

`main.animation.json`：`GUI`、`attacked`、`boat`、`climb`、`climbing`、`death`、`elytra_fly`、`fly`、`idle`、`jump`、`ladder_down`、`ladder_stillness`、`ladder_up`、`parallel0`~`parallel6`、`pre_parallel0`~`pre_parallel4`、`ride`、`ride_pig`、`riptide`、`run`、`sit`、`sleep`、`sneak`、`sneaking`、`swim`、`swim_stand`、`swing_hand`、`use_mainhand`、`use_offhand`、`walk`、`变身`。

`extra.animation.json`：`extra0`~`extra7`。

另有 `arm.animation.json`（手臂渲染专用动画）、`tac.animation.json`（永恒枪械工坊）、`swem.animation.json`（马术）、`carryon.animation.json`（搬运）。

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

查看 DS 的 `DragonAnimations`、`DragonEntity`，以及 YSM 的 `AnimationRegister` 和原模配置。用 Blockbench 查看两套模型在关键帧的实际位置，保存动画 JSON 并同步各自的 `.bbmodel`，保留工程内嵌贴图。
