// 该脚本用于魔改 冰火传说社区版 的配方
ServerEvents.recipes(event => {
    // 异兽手记
    event.remove({ id: 'iceandfire:bestiary' })
    event.shaped(Item.of('iceandfire:bestiary', 1), [
        'AAA',
        'B  ',
        '   '
    ],
        {
            A: 'dragonsurvival:elder_dragon_dust',
            B: 'minecraft:book'
        }
    )
    // 三种龙血
    event.shapeless(
        Item.of('iceandfire:fire_dragon_blood', 2),
        [
            'iceandfire:fire_dragon_blood',
            'twilightforest:fiery_blood'
        ]
    )
    event.shapeless(
        Item.of('iceandfire:ice_dragon_blood', 2),
        [
            'iceandfire:ice_dragon_blood',
            'twilightforest:fiery_blood'
        ]
    )
    event.shapeless(
        Item.of('iceandfire:lightning_dragon_blood', 2),
        [
            'iceandfire:lightning_dragon_blood',
            'twilightforest:fiery_blood'
        ]
    )

    // 删除与 VanillaBackport 铜装备冲突的铜装备配方（物品与战利品保留）
    const copperGearRecipes = [
        'iceandfire:copper_sword',
        'iceandfire:copper_axe',
        'iceandfire:copper_pickaxe',
        'iceandfire:copper_shovel',
        'iceandfire:copper_hoe',
        'iceandfire:armor_copper_metal_helmet',
        'iceandfire:armor_copper_metal_chestplate',
        'iceandfire:armor_copper_metal_leggings',
        'iceandfire:armor_copper_metal_boots'
    ]
    copperGearRecipes.forEach(id => event.remove({ id: id }))

    // 铜粒统一为原版移植的铜粒：删除冰火的铜粒转换配方
    event.remove({ id: 'iceandfire:copper_ingot_to_nuggets' })
    event.remove({ id: 'iceandfire:copper_nuggets_to_ingot' })
    // 冰火铜装备的熔炼产物也改为原版铜粒
    event.replaceOutput({ id: 'iceandfire:furnace/copper_nugget' }, 'iceandfire:copper_nugget', 'minecraft:copper_nugget')
    event.replaceOutput({ id: 'iceandfire:furnace/copper_nugget_blasting' }, 'iceandfire:copper_nugget', 'minecraft:copper_nugget')
})
