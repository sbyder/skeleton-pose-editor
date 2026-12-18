// Local preview for SVG character bundles. Geometry from rig-render.js c4e3f4a.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
class DOMMatrix {
 constructor(m){this.set(m)}
 set(m){[this.a,this.b,this.c,this.d,this.e,this.f]=this.m=m}
 translateSelf(x,y){this.set(multiply(this.m,[1,0,0,1,x,y]))}
 scaleSelf(x,y){this.set(multiply(this.m,[x,0,0,y,0,0]))}
 rotateSelf(deg){let a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);this.set(multiply(this.m,[c,s,-s,c,0,0]))}
}
const identity=[1,0,0,1,0,0];
function multiply(a,b) {
  return [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],
    a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
}
function interpolate(track,time) {
  const frames=track.keyframes;
  const last=frames.at(-1);
  if(time<=frames[0].timeMs) return frames[0].value;
  if(time>=last.timeMs) return last.value;
  const i=frames.findIndex(k=>k.timeMs>=time), a=frames[i-1],b=frames[i];
  let t=(time-a.timeMs)/(b.timeMs-a.timeMs);
  if(track.interpolation==='step') return time===b.timeMs?b.value:a.value;
  if(track.interpolation==='smooth') t=t*t*(3-2*t);
  if(track.interpolation==='easeInOut') t=t<.5?2*t*t:1-(-2*t+2)**2/2;
  return a.value+(b.value-a.value)*t;
}
function rigPreviewPose(rig) {
  if(rig.bones.some(bone=>bone.bindOffset!==undefined)) {
    return Object.fromEntries(rig.bones.map(bone=>{
      const {x,y}=bone.bindOffset??{};
      if(!Number.isFinite(x)||!Number.isFinite(y)) throw Error('骨骼 '+bone.id+' 缺少有效的 bindOffset');
      return [bone.id,{restOffset:[x,y]}];
    }));
  }
  const layout=Object.create(null);
  for(const bone of rig.bones) {
    const peers=rig.bones.filter(b=>b.parentId===bone.parentId);
    const i=peers.indexOf(bone);
    const spread=(i-(peers.length-1)/2)*Math.min(62,285/Math.max(peers.length,1));
    layout[bone.id]={restOffset:bone.parentId===null?[300,100]:[spread,57]};
  }
  return layout;
}
function matrices(rig,bind,motion,time) {
  const bones=new Map(rig.bones.map(b=>[b.id,b])), out=new Map(), visiting=new Set(), pose=new Map();
  for(const track of motion?.tracks??[]) {
    if(!pose.has(track.boneId)) pose.set(track.boneId,Object.create(null));
    pose.get(track.boneId)[track.channel]=interpolate(track,time);
  }
  function world(id) {
    if(out.has(id)) return out.get(id);
    if(visiting.has(id)||!bones.has(id)) throw Error('骨架层级无效');
    visiting.add(id);
    const bone=bones.get(id), channels=pose.get(id)??{}, rest=bind[id]??{};
    const [u,v]=rest.restOffset??[0,0],o=rest.override??{};
    const length=o.lengthScale>0?Number(o.lengthScale):1;
    const x=u*length+(Number(o.offsetX)||0),y=v*length+(Number(o.offsetY)||0);
    const angle=((bone.defaultRotationDeg??0)+(rest.rotationDeg??rest.defaultRotationDeg??0)+(Number(o.rotationDeg)||0)+(channels.rotationDeg??0))*Math.PI/180;
    const c=Math.cos(angle),s=Math.sin(angle);
    const sx=channels.scaleX??1,sy=channels.scaleY??1;
    const local=[c*sx,s*sx,-s*sy,c*sy,x+(channels.translateX??channels.offsetX??0),y+(channels.translateY??channels.offsetY??0)];
    const value=multiply(bone.parentId===null?identity:world(bone.parentId),local);
    out.set(id,value);visiting.delete(id);
    return value;
  }
  for(const id of bones.keys()) world(id);
  return out;
}
function partBounds(part) {
  const {bounds}=part;
  return Array.isArray(bounds)?bounds:[bounds.x,bounds.y,bounds.width,bounds.height];
}
const humanDisplay={"pelvis":{"rotationDeg":0},"spine_lower":{"rotationDeg":0},"chest":{"rotationDeg":1},"head":{"rotationDeg":-2},"upper_arm_l":{"rotationDeg":25.76},"forearm_l":{"rotationDeg":-27},"wrist_l":{"rotationDeg":6},"upper_arm_r":{"rotationDeg":-16.74},"forearm_r":{"rotationDeg":-43},"wrist_r":{"rotationDeg":4},"thigh_l":{"rotationDeg":8},"thigh_r":{"rotationDeg":-9},"shoulder_r":{"rotationDeg":35},"shoulder_l":{"rotationDeg":-35}};
function displayFor(rig){return rig.displayPose??((rig.baseRig?.id??rig.id)==='humanoid_biped_3q_right'?humanDisplay:null)}
function motionLayers(motionOrId,bundle){
 const m=motionOrId;
 const base={upperArm:'rear',forearmWeapon:'rear'};
 const custom=m?.renderOrder?.rightArm||{};
 const valid=x=>['rear','back','front'].includes(x)?x:'rear';
 return{upperArm:valid(custom.upperArm||base.upperArm),forearmWeapon:valid(custom.forearmWeapon||base.forearmWeapon)};
}
function makeDrawSteps(bundle,motionOrId,weaponId){
 const data=bundle.data,lookup=new Map(data.parts.map(p=>[p.id,p]));
 const order=Array.isArray(data.drawOrder)?data.drawOrder:data.parts.slice().sort((a,b)=>(a.zIndex||0)-(b.zIndex||0)).map(p=>p.id);
 const all=order.map(id=>lookup.get(typeof id==='string'?id:id?.id)).filter(Boolean);
 // Weapons are an overlay layer: resolve them independently of drawOrder so
 // incomplete legacy drawOrder arrays cannot omit the selected weapon.
 const parts=all.filter(p=>!p.weaponId),weapons=data.parts.filter(p=>p.weaponId&&p.weaponId===weaponId);
 const upper=parts.filter(p=>['shoulder_r','upper_arm_r'].includes(p.boneId));
 const forearm=parts.filter(p=>['forearm_r','wrist_r'].includes(p.boneId));
 const hand=parts.filter(p=>p.boneId==='hand_r');
 const legs=parts.filter(p=>/^(thigh|shin|foot|toe)_[lr]$/.test(p.boneId));
 const torso=parts.filter(p=>['pelvis','spine_lower','chest','neck','head'].includes(p.boneId));
 const leftArm=parts.filter(p=>/^(shoulder|upper_arm|forearm|wrist|hand)_l$/.test(p.boneId));
 const known=new Set([...upper,...forearm,...hand,...legs,...torso,...leftArm].map(p=>p.id));
 const extras=parts.filter(p=>!known.has(p.id));
 const rigId=bundle.rig?.baseRig?.id||bundle.data.rig?.id||bundle.rig?.id;
 if(rigId&&rigId!=="humanoid_biped_3q_right"){
  // Non-human rigs keep their authored body order, but the selected weapon
  // is always the final overlay so it cannot be painted beneath the hand.
  return[{items:[...parts,...weapons],weaponAfter:false}];
 }
 const layers=motionLayers(motionOrId,bundle),steps=[];
 const add=(items,weaponAfter=false)=>{if(items.length)steps.push({items,weaponAfter})};
 const rightArm=()=>[...forearm,...hand,...weapons];
 if(layers.upperArm==='rear')add(upper);
 if(layers.forearmWeapon==='rear')add(rightArm())
 add(legs);
 if(layers.upperArm==='back')add(upper);
 if(layers.forearmWeapon==='back')add(rightArm())
 add(extras);
 add(torso);
 add(leftArm);
 if(layers.upperArm==='front')add(upper);
 if(layers.forearmWeapon==='front')add(rightArm())
 return steps;
}

