# 护甲数值重做 · 六阶段基准表

> 生成日期：2026-12-16
> 状态：**方案定稿待落地**（尚未写入 `kubejs/startup_scripts/armors.js`、`config/dsiafi.json` 及 `config/ftbquests/quests/chapters/armor_collect.snbt`）
> 定位：**以「护甲值 + 护甲韧性 + 最大生命值」三项核心防御属性建立六阶段统一基准**；不改动各模组自带的法强、法力、击退抗性、套装特效等副属性，其他输出向扩展属性留待后续再议。
> 权威基线：[【龙之生存】成长阶段数值设计.md](../designs/【龙之生存】成长阶段数值设计.md)（2026-12 定稿）、[2026-10-18-weapon-damage-rebalance.md](./2026-10-18-weapon-damage-rebalance.md)。

---

## 1. 规则

### 1.1 判定与口径

- **「护甲」的判定 = `#minecraft:*_armor` / `#c:armors/*` 标签 ∪ `ArmorItem` 子类（含 `DragonSurvivalIAFIntegration` 赋予穿戴能力的 `iceandfire:dragonarmor_*` 龙形专属龙铠）**。
  - 只按 lang 扫描会漏收：冰火传说 12 色龙鳞甲（`armor_<color>_*`）、7 色海蟒潮卫甲（`tide_<color>_*`）及 `dragonarmor_*`（使用动态本地化键）。
  - 只按标签会误收/漏收：铁魔法本体及附属（东方秘术、旋律与典籍）走 `#c:armors/*` 而非 `#minecraft:*_armor`；奇异饰品 `artifacts` 与灾变 `sturdy_boots` 属饰品而非护甲；传奇怪物 `dinosaur_bone_helmet` 在源码中已注释未实装。
- **本次调整范围（三项防御基准）**：
  1. `minecraft:generic.armor`（护甲值）
  2. `minecraft:generic.armor_toughness`（装备护甲韧性）
  3. `minecraft:generic.max_health`（额外最大生命值，全套总加成 ≈ 同阶段龙血量的一半）
- **明确不改动**：
  - **Minecraft 原版全部护甲**（皮革、锁链、铁、金、钻石、下界合金、海龟壳，以及 `VanillaBackport` 移植的 `minecraft:copper_*` 铜甲）全部保留原数值，作为参照标杆；
  - **冰火传说被删除配方的铜装备**（`iceandfire:armor_copper_metal_*`）为无效物品，不参与适配；
  - **所有模组原生副属性与机制**（铁魔法最大法力 / 学派法强 / 吟唱减免 / 法术抗性、原版与模组击退抗性、永恒星光 `ESAttributes` 流星反击等、龙之生存光暗龙铠的龙魔力 / 龙魔力回复与永久附魔、冰焰龙悖焰法袍永久附魔、传奇怪物与灾变护甲主动/被动机制）全部原样保留。

### 1.2 六段基准与核心公式

整合包已安装 `AttributeFix`（[generic.armor.json](../../config/attributefix/minecraft/generic.armor.json)、[generic.armor_toughness.json](../../config/attributefix/minecraft/generic.armor_toughness.json) 上限均为 `1,000,000`），移除了原版 30 护甲 / 20 韧性的属性上限，伤害减免遵循原版 1.21.1 `CombatRules.getDamageAfterAbsorb` 公式：

$$\text{DR} = \frac{\min\!\Big(20,\ \max\!\big(0.2A,\ A - \frac{D}{2 + T_{\text{总}}/4}\big)\Big)}{25}, \qquad D_{\text{破甲阈值}} = (A - 20)\left(2 + \frac{T_{\text{总}}}{4}\right)$$

其中 $T_{\text{总}} = T_{\text{龙天生}} + T_{\text{装备}}$（主龙六阶段天生韧性固定为 `0 / 2 / 4 / 6 / 8 / 10`）。

| 阶段 | 对应主线章节 | 龙血量 (天生韧性) | 全套护甲 $A$ | 装备韧性 $T_{\text{装备}}$ | 全套加血 $+\text{HP}$ | 阶段满成长总血量 | 代表模组 / 定位 |
|---|---|---|---:|---:|---:|---:|---|
| **0（参照）** | 原版基准 | — | 7 – 20 | 0 – 12 | 0 | — | 原版（含 VB 铜甲），**不改** |
| **1 · 幼年** | ① 龙之生存 | 10 → 25 (0) | 14 – 20 | 0 – 4 | **+10 – +14** | 35 – 39 | 冰火早期 / 铁魔法入门 / 猛龙早期 / Mowzie 早期 |
| **2 · 青年** | ② 炼狱终焉 | 25 → 50 (2) | 20 – 26 | 4 – 8 | **+20 – +26** | 70 – 76 | 铁魔法全学派 + 东方秘术 + 旋律与典籍 / 冰火海蟒·龙鳞 / 首领崛起·骑士 / 猛龙红晶 / Mowzie 中期 |
| **3 · 成年** | ③ 暮色森林 | 50 → 100 (4) | 28 – 36 | 10 – 16 | **+40 – +52** | 140 – 152 | 暮色森林全系 / 龙之生存光暗龙铠 / 冰焰龙悖焰袍 / 猛龙紫晶 |
| **4 · 远古** | ④ 永恒星光 | 100 → 300 (6) | 38 – 46 | 16 – 24 | **+110 – +150** | 410 – 450 | 永恒星光全系 / 首领崛起·龙骨套（第四章关底 Boss 炼狱巨龙） |
| **5 · 太古** | ⑤ 冰火悚域 | 300 → 600 (8) | 52 – 58 | 28 – 34 | **+250 – +300** | 850 – 900 | 冰火龙钢三系（人甲 + 龙形最强龙铠）/ 传奇怪物全套与 7 件 Boss 散件 |
| **6 · 始祖** | ⑥ 天灾灭世 | 600 → 1000 (10) | 66 – 72 | 40 – 44 | **+420 – +480** | 1420 – 1480 | 灾变全系（咒魂 / 腾炎 / 骸龙 / 恶兽头 / 花岩肩） |

