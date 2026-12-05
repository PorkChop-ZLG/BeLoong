# Changelog

本文件汇总了『化龍 / BeLoong』的版本更新记录。
格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，并保留本项目日志的特色分区（内容改动 / 龙族改动 / 模组改动 / BUG 修复）。
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)；各版本原始日志位于 `docs/` 目录。

> 说明：版本日期依据 git 提交记录整理；原日志中的“见附录”指 `docs/` 下对应的设计文档或数值表，本文件不再重复展开。

## [TODO]
- 修复铁魔法连招中的地火斩
- 重新调整传奇怪物、灾变Boss的数值并且更新图鉴
- 重新平衡武器的数值，新增武器图鉴
- 重新平衡护甲的数值，新增护甲图鉴
- 星辰龙数值检查和重新调整
- 【重点】删除新手教程龙，使用原版以太龙，这是一种变相的加强
- 【重点】新增星辰龙化形：末影龙娘！
- 【重点】新手教程流程全覆盖CG和剧情
- 【重点】全新的GalGame和化形玩法
- 【重点】优化商店，添加商店NPC，新增商店刷新机制，增加更多商品
- 优化任务奖励，击败BOSS奖励掉落物
- 禁空系统调整，根据主线，击败对应BOSS后解除禁空和挖掘疲劳
- 地黄龙技能和模型优化，上传cf
- 以太龙动画修复，其他龙和龙娘模型动画优化
- 优化Fancymenu背景，使用动态背景
- 重做音乐包
- 加入新的最终BOSS 神明吞噬者
- 加入酒狐骑玩家龙的模组
- 为所有生物添加龙心掉落

> 这是计划更新的内容，当备忘录用，不代表最终会上线

## [Unreleased]

### 内容改动
- 更新 NeoForge 加载器到 21.1.267 版本
- 大幅度优化NPC系统在多人游戏下的表现，现在每个玩家都有独立的NPC
- 移植Minecraft原版26.3的所有新内容，包括坐垫、硫方怪、长矛、鹦鹉螺、展示架、铜傀儡等
- 新增武器图鉴，并统一重做武器数值与手持属性
- 新增卷轴商店，出售止心术、深渊庇护以外的全部卷轴
- 商店更新：收购魔源与始祖龙心，新增石砖、平滑石砖出售
- 尼德兰难度大幅度降低，新增袭击者飞艇，战利品更加丰富，刃枪改为猎人掉落
- 禁飞改为击败对应 Boss 后解除
- 新增沉重核心保底：首次开启不祥宝库必定获得
- 通用Boss重生笼正式版发布：现在会在Boss出生点生成重生笼，并且jade显示复活Boss和所需物品
- 三艘天际战舰自然生成暗夜巫妖，暗夜巫妖死后掉落物会悬浮，死后可用Boss重生笼复活
- 祸乱鬼魅的四个Boss脱战后不再回血
- 传奇怪物不再免疫弹射物
- 灾变Boss数值重新平衡
- 优化主菜单与意见反馈入口
- 替换联机模组以提升联机稳定性
- 移除ATi结构以优化性能
- 龙宫化龙池新增水下呼吸效果，防止淹死
- 新增越南语支持

### 龙族改动

#### 通用
- 禁空机制调整：所有龙初始飞行等级为 1，对应阶段的结构禁空改为无法悬停，并新增挖掘疲劳设定
- 龙现在可以使用三叉戟

#### 星辰龙
- 主动技能与成长阶段按化龙数值重排，主动技能统一为 6 级
- 技能数值按旧版备份修正，并新增星光标记
- 所有技能关闭方块破坏
- 新增星光维度规则：龙宫冻结、暮色缓慢回升、永恒星光满值

#### 以太龙
- 额外提供 1 级飞行等级，可在大部分结构内飞行

### 模组改动

#### 新增模组
- [结构罗盘] ExplorersCompass
- [自然罗盘] NaturesCompass
- [自定义局域网联机] lanserverproperties

#### 移除模组
- [结构罗盘强化版] Explorer's Compass Enhance
- 【结构】ATi Structures Vanilla
- [更高级联机设置] mcwifipnp
- [物理音效] sound-physics-remastered
- [多态合成] polymorph

