# 苔原龙娘「莉贝尔」模型与数据包 P0 + P1 综合优化实施计划

> **历史记录。** 服装拆分已完成。两套体型共用六个成长阶段，各有六份默认装配。 当前交付范围见[龙娘模型替换与适配设计](../【化龙】龙娘模型替换与适配设计.md)。

> **前置审查报告**：[2026-12-09-liebel-model-diagnostic-report.md](./2026-12-09-liebel-model-diagnostic-report.md)
> **适用范围**：仅修改整合包模型/动画/贴图/数据包与本地 `.bbmodel` 源工程，**不添加 Java Mixin**。
> **已确认决策**：
> 1. 保留 **苔原战裙** 与 **图书管理员** 两套外观，**彻底删除 JK 套装**及全部相关部件/贴图/翻译，并拆分为 **2 个独立 `DragonBody`** 各自精简模型；
> 2. 启用被骑乘功能，**肩背位置**补加 `MountingBone`；
> 3. P0（报错/适配/动画瘦身）与 P1（双躯体拆分/静态骨折叠/裙摆战甲减面/统一 `.bbmodel` 源工程）一并规划实施。

---

## 一、核心目标与量化收益预期

| 指标 | 当前现状 (`liebel`) | 改造后 · 苔原战裙 (`liebel_tundra`) | 改造后 · 图书管理员 (`liebel_librarian`) |
|---|---|---|---|
| **骨骼数** | 432 骨 | **~75~80 骨（-82%）** | **~75~80 骨（-82%）** |
| **方块数（Phase 1A 无损拆服 + 删 JK）** | 2,366 块 | 2,016 块（-14.8%） | **937 块（-60.4%，零外观损失）** |
| **方块数（Phase 1B 静态薄片减面目标）** | 2,366 块 | **~900~1,150 块（-51%~-62%）** | **~650~800 块（-66%~-72%）** |
| **常态 3× 渲染顶点数 / 帧** | 170,352 顶点 | **~65,000~83,000（降幅超半）** | **~47,000~58,000（降幅约 70%）** |
| **11 路控制器每帧空队列操作** | 85,536 次 | **~15,000 次（-82%）** | **~15,000 次（-82%）** |
| **动画文件体积** | 2.44 MB（53 条 / 20,144 帧） | **~250~400 KB（-85%+，共享单一 `liebel.animation.json`）** | 同左 |
| **日志报错 / 告警** | 1 ERROR + 3 WARN | **0 ERROR / 0 WARN** | **0 ERROR / 0 WARN** |

---

## 二、机制说明与架构设计（源码核验）

### 2.1 `can_hide_wings` 机制详解

根据 DragonSurvival 2.0.78 源码（`DragonBody.java:71, 76`、`DragonEditorScreen.java:588-594, 944-956`、`DragonRenderer.java:353-357`、`GeoBone.java:198-202`）：

- **是什么**：`can_hide_wings`（默认 `true`）纯粹是**龙之皮肤编辑器（`DragonEditorScreen`）左下角“隐藏/显示翅膀”按钮的开关**，**完全不影响飞行玩法与属性**。
- **底层如何生效**：
  - 当 `can_hide_wings: true` 时，玩家在皮肤编辑器里可以按阶段开关 `customization.wings`。
  - 渲染阶段 `DragonRenderer.java:353-356` 会对 `bones_to_hide_for_toggle` 列表中的骨骼调用 `bone.setHidden(!hasWings)`；GeckoLib 的 `GeoBone.setHidden(true)` 会同时设置 `childrenHidden = true`，**真正跳过整个龙翼子树（`wing` + `leftwing`/`rightwing` + `wing1..6`，48 块 × 3 遍 = 144 块/帧）的渲染**。
  - 相比之下，莉贝尔目前把龙翼做成了 `extra` 部件层（选“无”只是让龙翼贴图变全透明，48 块依然每帧照算）。