> **护甲上限红线**：常规毕业护甲封顶在 **72**（远低于 `100` 的永久 80% 满减伤死锁线），既保证同阶拉扯与跨阶破甲有效，又为始祖后期「始祖之力」（满级护甲 ×2）预留合法成长空间。

### 1.3 槽位权重与整值拆分

四件套属性统一按 **头 20% / 胸 35% / 腿 30% / 鞋 15%** 拆分，并四舍五入至整值（余差优先补入胸甲、其次护腿），避免背包面板出现零碎小数：

- **二件套 / 单件传奇散件**：直接按同阶对应档位的槽位权重取整；Boss 专属散件取该阶段上限档位的单槽位数值，确保混搭收益足以竞争全套。
- **同阶流派梯度**：重装壁垒（段上沿） > 均衡战甲（段中位） > 法术袍服（段下沿，换取高法力/法强/法抗）。

### 1.4 生存体感校验（同阶 / 越级 / 平推）

| 阶段（典型档） | 满成长总血 | $A / T_{\text{总}}$ | 破甲阈值 $D_{\text{break}}$ | 最低减伤 | 同阶 Boss 重击（白板 / 保护IV） | **越级打下一阶 Boss（白板）** | **回头打上一阶 Boss（白板）** |
|---|---:|---:|---:|---:|---|---|---|
| 1 · 幼年 | 37 | 18 / 2 | 0 | 14.4% | 3.3 下 / 9.3 下 | **1.0 下秒杀**（破甲至 14.4%） | — |
| 2 · 青年 | 74 | 24 / 8 | 16 | 19.2% | 3.4 下 / 9.3 下 | **0.9 下秒杀**（破甲至 19.2%） | **16.9 下**（满减伤平推） |
| 3 · 成年 | 148 | 32 / 16 | 72 | 25.6% | 4.1 下 / 11.4 下 | **0.9 下秒杀**（破甲至 25.6%） | **16.4 下**（满减伤平推） |
| 4 · 远古 | 430 | 42 / 26 | 187 | 33.6% | 6.6 下 / 18.5 下 | **1.6 下秒/残**（破甲至 33.6%） | **22.1 下**（满减伤平推） |
| 5 · 太古 | 860 | 54 / 38 | 391 | 43.2% | 9.3 下 / 25.8 下 | **2.1 下秒杀**（破甲至 43.2%） | **20.5 下**（满减伤平推） |
| 6 · 始祖 | 1440 | 68 / 52 | 720 | 54.4% | 8.7 下 / 24.2 下 | —（最终阶） | **18.0 下**（满减伤平推） |

---

## 2. 最终数值表

> 列记法说明：`头/胸/腿/鞋` 按 Minecraft 穿戴槽位顺序给出 4 件单件数值，括号前为 4 件总和。

### 阶段 1 · 幼年（14–20 甲 / 0–4 韧 / +10–+14 血）

> 原版全系（皮革、锁链、铜、铁、金、钻石、海龟壳）不魔改，见 §3 特例表。
> 冰火传说早期装备与猛龙早期装备定位为幼年探索线，钻石（20 甲 / 8 韧 / +0 血）作为原版标杆，模组 T1 毕业套以「同护甲 + 额外 +14 血」形成清晰升级感。

