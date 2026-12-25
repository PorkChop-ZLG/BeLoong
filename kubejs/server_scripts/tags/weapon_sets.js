// 武器图鉴合并标签（将冰火食人妖 7 种同数值巨兵合并为单节点，持有任意一种即可完成）
ServerEvents.tags('item', event => {
  ;['axe', 'hammer', 'column', 'column_forest', 'column_frost', 'trunk', 'trunk_frost'].forEach(w => {
    event.add('beloong:iaf_troll_weapons', `iceandfire:troll_weapon_${w}`)
  })
})
