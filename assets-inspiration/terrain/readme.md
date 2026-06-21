# Terrain Asset Inspiration

This folder contains environment, biome, cave, landmark, material, path, cliff, mood, icon, and world-mood references for Cube Wanderers. Use these boards as the main source for terrain art direction, biome taxonomy, world composition, traversal landmarks, and exploration mood.

## Files

### `3dcb826f-db72-481c-86db-10a460cf3b35.png`

- Dimensions: 1672 x 941.
- Board title: "Cave Inspiration".
- Purpose: cave biomes, cave props, lighting moods, rock formations, and resource nodes.

### `bcbcb773-f398-4eaf-9775-9599d7a63c14.png`

- Dimensions: 1672 x 941.
- Board title: "Landmark Inspiration".
- Purpose: exploration landmarks, landmark silhouettes, map icons, material/mood references, and landmark palette.

### `53d8c8a4-4d0a-4974-8a48-c17b33de871d.png`

- Dimensions: 1672 x 941.
- Board title: "Terrain Inspiration".
- Purpose: outdoor biomes, terrain materials, path silhouettes, cliff shapes, and biome color palettes.

### `413842c2-c49f-4a3b-9d46-92b50c2ec053.png`

- Dimensions: 1672 x 941.
- Board title: "World Moodboard".
- Purpose: complete visual direction across characters, vehicles, terrains, landmarks, camps, materials, moods, UI/HUD, icons, palette, and key principles.

## Overall Terrain Style

All boards share a voxel/cube adventure aesthetic:

- Chunky block terrain with softened bevels.
- High readability from a third-person exploration camera.
- Scenic vistas with strong foreground, midground, and background layers.
- Saturated but controlled biome palettes.
- Warm exploration lighting mixed with cool atmospheric depth.
- Modular chunks for rocks, cliffs, paths, ruins, resource nodes, trees, and camps.
- Landmarks designed as navigational anchors.

Agents should treat terrain as playable space, not just background art. Every biome should support paths, resources, hazards, landmarks, camps, and traversal decisions.

## Image: Cave Inspiration

File: `3dcb826f-db72-481c-86db-10a460cf3b35.png`

### Main Cave Scene

The largest panel shows a deep cavern with a cube explorer holding a torch while looking across layered platforms, lava channels, crystal clusters, ruins, stairs, and stalactites.

Visible elements:

- Dark stone cave walls and ceiling.
- Hanging stalactites and vertical rock formations.
- Orange lava glow from below.
- Blue and cyan crystals near paths and ledges.
- Purple crystal clusters on platforms.
- Ancient stone structures and stairs.
- Vines and moss at cave openings.
- Torches and warm light pockets.
- Strong depth, with multiple traversal layers.

Agent usage:

- Use this as the hero reference for cave exploration.
- Mix warm torch/lava light with blue crystal ambience.
- Design caves with verticality, bridges, ledges, resource nodes, and hidden ruins.

### Cave Variants

#### Crystal Cave

- Purple and blue crystals dominate the space.
- Explorer is surrounded by glowing mineral formations.
- Good for rare resource mining, puzzle light mechanics, and magical/ancient tech vibes.

#### Lava Tube

- Orange-red lava channels and dark volcanic rock.
- High heat, danger, and strong contrast.
- Good for hazard traversal, heat survival, and high-tier ore.

#### Flooded Cavern

- Blue-green water-filled cave with boat/explorer.
- Stalactites, reflections, and cool light.
- Good for swimming, boating, water puzzles, and hidden passages.

#### Mushroom Grotto

- Red mushrooms, moss, green/pink glow, and damp cave floor.
- More whimsical and biological.
- Good for foraging, biologist quests, poison/medicine crafting, and hidden groves.

#### Ancient Ruin Cave

- Stone doorway/ruins embedded in cave.
- Moss, torchlight, and temple-like geometry.
- Good for relic puzzles, treasure rooms, and lore discovery.

#### Ice Cave

- Cold blue palette, icicles, frozen floor, and icy crystals.
- Good for slippery traversal, cold survival, and frozen resources.

#### Fossil Chamber

- Large rib/fossil structure in earthy cave.
- Good for archaeology quests, ancient creature lore, and collectible bones.

#### Glowing Mineral Tunnel

