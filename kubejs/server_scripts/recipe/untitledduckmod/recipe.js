// 该脚本用于魔改 无题鸭 的配方
ServerEvents.recipes(event => {
    // 硬编码鸭蛋/鹅蛋的配方全部删除，鸭蛋、鹅蛋已并入 #minecraft:eggs 标签
    event.remove({ id: 'untitledduckmod:crafting_shaped/duck_cake' })
    event.remove({ id: 'untitledduckmod:crafting_shaped/goose_cake' })
    event.remove({ id: 'untitledduckmod:crafting_shaped/pumpkin_pie' })
})
