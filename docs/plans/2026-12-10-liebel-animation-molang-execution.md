# 莉贝尔（Liebel）动画修复、Molang 映射与并行合并执行文档

> **历史记录。** 莉贝尔两套外观已完成适配并通过玩家验收。共用 55 条动画和 9 个正式表情。 当前交付范围见[龙娘模型替换与适配设计](../【化龙】龙娘模型替换与适配设计.md)。

> **目标**：在**不新增任何 Java 动画控制器**的前提下，完成苔原龙娘莉贝尔的双模型 `MolangHandler*` 骨骼微调、`liebel.animation.json` 全量 YSM→DS/GeckoLib Molang 转换、OpenYSM 并行动画分层合并、施法/吐息/循环适配与抽帧清理，最后同步回写 `.bbmodel`。

---

## 一、涉及文件与前置约束

### 核心路径
- **目标动画（已完成 48 条纯搬运排序）**：`D:\BeLoong\.minecraft\versions\BeLoong\kubejs\assets\dragonsurvival\animations\liebel.animation.json`
- **目标几何（双服已拆并优化至 <400 KB）**：
  - `D:\BeLoong\.minecraft\versions\BeLoong\kubejs\assets\dragonsurvival\geo\liebel_tundra.geo.json`
  - `D:\BeLoong\.minecraft\versions\BeLoong\kubejs\assets\dragonsurvival\geo\liebel_librarian.geo.json`
- **源参考与回写目标**：
  - YSM 原动画源：`D:\Minecraft\Models\YSM\莉贝尔原模\{main,extra,arm}.animation.json`、`D:\Minecraft\Models\YSM\default\animations\iss.animation.json`
  - 最终回写 `.bbmodel`：`D:\Minecraft\Models\YSM\liebel_tundra.bbmodel`、`D:\Minecraft\Models\YSM\liebel_librarian.bbmodel`
  - 规则参考：`docs\【化龙】龙之生存与YSM模型动画映射.md`、`docs\【龙之生存】自定义模型总结.md`、`kubejs\data\dragonsurvival\dragonsurvival\dragon_emote_set\liebel_emotes.json`

### 硬约束
1. **JSON 格式**：所有 `.geo.json` 与 `.animation.json` 必须输出 **Blockbench 标准 Tab 缩进多行 JSON**（短原始数组如 `[0, 0, 0]` 同行），**严禁单行平铺压缩**。
2. **禁止新增控制器**：只使用 DS `DragonEntity` 原生控制器（执行顺序：`main` → `emote_0~3` → `bite` → `breath` → `continuous_0~3`）。GeckoLib 4 同骨同通道为**后覆盖前**，不叠加。
3. **保留排序与既有成果**：保持现有 48 条键顺序（28 必选 → 2 可选 → 9 施法 → 9 莉贝尔独有表情放最底），新增的 `continuous_0`、`continuous_1` 置于 `liebel_*` 之前（或文件末尾统一区，清晰注明）；不得破坏现有拆服结构、5 个 DS 定位/功能骨（`MountingBone`/`BreathSource`/`RightItem`/`LeftItem`/`WingLeft`/`WingRight`、`Neck`）及 `liebel_tundra.png` 配件贴图拆分。

---

## 二、任务 1：双模型新增 `MolangHandler*` 空父骨（方案 B）

在 `liebel_tundra.geo.json` 与 `liebel_librarian.geo.json` 中同步插入以下 **0-cube 空父骨**（仅调整 `parent` 链，不改变子骨 `pivot` 与世界位置）：

