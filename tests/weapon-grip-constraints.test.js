const test = require('node:test');
const assert = require('node:assert/strict');
const grip = require('../weapon-grip-constraints.js');

test('primary and secondary slide tracks are independent and range-clamped', () => {
  const binding = { grip: { primarySlideRangePx: [-20, 160] }, secondary: { slideRangePx: [-170, 170] } };
  const motion = { haftSlidePx: [{ timeMs: 0, value: 0 }], secondaryGripSlidePx: [{ timeMs: 0, value: 0 }] };
  grip.setSlide(motion, 100, 240, binding);
  grip.setSecondarySlide(motion, 100, -240, binding);
  assert.equal(grip.slideAt(motion, 100), 160);
  assert.equal(grip.secondarySlideAt(motion, 100), -170);
  assert.equal(motion.haftSlidePx.length, 2);
  assert.equal(motion.secondaryGripSlidePx.length, 2);
});

test('secondary grip point slides toward axisStart by default', () => {
  const binding = {
    grip: { axisStart: { x: 0, y: 10 }, axisEnd: { x: 0, y: -10 } },
    secondary: { point: { x: -22, y: 200 }, slideDirection: 'toward_axis_start' }
  };
  const point = grip.secondaryPointAt(binding, { secondaryGripSlidePx: [{ timeMs: 0, value: 35 }] }, 0);
  assert.deepEqual(point, { x: -22, y: 235 });
});

test('drag projection converts world distance back into weapon-local pixels', () => {
  const binding = {
    grip: { axisStart: { x: 0, y: 10 }, axisEnd: { x: 0, y: -10 } },
    secondary: { slideRangePx: [-170, 170], slideDirection: 'toward_axis_start' }
  };
  const motion = { secondaryGripSlidePx: [{ timeMs: 0, value: 0 }] };
  const frame = { angleDeg: 0, scaleX: 1, scaleY: 2, axisWorld: { x: 0, y: -1 }, slide: 0 };
  const value = grip.setSecondarySlideFromWorldTarget(motion, 0, frame, { x: 0, y: 0 }, { x: 0, y: 20 }, binding);
  assert.equal(value, 10);
});

test('binding auto-enables only when the motion has a secondary slide track', () => {
  const character = { data: { weapons: [{ id: 'maul', grip: { secondary: { boneId: 'hand_l' } } }] } };
  assert.equal(grip.resolveBinding(character, { weaponId: 'maul' }, 'maul').enabled, false);
  assert.equal(grip.resolveBinding(character, { weaponId: 'maul', secondaryGripSlidePx: [] }, 'maul').enabled, true);
  assert.equal(grip.resolveBinding(character, { weaponId: 'maul', gripConstraint: { enabled: false } }, 'maul').enabled, false);
});

test('CCD IK reaches a reachable hand target without changing the authored tracks', () => {
  const rig = { bones: [
    { id: 'root', parentId: null, defaultRotationDeg: 0, bindOffset: { x: 0, y: 0 }, rotationLimitsDeg: [-180, 180] },
    { id: 'shoulder_l', parentId: 'root', defaultRotationDeg: 0, bindOffset: { x: 0, y: 0 }, rotationLimitsDeg: [-180, 180] },
    { id: 'upper_arm_l', parentId: 'shoulder_l', defaultRotationDeg: 0, bindOffset: { x: 0, y: 0 }, rotationLimitsDeg: [-180, 180] },
    { id: 'forearm_l', parentId: 'upper_arm_l', defaultRotationDeg: 0, bindOffset: { x: 0, y: 10 }, rotationLimitsDeg: [-180, 180] },
    { id: 'wrist_l', parentId: 'forearm_l', defaultRotationDeg: 0, bindOffset: { x: 0, y: 10 }, rotationLimitsDeg: [-180, 180] },
    { id: 'hand_l', parentId: 'wrist_l', defaultRotationDeg: 0, bindOffset: { x: 0, y: 5 }, rotationLimitsDeg: [-180, 180] }
  ] };
  const character = { data: { bindPose: {}, boneOverrides: {} } };
  const pose = {
    p: { root: { x: 0, y: 0 }, shoulder_l: { x: 0, y: 0 }, upper_arm_l: { x: 0, y: 0 }, forearm_l: { x: 0, y: 10 }, wrist_l: { x: 0, y: 20 }, hand_l: { x: 0, y: 25 } },
    r: { root: 0, shoulder_l: 0, upper_arm_l: 0, forearm_l: 0, wrist_l: 0, hand_l: 0 }
  };
  const motion = { tracks: [] };
  const deps = {
    baseOffset: bone => bone.bindOffset || { x: 0, y: 0 },
    trackValue: () => 0,
    allowedAngle: (sourceRig, id, angle) => {
      const limits = sourceRig.bones.find(b => b.id === id)?.rotationLimitsDeg || [-180, 180];
      return Math.max(limits[0], Math.min(limits[1], angle));
    }
  };
  const result = grip.solveCCD(rig, pose, 'hand_l', { x: 10, y: 15 }, character, motion, 0, deps);
  assert.ok(result.error < 1, 'residual ' + result.error + 'px');
  assert.equal(motion.tracks.length, 0);
});
