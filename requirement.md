# requirement.md — Browser-Based 3D Multiplayer Exploration Game

## Overview

A browser-based 3D multiplayer exploration and survival-travel game built with **React + Three.js**. Players travel with friends through a large 3D world using cute avatars and vehicles. They explore different terrains, discover caves, mine minerals, gather food, refuel at oil pits, build camps or villages, and encounter other player-made settlements that may be friendly, abandoned, trapped, or lootable.

The main fantasy is: **pack your vehicle, travel with friends, explore unknown terrain, survive with limited resources, and decide whether to settle or keep moving.**

## Core Pillars

1. **Travel is the main game loop**
   The journey matters more than staying in one place. Players should constantly choose where to go next.

2. **Friends make exploration better**
   Players should be able to form parties, ride together, explore caves, gather resources, and build camps together.

3. **Discovery should feel rewarding**
   New landscapes should reveal caves, oil pits, rare minerals, ruins, food sources, player camps, traps, and hidden paths.

4. **Survival should be light but meaningful**
   Food, fuel, vehicle durability, crafting, and inventory should create decisions without becoming frustrating.

5. **Camps create stories**
   Player-built camps should persist in the world. Other players may discover them, loot them, avoid them, or trigger traps.

6. **Browser-first performance**
   The game must be optimized for modern web browsers using React, Three.js, asset streaming, LOD, and efficient networking.

## Technology Stack

### Frontend

* React
* Three.js
* React Three Fiber
* Drei helpers where useful
* Browser-compatible physics engine such as Rapier or Cannon.js
* Zustand, Redux Toolkit, or similar state management
* WebSocket client for multiplayer

### Backend

* Node.js / TypeScript or similar real-time backend
* WebSocket server for live multiplayer
* REST or GraphQL API for profile, inventory, and account data
* PostgreSQL for durable persistence
* Redis for active sessions, matchmaking, and presence
* Object storage/CDN for 3D assets and world files

## Core Gameplay Loop

1. Player spawns with a cute avatar and starter vehicle.
2. Player joins friends or creates a party.
3. Party prepares food, fuel, and supplies.
4. Players drive through roads or off-road terrain.
5. They discover caves, oil pits, minerals, camps, ruins, or new landscapes.
6. They gather resources, mine minerals, refuel, repair, or loot.
7. They craft items or build camp structures.
8. They decide whether to settle, expand, raid, or keep traveling.

## MVP Features

The MVP should include:

* Browser-based 3D world using React + Three.js.
* Cute 3D avatars with basic movement.
* Real-time multiplayer party system.
* One drivable off-road vehicle.
* Vehicle fuel, durability, cargo, and repair.
* At least three terrain types.
* Roads and off-road driving.
* Cave exploration with mineable minerals.
* Oil pits for refueling.
* Basic food and survival system.
* Player inventory and vehicle cargo.
* Basic crafting system.
* Camp building with shelter, campfire, storage, and traps.
* Persistent camp data.
* Basic camp looting.
* Backend persistence for player, vehicle, inventory, and camp state.

## World Requirements

The world should be divided into streamable regions or chunks. The MVP does not need a truly infinite universe. A hybrid approach is recommended:

* Handcrafted landmarks.
* Procedurally varied terrain.
* Server-controlled resource spawning.
* Streamed world chunks for browser performance.

Initial terrain types:

* Grassland / forest.
* Desert / dry valley.
* Rocky mountain / cave region.

Future terrain types:

* Snow biome.
* Swamp.
* Volcanic region.
* Coastline.
* Canyon.
* Jungle.
* Ancient ruins.

## Vehicles

The vehicle is central to the game. It acts as transport, storage, identity, and survival tool.

MVP vehicle features:

* One starter off-road vehicle.
* Driver seat.
* Passenger seats.
* Fuel meter.
* Durability meter.
* Cargo inventory.
* Refueling at oil pits.
* Repair using gathered resources.
* Vehicle ownership.
* Recovery option if stuck.

Future vehicle features:

* Multiple vehicle classes.
* Trailers.
* Suspension upgrades.
* Armor.
* Larger storage.
* Vehicle cosmetics.
* Convoy mechanics.
* Towing and rescue systems.

## Caves

Caves are high-value exploration areas.

MVP cave requirements:

* Cave entrances in the open world.
* Interior 3D cave spaces.
* Mineable mineral nodes.
* Darkness or lighting challenge.
* Rare loot chance.
* Entry and exit points.

Future cave features:

* Deeper cave layers.
* Cave creatures.
* Gas hazards.
* Collapsing paths.
* Hidden player camps.
* Ancient artifacts.
* Cave-specific traps.

## Resources and Crafting

MVP resources:

* Food.
* Wood or plant fiber.
* Stone.
* Common minerals.
* Oil/fuel.
* Scrap parts.

