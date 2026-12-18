(function(){
'use strict';
const imageCache=new Map();
function getSvgImage(svg,onReady){
 // SVG assets are authored in a 210x240 viewBox but omit width/height.
 // Without explicit intrinsic dimensions browsers use a 300x150 viewport.
 // drawImage then stretches that mismatched viewport into the part bounds,
 // compressing every body segment horizontally. Match intrinsic dimensions
 // to the SVG viewBox before rasterizing so the artwork keeps its proportions.
 const root=svg.match(/<svg\b([^>]*)>/i);
 let normalized=svg;
 if(root){
  const attrs=root[1];
  const vb=attrs.match(/\bviewBox\s*=\s*(["'])(.*?)\1/i);
  if(vb){
   const values=vb[2].trim().split(/[\s,]+/).map(Number);
   if(values.length===4 && Number.isFinite(values[2]) && Number.isFinite(values[3]) && values[2]>0 && values[3]>0){
    const cleanAttrs=attrs.replace(/\s+(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'');
    normalized=svg.replace(root[0],'<svg'+cleanAttrs+' width="'+values[2]+'" height="'+values[3]+'">');
   }
  }
 }
 let img=imageCache.get(normalized);
 if(img)return img;
 img=new Image();
 img.onload=()=>{if(onReady)onReady()};
 img.onerror=()=>console.warn('角色 SVG 加载失败');
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(normalized);
 imageCache.set(normalized,img);
 return img;
}
function partBounds(part,svg){
 const b=part.bounds;
 if(Array.isArray(b)&&b.length>=4)return{x:Number(b[0]),y:Number(b[1]),width:Number(b[2]),height:Number(b[3])};
 if(b&&Number.isFinite(Number(b.x))&&Number.isFinite(Number(b.y))&&Number(b.width)>0&&Number(b.height)>0)
  return{x:Number(b.x),y:Number(b.y),width:Number(b.width),height:Number(b.height)};
 const match=svg.match(/viewBox=["']\s*([-\d.]+)[ ,]+([-\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)\s*["']/i);
 if(match)return{x:Number(match[1]),y:Number(match[2]),width:Number(match[3]),height:Number(match[4])};
 return{x:-100,y:-115,width:210,height:240};
}
function resolveMotion(motionOrId,bundle){
 return motionOrId&&typeof motionOrId==='object'?motionOrId:
  (window.EDITOR_DATA.motions||[]).find(x=>x.id===motionOrId)||(bundle.weaponMotions||[]).find(x=>x.id===motionOrId)||null;
}
function motionLayers(motionOrId,bundle){
 const m=resolveMotion(motionOrId,bundle);
 const base=window.EDITOR_DATA.renderDefaults?.rightArm||{upperArm:'rear',forearmWeapon:'rear'};
 const custom=m?.renderOrder?.rightArm||{};
 const valid=x=>['rear','back','front'].includes(x)?x:'rear';
 return{upperArm:valid(custom.upperArm||base.upperArm),forearmWeapon:valid(custom.forearmWeapon||base.forearmWeapon)};
}
function makeDrawSteps(bundle,motionOrId,weaponId){
 const data=bundle.data,lookup=new Map(data.parts.map(p=>[p.id,p]));
 const order=Array.isArray(data.drawOrder)?data.drawOrder:data.parts.slice().sort((a,b)=>(a.zIndex||0)-(b.zIndex||0)).map(p=>p.id);
 const all=order.map(id=>lookup.get(typeof id==='string'?id:id?.id)).filter(Boolean);
 const parts=all.filter(p=>!p.weaponId),weapons=data.parts.filter(p=>p.weaponId&&p.weaponId===weaponId);
 const upper=parts.filter(p=>['shoulder_r','upper_arm_r'].includes(p.boneId));
 const forearm=parts.filter(p=>['forearm_r','wrist_r'].includes(p.boneId)&&p.id!=='hand_r');
 const hand=parts.filter(p=>p.id==='hand_r'||p.boneId==='hand_r');
 const legs=parts.filter(p=>/^(thigh|shin|foot|toe)_[lr]$/.test(p.boneId));
 const torso=parts.filter(p=>['pelvis','spine_lower','chest','neck','head'].includes(p.boneId));
 const leftArm=parts.filter(p=>/^(shoulder|upper_arm|forearm|wrist|hand)_l$/.test(p.boneId)||p.id==='hand_l');
 const known=new Set([...upper,...forearm,...hand,...legs,...torso,...leftArm].map(p=>p.id));
 const extras=parts.filter(p=>!known.has(p.id));
 const rigId=bundle.data.rig?.id||bundle.rig?.id;
 if(rigId&&rigId!=="humanoid_biped_3q_right"){
  return[{items:[...parts,...weapons],weaponAfter:false}];
 }
 const layers=motionLayers(motionOrId,bundle),steps=[];
 const equipped=data.weapons?.find(w=>w.id===weaponId);
 // Show short weapons in front of the torso unless the motion specifies its own layering.
 if(weaponId&&equipped?.template&&!equipped.twoHandedRender&&!resolveMotion(motionOrId,bundle)?.renderOrder?.rightArm?.forearmWeapon)layers.forearmWeapon="front";
 const add=items=>{if(items.length)steps.push({items,weaponAfter:false})};
 const twoHanded=weapons.some(part=>(data.weapons||[]).find(w=>w.id===part.weaponId)?.twoHandedRender===true);
 if(twoHanded){
  // A two-hand haft crosses the torso: paint the weapon over the torso,
  // then paint both gripping hands over the shaft.
  if(layers.upperArm==='rear')add(upper);
  if(layers.forearmWeapon==='rear')add(forearm);
  add(legs);
  if(layers.upperArm==='back')add(upper);
  if(layers.forearmWeapon==='back')add(forearm);
  add(extras);
  add(torso);
  if(layers.forearmWeapon==='front')add(forearm);
  add(weapons);
  add(leftArm);
  add(hand);
  if(layers.upperArm==='front')add(upper);
  return steps;
 }
 const leftGear=weapons.filter(p=>p.boneId==='hand_l');
 const rightArm=()=>[...forearm,...hand,...weapons.filter(p=>p.boneId!=='hand_l')];
 if(layers.upperArm==='rear')add(upper);
 if(layers.forearmWeapon==='rear')add(rightArm());
 add(legs);
 if(layers.upperArm==='back')add(upper);
 if(layers.forearmWeapon==='back')add(rightArm());
 add(extras);
 add(torso);
 add(leftArm);
 add(leftGear);
 if(layers.upperArm==='front')add(upper);
 if(layers.forearmWeapon==='front')add(rightArm());
 return steps;
}
function rotateVector(point,degrees){const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return{x:point.x*c-point.y*s,y:point.x*s+point.y*c}}
function sampleLinear(keys,time){if(!Array.isArray(keys)||!keys.length)return 0;const list=keys.slice().sort((a,b)=>a.timeMs-b.timeMs);if(time<=list[0].timeMs)return Number(list[0].value)||0;for(let i=0;i<list.length-1;i++){const a=list[i],b=list[i+1];if(time<=b.timeMs){const f=(time-a.timeMs)/Math.max(1,b.timeMs-a.timeMs);return Number(a.value)+(Number(b.value)-Number(a.value))*f}}return Number(list[list.length-1].value)||0}
function getWeaponGripFrame(pose,bundle,motionOrId,weaponId,requestedPart){
 const data=bundle?.data||{},part=requestedPart||(data.parts||[]).find(p=>p.weaponId===weaponId),weapon=(data.weapons||[]).find(w=>w.id===weaponId);
 if(!part||!weapon?.grip)return null;
 const grip=part.grip||weapon.grip,o=weapon.offset||{},partOverride=data.partOverrides?.[part.id]||{},spec=window.EDITOR_DATA?.weapon||{};
 const edge=grip.attachmentEdge||spec.attachmentEdge||['wrist_r',part.boneId],edgeA=pose.p[edge[0]],edgeB=pose.p[edge[1]],axisA=grip.axisStart,axisB=grip.axisEnd,pivot=pose.p[part.boneId];
 if(grip.mode!=='perpendicular_to_attachment_edge'||!edgeA||!edgeB||!axisA||!axisB||!pivot)return null;
 const edgeAngle=Math.atan2(edgeB.y-edgeA.y,edgeB.x-edgeA.x)*180/Math.PI;
 const localAxisAngle=Math.atan2(axisB.y-axisA.y,axisB.x-axisA.x)*180/Math.PI;
 const baseOffsetAngle=Number(spec.gripAngleOffsetDeg??-90);
 const motion=resolveMotion(motionOrId,bundle),direction=motion?.weaponGripDirection||weapon.gripDirection||'outward';
 const offsetAngle=baseOffsetAngle+(direction==='inward'?180:0),boneAngle=pose.r[part.boneId]||0;
 const partRotation=Number(partOverride.rotationDeg)||0;
 const angleDeg=partRotation+(Number(o.rotationDeg)||0)+edgeAngle+offsetAngle-localAxisAngle;
 const sx=(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1)*(Number.isFinite(Number(partOverride.scaleX))?Number(partOverride.scaleX):1);
 const sy=(Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1)*(Number.isFinite(Number(partOverride.scaleY))?Number(partOverride.scaleY):1);
 const anchor=grip.handAnchor||{x:0,y:0},point=grip.point||{x:0,y:0};
 const rotatedOffset=rotateVector({x:(Number(o.x)||0)+(Number(anchor.x)||0),y:(Number(o.y)||0)+(Number(anchor.y)||0)},partRotation);
 const originLocal={x:(Number(partOverride.offsetX)||0)+rotatedOffset.x,y:(Number(partOverride.offsetY)||0)+rotatedOffset.y};
 const originOffset=rotateVector(originLocal,boneAngle),origin={x:pivot.x+originOffset.x,y:pivot.y+originOffset.y};
 const axisLength=Math.hypot(axisB.x-axisA.x,axisB.y-axisA.y)||1;
 const axisLocal={x:(axisB.x-axisA.x)/axisLength,y:(axisB.y-axisA.y)/axisLength};
 const axisWorld=rotateVector(axisLocal,angleDeg),slide=sampleLinear(motion?.haftSlidePx,Number.isFinite(pose.timeMs)?pose.timeMs:0);
 return{origin,primaryWorld:origin,angleDeg,scaleX:sx,scaleY:sy,axisWorld,slide,pointToWorld(q){const local={x:((Number(q?.x)||0)-(Number(point.x)||0))*sx,y:((Number(q?.y)||0)-(Number(point.y)||0))*sy},rotated=rotateVector(local,angleDeg);return{x:origin.x+rotated.x+axisWorld.x*slide,y:origin.y+rotated.y+axisWorld.y*slide}}}
}
function draw(ctx,pose,canvas,bundle,motionOrId,scale,worldToScreen,drawWeapon,weaponId){
 for(const step of makeDrawSteps(bundle,motionOrId,weaponId)){
  for(const part of step.items){
   const svg=bundle.files?.[part.asset];if(typeof svg!=='string')continue;
   const img=getSvgImage(svg,()=>{if(window.__rpgCharacterRepaint)window.__rpgCharacterRepaint()});
   if(!img.complete||!img.naturalWidth)continue;
   const pivot=pose.p[part.boneId];if(!pivot)continue;
   const bounds=partBounds(part,svg),screen=worldToScreen(pivot,canvas);
   if(part.bowString){
    const frame=getWeaponGripFrame(pose,bundle,motionOrId,weaponId,part);
    if(frame){
     const [a,b]=part.bowString.tips.map(frame.pointToWorld);
     const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2},pull=pose.p.hand_r||mid;
     const f=part.bowString.follow;
     const points=[a,{x:mid.x+(pull.x-mid.x)*f,y:mid.y+(pull.y-mid.y)*f},b].map(p=>worldToScreen(p,canvas));
     ctx.save();ctx.beginPath();ctx.strokeStyle='#d6b97f';ctx.lineWidth=Math.max(1.5,3*scale);
     points.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));
     ctx.stroke();ctx.restore();
    }
   }
   ctx.save();
   ctx.translate(screen.x,screen.y);
   ctx.rotate((pose.r[part.boneId]||0)*Math.PI/180);
   const partOverride=bundle.data.partOverrides?.[part.id]||{};
   ctx.translate((Number(partOverride.offsetX)||0)*scale,(Number(partOverride.offsetY)||0)*scale);
   ctx.rotate((Number(partOverride.rotationDeg)||0)*Math.PI/180);
   const weapon=part.weaponId?(bundle.data.weapons||[]).find(w=>w.id===part.weaponId):null;
   const legacyOverride=bundle.data.boneOverrides?.[part.boneId]||{};
   const partScaleX=Number.isFinite(Number(partOverride.scaleX))?Number(partOverride.scaleX):(!weapon&&Number.isFinite(Number(legacyOverride.partScaleX))?Number(legacyOverride.partScaleX):1);
   const partScaleY=Number.isFinite(Number(partOverride.scaleY))?Number(partOverride.scaleY):(!weapon&&Number.isFinite(Number(legacyOverride.partScaleY))?Number(legacyOverride.partScaleY):1);
   if(weapon){
    const o=weapon.offset||{},grip=part.grip||weapon.grip,spec=window.EDITOR_DATA.weapon||{};
    const edge=grip?.attachmentEdge||spec.attachmentEdge||['wrist_r',part.boneId];
    const edgeA=pose.p[edge[0]],edgeB=pose.p[edge[1]],axisA=grip?.axisStart,axisB=grip?.axisEnd;
    ctx.translate((Number(o.x)||0)*scale,(Number(o.y)||0)*scale);
    if(grip?.mode==='perpendicular_to_attachment_edge'&&edgeA&&edgeB&&axisA&&axisB){
     const edgeAngle=Math.atan2(edgeB.y-edgeA.y,edgeB.x-edgeA.x)*180/Math.PI;
     const localAxisAngle=Math.atan2(axisB.y-axisA.y,axisB.x-axisA.x)*180/Math.PI;
     const baseOffsetAngle=Number(spec.gripAngleOffsetDeg??-90);
     // The hand-edge relation determines the perpendicular axis; the motion
     // chooses which of its two directions the weapon points toward.
     const gripDirection=resolveMotion(motionOrId,bundle)?.weaponGripDirection||weapon?.gripDirection||'outward';
     const offsetAngle=baseOffsetAngle+(gripDirection==='inward'?180:0);
     const correction=(edgeAngle+offsetAngle-localAxisAngle-(pose.r[part.boneId]||0))*Math.PI/180;
     const point=grip.point||{x:0,y:0},anchor=grip.handAnchor||{x:0,y:0};
     const sx=(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1)*partScaleX;
     const sy=(Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1)*partScaleY;
     ctx.translate((Number(anchor.x)||0)*scale,(Number(anchor.y)||0)*scale);
     ctx.rotate(((Number(o.rotationDeg)||0)*Math.PI/180)+correction);
     ctx.scale(sx,sy);
     const slide=resolveMotion(motionOrId,bundle)?.haftSlidePx;
     if(Array.isArray(slide)&&slide.length && Number.isFinite(pose.timeMs)){
      const t=pose.timeMs,i=slide.findIndex(k=>k.timeMs>=t);
      const end=slide[i<0?slide.length-1:i],start=i<=0?end:slide[i-1];
      const f=end===start?0:(t-start.timeMs)/(end.timeMs-start.timeMs);
      const distance=start.value+(end.value-start.value)*f;
      if(Number.isFinite(distance))ctx.translate(Math.cos(localAxisAngle*Math.PI/180)*distance*scale/sx,Math.sin(localAxisAngle*Math.PI/180)*distance*scale/sy);
     }
     ctx.translate(-(Number(point.x)||0)*scale,-(Number(point.y)||0)*scale);
    }else{
     ctx.rotate((Number(o.rotationDeg)||0)*Math.PI/180);
     ctx.scale(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1,Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1);
     ctx.scale(partScaleX,partScaleY);
    }
   }else{
    ctx.scale(partScaleX,partScaleY);
   }
   ctx.drawImage(img,bounds.x*scale,bounds.y*scale,bounds.width*scale,bounds.height*scale);
   ctx.restore();
  }
  if(step.weaponAfter&&drawWeapon)drawWeapon();
 }
}
window.RPGCharacterRenderer={draw,getWeaponGripFrame};
})();