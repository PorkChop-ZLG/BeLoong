// 该脚本用于为 Iron的法术与魔法书 补充缺失/极稀有装备的合成配方
ServerEvents.recipes(event => {
    // 狩魔人之剑
    event.shaped(Item.of('irons_spellbooks:magehunter', 1), [
        '  A',
        'DA ',
        'CB '
    ],
        {
            A: 'irons_spellbooks:arcane_ingot',
            B: 'minecraft:emerald',
            C: 'irons_spellbooks:weapon_parts',
            D: 'irons_spellbooks:evocation_rune'
        }
    )
    // 苦痛刺剑
    event.shaped(Item.of('irons_spellbooks:misery', 1), [
        '  A',
        'BA ',
        'CD '
    ],
        {
            A: 'irons_spellbooks:arcane_ingot',
            B: 'irons_spellbooks:blood_vial',
            C: 'irons_spellbooks:weapon_parts',
            D: 'irons_spellbooks:blood_rune'
        }
    )
    // 笼手阔剑
    event.shaped(Item.of('irons_spellbooks:claymore', 1), [
        ' AA',
        'BAA',
        'CB '
    ],
        {
            A: 'irons_spellbooks:mithril_ingot',
            B: 'irons_spellbooks:arcane_ingot',
            C: 'irons_spellbooks:weapon_parts'
        }
    )
    // 黯淡皇冠
    event.shaped(Item.of('irons_spellbooks:tarnished_helmet', 1), [
        'ABA',
        'CDC',
        '   '
    ],
        {
            A: 'irons_spellbooks:arcane_ingot',
            B: 'irons_spellbooks:arcane_essence',
            C: 'minecraft:gold_ingot',
            D: 'minecraft:bone'
        }
    )
})