MVP crafting:

* Cooked food.
* Repair kit.
* Fuel container.
* Campfire.
* Tent or shelter.
* Storage box.
* Basic trap.
* Barricade.
* Crafting station.

Inventories required:

* Player inventory.
* Vehicle cargo inventory.
* Camp storage inventory.

## Camp System

Players can settle temporarily or permanently by building camps.

MVP camp structures:

* Campfire.
* Tent/shelter.
* Storage box.
* Fuel storage.
* Crafting station.
* Barricade.
* Basic trap.
* Camp marker/beacon.

Camp rules:

* Camps persist across sessions.
* Camps decay if not maintained.
* Camps have owner and party permissions.
* Some storage can be locked.
* Camp placement must prevent blocking cave entrances, spawn areas, and major landmarks.

## Looting and Traps

Players can discover camps built by others. These may be active, abandoned, hidden, trapped, or lootable.

MVP looting rules:

* Unlocked containers can be looted.
* Abandoned or decayed camps can be looted more easily.
* Some camp objects can be damaged for partial resources.
* Locked storage requires tools, time, or special conditions.
* Server validates all loot actions.

MVP traps:

* Trip trap.
* Noise alarm.
* Basic damage trap.

Fairness requirements:

* Starter zones should be protected.
* New players should not be easily griefed.
* Offline camp protection should be considered.
* Trap stacking should be limited.
* Private/friends-only worlds should be supported or planned.

## Multiplayer Requirements

MVP multiplayer should support:

* Create party.
* Invite friends.
* Join same world/session.
* See friends in real time.
* Ride in same vehicle or convoy.
* Shared party markers.
* Basic chat or emotes.

Recommended MVP targets:

* Party size: 2–6 players.
* World/session size: 16–32 players per shard.

The backend must sync:

* Player positions.
* Vehicle positions.
* Vehicle seats.
* Inventory changes.
* Resource gathering.
* Camp placement.
* Trap triggers.
* Looting.
* Chat/emotes.

The server should be authoritative for:

* Inventory.
* Crafting.
* Resource collection.
* Fuel usage.
* Vehicle damage.
* Camp ownership.
* Looting.
* Traps.
* Player health.

## Backend Requirements

Core backend systems:

1. Authentication and profiles.
2. Party/session management.
3. Real-time world server.
4. Inventory service.
5. Crafting validation.
6. Vehicle persistence.
7. Camp persistence.
8. Resource spawning.
9. Loot and trap validation.
10. Chat and moderation.
11. Analytics and telemetry.

Core entities:

* User
* PlayerProfile
* Avatar
* Vehicle
* Inventory
* ItemStack
* WorldShard
* RegionChunk
* ResourceNode
* Camp
* CampStructure
* StorageContainer
* Trap
* Party
* DiscoveryRecord

## Frontend Requirements

MVP screens:

* Loading screen.
* Login/profile screen.
* Avatar selection.
* Main menu.
* Party screen.
* In-game HUD.
* Inventory screen.
* Vehicle cargo screen.
* Crafting screen.
* Camp building screen.
* Settings screen.

HUD should show:

* Health.
* Food.
* Fuel.
* Vehicle durability.
* Current item/tool.
* Interaction prompt.
* Compass or minimap.
* Party indicators.

## Performance Requirements

MVP target:

* 30 FPS minimum on mid-range desktop/laptop hardware.
* 60 FPS target on stronger hardware.
* Progressive world loading.
* Asset streaming.
* LOD for distant objects.
* Compressed GLB/GLTF models.
* Texture compression.
* CDN delivery for large assets.
* Spatial networking so clients only receive nearby entities.

## Out of Scope for MVP

The MVP should not include:

* Infinite universe-scale generation.
* Full village simulation.
* Complex NPC systems.
* Advanced combat.
* Full player economy.
* Voice chat.
* Mobile browser support.
* Large MMO-scale player counts.
* Advanced weather survival.
* User-generated terrain.

## Milestones

### Milestone 1 — Technical Prototype

* React + Three.js scene.
* Basic terrain.
* Player movement.
* Camera.
* Vehicle prototype.
* Basic physics.

### Milestone 2 — Multiplayer Prototype

* WebSocket server.
* Two or more players in same scene.
* Player position sync.
* Basic vehicle sync.
* Party joining.

### Milestone 3 — Exploration Prototype

* Multiple terrain areas.
* Roads and off-road driving.
* Resource nodes.
* Oil pit refueling.
* Cave entrance and cave interior.

### Milestone 4 — Survival and Crafting

* Inventory.
* Food.
* Fuel.
* Mining.
* Crafting recipes.
* Vehicle cargo.

### Milestone 5 — Camps and Persistence

* Camp placement.
* Camp storage.
* Campfire/shelter.
* Basic traps.
* Backend persistence.
* Camp discovery and looting.

