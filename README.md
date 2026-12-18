# Skeleton Pose Editor V14.0

A local-first asset workspace mirroring the RPG asset server hierarchy.

## Asset hierarchy

`Rig` is the root resource. Each Rig owns generic motions and linked characters. Each Character is bound to one Rig, stores its own bone overrides/body profile, and may own character-specific motions.

- **Rig**: approved reusable skeleton template; read-only in this editor.
- **Rig Motion**: reusable motion clip bound to a Rig.
- **Character**: character skin bound to a Rig; SVG parts and bind pose are preserved.
- **Character Motion**: a character-specific motion clip that uses the same Rig.

## Server-synced catalog

The editor loads four approved Rig templates from the RPG asset server:
- `humanoid_biped_3q_right` v2
- `quadruped_side` v1
- `avian_winged_3q` v1
- `serpentine_side` v1

The server-approved character currently bundled is `ghost_moss_vine_mask_imp` v1. The editor also includes the local-only `hunched_goblin_bentback` character with four editable weapons and sixteen weapon-specific motion previews; this local character extension is not uploaded to the RPG asset server.

The human Rig also shows the existing eight local preview clips from the original editor. Quadruped, avian and serpentine have clearly marked local procedural preview motions so their skeleton structures can be inspected and tested. These are **not** approved server assets. Character-specific motion lists are empty until one is created locally or approved on the server.

## Character-specific skeleton adjustments

The public Rig is never mutated. Character edits are stored separately under `character.data.boneOverrides`:
- `rotationDeg`: additive local rest rotation
- `offsetX` / `offsetY`: local pivot adjustment
- `lengthScale`: scales the bone's parent-to-pivot bind offset
- `partScaleX` / `partScaleY`: scales the SVG part around its bone pivot

The editor includes hunched-goblin, lanky and squat-brute presets for the human Rig. The original server `bindPose` remains intact. Joint corrections live in `character.data.boneOverrides`; independent SVG artwork corrections live in `character.data.partOverrides`, keyed by part ID. Each part supports local offset, rotation and scale independent of its joint. Changes are held in memory only and are included when exporting the character bundle.

## Motion editing

- Server-approved motions are read-only snapshots. Editing one creates a local draft copy.
- Local preview clips can be cloned into editable drafts.
- New generic motion drafts can be created for any Rig.
- Character motions can be derived from a Rig motion and then edited independently.
- Motion tracks use `rotationDeg`, `offsetX` and `offsetY` channels with millisecond keyframes.
- Exported motion JSON follows the server `motion_clip` shape, but remains a local draft until explicitly submitted and approved.

Local drafts and character overrides are held in memory for the current page session only; refreshing the page discards them. Export buttons produce standalone Rig, Motion or Character bundle JSON. No browser localStorage is used and no server assets are changed by this editor.

## Advanced editor

The original human IK/keyframe editor remains available in the collapsed **人形高级动作编辑器** section. It is intentionally scoped to the human Rig; the new asset workspace is the multi-Rig browser and generic editor.

## Run

Open `index.html` in a modern browser. Keep the directory tree intact. No external runtime dependencies or build step are required. GitHub Pages deploys the repository root through `.github/workflows/deploy-pages.yml`.


## V13 preview camera fix

The multi-rig workspace now computes a fixed camera envelope from all available generic and character-specific motion samples, including the character part bounds. Camera scale and center are cached per Rig/Character and are not recalculated on every animation frame. The ground guide is anchored to the neutral foot-contact pose instead of following the currently lowest joint. The preview canvas now uses a 16:10 intrinsic aspect ratio and no longer clamps its height in a way that can distort the artwork.


## V13.2 hunched goblin character

Added the rig-bound character “佝偻哥布林 · 破牙” to the character workspace. It uses the approved humanoid_biped_3q_right v2 skeleton with bone overrides for a pronounced forward hunch, lowered head, shortened legs and long drooping arms. The character is built from 23 separate SVG parts for animation editing.


## V13.3 goblin rig corrections

- Set the goblin's right arm render order to `rear` for combat idle, walk, and run cycles, so the entire right arm is drawn before the legs and torso.
- Shortened the left elbow pivot spacing and extended the forearm artwork upward to overlap the upper-arm end, closing the visible elbow gap through animation.


## V13.4 elbow overlap refinement

- Set the left elbow pivot to 82 px from the upper-arm pivot, matching the upper-arm artwork's endpoint; extended the forearm's proximal cap and its SVG bounds to guarantee overlap during idle and movement poses.


## V13.8 — Goblin weapon sets