| 新增骨骼 | 插入位置（原父 → 新骨 → 原孩子） | pivot | 用途 |
|---|---|---|---|
| `MolangHandlerHead` | `Neck` → `MolangHandlerHead` → `Mhead` | `[0, 22, 4]` | `continuous_0` 通用转头（不与 `Head`/`Mhead` 冲突，仍受 `Neck` 第一人称隐藏与 `neckLocked` 控制） |
| `MolangHandlerHair` | `HairFemaleH_Matching` → `MolangHandlerHair` → `Mhair` | `[0, 23.23, 7.01]` | `continuous_1` 后发防穿模与移动/下落/转身甩发 |
| `MolangHandlerSideHair` | `HairFemaleH_Matching` → `MolangHandlerSideHair` → `bchair`, `bchair2`, `bchair5`, `bchair6` | `[0, 23.3, 4.6]` | `continuous_1` 4 束侧后发物理随动（避免与 `fly_soaring`/`liebel_reading` 冲突） |
| `MolangHandlerTail1` | `bone14` → `MolangHandlerTail1` → `bone15` | `[0, 5.03, 10.68]` | 配合已有 `Mtail`（0 冲突），做中段转身/升降 S 形甩尾 |
| `MolangHandlerTail2` | `bone18` → `MolangHandlerTail2` → `bone16` | `[0, -0.87, 14.13]` | 尾梢段延迟甩尾 |
| `MolangHandlerCefaLeft` | `HairFemaleH_Matching` → `MolangHandlerCefaLeft` → `cefa2` | `[2.46, 22.8, 1.22]` | `continuous_1` 左侧发微摆（避免与 `walk` 冲突） |
| `MolangHandlerCefaRight` | `HairFemaleH_Matching` → `MolangHandlerCefaRight` → `cefa` | `[-2.46, 22.8, 1.22]` | `continuous_1` 右侧发微摆 |

> 已有 0 冲突骨骼直接复用，无需新增：`Mtail`（尾根）、`LeftEyelidBase`/`RightEyelidBase`（眼球）、`LeftEyelid2`/`RightEyelid2`（眼皮父骨，用于乘法叠加眨眼）。

---

## 三、任务 2：YSM → DS + GeckoLib Molang 转换与清理

> **源码边界提示**：`DragonEntity` 是客户端替身实体，仅同步了 `deltaMovement`/`health`/`armor`/`scale`/`position` 与 DS 8 个专属 query；**`query.yaw_speed`、`is_on_ground`、`is_sneaking`、`is_sprinting`、`is_swimming`、`is_in_water`、`is_sleeping`、`is_using_item`、`hurt_time` 恒为 0，不可使用**。GeckoLib 4 无 `ysm.second_order`，也不执行 `timeline` 脚本。

### 精确公式映射
| 原 YSM 表达式 / 变量 | 目标 DS / GeckoLib 表达式 | 要点 |
|---|---|---|
| `ysm.head_yaw` | `math.clamp(query.head_yaw, -85, 85)` | **同号**（左正右负）；但用于转头 `rotY` 时需取负 **`-math.clamp(query.head_yaw, -75, 75)`**（JSON 对 X/Y 取反），眼球 `posX` 保持 `+query.head_yaw/180` |
| `ysm.head_pitch` | **`-query.head_pitch`** | **反号**（YSM 抬头正，DS 低头正）：转头 `rotX` 用 `math.clamp(query.head_pitch, -45, 45)`；眼球 `posY` 用 `-query.head_pitch/720`；后发防穿模用 `(query.head_pitch<0)?(-0.45*query.head_pitch):(-0.15*query.head_pitch)` |
| `query.ground_speed`（格/秒） | `20 * query.ground_speed`（DS 为格/tick） | `0.5*q` → `math.clamp(10*query.ground_speed, 0, 35)`；`clamp(q*3,0,30)` → `math.clamp(query.ground_speed*60, 0, 30)`；`sqrt(50*q)` → `math.sqrt(1000*query.ground_speed)` |
| `query.vertical_speed`（格/秒） | `20 * query.vertical_speed` | 修复原式 `0/0=NaN`：`query.vertical_speed==0 ? 0 : (query.vertical_speed>0 ? 1 : -1) * (1 - math.exp(-2 * math.abs(query.vertical_speed))) * 30` |
| `query.yaw_speed` / 物理 `v.L1~L6` / `ysm.second_order` | 改用 DS 自带平滑的 4 项物理 query | 垂直→`query.tail_motion_up`；水平→`query.ground_speed`；转体角速度→`query.body_yaw_change`（100× 近似原度/秒）；头部滞后→直接使用自带 0.3/tick 平滑的 `query.head_yaw`/`-query.head_pitch` |
| `ysm.has_mainhand` / `ysm.has_offhand` | **统一采用自然空手摆臂分支**（纯数值） | 决策：放弃主/副手持物条件分支（`run` 与 `jump`/`fall_loop`/`fly_land_end`） |
| `ysm.is_close_eyes` | `math.mod(query.life_time + query.get_actor_info_id*0.37, 4.5) > 4.25` | 1:1 复刻每 4.5s 闭眼 0.25s 且多玩家错峰 |
| `v.bv`/`variable.facial`/`v.roming.*`/`v.x..rz`、幽灵骨 | **全部删除** | 清理 `molang`/`AllHead`/`RightHandLocator`/`FOX`/`Clothe` 等所有不在模型中的骨骼轨道；保留 `magic_alt` 双臂 `math.random` |