#### 更新模组
- [冰火传说社区版] IceAndFireCE
- [传奇怪物] legendary_monsters
- [龙之生存：星辰龙] star_dragon
- [龙之生存：机械龙] annihilator_type_a
- [方块小镇] yuushya
- [我们走过的生物群系] Oh-The-Biomes-Weve-Gone
- [原版移植] VanillaBackport
- [通用Boss重生笼] boss_respawner
- [通用意见反馈] generalfeedback
- [商店] ViScriptShop
- [花哨菜单] fancymenu
- [对话框] chatbox
- [越肩视角重置版] ShoulderSurfing
- [拾光定影] exposure
- [输入法冲突修复] IMBlocker
- [万用皮肤补丁] CustomSkinLoader
- [现代化修复] modernfix
- [救救我的答辩网络] smsn
- [血条显示] HealthBars
- [JEI药水效果] jeed
- [JEI生物繁殖] justenoughbreeding
- [暮色风味乐事] twilightdelight
- [无题鸭] untitledduckmod
- [铁魔法：言出法随] voicecastaddon
- beloong
- 【前置】Platform
- 【前置】PuzzlesLib
- 【前置】collective
- 【前置】Corgilib
- 【前置】Oh-The-Trees-Youll-Grow
- 【优化】rhenium

### BUG 修复
- 修复了结构罗盘搜索不到结构、搜索暮色卡死的问题（换回旧版结构罗盘与自然罗盘）
- 修复了NPC可以被Carryon搬运、被传送门传送、拴绳牵引等方式移动的问题
- 修复了终极傀儡破坏试炼刷怪笼与战利品箱的问题
- 修复了鸿蒙方舟与狂星之怒伤害颠倒的问题
- 修复了化形后法力值不同步、部分化形动画有误的问题
- 修复了祸乱鬼魅Boss被铁魔法霜噬法术击败后导致假死的问题
- 修复了苔原龙雪怪任务无法完成、森林龙残留抓人草任务
- 修复了方块小镇导致的偶现的无法挖掘方块的问题
- 修复了Mowzie的生物中山魈、山魁生成导致的严重性能问题
- 修复了意见反馈可提交空内容、对话框的权限漏洞、原版移植导致的level.dat嵌套等模组自身问题
- 修复了悬赏追猎会在主世界以外的维度生成猎人的问题
- 修复了永恒星光极光天气下在诅咒花园附近天空渲染异常的问题
- 修复了部分配方冲突的问题
- 修复了Discord链接失效的问题

---

## [1.4] - 2026-10-01

> 本版本汇总了 1.3.2 之后的主要改动，但不是完整改动。需要结合测试版的更新日志一起看

### 内容改动
- 全新的NPC对话系统，新增NPC 地黄龙「帝」与末影龙娘「末」。拥有独立模型、对话界面与CG演出，并且龙娘会一步步引导你前去化龙
- 原创主城维度【龙宫】，固定地图，建筑宏伟，风景瑰丽，所有龙在龙宫免疫诅咒效果
- 全新的【新手教程】，位于龙宫，超级详细的教学文本，一步步教会你怎么上手化龙整合包
- 全新的【商店系统】，可以用虚拟货币购买龙心、武器、道具、建材、木材、饰品，并且高价收购BOSS和生物掉落物
- 全新的原创维度【悚域】，集齐冰、火、雷三把钥匙，合成悚域钥匙，从主世界的悚陵开启传送门进入
- 全新的原创维度【天灾】，完全由BWG的生物群系构成，相当于主世界的平行世界，但是风景更加秀丽
- 将【传奇怪物】里的所有BOSS和生物全部迁移到悚域，从而降低原版维度的结构密度。调整BOSS数值，移除限伤
- 将【地牢浮现之时】【灾变】【逆卡巴拉】的结构全部迁移到天灾维度，大幅度降低主世界卡顿，并且BOSS挑战更加集中，BOSS rush 流程更长
- 全新第五章主线【冰火悚域】，挑战传奇怪物，收集属于你的魔源，合成专属龙心，进化为始祖龙
- 全新第六章主线【天灾灭世】，集齐12颗灾变和逆卡巴拉的眼珠子，激活天灾传送门，挑战悬浮在天上的灾变结构，最终直面三个逆卡巴拉BOSS
- 原创结构【尼德兰】新增地底部分，并且彻底重做，难度极高，奖励极其丰富，适合搜打撤，作为第一章主线的最终挑战
- 【Mowzie的生物】深度魔改，重锤可以直接伤害钢铁守护者，通臂大师的跑酷反作弊系统弱化
- 第一章主线【龙之生存】彻底重写，完全线性流程，一步步探索这个世界的真相
- 第二章主线【炼狱终焉】彻底重写，融合下界和末地两个维度，线性流程，奖励更丰富。移植【祸乱鬼魅】的四个BOSS到末地，集齐四个BOSS掉落物，合成升腾台座，复活末影龙
- 原创模组【通用BOSS重生笼】，大部分BOSS被击败后，可以使用对应的物品复活
- 原创模组【传送锚点】，会在各种结构中自然生成，可以在Xaero的地图上显示，激活后可以直接传送
- 替换【结构罗盘】为更高级的版本，合并【自然罗盘】的功能，并且可以直接渲染对应结构的外观
- 新增【通用意见反馈】，可以在ESC菜单点击，直接反馈BUG或者建议
- 重做并美化整合包的主菜单，并新增原版菜单切换按钮

