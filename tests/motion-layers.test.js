const test=require('node:test');
const assert=require('node:assert/strict');
const layers=require('../motion-layers.js');
const weapons=require('../weapon-templates.js');
const grip=require('../weapon-grip-constraints.js');
const rig={bones:['root','pelvis','foot_l','chest','hand_r'].map(id=>({id}))};
const track=(boneId,value,timeMs)=>({boneId,channel:'rotationDeg',keyframes:[{timeMs,value}]});
const walk={id:'human_walk_cycle_v1',name:'walk',durationMs:800,loop:true,events:[{timeMs:200}],
 tracks:rig.bones.map(b=>track(b.id,1,800))};
const idle={id:'human_combat_idle_v1',name:'idle',durationMs:1600,tracks:[track('chest',4,1200),track('hand_r',2,1600)]};
const hammer={id:'stone',twoHandedRender:true,grip:{secondary:{boneId:'hand_l'}}};

test('walk keeps pelvis, feet and event clock while holding an untemplated maul',()=>{
 const before=JSON.stringify([walk,idle]);
 const upper=layers.choose(walk,[walk,idle],hammer);
 const mix=layers.compose(rig,walk,upper);
 assert.deepEqual(mix.tracks,[...walk.tracks.slice(0,3),track('chest',4,600),track('hand_r',2,800)]);
 assert.deepEqual(mix.events,walk.events);
 const clip=layers.equip(mix,hammer);
 assert.ok(grip.resolveBinding({data:{weapons:[hammer]}},clip,hammer.id).enabled);
 clip.tracks[0].keyframes[0].value=0;
 assert.equal(JSON.stringify([walk,idle]),before);
});
test('original and manual upper choices override automatic locomotion',()=>{
 assert.equal(layers.choose(walk,[walk,idle],hammer,'original'),walk);
 assert.equal(layers.choose(walk,[walk,idle],null,idle.id),idle);
 assert.equal(layers.choose(walk,[walk,idle],undefined),walk);
 for(const key of ['bow','dual','shield','sword']){
  const {weapon}=weapons.build(key,{});
  assert.equal(layers.choose(walk,[walk,idle],weapon),walk);
  const clip=layers.equip({...walk,gripConstraint:{enabled:true},haftSlidePx:[]},weapon);
  assert.equal(clip.gripConstraint,undefined);
  assert.equal(clip.haftSlidePx,undefined);
 }
});
test('migrate old template bows once, preserving their individual settings',()=>{
 const {part,weapon}=weapons.build('bow',{draw:70});
 part.boneId='hand_l';delete part.bowString.pullBoneId;
 weapon.grip.attachmentEdge=['wrist_l','hand_l'];
 const data={parts:[part],weapons:[weapon]};
 weapons.migrateBow(data);weapons.migrateBow(data);
 assert.equal(part.boneId,'hand_r');
 assert.equal(part.bowString.pullBoneId,'hand_l');
 assert.equal(part.bowString.follow,0.7);
 assert.deepEqual(weapon.grip.attachmentEdge,['wrist_r','hand_r']);
});

test('Cragbreaker keeps only the v5 slam and uses its grip for generic idle',async()=>{
 global.window={};
 require('../character-assets-extra.js');
 require('../cragbreaker-v5-motion.js');
 await window.EDITOR_EXTRA_CHARACTER_BUNDLES_READY;
 const c=window.EDITOR_CHARACTER_BUNDLES.find(b=>b.data.id==='giant_goblin_cragbreaker');
 const clips=[...c.weaponMotions,...window.EDITOR_LOCAL_CHARACTER_MOTIONS[c.data.id]];
 assert.deepEqual(clips.map(m=>m.id),['cragbreaker_slam_v5']);
 const source={id:'human_combat_idle_v1',tracks:[{...track('upper_arm_r',0,0),keyframes:[{timeMs:0,value:-16.74},{timeMs:500,value:-18.1}]}]};
 const ref=layers.retargetUpper(source,c.data,c.data.weapons[0]);
 const keys=ref.tracks[0].keyframes;
 const start=clips[0].tracks.find(t=>t.boneId==='upper_arm_r'&&t.channel==='rotationDeg').keyframes[0].value;
 assert.ok(Math.abs(keys[0].value-start)<1e-6);
 assert.ok(Math.abs(keys[1].value-keys[0].value+1.36)<1e-6);
 assert.equal(ref.secondaryGripSlidePx[0].value,clips[0].secondaryGripSlidePx[0].value);
 assert.equal(source.tracks[0].keyframes[0].value,-16.74);
 delete global.window;
});
