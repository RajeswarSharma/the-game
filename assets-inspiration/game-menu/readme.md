# Game Menu Asset Inspiration

This folder contains menu, HUD, world select, party, customization, crafting, inventory, and camp-building UI inspiration for Cube Wanderers. The images establish a dark, readable, blue-accented interface layered over bright voxel adventure scenes.

## Files

### `1bb6b159-5c79-4f42-9637-b9e4dad28382.png`

- Dimensions: 1672 x 941.
- Board title: "Game Menu".
- Purpose: title screen, world selection, party list, host/join flow, settings preview, and empty party state.

### `25d13579-b9b4-41fe-94bb-2860faa7893a.png`

- Dimensions: 1672 x 941.
- Board title: "HUD & UI".
- Purpose: in-game HUD, compass, minimap, quest tracker, interact prompt, status panels, inventory, map, notifications, and crafting popup.

### `ChatGPT Image Jun 21, 2026, 12_10_40 PM.png`

- Dimensions: 1672 x 941.
- Board title: "Terrain & Environment Mockups" plus "Game Menu Mockups".
- Purpose: combined reference for terrain cards and multiple menu panels including main menu, world select, party, avatar customization, vehicle garage, inventory, and camp building.

Note: the folder also contains `ChatGPT Image Jun 21, 2026, 12_10_40 PM.png:Zone.Identifier`, which is a metadata sidecar and not an image reference.

## Overall UI Direction

Shared UI traits across all files:

- Dark translucent panels over colorful voxel environments.
- Electric-blue section titles, active states, borders, and primary buttons.
- White text for primary labels, muted gray for secondary copy.
- Chunky iconography matching the cube-world art style.
- Rounded panels with thin outlines and subtle inner shadows.
- Large scenic art behind menus, not a flat abstract background.
- Controls grouped by game task: journey start, world select, party, settings, inventory, crafting, vehicle, camp building.
- Visual hierarchy is clear: one primary action, secondary panels nearby, contextual details below or to the side.

Agents should treat the UI as game-ready functional screens, not marketing landing pages.

## Image: Game Menu Board

File: `1bb6b159-5c79-4f42-9637-b9e4dad28382.png`

### Main Title Screen

The largest panel shows the Cube Wanderers title over a warm sunset exploration scene.

Visible elements:

- Large title: "Cube Wanderers".
- Main action: "Start Journey".
- Supporting text: begin adventure in a vast open world.
- Character party in the scene foreground.
- Forest, mountains, sunset, birds, block terrain, and warm cinematic lighting.
- Right-side player profile card with avatar, name `Explorer1`, level 12, progress bar, and settings gear.
- Party panel showing `Your Party 3/4`.
- Party entries: Explorer1 as leader, RangerX level 10, Builder99 level 8, plus invite friend slot.
- World preview card for "Pinewood Valley", with day state.

Implementation notes:

- Make "Start Journey" the dominant button.
- Keep title legible on scenic backgrounds using shadow/outline.
- Put player and party status in compact right-side cards.
- Use world preview as a bridge into world selection.

### World Select

The bottom-left section shows selectable world cards:

- Pinewood Valley: day, recommended, selected state with blue border.
- Stonefall Cliffs: day.
- Ember Highlands: sunset.
- Frostbourne: day, snowy.
- Lush Grove: day.

Implementation notes:

- Each world card should include thumbnail, name, time/biome marker, and optional recommendation/difficulty metadata.
- Selected state should use blue border and subtle glow.
- Cards should be large enough for the biome art to be useful.

### Title Screen Variations

Two smaller cards show alternate title screen compositions:

- Night campfire scene with party around a fire and "Start Journey".
- Sunset overlook scene with lone explorer and mountains.

Implementation notes:

- Support multiple background variants by biome, time of day, or save slot.
- Keep title and primary action placement consistent across variants.

### Host / Join Flow

Three connected panels show multiplayer entry:

- `Play Together`: choose host or join world.
- `Host World`: world name field, privacy dropdown, create button.
- `Join World`: code field, recent worlds list, connection-strength indicators.