- **开启与关闭的选择**：
  - **推荐开启（`"can_hide_wings": true` + `"bones_to_hide_for_toggle": ["wing"]`）**：玩家想藏翅膀时能一键彻底跳过翅膀骨骼渲染，且可保留 `extra` 层的龙翼换色/样式。需在 `zh_cn/en_us/vi_vn.json` 补两条按钮提示词（`dragon_body.dragonsurvival.<body_id>.wings` 与 `.wings.desc`）。
  - **也可保持关闭（`"can_hide_wings": false`）**：若只希望通过 `extra` 槽位切换龙翼，则维持原状即可。
  - *(注：本计划中预留此配置项，动工前按你的最终偏好落盘。)*

### 2.2 双 `DragonBody` 拆分与玩家切换流程设计

1. **两个独立躯体注册 ID**：
   - **躯体 1（默认主力）**：`dragonsurvival:tundra_body_human`（保留原 ID，**无缝兼容旧存档玩家与 `be_tundra_human.json`**）→ 绑定模型 `dragonsurvival:liebel_tundra`（`geo/liebel_tundra.geo.json`）。
   - **躯体 2（图书管理员）**：`dragonsurvival:tundra_body_human_librarian` → 绑定模型 `dragonsurvival:liebel_librarian`（`geo/liebel_librarian.geo.json`）。
   - 两个躯体共享同一份瘦身后的动画 `dragonsurvival:liebel.animation`（`animations/liebel.animation.json`）与表情集 `dragonsurvival:liebel_emotes`。
2. **`tundra_dragon_human.json` 注册双躯体**：
   ```json
   "bodies": [
     "dragonsurvival:tundra_body_human",
     "dragonsurvival:tundra_body_human_librarian"
   ]
   ```
3. **关键解锁可见性修正（避免编辑器看不到第二个躯体！）**：
   - 源码 `DragonBody.java:195-204` 中，只要躯体配了 `"unlockable_behavior": { "visibility": "always_hidden" }`，皮肤编辑器的躯体列表就会**直接过滤掉该躯体**。
   - **解决方案**：移除两个躯体 JSON 中的 `"unlockable_behavior"`，仅保留 `"is_default": false`。
     - 普通龙种（`tundra_dragon`、`aether_dragon` 等）的 `bodies` 列表里不含这两个躯体，按 `DragonBody.bodyIsValidForSpecies`（`DragonBody.java:232-234`）**完全不会在普通龙界面出现**；
     - `tundra_dragon_human` 物种本身仍保留 `"unlockable_behavior": { "visibility": "always_hidden" }`，**无法在祭坛直接选种，仍只能通过化形技能进入**；
     - 玩家化形为莉贝尔后，右键**龙之祭坛 → 点击底部「编辑外观」**（源码 `DragonAltarScreen.java:449-452` 以 `fromAltar=true` 打开当前物种编辑器），即可自由在「苔原战裙」和「图书管理员」两个躯体间切换；
     - **已验证 `BeLoong-Core` 兼容性**：`BeHumanEffect.java:110-141, 212-221` 已内置 `ModAttachments.MORPH_BODIES` 记忆机制，玩家切换为图书管理员后，再化龙、再化人会**自动恢复上次选择的图书管理员躯体**，无需改 Java 代码。
4. **皮肤部件（`skin/parts`）与默认部件（`skin/default_parts`）精准分流**：
   - `DefaultPartLoader.java:53-57` 与 `DragonStageCustomization.java:39` 按 **`model` 路径**索引默认皮肤部件。因此拆成两个模型后，建立两套 `skin/default_parts`：
     - `model: "dragonsurvival:liebel_tundra"`（`tundra_human_1..6`）→ 默认装配 `tundra_skin` + 全套苔原部件（并补齐 `bottom/claws/eyes/teeth/magic/spikes` 默认项，避免未填层变空白）。
     - `model: "dragonsurvival:liebel_librarian"`（`tundra_human_1..6`）→ 默认装配 `librarian_skin` + 全套图书管理员部件（`liebel_shoes_librarian`、`liebel_wings_librarian`、`liebel_tail_librarian`、`liebel_hairpin_librarian`、`liebel_book_librarian` + 共用基础五官/头发/龙角）。
   - `skin/parts/*` 中通过 `applicable_bodies` 精确隔离专属部件：
     - 苔原专属部件（`tundra_skin`、`liebel_shoes_tundra`、`liebel_hat_tundra` 等）→ `["dragonsurvival:tundra_body_human"]`
     - 管理员专属部件（`librarian_skin`、`liebel_shoes_librarian` 等）→ `["dragonsurvival:tundra_body_human_librarian"]`
     - 通用部件（`liebel_skin`、`liebel_hair`、`liebel_eyes`、`liebel_eyes_white`、`liebel_eyebrow`、`liebel_horns`，以及可互戴的龙翼/龙尾/发卡/书本）→ 绑定对应或两个躯体（注：龙翼/龙尾/发卡/书本若各自只用了共用骨架块，可选择互相兼容或严格绑定本套，建议发卡/书本/龙翼/龙尾按套隔离或保留双选，确保不会出现贴图映射到已删几何体的“隐形空选”）。
   - **`stage_resources.json` 默认皮肤说明**：`stage_resources.json` 按 `species + stage` 映射，保持指向 `liebel_tundra.png` / `liebel_tundra_glow.png` 以匹配首次化形默认躯体 `tundra_body_human`；切换到 `tundra_body_human_librarian` 时在编辑器关闭「默认皮肤」勾选并选 `librarian_skin`（或点重置应用 `liebel_librarian` 默认部件）即可正常显示。

