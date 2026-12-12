# 青龙（以太龙娘）模型与动画全流程调整执行文档

> **历史记录。** 青龙已完成正式版模型适配并通过玩家验收。当前有 54 条动画和 8 个正式表情。旧方案中的体积目标只适用于当时的移植。 当前交付范围见[龙娘模型替换与适配设计](../【化龙】龙娘模型替换与适配设计.md)。

> **目标**：复刻莉贝尔改造范式，在不新增 Java 动画控制器的前提下，完成青龙单模型骨架修复与 `< 400 KB` 体积压缩、彻底重构 12.1 MB 膨胀动画为标准 `.animation.json`、完成 YSM→DS/GeckoLib Molang 转换与 `continuous_0/1` 并行分层、重整表情集与技能键引用，并同步建立 `qinglong.bbmodel`。

---

## 一、核心路径与硬约束

### 涉及路径
- **整合包现行资产**：
  - 几何：`D:\BeLoong\.minecraft\versions\BeLoong\kubejs\assets\dragonsurvival\geo\qinglong.geo.json`（702.6 KB，271 骨，1,229 方块）
  - 旧动画（待替换为新文件名）：`D:\BeLoong\.minecraft\versions\BeLoong\kubejs\assets\dragonsurvival\animations\custom_qinglong_animation.json`（12.1 MB）→ **重命名为 `qinglong.animation.json`**
  - 体型与表情配置：`kubejs\data\dragonsurvival\dragonsurvival\dragon_body\aether_body_human.json`、`...\dragon_emote_set\qinglong_emotes.json`、`...\dragon_ability\fair_wind.json`
  - 本地化：`kubejs\assets\kubejs\lang\{zh_cn,en_us,vi_vn}.json`
- **YSM 原模与公共参考**：
  - 青龙原模：`D:\Minecraft\Models\YSM\青龙原模\animations\{main,extra,arm}.animation.json`、`ysm.json`
  - 公共动作库：`D:\Minecraft\Models\YSM\default\animations\{main,iss}.animation.json`
  - 新建工程文件：`D:\Minecraft\Models\YSM\qinglong.bbmodel`（嵌入 `aether_human\qinglong.png`）
  - 范本参考：`docs\【龙之生存】自定义模型总结.md`、`docs\【化龙】龙之生存与YSM模型动画映射.md`、莉贝尔成品 `liebel_tundra.geo.json` / `liebel.animation.json` / `liebel_emotes.json`

### 硬约束
1. **JSON 格式**：所有 `.geo.json` 与 `.animation.json` 必须输出 **Blockbench 标准 Tab 缩进多行 JSON**（短原始数组如 `[0, 0, 0]` 同行），**严禁单行平铺或空格缩进**。
2. **保留 Z=+8 基准与 14 套皮肤部件 UV 兼容**：基于现行 `qinglong.geo.json` 修改（勿直接拿 YSM `models/qinglong.json` 覆盖，以免丢失 Z=+8 偏移与整合包新增骨骼）；青龙在 `skin/parts/*/aether_dragon_human/` 有 14 套独立换色部件贴图，**严禁重排 UV 图集**；低模重构装饰件时，新方块 UV 必须落在原对应部件贴图的有效区域内。
3. **禁止新增控制器**：只使用 DS 原生控制器（`main` → `emote_0~3` → `bite` → `breath` → `continuous_0~3`）；GeckoLib 4 同骨同通道为**后覆盖前**，常驻层必须使用无冲突父骨。
4. **单服装不拆服**：青龙仅 1 套服装（`XZ`/`QZ0`/`YXZ*`/`ZXZ*`/`YSSD1`/`ZSSD1` 均保留穿着），不做多体型拆分。

---

## 二、任务 1：模型骨架修复、父骨预埋与 `< 400 KB` 压缩

### 1. DS 功能骨修复与补齐（决策 1=A）
| 骨骼 | 处理方式 |
|---|---|
| `BreathSource` | 从错位 `[0, 20.8, -70.35]` 移至嘴部前方（约 `[0, 25.5, 4.8]`，贴合 `Head`/`wg/zb`） |
| `BackpackBone` | 从小腿高度 `[0, 6, 10]` 移至背部肩胛位置（约 `[0, 20.5, 9.5]`），同步校准 `aether_body_human.json` 的 `backpack_offset` |
| `LeftItem` | 在 `LeftHand` 下补齐（与 `RightHand` 下 `RightItem [-3.5, 12.85, 6.75]` 左右镜像） |
| `MountingBone` | 在 `UpperBody` 下补齐肩背骑乘点，同步开启 `aether_body_human.json` 的 `rideable: true` 并校准 `mounting_offset` |
| 收翅配置 | 复用已有龙翼根骨 `CB`（`sub=12`），在 `aether_body_human.json` 设 `can_hide_wings: true`、`bones_to_hide_for_toggle: ["CB"]` |

