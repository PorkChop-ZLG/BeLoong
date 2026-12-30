// 该脚本用于魔改 合金炉 的配方
ServerEvents.recipes(event => {
    // 移除翼麒麟原版天仙玉露工作台配方，改为合金炉合成
    event.remove({ id: 'wing_kirin:empyrean_essence' })
    // 8 金风玉露围 1 麒麟之心（居中） = 合金炉 = 天仙玉露
    event.custom(
        {
            "type": "eternal_starlight:alloy",
            "burn_time": 6000,
            "ingredients": [
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "kubejs:wing_kirin_heart"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                },
                {
                    "item": "wing_kirin:empyrean_wine"
                }
            ],
            "results": [
                {
                    "amount": 1,
                    "item": {
                        "count": 1,
                        "id": "wing_kirin:empyrean_essence"
                    }
                }
            ]
        }
    )
    // 所有专属龙心 = 合金炉 = 始祖龙心
    event.custom(
        {
            "type": "eternal_starlight:alloy",
            "burn_time": 6000,
            "ingredients": [
                {
                    "item": "kubejs:cave_dragon_heart"
                },
                {
                    "item": "kubejs:forest_dragon_heart"
                },
                {
                    "item": "kubejs:sea_dragon_heart"
                },
                {
                    "item": "kubejs:tundra_dragon_heart"
                },
                {
                    "item": "kubejs:aether_dragon_heart"
                },
                {
                    "item": "kubejs:astral_dragon_heart"
                },
                {
                    "item": "kubejs:dihuang_loong_heart"
                },
                {
                    "item": "kubejs:crystcursed_dragon_heart"
                }
            ],
            "results": [
                {
                    "amount": 1,
                    "item": {
                        "count": 1,
                        "id": "kubejs:progenitor_dragon_heart"
                    }
                }
            ]
        }
    )
    // 火龙鳞块 + 龙鳞 = 合金炉 = 始祖龙鳞
    event.custom(
        {
            "type": "eternal_starlight:alloy",
            "burn_time": 6000,
            "ingredients": [
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "tag": "iceandfire:storage_blocks/scales/dragon/fire"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                }
            ],
            "results": [
                {
                    "amount": 1,
                    "item": {
                        "count": 1,
                        "id": "kubejs:progenitor_dragon_scale"
                    }
                }
            ]
        }
    )
    // 冰龙鳞块 + 龙鳞  = 合金炉 = 始祖龙鳞
    event.custom(
        {
            "type": "eternal_starlight:alloy",
            "burn_time": 6000,
            "ingredients": [
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "tag": "iceandfire:storage_blocks/scales/dragon/ice"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                }
            ],
            "results": [
                {
                    "amount": 1,
                    "item": {
                        "count": 1,
                        "id": "kubejs:progenitor_dragon_scale"
                    }
                }
            ]
        }
    )
    // 电龙鳞块 + 龙鳞  = 合金炉 = 始祖龙鳞
    event.custom(
        {
            "type": "eternal_starlight:alloy",
            "burn_time": 6000,
            "ingredients": [
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "tag": "iceandfire:storage_blocks/scales/dragon/lightning"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                },
                {
                    "item": "irons_spellbooks:dragonskin"
                }
            ],
            "results": [
                {
                    "amount": 1,
                    "item": {
                        "count": 1,
                        "id": "kubejs:progenitor_dragon_scale"
                    }
                }
            ]
        }
    )
})
