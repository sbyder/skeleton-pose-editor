# Instructions for AI coding agents

## Weapon selection before authoring motions

For every equipped idle, attack, skill or new character loadout, read [AI weapon authoring](docs/weapon-authoring.md) first. Preserve explicitly requested and already bound equipment. For new gear, **use a repository template first**. Run `node tools/weapon.cjs list`, select by handling and silhouette, adjust its parameters in code, and bind the resulting ID before authoring the matching idle. Do not ask the user to configure the UI. Only author new SVGs when no template fits or the user requests a custom design. Extend the reusable catalog for missing common types. Never duplicate a weapon per motion.

Before creating, editing, or reviewing any skeletal character, motion clip, or motion editor behavior in this repository, read:

- [Rig hand-node convention](docs/rig-hand-node-convention.md)
- [Motion authoring and reuse](docs/rig-motion.md) for idle, attacks, retargeting, equipment, IK, and motion UI work
- [Local visual-review checklist](docs/rig-visual-review.md) before delivery

For motion work, identify the character, equipment and matching combat idle first. Preserve user-edited poses and gameplay events. Validate the transition into and out of the action on the rendered character, including interpolated frames. For editor changes, test both empty hands and equipped weapons.

These rules are part of the asset format, not optional stylistic advice.

## Non-negotiable rig terminology

- **Bone / node**: a transform in the hierarchy. It may be a joint, pivot, or non-rendering locator.
- **Part**: visible artwork, normally an SVG, rendered at the transform of the bone named by `part.boneId`.
- **Locator**: a bone intentionally used as a spatial reference (for example, the palm center or weapon grip). A locator does not need a rendered part.
- Never assume that every bone must have an SVG, or that every SVG must attach to a bone with the same semantic name.

## Humanoid hand convention

For the shared `humanoid_biped_3q_right` rig:

- `wrist_l` / `wrist_r` are the palm-root pivots and own the complete hand artwork.
- `hand_l` / `hand_r` are child locator nodes near the palm center. They are normally non-rendering.
- Preserve a non-zero wrist-to-hand vector. The default local offsets are left `[-2, 18]` and right `[2, 18]`, subject to the rig's coordinate convention.
- Weapon alignment uses the wrist-to-hand edge. Coincident wrist and hand nodes make that edge degenerate and cause unstable or meaningless orientation.
- Perpendicularity does not determine which way the weapon points: the two normals are opposites. The default is `outward`; select `inward` explicitly for a reverse-grip or inward-facing pose. Keep that choice in the motion/weapon data; do not guess a new direction frame by frame.

Do not change this convention casually. If a character needs a different hand anatomy, document the character-specific convention and verify every affected weapon and motion.

## Required validation before delivery

1. Inspect the hierarchy and the rendered parts separately.
2. Confirm every visible part is attached to the intended pivot.
3. Confirm locator bones have the expected non-zero offsets.
4. Preview the bind pose and at least one relevant motion.
5. If the character can hold a weapon, preview it equipped and verify that the grip and orientation remain stable while the wrist rotates.
6. Export a preview image and inspect it. Do not rely on JSON validity or a successful upload as proof that the character looks correct.
7. Update the relevant local revision, manifest notes, documentation, and cache-busting key when changing a local bundle.

Do not modify the shared Rig merely to compensate for a character-specific SVG placement problem. Prefer a character-level bind-pose or part adjustment unless the shared Rig itself is wrong.