The hunched goblin now has four selectable right-hand weapons: chipped dagger, elm club, cracked short spear, and notched hand axe. Each weapon is a separate SVG part attached to `hand_r`, with the hand rendered over the grip. The character includes four weapon-specific motion clips per weapon (idle, walk, run, and attack). Select a weapon in the preview header; the character-motion list filters to that weapon's clips. All changes are local to this GitHub editor bundle and are not uploaded to the asset server.


## V13.8 — independent SVG part transforms

- Added per-part local offset, rotation and scale, separate from joint pose and animation tracks.
- Both the multi-Rig asset workspace and legacy human IK editor can edit the selected SVG part; the advanced editor also supports dragging the selected joint handle to translate only the artwork.
- Character bundle export includes `data.partOverrides`; motion-patch export remains focused on keyframes.
- Removed browser localStorage persistence. All edits are session-only until exported; refreshing the page resets to bundled assets.


## Weapon-side rendering and grip orientation (V14.0)

- The right shoulder and upper arm default to the rear layer; the right forearm, wrist, hand and weapon also default to the rear layer.
- Defensive clips may selectively place only the right forearm and below in front while keeping the upper arm behind.
- Character-specific motion objects are passed to the renderer directly so local draft clips retain their render-order metadata.
- Weapon artwork is rendered immediately after the right hand, placing the weapon visually above the hand and grip. Weapon parts are resolved from the canonical parts list rather than relying on drawOrder to include them.
- Weapon artwork is anchored at its grip point and its authored weapon axis is aligned perpendicular to the live wrist-to-hand locator vector. The hand node may be a non-rendering palm-center locator; inward/outward selects the two opposite perpendicular directions.
- The dagger close-stab preview uses a compact forward thrust with the right hand kept clear of the face.


## V14.1 — 巨人哥布林·裂山（本地可编辑角色）

- Added `giant_goblin_cragbreaker` as a local-only character bundle in the human Rig workspace.
- Uses the approved `humanoid_biped_3q_right` v2 Rig without modifying the shared skeleton.
- Includes 23 independently editable SVG parts and character-level bind-pose / part overrides.
- Intended for proportion, joint, and SVG-part refinement in the editor; it is not an approved RPG asset-server character.
- The compressed local bundle is decoded by the browser before the workspace initializes. No server asset or existing character is overwritten.


## V14.2 — 裂山造型修订

- 重绘头部轮廓与面部特征，重做双手拳形。
- 移除独立腕部 SVG 皮肤件；保留腕骨作为手掌挂点。
- 将左右手骨骼绑定点移至腕关节，手掌掌根从腕点开始。
- 收窄下腰段并加宽骨盆段，强化下躯干的倒梯形轮廓。
- 所有改动仅作用于裂山本地角色草稿，不改动通用 Rig。


### V14.2 — 巨人哥布林·裂山解剖修订

- Refined the head into a stern three-quarter goblin face with a heavier brow, narrower eyes, an angular muzzle and smaller tusks.
- Redrew both hands as distinct fists. Wrist nodes sit at the palm roots; hand nodes remain non-rendering locators at the palm centers with non-zero offsets. Each complete hand SVG is attached to its wrist node; no separate wrist SVG is drawn.
- Reshaped the lower torso into a broad-top, narrow-bottom trapezoid.
- Preserved the existing display-pose placements and the other character-specific joint/part adjustments.
- The local character bundle now contains 21 SVG parts; this remains a local editor draft and is not uploaded to the RPG asset server.


## V14.3 — 裂山手掌挂点与武器方向修正

- The wrist node is the hand SVG pivot at the palm root.
- The child hand node is a non-rendering locator at the palm center, with a non-zero wrist-local offset (left `[-2, 18]`, right `[2, 18]`).
- The hand SVG part is attached to `wrist_l` / `wrist_r`; the locator bones `hand_l` / `hand_r` intentionally have no SVG parts.
- This restores a valid wrist-to-palm vector for the existing perpendicular weapon-axis rule. Inward/outward selects the two opposite perpendicular directions.
- Added `AGENTS.md` and `docs/rig-hand-node-convention.md` so future AI asset work does not confuse bones with rendered parts.

## V15.0 — 双手武器握持约束

- Added data-driven secondary grip metadata to weapons: the secondary hand bone, local grip point, IK stop joint and allowed haft-slide range.
- The primary hand remains anchored to the weapon. The secondary hand is solved against a transformed grip point with a rotation-limited CCD IK chain.
- `haftSlidePx` describes the weapon sliding through the primary hand; `secondaryGripSlidePx` independently describes the secondary palm sliding along the haft. They are separate tracks and must not be conflated.
- Dragging the secondary palm projects the drag onto the haft axis and edits `secondaryGripSlidePx`; the hand cannot drift off the weapon. The UI also exposes both slide tracks independently.
- Added a live binding toggle plus independent primary/secondary slide controls to character-motion editing. Scrubbing and playback keep both controls synchronized. The preview shows the secondary-hand target and residual error.
- Motion export adaptively bakes the constrained arm rotations into ordinary `rotationDeg` tracks, preserving compatibility with playback systems that do not run editor-side IK.
- Added `cragbreaker_slam_v5` as the default local preview so the constraint can be checked against the 760 ms / 31-keyframe reference clip.
- New weapon configuration example:

