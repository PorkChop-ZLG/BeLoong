# 苔原龙娘「莉贝尔 (`liebel`)」模型综合诊断报告

> **历史记录。** 诊断对象为拆分服装前的莉贝尔。现已改为苔原战裙与图书管理员两套体型，共用一份动画和表情集。 当前交付范围见[龙娘模型替换与适配设计](../【化龙】龙娘模型替换与适配设计.md)。

> **分析依据（全部经源码与资产逐行核验）**
> - **DragonSurvival `2.0.78`**（与整合包版本完全一致）：`D:\Minecraft\开源模组参考文件\DragonSurvival`
> - **GeckoLib `4.9.6`**（与整合包版本完全一致）：`D:\Minecraft\开源模组参考文件\Geckolib`
> - **OpenYSM `2.6.6.6`**（对照架构与 YSM 规范）：`D:\Minecraft\开源模组参考文件\OpenYSM`
> - **莉贝尔源包与整合包运行时资产**：`D:\Minecraft\Models\YSM\苔原龙娘.bbmodel`、`D:\Minecraft\Models\YSM\莉贝尔原模\ysm.json`、`parallel_controllers.json`、`kubejs/assets/dragonsurvival/geo/liebel.geo.json`、`kubejs/assets/dragonsurvival/animations/liebel_animation.json`、`kubejs/data/dragonsurvival/dragonsurvival/dragon_body/tundra_body_human.json`
> - **最新运行日志**：`logs/latest.log`、`logs/debug.log`（2026-12-09）

---

## 核心结论速览

| 问题维度 | 根因一句话总结 | 严重度 |
|---|---|---|
| **1. 严重掉帧** | 3 套服装硬塞进单个 `.geo.json`（**432 骨 / 2,366 块**，是官方龙 384 块的 **6.16 倍**），用 `alpha=0` 透明贴图“隐藏”另外两套（JK 皮肤下 **80% 方块完全透明却照常全量渲染**）；再叠加 GeckoLib 4 纯 CPU 逐顶点蒙皮与 DragonSurvival 默认 **3×（光影下 6×）全模型重渲染** + **11 路控制器线性扫描关键帧**。 | 极高 |
| **2. 缺失龙之生存骨骼** | 缺失 `MountingBone`（导致直接报 ERROR）；`BreathSource` 错挂在 `Neck` 且坐标偏离嘴部；`RightItem`/`LeftItem` 挂在 `ForeArm` 而非手骨；缺 `RightItem_jaw`/`LeftItem_jaw`；未配 `bones_to_hide_for_toggle`。 | 高 |
| **3. 背包与骑乘未适配** | **精妙背包**：`tundra_body_human.json` 的 `backpack_offset.position_offset` 写了 `[0, -15, 5]`，但源码单位是**方块（米）不是像素**，直接把背包送进地下 15 格、身后 5 格；且 `BackpackBone` 枢轴 `Z=12` 悬空在后背 0.5 格。<br>**骑乘**：JSON 里的 `mounting_offset` 在 DragonSurvival 2.0.78 中**已彻底废弃被忽略**，新版本默认 `rideable: true` 且强制读取 `MountingBone`。 | 高 |
| **4. YSM 迁移不匹配与残留** | 动画中残留 **88 根已删除骨骼**（含 `AllHead`、`FOX`、`AllBody2`、`wb` 等）、**16 个动画引用 `ysm.*`/`v.*` 无效变量**（全部静默归 0）、`q.ground_speed` 存在 **20 倍单位偏差**（YSM 格/秒 vs GeckoLib 格/tick）、`sneak_walk` 头部被错误烘焙出 **1,216 帧 8.27 倍 `head_yaw`**，`liebel_reading` 时长误设为 **10,000 秒**。 | 高 |
| **5. 最新日志报错** | 共两处直接归属莉贝尔：① `latest.log:4171` **ERROR**：`tundra_body_human` 标记可骑乘但缺少 `MountingBone`；② `latest.log:1427/1463/1466` **WARN (×3)**：`liebel_animation.json` 命名未以 `.animation.json` 结尾。 | 中 |

