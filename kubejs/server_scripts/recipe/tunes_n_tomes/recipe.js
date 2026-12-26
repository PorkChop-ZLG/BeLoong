// 该脚本用于为 旋律与典籍 的旋律掌控套补充锻造台进阶配方
ServerEvents.recipes(event => {
    // 旋律掌控兜帽
    event.smithing(
        'tunes_n_tomes:melodic_mastery_helmet',
        'tunes_n_tomes:melody_rune',
        'tunes_n_tomes:bard_helmet',
        'irons_spellbooks:arcane_ingot'
    )
    // 旋律掌控长袍
    event.smithing(
        'tunes_n_tomes:melodic_mastery_chestplate',
        'tunes_n_tomes:melody_rune',
        'tunes_n_tomes:bard_chestplate',
        'irons_spellbooks:arcane_ingot'
    )
    // 旋律掌控护腿
    event.smithing(
        'tunes_n_tomes:melodic_mastery_leggings',
        'tunes_n_tomes:melody_rune',
        'tunes_n_tomes:bard_leggings',
        'irons_spellbooks:arcane_ingot'
    )
    // 旋律掌控靴子
    event.smithing(
        'tunes_n_tomes:melodic_mastery_boots',
        'tunes_n_tomes:melody_rune',
        'tunes_n_tomes:bard_boots',
        'irons_spellbooks:arcane_ingot'
    )
})