- Dense colored mineral clusters, especially cyan, green, and purple.
- Good for mining routes, resource-rich corridors, and rare cave events.

### Cave Props

Visible props:

- Wooden crates.
- Barrels.
- Rope.
- Lantern.
- Ladder.
- Mine cart.
- Fence/wooden barrier pieces.
- Pickaxes.
- Shovel.

Implementation notes:

- Props should suggest prior explorers, miners, or ruins without overfilling paths.
- Mine carts and ladders can mark navigable or abandoned routes.
- Lanterns and torches should guide players through dark spaces.

### Cave Lighting Moods

Visible lighting moods:

- Torchlit.
- Bioluminescent.
- Crystal glow.
- Lava glow.
- Moonbeam.

Implementation notes:

- Use lighting mood as a biome sub-identifier.
- Let light color communicate danger or safety: orange for warmth/fire, red for heat/danger, blue/cyan for mystery/ice, purple for rare crystals, green for biological cave life.

### Rock Formations

Visible forms:

- Stalagmite clusters.
- Stone arch.
- Broken columns.
- Mossy pillars.
- Block ruins.

Implementation notes:

- Build rocks as modular block clusters.
- Use arches and columns to frame paths and landmarks.
- Add moss/vines for age and biome variation.

### Resource Nodes

Visible resource nodes:

- Coal.
- Copper.
- Iron.
- Gold.
- Diamond.
- Amethyst.

Implementation notes:

- Use shared stone base geometry with embedded resource colors.
- Resource nodes should be visible from gameplay distance without excessive glow.
- Caves can gate progression by tool tier.

## Image: Landmark Inspiration

File: `bcbcb773-f398-4eaf-9775-9599d7a63c14.png`

### Main Landmark: Giant Arch Canyon

The largest panel shows the party and vehicle facing a massive natural stone arch at sunset. It is a strong navigational landmark and scenic reward.

Visible elements:

- Huge sandstone/rock arch framing distant mountains.
- Party members standing in the foreground.
- Off-road vehicle parked nearby.
- Warm sunset sky with birds.
- Stone path, flowers, grass, and blocky cliffs.

Agent usage:

- Use this as a model for "landmark first" exploration design.
- Landmarks should be visible from far away and invite travel.
- Frame vistas through arches, bridges, waterfalls, towers, and ruins.

### Landmark Variants

#### Lighthouse Island

- Lighthouse on a small rocky island at sunset.
- Surrounded by ocean waves, small buildings, and warm light.
- Good for coastal navigation, boat travel, and fog-of-war reveal.

#### Ancient Observatory

- Domed stone building on a rocky hill at night.
- Starry sky and blue lighting.
- Good for astronomy puzzles, map reveal, ancient science, and night quests.

#### Crystal Monolith

- Giant purple crystal surrounded by smaller floating or grounded crystals.
- Good for magical resource nodes, ancient power source, and high-value objective.

#### Giant Waterfall

- Tall waterfall with rainbow and lush green cliffs.
- Good for scenic traversal, hidden cave entrances, water resources, and landmark discovery.

#### Ruined Bridge

- Broken stone bridge spanning cliffs/water.
- Good for repair quests, traversal gating, and route restoration.

#### Old Watchtower

- Wooden tower with ladder, flags, lanterns, and elevated lookout.
- Good for map reveal, enemy lookout, NPC scout post, or camp marker.

#### Tree Shrine

- Huge tree with glowing lanterns and shrine-like steps.
- Good for lore, nature quests, rare herbs, and safe rest spots.

#### Mountain Temple

- Temple/stair structure in snowy mountains.
- Good for cold-region dungeon entrance, pilgrimage quest, or ancient relic site.

#### Crashed Airship Site

- Broken airship wreck in rocky terrain.
- Good for salvage, tech parts, story event, and high-value loot.

### Silhouette Studies

The board includes gray silhouettes of landmark shapes:

- Natural arch.
- Lighthouse/tower.
- Observatory/dome.
- Needle/monolith.
- Crystal formation.
- Ruined bridge.
- Watchtower.
- Large tree.
- Crashed aircraft/airship.

Implementation notes:

- Validate landmark designs in silhouette before detailing.
- A landmark should remain recognizable as a small map thumbnail or distant horizon shape.

### Map Icons

The map icon panel shows simplified icons for:

- Arch.
- Lighthouse.
- Observatory.
- Crystal.
- Waterfall.
- Bridge.
- Watchtower.
- Tree.
- Temple.
- Airship crash.

Implementation notes:

- Use one icon per landmark family.
- Keep icons chunky and readable.
- Match HUD blue-accent icon language when used in UI.

## Image: Terrain Inspiration

File: `53d8c8a4-4d0a-4974-8a48-c17b33de871d.png`

### Main Terrain Scene

The largest panel shows a vast green valley at sunset with the party looking over waterfalls, cliffs, ruins, rivers, trees, and distant mountains.

Visible elements:

- Grassy cliffs and layered block terrain.
- Waterfalls and streams through the valley.
- Ruined stone tower on the left.
- Distant mountain ranges and warm sunset.
- Party in foreground, reinforcing exploration scale.
- Flowers, shrubs, block stones, and trees.

Agent usage:

- Use this as the default "open world exploration" mood.
- Terrain should include verticality, water, paths, ruins, and clear distant goals.
- Foreground characters help communicate scale.

### Outdoor Biomes

#### Green Valley

- Lush grass, trees, rivers, and mountains.
- Default friendly biome for early-game exploration.

#### Desert Basin

- Orange sand, red-rock cliffs, cacti, ruins, and warm light.
- Good for heat survival, sandstone landmarks, and sparse resources.

#### Alpine Meadow

- Snow-capped mountains, flowers, green meadow, and bright daylight.
- Good for peaceful highland traversal and mountain approach zones.

#### Rocky Highlands

- Gray stone spires, ruins, sparse vegetation, and dramatic slopes.
- Good for climbing, caves, and mineral resources.

#### Coastal Path

- Ocean cliffs, palm-like vegetation, beaches, bright cyan water.
- Good for shoreline routes, fishing, boating, and lighthouse landmarks.

#### Swamp

- Dark wetlands, stilt structures, fog, green water, and lanterns.
- Good for foraging, biologist quests, hidden villages, and low visibility.

#### Snowy Ridge

- Snow blocks, icy cliffs, pines, and cold blue-white lighting.
- Good for cold survival, mountain lodges, and frozen caves.

#### Volcanic Badlands

- Dark rock, lava flows, orange glow, smoke, and heat.
- Good for high danger, rare ores, heat resistance, and late-game zones.

#### Rolling Canyon

- Red/orange canyon, winding river, desert vegetation, layered cliffs.
- Good for vehicle travel, arch landmarks, and caravan routes.

### Terrain Materials

Visible material blocks:

- Grass.
- Dirt.
- Stone.
- Sand.
- Snow.
- Rock.
- Clay.
- Moss.
- Gravel.
- Lava.

Implementation notes:

- Material blocks should be easy to identify in inventory, terrain painting, and world placement.
- Use biome-specific combinations rather than single-material zones.
- Example: grassland = grass + dirt + stone + moss; desert = sand + clay + rock; volcanic = rock + lava + gravel.

### Path Silhouettes

The board shows multiple path thumbnails:

- Winding dirt paths.
- Stone paths.
- Mossy paths.
- Wooden plank/bridge paths.
- Mixed natural paths through grass and flowers.

Implementation notes:

- Paths should guide players without feeling artificial.
- Use curves and broken edges to make tile-based paths feel natural.
- Add small stones, plants, and material transitions along path edges.

### Cliff Shapes

The cliff-shape panel shows cube chunks with:

- Grass tops.
- Dirt/stone sides.
- Overhangs.
- Vertical faces.
- Broken block clusters.
- Floating or stacked cliff modules.

Implementation notes:

- Build cliffs from reusable chunks.
- Top surfaces should be playable or visually distinct.
- Use overhangs carefully so paths remain readable from camera angle.

### Biome Color Palettes

Visible palette families:

- Grasslands: yellow-green, olive, deep green.
- Desert: beige, tan, brown.
- Alpine: white, pale gray, blue-gray.
- Coastal: teal, cyan, ocean blue.
- Volcanic: orange, dark red, black.
- Canyon: orange, purple-brown, muted red.
- Swamp: olive, dark green, gray-green.
- Snow: white, pale blue, cold gray.

Implementation notes:

- Palette should drive terrain material, fog, sky tint, resource color, and UI thumbnail treatment.
- Use accent colors to identify each biome quickly in world select.

## Image: World Moodboard