function partMatrix(part,world,bundle,motionOrId){
 const matrix=new DOMMatrix(world.get(part.boneId)),scale=1;
 const ctx={translate:(x,y)=>matrix.translateSelf(x,y),rotate:a=>matrix.rotateSelf(a*180/Math.PI),scale:(x,y)=>matrix.scaleSelf(x,y)};
 if(part.weaponId){
   const pose={p:{},r:{}};
   for(const [id,[a,b,,,x,y]] of world){pose.p[id]={x,y};pose.r[id]=Math.atan2(b,a)*180/Math.PI}
   apply(pose);
 }else apply(null);
 function apply(pose){
   const partOverride=bundle.data.partOverrides?.[part.id]||{};
   ctx.translate((Number(partOverride.offsetX)||0)*scale,(Number(partOverride.offsetY)||0)*scale);
   ctx.rotate((Number(partOverride.rotationDeg)||0)*Math.PI/180);
   const weapon=part.weaponId?(bundle.data.weapons||[]).find(w=>w.id===part.weaponId):null;
   const legacyOverride=bundle.data.boneOverrides?.[part.boneId]||{};
   const partScaleX=Number.isFinite(Number(partOverride.scaleX))?Number(partOverride.scaleX):(!weapon&&Number.isFinite(Number(legacyOverride.partScaleX))?Number(legacyOverride.partScaleX):1);
   const partScaleY=Number.isFinite(Number(partOverride.scaleY))?Number(partOverride.scaleY):(!weapon&&Number.isFinite(Number(legacyOverride.partScaleY))?Number(legacyOverride.partScaleY):1);
   if(weapon){
    const o=weapon.offset||{},grip=weapon.grip,spec={};
    const edge=grip?.attachmentEdge||spec.attachmentEdge||['wrist_r',part.boneId];
    const edgeA=pose.p[edge[0]],edgeB=pose.p[edge[1]],axisA=grip?.axisStart,axisB=grip?.axisEnd;
    ctx.translate((Number(o.x)||0)*scale,(Number(o.y)||0)*scale);
    if(grip?.mode==='perpendicular_to_attachment_edge'&&edgeA&&edgeB&&axisA&&axisB){
     const edgeAngle=Math.atan2(edgeB.y-edgeA.y,edgeB.x-edgeA.x)*180/Math.PI;
     const localAxisAngle=Math.atan2(axisB.y-axisA.y,axisB.x-axisA.x)*180/Math.PI;
     const baseOffsetAngle=Number(spec.gripAngleOffsetDeg??-90);
     // The hand-edge relation determines the perpendicular axis; the motion
     // chooses which of its two directions the weapon points toward.
     const gripDirection=motionOrId?.weaponGripDirection||weapon?.gripDirection||'outward';
     const offsetAngle=baseOffsetAngle+(gripDirection==='inward'?180:0);
     const correction=(edgeAngle+offsetAngle-localAxisAngle-(pose.r[part.boneId]||0))*Math.PI/180;
     const point=grip.point||{x:0,y:0},anchor=grip.handAnchor||{x:0,y:0};
     const sx=(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1)*partScaleX;
     const sy=(Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1)*partScaleY;
     ctx.translate((Number(anchor.x)||0)*scale,(Number(anchor.y)||0)*scale);
     ctx.rotate(((Number(o.rotationDeg)||0)*Math.PI/180)+correction);
     ctx.scale(sx,sy);
     ctx.translate(-(Number(point.x)||0)*scale,-(Number(point.y)||0)*scale);
    }else{
     ctx.rotate((Number(o.rotationDeg)||0)*Math.PI/180);
     ctx.scale(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1,Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1);
     ctx.scale(partScaleX,partScaleY);
    }
   }else{
    ctx.scale(partScaleX,partScaleY);
   }

 }
 return [matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f];
}
function previewView(canvas,rig,bind,motion,parts,bundle,solo) {
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  function include(x,y) {
    left=Math.min(left,x);top=Math.min(top,y);
    right=Math.max(right,x);bottom=Math.max(bottom,y);
  }
  function includePose(world) {
    if(!solo)for(const matrix of world.values()) include(matrix[4],matrix[5]);
    for(const part of parts.values()){
      const [a,b,c,d,e,f]=partMatrix(part,world,bundle,motion);
      const [x,y,w,h]=partBounds(part);
      for(const [px,py] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){
        include(a*px+c*py+e,b*px+d*py+f);
      }
    }
  }
  // Keep the camera stable while the timeline is playing or being dragged.
  includePose(matrices(rig,bind,null,0));
  if(motion){
    const duration=motion.durationMs;
    const keys=new Set([0,duration]);
    for(const track of motion.tracks){
      for(const frame of track.keyframes) keys.add(frame.timeMs);
      if(keys.size>40) break;
    }
    const times=new Set(Array.from({length:25},(_,index)=>duration*index/24));
    if(keys.size<=40) for(const time of keys) times.add(time);
    for(const time of times) includePose(matrices(rig,bind,motion,time));
  }
  const scale=Math.min(canvas.width/Math.max(1,right-left),canvas.height/Math.max(1,bottom-top))
    *(parts.size ? .84 : .68);
  return {scale,xOffset:(canvas.width-(left+right)*scale)/2,yOffset:(canvas.height-(top+bottom)*scale)/2};
}

