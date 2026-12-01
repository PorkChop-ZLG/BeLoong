// 该脚本用于魔改 农夫乐事 的配方
ServerEvents.recipes(event => {
    // 牛奶瓶蛋糕固定使用农夫乐事牛奶瓶，避免与原版移植的奶桶蛋糕同形冲突
    event.remove({ id: 'farmersdelight:cake_from_milk_bottle' })
    event.shaped(Item.of('minecraft:cake', 1), [
        'mmm',
        'ses',
        'www'
    ], {
        m: 'farmersdelight:milk_bottle',
        e: '#minecraft:eggs',
        s: 'minecraft:sugar',
        w: '#c:crops/wheat'
    }).group('cake').id('farmersdelight:cake_from_milk_bottle')
})
