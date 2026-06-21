# Camp And Villages Asset Inspiration

This folder contains one visual reference board for settlement, camp, and village concepts in the Cube Wanderers style. Use it as the source for modular base camps, NPC hubs, rest stops, trading locations, camp props, and environmental storytelling.

## Files

### `18809fb2-7658-44df-9f6b-5d48d84b5e5c.png`

- Dimensions: 1672 x 941.
- Board title: "Camps & Villages".
- Theme line: settle, trade, rest, and prepare for the journey ahead.
- Overall style: bright voxel/cube-world adventure art with dark UI framing, electric-blue labels, chunky block geometry, warm camp lighting, readable silhouettes, and a cozy survival-exploration tone.

## Main Scene: Forest Base Camp

The largest panel shows a forest base camp at dusk or early evening. It is built on blocky stone, dirt, and grass terrain surrounded by tall cubic pine trees and distant mountains. The scene is warm and social rather than hostile.

Visible elements:

- Central campfire ring with glowing fire, smoke, and several cube characters gathered around it.
- Canvas tents in muted green tones, placed around the fire as sleep/rest shelters.
- Wooden watchtower with ladder, blue banner, platform roof, and lookout height.
- Blue faction/banner symbols that connect the camp to the wider Cube Wanderers identity.
- Crates, barrels, chests, benches, tables, bedrolls, lanterns, tools, and supply boxes.
- A notice/map board, useful for quests, contracts, world map access, or camp upgrades.
- Flowers, grass tufts, stones, moss, and small terrain details that soften the cubic forms.
- Balanced foreground props and distant vista, making the camp feel like a hub inside a larger world.

Agent usage:

- Treat this as the primary art direction for the default player camp.
- Build it from reusable modules: tent, fire pit, tower, supply crates, map board, lanterns, benches, fence pieces, and decorative flora.
- Keep the camp circular or semi-circular around a readable focal object such as a fire pit, quest board, beacon, or workbench.
- Use warm lights near characters and cool ambient blues/greens in the surrounding forest.

## Settlement Variants

The right side of the board shows several named hub variants. Each variant should feel like a distinct biome or gameplay node while sharing the same modular asset language.

### Desert Outpost

- Sandy fortress/outpost with tan stone walls, towers, orange banners, market awnings, and dry terrain.
- Built for desert trade, caravan resupply, heat survival, and fortress-like staging.
- Strong use of vertical towers, block battlements, cloth shade, and sun-baked colors.

Suggested gameplay role:

- Desert merchant hub, water refill point, caravan quest source, rare mineral trader, or heat-resistance upgrade station.

### Mountain Lodge

- Snowy alpine structure with a steep wooden roof, stone foundation, pine trees, snow, and blue banners.
- Feels like a safe winter rest stop and crafting lodge.
- Uses heavy timber, stone, warm windows, stacked gear, and cold mountain framing.

Suggested gameplay role:

- Cold-biome shelter, climbing gear shop, mountain guide location, fireplace rest bonus, or alpine quest hub.

### Lakeside Village

- Waterfront settlement with wooden docks, boats, a watchtower, small houses, and a lake surrounded by forest.
- Combines village life with traversal and trade.
- Good visual reference for piers, boats, fishing stalls, docks, and water-adjacent NPCs.

Suggested gameplay role:

- Fishing hub, boat travel unlock, river route access, food trading, or lakeside story village.

### Swamp Stilt Village

- Dark wetland village raised on wooden posts above shallow water.
- Uses lanterns, mossy roofs, fog, swamp trees, lily pads, and murky green-blue lighting.
- More mysterious and isolated than the forest camp.

Suggested gameplay role:

- Herbalist or biologist hub, rare plant gathering, swamp guide NPCs, poison/medicine crafting, or night quests.

### Cliffside Settlement

- Multi-level settlement built into rock faces with towers, rope bridges, ladders, small houses, and lanterns.
- Strong vertical traversal identity.
- Important visual cues: stacked platforms, narrow paths, guard towers, hanging bridges, and cliff-edge lights.

Suggested gameplay role:

- Climbing challenge hub, bridge repair quest, vertical navigation tutorial, or mountain shortcut.

### Caravan Stop

- Desert roadside market with wagons, pack animals, tents, stalls, orange flags, and portable supplies.
- Feels temporary and trade-focused rather than fortified.
- Uses wheels, crates, cloth covers, lanterns, and animal/vehicle staging.

Suggested gameplay role:

- Mobile merchant camp, fast-travel marker, escort mission origin, or trading encounter.

### Beacon Camp