| 套装 / 物品 ID（模式） | 中文名 | 模组 | 原始 (甲/韧) | **新护甲 (头/胸/腿/鞋)** | **新韧性 (头/胸/腿/鞋)** | **新增生命 (头/胸/腿/鞋)** | 备注（保留原特性） |
|---|---|---|---:|---|---|---|---|
| `iceandfire:sheep_*` (4件) | 拟羊套装 | 冰火 | 7 / 0 | **8** (2/3/2/1) | **0** (0/0/0/0) | **+4** (1/1/1/1) | 趣味伪装套（防独眼巨人） |
| `iceandfire:armor_silver_metal_*` (4件) | 银套装 | 冰火 | 12 / 0 | **14** (3/5/4/2) | **0** (0/0/0/0) | **+10** (2/3/3/2) | 主世界入门金属套 |
| `irons_spellbooks:wandering_magician_*` (4件) | 流浪法师套 | 铁魔法 | 15 / 0 | **14** (3/5/4/2) | **0** (0/0/0/0) | **+10** (2/3/3/2) | T1 法系入门；保留法力 |
| `irons_spellbooks:pumpkin_*` (4件) | 惊悚南瓜套 | 铁魔法 | 20 / 0 | **16** (3/6/5/2) | **0** (0/0/0/0) | **+10** (2/3/3/2) | 稻草/南瓜法袍 |
| `wyrmroost:platinum_*` (4件) | 铂套装 | 猛龙 | 16 / 0.4 | **16** (3/6/5/2) | **1** (0/1/0/0) | **+10** (2/3/3/2) | 主世界矿石套 |
| `iceandfire:{forest,frost,mountain}_troll_leather_*` (3套×4) | 食人妖皮套 (3种) | 冰火 | 17 / 4 | **17** (3/6/5/3) | **2** (0/1/1/0) | **+12** (2/4/4/2) | 保留投射物减伤 |
| `iceandfire:deathworm_{red,white,yellow}_*` (3套×4) | 死亡蠕虫壳套 (3色) | 冰火 | 17 / 6 | **18** (4/6/5/3) | **3** (0/1/1/1) | **+12** (2/4/4/2) | 沙漠探索套 |
| `wyrmroost:drake_*` (4件) | 幼龙套装 | 猛龙 | 20 / 4.8 | **19** (4/7/5/3) | **3** (0/1/1/1) | **+14** (3/5/4/2) | 龙鳞皮甲定位 |
| `wyrmroost:blue_geode_*` (4件) | 蓝晶套装 | 猛龙 | 18 / 4 | **20** (4/7/6/3) | **4** (1/1/1/1) | **+14** (3/5/4/2) | T1 毕业套 |
| `irons_spellbooks:tarnished_helmet` | 黯淡皇冠 | 铁魔法 | 0 / 0 | **3** (头) | **0** | **+3** (头) | 单头装饰/过渡 |
| `iss_magicfromtheeast:jiangshi_hat` | 僵尸帽子 | 东方秘术 | 2 / 0 | **3** (头) | **0** | **+3** (头) | 单头功能件 |
| `mowziesmobs:umvuthana_mask_{bliss,faith,fear,fury,misery,rage}` (6件) | 部落面具 (6种) | Mowzie | 1 / 0 | **3** (头) | **1** | **+3** (头) | 保留各自常驻药水效果 |
| `mowziesmobs:wrought_helmet` | 精炼头盔 | Mowzie | 2 / 0 | **5** (头) | **2** | **+5** (头) | 钢铁守护者掉落；耐久无限、保留 0.1 击退抗性 |

---

### 阶段 2 · 青年（20–26 甲 / 4–8 韧 / +20–+26 血）

> 本阶段对应「② 炼狱终焉 + 铁魔法学院 + 冰火屠龙中期」。
> 铁魔法及其两款附属（东方秘术、旋律与典籍）完整保留原有 `max_mana` / `spell_power` / 学派法强 / 吟唱减免 / 法术抗性。