---

## 三、分步实施计划

### Step 1：彻底清理 JK 套装资产与配置

**待删除文件（共 10 个）**：
1. 部件配置（4 个）：
   - `kubejs/assets/dragonsurvival/skin/parts/base/tundra_dragon_human/jk_skin.json`
   - `kubejs/assets/dragonsurvival/skin/parts/claws/tundra_dragon_human/liebel_shoes_jk.json`
   - `kubejs/assets/dragonsurvival/skin/parts/extra/tundra_dragon_human/liebel_hairpin_jk.json`
   - `kubejs/assets/dragonsurvival/skin/parts/extra/tundra_dragon_human/liebel_hat_jk.json`
2. 贴图文件（6 个）：
   - `kubejs/assets/dragonsurvival/textures/dragon/tundra_human/liebel_jk.png`
   - `kubejs/assets/dragonsurvival/textures/dragon/tundra_human/liebel_jk_glow.png`
   - `kubejs/assets/dragonsurvival/textures/dragon/custom/liebel_shoes_jk.png`
   - `kubejs/assets/dragonsurvival/textures/dragon/custom/liebel_hairpin_jk.png`
   - `kubejs/assets/dragonsurvival/textures/dragon/custom/liebel_hat_jk.png`
   - *(核对是否存在残留引用后再删)*

**待清理语言文件 Key（共 3 个语言文件 × 4 条）**：
- `kubejs/assets/kubejs/lang/zh_cn.json`、`en_us.json`、`vi_vn.json` 中删除：
  - `skin_part.dragonsurvival.tundra_dragon_human.jk_skin`
  - `skin_part.dragonsurvival.tundra_dragon_human.liebel_shoes_jk`
  - `skin_part.dragonsurvival.tundra_dragon_human.liebel_hairpin_jk`
  - `skin_part.dragonsurvival.tundra_dragon_human.liebel_hat_jk`

---

### Step 2：模型拆分、骨骼精简与 DragonSurvival 骨骼校准

本步骤通过脚本自动化完成无损几何拆服与静态骨烘焙合并，再在 Blockbench（配合 `bbmodel` MCP 渲染校验）对苔原战裙的高密度装饰块做可控减面。

#### 2.1 Phase 1A — 无损几何拆分与静态骨折叠（零视觉变化）
1. **逐方块 Alpha 裁剪**：
   - 为 `liebel_tundra` 仅保留在「苔原主贴图 + 共享部件 + 苔原部件」上至少有 1 像素 `alpha > 0` 的 **2,016 块**，剔除 350 个 JK/管理员专属死块（含整个 `downcommonsuit2` 110 骨/108 块、`commonsuit` 25 块）。
   - 为 `liebel_librarian` 仅保留在「管理员主贴图 + 共享部件 + 管理员部件」上可见的 **937 块**，剔除 **1,429 个**苔原/JK 死块。
