const test=require('node:test');
const assert=require('node:assert/strict');
global.window={};
require('../weapon-templates.js');
const lib=window.WeaponTemplates;
for(const key of Object.keys(lib.designs)){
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
