# Vehicle Asset Inspiration

This folder contains vehicle lineup, build-sheet, and vehicle studio UI references. The folder name is spelled `vechicles` in the repository; keep that path when linking or scripting against these files.

## Files

### `ChatGPT Image Jun 21, 2026, 11_58_21 AM (1).png`

- Dimensions: 1448 x 1086.
- Board title: "Cube Off-Road Lineup".
- Purpose: six vehicle archetypes with clean silhouettes and role descriptions.

### `ChatGPT Image Jun 21, 2026, 11_58_22 AM (2).png`

- Dimensions: 1448 x 1086.
- Board title: "Cube Off-Road Build Sheet".
- Purpose: implementation-facing vehicle views, geometric breakdowns, and Three.js build guidance.

### `ChatGPT Image Jun 21, 2026, 11_58_24 AM (3).png`

- Dimensions: 1672 x 941.
- Board title: "Cube Vehicle Studio".
- Purpose: vehicle customization UI reference for body style, wheels, accessories, colors, and export.

## Overall Vehicle Style

All vehicles use a chunky cube-world off-road design:

- Boxy vehicle bodies with readable silhouettes.
- Oversized tires with blocky tread.
- Modular bumpers, roof racks, spare tires, lights, cargo, winches, snorkels, and ladders.
- Bright toy-like colorways balanced with dark tires and gray/black mechanical parts.
- Three-quarter presentation for visual appeal and front/side/back views for construction.
- Game-ready geometry intended for Three.js-style grouped primitives.

Agents should preserve the playful, rugged proportions. Avoid realistic vehicle complexity, thin mechanical details, or fragile silhouettes.

## Image: Cube Off-Road Lineup

File: `ChatGPT Image Jun 21, 2026, 11_58_21 AM (1).png`

The lineup shows six distinct vehicle archetypes on a clean white background.

### Jeep

- Green compact 4x4.
- Square front grille, short body, roof lights, spare tire, raised suspension, chunky tires.
- Label description: classic trail-ready adventurer.

Suggested gameplay role:

- Default all-terrain vehicle, early unlock, balanced handling.

### Pickup

- Orange lifted pickup truck.
- Longer hood and open cargo bed, roof light bar, front hooks/winch, rugged wheels.
- Label description: tough, versatile, and lifted.

Suggested gameplay role:

- Cargo hauling, resource transport, stronger utility than jeep.

### Buggy

- Yellow open-frame dune buggy.
- Roll cage, small body, flag, exposed wheels, lightweight profile.
- Label description: fast, agile, built for dunes.

Suggested gameplay role:

- Speed and handling, desert travel, low cargo capacity.

### Overlander

- Tan expedition SUV.
- Roof rack loaded with crates/bedrolls, spare tire, fuel can, lights, ladder/accessory gear.
- Label description: expedition-ready and fully equipped.

Suggested gameplay role:

- Long-range travel, storage, survival bonuses, multi-biome exploration.

### Rally Truck

- Red heavy-duty support/rally truck.
- Boxy rear body, roof lights, white markings, rugged bumper, utility/service identity.
- Label description: heavy-duty desert support machine.

Suggested gameplay role:

- Repair/support vehicle, durability, emergency supplies, desert rally events.

### Mud Truck

- Blue oversized truck.
- Very large tires, high suspension, exhaust stacks/snorkel-like verticals, roof lights.
- Label description: big tires, big power, big fun.

Suggested gameplay role:

- Mud/swamp traversal, obstacle clearing, powerful but less agile.

## Image: Cube Off-Road Build Sheet

File: `ChatGPT Image Jun 21, 2026, 11_58_22 AM (2).png`

This image provides construction references for the jeep and overlander.

### Jeep Views

Views shown:

- Front.
- Side.
- Back.
- Three-quarter view.

Visible jeep features:

- Olive green body shell.
- Flat hood.
- Box cabin and windshield.
- Front grille and bumper.
- Roof light bar.
- Door panels.
- Black fenders.
- Rear spare tire.
- Winch/hook on front bumper.
- Large black off-road tires.

Geometric breakdown parts:

- Body shell.
- Cabin.
- Hood.
- Fenders.
- Doors.
- Bumper.
- Winch.
- Lights.
- Windshield.
- Wheels/rims.
- Tires.
- Spare tire.

### Overlander Views

Views shown:

- Front.
- Side.
- Back.
- Three-quarter view.

Visible overlander features:

- Tan expedition body shell.
- Boxy cabin and hood.
- Roof rack with cargo boxes/bedrolls.
- Ladder on rear/side.
- Fuel can.
- Spare tire.
- Front lights and bumper.
- Undercarriage/chassis.
- Rugged tires.

Geometric breakdown parts:

- Body shell.
- Cabin.
- Hood.
- Fenders.
- Doors.
- Bumper.
- Winch.
- Windshield.
- Roof rack.
- Lights.
- Accessory boxes.
- Ladder.
- Fuel can.
- Spare tire.
- Wheels/rims.
- Tires.
- Undercarriage.

### Build Notes From The Image

The sheet explicitly recommends:

- Use `BoxGeometry` for main parts.
- Model wheels as grouped cylinders and boxes.
- Reuse materials for color variants.
- Keep accessories modular for customization.
- Maintain consistent scale and proportions across vehicles.
- Keep silhouettes readable from all angles.
- Use minimal geometry for optimal performance.
- Make vehicles easy to recolor and customize with shared parts.

The bottom scale cue places the vehicle near a human figure and suggests a vehicle height around 2.25 meters in the reference.

## Image: Cube Vehicle Studio UI

File: `ChatGPT Image Jun 21, 2026, 11_58_24 AM (3).png`

This image shows a browser-based vehicle customization interface.

Visible layout:

- Browser frame titled "Cube Vehicle Studio".
- Top bar with app name, help icon, share icon, and blue `Export` button.
- Left sidebar navigation with `Vehicles`, `Customize`, `Scene`, and theme toggle.
- Center stage with selected green jeep on a large round platform.
- Other vehicles displayed on smaller platforms around it.
- Bottom carousel with vehicle thumbnails: Jeep, Pickup, Buggy, Overland SUV, Rally Truck, Mud Truck.
- Right customization panel with tabs for `Body`, `Wheels`, `Accessories`, and `Colors`.

Visible customization controls:

- Body style grid: Jeep, Pickup, Buggy, Overland SUV, Rally Truck, Mud Truck.
- Tires row with multiple tire/rim options.
- Bumpers row with several bumper styles.
- Roof gear row with cargo rack variants.
- Lights row with light bar and lamp options.
- Accessory toggles: roof rack, spare tire, winch, snorkel, light bar, cargo boxes.

Implementation notes:

- Use blue borders/checks for selected body styles and selected parts.
- Keep the vehicle preview large and centered.
- Put part categories in tabs and visual option grids.
- Accessory toggles should update the 3D preview immediately.
- Export is the primary top-level action.

## Suggested Vehicle Data Model

```json
{
  "vehicle_id": "overlander",
  "display_name": "Overlander",
  "archetype": "expedition_suv",
  "geometry_style": "cube_offroad",
  "body_parts": [
    "body_shell",
    "cabin",
    "hood",
    "doors",
    "fenders",
    "bumper",
    "undercarriage"
  ],
  "wheel_parts": ["tires", "rims", "spare_tire"],
  "accessories": ["roof_rack", "cargo_boxes", "ladder", "fuel_can", "winch", "lights"],
  "gameplay_stats": {
    "speed": "medium",
    "handling": "medium",
    "durability": "high",
    "fuel_capacity": "high",
    "storage": "high"
  },
  "biome_tags": ["all_terrain", "mountain", "desert", "forest"]
}
```

## Shared Agent Guidance

- Build vehicles from modular parts so customization can swap body, wheels, lights, bumpers, roof gear, and accessories.
- Keep wheels large, tires chunky, and suspension readable.
- Make each vehicle archetype identifiable by silhouette before color.
- Use color to reinforce role: green for jeep, orange for pickup, yellow for buggy, tan for overlander, red for rally/support, blue for mud truck.
- Vehicle props should match the resource and camp props: crates, fuel cans, ropes, tools, lights, and bedrolls.
- Vehicles should feel like traversal tools in the same world as characters, camps, and terrain.