---

## 一、性能与严重掉帧根因分析

### 1.1 为什么原版 OpenYSM 流畅，移植到 DragonSurvival + GeckoLib 4 就暴跌帧率？

```mermaid
flowchart LR
    subgraph YSM["OpenYSM 2.6.6.6 管线（快）"]
        Y1["加载期预烘焙 cube 旋转 / 剔除 alpha=0 透明面 / 智能背面剔除 (~50%)"]
        Y2["扁平 SoA float[] 骨骼数组 / scale=0 整子树剪枝"]
        Y3["GL4.3 GPU 硬件或计算着色器蒙皮 / 或原生 SIMD 直写 Buffer / 单次 glDrawElements + 内联发光"]
        Y4["异步多线程动画 + 距离 LOD + O(1) 游标缓存关键帧"]
        Y1 --> Y2 --> Y3 --> Y4
    end
    subgraph DSGL["DragonSurvival 2.0.78 + GeckoLib 4.9.6（慢）"]
        G1["不剔除透明面 / 不背面剔除 / 每块必做 pushPose+popPose 与 new Matrix4f()"]
        G2["纯单线程 CPU 逐顶点矩阵乘法 / 每遍 56,784 顶点 (~2.04 MB)"]
        G3["DragonSurvival 多遍全量重渲染: Base + Glow + Armor/Claws = 3x (Iris 光影下 6x)"]
        G4["11 路平行控制器 x 432 骨 / O(N) 从头线性扫描关键帧 x 3 轴"]
        G1 --> G2 --> G3 --> G4
    end
```

### 1.2 模型本体膨胀：三套衣服堆叠 + 透明贴图“假隐藏”

对比原 YSM 包 `莉贝尔原模/main.json`、上游工程 `苔原龙娘.bbmodel`、整合包运行时 `liebel.geo.json` 以及 DragonSurvival 官方基准龙模型 `dragon_model.geo.json`：

| 模型 | 骨骼数 | 方块数 | 声明面数（Quad） | 单遍顶点数 | 相对官方龙方块倍率 |
|---|---:|---:|---:|---:|---:|
| DragonSurvival 官方龙 (`dragon_model.geo.json`) | 272 | 384 | ~2,304 | ~9,216 | **1.00×** |
| YSM 原版莉贝露 (`莉贝尔原模/main.json`) | 315 | 1,256 | ~7,536 | ~30,144 | 3.27× |
| 整合包莉贝尔 (`liebel.geo.json`) | **432** | **2,366** | **14,196**（有效 UV 14,172） | **56,784** | **6.16×** |

对整合包内 3 套主皮肤 PNG（及合并全部部件层 PNG）做逐像素 Alpha 审计后，发现如下分布：

| 当前所穿皮肤（仅基础 PNG） | 可见方块数 | 全透明 (`alpha=0`) 方块数 | 零 UV 方块 | 基础层无用渲染占比 |
|---|---:|---:|---:|---:|
| `liebel_tundra.png`（苔原战裙） | 1,770 | **592** | 4 | **25.2%** |
| `liebel_librarian.png`（图书管理员） | 754 | **1,608** | 4 | **68.1%** |
| `liebel_jk.png`（JK 校服） | 470 | **1,892** | 4 | **80.1%** |

**计入全部对应部件层 PNG（龙尾、龙翼、发饰、帽子、鞋袜、书本、头发、眼睛等）后的精确归属**：
- **苔原战裙全套可见**：**2,016 块**（激活 292 根骨，其中**仅 69 根有动画，223 根为纯静态骨**）
- **图书管理员全套可见**：**937 块**（激活 176 根骨，其中**仅 69 根有动画，107 根为纯静态骨**）
- **仅 JK 套装独有**：**226 块**（其中 `downcommonsuit2` 独占 **110 骨 / 108 块**，`commonsuit` 25 块，`Neck` 54 块，`Leg` 23 块，`Arm` 16 块）
- **零 UV 占位块**：**4 块**（含 `BackpackBone` 等定位块）

