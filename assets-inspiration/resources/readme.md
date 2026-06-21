# Resources And Items Asset Inspiration

This folder contains one comprehensive reference board for gatherable resources, tools, survival gear, crafting categories, item icons, and treasure objects in the Cube Wanderers style.

## Files

### `7e884845-f6a5-4f5b-b421-8570c7838d22.png`

- Dimensions: 1672 x 941.
- Board title: "Resources & Items".
- Theme line: "Gather. Craft. Survive. Upgrade."
- Purpose: item taxonomy and visual style reference for inventory, crafting, gathering, loot, and survival systems.

## Overall Item Style

The board uses chunky voxel/cube items with bright readable silhouettes. Every object is presented as a small game-ready icon or prop that can work in an inventory grid, crafting popup, loot pickup, or 3D world placement.

Shared traits:

- Blocky low-poly forms with softened bevels.
- Clear category labels and strong silhouettes.
- Dark UI panels with blue headings.
- Warm highlights for usable tools and camp gear.
- Saturated gem colors for rare resources.
- Item labels in uppercase or title case.
- Consistent three-quarter view for most icons.

Agents should treat these as both UI icons and 3D prop references. If an item appears in an inventory, it should also have a simplified 3D version for world pickups where practical.

## Center Scene

The central artwork shows a nighttime survival/crafting table next to an off-road vehicle and campfire.

Visible elements:

- Campfire in the foreground casting warm orange light.
- Large off-road expedition vehicle loaded with roof cargo.
- Worktable covered with tools, crystals, map, med kit, berries, mechanical parts, and supply containers.
- Lantern, rope, jars, fuel can, boxes, sacks, and scattered blocks.
- Moonlit mountain and forest background.

Agent usage:

- Use this scene as the mood target for crafting, inventory, and expedition preparation.
- Combine warm camp lighting with cool nighttime blue ambience.
- Keep crafting surfaces visually cluttered but item silhouettes readable.

## Basic Resources

Visible items:

- Wood: cube log block with bark rings.
- Stone: gray cubic block with rough facets.
- Dirt: brown block with green grassy top.
- Sand: pale beige block.

Implementation notes:

- These should be common, stackable, and gatherable.
- Their icons can double as terrain block icons.
- Use distinct material colors and top/side textures for readability.

Suggested item tags:

- `wood`: material, fuel, build, craft.
- `stone`: material, tool, structure, craft.
- `dirt`: terrain, build, filler.
- `sand`: terrain, glass/cement recipe input, desert material.

## Ore And Minerals

Visible items:

- Coal: dark block with black/gray chunks.
- Copper ore: dark block with orange copper inclusions.
- Iron ore: gray block with silver/white inclusions.
- Gold ore: gray/dark block with yellow-gold inclusions.
- Diamond ore: gray block with cyan-blue inclusions.

Implementation notes:

- Ore blocks should share a base rock form and vary embedded ore color.
- Use glow or high saturation sparingly for rare ores.
- These are good for cave nodes, mining rewards, crafting progression, and equipment upgrades.

Suggested rarity progression:

- Coal: common fuel.
- Copper ore: early metal.
- Iron ore: standard tool/vehicle repair metal.
- Gold ore: valuable currency/crafting accent.
- Diamond ore: rare high-tier crafting material.

## Crystals And Gems

Visible items:

- Crystal shard: bright cyan cluster.
- Amethyst: purple crystal cluster.
- Topaz: yellow/orange cut gem.
- Emerald: green cut gem.
- Ruby: red cut gem.

Implementation notes:

- Crystals should glow or catch light more strongly than normal resources.
- Keep cluster shapes for mineable nodes and faceted gem shapes for inventory/treasure.
- Use as crafting modifiers, relic keys, currency, or biome-specific loot.

Suggested color meanings:

- Cyan: energy, ancient tech, cave light.
- Purple: magic, rare cave biome, mystery.
- Yellow/orange: value, desert, warmth.
- Green: nature, healing, swamp/forest.
- Red: danger, power, volcanic or combat upgrades.

## Plants And Foraging

Visible items:

- Herb: green leafy sprout.
- Mushroom: red cap with white spots.
- Berries: red berry cluster with leaves.
- Cactus: small green cactus with yellow flowers.
- Flower: purple flower.

Implementation notes:

- Plants should have simple silhouettes and high color contrast against terrain.
- Useful for medicine, food, dyes, biome discovery, and survival crafting.
- Mushroom and cactus are strong biome markers.

Suggested item tags:

- `herb`: healing, medicine, forest.
- `mushroom`: food, cave/swamp, potion, risky edible.
- `berries`: food, dye, forest.
- `cactus`: desert, water, thorn/defense, medicine.
- `flower`: dye, decoration, quest item, biologist collection.

## Liquids And Fuel

Visible items:

- Water bottle: small transparent blue bottle.
- Water canteen: green canteen.
- Fuel can: red jerrycan.
- Oil drum: black/dark metal barrel.
- Campfire fuel: stacked wood bundle.

Implementation notes:

- Liquids and fuel should be easy to distinguish from normal materials.
- Fuel items should connect to vehicles, generators, torches, and campfires.
- Water items should connect to survival stats and desert traversal.

Suggested systems:

- Hydration.
- Vehicle fuel.
- Campfire duration.
- Torch/lantern refill.
- Crafting stations or generator power.

## Tools And Equipment

Visible items:

- Wooden pickaxe.
- Stone axe.
- Iron pickaxe.
- Shovel.
- Torch.
- Fishing rod.
- Binoculars.
- Compass.
- Hammer.
- Rope.

Implementation notes:

- Tools have role-specific silhouettes and should be recognizable in a hotbar at small size.
- Tool material tier can be communicated through head color and handle details.
- Use warm orange fire for torch and neutral metal/wood tones for tools.

Suggested gameplay functions:

- Pickaxes: mining stone, ore, crystals.
- Axe: chopping wood, clearing brush.
- Shovel: digging dirt/sand, uncovering buried objects.
- Torch: cave visibility, fire source.
- Fishing rod: food gathering and lakeside activities.
- Binoculars: scouting landmarks.
- Compass: navigation and map heading.
- Hammer: repair and construction.
- Rope: climbing, bridges, crafting, rescue.

## Utility And Survival

Visible items:

- Lantern.
- Med kit.
- Map.
- Backpack.
- Bedroll.
- Water canteen.
- Rations.
- Repair kit.
- Battery.
- Flashlight.

Implementation notes:

- Utility items should have strong use-case identity.
- Red cross med kit is an immediate health cue.
- Backpack, bedroll, map, and canteen establish travel preparedness.
- Battery and flashlight support cave/night systems.
- Repair kit supports vehicles and mechanical stations.

Suggested item tags:

- `lantern`: light, camp, cave.
- `med_kit`: healing, emergency.
- `map`: navigation, quest, world discovery.
- `backpack`: capacity, equipment.
- `bedroll`: rest, sleep, camp.
- `rations`: food, stamina.
- `repair_kit`: vehicle, tool, structure.
- `battery`: power, tech.
- `flashlight`: light, cave, night.

## Rarity Icon Style

The board includes a compact grid labeled as a rarity/icon style reference. It shows item icons in square slots with small corner markers.

Implementation notes:

- Use consistent item framing for inventory, loot tables, and crafting requirements.
- Corner markers can represent rarity, category, quantity, durability, or unlock state.
- Keep icons centered and scaled consistently.
- Do not let item art touch slot borders.

Suggested rarity treatment:

- Common: gray/neutral border.
- Uncommon: green or blue accent.
- Rare: purple accent.
- Epic/legendary: gold accent.
- Quest/ancient: special symbol or glow.

## Crafting Categories

Visible categories:

- Materials.
- Tools.
- Weapons.
- Survival.
- Equipment.
- Decor.
- Tech.
- Consumables.

Implementation notes:

- These categories are useful for filtering recipes and inventory tabs.
- Keep category icons simple and consistent with HUD icon styling.
- If the game is exploration-first, "Survival", "Tools", "Materials", and "Equipment" should be the most prominent early-game filters.

## Treasure And Relics

Visible items:

- Ancient coin.
- Golden totem.
- Relic shard.
- Sapphire idol.
- Ancient tablet.
- Royal crown.

Implementation notes:

- Relics should look more ornate and valuable than utility items.
- Use gold, saturated gems, and ancient markings.
- Treasure objects can support collection goals, museum/codex systems, trade, lore unlocks, or dungeon rewards.

Suggested item tags:

- `ancient_coin`: currency, collectible, ruins.
- `golden_totem`: relic, high_value, quest.
- `relic_shard`: crafting_key, ancient_tech.
- `sapphire_idol`: rare_collectible, cave/temple.
- `ancient_tablet`: lore, puzzle, quest.
- `royal_crown`: legendary, treasure, cosmetic_unlock.

## Suggested Item Schema

Agents can encode resources with this structure:

```json
{
  "item_id": "stone_pickaxe",
  "display_name": "Stone Pickaxe",
  "category": "tools",
  "subtype": "mining_tool",
  "rarity": "common",
  "visual_style": "voxel icon, three-quarter view, dark slot background",
  "primary_colors": ["brown", "gray"],
  "gameplay_tags": ["mining", "crafting", "durability"],
  "world_use": "mine stone and early ore nodes",
  "inventory_stack": 1
}
```

## Shared Agent Guidance

- Keep item silhouettes readable at hotbar size.
- Use category, color, and shape together so icons are not dependent on labels.
- Make common resources stackable and visually simple.
- Make relics and crystals more saturated and visually special.
- Reuse material systems across item icons and world props.
- Keep UI icon versions and world pickup versions stylistically aligned.