### 特殊动画修正
- **`fly_soaring`（滑翔）**：因 `DragonRenderer.setupRender` 已自带滑翔俯仰与最大 ±60° 滚转，**去掉或将 `MAllBody.rotX` / `AllBody.rotZ` 倾斜系数降至原值 ≤25%**，避免双重翻滚过猛。
- **`swim_fast` / `fly_soaring` / `fly_spin`**：移除原本用于抵消 OpenYSM Java 自动转头的 `Mhead`/`Head` 上的 `ysm.head_yaw`/`ysm.head_pitch`（保留固定姿态角度），统一交给 `continuous_0` 的 `MolangHandlerHead` 控制转头。

---

## 四、任务 3：OpenYSM 并行动画分层与合并

### 1. 常驻层（新增 `continuous_0` 与 `continuous_1`，均设 `"loop": true`）
- **`continuous_0`（头部与眼部）**：
  - `MolangHandlerHead`：`rotation: ["math.clamp(query.head_pitch, -45, 45)", "-math.clamp(query.head_yaw, -75, 75)", 0]`
  - `LeftEyelidBase` / `RightEyelidBase`：`position: ["math.clamp(query.head_yaw, -85, 85)/180", "-query.head_pitch/720", 0]`
  - `LeftEyelid2` / `RightEyelid2`：`scale: "math.mod(query.life_time + query.get_actor_info_id*0.37, 4.5) > 4.25 ? 0 : 1"`（**决策：只眨眼皮不动眉毛**，且乘法叠加不覆盖 `sleep_left` 闭眼）
- **`continuous_1`（头发与尾巴惯性 + 侧发微摆）**：
  - `MolangHandlerHair` / `MolangHandlerSideHair`：抬头防穿模 + 移速后飘（`query.ground_speed`）+ 升降（`query.tail_motion_up`）+ 转身侧甩（`query.body_yaw_change`）
  - `Mtail`、`MolangHandlerTail1`、`MolangHandlerTail2`：逐节递进 `query.tail_motion_up`（X）与 `query.body_yaw_change`（Y），自动服从 `tailLocked`
  - `MolangHandlerCefaLeft` / `MolangHandlerCefaRight`：5s 周期微摆（`math.sin(query.life_time * 72) * 2.5`）

### 2. 合并进 `main` / `emote` 动画（因 `continuous_*` 会覆盖 `main`，不可放常驻层）
- **翅膀闲置呼吸（原 `pre_parallel0` `wing2/3/5/6`，5s 周期）**：用 `math.sin(query.life_time * 72)` 单帧 Molang 合并进所有**非扇翅**的 `main` 动作（如 `idle`/`walk`/`run`/`sit`/`sit_on_magic_source`/`swim`/`swim_fast` 等），不动 `fly*`/`jump`/`fall_loop`/`sneak`/`dig_sneak`/`liebel_reading`。
- **尾巴主动摇摆（原 `pre_parallel1` `bone14~18`，8s 周期）**：用错相 `math.sin(query.life_time * 45 + 相位)` 单帧 Molang 合并进非收尾动作（跳过 `sit`/`sit_on_magic_source`/`sleep_left`/`sneak`/`dig_sneak`/`liebel_reading`），与 `continuous_1` 的甩尾惯性叠加。
- **默认藏书（原 `pre_parallel0` `book: scale 0`）**：合并 `"book": { "scale": 0 }` 进除 `idle`/`liebel_reading`/`liebel_relax` 外的所有 `main` 与 `emote` 动画，并为 `liebel_reading` 显式补 `"book": { "scale": 1 }`。

