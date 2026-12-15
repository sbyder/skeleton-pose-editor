# Skeleton Pose Editor V10

A standalone, offline-capable keyframe editor with multi-character SVG skin preview.

## Run

Open `index.html` in a modern browser. Keep the directory tree intact. No external runtime dependencies or build step are required.

- `index.html` — editor UI
- `rigs/humanoid_biped_3q_right_v2.js` — canonical server Rig snapshot
- `editor-data.js` — motion clips and editor metadata, bound to the canonical Rig
- `character-assets.js` — approved character bundle snapshot from the RPG asset server
- `character-renderer.js` — bone-local SVG skin renderer
- `editor.js` — pose, IK, keyframe, multi-character import/export

## Canonical asset alignment

The canonical rig is **`humanoid_biped_3q_right` v2.0.0**, read from the RPG asset server. Its 24 bone IDs, parent relationships, bind offsets, lengths, default rotations and rotation limits were checked against the previous editor rig before replacing the local preview variant. The editor now exposes the server rig ID/version directly; there is no local `wrist_preview` rig identity.

The bundled character is **`ghost_moss_vine_mask_imp` v1**, state `approved`, bound to `humanoid_biped_3q_right` v2. Its character data and SVG files are embedded as a portable snapshot from the asset server. The editor does not modify or republish server assets.

The two approved motions bundled from the server are `human_combat_idle_v1` v2 and `human_walk_cycle_v1` v2. The other eight existing clips remain local previews and are explicitly marked `local_preview`; they are not represented as server-approved assets.

## Multiple character skins

- Choose a loaded character from **当前角色**.
- Use **导入角色包 JSON** to add another character.
- Use **导出当前角色包** to export a portable JSON containing `serverAsset`, the canonical `rig` snapshot, `data` and every SVG in `files`.
- The importer accepts this editor bundle and the direct structured character payload returned by the RPG `get_rig_character` operation.
- A character is accepted only when its Rig ID/version, bone-local coordinate space, view, part bindings and referenced SVG files are compatible. Incompatible skeletons are rejected instead of being squeezed or silently remapped.

The renderer places each SVG at its bone's world pivot, applies the accumulated parent-to-child rotation, and scales its local bounds with the same viewport transform as the skeleton. Per-motion right-arm depth metadata is respected. Enable **显示骨骼连线** to inspect the rig over the rendered skin.

## Editor viewport\n\nThe main pose stage uses the same portrait reference frame as the character assembly preview: `viewBox=-235 -520 470 610`. This keeps the character's on-screen occupancy consistent with the approved preview instead of placing the same figure in an unnecessarily wide landscape canvas. Mini motion cards retain their compact landscape framing.\n\n## Editing and export

IK drag, free node offsets, numeric joint editing, root translation, keyframe add/remove, undo/redo and independent clip playback remain available. Motion-patch/full-project exports are editor exchange formats, not approved server Motion assets. `offsetX` and `offsetY` still require conversion to an engine-supported representation before production upload.

Character bundle export is separate from motion patch export. Browser edits remain local until explicitly exported; the editor does not write to the RPG asset server.
