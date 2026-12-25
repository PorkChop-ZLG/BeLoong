# 青龙与莉贝尔动画修复记录 · 2026-12-12

> **已通过玩家验收。** 本文统计截至 `73f5bd11` 的两轮修复。后续 `a3b6e2a6` 又为每人补齐 5 个展示键，重做皮肤预览与 8 个施法键。现有动画为青龙 54 条、莉贝尔 55 条，正式轮盘分别保留 8、9 个角色专属表情。最新名单与播放规则见[适配设计](../【化龙】龙娘模型替换与适配设计.md#五正式表情轮盘)。

第二轮已处理第一轮保留的 54 条动画。改动 31 条，保留 23 条，未分类 0 条。第一轮 45 条沿用玩家已验收的版本。两轮合计调整 76 条，保留 23 条。第二轮交付时未运行测试，后由玩家完成验收。

| 外观 | 动画数 | 第一轮已调整 | 第二轮已调整 | 保留 |
| --- | ---: | ---: | ---: | ---: |
| 青龙 | 49 | 22 | 14 | 13 |
| 莉贝尔 · 苔原战裙 | 50 | 23 | 17 | 10 |
| 莉贝尔 · 图书管理员 | 50 | 23 | 17 | 10 |
| 按外观统计 | 149 | 68 | 48 | 33 |

两套莉贝尔服装共用游戏动画。按游戏文件统计共 99 条。第一轮提交为 `6723ff0f`，第二轮以该版本和对应的三个工程为起点。[原方案](2026-12-12-qinglong-liebel-animation-repair-plan.md) · [第一轮交接](2026-12-12-qinglong-liebel-animation-repair-handover.md) · [动作来源与触发条件](../【化龙】龙之生存与YSM模型动画映射.md)

## 第二轮改动与限制

- 手部交互经 DS 的独立控制器叠加。两套模型的左右手使用动作、莉贝尔的进食动作移除了与主动作重复的翅膀、尾部等轨道。青龙的进食属于第一轮已验收范围，保留其原有附带轨道。双手挂点和已接受的左手盾牌偏移未动。
- 下梯原来双腿几乎保持同一屈膝姿势。用上梯轨道逆序构造换手换脚，减少下降时的横摆。天空钩改成上举双手悬挂，保留原身体高度偏移。Create 的实际挂点、模型缩放及不同速度下的接触位置未验证。
- 悬停、正常飞行、近地降落分别处理。近地循环参考已验收的着陆起始帧。莉贝尔限制快速游泳和旋转时的重复视角旋转。两套滑翔仍保留根骨 X 轴 90°，旋转飞行保留完整一圈。
- 青龙的 `magic_alt` 作为结束动作，从 5 秒的抬臂停留改为 0.625 秒收势，`self_buff` 从对应持续姿势起手。莉贝尔的 `cast_mass_buff` 按游戏文件保留 8.5 秒，补齐苔原工程原先只有 0.25 秒的轨道。飞行施法只补偿青龙翼根和莉贝尔尾部。
- 仍受场景限制的项目包括床与宝藏共用睡姿、不同坐骑高度、急转时的衣发与尾翼叠加。第一轮整体反馈正常，未据此推定每种组合均通过。未修改几何、贴图、挂点、能力、表情配置、脚本或模组。

## 证据范围

| 轮次 | 加载与采样 | Blockbench MCP | 实机 |
| --- | --- | --- | --- |
| 第一轮 | 交接记录为 GeckoLib 49/49、50/50 可读，已有离线采样 | 有预览存档 | 玩家反馈已改动作未见明显问题 |
| 第二轮 | 按要求未重跑加载、采样或自动化测试 | 在独立副本中编辑、导出 14 + 17 + 17 项 | 未测试 |

### 第一轮存档对照

以下均取自第一轮已有的 Blockbench 画面，每组按正面、侧面、背面排列。第二轮没有生成新的测试画面。

| 场景 | 修前 | 第一轮 | 侧背细节 |
| --- | --- | --- | --- |
| 青龙骑乘 | [修前](animation-evidence-20261212/qinglong-sit-before.png) | [第一轮](animation-evidence-20261212/qinglong-sit-round1.png) | [细节](animation-evidence-20261212/qinglong-sit-detail.png) |
| 青龙魔力源 | [修前](animation-evidence-20261212/qinglong-sit_on_magic_source-before.png) | [第一轮](animation-evidence-20261212/qinglong-sit_on_magic_source-round1.png) | [细节](animation-evidence-20261212/qinglong-sit_on_magic_source-detail.png) |
| 苔原战裙潜行 | [修前](animation-evidence-20261212/liebel_tundra-sneak_walk-before.png) | [第一轮](animation-evidence-20261212/liebel_tundra-sneak_walk-round1.png) | 见同组图 |
| 图书管理员潜行 | [修前](animation-evidence-20261212/liebel_librarian-sneak_walk-before.png) | [第一轮](animation-evidence-20261212/liebel_librarian-sneak_walk-round1.png) | 见同组图 |

[青龙鸭子坐的正侧背参照](animation-evidence-20261212/qinglong-qinglong_duck_sit-detail.png)保留原来的末帧。莉贝尔潜行移动支撑脚高度据交接记录由 +1.77～+2.79 降至 −0.23～+0.07 模型像素。下图用第一轮修前存档叠加根骨 Y 位移差重建，尾巴的调整不影响脚部。

![莉贝尔潜行移动左右脚高度](animation-evidence-20261212/liebel-sneak-walk.svg)

## 逐项记录

每个表格仅列出该外观的游戏键。第一轮条目沿用交接结论，第二轮条目记录实际编辑，保留条目说明依据。各行的证据范围同上。相同的莉贝尔轨道分别写入两份工程。

### 青龙

[qinglong.animation.json](../../kubejs/assets/dragonsurvival/animations/qinglong.animation.json) · `qinglong.bbmodel`

| 动画 | 处置 | 说明 |
| --- | --- | --- |
| `idle` | 保留 | 旧采样支撑脚约 +0.20，保留呼吸与翼尾节奏 |
| `walk` | 第二轮调整 | 根骨抬高 0.15 像素，补偿旧采样中 −0.61 的低点 |
| `run` | 第一轮沿用 | 跑动重心与转向 |
| `jump` | 第一轮沿用 | 起跳高度 |
| `sneak` | 第一轮沿用 | 静止潜行接地 |
| `sneak_walk` | 第一轮沿用 | 移动支撑与姿态 |
| `dig_sneak` | 第一轮沿用 | 保留低姿并加入挥臂 |
| `dig` | 第二轮调整 | 分散肘部急折，增加躯干发力和头部反向补偿 |
| `fall_loop` | 第二轮调整 | 沿用跳跃根骨高度，消除 1.08 像素轨道差 |
| `climbing_up` | 第二轮调整 | 补前裙、飘带和长发的爬梯姿势 |
| `climbing_down` | 第二轮调整 | 双手双脚反向交替，减少横摆，视线下移 |
| `swim` | 保留 | 保留踩水循环及水中主动升降 |
| `swim_fast` | 保留 | 保留前倾、交替打腿与划臂周期 |
| `fly` | 保留 | 保留原有扇翼周期，悬停和近地已拆出 |
| `fly_soaring` | 保留 | 保留根骨 90° 放平和滑翔朝向 |
| `fly_dive` | 第一轮沿用 | 滑翔衔接普通俯冲 |
| `fly_dive_alt` | 第一轮沿用 | 快速俯冲姿态 |
| `fly_spin` | 保留 | 首末差为完整一圈，保留原旋转 |
| `fly_land` | 第二轮调整 | 按着陆首帧预备屈膝、收翼和足尖姿势 |
| `fly_land_end` | 第一轮沿用 | 落地缓冲与站稳 |
| `sit` | 第一轮沿用 | 骑乘承托和衣装 |
| `sit_on_magic_source` | 第一轮沿用 | 平台坐姿 |
| `sleep_left` | 第一轮沿用 | 床与宝藏共用睡姿 |
| `bite` | 第二轮调整 | 保留右臂响应，摊开 1/24 秒内约 105° 的肘部变化，避开下身轨道 |
| `eat_item_right` | 第一轮沿用 | 主手进食与长发 |
| `eat_item_left` | 第一轮沿用 | 副手进食与长发 |
| `use_item_right` | 第二轮调整 | 主手短促前伸后复位，去掉翼尾等附带轨道 |
| `use_item_left` | 第二轮调整 | 副手对称前伸后复位，去掉翼尾等附带轨道 |
| `fly_idle` | 第二轮调整 | 减小悬停时左右腿姿差，独立调节手臂与身体起伏 |
| `create_skyhook_riding` | 第二轮调整 | 坐姿改为双手悬挂，2 秒双腿交替轻摆，挂点受联动限制 |
| `spell_charge` | 第一轮沿用 | 蓄力循环 |
| `cast_magic_alt` | 第一轮沿用 | 引导循环 |
| `magic_alt` | 第二轮调整 | 承接引导姿势，0.625 秒回中，移除随机末帧 |
| `cast_self_buff` | 第一轮沿用 | 持续自身增益 |
| `self_buff` | 第二轮调整 | 承接自身增益持续姿势，补左前臂并缓冲收势 |
| `cast_mass_buff` | 第一轮沿用 | 持续群体增益延长到 4 秒 |
| `mass_buff` | 第一轮沿用 | 群体增益收尾 |
| `breath` | 保留 | 吐息循环只驱动上身，不覆盖腿部 |
| `fly_animation_magic` | 第二轮调整 | 按上身摆动补偿翼根或尾部，保留施法手势 |
| `continuous_0` | 保留 | 保留头眼、眨眼及相关外观逻辑 |
| `continuous_1` | 保留 | 保留已有独立父骨随动，避免影响已验收的裙摆和尾巴 |
| `dance` | 第一轮沿用 | 舞步与长发 |
| `qinglong_duck_sit` | 保留 | 专有落座后保持，与骑乘和魔力源分开 |
| `qinglong_wave` | 保留 | 保留 1.5 秒招手与原有袖口动作 |
| `qinglong_formal_stance` | 保留 | 保留 0.75 秒起手和末帧保持 |
| `qinglong_ground_sleep` | 第一轮沿用 | 地面侧卧和末帧 |
| `qinglong_cross_arms` | 保留 | 保留抱胸单次动作，原支撑高度在范围内 |
| `qinglong_shy` | 第一轮沿用 | 翼部避让 |
| `qinglong_zombie_dance` | 第一轮沿用 | 舞步接地和衣发 |

### 莉贝尔 · 苔原战裙

[liebel.animation.json](../../kubejs/assets/dragonsurvival/animations/liebel.animation.json) · `liebel_tundra.bbmodel`

| 动画 | 处置 | 说明 |
| --- | --- | --- |
| `idle` | 第一轮沿用 | 待机尾部补偿 |
| `walk` | 保留 | 原采样 −0.48～−0.04，保留步幅 |
| `run` | 第一轮沿用 | 跑动重心与转向 |
| `jump` | 保留 | 垂直速度已驱动手臂，单次起跳无额外根骨抬升 |
| `sneak` | 第一轮沿用 | 静止潜行接地 |
| `sneak_walk` | 第一轮沿用 | 移动支撑与姿态 |
| `dig_sneak` | 第一轮沿用 | 保留低姿并加入挥臂 |
| `dig` | 第二轮调整 | 分散肘部急折，增加躯干发力和头部反向补偿 |
| `fall_loop` | 保留 | 用垂直速度区分升降，保留与起跳的基础姿势复用 |
| `climbing_up` | 保留 | 现有双手双脚交替上攀，作为下梯相位参照 |
| `climbing_down` | 第二轮调整 | 双手双脚反向交替，减少横摆，视线下移 |
| `swim` | 保留 | 保留踩水循环及水中主动升降 |
| `swim_fast` | 第二轮调整 | 限制父骨视角，调整抬头和收翼，避免大幅横转 |
| `fly` | 第二轮调整 | 侧倾改由转向驱动，避免单独转头造成整身侧倒 |
| `fly_soaring` | 保留 | 保留根骨 90° 放平和滑翔朝向 |
| `fly_dive` | 第一轮沿用 | 滑翔衔接普通俯冲 |
| `fly_dive_alt` | 第一轮沿用 | 快速俯冲姿态 |
| `fly_spin` | 第二轮调整 | 限制父骨的视角叠加，收翼并调整尾部，保留 360° |
| `fly_land` | 第二轮调整 | 按着陆首帧预备屈膝、收翼和足尖姿势 |
| `fly_land_end` | 第一轮沿用 | 落地缓冲与站稳 |
| `sit` | 第一轮沿用 | 骑乘承托和衣装 |
| `sit_on_magic_source` | 第一轮沿用 | 平台坐姿 |
| `sleep_left` | 第一轮沿用 | 床与宝藏共用睡姿 |
| `bite` | 第二轮调整 | 保留右臂响应，摊开 1/24 秒内约 105° 的肘部变化，避开下身轨道 |
| `eat_item_right` | 第二轮调整 | 保留进食节奏与头手轨道，去掉翼尾覆盖 |
| `eat_item_left` | 第二轮调整 | 保留进食节奏与头手轨道，去掉翼尾覆盖 |
| `use_item_right` | 第二轮调整 | 主手短促前伸后复位，去掉翼尾等附带轨道 |
| `use_item_left` | 第二轮调整 | 副手对称前伸后复位，去掉翼尾等附带轨道 |
| `fly_idle` | 第二轮调整 | 减小悬停时左右腿姿差，独立调节手臂与身体起伏 |
| `create_skyhook_riding` | 第二轮调整 | 坐姿改为双手悬挂，2 秒双腿交替轻摆，挂点受联动限制 |
| `spell_charge` | 第一轮沿用 | 蓄力循环 |
| `cast_magic_alt` | 第一轮沿用 | 引导循环 |
| `magic_alt` | 第一轮沿用 | 施法结束尾部补偿 |
| `cast_self_buff` | 第一轮沿用 | 持续自身增益 |
| `self_buff` | 第一轮沿用 | 自身增益收尾 |
| `cast_mass_buff` | 第二轮调整 | 对齐 8.5 秒工程和游戏轨道，增加尾部补偿 |
| `mass_buff` | 第一轮沿用 | 群体增益收尾 |
| `breath` | 保留 | 吐息循环只驱动上身，不覆盖腿部 |
| `fly_animation_magic` | 第二轮调整 | 按上身摆动补偿翼根或尾部，保留施法手势 |
| `continuous_0` | 保留 | 保留头眼、眨眼及相关外观逻辑 |
| `continuous_1` | 第一轮沿用 | 发尾及尾部随动 |
| `liebel_reading` | 保留 | 0.5 秒起手一次，末帧持书至手动取消 |
| `liebel_hello` | 第一轮沿用 | 招手尾部补偿 |
| `liebel_clap` | 第二轮调整 | 保留三个拍点，用最后约半秒放松双臂与头部 |
| `liebel_yes` | 第一轮沿用 | 点头尾部补偿 |
| `liebel_no` | 第一轮沿用 | 摇头尾部补偿 |
| `liebel_cheer` | 第一轮沿用 | 欢呼尾部补偿 |
| `liebel_dance` | 第一轮沿用 | 舞蹈尾部补偿 |
| `liebel_laugh` | 第二轮调整 | 笑声起伏从全身移到上身，去掉双脚同步踮起 |
| `liebel_relax` | 保留 | 保留独立 56 秒悬浮阅读、翻页及回落 |

### 莉贝尔 · 图书管理员

[liebel.animation.json](../../kubejs/assets/dragonsurvival/animations/liebel.animation.json) · `liebel_librarian.bbmodel`

| 动画 | 处置 | 说明 |
| --- | --- | --- |
| `idle` | 第一轮沿用 | 待机尾部补偿 |
| `walk` | 保留 | 原采样 −0.48～−0.04，保留步幅 |
| `run` | 第一轮沿用 | 跑动重心与转向 |
| `jump` | 保留 | 垂直速度已驱动手臂，单次起跳无额外根骨抬升 |
| `sneak` | 第一轮沿用 | 静止潜行接地 |
| `sneak_walk` | 第一轮沿用 | 移动支撑与姿态 |
| `dig_sneak` | 第一轮沿用 | 保留低姿并加入挥臂 |
| `dig` | 第二轮调整 | 分散肘部急折，增加躯干发力和头部反向补偿 |
| `fall_loop` | 保留 | 用垂直速度区分升降，保留与起跳的基础姿势复用 |
| `climbing_up` | 保留 | 现有双手双脚交替上攀，作为下梯相位参照 |
| `climbing_down` | 第二轮调整 | 双手双脚反向交替，减少横摆，视线下移 |
| `swim` | 保留 | 保留踩水循环及水中主动升降 |
| `swim_fast` | 第二轮调整 | 限制父骨视角，调整抬头和收翼，避免大幅横转 |
| `fly` | 第二轮调整 | 侧倾改由转向驱动，避免单独转头造成整身侧倒 |
| `fly_soaring` | 保留 | 保留根骨 90° 放平和滑翔朝向 |
| `fly_dive` | 第一轮沿用 | 滑翔衔接普通俯冲 |
| `fly_dive_alt` | 第一轮沿用 | 快速俯冲姿态 |
| `fly_spin` | 第二轮调整 | 限制父骨的视角叠加，收翼并调整尾部，保留 360° |
| `fly_land` | 第二轮调整 | 按着陆首帧预备屈膝、收翼和足尖姿势 |
| `fly_land_end` | 第一轮沿用 | 落地缓冲与站稳 |
| `sit` | 第一轮沿用 | 骑乘承托和衣装 |
| `sit_on_magic_source` | 第一轮沿用 | 平台坐姿 |
| `sleep_left` | 第一轮沿用 | 床与宝藏共用睡姿 |
| `bite` | 第二轮调整 | 保留右臂响应，摊开 1/24 秒内约 105° 的肘部变化，避开下身轨道 |
| `eat_item_right` | 第二轮调整 | 保留进食节奏与头手轨道，去掉翼尾覆盖 |
| `eat_item_left` | 第二轮调整 | 保留进食节奏与头手轨道，去掉翼尾覆盖 |
| `use_item_right` | 第二轮调整 | 主手短促前伸后复位，去掉翼尾等附带轨道 |
| `use_item_left` | 第二轮调整 | 副手对称前伸后复位，去掉翼尾等附带轨道 |
| `fly_idle` | 第二轮调整 | 减小悬停时左右腿姿差，独立调节手臂与身体起伏 |
| `create_skyhook_riding` | 第二轮调整 | 坐姿改为双手悬挂，2 秒双腿交替轻摆，挂点受联动限制 |
| `spell_charge` | 第一轮沿用 | 蓄力循环 |
| `cast_magic_alt` | 第一轮沿用 | 引导循环 |
| `magic_alt` | 第一轮沿用 | 施法结束尾部补偿 |
| `cast_self_buff` | 第一轮沿用 | 持续自身增益 |
| `self_buff` | 第一轮沿用 | 自身增益收尾 |
| `cast_mass_buff` | 第二轮调整 | 对齐 8.5 秒工程和游戏轨道，增加尾部补偿 |
| `mass_buff` | 第一轮沿用 | 群体增益收尾 |
| `breath` | 保留 | 吐息循环只驱动上身，不覆盖腿部 |
| `fly_animation_magic` | 第二轮调整 | 按上身摆动补偿翼根或尾部，保留施法手势 |
| `continuous_0` | 保留 | 保留头眼、眨眼及相关外观逻辑 |
| `continuous_1` | 第一轮沿用 | 发尾及尾部随动 |
| `liebel_reading` | 保留 | 0.5 秒起手一次，末帧持书至手动取消 |
| `liebel_hello` | 第一轮沿用 | 招手尾部补偿 |
| `liebel_clap` | 第二轮调整 | 保留三个拍点，用最后约半秒放松双臂与头部 |
| `liebel_yes` | 第一轮沿用 | 点头尾部补偿 |
| `liebel_no` | 第一轮沿用 | 摇头尾部补偿 |
| `liebel_cheer` | 第一轮沿用 | 欢呼尾部补偿 |
| `liebel_dance` | 第一轮沿用 | 舞蹈尾部补偿 |
| `liebel_laugh` | 第二轮调整 | 笑声起伏从全身移到上身，去掉双脚同步踮起 |
| `liebel_relax` | 保留 | 保留独立 56 秒悬浮阅读、翻页及回落 |

## 本机文件索引

- 正式工程目录为 `D:\Minecraft\Models\YSM`。游戏读取上表链接的两份 JSON。
- 第一轮本机存档为 `C:\Users\D_Ink\.codex\visualizations\2026\12\12\01a26804-aa81-7901-9d9b-8af42452dd79\animation-20261212-1047`。按 `before-shots/<工程名>/<动画键>.png` 和 `final-shots/<工程名>/<动画键>.png` 查看已有对照，细节位于 `detail`。
- 第二轮本机目录为 `C:\Users\D_Ink\.codex\visualizations\2026\12\12\01a268d0-ed56-7530-ae7d-c988d1e427f7\animation-20261212-175927`。`before` 保存五份本轮原件，`after` 保存本轮交付版，`work/<工程名>.export.json` 是本轮 MCP 导出。临时目录不随仓库分发。
