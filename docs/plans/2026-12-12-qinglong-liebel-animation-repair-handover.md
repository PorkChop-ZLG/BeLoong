# 青龙与莉贝尔动画修复交接 · 2026-12-12

> **交接已结束。** 第一轮暂停后已完成第二轮修复、展示与施法更新，并通过玩家验收。以下是暂停时的文件、问题和操作记录。当前版本见[龙娘化形设计](../【化龙】龙娘化形设计.md)，两轮处理明细见[修复报告](./qinglong-liebel-animation-repair-report.md)。

## 1. 交接时的状态

实例为 `D:\BeLoong\.minecraft\versions\BeLoong`，Minecraft 1.21.1、NeoForge、龙之生存（DS）2.0.78、GeckoLib 4.9.6。Git 基准为 `3d5bfcff57`，第一轮修改尚未提交。三份工程在仓库外，单看 Git 看不到工程变更。

| 模型 | 游戏动画 | 已调整 | 保留原状 | 已同步的工程 |
| --- | ---: | ---: | ---: | --- |
| [青龙](../../kubejs/assets/dragonsurvival/animations/qinglong.animation.json) | 49 | 22 | 27 | `qinglong.bbmodel` |
| [莉贝尔](../../kubejs/assets/dragonsurvival/animations/liebel.animation.json) | 50 | 23 | 27 | `liebel_tundra.bbmodel`、`liebel_librarian.bbmodel` |

- 两套莉贝尔服装共用一份游戏动画。共 99 条动画，按青龙、苔原战裙、图书管理员分别初查了 49 + 50 + 50 = 149 项。45 条有改动，54 条暂时保留。
- 已做 Blockbench MCP 预览、离线采样和 GeckoLib 加载检查。青龙 49/49、莉贝尔 50/50 均能读取。同步后已核对五份文件的 SHA-256，均与下文的 `after` 一致。
- **交接当时尚未完成实机验收**，尤其是状态切换、常驻动画叠加、床和坐骑的偏移。逐项结论、对比图和最终报告仍待整理。以用户实机反馈为准。

## 2. 接手时先看哪里

| 位置 | 用途 |
| --- | --- |
| [原修复方案](2026-12-12-qinglong-liebel-animation-repair-plan.md) | 第四节列出全部动画键，第五节是最终交付要求。文中的“尚未修改”和初测数值描述修前状态 |
| [动画映射表](../【化龙】龙之生存与YSM模型动画映射.md) · [自定义模型总结](../【龙之生存】自定义模型总结.md) | 查 DS 触发条件、YSM 来源、循环、持物和导出格式 |
| [游戏动画目录](../../kubejs/assets/dragonsurvival/animations/) · [只读几何目录](../../kubejs/assets/dragonsurvival/geo/) | 游戏实际读取的资源。目录名含 `kubejs`，这里只改动画 JSON，不写脚本 |
| `D:\Minecraft\Models\YSM` | 三份工程所在目录。追溯动作时看 `青龙正式版` 和 `莉贝尔原模` 的 `ysm.json`、动画及控制器。不要混用 `青龙原模` |

本机第一轮备份与证据目录（仓库外，可能随临时文件清理而失效）：

```text
C:\Users\D_Ink\.codex\visualizations\2026\12\12\01a26804-aa81-7901-9d9b-8af42452dd79\animation-20261212-1047
```

- `before\` 是修前五份文件和采样统计，`hashes.json` 记录修前哈希。**`after\` 是已交给用户的第一轮验收版**。后续先比较当前磁盘文件与 `after\`，有差异先核对用户新改动，另建本轮备份。
- `before-shots\`、`before-motion\` 保存修前画面，`final-shots\`、`work-motion\` 和 `detail\` 可查修后或过程画面。按外观和动画键查找，例如 `final-shots\qinglong\sit.png`。引用过程图前核对版本。
- `work\` 和 Blockbench 中可能还开着的同名标签页是临时副本。先查完整路径和未保存内容。`sleep_left-fit.json`、`qinglong_ground_sleep-fit.json` 是未验收试稿，未写入正式文件。
- 上次通过 `http://127.0.0.1:3000/bb-mcp` 调用 Blockbench MCP。可参考 `bb.py` 的连接方式、`measure.py` 的采样和 `bake.ps1` 的离线加载检查。旧脚本依赖第一轮路径，切勿直接重跑整批导出。

