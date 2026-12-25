// 该脚本用于魔改 暮色森林 的配方
ServerEvents.recipes(event => {
    // 铜粒统一为原版移植的铜粒：删除暮色的铜粒转换配方
    event.remove({ id: 'twilightforest:copper_ingot_to_nuggets' })
    event.remove({ id: 'twilightforest:copper_nuggets_to_ingot' })
    // 暮色铜浆果的熔炼产物也改为原版铜粒
    event.replaceOutput({ id: 'twilightforest:material/smelted_copper_nugget' }, 'twilightforest:copper_nugget', 'minecraft:copper_nugget')
    event.replaceOutput({ id: 'twilightforest:material/blasted_copper_nugget' }, 'twilightforest:copper_nugget', 'minecraft:copper_nugget')
})
