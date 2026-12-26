// 该脚本用于批量魔改 六章主线模组盔甲的「护甲值 / 装备韧性 / 最大生命值」
// 设计依据：docs/【化龙】盔甲数值设计文档.md
//
// 实现说明：
//   Minecraft 1.21.1 的 ArmorItem 及各模组护甲（铁魔法、灾变、永恒星光、冰火、龙之生存等）
//   默认属性通过 getDefaultAttributeModifiers() 提供而非 DataComponents.ATTRIBUTE_MODIFIERS；
//   若使用 ItemEvents.modification 的 addAttributeModifier 会覆写组件并吞掉原属性。
//   因此改用 NeoForge 的 ItemAttributeModifierEvent（EventPriority.HIGH），
//   先在基础阶段清除旧的 ARMOR / ARMOR_TOUGHNESS、写入新值并追加 MAX_HEALTH，
//   100% 保留所有模组原有的法力、法强、击退抗性、星光属性、套装特效，以及铁魔法升级宝珠加成。
//   所有 Java 属性 Holder / EquipmentSlotGroup / AttributeModifier 均在启动期预构建缓存，
//   热路径事件回调中零对象分配、零 Rhino 类型转换、零注册表锁查询。
//
// 明确不改：Minecraft 原版全部护甲（含 VB 铜甲）、冰火无效铜甲、冰焰龙、炽海生机、奇异饰品、首领崛起等非主线模组。

const $ItemAttributeModifierEvent = Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent')
const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const $Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const $EquipmentSlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

const ATTR_ARMOR = $Attributes.ARMOR
const ATTR_TOUGHNESS = $Attributes.ARMOR_TOUGHNESS
const ATTR_MAX_HEALTH = $Attributes.MAX_HEALTH

const SLOT_SUFFIX_STD = ['helmet', 'chestplate', 'leggings', 'boots']
const SLOT_SUFFIX_DRAGON = ['head', 'neck', 'body', 'tail']
const SLOT_GROUPS = [
  $EquipmentSlotGroup.HEAD,
  $EquipmentSlotGroup.CHEST,
  $EquipmentSlotGroup.LEGS,
  $EquipmentSlotGroup.FEET,
]
const VANILLA_SLOT_IDS = [
  $ResourceLocation.parse('minecraft:armor.helmet'),
  $ResourceLocation.parse('minecraft:armor.chestplate'),
  $ResourceLocation.parse('minecraft:armor.leggings'),
  $ResourceLocation.parse('minecraft:armor.boots'),
]
const HP_SLOT_IDS = [
  $ResourceLocation.parse('kubejs:armor_hp_head'),
  $ResourceLocation.parse('kubejs:armor_hp_chest'),
  $ResourceLocation.parse('kubejs:armor_hp_legs'),
  $ResourceLocation.parse('kubejs:armor_hp_feet'),
]
const OP_MAP = {
  add_value: $Operation.ADD_VALUE,
  add_multiplied_base: $Operation.ADD_MULTIPLIED_BASE,
  add_multiplied_total: $Operation.ADD_MULTIPLIED_TOTAL,
}

// itemId -> { slot, armorMod, toughMod, hpMod, extra?: [{ attrName, holder, resolved, mod }] }
const ARMOR_TABLE = Object.create(null)
const EXTRA_ENTRIES = []

function addPiece(id, slotIdx, armor, toughness, hp, extra) {
  let compiledExtra = null
  if (extra) {
    compiledExtra = []
    for (let j = 0; j < extra.length; j++) {
      let ex = extra[j]
      let entry = {
        attrName: ex.attr,
        holder: null,
        resolved: false,
        mod: new $AttributeModifier($ResourceLocation.parse(ex.id), ex.amount, OP_MAP[ex.op]),
      }
      compiledExtra.push(entry)
      EXTRA_ENTRIES.push(entry)
    }
  }
  ARMOR_TABLE[id] = {
    slot: SLOT_GROUPS[slotIdx],
    armorMod: armor > 0 ? new $AttributeModifier(VANILLA_SLOT_IDS[slotIdx], armor, $Operation.ADD_VALUE) : null,
    toughMod: toughness > 0 ? new $AttributeModifier(VANILLA_SLOT_IDS[slotIdx], toughness, $Operation.ADD_VALUE) : null,
    hpMod: hp > 0 ? new $AttributeModifier(HP_SLOT_IDS[slotIdx], hp, $Operation.ADD_VALUE) : null,
    extra: compiledExtra,
  }
}