Implementation notes:

- Multiplayer flow should be short and panel-based.
- Host requires world name and privacy.
- Join requires code and can offer recent sessions.
- Keep "Back" available at each step.

### Settings Preview

Settings panel includes:

- Audio slider.
- Music slider.
- Controls row with "Default".
- Accessibility row.
- Back button.

Implementation notes:

- Settings can start as compact preview on title menu and expand to full settings screen later.
- Sliders use blue tracks and dark panel backgrounds.

### Empty Party State

The empty party card shows gray placeholder characters and an invite-friend action.

Implementation notes:

- Empty states should explain the missing content in one sentence.
- Use a single action button, such as "Invite Friend".

## Image: HUD & UI Board

File: `25d13579-b9b4-41fe-94bb-2860faa7893a.png`

### Main Gameplay HUD

The large panel shows third-person exploration with an explorer overlooking a valley.

Visible HUD elements:

- Player card in top-left: avatar, name "Explorer", level 24, green progress bar, and small status icons.
- Compass across the top center with W, NW, N, NE, E markers and tick marks.
- Minimap in upper-right with location label "Pinecrest Valley", map icons, plus/minus zoom controls.
- Quest tracker below minimap.
- Interact prompt near the player: `E` key, "Interact", target "Campfire".
- Bottom-left status bars for health, hydration/water, and stamina/energy.
- Bottom-center hotbar with tools and resources, including sword/tool, pickaxe, axe, torch, block resources, wood, rope, and bottle.
- Bottom-right weather/time card: temperature 24 C, clear, 17:45, day 12.

Implementation notes:

- Keep HUD elements anchored to screen edges to preserve the scenic center.
- Key prompts should be large enough to read quickly.
- Hotbar slots need numeric counts and selected-slot highlight.
- Compass and minimap should agree on heading/location language.

### Component Panels

The board also isolates core UI components:

- Compass and heading strip.
- Minimap card with zoom controls.
- Quest tracker with active quest list.
- Interact prompt card.
- Notifications list.
- Player status bars.
- Temperature and weather panel.
- Party status panel with role icons and levels.
- Vehicle status panel for Explorer 4x4 with fuel and durability.
- Map screen with legend, explored percentage, waypoints, quests, landmarks, camps, villages, caves, and resources.
- Inventory grid with item stacks, tabs, currency count, and carry weight.
- Crafting popup for stone pickaxe with ingredients and craft button.

### Quest Tracker Details

Visible active quests:

- "A New Beginning": build a campfire, progress 0/1.
- "Stone Tools": craft a stone pickaxe, progress 0/1.
- "Explorer's Path": discover 3 landmarks, progress 1/3.

Implementation notes:

- Quest names use yellow or green emphasis.
- Objectives stay concise.
- Track action is shown as `Press J to Track`.

### Crafting Popup Details

The crafting popup shows:

- Item: stone pickaxe.
- Type: tool.
- Description: basic pickaxe for mining stone.
- Ingredients: stone, wood, rope with available/required counts.
- Quantity stepper.
- Primary `Craft` button with `F` shortcut.
- Pin recipe affordance.

Implementation notes:

- Crafting should show ingredient availability clearly.
- Use icon plus text for item identity.
- Keyboard shortcut labels should be visually distinct from normal text.

## Image: Terrain And Game Menu Mockups

File: `ChatGPT Image Jun 21, 2026, 12_10_40 PM.png`

This board combines environment thumbnail references with several focused UI mockups. In this folder, treat it as menu inspiration. For biome art direction, also see the terrain README.

### Terrain Cards At Top

Visible terrain/environment options:

- Grassland / Forest Valley.
- Desert Canyon.
- Rocky Mountain.
- Crystal Cave.
- Swamp.
- Snow Biome.
- Volcanic Region.
- Coastal Island.
- Sandstone Arch Canyon.

Implementation notes:

- These cards work well as world-select thumbnails, mission cards, biome unlocks, or map-region cards.
- Number labels imply ordered progression or gallery indexing.