2. **清理无动画静态子骨（82% 骨骼减负）**：
   - 保留所有被有效 DragonSurvival 动画驱动的 **~69 根动态骨** + 必要的 DragonSurvival 功能骨（`Neck`、`MountingBone`、`BackpackBone`、`BreathSource`、`RightItem`/`LeftItem`、`wing`）。
   - 清理纯 YSM 废弃空壳骨：`Rxyz`、`xyz`、`ysmGlowwpRoot`、`headpitch`、`molang`、`LeftHandLocator`、`RightHandLocator`、`HaloLocator`（将曾挂在 `Rxyz`/`xyz` 的动画合并到 `Root` 或删除恒 0 轨道）。
   - 将所有**无动画且非功能骨的静态子骨**（`bigskirt` 81 骨、`sktbone3/4` 36 骨、`battlesuit` 41 骨、`downoutsuit`、静态头发/头饰子骨等）精确烘焙其静姿变换矩阵：
     - 若子骨无旋转（`rotation == [0,0,0]`），直接将其 `cubes` 上移归入最近的动态父骨（`UpBody` / `UpperBody` / `Head` / `LeftArm` 等），**数学上 100% 等价**；
     - 若子骨带静姿旋转，将其骨骼旋转与方块自身旋转按 Bedrock ZYX 规则合成到方块（若方块本身无旋转则直接将骨骼 `pivot`/`rotation` 下放到方块，100% 等价；仅当方块与多层父骨同时存在复合非零旋转时保留最小单层辅助骨，避免任何旋转偏移误差）。
   - 规范化 `description.identifier`：`geometry.liebel_tundra` 与 `geometry.liebel_librarian`，保持 `format_version: "1.12.0"` 与 `512×512`。

#### 2.2 Phase 1B — 苔原战裙高密装饰区域减面（视觉保真优先）
在 Phase 1A 完成后，图书管理员已降至 **~75 骨 / 937 块**（性能直接过关）；苔原战裙骨骼已降至 **~75 骨**，但方块仍有 **2,016 块**，其中超过 1,260 块集中在 4 个静态饰品区：
- `bigskirt`（484 块，其中 392 块最薄边 `< 0.2`、362 块最大边 `< 1.0`）
- `sktbone3` + `sktbone4`（426 块，其中 384 块最薄边 `< 0.2`）
- `battlesuit`（350 块，其中 281 块最薄边 `< 0.2`）
- `Neck` 静态冠饰/发饰（含大量极细碎块）

**减面原则与安全策略**：
1. **先用 `bbmodel_contact_sheet` 对 Phase 1A 渲染多角度基准图**（正/背/左/右/透视），作为视觉验收基线。
2. 针对 `bigskirt`/`sktbone3`/`sktbone4`/`battlesuit` 的**纯装饰微碎薄片**：
   - 第一级（无感减面）：清除被外层完全包裹遮挡的内层冗余方块、清除面积极小（如 `< 0.08 平方像素` 或视觉几乎不可见的微粒装饰）且不影响外轮廓的碎片；
   - 第二级（结构合块）：将同一平面上共面拼接的多段同色/连续 UV 褶皱片或重复叠层合并为更少块，确保**裙摆大轮廓、层次感与冰晶花纹保持完整**；
   - 目标：将 `liebel_tundra.geo.json` 从 2,016 块压到 **~900~1,150 块**，并在每轮减面后通过 `bbmodel_contact_sheet` 并排对比渲染图确认画质无明显劣化。

#### 2.3 DragonSurvival 特殊骨骼精确校准表

基于实测 `liebel.geo.json` 关键部位包围盒（脊柱中心 `Z = 4.0`，`UpperBody` 范围 `Y: 19.74~21.60, Z: 2.80~5.20`，`LeftArm`/`RightArm` 肩顶 `Y = 21.80`，`Head` 范围 `Y: 21.95~26.63`，`mouth` 在 `[0.02, 22.53, 2.34]`，`LeftHand`/`RightHand` 中心 `[±2.20, 12.73, 4.00]`）：

