// 多色护甲套装合并标签（供 FTB 盔甲图鉴通过进度触发任意颜色识别）
ServerEvents.tags('item', event => {
  const SLOTS_STD = ['helmet', 'chestplate', 'leggings', 'boots']
  const SLOTS_DRAGON = ['head', 'neck', 'body', 'tail']

  function addMultiColorTags(tagBase, modNs, patternFn, colors, slots) {
    const sf = slots || SLOTS_STD
    sf.forEach(s => {
      colors.forEach(c => {
        event.add(`beloong:${tagBase}_${s}`, `${modNs}:${patternFn(c)}_${s}`)
      })
    })
  }

  // 第一章：冰火食人妖皮套 (3种)
  addMultiColorTags('iaf_troll', 'iceandfire', c => `${c}_troll_leather`,
    ['forest', 'frost', 'mountain'])

  // 第一章：冰火死亡蠕虫壳套 (3色)
  addMultiColorTags('iaf_deathworm', 'iceandfire', c => `deathworm_${c}`,
    ['red', 'white', 'yellow'])

  // 第一章：冰火潮卫海蟒套 (7色)
  addMultiColorTags('iaf_tide', 'iceandfire', c => `tide_${c}`,
    ['blue', 'bronze', 'deepblue', 'green', 'purple', 'red', 'teal'])

  // 第一章：冰火龙鳞套 (12色)
  addMultiColorTags('iaf_dragonscale', 'iceandfire', c => `armor_${c}`,
    ['red', 'green', 'bronze', 'gray', 'blue', 'white', 'sapphire', 'silver', 'electric', 'amethyst', 'copper', 'black'])

  // 第一章：Mowzie 部落面具 (6种)
  ;['bliss', 'faith', 'fear', 'fury', 'misery', 'rage'].forEach(t => {
    event.add('beloong:mowzie_umvuthana_mask', `mowziesmobs:umvuthana_mask_${t}`)
  })

  // 第二章：冰火龙钢人甲 (3系)
  addMultiColorTags('iaf_dragonsteel', 'iceandfire', c => `dragonsteel_${c}`,
    ['fire', 'ice', 'lightning'])

  // 第二章：冰火龙钢最强龙铠 (3系)
  addMultiColorTags('iaf_dragonsteel_dragonarmor', 'iceandfire', c => `dragonarmor_dragon_steel_${c}`,
    ['fire', 'ice', 'lightning'], SLOTS_DRAGON)

  // 第二章：铁魔法巫师头盔/帽二选一
  event.add('beloong:iss_wizard_head', 'irons_spellbooks:wizard_helmet')
  event.add('beloong:iss_wizard_head', 'irons_spellbooks:wizard_hat')
})