| 套装 / 物品 ID（模式） | 中文名 | 模组 | 原始 (甲/韧) | **新护甲 (头/胸/腿/鞋)** | **新韧性 (头/胸/腿/鞋)** | **新增生命 (头/胸/腿/鞋)** | 备注（保留原特性） |
|---|---|---|---:|---|---|---|---|
| `irons_spellbooks:wizard_*` (4件) | 巫师套 | 铁魔法 | 20 / 0 | **20** (4/7/6/3) | **4** (1/1/1/1) | **+20** (4/7/6/3) | 通用法袍入门 |
| `irons_spellbooks:{pyromancer,cryomancer,electromancer,archevoker,cultist,priest,plagued,shadowwalker}_*` (8套×4) | 八大学派法袍 | 铁魔法 | 20 / 0 | **22** (4/8/7/3) | **4** (1/1/1/1) | **+22** (4/8/7/3) | 保留每件 +125 法力 / +10% 学派 / +5% 通用法强 |
| `iss_magicfromtheeast:taoist_*` (4件) | 道士套 | 东方秘术 | 20 / 0 | **22** (4/8/7/3) | **4** (1/1/1/1) | **+22** (4/8/7/3) | 对标学派法袍 |
| `iss_magicfromtheeast:onmyoji_*` (4件) | 阴阳师套 | 东方秘术 | 20 / 0 | **22** (4/8/7/3) | **4** (1/1/1/1) | **+22** (4/8/7/3) | 对标学派法袍 |
| `tunes_n_tomes:bard_*` (4件) | 吟游诗人套 | 旋律与典籍 | 20 / 0 | **22** (4/8/7/3) | **4** (1/1/1/1) | **+22** (4/8/7/3) | 保留旋律法强与套装加成 |
| `mowziesmobs:geomancer_*` (4件) | 地卜师套 | Mowzie | 17 / 4 | **23** (5/8/6/4) | **6** (1/2/2/1) | **+22** (4/8/7/3) | 雕刻家通臂大师线 |
| `iceandfire:tide_{blue,bronze,deepblue,green,purple,red,teal}_*` (7套×4) | 潮卫海蟒套 (7色) | 冰火 | 23 / 10 | **24** (5/8/7/4) | **6** (1/2/2/1) | **+24** (5/8/7/4) | 保留水下力量与水肺特效 |
| `wyrmroost:red_geode_*` (4件) | 红晶套装 | 猛龙 | 20 / 10 | **25** (5/9/7/4) | **8** (2/3/2/1) | **+24** (5/8/7/4) | 下界矿石战甲 |
| `tunes_n_tomes:melodic_mastery_*` (4件) | 旋律大师套 | 旋律与典籍 | 20 / 0 | **25** (5/9/7/4) | **6** (1/2/2/1) | **+24** (5/8/7/4) | 保留高吟唱/移速/法强全套效果 |
| `irons_spellbooks:netherite_mage_*` (4件) | 下界合金战法套 | 铁魔法 | 20 / 12 | **26** (5/9/8/4) | **8** (2/3/2/1) | **+26** (5/9/8/4) | T2 毕业重装战法袍 |
| `iss_magicfromtheeast:jade_pagoda_*` (4件) | 玉塔套装 | 东方秘术 | 24 / 8 | **26** (5/9/8/4) | **8** (2/3/2/1) | **+26** (5/9/8/4) | 保留 +40% 法抗 / 略减速厚重定位 |
| `block_factorys_bosses:knight_*` (4件) | 冥界骑士套 | 首领崛起 | 15 / 2 | **26** (5/9/8/4) | **8** (2/3/2/1) | **+26** (5/9/8/4) | 第二章冥界骑士 Boss 掉落 |
| `iceandfire:armor_{red,green,bronze,gray,blue,white,sapphire,silver,electric,amethyst,copper,black}_*` (12套×4) | 龙鳞套装 (12色) | 冰火 | 26 / 8 | **26** (5/9/8/4) | **8** (2/3/2/1) | **+26** (5/9/8/4) | 保留龙息减伤（火/冰/电 12 色同值） |
| `irons_spellbooks:paladin_chestplate` | 光明使者胸甲 | 铁魔法 | 8 / 4 | **10** (胸) | **4** (胸) | **+10** (胸) | T2 顶级单胸；保留 0.4 击退抗性 |
| `irons_spellbooks:infernal_sorcerer_chestplate` | 炼狱巫师胸甲 | 铁魔法 | 8 / 0 | **9** (胸) | **2** (胸) | **+9** (胸) | T2 法系单胸 |
| `iss_magicfromtheeast:elemental_commander_chestplate` | 大元素使法袍 | 东方秘术 | 8 / 0 | **9** (胸) | **2** (胸) | **+9** (胸) | T2 多系法袍单胸 |
| `mowziesmobs:sol_visage` | 太阳神面具 | Mowzie | 2 / 0 | **6** (头) | **2** (头) | **+6** (头) | 太阳鸟 Boss 掉落；耐久无限、召唤信徒 |
| `irons_spellbooks:speed_boots` | 迅捷之靴 | 铁魔法 | 3 / 0 | **4** (鞋) | **1** (鞋) | **+4** (鞋) | 保留高速移动 |
| `iss_magicfromtheeast:mist_boots` | 迷踪靴 | 东方秘术 | 3 / 0 | **4** (鞋) | **1** (鞋) | **+4** (鞋) | 保留步法特性 |
| `netherdepthsupgrade:soul_sucker_boots` | 魂吸靴子 | 炽海生机 | 1 / 1 | **4** (鞋) | **1** (鞋) | **+4** (鞋) | 下界熔岩垂钓特产；保留 1.0 击退抗性 |

---

### 阶段 3 · 成年（28–36 甲 / 10–16 韧 / +40–+52 血）

> 本阶段对应「③ 暮色森林」，以及需用「远古龙心」（下界合金 + 脆弱龙心经龙钢锻炉合成，T2 末/T3 解锁）打造的龙之生存光暗龙铠与冰焰龙悖焰法袍。

| 套装 / 物品 ID（模式） | 中文名 | 模组 | 原始 (甲/韧) | **新护甲 (头/胸/腿/鞋)** | **新韧性 (头/胸/腿/鞋)** | **新增生命 (头/胸/腿/鞋)** | 备注（保留原特性） |
|---|---|---|---:|---|---|---|---|
| `twilightforest:ironwood_*` (4件) | 铁木套装 | 暮色 | 16 / 0 | **28** (6/10/8/4) | **10** (2/3/3/2) | **+40** (8/14/12/6) | T3 入门；自带基础附魔 |
| `twilightforest:arctic_*` (4件) | 极地皮衣套 | 暮色 | 16 / 8 | **30** (6/11/9/4) | **12** (2/4/4/2) | **+44** (9/15/13/7) | 可染色皮甲 |
| `twilightforest:steeleaf_*` (4件) | 钢叶套装 | 暮色 | 20 / 0 | **32** (6/11/10/5) | **12** (2/4/4/2) | **+46** (9/16/14/7) | 探索主力；自带高阶附魔 |
| `frostfire_dragon:paradox_*` (4件) | 悖焰法袍 | 冰焰龙 | 20 / 16 | **32** (6/11/10/5) | **14** (3/5/4/2) | **+48** (10/17/14/7) | 保留 5 项冰焰永久附魔 |
| `wyrmroost:purple_geode_*` (4件) | 紫晶套装 | 猛龙 | 25 / 16 | **34** (7/12/10/5) | **14** (3/5/4/2) | **+48** (10/17/14/7) | 末地稀有矿石战甲 |
| `twilightforest:knightmetal_*` (4件) | 骑士钢套 | 暮色 | 20 / 4 | **34** (7/12/10/5) | **14** (3/5/4/2) | **+50** (10/17/15/8) | T3 重装主力 |
| `dragonsurvival:light_dragon_*` (4件) | 圣辉龙铠 | 龙之生存 | 20 / 12 | **34** (7/12/10/5) | **14** (3/5/4/2) | **+50** (10/17/15/8) | 保留现有 +7 龙魔力(1/3/2/1)、永久附魔与 0.4 击退抗性 |
| `dragonsurvival:dark_dragon_*` (4件) | 黯影龙铠 | 龙之生存 | 20 / 12 | **34** (7/12/10/5) | **14** (3/5/4/2) | **+50** (10/17/15/8) | 保留现有 +0.07/t 龙回魔、永久附魔与 0.4 击退抗性 |
| `twilightforest:yeti_*` (4件) | 雪怪套装 | 暮色 | 20 / 12 | **35** (7/12/11/5) | **16** (3/6/5/2) | **+52** (10/18/16/8) | 保留寒冷反击与保护附魔 |
| `twilightforest:fiery_*` (4件) | 炽铁套装 | 暮色 | 24 / 6 | **36** (7/13/11/5) | **16** (3/6/5/2) | **+52** (10/18/16/8) | T3 暮色毕业；保留火焰反伤 |
| `twilightforest:naga_{chestplate,leggings}` (2件) | 娜迦鳞甲 (胸+腿) | 暮色 | 胸7+腿6 / 1 | **胸11 + 腿9** | **胸3 + 腿3** | **胸+15 + 腿+13** | 两件合计 20甲/6韧/+28血 |
| `twilightforest:phantom_{helmet,chestplate}` (2件) | 幻影甲 (头+胸) | 暮色 | 头3+胸8 / 5 | **头8 + 胸13** | **头3 + 胸5** | **头+10 + 胸+18** | 两件合计 21甲/8韧/+28血；死亡不掉落 |

