// 该脚本用于魔改 我们走过的生物群系 的配方

ServerEvents.recipes(event => {
    // 花环
    event.remove({ id: 'biomeswevegone:wreath' })
    event.shaped(Item.of('biomeswevegone:wreath', 1), [
        'AAA',
        'A A',
        'AAA'
    ],
        {
            A: '#minecraft:leaves'
        }
    )

    // 各木种工作台、书架：木板改为对应木台阶，避免与原版工作台、书架的木板配方同形冲突
    const woods = [
        'aspen', 'baobab', 'blue_enchanted', 'cika', 'cypress', 'ebony', 'fir', 'florus',
        'green_enchanted', 'holly', 'ironwood', 'jacaranda', 'mahogany', 'maple', 'palm', 'pine',
        'rainbow_eucalyptus', 'redwood', 'sakura', 'skyris', 'spirit', 'white_mangrove', 'willow',
        'witch_hazel', 'zelkova'
    ]
    woods.forEach(wood => {
        const table = `biomeswevegone:${wood}_crafting_table`
        event.remove({ id: table })
        event.shaped(Item.of(table, 1), [
            'SS',
            'SS'
        ], {
            S: `biomeswevegone:${wood}_slab`
        }).id(table)
        const bookshelf = `biomeswevegone:${wood}_bookshelf`
        event.remove({ id: bookshelf })
        event.shaped(Item.of(bookshelf, 1), [
            'SSS',
            'XXX',
            'SSS'
        ], {
            S: `biomeswevegone:${wood}_slab`,
            X: 'minecraft:book'
        }).id(bookshelf)
    })
})