### Milestone 6 — MVP Alpha

* Polished core loop.
* 2–6 player parties.
* 16–32 player shard testing.
* Performance optimization.
* Basic moderation.
* Closed playtest.

## MVP Acceptance Criteria

The MVP is complete when:

1. A player can open the game in a browser and enter a 3D world.
2. A player can join friends in a multiplayer session.
3. Players can see each other move in real time.
4. Players can enter, drive, exit, refuel, damage, and repair a vehicle.
5. Players can travel across multiple terrain types.
6. Players can discover caves and gather minerals.
7. Players can collect food and fuel.
8. Players can craft basic survival and camp items.
9. Players can build a persistent camp.
10. Players can discover another camp and interact with lootable objects or traps.
11. Player inventory, vehicle state, and camp state persist after logout.
12. The backend validates inventory, fuel, crafting, camp, and loot actions.
13. The game maintains acceptable browser performance during multiplayer play.

## Recommended First Vertical Slice

Build the smallest playable version that proves the fantasy:

* One polished world region.
* One cute avatar style.
* One vehicle.
* Two to six friends in multiplayer.
* One cave.
* One oil pit.
* A few resources.
* Basic food/fuel loop.
* Basic crafting.
* One persistent camp.
* One trap.
* Basic looting.

The first version should prove the core feeling: **friends traveling together through a 3D browser world, discovering useful places, surviving with their vehicle, and choosing whether to settle or move on.**

## 18. Asset Inspiration Requirements

The asset inspiration are added in folder /assets-inspiration in form of pngs
each inspiration contains readme.md file agent must explore for better context

structure:
```text
/assets-inspiration
 /camp-and-villages  
 /characters  
 /game-menu  
 /resources  
 /terrain  
 /vechicles
  README.md
```

Any AI agent or developer working on assets, UI, terrain, characters, vehicles, or menus must check the relevant `/assets-inspiration` folder before implementing.
And must explore what inspirations are provideded.

Examples:

* Character work should reference `/assets-inspiration/characters`.
* Vehicle work should reference `/assets-inspiration/vehicles`.
* Game menu work should reference `/assets-inspiration/game-menu`.
* Terrain generation should reference `/assets-inspiration/terrain`.
etc
The `/assets-inspiration` directory must not be treated as the final production asset folder. Final optimized assets should live in the actual runtime asset directory, such as `/public/assets`, `/src/assets`, or another production asset path chosen by the project.

## Procedural Map Generation and Streaming Requirement

The game world must be procedurally generated and divided into streamable chunks or regions. As players travel into unexplored areas, the backend should generate new terrain, landmarks, resource zones, caves, oil pits, roads, and settlement opportunities.

Generated map data must be stored in the database so the same region remains consistent for future visits. Each generated chunk should store enough data to reproduce and reload the area, including:

* World ID.
* Chunk coordinates.
* Generation seed.
* Biome type.
* Terrain metadata.
* Landmark placement.
* Road/path data.
* Cave entrances.
* Oil pits.
* Resource node state.
* Camps, traps, storage containers, and player-made changes.

The client must not load the full generated map at once. The game should load map data based on the user’s current position. The browser should only hold the current chunk, nearby chunks, and a small cache of recently visited chunks.

The client should:

* Request current and nearby chunks from the backend.
* Preload chunks in the direction of player or vehicle movement.
* Unload or downgrade chunks outside the active radius.
* Use LOD, fog, simplified terrain, or impostors for distant areas.
* Sync only nearby dynamic entities such as players, vehicles, camps, traps, resources, and loot.

This is required to keep CPU, GPU, memory, and network usage low enough for a browser-based 3D multiplayer game.


## Single Shared Map Server and Random Player Spawning

Each generated map should behave as a **single shared server/world shard**. Players who join the same map are joining the same persistent world, not a private copy of the terrain. Camps, resource state, discovered areas, traps, roads, caves, and player-made changes should belong to that shared map state.

When a new player joins a map for the first time, the server should spawn that player at a random valid location within the generated or spawnable world area. The spawn location should not be fixed or predictable. A new player may spawn far away from other players or, by chance, near another player, camp, road, resource zone, or landmark.

Random spawning requirements:

* The server chooses the spawn location, not the client.
* The spawn point should be random within valid spawn regions.
* Spawn points should avoid invalid or unfair positions such as inside rocks, under terrain, inside locked camps, inside traps, deep inside caves, in water/lava, on steep cliffs, or directly inside dangerous hazards.
* The system may use safety validation, but it should not force every player to spawn near the same starter area.
* The random spawn system should support players starting far apart so exploration and discovery feel organic.
* The server should persist the player’s last safe location after the first session so returning players continue from their saved position instead of receiving a new random spawn every time.