### 2. 新增 `MolangHandler*` 零块空父骨（沿用子骨 pivot，不改世界坐标）
- **头部**：`Neck` → `MolangHandlerHead` → `Head`（保持 `Neck` 第一人称隐藏与 `neckLocked` 自动生效）
- **眼皮眨眼**：若 `zyb`/`yyb` 与 `sleep_left` 冲突，在其父骨 `zyj`/`yyj` 下插 `MolangHandlerEyeLeft` / `MolangHandlerEyeRight`（缩放乘法叠加，睡觉不睁眼）；瞳孔 `ysmGlowwb6`/`ysmGlowwb7` 若无冲突直接驱动
- **长发与前/侧发**：`DF` → `MolangHandlerHair` → `FLongHair`（后发防穿模+随动）；按冲突扫描结果决定 `qianfa`/`cefa` 是否插父骨
- **8 节龙尾**：`DownBody` → `MolangHandlerTail0` → `WB`，并沿 `WB1..WB8` 中后段插 2~3 根 `MolangHandlerTail1..3`（分段 S 形甩尾，服从 `tailLocked`）
- **裙摆 / 光环**：按冲突扫描为 `QZ1`/`YD`（裙摆）及 `BS2`（光环）必要位置补空父骨（若 `BS2`/`GH1..3` 与主动画无冲突可直接驱动）

### 3. 体积压缩至 `< 400 KB`（决策 2=B）
1. **删除 12 根纯空 YSM 叶骨**：`LeftHandLocator`、`LeftWaistLocator`、`SheathLocator`、`RightHandLocator`、`BladeLocator`、`BladeLocator2`、`ysmGlowwb2`、`Elytra`、`RifleLocator`、`PistolLocator`、`jh1`、`jh2`。
2. **Tier A+B 零损清理**：剔除透明面、544 个零面积面、亚像素细条面（保留 5 个 DS 功能定位块完整），执行智能浮点圆整（坐标/尺寸/pivot 2 位小数，旋转 1~2 位小数）。
3. **装饰微块低模重构（同部件 UV 区域内）**：重点压缩微块密集的装饰骨——`xl2`（项链吊坠 56 块/52 微块）、`ybzs1`（裙摆下挂饰 56 块/46 微块）、`GH1`（光环主圈 64 块/34 微块）、`ydzs`（腰饰 18 微块）、`ysmGlowwb11`（发卡 24 块/16 微块），在保证剪影与贴图配色自然的前提下大幅压低方块数，使最终 `qinglong.geo.json` 降至 **`< 400 KB`**（并通过 Blockbench 渲染前后对比确认无破面）。

---

## 三、任务 2：动画纯搬运与标准化排序（重建 `qinglong.animation.json`）

> 彻底抛弃 12.1 MB 烘焙旧文件，从干净源文件重新组装，严格按《龙之生存与 YSM 模型动画映射》顺序排列：

1. **必选 28 条（#1 ~ #28）**：
   - 常规状态取自 `青龙原模\animations\main.animation.json`（注意 `sneak`←`sneaking`、`sneak_walk`←`sneak` 语义对调；若发现 `run` 等动作有异常，核查后修正）；
   - **`climbing_up` / `climbing_down`（决策 3=A）**：从 `default\animations\main.animation.json` 移植 `ladder_up` / `ladder_down`（剔除缺失骨 `LongHair`）；
   - **`eat_item_right` / `eat_item_left`**：从 `青龙原模\animations\arm.animation.json` 取 `use_mainhand:eat` / `use_offhand:eat`；`use_item_right` / `use_item_left` 取 `main` 的 `use_mainhand` / `use_offhand`。