---

### 阶段 4 · 远古（38–46 甲 / 16–24 韧 / +110–+150 血）

> 本阶段对应「④ 永恒星光」，关底 Boss 为首领崛起的「炼狱巨龙」（HP 5000 / DMG 100），其掉落的龙骨套作为 T4 毕业顶配。

| 套装 / 物品 ID（模式） | 中文名 | 模组 | 原始 (甲/韧) | **新护甲 (头/胸/腿/鞋)** | **新韧性 (头/胸/腿/鞋)** | **新增生命 (头/胸/腿/鞋)** | 备注（保留原特性） |
|---|---|---|---:|---|---|---|---|
| `eternal_starlight:deepsilver_*` (4件) | 深银套装 | 永恒星光 | 15 / 2 | **38** (8/13/11/6) | **16** (3/6/5/2) | **+110** (22/39/33/16) | T4 起步全套；保留 0.8 击退抗性/驱暗 |
| `eternal_starlight:aethersent_{hood,cape,bottoms,boots}` (4件) | 星河套装 | 永恒星光 | 19 / 0 | **40** (8/14/12/6) | **18** (4/6/5/3) | **+120** (24/42/36/18) | 保留流星反击概率 (`ESAttributes`) |
| `eternal_starlight:thermal_springstone_*` (4件) | 热泉石套 | 永恒星光 | 16 / 2 | **42** (8/15/13/6) | **18** (4/6/5/3) | **+126** (25/44/38/19) | 保留灼烧反伤 |
| `eternal_starlight:glacite_*` (4件) | 永冻石套 | 永恒星光 | 17 / 2 | **42** (8/15/13/6) | **18** (4/6/5/3) | **+126** (25/44/38/19) | 保留冰霜减速反击 |
| `eternal_starlight:starlit_diamond_*` (4件) | 星钻套装 | 永恒星光 | 20 / 12 | **44** (9/15/13/7) | **22** (4/8/7/3) | **+140** (28/49/42/21) | 保留 0.4 击退抗性 |
| `eternal_starlight:unrealium_*` (4件) | 虚素套装 | 永恒星光 | 20 / 2 | **45** (9/16/13/7) | **22** (4/8/7/3) | **+145** (29/51/43/22) | 星光维度自身毕业套 |
| `block_factorys_bosses:dragon_skull` + `dragon_bones_{chestplate,leggings,boots}` (4件) | 龙骨套装 | 首领崛起 | 20 / 8 | **46** (9/16/14/7) | **24** (5/8/7/4) | **+150** (30/53/45/22) | 第四章关底 Boss 炼狱巨龙毕业；保留常驻力量 I + 抗性 I + 火球反击 |
| `eternal_starlight:air_sac_{mask,boots}` (2件) | 气囊两件套 (头+鞋) | 永恒星光 | 头1+鞋1 / 0 | **头7 + 鞋6** | **头3 + 鞋3** | **头+21 + 鞋+15** | 水下呼吸/机动功能件（+36血） |
| `eternal_starlight:amaramber_{mask,chestplate}` (2件) | 绯夜脂两件套 (头+胸) | 永恒星光 | 头2+胸5 / 0 | **头8 + 胸14** | **头3 + 胸6** | **头+22 + 胸+38** | T4 初期两件套（+60血） |
| `eternal_starlight:alchemist_{mask,robe}` (2件) | 炼金师两件套 (头+胸) | 永恒星光 | 头2+胸6 / 0 | **头8 + 胸14** | **头3 + 胸6** | **头+22 + 胸+38** | 保留炼金/药水相关 `ESAttributes`（+60血） |

---

### 阶段 5 · 太古（52–58 甲 / 28–34 韧 / +250–+300 血）