### 龙族改动

#### 通用
- 龙族成长阶段重做，各种龙心提供的成长时间调整，高阶龙可以用低阶龙心，但是效果削弱
- 大幅度优化龙的飞行手感，滑翔时不再受到重力影响，并且可以开启滚筒飞行，体验沉浸式飞行
- 所有龙新增成长的魔力值和魔力恢复速度
- 龙的普通攻击伤害提高
- 调整龙的物品限制，不再能使用盾
- 从龙统一调整为四阶段，满级只有500血

#### 以太龙
- 新增龙卷风技能
- 诅咒效果弱化，在龙宫不再受到惩罚

#### 机械龙
- 解锁条件调整，并新增魔源

### 模组改动

#### 新增模组
- [通用Boss重生笼] boss_respawner
- [结构罗盘强化版] Explorer's Compass Enhance
- [通用意见反馈] generalfeedback
- [简易战利品查看器] simplelootviewer
- [救救我的答辩网络] smsn

#### 移除模组
- [高级战利品信息显示] AdvancedLootInfo
- [屠宰工艺] butchercraft
- [实体模型特性] entity_model_features
- [实体纹理特性] entity_texture_features
- [宁静灌丛] SereneShrubbery
- [结构罗盘] ExplorersCompass
- [自然罗盘] NaturesCompass
- [钠：动态光源] sodiumdynamiclights
- [钠：树叶剔除] sodiumleafculling

#### 更新模组
- [龙之生存] DragonSurvival
- [奇异饰品] artifacts
- [冰火传说社区版] iceandfire
- [灾变] Cataclysm
- [传奇怪物] legendary_monsters
- [超越维度] beyonddimensions
- [永恒星光] eternalstarlight
- [炽海生机] netherdepthsupgrade
- [无题鸭] untitledduckmod
- [战利品箱子] lootr
- [传送石碑] waystones
- [建筑棒] ConstructionSticks
- [精妙核心] sophisticatedcore
- [精妙背包] sophisticatedbackpacks
- [现代化的修复] modernfix
- [花哨菜单] fancymenu
- [可视化工作台] VisualWorkbench
- [简单的语音聊天] voicechat
- [网络音乐机] netmusic
- [通用拼音搜索] jecharacters
- [输入法冲突修复] IMBlocker
- [酒狐的魔法书] winefoxs_spellbooks
- [商店] ViScriptShop
- [钠] sodium
- [钠：光影] iris
- [钠：氯化物] chloride
- [钠：视频界面] reeses-sodium-options
- [JEI物品管理器] jei
- [JEI药水效果] jeed
- [火把大师] torchmaster
- [幻灯片] SlideShow
- [龙之生存：星辰龙] star_dragon
- [龙之生存：滚筒飞行] dragon_barrel_roll
- [龙之生存：夜煞] ds_night_striker_addon
- [龙之生存：机械龙] annihilator_type_a
- [龙之生存：以太龙] ds_aether_addon
- [龙之生存：翼麒麟] wing_kirin
- [龙之生存：晶咒龙] crystcursed_dragon
- 【魔改】kubejs
- 【魔改】incontrol
- 【前置】YungsApi
- 【前置】geckolib
- 【前置】ldlib2
- 【前置】lithostitched
- 【前置】balm
- 【前置】collective
- 【前置】cupboard
- 【优化】alltheleaks
- 【优化】fastpaintings
- 【优化】gnetum
- 【优化】immersive_optimization

### BUG 修复
- 修复飞行相关BUG
- 修复传奇怪物的血条BUG
- 修复商店可以无限购买的BUG

---

## [1.3.5] - 2026-08-31

> 现已支持旧版本存档升级！