各主要分支体量与动画状态分布（`liebel.geo.json`）：

| 分支根骨 | 原骨数 | 原块数 | 苔原可见骨/块 | 管理员可见骨/块 | 仅 JK 块数 | 参与动画骨数 |
|---|---:|---:|---:|---:|---:|---:|
| `bigskirt` | 83 | 532 | 81 / 484 | 47 / 152 | 0 | **0** |
| `sktbone3` | 19 | 237 | 18 / 213 | 1 / 47 | 0 | **0** |
| `sktbone4` | 19 | 237 | 18 / 213 | 1 / 47 | 0 | **0** |
| `battlesuit` | 42 | 374 | 41 / 350 | 5 / 104 | 0 | **0** |
| `downoutsuit` | 1 | 46 | 1 / 46 | 1 / 46 | 0 | **0** |
| `downcommonsuit2` | 110 | 108 | **0 / 0** | **0 / 0** | **108** | 3（仅 JK 动画） |
| `commonsuit` | 1 | 25 | **0 / 0** | **0 / 0** | **25** | 0 |
| `Neck` | 84 | 538 | 78 / 483 | 66 / 319 | 54 | 26 |
| `Arm` | 28 | 79 | 18 / 61 | 18 / 61 | 16 | 14 |
| `Leg` | 15 | 89 | 11 / 66 | 11 / 66 | 23 | 7 |
| `wing` | 9 | 48 | 9 / 48 | 9 / 48 | 0 | 8 |
| `Mtail` | 7 | 41 | 7 / 41 | 7 / 36 | 0 | 7 |
| `libon` / `other` / `BackpackBone` | 14 | 12 | 10 / 11 | 10 / 11 | 0 | 9 |

> **关键发现**：大裙摆与战甲体系（`bigskirt` + `sktbone3` + `sktbone4` + `battlesuit` + `downoutsuit`）占全模型 **164 根骨 / 1,426 块（60.3%）**，但**参与动画的骨骼数为 0**！全部 164 根骨骼都可以无损烘焙合并进其父级动态骨骼，直接消除大量骨骼矩阵与 11 路控制器开销。

### 1.3 GeckoLib 4.9.6 渲染热路径的逐块/逐顶点开销

在 `GeoEntityRenderer.java:325-357` 与 `GeoRenderer.java:288-358` 中，GeckoLib 4 采用 **100% 主线程 CPU 立即模式蒙皮**，没有任何 VBO 静态缓冲、没有 GPU 蒙皮、也没有透明面/背面剔除：

1. **每遍 2,798 次 `PoseStack.pushPose()` / `popPose()`**：432 根骨骼必推栈；且 `GeoRenderer.java:294-296` 对每一个 `GeoCube` 无条件 `pushPose/popPose`（哪怕方块旋转为 `0,0,0`），额外增加 2,366 次矩阵栈拷贝。
2. **每遍 2,366 次堆上 `new Matrix4f(...)` + 28,392~42,588 次 `new Vector3f(...)`**：`GeoRenderer.java:331` 每块拷贝一次 `Matrix4f`；每面做一次法线变换和顶点变换；0 厚度薄片面还会触发 `RenderUtil.java:271-281` 的 `isFlatQuad` 朝向检测。
3. **每遍 56,784 次 CPU 矩阵×顶点运算 + ~2.04 MB 顶点缓冲写入**：在 Sodium / Iris 包装的 `VertexConsumer` 下，每顶点还要计算切线与中点 UV。
4. **对比 OpenYSM 为什么不卡**：OpenYSM 具备 ① 加载期预烘焙每块旋转（`YSMFolderDeserializer.java:577-683`）、② `TranslucencyScanner` 前缀和剔除全透明面 + `cullable` 背面剔除（`YSMClientMapper.java:71-284`）、③ `scale=0` 子树剪枝（`NativeModelRenderer.java:184-190`）、④ OpenGL 4.3 静态 VBO + SSBO 硬件/计算着色器蒙皮（`GpuRenderPath.java:32-149`、`IrisRenderPath.java:24-96`），整个人物只需 **1 次 `glDrawElements`**。这些优化在 GeckoLib 4 中均不存在。