function addSet(prefix, armorArr, toughArr, hpArr, suffixes, extraFn) {
  const sf = suffixes || SLOT_SUFFIX_STD
  for (let i = 0; i < 4; i++) {
    let id = `${prefix}_${sf[i]}`
    addPiece(id, i, armorArr[i], toughArr[i], hpArr[i], extraFn ? extraFn(i, id) : null)
  }
}

function addColorSets(ns, patternFn, colors, armorArr, toughArr, hpArr, suffixes) {
  colors.forEach(color => {
    addSet(`${ns}:${patternFn(color)}`, armorArr, toughArr, hpArr, suffixes)
  })
}

// ==================== 第一章 · 幼年（14–20 甲 / 0–4 韧 / +10–+14 血） ====================

// 冰火传说（不含龙钢、不含已删配方铜甲）
addSet('iceandfire:sheep', [2, 3, 2, 1], [0, 0, 0, 0], [1, 1, 1, 1])
addSet('iceandfire:armor_silver_metal', [3, 5, 4, 2], [0, 0, 0, 0], [2, 3, 2, 1])
addSet('iceandfire:dragonarmor_silver', [3, 6, 6, 2], [0, 0, 0, 0], [2, 3, 2, 1], SLOT_SUFFIX_DRAGON)

addColorSets('iceandfire', c => `${c}_troll_leather`,
  ['forest', 'frost', 'mountain'],
  [3, 6, 5, 2], [0, 1, 0, 0], [2, 3, 3, 2])

addColorSets('iceandfire', c => `deathworm_${c}`,
  ['red', 'white', 'yellow'],
  [3, 6, 5, 3], [0, 1, 1, 0], [2, 3, 3, 2])

addColorSets('iceandfire', c => `tide_${c}`,
  ['blue', 'bronze', 'deepblue', 'green', 'purple', 'red', 'teal'],
  [4, 7, 5, 3], [0, 1, 1, 1], [2, 4, 4, 2])

addColorSets('iceandfire', c => `armor_${c}`,
  ['red', 'green', 'bronze', 'gray', 'blue', 'white', 'sapphire', 'silver', 'electric', 'amethyst', 'copper', 'black'],
  [4, 7, 6, 3], [1, 1, 1, 1], [3, 5, 4, 2])

// 猛龙之居
addSet('wyrmroost:platinum',     [3, 6, 4, 2], [0, 0, 0, 0], [2, 3, 3, 2])
addSet('wyrmroost:blue_geode',   [3, 6, 5, 3], [0, 1, 1, 0], [2, 3, 3, 2])
addSet('wyrmroost:drake',        [4, 6, 5, 3], [0, 1, 1, 0], [2, 4, 4, 2])
addSet('wyrmroost:red_geode',    [4, 7, 5, 3], [0, 1, 1, 1], [2, 4, 4, 2])
addSet('wyrmroost:purple_geode', [4, 7, 6, 3], [1, 1, 1, 1], [3, 5, 4, 2])

// Mowzie 的生物
addSet('mowziesmobs:geomancer', [4, 6, 5, 3], [0, 1, 1, 0], [2, 4, 4, 2], ['beads', 'robe', 'belt', 'sandals'])
;['bliss', 'faith', 'fear', 'fury', 'misery', 'rage'].forEach(t => {
  addPiece(`mowziesmobs:umvuthana_mask_${t}`, 0, 3, 0, 3)
})
addPiece('mowziesmobs:wrought_helmet', 0, 4, 1, 4)
addPiece('mowziesmobs:sol_visage',     0, 5, 2, 5)

// ==================== 第二章 · 青年（20–26 甲 / 4–8 韧 / +20–+26 血） ====================

// 铁魔法本体
addSet('irons_spellbooks:wandering_magician', [4, 7, 6, 3], [1, 1, 1, 1], [4, 7, 6, 3])
addSet('irons_spellbooks:pumpkin',            [4, 7, 6, 3], [1, 1, 1, 1], [4, 7, 6, 3])
addSet('irons_spellbooks:wizard',             [4, 8, 6, 3], [1, 1, 1, 1], [4, 7, 6, 3])
addPiece('irons_spellbooks:wizard_hat', 0, 4, 1, 4)

;[
  'pyromancer', 'cryomancer', 'electromancer', 'archevoker',
  'cultist', 'priest', 'plagued', 'shadowwalker',
].forEach(school => {
  addSet(`irons_spellbooks:${school}`, [4, 8, 7, 3], [1, 1, 1, 1], [4, 8, 7, 3])
})
addSet('irons_spellbooks:netherite_mage', [5, 9, 7, 4], [2, 3, 2, 1], [5, 9, 7, 4])