### 内容改动
- 更新 NeoForge 加载器到 21.1.248 版本
- 新增两条从龙，分别是 驯龙高手：夜煞、机械龙：湮灭型A，
- 新增“猛龙之居”模组，超多新的龙等你来发现
- 新增“原版移植”模组，包含苍白花园、快乐恶魂、硫磺怪、落叶堆等内容
- 新增商店模组，但是还没有写任何内容，未来再更新
- 原创模组[传送锚点]，可以在Xaero地图上直接找到野外结构，并且可以直接在地图上传送
- 新增 YUNG 下界要塞、末地岛屿、要塞优化，删除了Stellarity数据包，末地翻新了
- 第二章主线【炼狱终焉】和第五章主线【冰火悚域】初步完成，全新的线性任务写法，提供更明确的指引
- 彻底重置了饰品栏位，排版更为优雅，而且可以佩戴10个戒指了
- 删除魔宠模组及相关任务，删了星界龙的成长之路任务
- 将祸乱鬼魅的四个Boss都迁移到了末地，优化下界和末地的结构，现在不再会重叠了
- 将传奇怪物的所有结构和Boss搬迁至悚域，大幅度强化了传奇怪物的数值，删除了伤害限制
- 更新大量汉化与翻译

### 龙族改动

#### 夜煞
- 来自驯龙高手的无牙仔！拥有独立模型，获得村庄英雄成就后解锁

#### 湮灭型A
- 充满未来科技风的机械龙，拥有强大的输出火力，但是会随机出故障，探索机械巢穴后解锁

#### 星辰龙
- 更新至 2.0.2，修复龙宫破坏BUG和其他BUG
- 新增了几个技能，详细见星辰龙模组的更新日志

#### 冰焰龙
- 更新至 1.6.0，详细见冰焰龙模组的更新日志

#### 以太龙
- 修复一个小BUG

### 模组改动

#### 新增模组
- [原版移植] VanillaBackport
- [商店] ViScriptShop
- [YUNG的下界要塞优化] YungsBetterNetherFortresses
- [YUNG的末地岛屿优化] YungsBetterEndIsland
- [YUNG的要塞优化] YungsBetterStrongholds
- [猛龙之居] wyrmroost
- [龙之生存：夜煞] ds_night_striker_addon
- [龙之生存：湮灭型A] annihilator_type_a
- [高级战利品信息显示] AdvancedLootInfo
- [传送锚点] teleportwaypoint
- 【前置】Platform
- 【前置】ldlib2

#### 移除模组
- [Alshanex的魔宠] alshanex_familiars
- [快乐恶魂重置版] happy_ghast_legacy
- [落叶] fallingleaves
- [简易战利品查看器] simplelootviewer
- 【前置】familiarslib

#### 更新模组
- [FTB任务] ftb-quests
- [FTB区块] ftb-chunks
- [FTB基础] ftb-essentials
- [Iron的法术与魔法书] irons_spellbooks
- [JEI物品管理器] jei
- [JEI生物繁殖] justenoughbreeding
- [传奇怪物] legendary_monsters
- [传送石碑] waystones
- [农夫乐事] FarmersDelight
- [冰火传说社区版] iceandfire
- [冰火传说：悚域] iceandfire_dreadland
- [奇异饰品] artifacts
- [建筑棒] ConstructionSticks
- [战利品箱子] lootr
- [拾光定影：拍立得] exposure_polaroid
- [旋律魔法] melodymagic
- [永恒星光] eternalstarlight
- [炽海生机] netherdepthsupgrade
- [玉] Jade
- [现代化修复] modernfix
- [精妙核心] sophisticatedcore
- [精妙背包] sophisticatedbackpacks
- [自定义游戏加载界面] drippyloadingscreen
- [花哨菜单] fancymenu
- [超越维度] beyonddimensions
- [通用拼音搜索] jecharacters
- [附魔描述] enchdesc
- [黑暗二重身] darkdoppelganger
- [龙之生存] DragonSurvival
- [龙之生存：冰焰龙] frostfire_dragon
- [龙之生存：星辰龙] star_dragon
- [龙之生存：滚筒飞行] dragon_barrel_roll
- [化龙核心] beloong
- 【魔改】incontrol
- 【前置】balm
- 【前置】ftb-library
- 【前置】ftb-xmod-compat
- 【前置】gtbcs_spell_lib
- 【前置】lithostitched
- 【前置】uranus

### BUG 修复
- 修复新手教程可能卡关的BUG
- 修复传送石碑崩溃BUG
- 修复星辰龙的龙宫破坏BUG
- 修复以太龙的一个小BUG
- 修复了一些模组残留和报错

---

## [1.3.4] - 2026-07-31

> 待补充：1.3.4（含 1.3.4-hotfix）更新内容暂未整理。

---

## [1.3.3] - 2026-06-12

> 待补充：1.3.3（含 1.3.3.1 ~ 1.3.3.3）更新内容暂未整理。

---

## [1.3.2-fix] - 2026-04-05

