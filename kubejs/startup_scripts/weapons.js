// 该脚本用于批量魔改 六章主线模组近战武器的攻击伤害，以及全部主线武器（含弓弩与特殊远程）的双轨持有属性
// 设计依据：docs/【化龙】武器数值设计文档.md（方案 A · 2026-12 定稿）
//
// 实现说明：
//   改用 NeoForge 的 ItemAttributeModifierEvent（EventPriority.LOW）：
//   1. 晚于传奇怪物 ItemAttributesRegistry（NORMAL）执行，稳定覆写其事件注入伤害；
//   2. 使用 replaceModifier 仅替换 minecraft:base_attack_damage，100% 保留原模组攻速、攻击距离、
//      横扫、护甲、法强、魔抗、冷却缩减以及铁魔法升级宝珠，并自动接管星光饥渴匕首与冰火龙钢三剑/三斧；
//   3. 双轨持有属性：主手 dragonsurvival:dragon_ability_damage + 副手 irons_spellbooks:spell_power
//      （均为 add_multiplied_base）；弑龙之刃保留原副手飞行耐力 +1 彩蛋；
//   4. 全部 Java 属性 Holder / EquipmentSlotGroup / AttributeModifier 在启动期预构建缓存，
//      热路径零对象分配、零注册表锁查询；遵循 Rhino 规范不在循环内使用 const。
//
// 明确不改：原版全部武器、冰火铜/银/悚怖三剑、冰火龙骨长弓（上游 2.2.2 力量双重加算 bug 等待修复）、非主线模组武器。