| 骨骼名 | 父骨骼 | 建议初始枢轴 `[X, Y, Z]` | 建议静姿旋转 | 占位方块 | 备注与实机微调方向 |
|---|---|---|---|---|---|
| **`MountingBone`** | `UpperBody` | **`[0, 21.5, 5.4]`**（肩背处） | **`[0, 0, 0]`**（铁律：必须为 0！） | `1×1×1` 零 UV | 位于双肩后侧偏上，骑手坐姿贴合肩背；`rotation` 不可非零，否则 `calculateBoneTilt` 会让骑手整体歪斜。 |
| **`BackpackBone`** | `UpperBody` | **`[0, 18.0, 5.4]`**（后背中心贴脊） | **`[0, 180, 0]`**（或 `[0, 0, 0]` 实测二选一） | `1×1×1` 零 UV | 紧贴背部（旧版 `Z=12` 悬空过远）；`tundra_body_human*.json` 的 `backpack_offset` 改为 `position_offset: [0.0, 0.0, 0.0]`、`rotation_offset: [0.0, 0.0, 0.0]`、`scale: [0.65, 0.65, 0.65]` 后进游戏微调 ±0.1 格。 |
| **`BreathSource`** | **`Head`**（原错挂 `Neck`） | **`[0, 22.5, 1.8]`**（嘴前方） | `[0, 0, 0]` | `1×1×1` 零 UV | 挂在 `Head` 下确保抬头/低头/转头时吐息原点精准跟随嘴部。 |
| **`RightItemHandler` → `RightItem`** | **`RightHand`**（原挂 `RightForeArm`） | **`[-2.2, 12.7, 4.0]`** | `[-90, -90, 0]`（沿用 DS 偏移补偿，实机核对） | `1×1×1` 零 UV | 贴合右手掌心并随手腕转动；`LeftItemHandler` → `LeftItem` 对称挂 `LeftHand` (`[2.2, 12.7, 4.0]`)。 |
| **`Neck`** | `UpperBody` | `[0, 21.40, 4.0]`（保持） | `[0, 0, 0]` | 保持原脖子方块 | 第一人称自动隐藏 `Neck` 及整个头部子树。 |
| **`wing`** | `UpBody` | 保持（包含 `leftwing`/`rightwing` 及 `wing1..6`） | 保持 | 保持 | 配合 `bones_to_hide_for_toggle: ["wing"]`（若启用 `can_hide_wings`）。 |

*(注：若需要兼容用户手动开启 `render_items_in_mouth`，也可顺带在 `Head` 嘴前补一对零开销空骨 `RightItem_jaw` / `LeftItem_jaw`；默认可按需添加。)*

---

### Step 3：动画修复、YSM Molang 清洗与抽稀瘦身

将 `animations/liebel_animation.json` 重命名为 **`animations/liebel.animation.json`**，并执行以下系统性清洗（全程保留原备份用于对比）：

1. **删除 9 条 DragonSurvival 不会调用的废弃剪辑**：
   - 移除：`statue_pose_0`（4,253 帧 / 83.5s）、`statue_pose_1`、`sleep`、`sleeping_right`、`sleep_right`（保留 DS 使用的 `sleep_left`）、`land`、`climb`（保留 `climbing_up`/`climbing_down`）、`boat`、`ride`。
   - 保留全部 44 条有效剪辑（涵盖 DS 动作、技能施法/吐息、9 个 `liebel_*` 表情及 `empty`）。
2. **清理全部 88 根缺失骨骼轨道（并核查 `AllHead` 13 个动画）**：
   - 先重点核查原引用 `AllHead` 的 13 个动画，确认其意图是否已由 `Neck`/`Mhead`/`Head` 接管；若某动画缺失头部旋转则合理迁回 `Neck`/`Mhead`。
   - 删除其余全部无效骨骼轨道（`FOX`、`AllBody2`、`Head2`、`wb`、`LongHair`、`downcommonsuit2` 系列及所有合并掉的静态子骨），使动画中**缺失骨骼数归零（0/0）**。