// 铁魔法附属：东方秘术 & 旋律与典籍
addSet('iss_magicfromtheeast:taoist',      [4, 8, 7, 3], [1, 1, 1, 1], [4, 8, 7, 3])
addSet('iss_magicfromtheeast:onmyoji',     [4, 8, 7, 3], [1, 1, 1, 1], [4, 8, 7, 3])
addSet('iss_magicfromtheeast:jade_pagoda', [5, 9, 7, 4], [2, 3, 2, 1], [5, 9, 7, 4])
addSet('tunes_n_tomes:bard',               [4, 8, 7, 3], [1, 1, 1, 1], [4, 8, 7, 3])
addSet('tunes_n_tomes:melodic_mastery',    [5, 8, 7, 4], [1, 2, 2, 1], [5, 8, 7, 4])

// 铁魔法 & 东方秘术单件
addPiece('irons_spellbooks:tarnished_helmet',                    0, 4, 1, 4)
addPiece('iss_magicfromtheeast:jiangshi_hat',                    0, 4, 1, 4)
addPiece('irons_spellbooks:speed_boots',                         3, 4, 1, 4)
addPiece('iss_magicfromtheeast:mist_boots',                      3, 4, 1, 4)
addPiece('irons_spellbooks:infernal_sorcerer_chestplate',        1, 9, 2, 9)
addPiece('iss_magicfromtheeast:elemental_commander_chestplate',  1, 9, 2, 9)
addPiece('irons_spellbooks:paladin_chestplate',                  1, 10, 4, 10)

// 龙之生存：光暗龙铠（保留原 items_modification_attribute.js 的龙魔力 / 龙回魔加成）
const LIGHT_MANA = [1, 3, 2, 1]
const DARK_REGEN = [0.01, 0.03, 0.02, 0.01]
addSet('dragonsurvival:light_dragon', [5, 9, 8, 4], [2, 3, 2, 1], [5, 9, 8, 4], SLOT_SUFFIX_STD,
  (i, id) => [{ attr: 'dragonsurvival:mana', id: `kubejs:${id.split(':')[1]}_mana`, amount: LIGHT_MANA[i], op: 'add_value' }])
addSet('dragonsurvival:dark_dragon', [5, 9, 8, 4], [2, 3, 2, 1], [5, 9, 8, 4], SLOT_SUFFIX_STD,
  (i, id) => [{ attr: 'dragonsurvival:mana_regeneration', id: `kubejs:${id.split(':')[1]}_mana_regeneration`, amount: DARK_REGEN[i], op: 'add_value' }])

// ==================== 第三章 · 成年（28–36 甲 / 10–16 韧 / +40–+52 血） ====================

addSet('twilightforest:ironwood',    [6, 10, 8, 4],  [2, 3, 3, 2], [8, 14, 12, 6])
addSet('twilightforest:arctic',      [6, 11, 9, 4],  [2, 4, 4, 2], [9, 15, 13, 7])
addSet('twilightforest:steeleaf',    [6, 11, 10, 5], [2, 4, 4, 2], [9, 16, 14, 7])
addSet('twilightforest:knightmetal', [7, 12, 10, 5], [3, 5, 4, 2], [10, 17, 15, 8])
addSet('twilightforest:yeti',        [7, 12, 11, 5], [3, 6, 5, 2], [10, 18, 16, 8])
addSet('twilightforest:fiery',       [7, 13, 11, 5], [3, 6, 5, 2], [10, 18, 16, 8])
addPiece('twilightforest:naga_chestplate',    1, 11, 3, 15)
addPiece('twilightforest:naga_leggings',      2, 9,  3, 13)
addPiece('twilightforest:phantom_helmet',     0, 8,  3, 10)
addPiece('twilightforest:phantom_chestplate', 1, 13, 5, 18)

// ==================== 第四章 · 远古（38–50 甲 / 16–24 韧 / +110–+160 血） ====================

addSet('eternal_starlight:deepsilver',          [8, 13, 11, 6], [3, 6, 5, 2], [22, 39, 33, 16])
addSet('eternal_starlight:aethersent',          [8, 14, 12, 6], [4, 6, 5, 3], [24, 42, 36, 18], ['hood', 'cape', 'bottoms', 'boots'])
addSet('eternal_starlight:thermal_springstone', [8, 15, 13, 6], [4, 6, 5, 3], [25, 44, 38, 19])
addSet('eternal_starlight:glacite',             [8, 15, 13, 6], [4, 6, 5, 3], [25, 44, 38, 19])
addSet('eternal_starlight:starlit_diamond',     [9, 15, 13, 7], [4, 8, 7, 3], [28, 49, 42, 21])
addSet('eternal_starlight:unrealium',           [9, 16, 14, 7], [5, 8, 7, 4], [30, 53, 45, 22])
addPiece('eternal_starlight:air_sac_mask',          0, 7,  3, 21)
addPiece('eternal_starlight:air_sac_boots',         3, 6,  3, 15)
addPiece('eternal_starlight:amaramber_mask',        0, 8,  3, 22)
addPiece('eternal_starlight:amaramber_chestplate',  1, 14, 6, 38)
addPiece('eternal_starlight:alchemist_mask',        0, 8,  3, 22)
addPiece('eternal_starlight:alchemist_robe',        1, 14, 6, 38)