2. **存在性可选 2 条（#29 ~ #30）**：`fly_idle`（`fly`）、`create_skyhook_riding`（`ride`）。
3. **施法 9 条（#31 ~ #39）**：全部从 `default\animations\iss.animation.json` 移植（`spell_charge`←`iss:charge_black_hole`、`cast_magic_alt`←`iss:cross_arms`、`magic_alt`←`iss:long_cast`、`cast_self_buff`←`iss:charge_raised_hand`、`self_buff`←`iss:instant_self`、`cast_mass_buff`/`mass_buff`←`iss:cast_t_pose`、`breath`←`iss:charge_spit_finish` 改造、`fly_animation_magic`←`iss:continuous_overhead`）。
4. **常驻并行层（2 条）**：`continuous_0`、`continuous_1`（置于青龙独有表情之前）。
5. **青龙独有表情与技能动画（置底，决策 5=A）**：
   - 从 `青龙原模\animations\extra.animation.json` 搬运全部 5 条非空表情：
     - **`dance`**（`extra7` 铃兰摇）：**必须保留键名 `dance`**（`be_aether_human.json` 与 `weather_dance.json` 硬引用，同时供表情轮盘使用）；
     - `qinglong_duck_sit`（`extra6` 鸭子坐，或按命名规范统一定名）；
     - `extra1`、`extra4`、`extra5`：在 Blockbench 中预览确认实际动作后再按 `qinglong_*` 命名收入。
   - 删除旧版无效/冗余键：`sneak_dig`、`land`、`sleep`、`sit_dentist`、`spinning_on_back`、`rocking_on_back`、`vibing_sitting`、`vibing_standing`、`hugging_sitting`、`idle_fly`（随决策 4A 移至 `fly_idle`）。

---

## 四、任务 3：Molang 映射、并行层合并与动画适配

### 1. Molang 精确换算与清理（沿用莉贝尔验证规则）
> 牢记 DS 替身实体 `DragonEntity` 边界：`query.yaw_speed`、`is_on_ground`、`is_sneaking`、`is_sprinting`、`is_swimming`、`is_in_water`、`is_sleeping`、`is_using_item`、`hurt_time` 均恒为 0，不可使用；`ysm.second_order` 与 `timeline` 脚本不可用。

- **`ysm.head_yaw`**：同号，限幅 `math.clamp(query.head_yaw, -85, 85)`；转头骨 `rotY` 取负 `-math.clamp(query.head_yaw, -75, 75)`，瞳孔 `posX` 保持 `+query.head_yaw / 180`。
- **`ysm.head_pitch`**：**反号** `-query.head_pitch`；转头骨 `rotX` 用 `math.clamp(query.head_pitch, -45, 45)`，瞳孔 `posY` 用 `-query.head_pitch / 360`，长发防穿模改判 `query.head_pitch < 0`。
- **速度类（×20 换算 + 防 NaN）**：`query.ground_speed` 系数 ×20（如 `exp(-0.1*q)` → `exp(-2*q)`）；`query.vertical_speed` 系数 ×20 且用 `(query.vertical_speed == 0) ? 0 : ...` 消除 `0/0 = NaN`。
- **物理替代**：`v.L1~L13`、`query.yaw_speed`、`ysm.second_order` 统一改用 DS 平滑 query（`query.tail_motion_up`、`query.body_yaw_change`、`query.ground_speed`、`query.head_yaw`/`query.head_pitch`）。
- **剔除项**：删除所有 `v.bv = ...`、`v.ty`/`v.tzl*`/`v.hg`/`v.fq`/`v.red_bow_*`/`v.player_size`、`ysm.has_boots`、以及全部不在 `qinglong.geo.json` 中的幽灵骨骼（`AllHead`、`RightHandLocator`、`molang`、`wurenji`、`luoxuanjiang*`、`XZZS`、`ez2/3`、`TGZS` 等）。

### 2. 并行层分配（`continuous_0/1` + 合并进 `main`/`emote`）
- **`continuous_0`（`loop: true`）**：
  - `MolangHandlerHead` 限幅转头；
  - `ysmGlowwb6` / `ysmGlowwb7` 眼球视线跟随；
  - `MolangHandlerEyeLeft` / `MolangHandlerEyeRight`（或无冲突眼皮父骨）每 4.5s 错峰自动眨眼（不与 `sleep_left` 冲突）；
  - **青龙专属光环**：保留原 `pre_parallel2` 效果——`BS2` 周期上下浮动 + `GH1`/`GH2`/`GH3` 持续旋转（用 `query.life_time` 表达式实现，无需拉长 `continuous_0` 时长）。
- **`continuous_1`（`loop: true`）**：
  - `MolangHandlerHair` 后发防穿模 + 移速/落速/转身随动；
  - `MolangHandlerTail0..3` 8 节龙尾分段响应 `query.tail_motion_up`（X）与 `query.body_yaw_change`（Y）；
  - `MolangHandlerSkirt*` 裙摆/飘带轻幅随动。
