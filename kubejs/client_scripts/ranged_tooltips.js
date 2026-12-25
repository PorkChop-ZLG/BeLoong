// 客户端 Tooltip 提示：为经化龙重平衡调整的弓弩、特殊远程与投掷长兵标注远程伤害倍率与预期满发伤害
// 设计依据：docs/【化龙】武器数值设计文档.md（双 100 上限版 · 2026-12 定稿）

;(() => {
ItemEvents.modifyTooltips(event => {
  const ENTRIES = [
    // 第一章 · 幼年
    ['mowziesmobs:blowgun',                    '远程伤害已强化（原生基伤 2.5，满发约 8 + 剧毒 IV）'],
    ['mowziesmobs:ice_crystal',                '冰息伤害已强化（原生倍率 1.6×，约 10–13 DPS）'],
    ['mowziesmobs:sculptor_staff',             '土系法术伤害已强化（原生倍率 1.5×，巨石约 10–12）'],
    ['iceandfire:tide_trident',                '投掷伤害倍率 1.3×（满投约 13）'],

    // 第二章 · 青年
    ['irons_spellbooks:autoloader_crossbow',   '远程伤害倍率 2.0×（满发约 13–18）'],
    ['iss_magicfromtheeast:repeating_crossbow','远程伤害倍率 1.6×（连发单箭约 10–14）'],
    ['iceandfire:dragonbone_bow',              '远程伤害倍率 3.0×（普通箭满蓄约 18；龙骨箭保留原版 10 基伤）'],

    // 第三章 · 成年
    ['twilightforest:ender_bow',               '远程伤害倍率 3.2×（满蓄约 19–25）'],
    ['twilightforest:seeker_bow',              '远程伤害倍率 6.0×（满蓄追踪约 18–24）'],
    ['twilightforest:ice_bow',                 '远程伤害倍率 3.5×（满蓄约 21–28）'],
    ['twilightforest:triple_bow',              '远程伤害倍率 2.0×（单箭约 10，三箭全中约 30）'],
    ['twilightforest:twilight_scepter',        '魔法弹伤害倍率 3.2×（每发约 19）'],

    // 第四章 · 远古
    ['eternal_starlight:bow_of_blood',         '远程伤害倍率 5.0×（满蓄约 30–40）'],
    ['eternal_starlight:glistering_bow',       '远程伤害倍率 4.8×（满蓄约 33–44）'],
    ['eternal_starlight:flowglaze_bow',        '远程伤害倍率 4.0×（随飞行距离增伤，远射约 50+）'],
    ['eternal_starlight:starfall_longbow',     '远程伤害倍率 5.2×（满蓄约 31–42 + 落星）'],
    ['eternal_starlight:moonring_bow',         '远程伤害倍率 5.0×（满蓄约 41–55 + 月棘）'],
    ['eternal_starlight:starfire_crossbow',    '远程伤害倍率 5.0×（满发约 35）'],
    ['eternal_starlight:crystal_crossbow',     '远程伤害倍率 4.0×（满发约 38）'],
    ['eternal_starlight:mechanical_crossbow',  '远程伤害倍率 3.8×（满发约 42）'],
    ['eternal_starlight:unrealium_crossbow',   '远程伤害倍率 4.0×（满发约 45+）'],
    ['eternal_starlight:wilted_crossbow',      '远程伤害倍率 3.0×（满发约 50）'],
    ['eternal_starlight:seeds_launcher',       '散弹伤害倍率 3.5×（6 发贴脸全中约 32–42）'],
    ['eternal_starlight:energy_boomerang',     '投掷伤害倍率 4.5×（投掷约 35–42）'],
    ['eternal_starlight:malarite_spear',       '投掷伤害倍率 4.0×'],
    ['eternal_starlight:pungency_fruit_spear', '投掷伤害倍率 4.2×'],

    // 第五章 · 太古
    ['legendary_monsters:sand_cannon',         '炮弹伤害倍率 6.5×（直击约 52 + 爆炸溅射）'],
    ['legendary_monsters:chorus_cannon',       '炮弹伤害倍率 7.0×（直击约 56 + 紫颂爆炸）'],
    ['legendary_monsters:atom_splitter',       '光束伤害已强化（原生倍率 3.8×，光束 76 / 炸弹 53）'],
    ['legendary_monsters:resurrected_javelin', '投掷伤害倍率 6.0×'],

    // 第六章 · 始祖
    ['cataclysm:cursed_bow',                   '咒魂箭伤害 82（特殊箭倍率 10.0×）'],
    ['cataclysm:wrath_of_the_desert',          '沙暴投射伤害已强化至 78'],
    ['cataclysm:laser_gatling',                '高频激光单发伤害已强化至 22'],
    ['cataclysm:wither_assault_shoulder_weapon','重型导弹伤害已强化至 100'],
    ['cataclysm:void_assault_shoulder_weapon', '虚空符文伤害已强化至 48'],
    ['cataclysm:void_core',                    '虚空符文伤害已强化至 48'],
    ['cataclysm:coral_spear',                  '投掷伤害倍率 8.5×'],
    ['cataclysm:coral_bardiche',               '投掷伤害倍率 9.5×'],
  ]

  for (let i = 0; i < ENTRIES.length; i++) {
    let row = ENTRIES[i]
    event.add(row[0], [Text.gold('✦ 化龙重平衡 · ').append(Text.yellow(row[1]))])
  }
})
})()