> 注意：1.3.2-fix 不兼容 1.3.2 的服务端！

### 内容改动
- F键扫荡只能在箱子类的容器上使用
- 添加奥术源质的合成配方，可以由远古龙尘或星尘合成
- 弑龙者之刃的龙技能增伤削弱至50%
- 补充永猎通缉附魔效果的说明
- 增强星辰龙的部分技能数值，补充龙魂图标

### 模组改动

#### 更新模组
- [F键扫荡] f sweep
- [龙之生存：星辰龙] star dragon
- [深暗之园] The Undergarden
- [附魔灌注台] Enchanting Infuser
- [超越维度] Beyond Dimensions
- [苹果皮] Apple Skin
- [简单的语音聊天] voice chat
- [交易刷新] trade refresh
- [越肩视角重置版] ShoulderSurfing

### BUG 修复
- 修复了一个物品复制的严重BUG
- 修复了F键扫荡按钮出现在不该出现的位置的BUG
- 修复了泰拉饰品降低右键点击延迟的配饰不生效的BUG
- 修复热泉石剑和永冻石剑升级后反而数值降低的BUG

---

## [1.3.2] - 2026-03-30

### 内容改动
- 大幅度优化了帧数，大幅度减少内存占用
- 彻底禁用了原版的绿色配方书，以提高游戏性能
- 言出法随默认按键改为【T】，与法术轮盘的键位一致
- 言出法随可以按【;】键快速打开配置界面（L右边的键）
- 超越维度支持一个玩家拥有多个维度网络，按【U】设置
- 打开容器按【F】键可以一键存入维度网络或精妙背包
- 泰拉BOSS召唤物可以合成远古龙心
- 补全深暗之园模组的汉化
- 完善深暗之园的泰拉BOSS攻略
- 完善超越维度的任务指引
- 添加车万女仆魂符的合成配方
- 系统商店新增龙之生存专属附魔书
- 始祖龙珠加强，额外提供3个魔法书的饰品栏
- 将更多泰拉生物迁移到末地外岛，从而丰富末地的生态
- 为部分武器和道具添加花里胡哨的提示框，以增强视觉体验
- 黑暗二重身施展的止心术替换为强效治疗，以降低难度
- 删除了创建存档时的数据包和试验性选项的按钮，防止某些模组数据包导致整合包出现问题
- 更新了加载界面的封面，新增以太龙娘和苔原龙娘的封面

### 龙族改动
- 回调经验值转化龙魔法，但是比例改为100:1
- 重新绘制了“始祖之力”和“始祖庇护”的贴图
- 优化了龙族的饮食结构，删除了部分无用的联动
- 所有类型的佳肴都能随时食用

#### 以太龙（青龙）
- “台风”的法力值消耗由固定1点改为每级增加1点
- 新增以太龙的佳肴，使用后获得临时的无限魔力

#### 晶咒龙
- 适配了龙之信标的效果

#### 翼麒麟
- 适配了龙之信标的效果
- 模组更新，见附录

#### 冰焰龙
- 适配了龙食、生命果实等食物
- 适配了龙之信标的效果
- 适配了变大变小技能
- 模组更新，见附录

#### 星辰龙
- 适配了龙食、生命果实等食物
- 适配了龙之信标的效果
- 适配了变大变小技能
- 模组更新，见附录

### 模组改动

#### 新增模组
- [F键扫荡] fsweep
- [越肩视角重置版] ShoulderSurfing（注：这是回调）
- 【优化】rhenium
- 【优化】Not Enough Recipe Book

#### 移除模组
- [Leawind的第三人称] leawind third person
- [龙之生存：第三人称兼容] leawind dragonsurvival compat
- 【优化】c2me （注：改为可选模组）

#### 更新模组
- [Alshanex的魔宠] alshanex familiars
- [铁魔法：言出法随] voice cast addon
- [龙之生存：星辰龙] star dragon
- [龙之生存：翼麒麟] Wing Kirin
- [阿卡什宝典] Akashic Tome
- [超越维度] Beyond Dimensions
- [农夫乐事] Farmers Delight
- [屠宰工艺] butchercraft
- [深暗之园] The Undergarden
- [方块建模] Yuushya Modelling
- [灾变] L_Ender's Cataclysm
- [万用皮肤补丁] CustomSkinLoader
- [简单的语音聊天] voicechat
- 【结构】ctov-3.6.3
- 【前置】Corgilib
- 【前置】cupboard-1.21-3.5

