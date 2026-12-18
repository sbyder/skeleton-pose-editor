(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.EDITOR_WEAPON_GRIP = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const EPS = 1e-5;
  const finite = (v, fallback = 0) => Number.isFinite(Number(v)) ? Number(v) : fallback;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function rotate(p, degrees) {
    const a = degrees * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
  }
  function sampleScalar(keys, time, fallback = 0) {
    if (!Array.isArray(keys) || !keys.length) return fallback;
    const list = keys.filter(k => Number.isFinite(Number(k.timeMs)) && Number.isFinite(Number(k.value)))
      .slice().sort((a, b) => Number(a.timeMs) - Number(b.timeMs));
    if (!list.length) return fallback;
    if (time <= Number(list[0].timeMs)) return Number(list[0].value);
    for (let i = 0; i < list.length - 1; i++) {
      const a = list[i], b = list[i + 1];
      if (time <= Number(b.timeMs)) {
        const f = clamp((time - Number(a.timeMs)) / Math.max(EPS, Number(b.timeMs) - Number(a.timeMs)), 0, 1);
        return Number(a.value) + (Number(b.value) - Number(a.value)) * f;
      }
    }
    return Number(list[list.length - 1].value);
  }
  function upsertScalar(keys, time, value) {
    const list = Array.isArray(keys) ? keys : [], t = Math.max(0, Math.round(finite(time))), v = finite(value);
    const old = list.find(k => Math.abs(Number(k.timeMs) - t) < 1);
    if (old) old.value = v; else list.push({ timeMs: t, value: v });
    list.sort((a, b) => Number(a.timeMs) - Number(b.timeMs));
    return list;
  }
  function resolveBinding(character, motion, selectedWeaponId) {
    if (!character?.data || !motion) return null;
    const explicit = motion.gripConstraint;
    const weaponId = explicit?.weaponId || motion.weaponId || (explicit?.enabled === true ? selectedWeaponId : null);
    if (!weaponId) return null;
    const weapon = (character.data.weapons || []).find(w => w.id === weaponId);
    const secondary = weapon?.grip?.secondary;
    if (!weapon || !secondary) return null;
    return {
      weaponId, weapon, grip: weapon.grip, secondary,
      enabled: typeof explicit?.enabled === 'boolean' ? explicit.enabled : motion.weaponId === weaponId && (weapon.twoHandedRender === true || Array.isArray(motion.secondaryGripSlidePx))
    };
  }
  function rangeFrom(value, fallback = [-80, 180]) {
    const r = value;
    if (Array.isArray(r) && r.length === 2 && Number.isFinite(Number(r[0])) && Number.isFinite(Number(r[1])))
      return [Math.min(Number(r[0]), Number(r[1])), Math.max(Number(r[0]), Number(r[1]))];
    return fallback;
  }
  function slideRange(binding) { return rangeFrom(binding?.grip?.primarySlideRangePx); }
  function secondarySlideRange(binding) { return rangeFrom(binding?.secondary?.slideRangePx, [-180, 180]); }
  function slideAt(motion, time) { return sampleScalar(motion?.haftSlidePx, time, 0); }
  function secondarySlideAt(motion, time) { return sampleScalar(motion?.secondaryGripSlidePx, time, 0); }
  function setSlide(motion, time, value, binding) {
    if (!motion) return 0;
    const [min, max] = slideRange(binding), next = clamp(finite(value), min, max);
    motion.haftSlidePx = upsertScalar(motion.haftSlidePx, time, next);
    return next;
  }
  function setSecondarySlide(motion, time, value, binding) {
    if (!motion) return 0;
    const [min, max] = secondarySlideRange(binding), next = clamp(finite(value), min, max);
    motion.secondaryGripSlidePx = upsertScalar(motion.secondaryGripSlidePx, time, next);
    return next;
  }
  function secondaryPointAt(binding, motion, time) {
    const point = binding?.secondary?.point || { x: 0, y: 0 };
    const start = binding?.grip?.axisStart, end = binding?.grip?.axisEnd;
    if (!start || !end) return { x: finite(point.x), y: finite(point.y) };
    const dx = finite(end.x) - finite(start.x), dy = finite(end.y) - finite(start.y), length = Math.hypot(dx, dy) || 1;
    const sign = binding.secondary.slideDirection === 'toward_axis_end' ? 1 : -1;
    const distance = clamp(secondarySlideAt(motion, time), ...secondarySlideRange(binding));
    return { x: finite(point.x) + sign * dx / length * distance, y: finite(point.y) + sign * dy / length * distance };
  }
  function setSecondarySlideFromWorldTarget(motion, time, frame, currentHand, desiredHand, binding) {
    if (!frame?.axisWorld || !currentHand || !desiredHand) return secondarySlideAt(motion, time);
    const start = binding?.grip?.axisStart, end = binding?.grip?.axisEnd;
    if (!start || !end) return secondarySlideAt(motion, time);
    const sign = binding.secondary.slideDirection === 'toward_axis_end' ? 1 : -1;
    const dxAxis = (finite(end.x) - finite(start.x)) * sign, dyAxis = (finite(end.y) - finite(start.y)) * sign;
    const length = Math.hypot(dxAxis, dyAxis) || 1, localDir = { x: dxAxis / length, y: dyAxis / length };
    const scaled = { x: localDir.x * finite(frame.scaleX, 1), y: localDir.y * finite(frame.scaleY, 1) };
    const worldVector = rotate(scaled, finite(frame.angleDeg)), worldLength = Math.hypot(worldVector.x, worldVector.y) || 1;
    const worldDir = { x: worldVector.x / worldLength, y: worldVector.y / worldLength };
    const dx = desiredHand.x - currentHand.x, dy = desiredHand.y - currentHand.y;
    const localDelta = (dx * worldDir.x + dy * worldDir.y) / worldLength;
    return setSecondarySlide(motion, time, secondarySlideAt(motion, time) + localDelta, binding);
  }
  function defaultStop(id) {
    const m = String(id || '').match(/^(?:hand|wrist|forearm|upper_arm|shoulder)_([lr])$/);
    if (m) return 'shoulder_' + m[1];
    const leg = String(id || '').match(/^(?:toe|foot|shin|thigh)_([lr])$/);
    return leg ? 'thigh_' + leg[1] : 'root';
  }
  function buildChain(rig, endId, stopId) {
    const byId = new Map((rig.bones || []).map(b => [b.id, b])), end = byId.get(endId);
    if (!end) return [];
    const stop = stopId || defaultStop(endId), chain = [];
    let id = end.parentId, guard = 0;
    while (id && guard++ < 24) {
      chain.push(id);
      if (id === stop) break;
      id = byId.get(id)?.parentId;
    }
    return chain;
  }
  function localOffset(bone, character, motion, time, deps) {
    const bind = character?.data?.bindPose?.[bone.id] || {}, over = character?.data?.boneOverrides?.[bone.id] || {};
    const base = deps.baseOffset(bone, character), scale = Number.isFinite(Number(over.lengthScale)) && Number(over.lengthScale) > 0 ? Number(over.lengthScale) : 1;
    return {
      x: base.x * scale + finite(over.offsetX) + deps.trackValue(motion, bone.id, 'offsetX', time),
      y: base.y * scale + finite(over.offsetY) + deps.trackValue(motion, bone.id, 'offsetY', time)
    };
  }
  function localRotation(bone, character, motion, time, deps, includeTrack = true) {
    const bind = character?.data?.bindPose?.[bone.id] || {}, over = character?.data?.boneOverrides?.[bone.id] || {};
    return finite(bone.defaultRotationDeg) + finite(bind.rotationDeg) + finite(over.rotationDeg)
      + (includeTrack ? deps.trackValue(motion, bone.id, 'rotationDeg', time) : 0);
  }
  function rebuildSubtree(rig, pose, parentId, character, motion, time, runtimeDelta, deps) {
    for (const child of (rig.bones || []).filter(b => b.parentId === parentId)) {
      const off = localOffset(child, character, motion, time, deps), parent = pose.p[parentId], v = rotate(off, pose.r[parentId] || 0);
      pose.p[child.id] = { x: parent.x + v.x, y: parent.y + v.y };
      pose.r[child.id] = (pose.r[parentId] || 0) + localRotation(child, character, motion, time, deps) + finite(runtimeDelta[child.id]);
      rebuildSubtree(rig, pose, child.id, character, motion, time, runtimeDelta, deps);
    }
  }
  function solveCCD(rig, pose, endId, target, character, motion, time, deps, stopId) {
    const chain = buildChain(rig, endId, stopId), byId = new Map((rig.bones || []).map(b => [b.id, b]));
    if (!chain.length || !pose.p[endId]) return { error: Infinity, chain };
    const runtimeDelta = Object.create(null), maxIterations = 18;
    for (let iteration = 0; iteration < maxIterations; iteration++) {
      for (const jointId of chain) {
        const center = pose.p[jointId], end = pose.p[endId];
        if (!center || !end || Math.hypot(end.x - center.x, end.y - center.y) < EPS) continue;
        const from = Math.atan2(end.y - center.y, end.x - center.x);
        const to = Math.atan2(target.y - center.y, target.x - center.x);
        let delta = ((to - from) * 180 / Math.PI + 540) % 360 - 180;
        delta *= finite(deps.damping, 0.82);
        const bone = byId.get(jointId), parentWorld = bone?.parentId ? (pose.r[bone.parentId] || 0) : 0;
        const baseLocal = localRotation(bone, character, motion, time, deps, false);
        const animated = (pose.r[jointId] || 0) - parentWorld - baseLocal;
        const next = deps.allowedAngle(rig, jointId, animated + delta), applied = next - animated;
        if (Math.abs(applied) <= 0.001) continue;
        runtimeDelta[jointId] = finite(runtimeDelta[jointId]) + applied;
        pose.r[jointId] = (pose.r[jointId] || 0) + applied;
        rebuildSubtree(rig, pose, jointId, character, motion, time, runtimeDelta, deps);
      }
      const p = pose.p[endId];
      if (p && Math.hypot(p.x - target.x, p.y - target.y) < 0.75) break;
    }
    const actual = pose.p[endId];
    return { error: actual ? Math.hypot(actual.x - target.x, actual.y - target.y) : Infinity, chain, runtimeDelta };
  }
  // Rotate the complete subtree rigidly. The grip on the shaft rotates
  // with the right wrist, acting as a virtual end effector for that arm.
  function closeGrip(rig,pose,binding,target,endId,character,motion,time,deps){
    const primary=binding.grip.attachmentEdge?.[1]||'hand_r';
    const right=buildChain(rig,primary),left=buildChain(rig,endId,binding.secondary.stopBoneId);
    const joints=[...right,...left];
    const byId=new Map(rig.bones.map(b=>[b.id,b]));
    const children=new Map(joints.map(id=>[id,rig.bones.filter(b=>{
      let node=b;
      while(node?.parentId){
        if(node.parentId===id)return true;
        node=byId.get(node.parentId);
      }
      return false;
    })]));
    const error=()=>Math.hypot(target.x-pose.p[endId].x,target.y-pose.p[endId].y);
    for(let pass=0;pass<32&&error()>0.75;pass++){
      for(const id of joints){
        const center=pose.p[id],hand=pose.p[endId],isRight=right.includes(id);
        const angle=p=>Math.atan2(p.y-center.y,p.x-center.x);
        const diff=(angle(hand)-angle(target))*(isRight?1:-1);
        const bone=byId.get(id),parent=pose.r[bone.parentId]||0;
        const current=pose.r[id]-parent-localRotation(bone,character,motion,time,deps,false);
        const delta=deps.allowedAngle(rig,id,current+0.72*((diff*180/Math.PI+540)%360-180))-current;
        if(Math.abs(delta)<0.0001)continue;
        const turn=p=>{
          const v=rotate({x:p.x-center.x,y:p.y-center.y},delta);
          p.x=center.x+v.x;p.y=center.y+v.y;
        };
        pose.r[id]+=delta;
        for(const child of children.get(id)){turn(pose.p[child.id]);pose.r[child.id]+=delta}
        if(isRight)turn(target);
      }
    }
    return error();
  }
  function applyPose(rig, pose, motion, time, character, selectedWeaponId, renderer, deps) {
    const binding = resolveBinding(character, motion, selectedWeaponId);
    if (!binding?.enabled || motion?.gripBaked === true || typeof renderer?.getWeaponGripFrame !== 'function') return null;
    let frame = renderer.getWeaponGripFrame(pose, character, motion, binding.weaponId);
    const endId = binding.secondary.boneId || 'hand_l';
    if (!frame || !pose.p[endId]) return null;
    let target = frame.pointToWorld(secondaryPointAt(binding, motion, time));
    const result = solveCCD(rig, pose, endId, target, character, motion, time, deps, binding.secondary.stopBoneId);
    if(result.error>1 && Number.isFinite(result.error) && binding.weapon.twoHandedRender){
      result.error=closeGrip(rig,pose,binding,target,endId,character,motion,time,deps);
    }
    // At a joint limit CCD can settle on the wrong elbow branch. Retry
    // from progressively less extreme arm angles, retaining torso and legs.
    if(binding.weapon.twoHandedRender && pose.p.chest && Number.isFinite(result.error)){
      for(const weight of [0.75,0.5,0.25,0]){
        if(result.error<=1)break;
        const trial={...pose,p:{...pose.p},r:{...pose.r}};
        const seed={...deps,trackValue:(m,id,channel,t)=>deps.trackValue(m,id,channel,t)*
          (channel==='rotationDeg' && /^(shoulder|upper_arm|forearm|wrist)_[lr]$/.test(id)?weight:1)};
        rebuildSubtree(rig,trial,'chest',character,motion,time,{},seed);
        const next=renderer.getWeaponGripFrame(trial,character,motion,binding.weaponId);
        const goal=next.pointToWorld(secondaryPointAt(binding,motion,time));
        const attempt=solveCCD(rig,trial,endId,goal,character,motion,time,seed,binding.secondary.stopBoneId);
        if(attempt.error>1)attempt.error=closeGrip(rig,trial,binding,goal,endId,character,motion,time,seed);
        if(attempt.error<result.error){
          Object.assign(pose.p,trial.p);Object.assign(pose.r,trial.r);
          result.error=attempt.error;target=goal;
        }
      }
      frame=renderer.getWeaponGripFrame(pose,character,motion,binding.weaponId);
      target=frame.pointToWorld(secondaryPointAt(binding,motion,time));
      result.error=Math.hypot(target.x-pose.p[endId].x,target.y-pose.p[endId].y);
    }
    const actual = pose.p[endId];
    return {
      weaponId: binding.weaponId, boneId: endId,
      target: { x: target.x, y: target.y }, actual: actual ? { x: actual.x, y: actual.y } : null,
      error: result.error, chain: result.chain, slide: frame.slide, axisWorld: frame.axisWorld, binding
    };
  }
  return { rotate, sampleScalar, upsertScalar, resolveBinding, slideRange, secondarySlideRange, slideAt, secondarySlideAt, setSlide, setSecondarySlide, secondaryPointAt, setSecondarySlideFromWorldTarget, buildChain, solveCCD, applyPose };
});