## 3. 优先对照实机反馈

| 场景 | 第一轮做了什么 | 还要确认什么 |
| --- | --- | --- |
| 青龙坐下 | 调整 `sit`、`sit_on_magic_source` 的裙腰、裙片、腿和袖口。鸭子坐 `qinglong_duck_sit` 未改 | 先区分骑乘、魔力源和鸭子坐。看侧背面腰线，若仅转身错位，联查 `continuous_1` 和 `DownBody → Skirt → xs → QZ0` |
| 莉贝尔潜行 | 两套服装的支撑脚离地高度在移动时从 +1.77～+2.79 降至 −0.23～+0.07 模型像素，静止时从 −4.21 调到约 −0.12。均为离线采样 | 两套服装分别看站立 → 潜行 → 移动 → 停步挖掘 → 起身，检查过渡升降、滑步和陷地 |
| 睡眠 | `sleep_left` 保留莉贝尔收腿坐睡、青龙卧睡。青龙地面睡眠表情 `qinglong_ground_sleep` 单独调整 | 青龙长发、裙片仍可能翘起。原版床换两个方向，另查宝藏休息。两种场景共用 `sleep_left`，优先默认体型的原版床 |
| 飞行、施法与随动 | 调整两种俯冲和着陆收尾，青龙 `cast_mass_buff` 从 0.25 秒改为 4 秒，莉贝尔调整 `continuous_1` | 查滑翔转俯冲、着陆、持续施法及取消。急转时留意发丝、尾巴和翅膀穿插。莉贝尔两套服装都要看 |

**需要用户判断的取舍**包括床与宝藏共用姿势、不同坐骑高度、青龙睡姿衣发翘起和急转穿插。先复现再说明具体场景和影响。**已接受的例外**是青龙左手盾牌偏移，保留已调好的双手挂点。

## 4. 第一轮实际改动清单

以下按修前与验收版 JSON 的逐键差异统计。“仅青龙”和“仅莉贝尔”指本轮改动范围，不代表该键是模型专有动画。

| 本轮改动范围 | 动画键 |
| --- | --- |
| 两者 · 地面与坐卧 | `run`、`sneak`、`sneak_walk`、`dig_sneak`、`sit`、`sit_on_magic_source`、`sleep_left` |
| 两者 · 飞行与能力 | `fly_dive`、`fly_dive_alt`、`fly_land_end`、`spell_charge`、`cast_magic_alt`、`cast_self_buff`、`mass_buff` |
| 仅青龙 · 8 条 | `jump`、`eat_item_right`、`eat_item_left`、`cast_mass_buff`、`dance`、`qinglong_ground_sleep`、`qinglong_shy`、`qinglong_zombie_dance` |
| 仅莉贝尔 · 9 条 | `idle`、`magic_alt`、`self_buff`、`continuous_1`、`liebel_hello`、`liebel_yes`、`liebel_no`、`liebel_cheer`、`liebel_dance` |

## 5. 继续修复时的约束与收尾

1. **只改动画，使用 Blockbench MCP，不开子代理。** 不写 KubeJS、不加 Java 控制器，不改几何、挂点、贴图、体型、表情集、能力配置或模组。只重做实有问题的动作，保留合理复用。
2. 常规、能力和常驻动画的 `loop` 只用布尔值。保留四个表情的 `hold_on_last_frame`，即 `liebel_reading`、`qinglong_duck_sit`、`qinglong_formal_stance`、`qinglong_ground_sleep`。阅读起手 0.5 秒仅播一次，保持到手动取消。`liebel_relax` 是独立的 56 秒悬浮阅读，不要消除其主动离地。保留 `fly_soaring` 的根骨 X 轴 90° 放平。
3. 用当前文件的新副本复现，先单看主动作，再叠加常驻层。表情点播会停掉主动画，不能替代实际触发。修改常驻层后复查受影响的全部动作。保留 Blockbench 排版和内嵌贴图，只同步改过的动画轨道，莉贝尔同步两份工程。
4. 对比本轮前后差异，复查 GeckoLib 加载、工程导出和相邻状态。按原方案补齐两例同机位对比、脚底高度图、三种坐姿侧背图与逐项证据。最终写入 `docs/plans/qinglong-liebel-animation-repair-report.md`，列出实际改动、未验证项及需用户取舍的问题。**本文是交接记录，不能代替最终验收报告。**