3. **修复 5 类 Molang 问题**：
   - **`sneak_walk` `Head` 严重 Bug**：用 1 帧标准表达式 `["math.clamp(query.head_pitch*0.5,-45,45)", "-math.clamp(query.head_yaw*0.6666,-60,60)", 0]` 替换掉 1,216 帧错误的 `8.27×` 烘焙表达式（单这一处直降 174 KB + 消除潜行扭头 Bug）。
   - **替换 YSM 专属查询**：
     - `ysm.head_yaw` → `-query.head_yaw` 或 `query.head_yaw`（逐条对照 OpenYSM `YSMBinding` 符号定义与 `DragonModel.java:63-74` 实测符号，确保转向方向一致）；
     - `ysm.head_pitch` → `query.head_pitch`（同上核对符号）；
     - `ysm.has_mainhand` / `ysm.has_offhand`（在 `jump` 中）→ 简化为固定自然手部姿态数值，去掉失效三元分支。
   - **删除恒 0 的 YSM 滑块与物理变量**：删除 `Rxyz` (`v.rx/ry/rz`)、`xyz` (`v.x/y/z`)、`molang` (`v.bv=...`) 以及 `bchair*`/`AllBody`/`MAllBody` 上的 `v.L1_P0..v.L6_P00` 恒 0 轨道。
   - **修正 `q.ground_speed` 20 倍单位偏差**：在 `fly*`、`jump`、`land`、`fall_loop`、`swim` 中把 `q.ground_speed` / `query.ground_speed` 改为 `math.min(..., query.ground_speed * 20)` 并加 `math.clamp` 保护，恢复正常倾角幅度。
   - **修正 `liebel_reading` 时长**：从 `10000` 秒改为实际最后一帧时长 + `loop: "hold_on_last_frame"`。
4. **高频烘焙动画关键帧抽稀 + 紧凑 JSON 导出**：
   - 对逐帧烘焙的 `walk`（1,089 帧）、`swim`（1,236 帧）、`liebel_dance`（1,498 帧）、`liebel_clap`（530 帧）、`liebel_cheer`（486 帧）等采用分段线性误差阈值抽稀（如角度误差 `< 0.5°`、位移误差 `< 0.02` 像素自动合并中间共线帧），大幅降低 GeckoLib 每帧 $O(N)$ 线性扫描耗时。
   - 删除无意义的 `pre/post` 重复帧与未生效的 `lerp_mode: "catmullrom"` 噪音；使用紧凑/轻缩进 JSON 导出，目标文件体积降至 **~250~400 KB**。

---

### Step 4：双 `DragonBody` 与全套数据包/资源包更新

