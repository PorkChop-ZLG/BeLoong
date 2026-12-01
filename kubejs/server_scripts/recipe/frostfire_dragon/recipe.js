// 该脚本用于魔改 龙之生存：冰焰龙 的配方
ServerEvents.recipes(event => {
    // 删除黑曜石砖合成配方，与灾变的黑曜石砖配方冲突，保留灾变版本（切石配方仍可获得）
    event.remove({ id: 'frostfire_dragon:obsidian_bricks' })
})
