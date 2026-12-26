// 该脚本用于魔改 额外乐事 的配方
ServerEvents.recipes(event => {
    // 勺子竖排合成，木棍在上、材料在下，避开长矛和农夫乐事的刀
    const spoons = [
        { id: 'extradelight:wooden_spoon', material: '#minecraft:planks' },
        { id: 'extradelight:stone_spoon', material: '#c:stones' },
        { id: 'extradelight:iron_spoon', material: '#c:ingots/iron' },
        { id: 'extradelight:gold_spoon', material: '#c:ingots/gold' },
        { id: 'extradelight:diamond_spoon', material: '#c:gems/diamond' }
    ]
    spoons.forEach(spoon => {
        event.remove({ id: spoon.id })
        event.shaped(Item.of(spoon.id, 1), ['s', 'w'], { s: 'minecraft:stick', w: spoon.material }).id(spoon.id)
    })
    // 巧克力蛋糕的两条配方完全重复（同材料同产物），只保留切片版
    event.remove({ id: 'extradelight:chocolate_cake_whole' })
})
