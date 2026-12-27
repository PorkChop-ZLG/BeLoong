# 化龍 · 65 条未关闭 Issue 核查报告

2026-12-27（北京时间） · [GitHub 未关闭列表](https://github.com/PorkChop-ZLG/BeLoong/issues?q=is%3Aissue%20is%3Aopen) · [工作区基线 dev / 719e51c0](https://github.com/PorkChop-ZLG/BeLoong/commit/719e51c0453c5ece3fd737b1b9099d45f8e69170)

逐条阅读 65 条正文及 1 条评论（[#182](https://github.com/PorkChop-ZLG/BeLoong/issues/182)），已排除 Pull Request。下表日期沿用 GitHub 的 UTC 日期。以本地开发分支、实际安装的 JAR、配置、商店 NBT、数据包及任务为准，源码和[更新日志](../../CHANGELOG.md)用于交叉核实。开发分支含 1.4.1 之后的改动，玩家旧存档和旧服务端可能不同。只做静态核查，未启动游戏，未改动玩法文件或线上工单。

## 处理结论

**优先核查丢失风险，再处理能稳定指出触发条件的故障。** [#570](https://github.com/PorkChop-ZLG/BeLoong/issues/570)、[#461](https://github.com/PorkChop-ZLG/BeLoong/issues/461)、[#328](https://github.com/PorkChop-ZLG/BeLoong/issues/328) 可能让玩家失去整套装备、已存龙魂或终局道具。当前没有原始存档能证明永久损失。[#216](https://github.com/PorkChop-ZLG/BeLoong/issues/216) 的松键路径和 [#504](https://github.com/PorkChop-ZLG/BeLoong/issues/504) 的领地权限链已有直接依据，可优先安排复现。

| 主结论 | 条数 | 判定标准 |
|---|---:|---|
| 已有修复 | 3 | 有直接对应的当前实现，可优先回访或按版本归档 |
| 仍有依据 | 10 | 能确认机制、限制或触发条件仍在，含有意设计。不能将这十条都算作实测 Bug |
| 部分回应 | 17 | 诉求已有部分实现、替代路径，或同一条里仍有未解决的子问题 |
| 待复现 | 18 | 缺原始环境，或现有处理不足以证明症状消失 |
| 建议 | 14 | 功能扩展、玩法选择、平衡或操作偏好 |
| 非故障 | 3 | 好评、备忘或补充线索 |

每条只计入一类。重复关系另记，不扣减总数。下方按主结论列出全部原帖、判据及还需确认的条件。

## 合并和归档建议

| 关系 | 建议 | 合并时保留的信息 |
|---|---|---|
| [#475](https://github.com/PorkChop-ZLG/BeLoong/issues/475) → [#370](https://github.com/PorkChop-ZLG/BeLoong/issues/370) | 明确重复，保留较早条目 | 都要求全龙种化形。[#479](https://github.com/PorkChop-ZLG/BeLoong/issues/479) 另有 YSM 运行时兼容，独立保留 |
| [#655](https://github.com/PorkChop-ZLG/BeLoong/issues/655) → [#650](https://github.com/PorkChop-ZLG/BeLoong/issues/650) | 同一作者重复提交，大部分重合 | [#650](https://github.com/PorkChop-ZLG/BeLoong/issues/650) 的苔原持物悬空有具体场景，[#655](https://github.com/PorkChop-ZLG/BeLoong/issues/655) 的龙男、主线剧情和特效诉求需带回主条 |
| [#505](https://github.com/PorkChop-ZLG/BeLoong/issues/505) → [#504](https://github.com/PorkChop-ZLG/BeLoong/issues/504) | 同作者明确补充 | [#504](https://github.com/PorkChop-ZLG/BeLoong/issues/504) 是宠物回收受阻，[#505](https://github.com/PorkChop-ZLG/BeLoong/issues/505) 提供权限边界建议 |
| [#118](https://github.com/PorkChop-ZLG/BeLoong/issues/118) → [#117](https://github.com/PorkChop-ZLG/BeLoong/issues/117) | 同作者补充获取线索 | 清真寺木桶的说法来自玩家，未确认现版稳定产出 |
| [#426](https://github.com/PorkChop-ZLG/BeLoong/issues/426) 与 [#107](https://github.com/PorkChop-ZLG/BeLoong/issues/107) | 暂不合并 | 都不能飞，只有后一条明确补过饥饿值。[#195](https://github.com/PorkChop-ZLG/BeLoong/issues/195) 还涉及命中后主动收翼 |
| [#114](https://github.com/PorkChop-ZLG/BeLoong/issues/114) 与 [#216](https://github.com/PorkChop-ZLG/BeLoong/issues/216) | 暂不合并 | 死亡重生同步与界面截断松键事件需要分别验证 |
| [#570](https://github.com/PorkChop-ZLG/BeLoong/issues/570) 与 [#156](https://github.com/PorkChop-ZLG/BeLoong/issues/156)、[#619](https://github.com/PorkChop-ZLG/BeLoong/issues/619) 与 [#461](https://github.com/PorkChop-ZLG/BeLoong/issues/461) | 分别保留 | 进服后物品缺失与无法连接，死亡掉落与龙宫摆放，触发路径各不相同 |

[#139](https://github.com/PorkChop-ZLG/BeLoong/issues/139) 和 [#64](https://github.com/PorkChop-ZLG/BeLoong/issues/64) 可作为备忘、评价归档。[#182](https://github.com/PorkChop-ZLG/BeLoong/issues/182) 已有否定野生龙方向的评论，剩余取舍交给维护者。[#512](https://github.com/PorkChop-ZLG/BeLoong/issues/512)、[#251](https://github.com/PorkChop-ZLG/BeLoong/issues/251) 等长反馈建议拆成多个议题，避免把叙事、平衡和具体故障一起关闭。

## 按处理价值核对关键问题

### 三条有直接修复依据

- **[#332](https://github.com/PorkChop-ZLG/BeLoong/issues/332) 暗夜巫妖。** 化龙核心 1.1.9 的 `LichLootFloatHandler` 让普通掉落关闭重力、发光并环形排布，奖杯由 `BossTrophies` 单独保护。结论仅指掉落坠入虚空，不保证无限期存在。
- **[#301](https://github.com/PorkChop-ZLG/BeLoong/issues/301) 延迟挖矿。** 已核对 `beloong.mixins.json` 和 `ServerPlayerGameModeClawSwapMixin`。延迟调用 `destroyBlock` 时先切爪牙工具，结束后还原。与玩家偶发用错挖掘等级吻合。
- **[#169](https://github.com/PorkChop-ZLG/BeLoong/issues/169) 库存。** [核心配置](../../config/beloong-server.toml)启用自动刷新，周期为现实时间 24 小时。[商店配置](../../config/viscript_shop_config.toml)启用个人库存。核心 `ShopRefresh.beforeSnapshot` 在商店快照生成前按需结算。读取[当前商店](../../ldlib2/assets/viscript_shop/shop/beloong.shop)确认四项上限也提高了。

| [#169](https://github.com/PorkChop-ZLG/BeLoong/issues/169) 所举物品 | 反馈时上限 | 当前每轮上限 |
|---|---:|---:|
| everlasting_beef | 1 | 5 |
| night_vision_goggles | 3 | 5 |
| blood_staff | 2 | 10 |
| necronomicon_spell_book | 2 | 10 |

### 优先复现顺序

| 顺序 | 工单 | 最短核查路径 | 关键判断 |
|---|---|---|---|
| 1 | [#570](https://github.com/PorkChop-ZLG/BeLoong/issues/570) | 在存档副本中比对重连前后 UUID、登录日志、玩家数据与备份 | 身份改变与同一身份的背包被清空，处理方向完全不同 |
| 2 | [#461](https://github.com/PorkChop-ZLG/BeLoong/issues/461)、[#619](https://github.com/PorkChop-ZLG/BeLoong/issues/619) | 用副本保留已存龙魂，分别核对受保护龙宫摆放和人形死亡 | 记录服务端物品、龙魂组件、地面掉落及重登结果，区别视觉回滚、正常掉落、真实丢失 |
| 3 | [#328](https://github.com/PorkChop-ZLG/BeLoong/issues/328) | 记录使用前后四件盔甲与副手的 unbreakable 组件、两项被动和函数执行结果 | [龙鳞脚本](../../kubejs/server_scripts/item/progenitor_dragon_scale.js)与[始祖之力脚本](../../kubejs/server_scripts/item/progenitor_dragon_power.js)都先消耗再静默调用。现有代码不证明执行一定失败 |
| 4 | [#216](https://github.com/PorkChop-ZLG/BeLoong/issues/216)、[#114](https://github.com/PorkChop-ZLG/BeLoong/issues/114) | 持续吐息时开箱松键，另做施法死亡复活 | 各自观察扣蓝、伤害、音效与第三人称动作。龙之生存 v2.0.78 的 ClientCastingHandler 会跳过有界面时的输入，MagicData 则有死亡停止逻辑 |
| 5 | [#504](https://github.com/PorkChop-ZLG/BeLoong/issues/504)、[#20](https://github.com/PorkChop-ZLG/BeLoong/issues/20) | 两人分别做私有领地收龙、队友进入双生结晶范围 | 前者比较盟友与非盟友。后者区分野外、关闭 PvP 的领地及服务端全局禁 PvP，另核对结晶主人是否在线 |
| 6 | [#38](https://github.com/PorkChop-ZLG/BeLoong/issues/38)、[#344](https://github.com/PorkChop-ZLG/BeLoong/issues/344)、[#703](https://github.com/PorkChop-ZLG/BeLoong/issues/703) | 在卡住时记录任务 ID、进度、维度、坐标与阶段 | 先分清进度已记录但任务未提交、Boss 未激活、NPC 未抵达或玩家未触发下一事件 |

**[#20](https://github.com/PorkChop-ZLG/BeLoong/issues/20) 的边界尤其重要。** 冰焰龙 1.9.0 的 `TwinnedCrystalAbility.isValidTarget` 不检查 FTB 队伍。构造伤害时有主人则使用玩家作为来源，无主人时回退到直接实体。FTB Chunks 2101.1.24 的保护路径检查玩家攻击者和受保护区块。[本包配置](../../config/ftbchunks-world.snbt)为按队伍设置领地 PvP。被技能选中、受到伤害、绕过已关闭的 PvP 是三个不同结论，当前只能直接确认第一项风险。

**[#38](https://github.com/PorkChop-ZLG/BeLoong/issues/38) 的提前击杀有条件可追认。** [第一章任务](../../config/ftbquests/quests/chapters/dragonsurvival.snbt)分别读 [普通进度](../../kubejs/data/beloong/advancement/beloong/dead_king.json)和[不祥进度](../../kubejs/data/beloong/advancement/beloong/true_dead_king.json)。核心 `DeadKingAdvancementHandler` 按死亡时变种及小于 60 格的非旁观玩家判定。FTB Quests 的 `AdvancementTask.canSubmit` 会读已完成进度。报告未指明卡在哪一步，不能直接关闭。

### 容易混淆的反馈

- **[#680](https://github.com/PorkChop-ZLG/BeLoong/issues/680) 以太龙。** [物品注册](../../kubejs/startup_scripts/items.js)、[合成](../../kubejs/server_scripts/recipe/recipe.js)、[饮食](../../kubejs/data/dragonsurvival/data_maps/dragonsurvival/dragon_species/diet_entries.json)和[惩罚](../../kubejs/data/dragonsurvival/dragonsurvival/dragon_penalty/batophobia.json)四处能对上。佳肴恢复 100%，早茶、点心各恢复 50% 的惩罚储备。龙宫、离地、神清气爽、成长加速、魔力之源均可免除消耗条件。长期落地仍可能触发魔力流失。优先澄清物品来源，单独评估前期压力。
- **[#164](https://github.com/PorkChop-ZLG/BeLoong/issues/164) 跑酷。** [核心开关](../../config/beloong-common.toml)已打开 `removeSculptorAntiCheat`，不是所有反作弊都已移除。通臂大师的水平离场检查仍在。[任务文字](../../config/ftbquests/quests/lang/zh_cn.snbt)仍断言飞行判负，存在可核实的引导矛盾。
- **[#375](https://github.com/PorkChop-ZLG/BeLoong/issues/375) 收购。** 商店按全部组件比较，建议分别核对无额外组件的样品和带不祥等级的掉落瓶。[#169](https://github.com/PorkChop-ZLG/BeLoong/issues/169) 的库存调整无法消除组件差异。
- **[#650](https://github.com/PorkChop-ZLG/BeLoong/issues/650) 持物。** [动画修复报告](qinglong-liebel-animation-repair-report.md)说明双手挂点未改。[#706](https://github.com/PorkChop-ZLG/BeLoong/issues/706) 锻造预览还会走独立的假龙和坐姿逻辑，不能用已验收的普通动作代替核查。
- **[#703](https://github.com/PorkChop-ZLG/BeLoong/issues/703) 演武场。** [剧情](../../kubejs/data/beloong/beloong/npc_script/prologue.json)要求抵达并触发演武场石碑事件，石碑坐标在 (0, 64, 150) 附近。[末的第六段路线](../../kubejs/data/beloong/beloong/npc_route/mo_route_6.json)为固定飞行路线。玩家抄近路、NPC 绕行和剧情无法触发需分别记录。

### [#512](https://github.com/PorkChop-ZLG/BeLoong/issues/512) 长反馈的六项结论

| 原项 | 现有改动 | 尚不能判定解决的部分 |
|---|---|---|
| 1 龙宫后续 | 序章、新 NPC、私人剧情分身 | 每章回宫、成长试炼和阶段奖励 |
| 2 维度难度跳变 | 尼德兰、传奇怪物及灾变重新平衡 | 云傀儡、湮灭构造体、王国在同装备下的伤害占比 |
| 3 高血量恢复 | 已有按魔力消耗持续回血的灵愈 | 饱食度和龙食百分比回血的特定思路 |
| 4 后期装备 | 武器和盔甲重做，新增图鉴、生命与技能加成 | 后两章是否有足够的有效升级与饰品选择 |
| 5 以太龙输出 | 龙卷风、微风之息等调整，另有跨脉学习 | 对百分比技能免疫的 Boss 上，普通攻击与不同技能的实际收益 |
| 6 Boss 间差距 | 数值重调及个别破防机制已有落地 | 与第 2 项共用实战记录，比较相同条件下的承伤、击杀耗时与机制差异 |

## 全部 65 条逐项结论

点击编号打开原帖。每组按编号从新到旧排列。

### 已有修复（3）

| Issue | 提交日期 | 反馈 | 依据与处理意见 |
|---|---|---|---|
| [#332](https://github.com/PorkChop-ZLG/BeLoong/issues/332) | 2026-10-18 | 暗夜巫妖掉落坠入虚空 | 核心 LichLootFloatHandler 对普通掉落排布、关闭重力并发光，奖杯交给 BossTrophies。已有针对性防坠处理，仍应及时拾取。 |
| [#301](https://github.com/PorkChop-ZLG/BeLoong/issues/301) | 2026-10-16 | 爪牙槽偶发按低等级工具结算 | 核心已注册 ServerPlayerGameModeClawSwapMixin，在延迟破坏方块时切入爪牙工具、完成后还原，对应概率性漏掉工具的路径。其他模组的掉落限制另查。 |
| [#169](https://github.com/PorkChop-ZLG/BeLoong/issues/169) | 2026-10-10 | 收购卖完后永久下架 | 个人库存开启，化龙核心每 24 小时结算刷新。原举四项上限均提高，详见下文。旧服自改配置另核。 |

### 仍有依据（10）

| Issue | 提交日期 | 反馈 | 依据与处理意见 |
|---|---|---|---|
| [#619](https://github.com/PorkChop-ZLG/BeLoong/issues/619) | 2026-11-27 | 人类死亡后难以取回存有进度的龙魂 | 未见已存龙魂专属死亡保留规则。未开死亡不掉落时仍有取回风险。商店空龙魂不能恢复旧龙魂里的数据。与 [#461](https://github.com/PorkChop-ZLG/BeLoong/issues/461) 分开。 |
| [#504](https://github.com/PorkChop-ZLG/BeLoong/issues/504) | 2026-11-05 | 自己的龙进入他人私有领地无法收回 | FTB Chunks 在目标所在区块先检查实体交互权限，号角随后才检查是否为主人。当前白名单未见冰火龙，非盟友仍可能被拦。保留主条。 |
| [#488](https://github.com/PorkChop-ZLG/BeLoong/issues/488) | 2026-11-02 | 钻石尖刺处死不掉龙心 | 龙心掉落检查最后伤害玩家及龙身份，然后再看血量、标签和概率。纯尖刺击杀无法保证归属龙玩家。不能据此推断玩家先打、尖刺补刀也绝不掉。 |
| [#393](https://github.com/PorkChop-ZLG/BeLoong/issues/393) | 2026-10-23 | 柠檬难找 | Extra Delight 的 lemon_tree 在 #c:is_hill 尝试生成，带 chance 50 稀有度过滤。商店未见柠檬。能说明稀少和指引缺口，不能据此断言不生成。 |
| [#375](https://github.com/PorkChop-ZLG/BeLoong/issues/375) | 2026-10-21 | 不祥之瓶卖不进商店 | 收购表确有条目，库存 50。模板无额外组件且要求 all_components。带不同等级组件的瓶子可能不匹配。还应排除未解锁、库存用完及旧存档商店数据。 |
| [#287](https://github.com/PorkChop-ZLG/BeLoong/issues/287) | 2026-10-15 | 工作台缺原版可合成列表 | Not Enough Recipe Book 明确设置 buttonMode 为 DISABLED，任务引导使用 JEI。现象符合当前设置，是否恢复是体验决策。 |
| [#216](https://github.com/PorkChop-ZLG/BeLoong/issues/216) | 2026-10-11 | 开容器后松开施法键仍持续施法 | 当前 ClientCastingHandler 遇到界面会提前返回，松键分支没有机会发送停止施法。容器场景有直接代码依据。与死亡后的 [#114](https://github.com/PorkChop-ZLG/BeLoong/issues/114) 分开。 |
| [#164](https://github.com/PorkChop-ZLG/BeLoong/issues/164) | 2026-10-10 | 用火烈鸟游泳圈绕过跑酷 | 若指通臂大师，核心开启弱化反作弊，取消飞行和上升检测，仅保留水平离场判负等限制。任务仍写飞行即作弊，提示与逻辑不一致。 |
| [#85](https://github.com/PorkChop-ZLG/BeLoong/issues/85) | 2026-10-06 | 翼麒麟能定住逆卡巴拉 Boss | 定身术存在排除自身的范围选取，未发现专门排除逆卡巴拉的整合包规则。具体 Boss 的阶段免疫和持续时间仍需测。是否允许定身属于平衡决策。 |
| [#20](https://github.com/PorkChop-ZLG/BeLoong/issues/20) | 2026-10-01 | 双生结晶误伤 FTB 队友 | 冰焰龙 1.9.0 的目标检查只排除死亡目标和主人，未按 FTB 队伍筛人。实际扣血仍受伤害来源和区域 PvP 规则影响，不能推断所有禁 PvP 环境都可绕过。 |

### 待复现（18）

| Issue | 提交日期 | 反馈 | 依据与处理意见 |
|---|---|---|---|
| [#706](https://github.com/PorkChop-ZLG/BeLoong/issues/706) | 2026-12-26 | 锻造台预览抽动 | 龙之生存的 SmithingScreenMixin 用假龙播放 sit，并在预览变化时复制装备。当前 DSRO 为 GPU 模式。需记录龙种、是否化形、空槽或有成品及切换渲染模式的结果。普通背包的表现不能代替锻造台。 |
| [#704](https://github.com/PorkChop-ZLG/BeLoong/issues/704) | 2026-12-26 | 主世界落在天空村庄 | 包内有 SkyVillages。若从龙宫返回，核心会用 SpawnSpreadResolver 读取高度图寻找落点，空中平台可能入选。缺种子、坐标及是初生还是返程的说明。与 [#581](https://github.com/PorkChop-ZLG/BeLoong/issues/581) 的结构互相重叠不同。 |
| [#703](https://github.com/PorkChop-ZLG/BeLoong/issues/703) | 2026-12-26 | 末从财宝堆去演武场绕墙或卡住 | 序章 arena 指向 mo_route_6 的固定飞行路点，且有 stalled 重试。没穿墙本身不代表卡关。若末抵达且试炼可继续，归路线建议。若停住，需最后坐标和教程阶段。 |
| [#696](https://github.com/PorkChop-ZLG/BeLoong/issues/696) | 2026-12-25 | 序章人物图放大后模糊 | 未指明是哪一幕。对话立绘、剧情 CG 和模型近景处理不同，需原分辨率截图、窗口尺寸及 GUI 缩放。不能由姓名字号推断图像缩放。 |
| [#581](https://github.com/PorkChop-ZLG/BeLoong/issues/581) | 2026-11-20 | 模组结构互相重叠 | 结构分维度调整、移除部分结构能减少相遇机会，不能证明任意两种结构都互斥。缺结构 ID、维度、种子、坐标和区块首次生成版本。 |
| [#570](https://github.com/PorkChop-ZLG/BeLoong/issues/570) | 2026-11-17 | 樱花联机第二次进入后装备清空 | 高损失风险。换联机模组不能证明旧数据正确载入。先比对两次玩家 UUID、同一存档的 playerdata 及备份，区分切换身份与同一记录丢失。未见原存档或日志。 |
| [#461](https://github.com/PorkChop-ZLG/BeLoong/issues/461) | 2026-10-30 | 龙宫放置已存龙魂后消失 | 龙魂摆放开关已开，核心在龙宫阻止普通玩家放置并同步手持槽。任务却仍教 Shift 右键展示，没写龙宫例外。提示缺口确定，永久丢失需比对重登前后物品组件。 |
| [#426](https://github.com/PorkChop-ZLG/BeLoong/issues/426) | 2026-10-25 | 以太龙突然无法飞行 | 与 [#107](https://github.com/PorkChop-ZLG/BeLoong/issues/107) 都表现为无法起飞。此条没有吃饱后的条件。需位置、成长阶段、禁空状态、飞行等级及此前是否使用龙击长空。 |
| [#408](https://github.com/PorkChop-ZLG/BeLoong/issues/408) | 2026-10-24 | 以太龙娘偏在碰撞箱后方 | 现有动画和形态同步调整未证明模型根节点已与碰撞箱对齐。需显示碰撞箱的侧视图，分别比较站立和移动、不同成长阶段。 |
| [#344](https://github.com/PorkChop-ZLG/BeLoong/issues/344) | 2026-10-19 | 霜冻傀儡无法触发 | 需分清神殿首次激活、击杀进度、重生笼三种触发。任务读玩家击杀进度，重生笼配置需冰冻之眼。两者都不能证明首次唤醒正常。 |
| [#328](https://github.com/PorkChop-ZLG/BeLoong/issues/328) | 2026-10-18 | 始祖龙鳞、始祖之力使用后无效 | 脚本先扣物品再静默执行函数，未检查成功。龙鳞作用于四件已穿盔甲与副手，始祖之力添加两项被动。需用对槽位，并核对使用前后技能和服务端日志。 |
| [#187](https://github.com/PorkChop-ZLG/BeLoong/issues/187) | 2026-10-10 | 潜行离开冰火龙后玩家模型消失 | 当前有冰火联动和 DSRO，未见能证明下坐骑后一定恢复显示的证据。需区分仅自己不可见、他人也不可见、切换视角后恢复与否。 |
| [#156](https://github.com/PorkChop-ZLG/BeLoong/issues/156) | 2026-10-09 | 局域网无法连接 | 当前已替换为 LAN Server Properties，旧现象缺开服端与加入端错误。先区分搜索不到、直连失败和握手断开。与 [#570](https://github.com/PorkChop-ZLG/BeLoong/issues/570) 成功进入后丢档分开。 |
| [#146](https://github.com/PorkChop-ZLG/BeLoong/issues/146) | 2026-10-09 | 主线打不过“电机小子” | 称呼无法唯一对应实体。需任务标题、实体 ID 或截图及当时的阶段装备。暂不并入某个具体 Boss 的平衡问题。 |
| [#114](https://github.com/PorkChop-ZLG/BeLoong/issues/114) | 2026-10-07 | 施法时死亡，复活后持续施法 | MagicData.cancelCastingOnDeath 已调用 stopCasting。原反馈涉及复活后客户端仍卡住，需分辨继续扣蓝、持续伤害和仅有动画音效。 |
| [#113](https://github.com/PorkChop-ZLG/BeLoong/issues/113) | 2026-10-07 | 施法时模型或特效遮挡屏幕 | 开发分支有吐息粒子与距离调整，未见可据以确认所有技能都不挡视野的改动。需具体技能、龙种、视角、成长阶段和画面。 |
| [#107](https://github.com/PorkChop-ZLG/BeLoong/issues/107) | 2026-10-06 | 补充饥饿值后仍不能飞 | 饥饿门槛配置为 4，另有飞行等级、禁空和技能状态。缺补食后的实际数值、地点和效果列表。与 [#426](https://github.com/PorkChop-ZLG/BeLoong/issues/426) 同症状，未证明同因。 |
| [#38](https://github.com/PorkChop-ZLG/BeLoong/issues/38) | 2026-10-04 | 提前击杀死者之王导致后续卡住 | 普通与不祥版本分别记录进度，FTB 任务可读已有完成记录。若进度已记，单纯提前击杀应能补认。需核实变种、击杀距离、前置任务和是否拿到后续钥匙。 |

### 部分回应（17）

| Issue | 提交日期 | 反馈 | 依据与处理意见 |
|---|---|---|---|
| [#680](https://github.com/PorkChop-ZLG/BeLoong/issues/680) | 2026-12-16 | 以太龙落地惩罚和食物 ID | 三种食物由 KubeJS 补注册，有配方、食谱和恢复值。“附属里没有”属实，但整合包里存在。龙宫外落地仍会消耗储备，另有三种状态豁免。保留前期难度和引导问题。 |
| [#655](https://github.com/PorkChop-ZLG/BeLoong/issues/655) | 2026-12-07 | 更多化形、龙男、剧情、特效和任务 | 同一作者重发 [#650](https://github.com/PorkChop-ZLG/BeLoong/issues/650)。现已加末影龙娘、重做序章并扩充任务，龙男与特效诉求仍独立。合并前保留这两点。 |
| [#650](https://github.com/PorkChop-ZLG/BeLoong/issues/650) | 2026-12-06 | 苔原龙娘持物悬空及更多内容 | 动画修复报告明确写双手挂点未动。总体动画优化不能证明持物已对齐。保留为主条，补皮肤、动作、左右手、物品 ID 和侧面截图。 |
| [#512](https://github.com/PorkChop-ZLG/BeLoong/issues/512) | 2026-11-06 | 龙宫、回血、装备、以太龙和 Boss 曲线 | 六项详见下文。已有灵愈、装备改版、序章和数值调整。章节回宫、后期提升和特定 Boss 实战难度仍需独立判断。 |
| [#479](https://github.com/PorkChop-ZLG/BeLoong/issues/479) | 2026-11-01 | 化形少，希望兼容 YSM | 目前可化形的主龙有以太、苔原、星辰。YSM 模组默认禁用，移植模型和运行时接入 YSM 是两项能力。保留兼容需求。 |
| [#477](https://github.com/PorkChop-ZLG/BeLoong/issues/477) | 2026-10-31 | 完善装备和饰品引导 | 已有武器、盔甲和饰品收集章节，并有图鉴奖励。若诉求是每阶段推荐搭配，收集清单只能解决一部分。 |
| [#474](https://github.com/PorkChop-ZLG/BeLoong/issues/474) | 2026-10-31 | 成长抵消禁魔、诅咒、Boss 机制和更高阶段 | 已有飞行等级及太阳祝福破冥界骑士护盾等特定解法。未见随等级普遍解除禁魔、跳过无敌或始祖以上晋升。龙娘和悚域性能也不能统一判定。 |
| [#319](https://github.com/PorkChop-ZLG/BeLoong/issues/319) | 2026-10-17 | 加强铁魔法和优化服务端 | 卷轴商店、武器法强和部分实体性能均有调整。未给具体法术、玩家数、区块或耗时数据，不能判定战力或服务端卡顿已达预期。 |
| [#279](https://github.com/PorkChop-ZLG/BeLoong/issues/279) | 2026-10-14 | 章节回龙宫和误杀末后恢复 | 序章和私人 NPC 已重做，核心有分身生成逻辑。未见每章固定回宫或任务书自助复活入口。误杀后能否恢复到原剧情节点需单独验证。 |
| [#251](https://github.com/PorkChop-ZLG/BeLoong/issues/251) | 2026-10-12 | 龙娘帧率、王国性能、近战与模型动作 | GPU 渲染、青龙动画、结构和武器已调整。针对王国的帧率、巨龙近战手感未验证。分龙种近战、越肩头身分控、建材引导仍可单独立项。 |
| [#186](https://github.com/PorkChop-ZLG/BeLoong/issues/186) | 2026-10-10 | 装备耐久过低 | 存在始祖龙鳞的不可破坏路径，且盔甲已重新平衡。但加生命不等于提升耐久，不能说明前中期易损已解决。关联 [#328](https://github.com/PorkChop-ZLG/BeLoong/issues/328)。 |
| [#180](https://github.com/PorkChop-ZLG/BeLoong/issues/180) | 2026-10-10 | 装饰建材、预制巢穴和特色群系 | 当前木材商店 76 项、建材商店 165 项，包内有起步小屋和庭院生成脚本。未见指定的财宝龙巢基座。现有数量不能证明玩家想要的装饰种类已覆盖。 |
| [#174](https://github.com/PorkChop-ZLG/BeLoong/issues/174) | 2026-10-10 | Boss 战别完全禁飞 | 现按成长飞行等级与结构禁空等级结算，击败后有同类结构解除机制。未采用所提的 20 格范围、5 格限高与超高惩罚。 |
| [#173](https://github.com/PorkChop-ZLG/BeLoong/issues/173) | 2026-10-10 | 增加主世界 NPC 和龙族魔法玩法 | 灵愈、斩杀与魔源跨脉学习已扩展技能。新增龙宫 NPC 没有覆盖主世界 NPC 分布的要求。 |
| [#124](https://github.com/PorkChop-ZLG/BeLoong/issues/124) | 2026-10-07 | Boss 顺序、禁空和引导 | 第六章重排、首领图鉴改为奖杯，任务有飞行等级说明。具体误导点仍需任务名，另见 [#164](https://github.com/PorkChop-ZLG/BeLoong/issues/164) 的明确文本矛盾。 |
| [#117](https://github.com/PorkChop-ZLG/BeLoong/issues/117) | 2026-10-07 | 圣辉模板复制缺火把花种子 | 复制模板仍需种子。包内可用 8 朵火把花围 1 根火把换 8 粒种子。已有转化路径，初次找花的门槛仍在。 |
| [#110](https://github.com/PorkChop-ZLG/BeLoong/issues/110) | 2026-10-07 | 频繁崩溃及意见反馈不能粘贴 | General Feedback 1.0.3 的 Textarea 已有粘贴快捷键、剪贴板读取和文本处理。客户端崩溃无日志，不能拿其他已修崩溃对号入座。 |

### 建议（14）

| Issue | 提交日期 | 反馈 | 依据与处理意见 |
|---|---|---|---|
| [#702](https://github.com/PorkChop-ZLG/BeLoong/issues/702) | 2026-12-26 | 主菜单悬停声太响 | 当前主菜单仍使用 xylobone.ogg 和 hat.ogg，分属不同按钮。适合按按钮组试听并决定是否换声或降音量。 |
| [#588](https://github.com/PorkChop-ZLG/BeLoong/issues/588) | 2026-11-21 | 增加一键回收 | 有龙宫收购、饰品收购和定时补库存，未见跨物品一键出售入口。与 [#169](https://github.com/PorkChop-ZLG/BeLoong/issues/169) 的库存问题分开。 |
| [#505](https://github.com/PorkChop-ZLG/BeLoong/issues/505) | 2026-11-05 | 领地保护仅限自己选择的生物 | 同作者明确补充 [#504](https://github.com/PorkChop-ZLG/BeLoong/issues/504)。作为权限设计建议合并记录。应区分允许主人用号角收回和对任意陌生人放开实体交互。 |
| [#491](https://github.com/PorkChop-ZLG/BeLoong/issues/491) | 2026-11-02 | 附魔共存、用鞘翅起飞并改善重锤手感 | 任务仍教 G 键飞行，且注明龙族不能正常装备鞘翅。未见按建议赠送并绑定飞行，附魔兼容与重锤操作可分别评估。 |
| [#475](https://github.com/PorkChop-ZLG/BeLoong/issues/475) | 2026-10-31 | 所有龙都能化龙娘 | 与 [#370](https://github.com/PorkChop-ZLG/BeLoong/issues/370) 的目标相同，建议并入 [#370](https://github.com/PorkChop-ZLG/BeLoong/issues/370)。目前只有三条主龙化形路径。 |
| [#370](https://github.com/PorkChop-ZLG/BeLoong/issues/370) | 2026-10-21 | 全龙种可化形 | 保留为全覆盖需求主条，合并 [#475](https://github.com/PorkChop-ZLG/BeLoong/issues/475)。[#479](https://github.com/PorkChop-ZLG/BeLoong/issues/479) 另有 YSM 兼容诉求。 |
| [#199](https://github.com/PorkChop-ZLG/BeLoong/issues/199) | 2026-10-11 | 与龙宫两位 NPC 切磋 | 序章存在演武场试炼，但未见与两名剧情角色对练的独立剧情。与 [#279](https://github.com/PorkChop-ZLG/BeLoong/issues/279)、[#512](https://github.com/PorkChop-ZLG/BeLoong/issues/512) 的回宫需求相关。 |
| [#195](https://github.com/PorkChop-ZLG/BeLoong/issues/195) | 2026-10-11 | 龙击长空命中后改成五秒冷却 | 当前 AirStrikeEffect 在成功造成伤害后收翼并同步。玩家希望改成冷却，属于技能设计取舍。可作为排查 [#426](https://github.com/PorkChop-ZLG/BeLoong/issues/426) 的一项条件。 |
| [#182](https://github.com/PorkChop-ZLG/BeLoong/issues/182) | 2026-10-10 | 野生龙、野生龙娘及繁育变种 | 唯一一条评论已明确反对引入龙之生存野生龙。建议按不采纳方向归档该部分。其他模组有野生龙，不能替代玩家所说的同体系内容。 |
| [#175](https://github.com/PorkChop-ZLG/BeLoong/issues/175) | 2026-10-10 | 给各属性魔源增加合成配方 | 核对到十种魔源在商店出售，图鉴有自选奖励。龙锻炉会消耗魔源制作龙心，未见其作为产物的成套配方。 |
| [#152](https://github.com/PorkChop-ZLG/BeLoong/issues/152) | 2026-10-09 | 添加龙之生存原生结构探索任务 | 安装版可见猎人城堡、龙骨及宝藏结构。未在主线查到围绕这些结构 ID 的完整引导链。冰火龙巢等其他模组任务不能直接算覆盖。 |
| [#41](https://github.com/PorkChop-ZLG/BeLoong/issues/41) | 2026-10-04 | 希望双击空格飞行 | 当前教学仍以 G 键开关飞行为准，未见默认双击空格入口。与 [#491](https://github.com/PorkChop-ZLG/BeLoong/issues/491) 的鞘翅前置方案不同。 |
| [#24](https://github.com/PorkChop-ZLG/BeLoong/issues/24) | 2026-10-02 | 把龙魂转为随从 | 当前龙魂有存储、还原和展示功能，未见按玩家存储数据生成可战斗随从的入口。与 [#619](https://github.com/PorkChop-ZLG/BeLoong/issues/619) 的死亡保留诉求分开。 |
| [#16](https://github.com/PorkChop-ZLG/BeLoong/issues/16) | 2026-10-01 | 用下界之心维持永久龙之信标 | 当前信标配方用扭曲星心和激活物，效果表按时长与经验配置。未见所提永久联动。“下界之心”名称不能唯一定位物品，需先确认 ID。 |

### 非故障（3）

| Issue | 提交日期 | 反馈 | 依据与处理意见 |
|---|---|---|---|
| [#139](https://github.com/PorkChop-ZLG/BeLoong/issues/139) | 2026-10-08 | 菜单 Logo 鸣谢入口备忘 | 原文明确仅记录旧入口。当前菜单布局有改版，不把这条当成新版入口可用性证明。 |
| [#118](https://github.com/PorkChop-ZLG/BeLoong/issues/118) | 2026-10-07 | 补充火把花获取提示 | 与 [#117](https://github.com/PorkChop-ZLG/BeLoong/issues/117) 同作者，提供清真寺木桶的旧版线索。没有核实当前该结构的稳定产出，作为补充保留即可。 |
| [#64](https://github.com/PorkChop-ZLG/BeLoong/issues/64) | 2026-10-05 | 回归玩家好评 | 无故障或具体功能要求，可作玩家评价归档。 |

## 核查索引

- 任务依据包括[序章](../../config/ftbquests/quests/chapters/loong_palace.snbt)、[悚域](../../config/ftbquests/quests/chapters/dreadland.snbt)、[天灾](../../config/ftbquests/quests/chapters/disaster.snbt)、[盔甲图鉴](../../config/ftbquests/quests/chapters/armor_collect.snbt)、[武器图鉴](../../config/ftbquests/quests/chapters/weapons_collect.snbt)和[饰品收集](../../config/ftbquests/quests/chapters/curios_collection.snbt)。
- 操作与环境依据包括[龙之生存服务端设置](../../config/dragonsurvival-server.toml)、[渲染模式](../../config/dsbr-optimizer-client.toml)、[配方书设置](../../config/nerb/general.yaml)、[菜单布局](../../config/fancymenu/customization/beloong.txt)和[翼麒麟设置](../../config/wing_kirin-server.toml)。
- 资源与道具依据包括[火把花转化](../../kubejs/server_scripts/recipe/minecraft/recipe.js)、[龙锻炉](../../kubejs/server_scripts/recipe/iceandfire/dragonforge.js)、[信标效果](../../kubejs/data/dragonsurvival/data_maps/dragonsurvival/dragon_species/dragon_beacon_data.json)、[始祖之力函数](../../kubejs/data/beloong/function/progenitor_dragon_power.mcfunction)和[始祖龙鳞函数](../../kubejs/data/beloong/function/progenitor_dragon_scale.mcfunction)。
- 模组版本以本机 mods 为准，重点核对化龙核心 1.1.9、Dragon Survival 2.0.78、DSRO 0.2.5、冰焰龙 1.9.0、翼麒麟 3.3.5、ViScriptShop 1.2.5fix、FTB Quests 2101.1.39、FTB Chunks 2101.1.24、General Feedback 1.0.3 及 Boss Respawner 0.2.0。报告中“未见”限定在对应配置、脚本、资源或实现路径，不能排除其他模组事件和私人服务器覆盖。