### 1.4 DragonSurvival 2.0.78 的多遍渲染倍率与 FBO 隐性卡顿

`DragonRenderer.java:109-122` 注册了 4 个 `GeoRenderLayer`，其中有 **2 个会调用 `actuallyRender(..., isReRender = true)` 重走整棵 432 骨 / 2,366 块树**：

1. **Pass 1 — 基础模型**（必跑）：2,366 块 / 56,784 顶点，遍历 432 骨 × 4 层 = 1,728 次 `renderForBone`。
2. **Pass 2 — `DragonGlowLayerRenderer.java:36-86`**：只要存在发光贴图或任意 `isGlowing` 部件层，用 `RenderType.EYES` **全量重画第 2 遍**（+56,784 顶点）。
3. **Pass 3 — `DragonArmorRenderLayer.java:85-115`（裸奔也默认常开）**：
   - 第 94 行条件：`hasAnyArmorEquipped(player) || ClawInventoryData.getData(player).shouldRenderClaws || hasVisibleCurios(player)`。
   - `shouldRenderClaws` 默认为 **`true`**（`ClawInventoryData.java:64`），且**不检查龙爪槽位是否为空**，导致即使不穿甲、无饰品，也会用透明 `512×512` 护甲合图**全量重画第 3 遍**（+56,784 顶点）。
4. **Iris 光影阴影倍率**：整合包 `config/dragonsurvival-client.toml` 中 `skip_shader_shadows = false`，开光影时主视角 + 阴影通道再翻倍至 **6×**。

| 莉贝尔 (`liebel.geo.json`) 渲染场景 | 每帧全模型遍数 | 每帧提交方块数 | 每帧 CPU 变换顶点数 | 每帧顶点缓冲写入 |
|---|---:|---:|---:|---:|
| 仅基础层（关爪显示 + 无护甲/饰品/发光） | 1× | 2,366 | 56,784 | ~2.04 MB |
| 基础 + 默认 Armor/Claws 层（无发光） | 2× | 4,732 | 113,568 | ~4.08 MB |
| **基础 + Glow + Armor/Claws（常态）** | **3×** | **7,098** | **170,352** | **~6.12 MB** |
| **上述常态 + Iris 光影（`skip_shader_shadows=false`）** | **6×** | **14,196** | **340,704** | **~12.24 MB** |
| 对照：官方龙 (`dragon_model.geo.json`) 常态 3× | 3× | 1,152 | 27,648 | ~0.99 MB |

> **DragonSurvival 自身的 FBO / `glGetTexImage` 帧抖动隐患**：`DragonArmorRenderLayer.java:132-167` 的 `purgeUnusedArmorTextures` 在每帧 `RenderFrameEvent.Pre` 先销毁上一帧未渲染龙的护甲纹理，随后立刻对 `PLAYER_DRAGON_MAP` 中所有龙重新调用 `prepareArmorTexture`（`RenderingUtils.java:189-194` 创建 `512×512` FBO + `glGetTexImage` 同步 GPU→CPU 停顿）。此外 `EntityRendererMixin.java:35-42` 将龙的视锥剔除框向四周扩大 `10 × scale` 格。

### 1.5 动画系统的额外 CPU 放大效应

