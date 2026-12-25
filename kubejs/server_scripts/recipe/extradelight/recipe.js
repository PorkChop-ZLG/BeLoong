// 该脚本用于魔改 额外乐事 的配方
ServerEvents.recipes(event => {
    // 勺子原配方与长矛占格完全相同（右上材料、中心与左下木棍），改为镜像对角线避免与长矛冲突
    const spoons = [
        { id: 'extradelight:wooden_spoon', material: '#minecraft:planks' },
        { id: 'extradelight:stone_spoon', material: '#c:stones' },
        { id: 'extradelight:iron_spoon', material: '#c:ingots/iron' },
        { id: 'extradelight:gold_spoon', material: '#c:ingots/gold' },
        { id: 'extradelight:diamond_spoon', material: '#c:gems/diamond' }
    ]
    spoons.forEach(spoon => {
        event.remove({ id: spoon.id })
        event.shaped(Item.of(spoon.id, 1), ['w  ', ' s ', '  s'], { w: spoon.material, s: 'minecraft:stick' }).id(spoon.id)
    })
    // 巧克力蛋糕的两条配方完全重复（同材料同产物），只保留切片版
    event.remove({ id: 'extradelight:chocolate_cake_whole' })
})