// 冰火传说：龙钢人甲 + 龙形专属最强龙铠（由第四章永恒星光锭锻造，回归 1.4 时期 50 甲 / 24 韧高定位并补齐 T4 生命加成）
addColorSets('iceandfire', c => `dragonsteel_${c}`,
  ['fire', 'ice', 'lightning'],
  [10, 16, 14, 8], [5, 8, 7, 4], [30, 53, 45, 22])

addColorSets('iceandfire', c => `dragonarmor_dragon_steel_${c}`,
  ['fire', 'ice', 'lightning'],
  [10, 13, 18, 9], [5, 7, 8, 4], [32, 42, 58, 28], SLOT_SUFFIX_DRAGON)

// ==================== 第五章 · 太古（52–58 甲 / 28–34 韧 / +250–+300 血） ====================

addSet('legendary_monsters:annihilator', [12, 20, 17, 9], [7, 12, 10, 5], [60, 105, 90, 45])
addPiece('legendary_monsters:blastproof_helmet', 0, 11, 7,  54)
addPiece('legendary_monsters:chorus_mask',       0, 11, 7,  54)
addPiece('legendary_monsters:shulker_helmet',    0, 12, 8,  56)
addPiece('legendary_monsters:mossy_chestplate',  1, 19, 10, 96)
addPiece('legendary_monsters:withered_ribcage',  1, 20, 11, 100)
addPiece('legendary_monsters:atmospheric_boots', 3, 9,  6,  42)
addPiece('legendary_monsters:fiery_boots',       3, 9,  6,  42)

// ==================== 第六章 · 始祖（66–72 甲 / 40–44 韧 / +420–+480 血） ====================

addSet('cataclysm:cursium',  [13, 23, 20, 10], [8, 14, 12, 6], [84, 147, 126, 63])
addSet('cataclysm:ignitium', [14, 25, 22, 11], [9, 15, 13, 7], [96, 168, 144, 72])
addPiece('cataclysm:ignitium_elytra_chestplate', 1, 25, 15, 168)
addPiece('cataclysm:bone_reptile_helmet',        0, 14, 9,  90)
addPiece('cataclysm:bone_reptile_chestplate',    1, 24, 15, 160)
addPiece('cataclysm:monstrous_helm',             0, 14, 9,  85)
addPiece('cataclysm:bloom_stone_pauldrons',      1, 23, 14, 150)

// ==================== 启动后解析模组自定义属性 Holder（仅执行一次） ====================

function resolveExtraHolder(ex) {
  ex.resolved = true
  let opt = $BuiltInRegistries.ATTRIBUTE.getHolder($ResourceLocation.parse(ex.attrName))
  ex.holder = opt && typeof opt.orElse === 'function' ? opt.orElse(null) : opt
}

StartupEvents.postInit(() => {
  for (let i = 0; i < EXTRA_ENTRIES.length; i++) {
    let ex = EXTRA_ENTRIES[i]
    if (!ex.resolved) resolveExtraHolder(ex)
  }
})

// ==================== 事件监听：覆写三项防御属性 + 保留原模组副属性 ====================

NativeEvents.onEvent($EventPriority.HIGH, $ItemAttributeModifierEvent, event => {
  const cfg = ARMOR_TABLE[event.itemStack.id]
  if (!cfg) return

  event.removeAllModifiersFor(ATTR_ARMOR)
  event.removeAllModifiersFor(ATTR_TOUGHNESS)

  if (cfg.armorMod) event.replaceModifier(ATTR_ARMOR, cfg.armorMod, cfg.slot)
  if (cfg.toughMod) event.replaceModifier(ATTR_TOUGHNESS, cfg.toughMod, cfg.slot)
  if (cfg.hpMod) event.replaceModifier(ATTR_MAX_HEALTH, cfg.hpMod, cfg.slot)

  if (cfg.extra) {
    for (let i = 0; i < cfg.extra.length; i++) {
      let ex = cfg.extra[i]
      if (!ex.resolved) resolveExtraHolder(ex)
      if (ex.holder) event.replaceModifier(ex.holder, ex.mod, cfg.slot)
    }
  }
})
