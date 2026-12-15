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
function motionLayers(motionId,bundle){
 const m=(window.EDITOR_DATA.motions||[]).find(x=>x.id===motionId)||(bundle.weaponMotions||[]).find(x=>x.id===motionId);
 const base=window.EDITOR_DATA.renderDefaults?.rightArm||{upperArm:'back',forearmWeapon:'back'};
 const custom=m?.renderOrder?.rightArm||{};
 const valid=x=>['rear','back','front'].includes(x)?x:'back';
 return{upperArm:valid(custom.upperArm||base.upperArm),forearmWeapon:valid(custom.forearmWeapon||base.forearmWeapon)};
}
function makeDrawSteps(bundle,motionId,weaponId){
 const data=bundle.data,lookup=new Map(data.parts.map(p=>[p.id,p]));
 const order=Array.isArray(data.drawOrder)?data.drawOrder:data.parts.slice().sort((a,b)=>(a.zIndex||0)-(b.zIndex||0)).map(p=>p.id);
 const all=order.map(id=>lookup.get(typeof id==='string'?id:id?.id)).filter(Boolean);
 const parts=all.filter(p=>!p.weaponId),weapons=all.filter(p=>p.weaponId&&p.weaponId===weaponId);
 const upper=parts.filter(p=>['shoulder_r','upper_arm_r'].includes(p.boneId));
 const forearm=parts.filter(p=>['forearm_r','wrist_r'].includes(p.boneId));
 const hand=parts.filter(p=>p.boneId==='hand_r');
 const legs=parts.filter(p=>/^(thigh|shin|foot|toe)_[lr]$/.test(p.boneId));
 const torso=parts.filter(p=>['pelvis','spine_lower','chest','neck','head'].includes(p.boneId));
 const leftArm=parts.filter(p=>/^(shoulder|upper_arm|forearm|wrist|hand)_l$/.test(p.boneId));
 const known=new Set([...upper,...forearm,...hand,...legs,...torso,...leftArm].map(p=>p.id));
 const extras=parts.filter(p=>!known.has(p.id));
 const rigId=bundle.data.rig?.id||bundle.rig?.id;
 if(rigId&&rigId!=="humanoid_biped_3q_right")return[{items:[...parts,...weapons],weaponAfter:false}];
 const layers=motionLayers(motionId,bundle),steps=[];
 const add=(items,weaponAfter=false)=>{if(items.length)steps.push({items,weaponAfter})};
 const rightArm=()=>{add(upper);add(forearm,true);add(weapons);add(hand)};
 if(layers.upperArm==='rear')add(upper);
 if(layers.forearmWeapon==='rear'){add(forearm,true);add(weapons);add(hand)}
 add(legs);
 if(layers.upperArm==='back')add(upper);
 if(layers.forearmWeapon==='back'){add(forearm,true);add(weapons);add(hand)}
 add(extras);
 add(torso);
 add(leftArm);
 if(layers.upperArm==='front')add(upper);
 if(layers.forearmWeapon==='front'){add(forearm,true);add(weapons);add(hand)}
 return steps;
}
function draw(ctx,pose,canvas,bundle,motionId,scale,worldToScreen,drawWeapon,weaponId){
 for(const step of makeDrawSteps(bundle,motionId,weaponId)){
  for(const part of step.items){
   const svg=bundle.files?.[part.asset];if(typeof svg!=='string')continue;
   const img=getSvgImage(svg,()=>{if(window.__rpgCharacterRepaint)window.__rpgCharacterRepaint()});
   if(!img.complete||!img.naturalWidth)continue;
   const pivot=pose.p[part.boneId];if(!pivot)continue;
   const bounds=partBounds(part,svg),screen=worldToScreen(pivot,canvas);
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
    const o=weapon.offset||{};
    ctx.translate((Number(o.x)||0)*scale,(Number(o.y)||0)*scale);
    ctx.rotate((Number(o.rotationDeg)||0)*Math.PI/180);
    ctx.scale(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1,Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1);
   }
   ctx.scale(partScaleX,partScaleY);
   ctx.drawImage(img,bounds.x*scale,bounds.y*scale,bounds.width*scale,bounds.height*scale);
   ctx.restore();
  }
  if(step.weaponAfter&&drawWeapon)drawWeapon();
 }
}
window.RPGCharacterRenderer={draw};
})();