| 文件路径（均在 `D:\BeLoong\.minecraft\versions\BeLoong\kubejs\` 下） | 操作 | 具体变更 |
|---|---|---|
| `data/dragonsurvival/dragonsurvival/dragon_body/tundra_body_human.json` | 修改 | `"model": "dragonsurvival:liebel_tundra"`；`"animation": "dragonsurvival:liebel.animation"`；移除 `unlockable_behavior` 与废弃 `mounting_offset`；显式 `"rideable": true`；修正 `backpack_offset` 为米制小值；按确认设置 `can_hide_wings` 与 `bones_to_hide_for_toggle: ["wing"]` |
| `data/dragonsurvival/dragonsurvival/dragon_body/tundra_body_human_librarian.json` | **新增** | 与 `tundra_body_human.json` 同属性（`mana +2`、相同碰撞箱/眼高/骑乘/背包基准），`"model": "dragonsurvival:liebel_librarian"`、`"animation": "dragonsurvival:liebel.animation"` |
| `data/dragonsurvival/dragonsurvival/dragon_species/tundra_dragon_human.json` | 修改 | `"bodies"` 改为 `["dragonsurvival:tundra_body_human", "dragonsurvival:tundra_body_human_librarian"]` |
| `data/dragonsurvival/data_maps/dragonsurvival/dragon_body/body_icons.json` | 修改 | 新增 `"dragonsurvival:tundra_body_human_librarian"` 图标映射 |
| `assets/dragonsurvival/skin/parts/*`（保留的 19 个 JSON） | 修改 | 精确划分 `applicable_bodies`：苔原专属绑 `tundra_body_human`，管理员专属绑 `tundra_body_human_librarian`，共享部位绑两个 body |
| `assets/dragonsurvival/skin/default_parts/tundra_dragon_human/tundra_human_1..6.json` | 修改 | `"model"` 改为 `"dragonsurvival:liebel_tundra"`，补齐所有层的默认部件 |
| `assets/dragonsurvival/skin/default_parts/tundra_dragon_human/tundra_human_librarian_1..6.json` | **新增** | `"model": "dragonsurvival:liebel_librarian"`，默认装配 `librarian_skin` 与管理员专属/共享部件 |
| `assets/kubejs/lang/{zh_cn,en_us,vi_vn}.json` | 修改 | 删除 JK 4 个 key；更新 `tundra_body_human` 名称（如「莉贝尔·苔原战裙」）；新增 `tundra_body_human_librarian` 名称与描述（如「莉贝尔·图书管理员」）；若开 `can_hide_wings` 则补 4 条翅膀开关本地化 key |
| `assets/dragonsurvival/geo/liebel.geo.json` | 替换/删除 | 替换为 `liebel_tundra.geo.json` 与 `liebel_librarian.geo.json`（确认无其他文件引用旧 `dragonsurvival:liebel` 后移除旧文件） |
| `assets/dragonsurvival/animations/liebel_animation.json` | 重命名并重写 | 替换为 `liebel.animation.json` |

---

### Step 5：重建规范 `.bbmodel` 源工程（便于后续在 Blockbench 长期维护）

- **保留原文件作为备份**：不动 `D:\Minecraft\Models\YSM\苔原龙娘.bbmodel` 与 `D:\Minecraft\Models\YSM\莉贝尔原模\`。
- **生成两份标准 `geckolib_model` 工程**：
  - `D:\Minecraft\Models\YSM\liebel_tundra.bbmodel`（512×512 UV、内嵌苔原贴图、绑定清洗后的 44 条 DS 动画）
  - `D:\Minecraft\Models\YSM\liebel_librarian.bbmodel`（512×512 UV、内嵌图书管理员贴图、绑定同套 44 条 DS 动画）
- 后续任何调骨骼、调背包/骑乘位置、补新动作都在 Blockbench 中修改 `.bbmodel` 后导出，彻底消除“源工程与运行时文件脱节”的问题。

---

### Step 6：可选客户端默认配置建议（非 Mixin）

- 若玩家普遍开启 Iris 光影，可评估将 `config/dragonsurvival-client.toml` 的 `skip_shader_shadows` 设为 `true`（光影下可再省 **50%** 龙模型顶点计算）。

---

## 四、验收与实机测试清单

1. **静态与自动化校验（由 AI 通过 `bbmodel` MCP 执行）**：
   - `bbmodel_info`：确认 `liebel_tundra` 与 `liebel_librarian` 骨骼数均 `<= 85`，`liebel_librarian` 方块数 `<= 950`，`liebel_tundra` 方块数达标。
   - `bbmodel_list_animations`：确认 `liebel.animation.json` 对两个模型的**缺失骨骼数均为 0**，无 `ysm.*` / 无效 `v.*` 残留，`sneak_walk` 无异常系数。
   - `bbmodel_validate`（GeckoLib 模式）：0 错误。
   - `bbmodel_contact_sheet`：输出改造前 vs 改造后（苔原战裙、图书管理员）多视角渲染对比图，确认外观、头饰、裙摆与贴图无错位或破面。
2. **整合包实机验证（由你在游戏内确认）**：
   - **日志零报错**：启动进世界并化形，核查 `latest.log` 无 `MountingBone` ERROR、无 `liebel_animation.json` WARN、无 GeckoLib Molang 解析异常。
   - **帧率对比**：第三人称看莉贝尔（苔原战裙 & 图书管理员）记录 F3 FPS 与改造前对比。
   - **双躯体切换与化形记忆**：化形后在龙之祭坛 → 编辑外观中确认能看到并切换「苔原战裙」与「图书管理员」；确认 JK 部件已全部消失；切换为图书管理员后往返化龙↔化人，确认记忆保留。
   - **精妙背包实测**：背上精妙背包（Curios 背槽 & 胸甲槽），确认贴合后背且随身体移动，必要时微调 `backpack_offset`（0.05 格精度）。
   - **肩背骑乘实测**：用小体型玩家/幼龙右键蹲伏的莉贝尔，确认能顺利骑到肩背位置、倾斜正常、无穿模或报错。
   - **交互细节**：第一人称隐头正常（`Neck`）、龙息从嘴部发射并随抬头低头跟随（`BreathSource`）、主副手持物对齐双手（`RightItem`/`LeftItem`）、潜行行走转头不再抽风（`sneak_walk`）。