> 本阶段对应「⑤ 冰火悚域 + 传奇怪物」。
> 冰火龙钢需要第四章永恒星光锭（热泉石 / 永冻石 / 星河锭）经龙钢锻炉打造，自然承接为第五章主力开荒全套；龙形专属「最强龙铠」定位为同阶龙形态上位；传奇怪物 7 件 Boss 散件提供高弹性混搭，湮灭者全套为第五章终极毕业装。

| 套装 / 物品 ID（模式） | 中文名 | 模组 | 原始 (甲/韧) | **新护甲 (头/胸/腿/鞋)** | **新韧性 (头/胸/腿/鞋)** | **新增生命 (头/胸/腿/鞋)** | 备注（保留原特性） |
|---|---|---|---:|---|---|---|---|
| `iceandfire:dragonsteel_{fire,ice,lightning}_*` (3套×4) | 龙炎钢 / 龙霜钢 / 龙霆钢套 | 冰火 | 34 / 24 | **52** (10/18/16/8) | **28** (6/10/8/4) | **+250** (50/87/75/38) | T5 主力全套；保留龙息减伤 & 0.4 击退抗性 |
| `iceandfire:dragonarmor_dragon_steel_{fire,ice,lightning}_{head,neck,body,tail}` (3套×4) | **最强龙铠（炎/霜/霆）** | 冰火×龙生联动 | 50 / 24 (`dsiafi`) | **56** (11/20/17/8) | **32** (6/11/10/5) | **+280** (56/98/84/42) | **龙形态专属上位龙铠**；同步更新 `config/dsiafi.json` |
| `legendary_monsters:annihilator_*` (4件) | **湮灭者套装** | 传奇怪物 | 31 / 16 | **58** (12/20/17/9) | **34** (7/12/10/5) | **+300** (60/105/90/45) | **T5 终极毕业**；保留半血无敌爆炸、C键瞬移、暴击真伤 AOE & 0.8 击退抗性 |
| `legendary_monsters:blastproof_helmet` | 抗爆头盔 | 传奇怪物 | 3 / 2 | **11** (头) | **7** (头) | **+54** (头) | Boss 散件（35% 爆炸减免） |
| `legendary_monsters:chorus_mask` | 紫颂面具 | 传奇怪物 | 3 / 1 | **11** (头) | **7** (头) | **+54** (头) | Boss 散件（免疫紫颂侵染） |
| `legendary_monsters:shulker_helmet` | 潜影贝胄 | 传奇怪物 | 3 / 2 | **12** (头) | **8** (头) | **+56** (头) | Boss 散件（免疫漂浮） |
| `legendary_monsters:mossy_chestplate` | 覆藓胸甲 | 传奇怪物 | 8 / 2 | **19** (胸) | **10** (胸) | **+96** (胸) | Boss 散件（R 键毒云回血，0.5 击退抗性） |
| `legendary_monsters:withered_ribcage` | 凋零胸腔 | 传奇怪物 | 7 / 2 | **20** (胸) | **11** (胸) | **+100** (胸) | Boss 散件（凋零恶煞重装单胸） |
| `legendary_monsters:atmospheric_boots` | 大气之靴 | 传奇怪物 | 4 / 4 | **9** (鞋) | **6** (鞋) | **+42** (鞋) | Boss 散件（50% 摔落减免） |
| `legendary_monsters:fiery_boots` | 炽火之靴 | 传奇怪物 | 4 / 2 | **9** (鞋) | **6** (鞋) | **+42** (鞋) | Boss 散件（X 键火焰步） |

---

### 阶段 6 · 始祖（66–72 甲 / 40–44 韧 / +420–+480 血）

> 本阶段对应「⑥ 天灾灭世（灾变）」。腾炎鞘翅胸甲与腾炎普通胸甲保持**完全相同的防御与生命值**，消除穿鞘翅脆一截的负体验。

| 套装 / 物品 ID（模式） | 中文名 | 模组 | 原始 (甲/韧) | **新护甲 (头/胸/腿/鞋)** | **新韧性 (头/胸/腿/鞋)** | **新增生命 (头/胸/腿/鞋)** | 备注（保留原特性） |
|---|---|---|---:|---|---|---|---|
| `cataclysm:cursium_*` (4件) | **咒魂套装** | 灾变 | 28 / 16 | **66** (13/23/20/10) | **40** (8/14/12/6) | **+420** (84/147/126/63) | 咒翼灵骸毕业；保留透视 / 免死复活 / 冲刺 |
| `cataclysm:ignitium_*` (4件) | **腾炎套装** | 灾变 | 32 / 16 | **72** (14/25/22/11) | **44** (9/15/13/7) | **+480** (96/168/144/72) | **T6 终极毕业**；保留炽焰烙印 / 免疫岩浆 / 0.6 击退抗性 |
| `cataclysm:ignitium_elytra_chestplate` | **腾炎鞘翅胸甲** | 灾变 | 11 / 4 | **25** (胸) | **15** (胸) | **+168** (胸) | 与腾炎胸甲同值不亏防 |
| `cataclysm:bone_reptile_{helmet,chestplate}` (2件) | 骸龙两件套 (头+胸) | 灾变 | 头6+胸11 / 5 | **头14 + 胸24** | **头9 + 胸15** | **头+90 + 胸+160** | 远古遗魂重装两件套（合计 38甲/24韧/+250血） |
| `cataclysm:monstrous_helm` | 恶兽头盔 | 灾变 | 3 / 3 | **14** (头) | **9** (头) | **+85** (头) | 下界合金巨兽掉落；保留残血爆发机制 |
| `cataclysm:bloom_stone_pauldrons` | 花岩肩甲 | 灾变 | 9 / 2 | **23** (胸) | **14** (胸) | **+150** (胸) | 紫晶巨蟹掉落；保留蓄力震地机制 |