;(() => {
const $ItemAttributeModifierEvent = Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent')
const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const $Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const $EquipmentSlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $Item = Java.loadClass('net.minecraft.world.item.Item')

const ATTR_ATTACK_DAMAGE = $Attributes.ATTACK_DAMAGE
const BASE_ATTACK_DAMAGE_ID = $Item.BASE_ATTACK_DAMAGE_ID
const SLOT_MAINHAND = $EquipmentSlotGroup.MAINHAND
const SLOT_OFFHAND = $EquipmentSlotGroup.OFFHAND
const OP_ADD = $Operation.ADD_VALUE
const OP_MUL_BASE = $Operation.ADD_MULTIPLIED_BASE

const CUSTOM_ATTRS = {
  ability: { name: 'dragonsurvival:dragon_ability_damage', holder: null, resolved: false },
  spell:   { name: 'irons_spellbooks:spell_power',         holder: null, resolved: false },
  stamina: { name: 'dragonsurvival:flight_stamina',        holder: null, resolved: false },
}

// itemId -> { dmgMod, abilityMod, spellMod, staminaMod }
const WEAPON_TABLE = Object.create(null)

/**
 * 注册一把武器的面板伤害与双轨持有属性
 * @param {string} id 物品 ID
 * @param {number|null} panelDmg 目标面板伤害（= 1 + attackDamage）；传 null 表示仅挂持有属性不改近战伤害
 * @param {number} mainAbility 主手龙技能伤害倍率增量（如 0.24 = +24%），0 表示不挂
 * @param {number} offSpell 副手铁魔法强度倍率增量（如 0.30 = +30%），0 表示不挂
 * @param {number} [offStamina] 可选：副手飞行耐力增量（仅弑龙之刃彩蛋）
 */
function addWeapon(id, panelDmg, mainAbility, offSpell, offStamina) {
  let safeKey = id.replace(':', '_')
  WEAPON_TABLE[id] = {
    dmgMod: panelDmg !== null
      ? new $AttributeModifier(BASE_ATTACK_DAMAGE_ID, panelDmg - 1.0, OP_ADD)
      : null,
    abilityMod: mainAbility > 0
      ? new $AttributeModifier($ResourceLocation.parse(`kubejs:${safeKey}_ability`), mainAbility, OP_MUL_BASE)
      : null,
    spellMod: offSpell > 0
      ? new $AttributeModifier($ResourceLocation.parse(`kubejs:${safeKey}_spell`), offSpell, OP_MUL_BASE)
      : null,
    staminaMod: offStamina && offStamina > 0
      ? new $AttributeModifier($ResourceLocation.parse(`kubejs:${safeKey}_flight_stamina`), offStamina, OP_ADD)
      : null,
  }
}

// ==================== 特例：彩蛋武器（保持现状） ====================

addWeapon('twilightforest:glass_sword',      100, 1.00, 1.00)
addWeapon('xfws_swords:sculk_katana',         20, 0,    0)
addWeapon('xfws_swords:meowmere',             30, 0,    0)
addWeapon('xfws_swords:star_wrath',           40, 0,    0)
addWeapon('xfws_swords:ark_of_the_cosmos',    50, 0,    0)

// ==================== 第一章 · 幼年（标准剑 9–14 / 远程 10–16） ====================

// 冰火传说（不含龙钢、铜/银、悚怖、龙骨弓）
addWeapon('iceandfire:hippocampus_slapper',          9,    0.08, 0.06)
addWeapon('iceandfire:stymphalian_bird_dagger',      8,    0.09, 0.07)
addWeapon('iceandfire:amphithere_macuahuitl',        11,   0.10, 0.08)
addWeapon('iceandfire:hippogryph_sword',             11.5, 0.11, 0.09)
addWeapon('iceandfire:dragonbone_sword',             12.5, 0.12, 0.10)
addWeapon('iceandfire:dragonbone_sword_fire',        13.5, 0.14, 0.11)
addWeapon('iceandfire:dragonbone_sword_ice',         13.5, 0.14, 0.11)
addWeapon('iceandfire:dragonbone_sword_lightning',   13.5, 0.14, 0.11)
addWeapon('iceandfire:ghost_sword',                  11.5, 0.14, 0.11)
addWeapon('iceandfire:tide_trident',                 16,   0.15, 0.12)
;['axe', 'hammer', 'column', 'column_forest', 'column_frost', 'trunk', 'trunk_frost'].forEach(w => {
  addWeapon(`iceandfire:troll_weapon_${w}`,          18,   0.12, 0.10)
})
// 工具斧（不入图鉴）
addWeapon('iceandfire:dragonbone_axe',               15.5, 0.12, 0.10)
// 注：iceandfire:dragonbone_bow 龙骨长弓上游 2.2.2 存在力量附魔双重加算 + 龙骨箭写死 10 伤 bug，
// 已上报等待上游修复，此处暂不修改。

// 猛龙之居
addWeapon('wyrmroost:platinum_sword',                9.5,  0.08, 0.06)
addWeapon('wyrmroost:blue_geode_sword',              10.5, 0.10, 0.08)
addWeapon('wyrmroost:red_geode_sword',               12,   0.11, 0.09)
addWeapon('wyrmroost:purple_geode_sword',            13.5, 0.13, 0.10)
// 工具斧（不入图鉴）
addWeapon('wyrmroost:platinum_axe',                  11.5, 0.08, 0.06)
addWeapon('wyrmroost:blue_geode_axe',                13,   0.10, 0.08)
addWeapon('wyrmroost:red_geode_axe',                 14.5, 0.11, 0.09)
addWeapon('wyrmroost:purple_geode_axe',              16,   0.13, 0.10)

// Mowzie 的生物（近战 + 远程持有属性）
addWeapon('mowziesmobs:naga_fang_dagger',            8.5,  0.09, 0.07)
addWeapon('mowziesmobs:spear',                       10,   0.09, 0.07)
addWeapon('mowziesmobs:earthrend_gauntlet',          13.5, 0.12, 0.10)
addWeapon('mowziesmobs:wrought_axe',                 17.5, 0.14, 0.11)
addWeapon('mowziesmobs:sculptor_staff',              9,    0.12, 0.12)
addWeapon('mowziesmobs:blowgun',                     null, 0.09, 0.07)
addWeapon('mowziesmobs:ice_crystal',                 null, 0.12, 0.10)

// ==================== 第二章 · 青年（标准剑 16–24 / 远程 18–26） ====================

// 龙之生存
addWeapon('dragonsurvival:hunter_partisan',           16.5, 0.16, 0.12)
addWeapon('dragonsurvival:hunter_partisan_diamond',   18.5, 0.18, 0.14)
addWeapon('dragonsurvival:hunter_partisan_netherite', 21,   0.20, 0.16)
addWeapon('dragonsurvival:dragon_hunter_sword',       26,   0.24, 0,    1.0)

// 铁魔法本体（魔导兵刃：强化副手法强）
addWeapon('irons_spellbooks:magehunter',              17,   0.16, 0.20)
addWeapon('irons_spellbooks:amethyst_rapier',         15,   0.18, 0.24)
addWeapon('irons_spellbooks:misery',                  17,   0.18, 0.24)
addWeapon('irons_spellbooks:spellbreaker',            19,   0.20, 0.26)
addWeapon('irons_spellbooks:claymore',                23,   0.20, 0.24)
addWeapon('irons_spellbooks:keeper_flamberge',        24.5, 0.21, 0.26)
addWeapon('irons_spellbooks:legionnaire_flamberge',   22,   0.22, 0.28)
addWeapon('irons_spellbooks:decrepit_scythe',         23,   0.22, 0.28)
addWeapon('irons_spellbooks:hellrazor',               24,   0.24, 0.30)
addWeapon('irons_spellbooks:twilight_gale',           24,   0.24, 0.30)
addWeapon('irons_spellbooks:boreal_blade',            32,   0.25, 0.32)
addWeapon('irons_spellbooks:autoloader_crossbow',     null, 0.20, 0.26)

// 铁魔法附属：东方秘术（含太极剑）
addWeapon('iss_magicfromtheeast:taiji_sword',         16,   0.16, 0.24)
addWeapon('iss_magicfromtheeast:soul_breaker',        17.5, 0.17, 0.22)
addWeapon('iss_magicfromtheeast:soul_katana',         17.5, 0.19, 0.26)
addWeapon('iss_magicfromtheeast:muramasa',            18.5, 0.20, 0.26)
addWeapon('iss_magicfromtheeast:jade_guandao',        22.5, 0.22, 0.28)
addWeapon('iss_magicfromtheeast:spirit_crusher',      34,   0.25, 0.32)
addWeapon('iss_magicfromtheeast:repeating_crossbow',  null, 0.22, 0.28)

// 冰火传说：龙钢三剑 + 龙钢三斧（工具斧不入图鉴）
;['fire', 'ice', 'lightning'].forEach(el => {
  addWeapon(`iceandfire:dragonsteel_${el}_sword`,     24,   0.26, 0.20)
  addWeapon(`iceandfire:dragonsteel_${el}_axe`,       29.5, 0.26, 0.20)
})

// ==================== 第三章 · 成年（标准剑 28–40 / 远程 26–45） ====================

addWeapon('twilightforest:ironwood_sword',            28,   0.28, 0.22)
addWeapon('twilightforest:steeleaf_sword',            31,   0.30, 0.24)
addWeapon('twilightforest:knightmetal_sword',         32,   0.32, 0.26)
addWeapon('twilightforest:gold_minotaur_axe',         40,   0.32, 0.26)
addWeapon('twilightforest:ice_sword',                 34,   0.34, 0.36)
addWeapon('twilightforest:fiery_sword',               37,   0.36, 0.40)
addWeapon('twilightforest:diamond_minotaur_axe',      50,   0.38, 0.30)
addWeapon('twilightforest:giant_sword',               58,   0.40, 0.32)
// 工具斧（不入图鉴）
addWeapon('twilightforest:ironwood_axe',              35,   0.28, 0.22)
addWeapon('twilightforest:steeleaf_axe',              38,   0.30, 0.24)
addWeapon('twilightforest:knightmetal_axe',           40,   0.32, 0.26)
// 弓与魔杖（远程持有属性）
addWeapon('twilightforest:ender_bow',                 null, 0.30, 0.26)
addWeapon('twilightforest:seeker_bow',                null, 0.34, 0.28)
addWeapon('twilightforest:ice_bow',                   null, 0.34, 0.36)
addWeapon('twilightforest:triple_bow',                null, 0.38, 0.30)
addWeapon('twilightforest:twilight_scepter',          null, 0.34, 0.42)

// ==================== 第四章 · 远古（标准剑 55–85 / 远程 60–110） ====================

// 剑与巨剑
addWeapon('eternal_starlight:rage_of_stars',             55,  0.45, 0.50)
;['amaramber', 'deepsilver', 'malarite', 'thermal_springstone', 'shattered', 'glistering'].forEach(m => {
  addWeapon(`eternal_starlight:${m}_sword`,              62,  0.48, 0.38)
})
;['glacite', 'starfire', 'flowglaze'].forEach(m => {
  addWeapon(`eternal_starlight:${m}_sword`,              67,  0.50, 0.42)
})
addWeapon('eternal_starlight:dagger_of_hunger',          64,  0.50, 0.40)
addWeapon('eternal_starlight:energy_sword',              72,  0.54, 0.56)
addWeapon('eternal_starlight:doomeden_rapier',           62,  0.56, 0.45)
addWeapon('eternal_starlight:starlit_diamond_sword',     80,  0.58, 0.46)
addWeapon('eternal_starlight:unrealium_sword',           80,  0.58, 0.58)
addWeapon('eternal_starlight:glistering_greatsword',     92,  0.56, 0.45)
addWeapon('eternal_starlight:crystal_greatsword',        92,  0.56, 0.45)
addWeapon('eternal_starlight:bonemore',                  96,  0.58, 0.46)
addWeapon('eternal_starlight:golem_steel_greatsword',    100, 0.60, 0.48)
addWeapon('eternal_starlight:moonring_greatsword',       106, 0.62, 0.62)
addWeapon('eternal_starlight:flesh_grinder',             72,  0.58, 0.46)

// 战镰、战锤、长枪、弯镰、鞭与回旋镖
addWeapon('eternal_starlight:thermal_springstone_scythe', 74, 0.50, 0.40)
;['glacite', 'starfire', 'flowglaze'].forEach(m => {
  addWeapon(`eternal_starlight:${m}_scythe`,              80, 0.54, 0.44)
})
addWeapon('eternal_starlight:petal_scythe',               92, 0.60, 0.56)
addWeapon('eternal_starlight:thermal_springstone_hammer', 88, 0.54, 0.44)
addWeapon('eternal_starlight:glistering_morning_star',    88, 0.54, 0.44)
addWeapon('eternal_starlight:starfire_hammer',            96, 0.58, 0.46)
addWeapon('eternal_starlight:malarite_spear',             74, 0.50, 0.40)
addWeapon('eternal_starlight:pungency_fruit_spear',       78, 0.50, 0.40)
addWeapon('eternal_starlight:crescent_spear',             92, 0.60, 0.56)
addWeapon('eternal_starlight:aurora_deer_antler',         45, 0.46, 0.36)
;['amaramber', 'deepsilver', 'malarite'].forEach(m => {
  addWeapon(`eternal_starlight:${m}_sickle`,              50, 0.48, 0.38)
})
addWeapon('eternal_starlight:unrealium_sickle',           64, 0.58, 0.54)
addWeapon('eternal_starlight:tentacle_spike',             76, 0.50, 0.40)
addWeapon('eternal_starlight:candlash',                   80, 0.50, 0.40)
addWeapon('eternal_starlight:coldsnap',                   98, 0.58, 0.48)
addWeapon('eternal_starlight:energy_boomerang',           82, 0.56, 0.52)

// 星光 10 把普通材质斧（工具斧·不入图鉴）
addWeapon('eternal_starlight:amaramber_axe',              76,  0.48, 0.38)
addWeapon('eternal_starlight:thermal_springstone_axe',    78,  0.48, 0.38)
addWeapon('eternal_starlight:deepsilver_axe',             78,  0.48, 0.38)
addWeapon('eternal_starlight:malarite_axe',               78,  0.48, 0.38)
addWeapon('eternal_starlight:glacite_axe',                84,  0.50, 0.42)
addWeapon('eternal_starlight:starfire_axe',               84,  0.50, 0.42)
addWeapon('eternal_starlight:flowglaze_axe',              84,  0.50, 0.42)
addWeapon('eternal_starlight:pungency_fruit_axe',         84,  0.50, 0.42)
addWeapon('eternal_starlight:starlit_diamond_axe',        98,  0.58, 0.46)
addWeapon('eternal_starlight:unrealium_axe',              100, 0.58, 0.48)

// 星光弓弩与种子发射器（远程持有属性）
addWeapon('eternal_starlight:bow_of_blood',               null, 0.50, 0.42)
addWeapon('eternal_starlight:glistering_bow',             null, 0.52, 0.44)
addWeapon('eternal_starlight:flowglaze_bow',              null, 0.54, 0.46)
addWeapon('eternal_starlight:starfall_longbow',           null, 0.56, 0.56)
addWeapon('eternal_starlight:moonring_bow',               null, 0.62, 0.60)
addWeapon('eternal_starlight:starfire_crossbow',          null, 0.52, 0.44)
addWeapon('eternal_starlight:crystal_crossbow',           null, 0.54, 0.46)
addWeapon('eternal_starlight:mechanical_crossbow',        null, 0.56, 0.46)
addWeapon('eternal_starlight:unrealium_crossbow',         null, 0.58, 0.56)
addWeapon('eternal_starlight:wilted_crossbow',            null, 0.62, 0.50)
addWeapon('eternal_starlight:seeds_launcher',             null, 0.52, 0.42)

// ==================== 第五章 · 太古（标准剑 100–150 / 远程 120–175） ====================

addWeapon('legendary_monsters:knights_sword',             100, 0.66, 0.52)
addWeapon('legendary_monsters:anchor_handle',             124, 0.66, 0.52)
addWeapon('legendary_monsters:fiery_jaw',                 126, 0.68, 0.56)
addWeapon('legendary_monsters:golden_halbert',            128, 0.68, 0.54)
addWeapon('legendary_monsters:the_great_frost',           108, 0.68, 0.58)
addWeapon('legendary_monsters:sharp_battle_axe',          134, 0.70, 0.56)
addWeapon('legendary_monsters:somber_key',                115, 0.70, 0.56)
addWeapon('legendary_monsters:enderitium_sword',          114, 0.70, 0.56)
addWeapon('legendary_monsters:chorus_blade',              118, 0.72, 0.60)
addWeapon('legendary_monsters:dinosaur_bone_club',        148, 0.72, 0.58)
addWeapon('legendary_monsters:mossy_hammer',              165, 0.74, 0.60)
addWeapon('legendary_monsters:void_sword',                148, 0.74, 0.68)
addWeapon('legendary_monsters:withered_scythe',           150, 0.76, 0.70)
addWeapon('legendary_monsters:resurrected_javelin',       142, 0.76, 0.62)
addWeapon('legendary_monsters:wand_of_clouds',            148, 0.76, 0.74)
addWeapon('legendary_monsters:shattered_greatsword',      172, 0.78, 0.64)
addWeapon('legendary_monsters:axe_of_lightning',          166, 0.78, 0.72)
addWeapon('legendary_monsters:monstrous_anchor',          215, 0.80, 0.64)
addWeapon('legendary_monsters:soul_great_sword',          175, 0.80, 0.74)
addWeapon('legendary_monsters:the_tesseract',             188, 0.82, 0.78)
// 工具斧（不入图鉴）
addWeapon('legendary_monsters:enderitium_axe',            140, 0.70, 0.56)
// 远程大炮（持有属性）
addWeapon('legendary_monsters:sand_cannon',               null, 0.74, 0.60)
addWeapon('legendary_monsters:chorus_cannon',             null, 0.76, 0.68)
addWeapon('legendary_monsters:atom_splitter',             null, 0.82, 0.76)

// ==================== 第六章 · 始祖（标准剑 160–220 / 远程 175–260） ====================

addWeapon('cataclysm:athame',                             138, 0.85, 0.68)
addWeapon('cataclysm:black_steel_sword',                  165, 0.85, 0.68)
addWeapon('cataclysm:khopesh',                            168, 0.86, 0.70)
addWeapon('cataclysm:coral_spear',                        205, 0.86, 0.70)
addWeapon('cataclysm:tidal_claws',                        178, 0.88, 0.72)
addWeapon('cataclysm:the_annihilator',                    182, 0.90, 0.74)
addWeapon('cataclysm:the_immolator',                      182, 0.90, 0.82)
addWeapon('cataclysm:meat_shredder',                      192, 0.90, 0.74)
addWeapon('cataclysm:ancient_spear',                      200, 0.92, 0.76)
addWeapon('cataclysm:coral_bardiche',                     260, 0.92, 0.76)
addWeapon('cataclysm:astrape',                            210, 0.94, 0.84)
addWeapon('cataclysm:gauntlet_of_guard',                  202, 0.94, 0.78)
addWeapon('cataclysm:gauntlet_of_bulwark',                202, 0.94, 0.78)
addWeapon('cataclysm:gauntlet_of_maelstrom',              202, 0.94, 0.78)
addWeapon('cataclysm:infernal_forge',                     258, 0.96, 0.80)
addWeapon('cataclysm:void_forge',                         258, 0.96, 0.80)
addWeapon('cataclysm:brontes',                            258, 0.96, 0.80)
addWeapon('cataclysm:the_incinerator',                    235, 0.98, 0.88)
addWeapon('cataclysm:soul_render',                        272, 1.00, 0.92)
addWeapon('cataclysm:ceraunus',                           325, 1.00, 0.82)
// 工具斧（不入图鉴）
addWeapon('cataclysm:black_steel_axe',                    220, 0.85, 0.68)
// 灾变远程与重型武器（持有属性）
addWeapon('cataclysm:cursed_bow',                         null, 0.94, 0.86)
addWeapon('cataclysm:wrath_of_the_desert',                null, 0.94, 0.78)
addWeapon('cataclysm:laser_gatling',                      null, 0.96, 0.80)
addWeapon('cataclysm:wither_assault_shoulder_weapon',     null, 0.98, 0.82)
addWeapon('cataclysm:void_assault_shoulder_weapon',       null, 0.98, 0.88)
addWeapon('cataclysm:void_core',                          null, 0.96, 0.88)

// ==================== 启动后解析模组自定义属性 Holder（仅执行一次） ====================

function resolveCustomAttr(entry) {
  entry.resolved = true
  let opt = $BuiltInRegistries.ATTRIBUTE.getHolder($ResourceLocation.parse(entry.name))
  entry.holder = opt && typeof opt.orElse === 'function' ? opt.orElse(null) : opt
}

StartupEvents.postInit(() => {
  resolveCustomAttr(CUSTOM_ATTRS.ability)
  resolveCustomAttr(CUSTOM_ATTRS.spell)
  resolveCustomAttr(CUSTOM_ATTRS.stamina)
})

// ==================== 事件监听：覆写基础攻击力 + 施加双轨持有属性 ====================

NativeEvents.onEvent($EventPriority.LOW, $ItemAttributeModifierEvent, event => {
  const cfg = WEAPON_TABLE[event.itemStack.id]
  if (!cfg) return

  if (cfg.dmgMod) {
    event.replaceModifier(ATTR_ATTACK_DAMAGE, cfg.dmgMod, SLOT_MAINHAND)
  }

  if (cfg.abilityMod) {
    if (!CUSTOM_ATTRS.ability.resolved) resolveCustomAttr(CUSTOM_ATTRS.ability)
    if (CUSTOM_ATTRS.ability.holder) {
      event.replaceModifier(CUSTOM_ATTRS.ability.holder, cfg.abilityMod, SLOT_MAINHAND)
    }
  }

  if (cfg.spellMod) {
    if (!CUSTOM_ATTRS.spell.resolved) resolveCustomAttr(CUSTOM_ATTRS.spell)
    if (CUSTOM_ATTRS.spell.holder) {
      event.replaceModifier(CUSTOM_ATTRS.spell.holder, cfg.spellMod, SLOT_OFFHAND)
    }
  }

  if (cfg.staminaMod) {
    if (!CUSTOM_ATTRS.stamina.resolved) resolveCustomAttr(CUSTOM_ATTRS.stamina)
    if (CUSTOM_ATTRS.stamina.holder) {
      event.replaceModifier(CUSTOM_ATTRS.stamina.holder, cfg.staminaMod, SLOT_OFFHAND)
    }
  }
})
})()