1. **11 路平行控制器 × 432 骨固定开销**：`DragonEntity.java:125-142` 注册了 **11 个 `AnimationController`**（`main`、`emote_0..3`、`bite`、`breath`、`continuous_0..3`）。GeckoLib 每帧对每个控制器 × 全部 432 根骨骼 × 9 个 `LinkedList` 执行 `clear()` 和 `poll()`，仅空队列维护就是 **每帧 42,768 次 clear + 42,768 次 poll**。
2. **$O(N)$ 线性关键帧查找 × 3 轴重复扫**：`AnimationController.java:795-807` 没有二分查找和游标缓存，每帧从第 0 帧累加 `frame.length()`，且 X/Y/Z 独立扫 3 遍。`statue_pose_0`（4,253 帧 / 83.5s）、`liebel_dance`（1,498 帧）、`swim`（1,236 帧）、`sneak_walk`（1,125 帧）、`walk`（1,089 帧）与 `liebel_reading`（时长 `10000s`）每帧都会造成显著扫描与对象分配开销。
3. **动画切换时的 $O(B_{\text{model}} \times B_{\text{anim}})$ 嵌套循环**：`AnimationController.java:725-737` 的 `saveSnapshotsForAnimation` 在每次动画切换时做双层遍历字符串比对。

---

## 二、DragonSurvival 特殊骨骼清单 vs 莉贝尔现状

经全量检索 DragonSurvival 2.0.78 源码，**所有**硬编码或默认引用的龙玩家 GeoModel 骨骼如下（DragonSurvival 不会在 Java 里硬编码查找 `Head`/`Jaw`/`Tail`/`Torso`/`Leg`，头尾跟随全由动画 Molang 驱动）：

| 骨骼名 | 必需/可选 | DragonSurvival 源码精确用途 | 莉贝尔 (`liebel.geo.json`) 现状 | 问题与适配建议 |
|---|---|---|---|---|
| **`MountingBone`** | **`rideable=true` 时必需** | `DragonModel.java:119-128` 校验；`DragonRenderer.java:310-327, 464-480` 追踪世界坐标与 `+Y` 倾斜四元数，驱动骑手吸附与视角跟随 | **缺失** | 触发 `latest.log:4171` **ERROR**。需在肩背补加静姿旋转严格为 `[0, 0, 0]` 的 `MountingBone`。 |
| **`BackpackBone`** | 可选 | `DragonBackpackRenderLayer.java:47-106` 渲染精妙背包 | **存在但位置错乱**（父骨 `UpperBody`，枢轴 `[0, 16, 12]`） | 人物脊柱在 `Z=4`，枢轴 `Z=12` 悬空身后 0.5 格；叠加 JSON 中 `position_offset: [0, -15, 5]`（方块单位！）导致背包掉进地下 15 格。 |
| **`Neck`** | 可选 | `DragonRenderer.java:273-289` 第一人称隐藏 `Neck` 及其整棵子树 | **存在**（父骨 `UpperBody`，枢轴 `[0, 21.40, 4]`） | 可正常隐藏头与发饰，保持保留。 |
| **`BreathSource`** | 可选 | `DragonRenderer.java:60-61`、`ClientProxy.java:104-123` 追踪龙息粒子发射原点 | **挂错父骨与坐标**（父骨 `Neck`，枢轴 `[0, 20.8, -2.35]`，旋转 `[10, 0, 0]`） | 应改挂在 `Head` 下，移至嘴前约 `[0, 22.5, 1.8]`，旋转归 `[0, 0, 0]`，确保吐息随头转。 |
| **`RightItem` / `LeftItem`** | 可选 | `DragonItemRenderLayer.java:36-68` 渲染主/副手手持物（内置固定旋转与 0.75 缩放） | **挂在 `ForeArm` 且外偏**（枢轴 `[±4.5, 12.5, 3.5]`） | 莉贝尔手骨 `RightHand`/`LeftHand` 枢轴在 `[±2.20, 13.34, 4.00]`，应改挂到手骨下并校准手心坐标。 |
| **`RightItem_jaw` / `LeftItem_jaw`** | 可选（仅 `render_items_in_mouth=true`） | `DragonItemRenderLayer.java:43-70` 嘴部叼物渲染 | **缺失** | 默认配置关闭，按需在 `Head` 嘴部补挂即可。 |
| **`WingLeft` / `WingRight` / `SmallWingLeft` / `SmallWingRight`** | 可配置 (`bones_to_hide_for_toggle`) | `DragonBody.java:76`、`DragonRenderer.java:353-357` 配合 `can_hide_wings` 控制龙翼显隐 | **翼骨名为 `wing` / `leftwing` / `rightwing`** | `GeoBone.setHidden(true)` 会连带隐藏子节点；若启用 `can_hide_wings: true`，配置 `"bones_to_hide_for_toggle": ["wing"]` 即可。 |