---

## 五、任务 4：上次遗留的动画修复、适配与回写 `.bbmodel`

1. **`breath` 吐息改造（不拼接）**：
   - 源码确认 DS 在 `BREATH` 层对 `breath` 执行 `thenLoop("breath")` 持续循环，**严禁拼接 `charge_spit + charge_spit_finish`**。
   - 以 `iss:charge_spit_finish` 末段前倾喷吐姿态（`UpBody +22.5°~+27.5°`、`Head -10°~-15°`、双臂后展）为基准，改为约 `1.0s`、`loop: true` 的无缝持续喷吐循环（加微幅胸臂震颤）。
2. **`loop` 与时长修复**：
   - `jump`、`fly_land_end`：单次播放（去掉 `loop: true`）。
   - `sleep_left`：`loop: "hold_on_last_frame"`。
   - 9 条 `iss` 施法：`spell_charge`/`cast_magic_alt`/`magic_alt` 设 `hold_on_last_frame`（或按需 `true`）；`cast_self_buff`/`self_buff`/`cast_mass_buff`/`mass_buff`/`breath`/`fly_animation_magic` 设 `loop: true`。
   - 表情集对齐 `liebel_emotes.json`（除 `liebel_relax` 外其余 8 条均配置了 `loops: true`）：`liebel_hello`/`liebel_clap`/`liebel_yes`/`liebel_no`/`liebel_cheer` 改 `loop: true`；`liebel_reading` 原时长 `10000s` 为 YSM 无限保持技巧，DS 中 `thenLoop` 会按 `animation_length` 循环，需改回实际有效姿势（如改为无前摇纯看书循环 `1.0s` 或保留合适保持时长，避免每秒重复翻书起手）。
3. **冗余抽帧与静态压缩（可选收尾）**：合并纯静态重复关键帧（特别是 `idle` 83.5s 周期重复段）、合理保留 4 位小数，减小体积与渲染开销。
4. **同步回写 `.bbmodel`**：全部定稿后，将新增的 7 根 `MolangHandler*` 骨骼与最终 50 条动画同步写回 `liebel_tundra.bbmodel` 与 `liebel_librarian.bbmodel`（注意不要覆盖 `liebel_tundra.bbmodel` 的完整预览贴图）。

---

## 六、验收标准

- [ ] `liebel_tundra.geo.json`、`liebel_librarian.geo.json`、`liebel.animation.json` 均为合法 JSON 且为 **Blockbench Tab 缩进多行格式**（0 行空格缩进）。
- [ ] `liebel.animation.json` 含全部 50 条动画（48 原映射有序键 + `continuous_0` + `continuous_1`），无 `sit_dentist`/`empty`。
- [ ] 全文件**零残留** `ysm.`、`v.`、`variable.`、`query.yaw_speed`、`0/0` 除零风险表达式，且**零幽灵骨骼**（动画中每一根骨骼均存在于双 `.geo.json`）。
- [ ] 双模型 `MolangHandler*` 骨骼集合完全一致，体积仍保持 `< 400 KB`。
- [ ] `liebel_tundra.bbmodel` 与 `liebel_librarian.bbmodel` 已同步更新且通过 Blockbench 校验。
- [ ] 进游戏实测：转头/低头/抬头方向正确、眼球跟随与每 4.5s 自动眨眼正常、睡觉闭眼不睁眼、头发/尾巴随跑跳转身自然摆动、非看书不漏书、滑翔不双倍歪斜、吐息与施法动作流畅且日志无 `Unable to find animation` 或 Molang 报错。
