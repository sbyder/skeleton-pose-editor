# Character asset library

Commit one complete `rpg-character-bundle-v1` JSON file per character into this directory. The editor discovers and loads `.json` files here automatically on startup (public GitHub Contents API; no catalog edit required).

Each bundle must contain `data`, `files`, and a compatible `rig` snapshot. Keep SVG strings embedded in `files`, and ensure `data.rig.id` / `data.rig.version` match an existing Rig in `asset-catalog.js`.

Use a stable, unique character ID and a filename such as `my_character_v1.json`. This directory is the source library; it does not itself submit assets to or approve them on the RPG asset server.