---

## 三、精妙背包与骑乘适配机制及具体缺陷

### 3.1 精妙背包 (`SophisticatedBackpacks`)
- 源码 `DragonBackpackRenderLayer.java:91-127`：
  1. `posOffset = (bone.pivot / 16) + backpackOffsets.posOffset`——**`position_offset` 的单位是 Minecraft 方块（米），不是 Blockbench 像素**！
  2. `poseStack.rotateAround(quat, 0, 0, 0)` **先于** `poseStack.translate(posOffset)` 执行，若在 JSON 里填非零 `rotation_offset`，会把 `pivot/16` 一起旋转导致偏移漂移。
- 整合包现状缺陷：`tundra_body_human.json` 写了 `"position_offset": [0.0, -15.0, 5.0]`，直接把背包移到地下 15 格、身后 5 格；同时 `BackpackBone` 枢轴在 `[0, 16, 12]` 悬空过远。
- 正确规范：在 `.geo.json` 里把 `BackpackBone` 挂在 `UpperBody` 下、枢轴紧贴后背（约 `[0, 18.0, 5.5]`），用骨骼自身 `rotation` 控制朝向，JSON 中 `rotation_offset` 保持 `[0, 0, 0]`、`position_offset` 仅做小幅度米制微调（如 `[0, 0, 0]` 起调）。

### 3.2 骑乘 (`MountingBone` / `rideable`)
- 源码 `DragonBody.java:67-83`：**DragonSurvival 2.0.78 的 `MODEL_CODEC` 已彻底移除 `mounting_offset` 字段**，`tundra_body_human.json` 里的 17 行 `mounting_offset` 全部被静默忽略；`rideable` 缺省值为 `true`。
- 源码 `DragonRenderer.java:464-480`：`calculateBoneTilt` 提取 `MountingBone` 局部 `+Y` 轴的倾斜四元数，因此 **`MountingBone` 的静姿旋转必须严格为 `[0, 0, 0]`**。
- 体型门槛：`DragonRidingHandler.java:45-154` 要求 `rider.scale / mount.scale < 0.7`（人骑龙）或 `< 0.8`（龙骑龙）。

---

## 四、YSM 迁移不匹配与残留全量审计

### 4.1 几何与源工程分叉
- `D:\Minecraft\Models\YSM\苔原龙娘.bbmodel` 仍为旧 YSM 工程（`format: "free"`、`resolution: 16×16`、427 骨 / 2,378 块 / 497 条 YSM 动画，含 `AllHead` 与 `ysmGlowmagic`），缺少后期手工加进 `liebel.geo.json` 的 7 根 DragonSurvival 骨骼。
- `liebel.geo.json` 残留无用 YSM 骨骼：`Rxyz`、`xyz`、`MAllBody`、`FAllbody`、`molang`、`ysmGlowwpRoot`、`headpitch`、`LeftHandLocator`、`RightHandLocator`、`HaloLocator`；模型标识为默认 `geometry.unknown`。

