// 该脚本用于魔改 未至之地 的配方

ServerEvents.recipes(event => {
    // 覆苔石头
    event.remove({ id: 'regions_unexplored:mossy_stone' })
    event.shapeless(
        Item.of('regions_unexplored:mossy_stone', 1),
        [
            'minecraft:stone',
            'regions_unexplored:kapok_vines'
        ]
    )
    // 删除大型黄色具生荧菇合成染料的配方，只保留合成小蘑菇的配方
    event.remove({ id: 'regions_unexplored:yellow_dye_from_tall_yellow_bioshroom' })
    // 未至之地的竹板配方与原版重复（未至之地已把自家竹子加进 #minecraft:bamboo_blocks），删除
    event.remove({ id: 'regions_unexplored:bamboo_planks' })
    // 黑石簇改用磨制黑石按钮合成，避免与原版磨制黑石（2x2黑石）配方冲突
    event.remove({ id: 'regions_unexplored:blackstone_cluster' })
    event.shaped(Item.of('regions_unexplored:blackstone_cluster', 2), [
        'AA',
        'AA'
    ], {
        A: 'minecraft:polished_blackstone_button'
    }).id('regions_unexplored:blackstone_cluster')
})