const [source,out]=process.argv.slice(2);
if(!source||!out)throw Error('node rig-preview.mjs bundle.json output-directory');
const {rig,data:character,files,motions=[],weaponId}=JSON.parse(fs.readFileSync(source,'utf8'));
if(character.rig.id!==rig.id)throw Error('Rig ID mismatch');
fs.mkdirSync(out,{recursive:true});
function raster(name,width,height,body){
 const doc='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'"><rect width="100%" height="100%" fill="#e1e6ec"/>'+body+'</svg>';
 const file=path.resolve(out,name+'.png');
 execFileSync('inkscape',['--pipe','--export-type=png','--export-filename='+file],{input:doc,timeout:60000});
 console.log(file);
}
function panel(motion,display,width,height){
  const bind=structuredClone(character?.bindPose??rigPreviewPose(rig));
  const pose=display&&!motion?displayFor(rig):null;
  for(const [id,rest] of Object.entries(bind)){
    const o=character?.boneOverrides?.[id]??{},d=pose?.[id]??{};
    rest.override={...o};
    for(const k of ['offsetX','offsetY','rotationDeg'])rest.override[k]=(Number(o[k])||0)+(d[k]??0);
  }
  const bundle={data:character,rig,files};
  const solo=false,canvas={width,height};
  const order=character?makeDrawSteps(bundle,motion,weaponId??motion?.weaponId??character.weapons?.[0]?.id).flatMap(step=>step.items):[];
  const parts=new Map(order.map(part=>[part.id,part]));
  const {scale,xOffset,yOffset}=previewView(canvas,rig,bind,motion,parts,bundle,solo);

 if(!order.length)throw Error('empty draw order');
 return (time,bones=false)=>{
  const world=matrices(rig,bind,motion,time);
  let html='<g transform="translate('+xOffset+' '+yOffset+') scale('+scale+')">';
  for(const part of order){
   const [x,y,w,h]=partBounds(part),m=partMatrix(part,world,bundle,motion);
   const raw=files[part.asset];
   if(!raw||/<!|<script|<foreignObject|<image|@import|(?:href\s*=|url\()\s*["']?(?!["'#])[^#"'\s]/i.test(raw))throw Error('Missing or unsafe SVG '+part.asset);
   const svg=raw.replace(/<svg\b([^>]*)>/i,(_,attrs)=>'<svg'+attrs.replace(/\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi,'')+' width="'+w+'" height="'+h+'">');
   html+='<image transform="matrix('+m.join(' ')+')" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64')+'"/>';
  }
  if(bones)for(const b of rig.bones){
   const [,,,,x,y]=world.get(b.id),p=world.get(b.parentId);
   if(p)html+='<line x1="'+p[4]+'" y1="'+p[5]+'" x2="'+x+'" y2="'+y+'" stroke="#00dfff" stroke-width="'+2/scale+'"/>';
   html+='<circle cx="'+x+'" cy="'+y+'" r="'+4/scale+'" fill="#ff4764"/>';
  }
  return html+'</g>';
 };
}
const hero=panel(null,true,800,800),rest=panel(null,false,640,640);
raster('display',800,800,hero(0));
raster('bind',1280,640,rest(0)+'<g transform="translate(640 0)">'+rest(0,true)+'</g>');
for(const [i,m] of motions.entries()){
 if(m.rig.id!==rig.id||String(m.rig.version)!==String(character.rig.version))throw Error('Motion reference mismatch');
 const render=panel(m,false,400,440);
 let body='';
 for(let j=0;j<8;j++){
  const ms=Math.round(m.durationMs*j/(m.loop?8:7));
  body+='<g transform="translate('+400*(j%4)+' '+440*Math.floor(j/4)+')">'+render(ms)+'<text x="10" y="23" font-size="16">'+ms+' ms</text></g>';
 }
 raster('motion-'+(i+1),1600,880,body);
}
