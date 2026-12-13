# Kopitiam Horror, Godot version

Day 1 rebuilt in Godot 4.8 (GL Compatibility renderer), exported as an Android app.
The web game in the folder above is unchanged.

- `main.gd` world, player, sound
- `day1.gd` the Day 1 story
- `ui.gd`, `npc.gd` on-screen parts and characters
- `hands.gd` first-person arms (switched off: `SHOW`), `acting.gd` characters looking, talking, nodding and drinking
- `fx.gd` pouring sugar, beans, powder and water, and the cloth
- `world/world.glb` the shop, street and house, taken from the web game
- `export_presets.cfg` preset "Android"; the signing key is not stored in this repo