---

### 附：龙形专属龙铠（基础材质 `iceandfire:dragonarmor_*`）

`DragonSurvivalIAFIntegration` 让龙形态可穿戴冰火的 9 种材质龙铠（Head/Neck/Body/Tail → 头/胸/腿/鞋）。除 **龙炎钢/龙霜钢/龙霆钢最强龙铠** 已计入阶段 5 主表外，其余 6 种基础材质龙铠处理方式如下：

| 材质 | 对应人甲定位 | `dsiafi.json` 现有总护甲 | 处理策略 |
|---|---|---:|---|
| 铜 / 金 / 铁 / 钻石 / 下界合金龙铠 (5套) | 映射 Minecraft 原版人甲 | 14 / 15 / 22 / 29 / 29 | 遵循“原版材质不魔改”原则，**保持 `dsiafi.json` 现有护甲值与原版传承逻辑不变**（无额外血量，避免绕过模组护甲进度） |
| 银龙铠 (`dragonarmor_silver_*`) | 映射冰火银甲（T1） | 17 | 比银人甲(14) 略高取 **17**（3/6/6/2），同步付与 **+10 生命**（2/3/3/2） |

---

## 3. 特例与排除表（不参与魔改）

| 物品 / 类别 | 模组 | 原始 (甲/韧) | 处理 | 说明 |
|---|---|---:|---|---|
| 皮革 / 锁链 / 铁 / 金 / 钻石 / 下界合金 / 海龟壳 | Minecraft 原版 | 7–20 / 0–12 | **保持原值** | 按整合包约定，原版装备全部不魔改，作为全套体系的标杆参照 |
| `minecraft:copper_{helmet,chestplate,leggings,boots}` | VanillaBackport | 10 / 0 | **保持原值** | 视同原版装备，不魔改 |
| `iceandfire:armor_copper_metal_*` (4件) | 冰火传说 | 10 / 0 | **排除（无效）** | 配方已在 `kubejs/server_scripts/recipe/iceandfire/recipe.js` 删除，不适配、不入图鉴 |
| `irons_spellbooks:gold_crown` | 铁魔法 | 20 / 20 (单头) | **保持原值** | `DEV` 材质；整合包领主全收集彩蛋冠冕 |
| `twilightforest:travellers_*` (6件) | 暮色森林 | 11 / 0 | **排除** | 暮色 1.21.1 未实装/无合成配方实验品，不入图鉴 |
| `legendary_monsters:dinosaur_bone_helmet` | 传奇怪物 | — | **排除（未注册）** | 源码 `ModItems.java` 已注释，游戏内不存在该物品 |
| `cataclysm:sturdy_boots` | 灾变 | — | **排除（非护甲）** | 为饰品物品而非 `ArmorItem` |
| `artifacts:*` (11件) | 奇异饰品 | — | **排除（非护甲）** | Curios 饰品槽物品，非护甲槽装备 |

---

## 4. 落地架构、风险与护甲图鉴规划

### 4.1 关键技术约束：为什么必须用 `ItemAttributeModifierEvent`

- **踩坑确认**：Minecraft 1.21.1 中，原版 `ArmorItem` 以及铁魔法（`ExtendedArmorItem`）、灾变（`Cataclysm_Armor`）、永恒星光（`AethersentArmorItem` 等）、冰火（`DragonSteelArmorItem`）、龙之生存（`LightDragonArmorItem`）的默认护甲值、韧性、击退抗性及全部模组副属性均通过覆写 `getDefaultAttributeModifiers()` 提供，而**非**写入 `DataComponents.ATTRIBUTE_MODIFIERS`。
- KubeJS 的 `ItemEvents.modification` → `item.addAttributeModifier(...)` 会写入 `DataComponents.ATTRIBUTE_MODIFIERS`；一旦该组件非空，Minecraft 会**直接忽略 `getDefaultAttributeModifiers()`**，导致护甲丢失原有护甲值、韧性以及铁魔法法力/法强等全部属性！
- **正确实现方式**：
  1. 在 `kubejs/startup_scripts/armors.js` 中通过 `NativeEvents.onEvent('net.neoforged.neoforge.event.ItemAttributeModifierEvent', EventPriority.LOW, event => { ... })` 统一覆写；
  2. 对命中表内的护甲，先 `removeAllModifiersFor(Attributes.ARMOR)` 与 `removeAllModifiersFor(Attributes.ARMOR_TOUGHNESS)`，再按表写入新的 `ARMOR`、`ARMOR_TOUGHNESS`、`MAX_HEALTH` 修饰符；
  3. **同步迁移修复**：把 [items_modification_attribute.js](../../kubejs/startup_scripts/items_modification_attribute.js) 里光暗龙铠的 8 条魔力/回魔修饰符一并迁入 `armors.js`，消除原脚本吞掉光暗龙铠原生护甲与韧性的隐患。

### 4.2 与模组配置文件的覆写关系