### Main Menu Mockup

The large bottom-left mockup shows:

- Cube Wanderers logo/title.
- Subtitle: explore together.
- Background scene with party, vehicle, floating island/valley vista, and bright daytime sky.
- Left vertical menu: Start Journey, Continue, Join Friends, Customize, Settings, Exit.
- Top-right profile area with username, level, trophy, mail, and settings icons.
- Bottom currency/resources: coin, blue cube currency, purple gem currency, and add button.

Implementation notes:

- This is a good reference for the full main menu layout if the title screen needs more navigation than a single "Start Journey" action.
- The active primary action uses a blue filled button.
- Secondary actions use darker transparent rows.

### World Select Panel

World cards:

- Greenfield Valley: easy.
- Redrock Basin: medium.
- Frostpeak Range: hard.
- Crystal Hollow: hard.

Each card shows a thumbnail and progress counters.

Implementation notes:

- Difficulty can be color-coded.
- Use progress bars/counters for discovered or completed objectives.
- Include a "Manage Worlds" action for save/world management.

### Party Panel

Shows party status `3 / 4` with:

- OffroadLegend as host, level 24.
- TrailBlazer, level 19.
- Mochi3341, level 18.
- Invite friend slot.
- Start Journey button.

Implementation notes:

- Host status should be an explicit badge.
- Party rows need avatar, name, level, and online/status state.

### Avatar Customization Panel

Shows:

- Character preview.
- Category buttons: Hair, Face, Outfit, Backpack, Emote.
- Left/right arrows for cycling.
- Color swatches along the bottom.

Implementation notes:

- Useful for compact in-menu customization, separate from the full avatar studio reference in the characters folder.

### Vehicle Garage Panel

Shows:

- Vehicle name "Overland Jeep".
- Vehicle type "All-Terrain".
- Vehicle preview.
- Stats: speed, handling, durability, fuel capacity, storage.
- Customize button.
- Carousel dots and left/right arrows.

Implementation notes:

- Vehicle UI should expose both cosmetic selection and gameplay stats.
- Use stat bars for quick comparison.

### Inventory Panel

Shows:

- Inventory weight/capacity `42 / 60 kg`.
- Resource stacks, crystals, mushrooms, med kit, fuel, tools, flashlight, hook, and other items.
- Grid layout with compact icons and counts.

Implementation notes:

- Inventory grid should match the item icon style from the resources folder.

### Camp Building Panel

Shows:

- Camp scene with tent, campfire, crafting/workbench area, storage, and trees.
- Build menu categories: tent, fire pit, workbench, storage, farm plot.
- Action buttons: Place, Rotate, Cancel.

Implementation notes:

- Build mode needs selected-object preview, category list, and clear placement controls.
- Keep Place as the primary blue action.

## Suggested UI Component Inventory

Agents can extract the following UI components from this folder:

```json
{
  "screens": [
    "title_screen",
    "main_menu",
    "world_select",
    "host_world",
    "join_world",
    "party_lobby",
    "settings_preview",
    "avatar_customization",
    "vehicle_garage",
    "inventory",
    "camp_building",
    "map_screen",
    "crafting_popup"
  ],
  "hud_components": [
    "player_card",
    "status_bars",
    "compass",
    "minimap",
    "quest_tracker",
    "interact_prompt",
    "hotbar",
    "weather_time",
    "notifications",
    "party_status",
    "vehicle_status"
  ],
  "style": {
    "surface": "dark translucent panels",
    "accent": "electric blue",
    "primary_action": "blue filled button",
    "typography": "bold readable game UI",
    "icons": "cube-themed line and filled icons"
  }
}
```

## Shared Agent Guidance

- Use scenic gameplay art as the background for title and menu screens.
- Keep primary actions obvious and visually stronger than secondary actions.
- Maintain blue accent consistency for active states, progress, selected cards, and primary buttons.
- Keep HUD panels compact so the world remains visible.
- Pair icons with labels for critical gameplay information.
- Avoid text-heavy panels where an icon, card, bar, or thumbnail communicates faster.