- **合并进 `main` / `emote`（避免被常驻层覆盖主体姿势）**：
  - 原 `pre_parallel2` 的 5.5s 双翼轻扇（`CB1`/`CB2`）→ 用 `query.life_time` 正弦合并进非飞行/非扇翅的基础动作；
  - 原 `pre_parallel1` 的 4s 尾巴与发丝微摆（`WB1..8`、`qianfa`/`cefa`）→ 用 `query.life_time` 正弦合并进非收尾动作（跳过坐/睡/潜行与特定表情）。

### 3. 动作循环、吐息、滑翔与抽帧适配
- **`breath`**：不拼接，以 `iss:charge_spit_finish` 前倾喷吐姿态制作约 `1.0s`、`loop: true` 的无缝持续喷吐循环。
- **`fly_soaring`**：DS 渲染器已自动施加滑翔俯仰与最大 ±60° 滚转，清理/衰减动画中重复的机身俯仰滚转，以及会与 `MolangHandlerHead` 双重叠加的转头轨道。
- **`loop` 与时长**：`jump`/`fly_land_end` 设 `loop: false`；`sleep_left` 设 `hold_on_last_frame`；9 条施法按 DS 能力语义配置 `loop`；**`dance`（`extra7`）** 与长动画清理冗余/过密关键帧（保留流畅曲线），确保整份 `qinglong.animation.json` 体积紧凑（预计 `~250–350 KB`）。
- **表情末帧保持（对齐莉贝尔）**：如鸭子坐等起手后持续保持的姿势，动画用实际起手时长 + `"loop": "hold_on_last_frame"`，在 `qinglong_emotes.json` 中配 `"loops": false` + `"duration": 2147483647`（参考《自定义模型总结》表情播放规则），并检查起手/末帧是否沉地。

---

## 五、任务 4：数据包联动、`.bbmodel` 同步与验收

### 联动修改
1. **`aether_body_human.json`**：
   - `"animation"` 改为 `"dragonsurvival:qinglong.animation"`（同时删除旧文件 `custom_qinglong_animation.json`）；
   - 开启 `"can_hide_wings": true`、`"bones_to_hide_for_toggle": ["CB"]`；
   - 开启 `"rideable": true` 并校准 `"mounting_offset"` 与 `"backpack_offset"`。
2. **`fair_wind.json`（决策 4=A）**：将 `"animation_key": "idle_fly"` 改为 `"fly_idle"`。
3. **`qinglong_emotes.json` 与 lang（决策 5=A）**：对齐 `liebel_emotes.json` 完整字段（`speed`/`duration`/`loops`/`blend`/`locks_head`/`locks_tail`/`third_person`/`can_move`），以整理后的青龙表情（含 `dance`、鸭子坐及 `extra1/4/5`）替换旧杂乱条目，同步更新 `zh_cn.json`/`en_us.json`/`vi_vn.json` 中的 `dragon_emote.dragonsurvival.*` 键（清理旧 `create_skyhook_riding` 借壳键）。
4. **同步回写 `D:\Minecraft\Models\YSM\qinglong.bbmodel`**：包含最终 100% 一致的骨骼树、低模几何、内嵌贴图与全部动画。

### 验收清单
- [ ] `qinglong.geo.json`（`< 400 KB`）与 `qinglong.animation.json`（预计 `< 400 KB`）均为合法 JSON 且为 **Blockbench Tab 缩进多行格式**（0 行空格缩进）。
- [ ] `qinglong.animation.json` 零残留 `ysm.`/`v.`/`variable.`/`query.yaw_speed`/`0/0` NaN 表达式，**零幽灵骨骼**，且覆盖全部 28 必选 + 2 可选 + 9 施法 + `continuous_0/1` + 青龙表情/技能键（`dance` 等）。
- [ ] 14 套皮肤部件贴图（`skin/parts/*/aether_dragon_human/`）在皮肤编辑器中换色/开关均无 UV 错位。
- [ ] `qinglong.bbmodel` 通过 `bbmodel_validate`（0 error）且与导出 JSON 骨骼/动画数量一致；旧文件 `custom_qinglong_animation.json` 已移除，`latest.log` 不再出现 GeckoLib 文件名警告或 `Unable to find animation` / `MountingBone` 报错。
- [ ] 进游戏实机确认：转头/眼球/眨眼/光环旋转浮动正常、睡觉不睁眼、长发/8 节龙尾/裙摆/龙翼随动自然、吐息从嘴部喷出且施法动作正常（不再鸭子坐）、收翅/骑乘/背包/左手持物位置正常、`be_aether_human`/`weather_dance`/`fair_wind` 与表情轮盘均工作正常。
