// 该脚本用于批量魔改 物品的特殊属性（手持时生效的 attribute 修饰符）
// 写法：item.addAttributeModifier(属性, { id, amount, operation }, 槽位)
//   operation：'add_value'（加法）| 'add_multiplied_base'（按基础值乘）| 'add_multiplied_total'（按总值乘）
//   槽位：'any' | 'mainhand' | 'offhand' | 'hand' | 'head' | 'chest' | 'legs' | 'feet' | 'armor' | 'body'
//
// 注：
//   - 武器的伤害与持有属性已统一并入 weapons.js
//   - 光暗龙铠的魔力/回魔属性已迁入 armors.js（通过 ItemAttributeModifierEvent 施加，避免覆写组件吞掉护甲原值）

ItemEvents.modification(event => {
  // ========== 弑龙者之刃：主手加技能伤害，副手加飞行耐力 ==========
  event.modify('dragonsurvival:dragon_hunter_sword', item => {
    item.addAttributeModifier('dragonsurvival:dragon_ability_damage', { id: 'kubejs:dragon_hunter_sword_dragon_ability_damage', amount: 0.5, operation: 'add_value' }, 'mainhand')
    item.addAttributeModifier('dragonsurvival:flight_stamina', { id: 'kubejs:dragon_hunter_sword_flight_stamina', amount: 1, operation: 'add_value' }, 'offhand')
  })
})