### BUG 修复
- 修复了翼麒麟统御青天进度无法达成的BUG
- 修复了部分龙种使用龙之信标效果错误的BUG
- 修复了FTB任务【龙族图鉴】无法正常完成的BUG
- 修复了FTB任务【铁魔法学院】中部分法术无法提交的BUG
- 修复了FTB任务【系统商店】里购买的行商不是行商的BUG
- 修复了用生物球捕捉魔宠后，存入维度网络无法取出的BUG
- 修复了使用/rtp和/tp等传送方式后，有概率卡崩的BUG
- 修复了第三人称施法时，无法根据准星进行锁定的BUG
- 修复了女仆使用东方秘术的召唤类法术时崩溃的BUG
- 修复了灾变废弃堡垒有概率变成冰块，导致BOSS无法生成的BUG
- 修复了使用始祖类道具有概率一次消耗多个的BUG
- 修复了额外乐事的屠夫僵尸村民材质丢失的BUG
- 修复了领主的崛起部分武器会自动挥舞的BUG
- 修复了使用始祖龙珠后恶魔之心的使用次数变为负数的BUG
- 修复了远物停载导致潜影贝农场无法正常运行的BUG
- 修复了FTB任务无法切换到英语以及英语显示有误的BUG

---

## [1.3.1] - 2026-03-19

### 内容改动
- 开启巨龙碾压的按键改为【Alt+N】，以防止误触
- 允许使用语音输入进行施法，但是需要自己配置录音
- 开局直接赠送维度网络发生器和永乐大典，不再赠送背包
- 黑暗二重身难度下调，移除深渊庇护，增加止心术
- 深暗之园BOSS战优化，使用试炼刷怪笼生成BOSS
- 新增道具“始祖龙息”，使用后习得所有铁魔法联动技能
- 修改道具“始祖龙鳞”的配方和效果，可以给副手的武器添加不可破坏
- 死后不再会生成坟墓，新增灵魂绑定附魔
- 末影龙、凋灵、死者之王、受火者BOSS加强
- mowzie的BOSS改为试炼刷怪笼生成，并且加强
- 圣辉龙铠和黯影龙铠加强，新增特殊效果
- 使用JEI全面替代EMI，兼容性更好
- 永恒星光的深银锭可以烧秘银
- 禁止合成深渊庇护、止心术等法术
- 添加远古作物种子、命名牌、鞍的配方，修复部分配方冲突
- 冶矿手套能对远古残骸和其他模组矿物生效
- 魔宠模组的生命果实可以食用，恢复大量生命值
- 女仆现在可以御剑飞行跟随玩家
- 命名牌可以在不使用铁砧的情况下重命名
- 移除骗子酒馆数据包和资源包，新增更好的末影龙资源包
- 替换女仆铁魔法联动模组，移除了女仆铁魔法饰品和结构，优化女仆使用铁魔法的表现
- 部分FTB任务优化

### 龙族改动
- 龙族的成长之路任务奖励提高，送的龙心可以直接吃到满级
- 始祖龙阶段可以食用专属龙心
- 禁止经验值转化为龙的魔力
- “始祖之力”不再获得额外血量，改为增加额外种族缺陷免疫时间
- “始祖之力”额外获得“始祖庇护”技能，残血时触发，免疫一切伤害

#### 洞穴龙
- 新增铁魔法联动技能“地火斩”“烧尽一切”
- 所有主动技能随成长阶段提高等级
- 部分技能数值调整，见附录

#### 森林龙
- 新增铁魔法联动技能“鸡尾酒”“森林之怒”
- 所有主动技能随成长阶段提高等级
- 部分技能数值调整，见附录

#### 海洋龙
- 新增铁魔法联动技能“闪电劈”“雷霆万钧”
- 所有主动技能随成长阶段提高等级
- 部分技能数值调整，见附录

#### 以太龙
- 新增铁魔法联动技能“云龙剑”“急急如律令”
- 所有主动技能随成长阶段提高等级
- 部分技能数值调整，见附录

#### 苔原龙
- 新增铁魔法联动技能“寒冰砍”“霜雪千年”
- 所有主动技能随成长阶段提高等级
- 部分技能数值调整，见附录

#### 星界龙
- 新增铁魔法联动技能“小行星”“星界连斩”
- 所有主动技能随成长阶段提高等级
- 部分技能数值调整，见附录

#### 晶咒龙
- 新增晶咒龙心，使用魔法水晶炼制而成
- 可以食用末地水晶和其他模组的水晶
- 站在永恒星光和未至之地的水晶上可以恢复魔源
- “晶咒魔法”提供魂灵法术强度和法术抗性