### 4.2 动画缺失骨与剪辑缺口
- **88 根动画引用但模型不存在的骨骼**：包括改名删掉的 `AllHead`（13 个动画引用）、`LongHair`（4）、`FOX`/`AllBody2`/`Head2`/`wb`（`bite`/`dig` 里甚至有 `FOX` 165 帧）、`BackClothe`/`FrontClothe`/`LeftClothe`/`RightClothe` 等（`walk` 缺 39 根、`swim` 缺 28 根、`swim_fast` 缺 22 根）。
- **DragonSurvival 会调用但莉贝尔缺失的剪辑**：`fly_idle`、`create_skyhook_riding`、`use_item_right`、`use_item_left`、`eat_item_right`、`eat_item_left`，以及 UI 预览动作 `vibing_sitting`、`shy_sitting`、`rocking_on_back`、`spinning_on_back`。
- **DragonSurvival 不调用的 9 条残留剪辑**：`statue_pose_0`（83.5s / 4,253 帧）、`statue_pose_1`、`sleep`、`sleeping_right`、`sleep_right`、`land`、`climb`、`boat`、`ride`。

### 4.3 Molang 不兼容清单
DragonSurvival 仅额外注册 8 个 Molang 变量（`DragonModel.java:63-90`）：`query.head_yaw`、`query.head_pitch`、`query.gravity`、`query.ds_growth`、`query.body_yaw_change`、`query.tail_motion_up`、`query.head_yaw_change`、`query.head_pitch_change`。

`liebel_animation.json` 的 941 条唯一表达式存在 5 类问题：
1. **YSM 专属查询（恒 0 且阻碍常量折叠）**：`ysm.head_yaw`(×24)、`ysm.head_pitch`(×9)、`ysm.has_mainhand`(×2)、`ysm.has_offhand`(×2)，波及 16 个动画。
2. **YSM 滑块/物理变量（恒 0 且赋值泄漏全局状态）**：`v.x/y/z/rx/ry/rz`、`v.L1_P0`~`v.L6_P00`、`v.bv`。
3. **`q.ground_speed` 20 倍单位偏差**：OpenYSM 为格/秒，GeckoLib 4 为格/tick（`DragonEntity.getDeltaMovement()` 转发玩家速度，但小了 20 倍），导致速度倾角与 `q.ground_speed > 0.8` 条件全部失效。
4. **`sneak_walk` `Head` 异常烘焙**：1,216 帧（间隔 0.00586s）系数累计错误放大到 `8.27× head_yaw`（潜行转头近 500°），单通道占 174 KB。
5. **`lerp_mode: "catmullrom"` 退化 + `pre/post` 翻倍帧 + `liebel_reading` 10,000 秒时长**。

---

## 五、最新日志报错精确溯源

1. **ERROR**（`latest.log:4171` / `debug.log:32253`）：
   - `Dragon body [dragonsurvival:tundra_body_human] is marked as rideable, but model [dragonsurvival:geo/liebel.geo.json] does not contain the required mounting bone [MountingBone].`
   - 原因：`DragonBody.rideable` 默认 `true`，模型缺 `MountingBone`。
2. **WARN ×3**（`latest.log:1427, 1463, 1466`）：
   - `Found animation file with improper file name format; animation files should end in .animation.json: 'dragonsurvival:animations/liebel_animation.json'`
   - 原因：文件名未以 `.animation.json` 结尾（启动 3 次客户端资源重载各报 1 次）。DragonSurvival 的 `DragonModel.java:213` 固定拼 `.withPrefix("animations/").withSuffix(".json")`，将文件改名为 `liebel.animation.json` 并将 JSON 中 `"animation"` 改为 `"dragonsurvival:liebel.animation"` 即可 100% 兼容消除告警。
3. **非莉贝尔报错排除**：`attack_single` / `supernova` 的 `nan` 解析错误属于其他模组；`Failed to get element dragonsurvival:behuman` 属于苍龙化形技能，均与莉贝尔无关。