`ItemAttributeModifierEvent` 在 `EventPriority.LOW` 执行，晚于所有模组 `getDefaultAttributeModifiers()` 与配置读取：
- **受覆写配置**：`config/iceandfire/iaf-common.json`（`armors.*Protection` / `*Toughness`）、`config/cataclysm-common.toml`（`*_armor.armor_config`）、`config/mowziesmobs-common.toml`（`*.armor_config`）、`config/dsiafi.json`。
- **同步策略**：实施时以 `kubejs/startup_scripts/armors.js` 为唯一权威来源，同时将 `config/dsiafi.json` 中龙钢三系最强龙铠（11/20/17/8）同步更新，避免文档与配置口径分裂。

### 4.3 FTB 护甲图鉴（`armor_collect.snbt`）设计规范

- **归属**：`图鉴收集` 分组（`group: "6B7CC0230CA6913F"`），`order_index: 4`（紧接武器图鉴）；`default_hide_dependency_lines: true`。
- **布局结构（6 行阶梯卡片墙）**：
  - `x = 0.0`：6 个 `size: 1.5d` 六边形（`hexagon`）阶段徽章，标注阶段定位、龙血量、推荐防御门槛；
  - `x = 2.5 ~ 17.5`（步长 `1.5d`）：**1 个任务节点 = 1 套完整护甲**（胸甲作图标，含 4 个 `item` 任务；全套用 `rsquare`，二件套与 Boss 传奇散件用 `diamond` 分区排于行末）；
  - `x = 19.5`：阶段收集里程碑（`octagon`）+ 终极「护甲大师」总奖励。
- **多色套装减负合并（KubeJS 物品标签）**：
  - 在 `kubejs/server_scripts/tags/armor_sets.js` 定义合并标签：
    - `#beloong:iaf_troll_helmet/chestplate/leggings/boots`（合并 3 种食人妖皮甲）
    - `#beloong:iaf_deathworm_helmet/chestplate/leggings/boots`（合并 3 色蠕虫壳甲）
    - `#beloong:iaf_tide_helmet/chestplate/leggings/boots`（合并 7 色海蟒潮卫甲）
    - `#beloong:iaf_dragonscale_helmet/chestplate/leggings/boots`（合并 12 色火/冰/电龙鳞甲）
    - `#beloong:mowzie_umvuthana_mask`（合并 6 种部落面具）
  - 玩家任意凑齐其中 1 种颜色的整套即可点亮对应图鉴节点，避免无意义刷色。

---

## 5. 数据溯源与规模统计

| 模组 | 整合包 jar 版本 | 原始数值来源 | 纳入魔改数量 |
|---|---|---|---:|
| 冰火传说社区版 (`iceandfire`) | `2.2.2-1.21.1` | 源码 `IafArmorMaterials` + `iaf-common.json` | 30 套人甲 + 4 套龙铠（136 件） |
| 铁魔法 (`irons_spellbooks`) | `1.21.1-3.16.3` | 源码 `ArmorMaterialRegistry` + `ExtendedArmorItem` | 12 套 + 4 散件（52 件） |
| 东方秘术 (`iss_magicfromtheeast`) | `1.1.5` | CFR 反编译 `MFTEArmorMaterialRegistries` | 3 套 + 3 散件（15 件） |
| 旋律与典籍 (`tunes_n_tomes`) | `1.1.0-HOTFIX` | CFR 反编译 `BardArmorItem` / `MelodicMasteryArmorItem` | 2 套（8 件） |
| 暮色森林 (`twilightforest`) | `4.8.3345` | 源码 `TFArmorMaterials` | 6 套 + 2 两件套（28 件） |
| 永恒星光 (`eternal_starlight`) | `0.9.2-hotfix` | 源码 `ESArmorMaterials` + `*ArmorItem` | 6 套 + 3 两件套（30 件） |
| 传奇怪物 (`legendary_monsters`) | `2.2.4` | 源码 `ModArmorMaterials` + `ModItems` | 1 套 + 7 散件（11 件） |
| 灾变 (`cataclysm`) | `3.33` | 源码 `Armortier` + `Cataclysm_Armor` + `cataclysm-common.toml` | 2 套 + 1 鞘翅胸 + 1 两件套 + 2 散件（13 件） |
| 龙之生存 (`dragonsurvival`) | `2.0.78` | 源码 `DSEquipment` + `Light/DarkDragonArmorItem` | 2 套（8 件） |
| 冰焰龙 (`frostfire_dragon`) | `1.9.0` | CFR 反编译 `FDArmorMaterials` | 1 套（4 件） |
| 猛龙之居 (`wyrmroost`) | `1.4.1` | CFR 反编译 `WRArmorMaterials` | 5 套（20 件） |
| 首领崛起 (`block_factorys_bosses`) | `2.1.2` | CFR 反编译 `BossesRiseArmorMaterials` + `DragonArmorEvents` | 2 套（8 件） |
| Mowzie 的生物 (`mowziesmobs`) | `1.8.2` | 源码 `ItemGeomancerArmor` / `ItemWroughtHelm` / `ItemSolVisage` | 1 套 + 8 散件（12 件） |
| 炽海生机 (`netherdepthsupgrade`) | `3.3` | CFR 反编译 `NDUArmorMaterials` | 1 散件（1 件） |
| **合计** | **14 个模组** | 源码 / CFR 反编译 / 配置全量核实 | **346 件可穿戴护甲** |
