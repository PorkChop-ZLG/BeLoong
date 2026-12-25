// 该脚本用于魔改 群青 的配方
ServerEvents.recipes(event => {
    // 包子
    event.shapeless(
        Item.of('ultramarine:baozi', 3),
        [
            '#c:dough',
            '#c:foods/cooked_meat'
        ]
    )
    event.shapeless(
        Item.of('ultramarine:baozi', 3),
        [
            '#c:dough',
            '#c:foods/cabbage'
        ]
    )
    // 东方秘术的玉 合成 群青的玉
    event.shapeless(
        Item.of('ultramarine:jade', 2),
        [
            'iss_magicfromtheeast:jade',
            'iss_magicfromtheeast:jade'
        ]
    )
    // 群青的玉 合成 东方秘术的玉
    event.shapeless(
        Item.of('iss_magicfromtheeast:jade', 2),
        [
            'ultramarine:jade',
            'ultramarine:jade'
        ]
    )
    // 粗赤铁 = 熔炉 = 铁锭
    event.smelting('minecraft:iron_ingot', 'ultramarine:raw_hematite', 0.7, 200)
    // 赤铁矿 = 熔炉 = 铁锭
    event.smelting('minecraft:iron_ingot', 'ultramarine:hematite_ore', 0.7, 200)
    // 深层赤铁矿 = 熔炉 = 铁锭
    event.smelting('minecraft:iron_ingot', 'ultramarine:deepslate_hematite_ore', 0.7, 200)
    // 粗赤铁 = 高炉 = 铁锭
    event.blasting('minecraft:iron_ingot', 'ultramarine:raw_hematite', 0.7, 100)
    // 赤铁矿 = 高炉 = 铁锭
    event.blasting('minecraft:iron_ingot', 'ultramarine:hematite_ore', 0.7, 100)
    // 深层赤铁矿 = 高炉 = 铁锭
    event.blasting('minecraft:iron_ingot', 'ultramarine:deepslate_hematite_ore', 0.7, 100)
    // 石英 + 白松石粉 = 砖窑 = 石英块
    event.custom(
        {
            "type": "ultramarine:composite_smelting",
            "cookingtime": 6000,
            "experience": 10.0,
            "primary_ingredient": {
                "item": "minecraft:quartz"
            },
            "result": {
                "count": 1,
                "id": "minecraft:quartz_block"
            },
            "secondary_ingredient": {
                "item": "ultramarine:magnesite_dust"
            }
        }
    )
    // 铁锭 + 赤铁粉 = 砖窑 = 铁块
    event.custom(
        {
            "type": "ultramarine:composite_smelting",
            "cookingtime": 6000,
            "experience": 10.0,
            "primary_ingredient": {
                "item": "minecraft:iron_ingot"
            },
            "result": {
                "count": 1,
                "id": "minecraft:iron_block"
            },
            "secondary_ingredient": {
                "item": "ultramarine:hematite_dust"
            }
        }
    )
    // 青金石 + 钴粉 = 砖窑 = 青金石块
    event.custom(
        {
            "type": "ultramarine:composite_smelting",
            "cookingtime": 6000,
            "experience": 10.0,
            "primary_ingredient": {
                "item": "minecraft:lapis_lazuli"
            },
            "result": {
                "count": 1,
                "id": "minecraft:lapis_block"
            },
            "secondary_ingredient": {
                "item": "ultramarine:cobalt_dust"
            }
        }
    )
    // 乌木小桌 避免与通用小桌的同形配方冲突
    event.remove({ id: 'ultramarine:small_ebony_table' })
    event.shaped(Item.of('ultramarine:small_ebony_table', 1), [
        'ABA',
        'ACA'
    ], {
        A: 'minecraft:stick',
        B: 'ultramarine:polished_ebony_plank',
        C: 'ultramarine:wooden_frame'
    }).id('ultramarine:small_ebony_table')
    // 大型绿色爬山虎的配方材料写错了（原来是小型红色爬山虎），改为小型绿色爬山虎
    event.remove({ id: 'ultramarine:large_green_ivy' })
    event.shaped(Item.of('ultramarine:large_green_ivy', 1), [
        'I',
        'I',
        'I'
    ], {
        I: 'ultramarine:small_green_ivy'
    }).id('ultramarine:large_green_ivy')
})