```json
{
  "grip": {
    "mode": "perpendicular_to_attachment_edge",
    "point": { "x": 0, "y": 150 },
    "handAnchor": { "x": 0, "y": 12 },
    "axisStart": { "x": 0, "y": 160 },
    "axisEnd": { "x": 0, "y": -210 },
    "primarySlideRangePx": [-20, 160],
    "secondary": {
      "boneId": "hand_l",
      "point": { "x": -22, "y": 200 },
      "slideRangePx": [-170, 170],
      "slideDirection": "toward_axis_start",
      "stopBoneId": "shoulder_l"
    }
  }
}
```

For a motion using that weapon, add a time-varying `secondaryGripSlidePx` array. Positive values move the secondary hand toward `axisStart` when `slideDirection` is `toward_axis_start`; `haftSlidePx` remains the independent primary-hand/weapon slide.

```json
{
  "haftSlidePx": [{ "timeMs": 0, "value": 0 }, { "timeMs": 180, "value": 115 }],
  "secondaryGripSlidePx": [{ "timeMs": 0, "value": 160 }, { "timeMs": 70, "value": -155 }, { "timeMs": 180, "value": -130 }]
}
```
Run the focused constraint tests with:

```bash
node --test tests/weapon-grip-constraints.test.js
```


## Cragbreaker — unarmed jump slam

- Added the character-local preview motion `cragbreaker_unarmed_jump_slam_v1` (1.08 s): crouch, leap, overhead wind-up, descending double-fist ground hit, landing compression, and recovery.
- The motion explicitly selects `weaponId: ""`; the editor now exposes an `空手` option and preserves it when selecting the clip.
- `allowAirborne: true` prevents the optional ground-lock preview from cancelling the jump.
- The impact event is authored at 660 ms as `heavy_ground_impact`; visual effects and sound remain separate.
- Preview registration: `cragbreaker-unarmed-jump-slam.js`.
- Exportable clip data: `motions/cragbreaker_unarmed_jump_slam_v1.json`.

To preview it, open the Cragbreaker character's **角色动作** tab and select **巨人哥布林 · 空手跃起砸地**. The weapon selector switches to **空手** for this clip.

### 武器模板

AI 制作持械动作优先使用 [参数化武器目录与离线工具](docs/weapon-authoring.md)，运行 `node tools/weapon.cjs list` 查询可选装备。

在「关联角色」或「通用动作」预览区打开「武器模板」。调整柄长、粗细、头部比例、握点和镶嵌色后装备。同一角色每款保留一件，更新沿用原 ID。握点按距头端的柄长百分比计算。双手款适配通用动作时默认开启辅手约束，若手臂够不到，请缩短握距或调整手臂姿势。改柄长后请检查已有滑动关键帧，编辑器不会改写旧动作。

导出当前角色包保存本次调整。模板参数在 weapons[].template，部件和 SVG 随包导出。新增款式见 weapon-templates.js，柄沿局部 +Y，头部朝 -Y。

### 多部件装备与弓弦

- 双刀、剑盾、双爪和拳套使用同一个 weaponId 下的两个 SVG。主手用 weapon.grip，副手用 part.grip 和左腕到左掌的定位轴。副手独立跟随左腕，不使用长柄武器的辅手 IK。
- 反曲弓挂在右手，part.bowString.tips 保存弓梢坐标。编辑器根据 follow 将弦中点从静止位置插值到左手。默认 0，配合拉弓姿势调到 100%。该比例是装备参数，不是随时间变化的射击动画。独立 SVG 只含弓身，外部渲染器需另绘弓弦。
- 手弩、短杖、法杖、匕首和折扇为单手模板。太刀、方天戟和长棍使用双手握持。模板参数入口为 WeaponTemplates.fields(key)。

### 通用动作分层

从左侧选择下身动作，再在「上身」选择自动、原动作或另一段通用动作。比如选奔跑和战斗待机，可让腿继续奔跑、双手稳定持械。双手长柄装备默认自动组合待机与走跑。用「适配到」创建角色动作后可分别调节两手滑柄。详见[分层与换装](docs/rig-motion.md)。
