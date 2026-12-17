// 该脚本用于对六章主线弓弩、特殊远程与投掷长兵施加护甲前伤害倍率
// 设计依据：docs/【化龙】武器数值设计文档.md（方案 A · 2026-12 定稿）
//
// 实现说明：
//   监听 NeoForge 的 LivingIncomingDamageEvent（位于护甲、韧性、盾牌格挡、保护与抗性减伤之前），
//   仅在「攻击者为玩家」且「直接伤害实体 != 攻击者（即投射物/远程命中，防止误放大近战挥击）」时生效。
//   - 已有原生 toml 伤害配置的武器（Mowzie 吹筒/冰霜结晶/地卜师法杖、传奇原子分裂器、灾变 6 把特殊远程）
//     直接通过原生配置调值，不在本脚本重复倍增（cataclysm:phantom_arrow 显式放行 1.0x）。
//   - 冰火龙骨长弓（iceandfire:dragonbone_bow）因上游 2.2.2 力量附魔双重加算 + 龙骨箭写死 10 伤 bug
//     已上报等待上游修复，此处暂不修改。

;(() => {
const $LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $Player = Java.loadClass('net.minecraft.world.entity.player.Player')
const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

// 按直接投射物实体 ID 匹配的倍率（优先级高于 weaponItem）
// 值为 1.0 表示显式放行（防止走下面的 weaponItem 表造成双重倍增）
const PROJECTILE_MULT = Object.create(null)

// 第一章
PROJECTILE_MULT['iceandfire:tide_trident'] = 1.5

// 第三章
PROJECTILE_MULT['twilightforest:wand_bolt'] = 4.5

// 第四章（注：crescent_spear 为激流冲刺，原版已按玩家 ATTACK_DAMAGE * 1.5 结算，无需重复倍增）
PROJECTILE_MULT['eternal_starlight:malarite_spear'] = 8.0
PROJECTILE_MULT['eternal_starlight:pungency_fruit_spear'] = 8.5
PROJECTILE_MULT['eternal_starlight:energy_boomerang'] = 9.0

// 第五章
PROJECTILE_MULT['legendary_monsters:bomb'] = 14.0
PROJECTILE_MULT['legendary_monsters:chorus_bomb'] = 15.0
PROJECTILE_MULT['legendary_monsters:resurrected_javelin'] = 14.0

// 第六章
PROJECTILE_MULT['cataclysm:phantom_arrow'] = 1.0 // 已由 cataclysm-common.toml cursed_bow_damage=190.0 控制
PROJECTILE_MULT['cataclysm:coral_spear'] = 20.0
PROJECTILE_MULT['cataclysm:coral_bardiche'] = 22.0

// 按发射武器物品 ID（DamageSource.getWeaponItem()）匹配的倍率
const WEAPON_RANGED_MULT = Object.create(null)

// 注：iceandfire:dragonbone_bow 龙骨长弓上游 2.2.2 存在力量附魔双重加算 + 龙骨箭写死 10 伤 bug，
// 已上报等待上游修复，此处暂不纳入倍率表。

// 第二章
WEAPON_RANGED_MULT['irons_spellbooks:autoloader_crossbow'] = 2.8
WEAPON_RANGED_MULT['iss_magicfromtheeast:repeating_crossbow'] = 2.2

// 第三章
WEAPON_RANGED_MULT['twilightforest:ender_bow'] = 4.5
WEAPON_RANGED_MULT['twilightforest:seeker_bow'] = 8.5
WEAPON_RANGED_MULT['twilightforest:ice_bow'] = 5.0
WEAPON_RANGED_MULT['twilightforest:triple_bow'] = 3.0

// 第四章
WEAPON_RANGED_MULT['eternal_starlight:bow_of_blood'] = 10.0
WEAPON_RANGED_MULT['eternal_starlight:glistering_bow'] = 9.5
WEAPON_RANGED_MULT['eternal_starlight:flowglaze_bow'] = 8.0
WEAPON_RANGED_MULT['eternal_starlight:starfall_longbow'] = 10.5
WEAPON_RANGED_MULT['eternal_starlight:moonring_bow'] = 10.0
WEAPON_RANGED_MULT['eternal_starlight:starfire_crossbow'] = 10.0
WEAPON_RANGED_MULT['eternal_starlight:crystal_crossbow'] = 8.0
WEAPON_RANGED_MULT['eternal_starlight:mechanical_crossbow'] = 7.5
WEAPON_RANGED_MULT['eternal_starlight:unrealium_crossbow'] = 8.0
WEAPON_RANGED_MULT['eternal_starlight:wilted_crossbow'] = 6.5
WEAPON_RANGED_MULT['eternal_starlight:seeds_launcher'] = 7.0

// 第六章（仅在咒魂弓射出非普通箭时兜底生效；普通箭走 phantom_arrow=1.0 放行）
WEAPON_RANGED_MULT['cataclysm:cursed_bow'] = 24.0

NativeEvents.onEvent($EventPriority.HIGH, $LivingIncomingDamageEvent, event => {
  const source = event.getSource()
  if (!source) return

  const attacker = source.getEntity()
  if (!(attacker instanceof $Player)) return

  const direct = source.getDirectEntity()
  // 必须为间接/投射物伤害，排除近战挥击误放大
  if (!direct || direct === attacker) return

  let mult = 0
  const projKey = $BuiltInRegistries.ENTITY_TYPE.getKey(direct.getType())
  if (projKey) {
    const pMult = PROJECTILE_MULT[projKey.toString()]
    if (pMult !== undefined) {
      if (pMult === 1.0) return
      mult = pMult
    }
  }

  if (mult === 0) {
    const weapon = source.getWeaponItem()
    if (weapon && !weapon.isEmpty()) {
      const itemKey = $BuiltInRegistries.ITEM.getKey(weapon.getItem())
      if (itemKey) {
        const wMult = WEAPON_RANGED_MULT[itemKey.toString()]
        if (wMult !== undefined) {
          mult = wMult
        }
      }
    }
  }

  if (mult > 0 && mult !== 1.0) {
    event.setAmount(event.getAmount() * mult)
  }
})
})()
