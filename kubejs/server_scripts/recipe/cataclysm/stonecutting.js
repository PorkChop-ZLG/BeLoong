// 该脚本用于魔改合成类型 切石机

ServerEvents.recipes(event => {
    // 腾炎鞘翅胸甲 切成 腾炎胸甲
    event.stonecutting('cataclysm:ignitium_chestplate', 'cataclysm:ignitium_elytra_chestplate')
    // 灾变的蔚蓝海石墙切石配方误产出楼梯，保留独立的楼梯配方
    const wallRecipe = 'cataclysm:stonecutting/azure_seastone_wall_from_stonecutting'
    event.remove({ id: wallRecipe })
    event.stonecutting('cataclysm:azure_seastone_wall', 'cataclysm:azure_seastone').id(wallRecipe)
})
