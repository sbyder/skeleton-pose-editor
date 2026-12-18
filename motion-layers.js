// Root motion and ground contacts belong to the lower clip. Sample the
// upper clip at the same normalized phase, without modifying either source.
const MotionLayers=(()=>{
 function lowerBones(rig){
  const lower=new Set(['root','pelvis']);
  for(const bone of rig.bones)if(/^(thigh|shin|foot|toe)_[lr]$/.test(bone.id))lower.add(bone.id);
  return lower;
 }
 function choose(base,clips,weapon,choice='auto'){
  if(choice==='original')return base;
  if(choice!=='auto')return clips.find(m=>m.id===choice)||base;
  if(weapon?.grip?.secondary && (/^human_(walk|run)_cycle/.test(base.id)||['walk','run'].includes(base.motionRole)))
   return clips.find(m=>m.motionRole==='idle'||m.id==='human_combat_idle_v1')||base;
  return base;
 }
 function compose(rig,base,upper){
  if(!upper||base.id===upper.id)return base;
  const lower=lowerBones(rig),ratio=base.durationMs/(upper.durationMs||base.durationMs||1);
  const retime=keys=>(keys||[]).map(k=>({...k,timeMs:Math.round(k.timeMs*ratio)}));
  const out={...base,name:base.name+' · 上身 '+upper.name,
   bodyLayers:{lowerId:base.id,upperId:upper.id},
   tracks:[...base.tracks.filter(t=>lower.has(t.boneId)),
    ...upper.tracks.filter(t=>!lower.has(t.boneId)).map(t=>({...t,keyframes:retime(t.keyframes)}))]};
  for(const field of ['renderOrder','weaponGripDirection','haftSlidePx','secondaryGripSlidePx']){
   delete out[field];
   if(upper[field]!=null)out[field]=field.endsWith('SlidePx')?retime(upper[field]):upper[field];
  }
  return structuredClone(out);
 }
 function equip(clip,weapon){
  const out={...clip,weaponId:weapon?.id||''};
  delete out.gripConstraint;
  delete out.gripBaked;
  if(weapon&&out.attackMethod==='unarmed')delete out.attackMethod;
  if(weapon?.grip?.secondary)out.gripConstraint={weaponId:weapon.id,enabled:true};
  else {delete out.haftSlidePx;delete out.secondaryGripSlidePx}
  return out;
 }
 return {choose,compose,equip};
})();
if(typeof window!=='undefined')window.MotionLayers=MotionLayers;
if(typeof module!=='undefined')module.exports=MotionLayers;