#### 翼麒麟
- 新增麒麟之心，使用通仙心炼制而成
- “九天之法”提供律灵法术强度和法术抗性
- 其他改动见附录

### 模组改动

#### 新增模组
- [龙之生存：冰焰龙] frostfire dragon
- [龙之生存：星辰龙] star dragon
- [铁魔法：言出法随] voicecastaddon
- [多态合成] polymorph
- [简易铁砧] EasyAnvils
- [女仆御剑] maid sword soaring
- [酒狐的魔法书] winefoxs spellbooks
- [灵魂绑定] soulbound
- [JEI物品管理器] jei
- 【优化】alltheleaks

#### 移除模组
- [爬行] crawl
- [墓志铭] epitaphs
- [信标肘击幻翼] beacon anti phantom
- [车万女仆：万法皆通] touhou little maid spell
- [EMI物品管理器] emi
- 【优化】ScalableLux

#### 更新模组
- 更新了大部分模组

### BUG 修复
- 修复了一个导致内存泄漏的BUG
- 修复了箱子无法正常合成的BUG
- 修复了维度间传送时血条异常的BUG
- 修复了冶矿手套无法生效的BUG
- 修复了潜行施法无法生效的BUG
- 修复了原版绿色青蛙不会自然生成的BUG
- 修复了击败末影龙后有时无法生成水池的BUG
- 修复了泰拉BOSS血量不正常的BUG
- 修复了女仆使用部分法术后崩溃的BUG
- 修复了查询配方点击一键转移后连接丢失的BUG
- 修复了超越维度会破坏含水方块的BUG
- 修复了龙使用吐息技能的时候没有动画的BUG
- 修复了龙息粒子有时会变成黑色的BUG
- 修复了异步粒子渲染铁魔法粒子时崩溃的BUG
- 修复了龙娘莉贝尔坐下时裙子错位的BUG
- 修复了冰火传说的龙被收回龙吟号角再放出后，附魔过的龙铠丢失的BUG

---

## [1.3] - 2026-02-16

### 内容改动
- 更新NeoForge加载器到21.1.129版本
- 略微优化内存占用
- 大幅度优化生物群系的搜索时间
- 优化模组生物群系和模组结构的兼容性
- 优化远处生物的加载逻辑，略微提高TPS
- 优化画的渲染，由实体改为方块
- 重新加入c2me，大幅度优化世界加载速度
- 重新加入TMRV，以优化EMI的搜索
- 替换第三人称视角模组，以更好地兼容龙的视角
- 灾变大量内容更新，新增大量结构和武器，移除BOSS限伤
- 铁魔法大量内容更新，现在可以和法术交易符文
- 魔宠模组大量内容更新，新增龙骑士魔宠
- 东方秘术模组大量内容更新，新武器和新法术
- 战利品箱子模组更新，饰纹陶罐、可疑沙子、物品展示框也支持独立战利品
- 黑暗二重身攻击力加强，法术攻击加强
- 小烦维的武器伤害能叠加玩家的攻击伤害
- 移除多余的血量显示模组TES
- 玉的UI改到屏幕左上角，以代替原本的血量显示，以及避免UI遮挡
- 泰拉饰品的UI改到屏幕左侧，以避免UI遮挡
- 新增伤害数字的UI显示，更直观地显示你所造成的伤害
- 新增永冻石锭，用于合成龙霜钢锭
- 新增始祖龙心，需要其他专属龙心在合金炉中炼制，提供30天成长值
- 新增始祖龙鳞，可以给身上的盔甲添加无法破坏词条
- 新增始祖之力，解锁后可获得大量属性加成
- 新增始祖龙珠，使用后扩容饰品栏到第二页
- 新增农夫乐事和永恒星光的趣味联动配方
- 暮色森林、永恒星光、深暗之园的部分武器加强
- 巨龙高塔新增深园传送门，必须通关永恒星光，才能前往深暗之园
- 恢复永恒星光传送门遗迹的生成，但是移除守门人
- 龙的成长之路任务难度大幅度降低，部分任务改为可选任务
- 冰火传说的龙巢会生成在暮色森林，龙洞生成在永恒星光
- 冰火传说的悚域传送门暂时移除，悚域尚未完成
- 苍白沼泽现在会自然生成苍白南瓜了
- 系统商店新增更多兑换
- 新增神器图鉴，最强神器天顶剑
- 为FTB任务添加英语翻译，但是该翻译仍存在有待解决的问题

### 龙族改动
- 巨龙碾压由默认开启改为默认关闭
- 巨龙碾压不再能破坏箱子等容器，但是可以破坏其他木制品和玻璃制品
- 龙族的额外护甲值改为额外护甲韧性
- 龙族的额外攻击力加强
- 始祖龙阶段能继续成长了，但是需要解锁始祖之力才能获得属性提升

