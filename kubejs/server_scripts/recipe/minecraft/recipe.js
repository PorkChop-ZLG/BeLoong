// 该脚本用于魔改 我的世界原版 的配方

ServerEvents.recipes(event => {
    // 火把花种子
    event.shaped(Item.of('minecraft:torchflower_seeds', 8), [
        'AAA',
        'ABA',
        'AAA'
    ],
        {
            A: 'minecraft:torchflower',
            B: 'minecraft:torch'
        }
    )
    // 瓶子草荚果
    event.shaped(Item.of('minecraft:pitcher_pod', 8), [
        'AAA',
        'ABA',
        'AAA'
    ],
        {
            A: 'minecraft:pitcher_plant',
            B: 'minecraft:glass_bottle'
        }
    )
    // 珠光蛙明灯
    event.shaped(Item.of('minecraft:pearlescent_froglight', 8), [
        'AAA',
        'ABA',
        'AAA'
    ],
        {
            A: 'minecraft:ochre_froglight',
            B: 'minecraft:purple_dye'
        }
    )
    // 青翠蛙明灯
    event.shaped(Item.of('minecraft:verdant_froglight', 8), [
        'AAA',
        'ABA',
        'AAA'
    ],
        {
            A: 'minecraft:ochre_froglight',
            B: 'minecraft:green_dye'
        }
    )
    // 命名牌
    event.shaped(Item.of('minecraft:name_tag', 1), [
        ' A ',
        'B  '
    ],
        {
            A: '#c:paper',
            B: '#c:nuggets'
        }
    )
    // 铜活板门改用 1.21.9 配方：2×2 四个铜锭合成 1 个
    event.remove({ id: 'minecraft:copper_trapdoor' })
    event.shaped(Item.of('minecraft:copper_trapdoor', 1), [
        '##',
        '##'
    ], {
        '#': 'minecraft:copper_ingot'
    }).id('minecraft:copper_trapdoor')
    // 蘑菇煲、蛋糕、南瓜派统一使用原版移植的标签版配方，删除只认单一物品的旧配方
    event.remove({ id: 'minecraft:mushroom_stew' })
    event.remove({ id: 'minecraft:cake' })
    event.remove({ id: 'minecraft:pumpkin_pie' })
})
