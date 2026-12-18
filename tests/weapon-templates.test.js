const test=require('node:test');
const assert=require('node:assert/strict');
global.window={};
require('../weapon-templates.js');
const lib=window.WeaponTemplates;
for(const key of Object.keys(lib.designs)){
 if(!lib.fields(key).some(([field])=>field==='position'))continue;
 test(key+' retains its id and grip geometry when resized',()=>{
  const params=lib.defaults(key);
  const original=lib.build(key,params);
  const {weapon,part,svg}=lib.build(key,{...params,length:params.length*2});
  assert.equal(weapon.id,original.weapon.id);
  assert.equal(part.weaponId,weapon.id);
  assert.equal(part.boneId,'hand_r');
  assert.ok(svg.includes(Object.values(part.bounds).join(' ')));
  assert.equal(weapon.grip.axisStart.y,params.length*2);
  assert.ok(Math.abs(weapon.grip.point.y-original.weapon.grip.point.y*2)<=1);
  assert.equal(!!weapon.grip.secondary,lib.two(key));
  if(lib.two(key))assert.ok(weapon.grip.secondary.point.y>weapon.grip.point.y);
 });
}
for(const key of Object.keys(lib.designs)){
 test(key+' builds from the exposed UI parameters',()=>{
  const params=lib.defaults(key);
  for(const limit of [2,3]){
   const values=Object.fromEntries(lib.fields(key).map(field=>[field[0],field[limit]??params[field[0]]]));
   const item=lib.build(key,values);
   assert.doesNotMatch(JSON.stringify(item),/NaN|undefined|:null/);
   assert.equal(!!item.offhand,lib.paired(key));
   if(item.offhand){
    assert.equal(item.offhand.part.weaponId,item.weapon.id);
    assert.notEqual(item.part.asset,item.offhand.part.asset);
    assert.deepEqual(item.offhand.part.grip.attachmentEdge,['wrist_l','hand_l']);
   }
   if(key==='bow'){
    assert.equal(item.part.boneId,'hand_r');
    assert.deepEqual(item.weapon.grip.attachmentEdge,['wrist_r','hand_r']);
    assert.equal(item.part.bowString.follow,values.draw/100);
    assert.equal(item.part.bowString.tips[1].x,values.span/2);
   }
  }
 });
}

window.EDITOR_DATA={};
require('../character-renderer.js');
const renderer=window.RPGCharacterRenderer;
const pose={p:{wrist_l:{x:0,y:0},hand_l:{x:0,y:18},wrist_r:{x:90,y:0},hand_r:{x:108,y:0}},r:{}};
test('paired parts rotate independently and stay at their palm locators',()=>{
 for(const key of ['dual','shield','claws','fists']){
  const item=lib.build(key,lib.defaults(key));
  const parts=[item.part,item.offhand.part];
  const bundle={data:{parts,weapons:[item.weapon]}};
  for(const part of parts){
   const frame=renderer.getWeaponGripFrame(pose,bundle,{},item.weapon.id,part);
   assert.deepEqual(frame.pointToWorld((part.grip||item.weapon.grip).point),pose.p[part.boneId]);
   assert.equal(frame.angleDeg,part.boneId==='hand_l'?90:0);
  }
 }
});
test('bowstring interpolates from rest to drawing hand',()=>{
 global.Image=class{complete=true;naturalWidth=1};
 try{
  for(const draw of [0,50,100]){
   const {part,weapon,svg}=lib.build('bow',{draw});
   const bundle={data:{parts:[part],weapons:[weapon]},files:{[part.asset]:svg}};
   const line=[];
   const ctx=new Proxy({lineTo(x,y){line.push({x,y})}},{get:(obj,k)=>obj[k]||(()=>{})});
   renderer.draw(ctx,pose,{},bundle,{},1,p=>p,null,weapon.id);
   const t=draw/100;
   assert.ok(Math.abs(line[0].x-108*(1-t))<1e-6);
   assert.ok(Math.abs(line[0].y-(85-67*t))<1e-6);
  }
 }finally{delete global.Image}
});

test('offline authoring preserves previous settings, paired parts and motion IDs',()=>{
 const api=require('../weapon-templates.js');
 const bundle={data:{parts:[]},files:{},weaponMotions:[{id:'idle',weaponId:'template_dual'}]};
 assert.equal(api.equip(bundle,'dual',{offSize:85}),'template_dual');
 api.equip(bundle,'dual',{length:95});
 api.equip(bundle,'bow',{span:440});
 assert.equal(bundle.data.weapons[0].template.offSize,85);
 assert.equal(bundle.data.parts.length,3);
 assert.equal(Object.keys(bundle.files).length,3);
 assert.deepEqual(bundle.weaponMotions,[{id:'idle',weaponId:'template_dual'}]);
 assert.throws(()=>api.equip(bundle,'dual',{length:-1}));
 assert.throws(()=>api.equip(bundle,'bow',{lenght:100}));
 assert.throws(()=>api.equip(bundle,'missing',{}));
});
