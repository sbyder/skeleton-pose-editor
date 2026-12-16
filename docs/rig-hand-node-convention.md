# Rig convention: hand bones, rendered parts, and weapon locators

This document prevents a recurring ambiguity in skeletal character authoring: **a bone is not the same thing as a drawable body part**.

## 1. Three separate concepts

| Concept | What it represents | Must render? |
|---|---|---|
| Bone / node | A transform in the parent-child hierarchy | No |
| SVG part | Visible artwork rendered at a bone transform | Yes |
| Locator bone | A transform used as a spatial reference, such as a palm center or grip point | No |

The renderer draws an SVG part using `part.boneId` to find its pivot in the resolved pose. The name of the SVG part does not determine its pivot. The `boneId` field does.

A hand can therefore have a rendered SVG named `hand_r` that is attached to `wrist_r`, while the skeleton node `hand_r` remains a non-rendering locator. This is intentional, not a naming mistake.

## 2. Standard humanoid hand layout

For `humanoid_biped_3q_right`:

- `forearm_l/r` → `wrist_l/r` → `hand_l/r`
- `wrist_l/r`: pivot at the palm root; attach the complete hand SVG here.
- `hand_l/r`: child locator near the palm center; normally has no SVG part.
- Keep the locator offset non-zero. The standard bind offsets are left `[-2, 18]` and right `[2, 18]` in the wrist-local coordinate system.

The exact hand artwork may extend beyond the locator point. Its SVG origin and bounds should be authored around the palm-root pivot when attached to the wrist.

Do not create a second wrist skin SVG by default. The forearm artwork should meet the hand artwork cleanly; add a separate cuff or wrist component only when the design actually calls for one.

## 3. Why the wrist-to-hand vector matters

Weapon attachments use the directed edge from wrist to hand as a reference axis:

```text
edge = pose.p[hand] - pose.p[wrist]
```

The weapon's authored grip axis is aligned to one of the two perpendicular directions of this edge. Those two directions are opposites; selecting one is an explicit orientation choice, not something to guess independently in every animation frame.

The renderer selects between the two perpendicular directions through the explicit `weaponGripDirection` on the motion or `gripDirection` on the weapon. The default is `outward`; use `inward` when the intended grip/pose requires the opposite direction (for example, a reverse grip or an inward-facing throw pose). This is a bind/motion design choice, not a new angle to guess independently on each frame.

Consequences:

- If wrist and hand occupy the same point, the edge has zero length. Its angle is undefined.
- If the hand SVG is attached to the locator rather than the wrist, it pivots around the palm center and can look detached or rotate unnaturally.
- If the locator offset is changed, weapon orientation changes too. Treat it as rig geometry, not a cosmetic number.
- If a character uses a different grip convention, state it explicitly in the weapon/character data and preview it.

## 4. Common failure patterns

### Wrong: collapsing the locator onto the wrist

```json
{
  "wrist_r": { "restOffset": [27, 82] },
  "hand_r":  { "restOffset": [0, 0] }
}
```

This makes the child hand node coincide with the wrist. Any system deriving an axis from wrist to hand loses its reference direction.

### Wrong: treating a bone name as an automatic drawable slot

A node named `hand_r` does not imply that the hand SVG must attach to it. Check the intended pivot and the `part.boneId` value.

### Correct: wrist pivot plus palm-center locator

```json
{
  "wrist_r": { "restOffset": [27, 82] },
  "hand_r":  { "restOffset": [2, 18] }
}
```

The complete right-hand SVG is attached to `wrist_r`; `hand_r` is a non-rendering locator. The values above illustrate the character-local bind-pose convention; use the actual character's forearm placement rather than copying the wrist offset blindly.

## 5. Validation checklist

Before marking a character ready:

- [ ] Inspect the bone hierarchy and SVG part list independently.
- [ ] Verify the hand SVG parts attach to the intended wrist pivots.
- [ ] Verify `hand_l/r` are locator nodes if following the standard convention.
- [ ] Verify the wrist-to-hand vector is non-zero in the bind pose and relevant motion poses.
- [ ] Preview the character without a weapon to inspect the wrist/forearm seam.
- [ ] Preview each weapon type the character is expected to hold.
- [ ] Rotate the wrist and forearm through the relevant motion range; check for drift, flipping, detached artwork, and clipping.
- [ ] Export a preview image and visually inspect it before delivery.

A syntactically valid bundle is not a visually validated character.
