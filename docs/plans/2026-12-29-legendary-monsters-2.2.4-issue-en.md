# [1.21.1 NeoForge][2.2.4] Server crashes, camera effect buildup, knockback and equipment bugs

Hi! I maintain the BeLoong modpack. We investigated several crashes and gameplay bugs on our servers and grouped the findings here to make them easier to triage. I'd prioritize **A1, A2 and A3** for server stability, and **B1** for compatibility with other mods.

**Environment** — Minecraft 1.21.1, Java 21, NeoForge 21.1.268, Legendary Monsters 2.2.4 (CurseForge file 9301784), unless noted below. Class names and line numbers refer to the released JAR. We used a modded dedicated server and isolated test copies with server-side test hooks. Unless explicitly compared, results describe behavior before our local workarounds. I've marked cases that we found only by inspection or direct method calls.

## A. Server stability and combat

### A1. Dune Sentinel and Chorusling can lose their target during an attack

A Dune Sentinel crashed our server while attacking a root from Iron's Spells 'n Spellbooks 3.16.3. The crash report identified `irons_spellbooks:root` as the ticking entity.

[Dune Sentinel crash report, sanitized excerpt](https://mclo.gs/yDpGW5Q) — the first failing frame is `BigCannonAttackGoal.performAttack` at line 182.

To reproduce in a controlled test, trap either mob in a root with 1 HP, set the root as its target, then let the mob deal lethal damage to it. The root clears the mob's target before `hurt()` returns. The attack goal reads the target again and calls `isBlocking()` on null.

- Dune Sentinel — `BigCannonAttackGoal.performAttack`, line 182. Observed in live play and reproduced in isolation.
- Chorusling — `ChoruslingAttackGoal.performAttack`, line 97. Reproduced in isolation.

Please check the target again after damage resolution before running any target-dependent logic.

### A2. Soul Javelin and Soul Trident crash on impact after the shooter is removed

1. Have a Resurrected Knight or Possessed Paladin throw its projectile at a living target, such as an iron golem.
2. Remove the shooter while the projectile is in flight. We also reproduced this by suspending entity ticks in the projectile's chunk until the shooter died and was removed, then resuming ticks.
3. When the projectile hits, the server throws a `NullPointerException` in `ModDamageTypes.causeGhostlyDamage` (line 40). The fallback calls `caster.level()` even though the caster is null.

Both `SoulJavelinEntity:151` and `SoulTridentEntity:150` hit this path. The projectile's own level is available for constructing an unattributed damage source. This occurs during impact, independently of the portal serialization issue in #3.

Each link below contains a sanitized crash report excerpt followed by the corresponding test events. Look for `ownerResolved=false` at impact.

| Shooter and projectile | Shooter removed mid-flight | Shooter dies while projectile ticks are paused |
|---|---|---|
| Resurrected Knight · Soul Javelin | [Immediate removal](https://mclo.gs/IVoISH0) | [Impact after ticks resume](https://mclo.gs/NeFg2z7) |
| Possessed Paladin · Soul Trident | [Immediate removal](https://mclo.gs/KcFsmdx) | [Impact after ticks resume](https://mclo.gs/BIZmJ0o) |

### A3. Camera shake entities can accumulate until the server watchdog fires

**Live incident on 2.2.3, NeoForge 21.1.248.** Our server recorded **1,830,969** `legendary_monsters:camera_shake` entities in one dimension. Player login could stall the server long enough to trigger the watchdog. We did not reproduce that volume on 2.2.4.

[Watchdog report, sanitized excerpt](https://mclo.gs/GEQV1Wm) — see `ChunkMap.move` in the server thread and `legendary_monsters:camera_shake:1830969` under Performance stats.

In 2.2.4, `CameraShakeEntity.tick()` still uses the entity's own tick count to expire it. An effect in a loaded chunk outside the entity-ticking range can remain tracked without aging. To investigate, repeatedly trigger effects there and compare the entity count before and after the expected expiry time.

A server-side lifetime limit independent of entity ticks, or sending the visual effect directly to nearby clients, could prevent buildup. This concerns server entity counts. The client animation performance report in #9 covers a different symptom.

### A4. Zero horizontal distance produces NaN knockback

Place the attacker and target at identical X and Z coordinates, then trigger knockback. Dividing both horizontal components by zero writes `NaN` into the target's velocity. We observed this in all 13 overlapping-position test cases. Skipping horizontal normalization at zero distance preserved vertical launch and left 26 nonzero-distance controls unchanged.

Affected paths include `BigCannonAttackGoal.performAttack`, `Cloud_GolemEntity.launchAOE`, `Shulker_MimicEntity.Grab`, the grab and straight-line attacks in `TheObliteratorEntity`, and `AreaAttack` in `Cloud_GolemEntity`, `Frostbitten_GolemEntity` and `Overgrown_colossusEntity`. We also checked the legacy `PosessedPaladinEntity` method through a test subclass. The registered paladin uses a different class.

## B. Equipment

| ID | Item | How to reproduce and what goes wrong |
|---|---|---|
| B1 | Atmospheric Boots | Query individual enchantment levels on a fresh, unenchanted stack. `AtmosphericBootsItem.getEnchantmentLevel` (line 47) returns **15** for all 97 enchantments we queried. The expected level is 0. This also activates other mods' enchantment effects. With Frostfire Dragon 1.9.0 we saw 2,490.7 shield points at 1,106.96 max HP and a 20% speed bonus on plain boots. The value 15 belongs to enchantability. |
| B2 | Soul Great Sword | Have player A use the sword for two ticks, then have B start using a separate sword. B reaches cooldown on the first tick instead of the third, and A's counter resets. The timer, parry and aiming state are shared between users. This occurs without reflecting a projectile and is separate from #4. |
| B3 | Withered Scythe | Start using two scythes with two players facing different directions. When B starts, A's locked yaw/pitch changes from (12°, 4°) to B's (129°, 38°). The starting rotation, countdown and ground flag are stored on the shared item. |
| B4 | Annihilator's Leggings | In one test with 240 attacks per group, the AoE triggered 120 times on falling crits and 125 times on sprinting falls with **zero** crits. In a larger test, 1,004 of 2,000 crits triggered the AoE. The tooltip promises 25% on crits. `ForgeEvents.onLivingHurt` (lines 244–250) infers crits from fall distance and attack charge, then uses `nextInt() * 100 < 25`. Check the actual critical hit result and use a bounded roll such as `nextInt(100) < 25`. |
| B5 | Axe Of Lightning | With the axe in the main hand, apply lightning damage followed by two ordinary hits, each worth 8 damage. Health loss was **8, 0, 8** instead of **0, 8, 8**. The immunity check reads the previous damage source. It should use the current hit. |
| B6 | Frostbitten Shield | Block with a vanilla shield while carrying this shield in the other hand. The attacker froze 12/12 times. It also froze 32/32 times on unblocked hits from behind while this shield was raised. |
| B7 | Shulker Shield | With the same two setups, the attacker received Levitation 8/12 and 22/32 times respectively, even though this shield blocked no damage. |
| B8 | Spiky Shield | Raise the shield and take melee hits from behind. It reflected damage 18/32 times despite failing to block. All three shields should check which shield actually blocked damage. |
| B9 | Chorus Mask | Equip the mask in the head slot, then apply Chorus Infection. The infection still takes effect. Equipping the mask while already infected also leaves the effect active. `ChorusHelmetItem` checks armor index 0 (feet) and compares the item with a supplier. |

## C. Additional code paths worth checking

These have a lower level of evidence than the crashes above.

- **C1. Dynamic camera zoom.** `DynamicCameraZoomEntity` also relies on its own ticks to expire. It may accumulate under the conditions in A3. We have no separate large-scale incident for this entity.
- **C2. Chorus energy bullet.** `ChorusEnergyBulletEntity.onHitEntity` casts the hit entity directly to `LivingEntity`. A hit on a multipart entity's non-living part could throw `ClassCastException`. We found the cast in the released JAR and have no live crash for this projectile. #13, #15 and #18 concern `SmallAnnihilationBombEntity`, which already has a guard in 2.2.4.
- **C3. Area attacks with no target.** Directly calling `performAreaAttack()` with no target causes a `NullPointerException` in `Overgrown_colossusEntity:133` and `Withered_AbominationEntity:144`. We could not find a natural AI call path in this release.

## D. Tooltip discrepancies

- **D1. Annihilator's Chestplate.** The English tooltip says 3 seconds of invulnerability. The effect lasts 80 ticks (4 seconds at 20 TPS). The trigger includes exactly half health.
- **D2. Spiky Shield.** Both `zh_cn` and `zh_tw` mention bleeding in `item.legendary_monsters.spiky_shield2`. The `zh_cn` string also contains `§7750%`, displaying 750%. The English tooltip describes a 50% chance to reflect damage. We observed no bleeding in 64 hits.

Thanks for taking a look. I hope the test cases and release JAR line numbers help narrow these down.