#### 莉贝尔（苔原龙化形）
- 成年阶段即可化形
- 成长值调整为100~300
- 刚化形时属性与普通人一致，需要重新修炼
- 详细数值调整见附录

#### 青龙（以太龙化形）
- 成年阶段即可化形
- 成长值调整为100~300
- 刚化形时属性与普通人一致，需要重新修炼
- 详细数值调整见附录

#### 苔原龙
- 优化了“冰爆术”的视觉效果
- 其他改动见附录

#### 晶咒龙
- “晶咒连矢”改为右键射击，左右键快速射击，潜行强化近战
- “晶咒复仇”特效加强
- 大部分技能随玩家攻击力提高而提高
- 可以食用其他模组里的水晶
- 其他改动见附录

#### 翼麒麟
- 优化了“定身术”的技能效果
- 新增技能“三连箭雷”和“无所遁形”
- 大部分技能伤害加强
- 其他改动见附录

### 模组改动

#### 新增模组
- [天顶剑] zenith
- [提示框革新] tooltip overhaul
- [Leawind的第三人称] leawind_third_person
- [龙之生存：第三人称兼容] leawind dragonsurvival compat
- [EMI配方兼容] toomanyrecipeviewers
- [伤害数字显示] damage number
- [阿卡什宝典] AkashicTome
- 【优化】c2me
- 【优化】tfthreadsafetyaddon
- 【优化】biomespy
- 【优化】immersive_optimization
- 【优化】fastpaintings

#### 移除模组
- [Tslat的血量显示] TslatEntityStatus
- [越肩视角重制] Shoulder Surfing Reloaded
- [EMI额外模组兼容] extra mod integrations
- [JEI药水效果] jeed
- [JEI物品管理器] jei
- [脆弱蛛网] weaker spider webs
- 【前置】kotlin for forge
- 【前置】Almanac Lib
- 【优化】Let Me Despawn

#### 更新模组
- [龙之生存] DragonSurvival
- [龙之生存：翼麒麟] Wing Kirin
- [龙之生存：苔原龙] Tundra Dragon
- [灾变] L_Ender's Cataclysm
- [逆卡巴拉：觉醒] Qliphoth Awakening
- [Iron的法术与魔法书] irons spellbooks
- [Alshanex的魔宠] alshanex familiars
- [东方秘术] magic from the east
- [黑暗二重身] darkdoppelganger
- [未至之地] regions unexplored
- [冰火传说社区版] IceAndFireCE
- [车万女仆] touhoulittlemaid
- [墓志铭] epitaphs
- [彩虹猫之刃] meowmere
- [小烦维的物品] xfws_someitems
- [无题鸭] untitled duck
- [群青] ultramarine
- [超越维度] beyond dimensions
- [奇异饰品] artifacts
- [建筑之杖] BuildingWands
- [简单的语音聊天] voicechat
- [铁氧体磁芯] ferritecore
- [玉] Jade
- [战利品箱子] lootr
- [FTB任务] ftb-quests
- [FTB连锁] ftb-ultimine
- [精妙存储] sophisticated storage
- [精妙核心] sophisticated core
- [精妙背包] sophisticated backpacks
- 【魔改】incontrol
- 【结构】ctov
- 【结构】MoogsSoaringStructures
- 【结构】MoogsVoyagerStructures
- 【前置】balm
- 【前置】geckolib
- 【前置】fdlib
- 【前置】ftb library
- 【前置】ftb xmod compat
- 【前置】lithostitched
- 【前置】l2library
- 【前置】Oh The Trees You Will Grow

### BUG 修复
- 修复了一个导致服务端异常卡顿的BUG
- 修复了一个导致服务端崩溃的恶性BUG
- 修复了巨龙碾压能破坏箱子等容器的BUG
- 修复了森林龙使用太阳之息催熟作物时偶现的崩溃BUG
- 修复了看向龙玩家时，龙模型异常抽搐的BUG
- 修复了CTOV村庄出现浮空草的BUG
- 修复了龙之生存部分文本描述与实际效果不一致的BUG
- 修复了翼麒麟定身术定身部分生物导致游戏卡死的BUG
- 修复了晶咒龙使用晶咒雨有概率攻击到自己的BUG
- 修复了晶咒龙在维度间传送时出现异常展示实体的BUG
- 修复了始祖龙阶段使用扭曲星骨直接变回幼年龙的BUG
- 修复了在维度之间传送时血条显示异常的BUG
