// 该脚本用于对六章主线弓弩、特殊远程与投掷长兵施加护甲前伤害倍率
// 设计依据：docs/【化龙】武器数值设计文档.md（双 100 上限版 · 2026-12 定稿）
//
// 实现说明：
//   监听 NeoForge 的 LivingIncomingDamageEvent（位于护甲、韧性、盾牌格挡、保护与抗性减伤之前），
//   仅在「攻击者为玩家」且「直接伤害实体 != 攻击者（即投射物/远程命中，防止误放大近战挥击）」时生效。
//   - 使用 KubeJS 7 @RemapForJS 映射后的安全方法：
//       source.getPlayer()      <- DamageSourceMixin#kjs$getPlayer()（非玩家返回 null）
//       source.getImmediate()   <- DamageSource#getDirectEntity()
//       direct.getType()        <- EntityKJS#kjs$getType()（直接返回字符串实体 ID）
//       weapon.getId()          <- ItemStackKJS#kjs$getId()（直接返回字符串物品 ID）
//   - 已有原生 toml 伤害配置的武器（Mowzie 吹筒/冰霜结晶/地卜师法杖、传奇原子分裂器、灾变 6 把特殊远程）
//     直接通过原生配置调值，不在本脚本重复倍增（cataclysm:phantom_arrow 显式放行 1.0x）。
//   - 冰火 2.2.3 龙骨长弓（iceandfire:dragonbone_bow）定位为第二章远程毕业弓（普通箭 3.0x，满蓄约 18）；
//     龙骨箭实体（iceandfire:dragon_arrow）显式放行 1.0x，完整保留其自身 10 点基伤不作修改。

;(() => {
const $LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

// 按直接投射物实体 ID 匹配的倍率（优先级高于 weaponItem）
// 值为 1.0 表示显式放行（防止走下面的 weaponItem 表造成修改或双重倍增）
const PROJECTILE_MULT = Object.create(null)

// 第一章
PROJECTILE_MULT['iceandfire:tide_trident'] = 1.3

// 第二章
PROJECTILE_MULT['iceandfire:dragon_arrow'] = 1.0 // 不修改龙骨箭，保留其自身 10 点固定基伤

// 第三章
PROJECTILE_MULT['twilightforest:wand_bolt'] = 3.2

// 第四章（注：crescent_spear 为激流冲刺，原版已按玩家 ATTACK_DAMAGE * 1.5 结算，无需重复倍增）
PROJECTILE_MULT['eternal_starlight:malarite_spear'] = 4.0
PROJECTILE_MULT['eternal_starlight:pungency_fruit_spear'] = 4.2
PROJECTILE_MULT['eternal_starlight:energy_boomerang'] = 4.5

// 第五章
PROJECTILE_MULT['legendary_monsters:bomb'] = 6.5
PROJECTILE_MULT['legendary_monsters:chorus_bomb'] = 7.0
PROJECTILE_MULT['legendary_monsters:resurrected_javelin'] = 6.0

// 第六章
PROJECTILE_MULT['cataclysm:phantom_arrow'] = 1.0 // 已由 cataclysm-common.toml cursed_bow_damage=82.0 控制
PROJECTILE_MULT['cataclysm:coral_spear'] = 8.5
PROJECTILE_MULT['cataclysm:coral_bardiche'] = 9.5

// 按发射武器物品 ID（DamageSource.getWeaponItem().getId()）匹配的倍率
const WEAPON_RANGED_MULT = Object.create(null)

// 第二章
WEAPON_RANGED_MULT['irons_spellbooks:autoloader_crossbow'] = 2.0
WEAPON_RANGED_MULT['iss_magicfromtheeast:repeating_crossbow'] = 1.6
WEAPON_RANGED_MULT['iceandfire:dragonbone_bow'] = 3.0

// 第三章
WEAPON_RANGED_MULT['twilightforest:ender_bow'] = 3.2
WEAPON_RANGED_MULT['twilightforest:seeker_bow'] = 6.0
WEAPON_RANGED_MULT['twilightforest:ice_bow'] = 3.5
WEAPON_RANGED_MULT['twilightforest:triple_bow'] = 2.0

// 第四章
WEAPON_RANGED_MULT['eternal_starlight:bow_of_blood'] = 5.0
WEAPON_RANGED_MULT['eternal_starlight:glistering_bow'] = 4.8
WEAPON_RANGED_MULT['eternal_starlight:flowglaze_bow'] = 4.0
WEAPON_RANGED_MULT['eternal_starlight:starfall_longbow'] = 5.2
WEAPON_RANGED_MULT['eternal_starlight:moonring_bow'] = 5.0
WEAPON_RANGED_MULT['eternal_starlight:starfire_crossbow'] = 5.0
WEAPON_RANGED_MULT['eternal_starlight:crystal_crossbow'] = 4.0
WEAPON_RANGED_MULT['eternal_starlight:mechanical_crossbow'] = 3.8
WEAPON_RANGED_MULT['eternal_starlight:unrealium_crossbow'] = 4.0
WEAPON_RANGED_MULT['eternal_starlight:wilted_crossbow'] = 3.0
WEAPON_RANGED_MULT['eternal_starlight:seeds_launcher'] = 3.5

// 第六章（仅在咒魂弓射出非普通箭时兜底生效；普通箭走 phantom_arrow=1.0 放行）
WEAPON_RANGED_MULT['cataclysm:cursed_bow'] = 10.0

NativeEvents.onEvent($EventPriority.HIGH, $LivingIncomingDamageEvent, event => {
  const source = event.getSource()
  if (!source) return

  const attacker = source.getPlayer()
  if (!attacker) return

  const direct = source.getImmediate()
  // 必须为间接/投射物伤害，排除近战挥击误放大
  if (!direct || direct === attacker) return

  let mult = 0
  const projId = direct.getType()
  if (projId) {
    const pMult = PROJECTILE_MULT[projId]
    if (pMult !== undefined) {
      if (pMult === 1.0) return
      mult = pMult
    }
  }

  if (mult === 0) {
    const weapon = source.getWeaponItem()
    if (weapon && !weapon.isEmpty()) {
      const wMult = WEAPON_RANGED_MULT[weapon.getId()]
      if (wMult !== undefined) {
        mult = wMult
      }
    }
  }

  if (mult > 0 && mult !== 1.0) {
    event.setAmount(event.getAmount() * mult)
  }
})
})()