- Night forest camp centered around a tall beacon tower emitting blue light.
- Uses tents, campfire, dark blue ambience, and a strong vertical signal object.
- The beacon should read clearly from distance and can serve as a navigation target.

Suggested gameplay role:

- Respawn point, discovered waypoint, multiplayer rally location, map reveal tower, or emergency signal camp.

## Modular Asset Groups

The bottom of the board breaks down reusable camp modules.

### Tents

- Four main colorways: off-white canvas, forest green, blue faction tent, orange adventure tent.
- Each tent is a simple triangular/prism silhouette with ropes, stakes, bedrolls, and small side props.
- Should be reusable across camp tiers and factions by swapping cloth color and banner decals.

Implementation notes:

- Use low-poly/cube-friendly tent frames.
- Separate cloth, poles, ropes, stakes, flap, and small ground props into reusable components.
- Support small, medium, and group tent variants.

### Watchtowers

- Several wooden and stone watchtower variants.
- Common traits: ladder or stairs, elevated platform, small roof, banners, railings, lanterns.
- Towers are excellent landmarks because they are tall and readable from far away.

Implementation notes:

- Model base supports, ladder, platform, roof, railings, banner, and light as separate modules.
- Add optional states: empty tower, guarded tower, beacon tower, damaged tower.

### Campfire And Lights

- Fire pit with stone ring, hanging cooking pot, standing torch, lantern post, brazier, barrel, shovel, and small fuel props.
- Warm orange/yellow light is a core part of the camp mood.

Implementation notes:

- Fire, torch, lantern, and brazier should share particle/light behavior.
- Use warm point lights around camps and cool fill light from the environment.
- Campfire should act as a focal interaction object for rest, cooking, crafting, or party dialogue.

### Market Stalls

- Three compact stalls with striped awnings, wooden frames, crates, baskets, and displayed goods.
- Blue/white and orange/white awnings match the broader palette.

Implementation notes:

- Build stall frame, counter, awning, display crates, hanging goods, and signage as modular parts.
- Support merchant categories such as food, tools, maps, relics, and crafting materials.

### Storage And Supplies

- Crates, barrels, chests, rope, baskets, sacks, tool boxes, and small supply containers.
- All are chunky, readable, and useful as filler props.

Implementation notes:

- Keep each prop low complexity and grid-aligned.
- Use color/material variation to avoid repetition: raw wood, dark wood, metal bands, blue accents, rope, cloth.
- These props can be interactive loot containers or purely decorative clutter.

### Building Silhouettes

- Gray block silhouettes show a range of huts, lodges, gates, towers, and larger settlement buildings.
- They emphasize readable building shapes before detail.

Implementation notes:

- Start settlement design from silhouette first.
- Important shape categories: small hut, tall watchtower, lodge, gatehouse, multi-level inn, fortified outpost, temple-like hub.
- Do not over-detail early blockouts; ensure buildings read at minimap/camera distance.

### Camp Variants

- Small isometric camp tiles show different base layouts on square terrain chunks.
- Variants include central campfires, tents, flags, trees, crates, watchtowers, and perimeter props.

Implementation notes:

- Good reference for tile-based or chunk-based camp placement.
- Each camp tile should have a clear center, perimeter, entry path, and one vertical marker.
- Useful for procedural camp generation or prefabs.

## Shared Visual Rules

- Use cubic geometry with softened bevels, not realistic proportions.
- Keep silhouettes clean and readable at distance.
- Favor warm camp lights against cool blue/green night or forest ambience.
- Add small props to imply use: crates near stalls, tools near work areas, bedrolls near tents, lanterns along paths.
- Use blue banners/icons for player-aligned or friendly hubs.
- Build every camp as modular and scalable so small camps can upgrade into large villages.

## Suggested Agent Extraction Schema

Agents can represent the board with this high-level schema:

```json
{
  "category": "camp-and-villages",
  "style": "voxel cube adventure, cozy survival, modular, Three.js ready",
  "primary_scene": "forest base camp",
  "hub_variants": [
    "desert outpost",
    "mountain lodge",
    "lakeside village",
    "swamp stilt village",
    "cliffside settlement",
    "caravan stop",
    "beacon camp"
  ],
  "modules": [
    "tents",
    "watchtowers",
    "campfire and lights",
    "market stalls",
    "storage and supplies",
    "building silhouettes",
    "camp layout variants"
  ],
  "gameplay_functions": [
    "rest",
    "craft",
    "trade",
    "quest board",
    "waypoint",
    "NPC hub",
    "base upgrade"
  ]
}
```