File: `413842c2-c49f-4a3b-9d46-92b50c2ec053.png`

This board summarizes the entire Cube Wanderers visual direction.

### Main World Image

The main image shows the party viewing a sunset valley with mountains, rivers, cliffs, forests, and distant points of interest.

Key mood:

- Warm discovery.
- Shared adventure.
- Broad, inviting world.
- Rich but readable voxel details.

### Characters

Shows cube adventurers and gear:

- Explorer.
- Ranger.
- Mechanic.
- Artist.
- Cartographer/student.
- Gear such as backpack, camera, hat, canteen, shovel, map, axe, med kit, camera, and lantern.

Use this as a quick character style recap.

### Vehicles

Shows:

- Overland jeep.
- Orange truck/pickup.
- Blue pontoon plane or small aircraft.

Use this to connect terrain scale to traversal options.

### Terrains And Biomes

Shows:

- Forest.
- Desert.
- Snowy peaks.
- Swamp.
- Coast.

Use this as the smallest canonical biome set if a reduced version is needed.

### Landmarks And Structures

Shows:

- Ancient ruins.
- Watchtower.
- Village.
- Lighthouse.
- Bridge.

Use these as high-priority navigational structures.

### Camps And Basebuilding

Shows:

- Tent camp.
- Outpost.
- Workshop.
- Farm plot.

Use these as base-building categories and hub upgrades.

### Lighting And Moods

Visible moods:

- Daytime warmth.
- Dusk adventure.
- Stormy travel.
- Cave glow.
- Campfire coziness.
- Collectible sparkle.

Implementation notes:

- Use mood presets to vary world feel without changing core geometry.
- Pair collectible sparkle with treasure, crystals, and rare pickups.

### Materials And Textures

Visible materials:

- Grass.
- Dirt.
- Stone.
- Wood.
- Metal.
- Sand.
- Snow.
- Water.

Texture references:

- Natural.
- Built.
- Worn.

Implementation notes:

- Natural materials should be irregular and organic.
- Built materials should be squared, stacked, and intentional.
- Worn materials should show age through darker edges, cracks, moss, or broken pieces.

### UI And HUD Direction

Shows compact panels for:

- Player avatar and status bars.
- Hotbar resources/items.
- Quest updated notification.
- New recipe unlocked notification.
- Minimap.

Implementation notes:

- UI should remain clean and readable over detailed environments.
- Blue accent is the main visual bridge between world, icons, and interface.

### Icon Style

Shows blue line/cube-style icons for:

- Backpack.
- Map.
- Trophy.
- Tools.
- Pickaxe.
- Home.
- Chest.
- Star.
- Character/party.
- Anchor.
- Compass.
- Sword/tool.
- Leaf.
- Water/drop.
- Shield.
- Fire and other gameplay symbols.

Implementation notes:

- Icons should share stroke weight and blue glow/accent treatment.
- Use icons for quick category recognition in HUD, inventory, map, and menus.

### Key Visual Principles

The board lists five principles:

- Exploration: curiosity-first worlds full of secrets.
- Creativity: build, craft, customize, and make it yours.
- Survival: prepare, adapt, and overcome.
- Together: cooperative adventure is better together.
- Discovery: rewards, story, and progression.

Agents should use these as product-level design constraints when generating new terrain, UI, or gameplay assets.

## Suggested Biome Schema

```json
{
  "biome_id": "green_valley",
  "display_name": "Green Valley",
  "terrain_materials": ["grass", "dirt", "stone", "moss"],
  "landmark_types": ["ruins", "watchtower", "waterfall"],
  "resources": ["wood", "stone", "berries", "herb"],
  "lighting_moods": ["daytime_warmth", "dusk_adventure"],
  "traversal_features": ["paths", "cliffs", "streams", "bridges"],
  "camp_options": ["tent_camp", "forest_base_camp"],
  "palette": ["olive_green", "deep_green", "warm_sunset", "cool_blue_shadow"]
}
```

## Shared Agent Guidance

- Design every biome with terrain material, path type, resource set, landmark family, lighting mood, and traversal challenge.
- Landmarks must be readable in silhouette and useful as navigation anchors.
- Caves should use light color to communicate mood and danger.
- Terrain modules should be reusable across biomes through material swaps.
- Keep the world rich, playful, readable, and performance-minded.

