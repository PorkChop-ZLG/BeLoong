// 客户端 Tooltip 提示：为经化龙重平衡调整的弓弩、特殊远程与投掷长兵标注远程伤害倍率与预期满发伤害
// 设计依据：docs/【化龙】武器数值设计文档.md（方案 A · 2026-12 定稿）

ItemEvents.modifyTooltips(event => {
  const ENTRIES = [
    // 第一章 · 幼年
    ['mowziesmobs:blowgun',                    '远程伤害已强化（原生基伤 3.0，满发约 9 + 剧毒 IV）'],
    ['mowziesmobs:ice_crystal',                '冰息伤害已强化（原生倍率 2.0×，约 12–16 DPS）'],
    ['mowziesmobs:sculptor_staff',             '土系法术伤害已强化（原生倍率 1.8×，巨石约 12–15）'],
    ['iceandfire:tide_trident',                '投掷伤害倍率 1.5×（满投约 15）'],

    // 第二章 · 青年
    ['irons_spellbooks:autoloader_crossbow',   '远程伤害倍率 2.8×（满发约 18–25）'],
    ['iss_magicfromtheeast:repeating_crossbow','远程伤害倍率 2.2×（连发单箭约 14–20）'],

    // 第三章 · 成年
    ['twilightforest:ender_bow',               '远程伤害倍率 4.5×（满蓄约 27–36）'],
    ['twilightforest:seeker_bow',              '远程伤害倍率 8.5×（满蓄追踪约 26–34）'],
    ['twilightforest:ice_bow',                 '远程伤害倍率 5.0×（满蓄约 30–40）'],
    ['twilightforest:triple_bow',              '远程伤害倍率 3.0×（单箭约 15，三箭全中约 45）'],
    ['twilightforest:twilight_scepter',        '魔法弹伤害倍率 4.5×（每发约 27）'],

    // 第四章 · 远古
    ['eternal_starlight:bow_of_blood',         '远程伤害倍率 10.0×（满蓄约 60–80）'],
    ['eternal_starlight:glistering_bow',       '远程伤害倍率 9.5×（满蓄约 66–88）'],
    ['eternal_starlight:flowglaze_bow',        '远程伤害倍率 8.0×（随飞行距离增伤，远射约 100+）'],
    ['eternal_starlight:starfall_longbow',     '远程伤害倍率 10.5×（满蓄约 63–85 + 落星）'],
    ['eternal_starlight:moonring_bow',         '远程伤害倍率 10.0×（满蓄约 83–110 + 月棘）'],
    ['eternal_starlight:starfire_crossbow',    '远程伤害倍率 10.0×（满发约 71）'],
    ['eternal_starlight:crystal_crossbow',     '远程伤害倍率 8.0×（满发约 77）'],
    ['eternal_starlight:mechanical_crossbow',  '远程伤害倍率 7.5×（满发约 83）'],
    ['eternal_starlight:unrealium_crossbow',   '远程伤害倍率 8.0×（满发约 90+）'],
    ['eternal_starlight:wilted_crossbow',      '远程伤害倍率 6.5×（满发约 107）'],
    ['eternal_starlight:seeds_launcher',       '散弹伤害倍率 7.0×（6 发贴脸全中约 65–85）'],
    ['eternal_starlight:energy_boomerang',     '投掷伤害倍率 9.0×（投掷约 70–85）'],
    ['eternal_starlight:malarite_spear',       '投掷伤害倍率 8.0×'],
    ['eternal_starlight:pungency_fruit_spear', '投掷伤害倍率 8.5×'],

    // 第五章 · 太古
    ['legendary_monsters:sand_cannon',         '炮弹伤害倍率 14.0×（直击约 112 + 爆炸溅射）'],
    ['legendary_monsters:chorus_cannon',       '炮弹伤害倍率 15.0×（直击约 120 + 紫颂爆炸）'],
    ['legendary_monsters:atom_splitter',       '光束伤害已强化（原生倍率 8.0×，基伤 160）'],
    ['legendary_monsters:resurrected_javelin', '投掷伤害倍率 14.0×'],

    // 第六章 · 始祖
    ['cataclysm:cursed_bow',                   '咒魂箭伤害 190（特殊箭倍率 24.0×）'],
    ['cataclysm:wrath_of_the_desert',          '沙暴投射伤害已强化至 175'],
    ['cataclysm:laser_gatling',                '高频激光单发伤害已强化至 45'],
    ['cataclysm:wither_assault_shoulder_weapon','重型导弹伤害已强化至 260'],
    ['cataclysm:void_assault_shoulder_weapon', '虚空符文伤害已强化至 110'],
    ['cataclysm:void_core',                    '虚空符文伤害已强化至 110'],
    ['cataclysm:coral_spear',                  '投掷伤害倍率 20.0×'],
    ['cataclysm:coral_bardiche',               '投掷伤害倍率 22.0×'],
  ]

  for (let i = 0; i < ENTRIES.length; i++) {
    let row = ENTRIES[i]
    event.add(row[0], [Text.gold('✦ 化龙重平衡 · ').append(Text.yellow(row[1]))])
  }
})
