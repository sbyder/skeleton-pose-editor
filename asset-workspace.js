(function(){
'use strict';
const C=window.EDITOR_ASSET_CATALOG;
if(!C||!Array.isArray(C.rigs))throw new Error('缺少服务器资产目录');
const STORAGE_KEY='rpg-skeleton-editor-workspace-v1';
const clone=o=>JSON.parse(JSON.stringify(o));
const major=v=>{const m=String(v??'').match(/\d+/);return m?Number(m[0]):1};
const rigRecords=C.rigs,rigMap=new Map(rigRecords.map(r=>[r.data.id,r]));
const approvedMotionRecords=C.motions||[],approvedMotionIds=new Set(approvedMotionRecords.map(m=>m.data.id));
const serverBundles=window.EDITOR_CHARACTER_BUNDLES||[],importedBundles=[];
let saved={};try{saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')||{}}catch(_){saved={}}
let localDrafts=Array.isArray(saved.drafts)?saved.drafts:[];
const characterOverrides=saved.characterOverrides||{};
for(const bundle of serverBundles){const extra=characterOverrides[bundle.data?.id];if(extra){bundle.data.boneOverrides=bundle.data.boneOverrides||{};for(const [bone,values] of Object.entries(extra))bundle.data.boneOverrides[bone]={...(bundle.data.boneOverrides[bone]||{}),...values}}}
let activeRigId='humanoid_biped_3q_right',activeTab='rig',selectedCharacterId=null,selectedWeaponId=null,selectedMotionId=null,selectedBoneId=null,currentTime=0,playing=false,raf=0,lastTick=0,dragging=null,showBones=true,showLabels=false,cameraCache=null;
const $=id=>document.getElementById(id);
const els={rigList:$('assetRigList'),rigTitle:$('assetRigTitle'),rigSubtitle:$('assetRigSubtitle'),rigMeta:$('assetRigMeta'),tabs:Array.from(document.querySelectorAll('[data-asset-tab]')),listHeading:$('assetListHeading'),items:$('assetItems'),actions:$('assetListActions'),previewName:$('assetPreviewName'),previewBadge:$('assetPreviewBadge'),canvas:$('assetCanvas'),showBones:$('assetShowBones'),showLabels:$('assetShowLabels'),weaponControl:$('assetWeaponControl'),weaponSelect:$('assetWeaponSelect'),timeline:$('assetTimeline'),play:$('assetPlay'),time:$('assetTime'),timeLabel:$('assetTimeLabel'),addKey:$('assetAddKey'),inspectorTitle:$('assetInspectorTitle'),boneSelect:$('assetBoneSelect'),boneInfo:$('assetBoneInfo'),rotation:$('assetBoneRotation'),offsetX:$('assetBoneOffsetX'),offsetY:$('assetBoneOffsetY'),lengthScale:$('assetBoneLengthScale'),partScaleX:$('assetPartScaleX'),partScaleY:$('assetPartScaleY'),resetBone:$('assetResetBone'),preset:$('assetBodyPreset'),applyPreset:$('assetApplyPreset'),export:$('assetExport'),legacyOpen:$('assetOpenLegacy'),importFile:$('assetCharacterImport'),status:$('assetWorkspaceStatus')};
function toast(message){const el=$('toast');if(!el)return;el.textContent=message;el.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.display='none',3200)}
function allCharacters(){return [...serverBundles,...importedBundles]}
function saveState(){cameraCache=null;try{const overrides={};for(const b of allCharacters()){const map=b.data.boneOverrides||{};if(Object.keys(map).length)overrides[b.data.id]=map}localStorage.setItem(STORAGE_KEY,JSON.stringify({drafts:localDrafts,characterOverrides:overrides}))}catch(err){toast('本地保存失败：'+err.message)}}
function getRig(){return rigMap.get(activeRigId)?.data||rigRecords[0].data}
function getCharacters(rigId){return allCharacters().filter(b=>b.data?.rig?.id===rigId&&major(b.data.rig.version)===major(rigMap.get(rigId)?.data.version))}
function getCharacter(){return getCharacters(activeRigId).find(b=>b.data.id===selectedCharacterId)||null}
function getWeapons(character){return Array.isArray(character?.data?.weapons)?character.data.weapons:[]}
function getRigVersion(rig){return major(rig.version)}
function wrapServerMotion(record){const data=clone(record.data),meta=record.serverAsset||{};data._meta={state:'approved',scope:meta.target_type==='character'?'character':'rig',source:'asset_server',version:meta.version||1,characterId:meta.character_id||null,rigId:meta.rig_id||data.rig?.id};return data}
function makeMotion(rig,id,name,duration,loop,values,scope,character){
 const tracks=[];for(const [boneId,vals] of Object.entries(values)){if(!rig.bones.some(b=>b.id===boneId))continue;tracks.push({boneId,channel:'rotationDeg',interpolation:'easeInOut',keyframes:vals.map((value,i)=>({timeMs:Math.round(duration*i/(vals.length-1)),value}))})}
 return{assetType:'motion_clip',schemaVersion:'1.0.0',id,name,target:scope==='character'?{type:'character',id:character?.data.id||'local-character'}:{type:'rig',id:rig.id},rig:{id:rig.id,version:getRigVersion(rig)},durationMs:duration,loop,layer:'primary',blendMode:'override',tracks,events:[],_meta:{state:'local_preview',scope,source:'built_in_preview',rigId:rig.id,characterId:character?.data.id||null}}
}
function proceduralMotions(rig){
 if(rig.id==='quadruped_side')return[
  makeMotion(rig,'quadruped_side_idle_preview','待机预览',1200,true,{neck:[0,-2,0,2,0],head:[0,-1,0,1,0],tail_base:[0,3,0,-3,0],tail_mid:[0,5,0,-5,0],tail_tip:[0,7,0,-7,0]},'rig',null),
  makeMotion(rig,'quadruped_side_walk_preview','四足行走预览',800,true,{fore_upper_l:[-22,0,22,0,-22],fore_upper_r:[22,0,-22,0,22],fore_lower_l:[15,0,20,0,15],fore_lower_r:[20,0,15,0,20],hind_upper_l:[22,0,-22,0,22],hind_upper_r:[-22,0,22,0,-22],hind_lower_l:[16,0,22,0,16],hind_lower_r:[22,0,16,0,22],tail_mid:[0,7,0,-7,0]},'rig',null)
 ];
 if(rig.id==='avian_winged_3q')return[
  makeMotion(rig,'avian_winged_3q_idle_preview','栖息待机预览',1200,true,{neck_base:[0,1,0,-1,0],neck_mid:[0,-2,0,2,0],head:[0,-2,0,2,0],tail_base:[0,2,0,-2,0]},'rig',null),
  makeMotion(rig,'avian_winged_3q_flight_preview','振翼飞行预览',700,true,{wing_upper_l:[15,-48,15],wing_lower_l:[8,-32,8],wing_tip_l:[-10,25,-10],wing_upper_r:[-15,48,-15],wing_lower_r:[-8,32,-8],wing_tip_r:[10,-25,10],tail_base:[0,8,0]},'rig',null)
 ];
 if(rig.id==='serpentine_side')return[
  makeMotion(rig,'serpentine_side_idle_preview','蛇形待机预览',1400,true,{body_mid:[0,3,0,-3,0],body_front_1:[0,-4,0,4,0],body_front_2:[0,5,0,-5,0],neck:[0,-2,0,2,0],head:[0,-1,0,1,0]},'rig',null),
  makeMotion(rig,'serpentine_side_slither_preview','蛇形游动预览',1000,true,{body_mid:[0,8,0,-8,0],body_front_1:[-8,8,-8,8,-8],body_front_2:[8,-8,8,-8,8],tail_1:[0,12,0,-12,0],tail_2:[12,-12,12,-12,12],tail_3:[-12,12,-12,12,-12],tail_4:[10,-10,10,-10,10],tail_tip:[-8,8,-8,8,-8]},'rig',null)
 ];
 return[];
}
function localHumanPreviews(rig){if(rig.id!=='humanoid_biped_3q_right')return[];return(window.EDITOR_DATA?.motions||[]).filter(m=>!approvedMotionIds.has(m.id)).map(m=>{const x=clone(m);x._meta={state:'local_preview',scope:'rig',source:'editor_preview',rigId:rig.id};return x})}
function getRigMotions(rig){
 const approved=approvedMotionRecords.filter(r=>r.serverAsset?.rig_id===rig.id&&r.serverAsset?.target_type==='rig').map(wrapServerMotion);
 const previews=rig.id==='humanoid_biped_3q_right'?localHumanPreviews(rig):proceduralMotions(rig);
 const drafts=localDrafts.filter(m=>m._meta?.scope==='rig'&&m._meta?.rigId===rig.id);
 const map=new Map();for(const m of [...approved,...previews,...drafts])map.set(m.id,m);return Array.from(map.values())
}
function getCharacterMotions(character){
 if(!character)return[];const uuid=character.serverAsset?.character_id||character.character_id||null;
 const approved=approvedMotionRecords.filter(r=>r.serverAsset?.target_type==='character'&&(r.serverAsset?.target_id===character.data.id||r.serverAsset?.target_id===uuid||r.serverAsset?.character_id===uuid)).map(wrapServerMotion);
 const previews=(character.weaponMotions||[]).map(m=>{const x=clone(m);x._meta={state:'local_preview',scope:'character',source:'weapon_motion_set',rigId:character.data.rig?.id,characterId:character.data.id};return x});
 const drafts=localDrafts.filter(m=>m._meta?.scope==='character'&&m._meta?.characterId===character.data.id);
 const map=new Map();for(const m of [...approved,...previews,...drafts])map.set(m.id,m);return Array.from(map.values())
}
function meta(m){return m?m._meta||{state:'local_preview',scope:'rig'}:{}}
function stateLabel(m){const s=meta(m).state;return s==='approved'?'已批准':s==='local_draft'?'本地草稿':'本地预览'}
function getSelectedMotion(){const list=activeTab==='characterMotions'?getCharacterMotions(getCharacter()):getRigMotions(getRig());return list.find(m=>m.id===selectedMotionId)||list[0]||null}
function previewMotion(){if(activeTab==='characterMotions')return getSelectedMotion();if(activeTab==='characters'){const list=getCharacterMotions(getCharacter()).filter(m=>!selectedWeaponId||m.weaponId===selectedWeaponId);return list.find(m=>m.motionRole==='idle')||list[0]||null}const list=getRigMotions(getRig());return list.find(m=>m.id===selectedMotionId)||list[0]||null}
function addRow(parent,title,detail,badge,active,onClick){
 const b=document.createElement('button');b.type='button';b.className='asset-row'+(active?' active':'');
 const main=document.createElement('span');main.className='asset-row-main';const name=document.createElement('strong');name.textContent=title;
 const sub=document.createElement('small');sub.textContent=detail||'';main.append(name,sub);
 const tag=document.createElement('em');tag.textContent=badge||'';b.append(main,tag);b.addEventListener('click',onClick);parent.appendChild(b)
}
function renderRigList(){
 els.rigList.replaceChildren();
 for(const record of rigRecords){const rig=record.data,chars=getCharacters(rig.id),count=getRigMotions(rig).length;
  const b=document.createElement('button');b.type='button';b.className='rig-card'+(rig.id===activeRigId?' active':'');
  const top=document.createElement('div');top.className='rig-card-top';const name=document.createElement('strong');name.textContent=rig.name;
  const badge=document.createElement('em');badge.textContent='v'+rig.version;const metaLine=document.createElement('small');metaLine.textContent=rig.bones.length+' 根骨骼 · '+count+' 个动作 · '+chars.length+' 个角色';
  top.append(name,badge);b.append(top,metaLine);b.addEventListener('click',()=>selectRig(rig.id));els.rigList.appendChild(b)
 }
}
function renderOverview(){
 const rig=getRig(),chars=getCharacters(activeRigId),motions=getRigMotions(rig);
 els.rigTitle.textContent=rig.name;els.rigSubtitle.textContent=rig.id+' · '+rig.view.id+' · '+rig.boneSpace;els.rigMeta.replaceChildren();
 for(const [label,value] of [['正式版本','v'+rig.version],['骨骼',rig.bones.length],['通用动作',motions.length],['关联角色',chars.length]]){const p=document.createElement('span');p.className='meta-pill';p.textContent=label+' '+value;els.rigMeta.appendChild(p)}
}
function selectRig(id){if(!rigMap.has(id))return;activeRigId=id;const rig=getRig(),chars=getCharacters(id);selectedCharacterId=chars.find(c=>c.data.id==='hunched_goblin_bentback')?.data.id||chars[0]?.data.id||null;selectedWeaponId=getWeapons(getCharacter())[0]?.id||null;selectedBoneId=rig.bones.find(b=>b.id!=='root')?.id||'root';selectedMotionId=getRigMotions(rig)[0]?.id||null;activeTab='rig';currentTime=0;playing=false;renderAll()}
function setTab(tab){activeTab=tab;playing=false;currentTime=0;const rig=getRig(),chars=getCharacters(activeRigId);if((tab==='characters'||tab==='characterMotions')&&!getCharacter())selectedCharacterId=chars[0]?.data.id||null;if(tab==='characters'||tab==='characterMotions'){const ws=getWeapons(getCharacter());if(!ws.some(w=>w.id===selectedWeaponId))selectedWeaponId=ws[0]?.id||null}if(tab==='rigMotions')selectedMotionId=getRigMotions(rig)[0]?.id||null;if(tab==='characterMotions'){const list=getCharacterMotions(getCharacter());const idle=list.find(m=>m.weaponId===selectedWeaponId&&m.motionRole==='idle')||list.find(m=>m.weaponId===selectedWeaponId)||list[0];selectedMotionId=idle?.id||null}if(tab==='characters'||tab==='characterMotions')syncLegacyCharacter();renderAll()}
function syncLegacyCharacter(){const char=getCharacter();if(char&&window.LegacyPoseEditor)window.LegacyPoseEditor.setCharacter(char)}
function selectCharacter(id){if(!getCharacters(activeRigId).some(c=>c.data.id===id))return;selectedCharacterId=id;selectedWeaponId=getWeapons(getCharacter())[0]?.id||null;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';syncLegacyCharacter();renderAll()}
function selectMotion(id){const m=getCharacterMotions(getCharacter()).find(x=>x.id===id);if(m?.weaponId)selectedWeaponId=m.weaponId;selectedMotionId=id;currentTime=0;playing=false;renderAll()}
function renderTabs(){for(const b of els.tabs)b.classList.toggle('active',b.dataset.assetTab===activeTab)}
function renderList(){
 const rig=getRig();els.items.replaceChildren();els.actions.replaceChildren();
 if(activeTab==='rig'){
  els.listHeading.textContent='骨骼层级 · '+rig.bones.length;
  for(const bone of rig.bones)addRow(els.items,bone.id,bone.parentId?'父级：'+bone.parentId:'根节点',bone.role,selectedBoneId===bone.id,()=>{selectedBoneId=bone.id;renderAll()});
  const note=document.createElement('p');note.className='asset-empty-note';note.textContent='正式 Rig 为只读模板。体型和姿态调整保存在角色层，不会修改公共骨架。';els.actions.appendChild(note)
 }else if(activeTab==='rigMotions'){
  const list=getRigMotions(rig);els.listHeading.textContent='通用动作 · '+list.length;
  for(const m of list)addRow(els.items,m.name,m.id,stateLabel(m),m.id===selectedMotionId,()=>selectMotion(m.id));
  const create=document.createElement('button');create.className='primary';create.textContent='＋ 创建通用动作草稿';create.onclick=createRigMotion;els.actions.appendChild(create)
 }else if(activeTab==='characters'){
  const list=getCharacters(activeRigId);els.listHeading.textContent='关联角色 · '+list.length;
  for(const b of list)addRow(els.items,b.data.name,b.data.id,'v'+(b.serverAsset?.version||1),b.data.id===selectedCharacterId,()=>selectCharacter(b.data.id));
  if(!list.length){const empty=document.createElement('p');empty.className='asset-empty';empty.textContent='该通用骨架下还没有角色。可以导入绑定此 Rig 的角色包。';els.items.appendChild(empty)}
  const importButton=document.createElement('button');importButton.className='primary';importButton.textContent='＋ 导入角色包 JSON';importButton.onclick=()=>els.importFile.click();els.actions.appendChild(importButton)
 }else if(activeTab==='characterMotions'){
  const character=getCharacter(),all=getCharacterMotions(character),list=all.filter(m=>!selectedWeaponId||m.weaponId===selectedWeaponId),weapon=getWeapons(character).find(w=>w.id===selectedWeaponId);els.listHeading.textContent=(weapon?.name||'角色')+' · 专属动作 · '+list.length;
  for(const m of list)addRow(els.items,m.name,m.id,stateLabel(m),m.id===selectedMotionId,()=>selectMotion(m.id));
  if(!character){const empty=document.createElement('p');empty.className='asset-empty';empty.textContent='请先在「关联角色」中选择或导入角色。';els.items.appendChild(empty)}
  else if(!list.length){const empty=document.createElement('p');empty.className='asset-empty';empty.textContent='当前角色暂无已批准的专属动作。可以从通用动作派生本地动作。';els.items.appendChild(empty)}
  if(character){const create=document.createElement('button');create.className='primary';create.textContent='＋ 从通用动作派生角色动作';create.onclick=createCharacterMotion;els.actions.appendChild(create)}
 }
}
function currentPoseMotion(){return previewMotion()||{id:'rest_pose',durationMs:1000,loop:true,tracks:[]}}
function trackValue(motion,boneId,channel,time){
 const track=motion?.tracks?.find(t=>t.boneId===boneId&&t.channel===channel),keys=track?.keyframes||[];if(!keys.length)return 0;
 const sorted=keys.slice().sort((a,b)=>a.timeMs-b.timeMs);if(time<=sorted[0].timeMs)return sorted[0].value;
 for(let i=0;i<sorted.length-1;i++){const a=sorted[i],b=sorted[i+1];if(time<=b.timeMs){const f=(time-a.timeMs)/Math.max(1,b.timeMs-a.timeMs),s=f*f*(3-2*f);return a.value+(b.value-a.value)*s}}
 return sorted[sorted.length-1].value
}
function baseOffset(bone,character){const bind=character?.data?.bindPose?.[bone.id];if(Array.isArray(bind?.restOffset))return{x:Number(bind.restOffset[0])||0,y:Number(bind.restOffset[1])||0};return bone.bindOffset||{x:0,y:0}}
function resolvePose(rig,motion,time,character){
 const p={},r={},overrides=character?.data?.boneOverrides||{},bindPose=character?.data?.bindPose||{};
 function calc(id){if(p[id])return;const bone=rig.bones.find(b=>b.id===id);if(!bone)return;
  const bind=bindPose[id]||{},override=overrides[id]||{},base=baseOffset(bone,character),scale=Number.isFinite(Number(override.lengthScale))?Number(override.lengthScale):1;
  const x=base.x*scale+(Number(override.offsetX)||0)+trackValue(motion,id,'offsetX',time),y=base.y*scale+(Number(override.offsetY)||0)+trackValue(motion,id,'offsetY',time);
  const local=(Number(bone.defaultRotationDeg)||0)+(Number(bind.rotationDeg)||0)+(Number(override.rotationDeg)||0)+trackValue(motion,id,'rotationDeg',time);
  if(!bone.parentId){p[id]={x,y};r[id]=local;return}calc(bone.parentId);const parent=p[bone.parentId],a=r[bone.parentId]*Math.PI/180,c=Math.cos(a),s=Math.sin(a);p[id]={x:parent.x+x*c-y*s,y:parent.y+x*s+y*c};r[id]=r[bone.parentId]+local;
 }
 for(const b of rig.bones)calc(b.id);return{p,r}
}
function partLocalBounds(part,character){
 const b=part.bounds;
 if(Array.isArray(b)&&b.length>=4)return{x:Number(b[0]),y:Number(b[1]),width:Number(b[2]),height:Number(b[3])};
 if(b&&Number.isFinite(Number(b.x))&&Number.isFinite(Number(b.y))&&Number(b.width)>0&&Number(b.height)>0)return{x:Number(b.x),y:Number(b.y),width:Number(b.width),height:Number(b.height)};
 const svg=character?.files?.[part.asset]||'',match=svg.match(/viewBox=["']\\s*([-\\d.]+)[ ,]+([-\\d.]+)[ ,]+([\\d.]+)[ ,]+([\\d.]+)\\s*["']/i);
 return match?{x:Number(match[1]),y:Number(match[2]),width:Number(match[3]),height:Number(match[4])}:{x:-100,y:-115,width:210,height:240};
}
function fitPose(rig,character,canvas,weaponId){
 const characterId=character?.data?.id||null;
 if(cameraCache&&cameraCache.rigId===rig.id&&cameraCache.characterId===characterId&&cameraCache.weaponId===weaponId&&cameraCache.width===canvas.width&&cameraCache.height===canvas.height)return cameraCache.fit;
 const bounds={minX:Infinity,minY:Infinity,maxX:-Infinity,maxY:-Infinity};
 const include=(x,y)=>{if(!Number.isFinite(x)||!Number.isFinite(y))return;bounds.minX=Math.min(bounds.minX,x);bounds.maxX=Math.max(bounds.maxX,x);bounds.minY=Math.min(bounds.minY,y);bounds.maxY=Math.max(bounds.maxY,y)};
 const neutral=resolvePose(rig,{id:'__rest__',durationMs:0,loop:false,tracks:[]},0,character);
 const contactIds=(rig.floor?.contactBones||['foot_l','toe_l','foot_r','toe_r']).filter(id=>neutral.p[id]);
 const groundY=contactIds.length?Math.max(...contactIds.map(id=>neutral.p[id].y)):Math.max(...Object.values(neutral.p).map(p=>p.y));
 const motions=[...getRigMotions(rig),...getCharacterMotions(character).filter(m=>!m.weaponId||m.weaponId===weaponId)];
 const samples=motions.length?motions:[{id:'__rest__',durationMs:0,tracks:[]}];
 for(const motion of samples){
  const duration=Math.max(0,Number(motion.durationMs)||0),times=new Set([0,duration]);
  for(let i=1;i<16;i++)times.add(duration*i/16);
  for(const track of motion.tracks||[]){
   const keys=(track.keyframes||[]).map(k=>Number(k.timeMs)).filter(Number.isFinite).sort((a,b)=>a-b);
   for(const t of keys)times.add(Math.max(0,Math.min(duration,t)));
   for(let i=0;i<keys.length-1;i++)times.add(Math.max(0,Math.min(duration,(keys[i]+keys[i+1])/2)));
  }
  for(const time of times){
   const pose=resolvePose(rig,motion,time,character);
   for(const p of Object.values(pose.p))include(p.x,p.y);
   if(!character)continue;
   for(const part of character.data.parts||[]){
    if(part.weaponId&&part.weaponId!==weaponId)continue;
    const pivot=pose.p[part.boneId];if(!pivot)continue;
    const local=partLocalBounds(part,character),override=character.data.boneOverrides?.[part.boneId]||{},weapon=part.weaponId?(character.data.weapons||[]).find(w=>w.id===part.weaponId):null,o=weapon?.offset||{};
    const sx=weapon?(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1):(Number.isFinite(Number(override.partScaleX))?Number(override.partScaleX):1);
    const sy=weapon?(Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1):(Number.isFinite(Number(override.partScaleY))?Number(override.partScaleY):1);
    const baseAngle=(pose.r[part.boneId]||0)*Math.PI/180,c0=Math.cos(baseAngle),s0=Math.sin(baseAngle),px=pivot.x+(Number(o.x)||0)*c0-(Number(o.y)||0)*s0,py=pivot.y+(Number(o.x)||0)*s0+(Number(o.y)||0)*c0,angle=baseAngle+(Number(o.rotationDeg)||0)*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
    for(const x of [local.x,local.x+local.width])for(const y of [local.y,local.y+local.height]){
     const lx=x*sx,ly=y*sy;
     include(px+lx*c-ly*s,py+lx*s+ly*c);
    }
   }
  }
 }
 if(!Number.isFinite(bounds.minX)){for(const p of Object.values(neutral.p))include(p.x,p.y)}
 const rawWidth=Math.max(100,bounds.maxX-bounds.minX),rawHeight=Math.max(100,bounds.maxY-bounds.minY);
 const padX=Math.max(16,rawWidth*.035),padY=Math.max(18,rawHeight*.035);
 const minX=bounds.minX-padX,maxX=bounds.maxX+padX,minY=bounds.minY-padY,maxY=bounds.maxY+padY;
 const width=maxX-minX,height=maxY-minY,cx=(minX+maxX)/2,cy=(minY+maxY)/2;
 const scale=Math.min((canvas.width-96)/width,(canvas.height-76)/height,1.65);
 const fit={scale,cx,cy,groundY,worldToScreen:p=>({x:canvas.width/2+(p.x-cx)*scale,y:canvas.height/2+(p.y-cy)*scale})};
 cameraCache={rigId:rig.id,characterId,weaponId,width:canvas.width,height:canvas.height,fit};
 return fit;
}
function drawPreview(){
 const canvas=els.canvas,ctx=canvas.getContext('2d'),rig=getRig(),character=(activeTab==='characters'||activeTab==='characterMotions'||activeTab==='rigMotions')?getCharacter():null,weapons=getWeapons(character);
 if(els.weaponControl&&els.weaponSelect){
  els.weaponControl.hidden=!(character&&weapons.length);
  if(weapons.length){
   if(!weapons.some(w=>w.id===selectedWeaponId))selectedWeaponId=weapons[0].id;
   els.weaponSelect.replaceChildren();
   for(const w of weapons){const option=document.createElement('option');option.value=w.id;option.textContent=w.name;els.weaponSelect.appendChild(option)}
   els.weaponSelect.value=selectedWeaponId;
  }
 }
 const motion=currentPoseMotion(),pose=resolvePose(rig,motion,currentTime,character),fit=fitPose(rig,character,canvas,selectedWeaponId),wp=fit.worldToScreen;
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#f9fbfe';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#edf1f6';ctx.lineWidth=1;
 for(let x=0;x<canvas.width;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke()}
 for(let y=0;y<canvas.height;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke()}
 if(character&&window.RPGCharacterRenderer)window.RPGCharacterRenderer.draw(ctx,pose,canvas,character,motion.id,fit.scale,wp,null,selectedWeaponId);
 if(showBones||!character){ctx.save();ctx.lineCap='round';
  for(const bone of rig.bones){if(!bone.parentId)continue;const a=wp(pose.p[bone.parentId]),b=wp(pose.p[bone.id]);ctx.strokeStyle='#7890ad';ctx.lineWidth=bone.id===selectedBoneId?5:3;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  for(const bone of rig.bones){const p=wp(pose.p[bone.id]),active=bone.id===selectedBoneId;ctx.beginPath();ctx.arc(p.x,p.y,active?7:4,0,Math.PI*2);ctx.fillStyle=active?'#286bd2':'#f0c66f';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.stroke();if(showLabels){ctx.fillStyle='#56647a';ctx.font='11px system-ui';ctx.fillText(bone.id,p.x+8,p.y-7)}}
  ctx.restore()
 }
 const floor=wp({x:0,y:fit.groundY});ctx.strokeStyle='#c4d0df';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(24,floor.y);ctx.lineTo(canvas.width-24,floor.y);ctx.stroke();
 els.previewName.textContent=(character?character.data.name:rig.name)+' · '+(motion.name||'静止骨架');
 const weaponName=weapons.find(w=>w.id===selectedWeaponId)?.name;els.previewBadge.textContent=character?'角色皮肤预览 · '+(weaponName?weaponName+' · ':'')+(meta(motion).state==='approved'?'服务器动作':'本地动作/预览'):'骨架预览 · '+stateLabel(motion);
 return{pose,fit,character,motion}
}
function renderInspector(){
 const rig=getRig(),bone=rig.bones.find(b=>b.id===selectedBoneId)||rig.bones[0],motion=getSelectedMotion(),character=getCharacter();
 els.boneSelect.replaceChildren();for(const b of rig.bones){const o=document.createElement('option');o.value=b.id;o.textContent=b.id+' · '+b.role;els.boneSelect.appendChild(o)}els.boneSelect.value=bone.id;
 const isCharacter=activeTab==='characters'&&!!character,isMotion=(activeTab==='rigMotions'||activeTab==='characterMotions')&&!!motion,override=character?.data?.boneOverrides?.[bone.id]||{};
 els.inspectorTitle.textContent=isCharacter?'角色骨架微调':activeTab==='rig'?'骨骼信息':'动作关键帧';
 els.boneInfo.textContent='父骨骼：'+(bone.parentId||'无')+'；骨长：'+(bone.lengthPx||0)+' px；默认角度：'+(bone.defaultRotationDeg||0)+'°';
 els.rotation.value=String(isCharacter?(Number(override.rotationDeg)||0):isMotion?trackValue(motion,bone.id,'rotationDeg',currentTime):bone.defaultRotationDeg||0);
 els.offsetX.value=String(isCharacter?(Number(override.offsetX)||0):isMotion?trackValue(motion,bone.id,'offsetX',currentTime):0);
 els.offsetY.value=String(isCharacter?(Number(override.offsetY)||0):isMotion?trackValue(motion,bone.id,'offsetY',currentTime):0);
 els.lengthScale.value=String(isCharacter?(Number(override.lengthScale)||1):1);els.partScaleX.value=String(isCharacter?(Number(override.partScaleX)||1):1);els.partScaleY.value=String(isCharacter?(Number(override.partScaleY)||1):1);
 els.rotation.disabled=!(isCharacter||isMotion);els.offsetX.disabled=!(isCharacter||isMotion);els.offsetY.disabled=!(isCharacter||isMotion);els.lengthScale.disabled=!isCharacter;els.partScaleX.disabled=!isCharacter;els.partScaleY.disabled=!isCharacter;
 els.resetBone.disabled=!(isCharacter||isMotion);els.preset.disabled=!isCharacter||rig.id!=='humanoid_biped_3q_right';els.applyPreset.disabled=els.preset.disabled;
 els.resetBone.textContent=isCharacter?'重置此骨骼微调':'重置此时间的通道'
}
function renderTimeline(){
 const motion=(activeTab==='characterMotions'?getCharacterMotions(getCharacter()):getRigMotions(getRig())).find(m=>m.id===selectedMotionId)||null,visible=(activeTab==='rigMotions'||activeTab==='characterMotions')&&!!motion;
 els.timeline.hidden=!visible;if(!visible)return;els.time.max=motion.durationMs;els.time.value=Math.min(currentTime,motion.durationMs);els.timeLabel.textContent=Math.round(currentTime)+' / '+motion.durationMs+' ms';els.play.textContent=playing?'Ⅱ 暂停':'▶ 播放';els.addKey.disabled=!selectedBoneId
}
function renderActions(){
 const motion=getSelectedMotion();els.export.textContent=activeTab==='rig'?'导出 Rig JSON':activeTab==='characters'?'导出角色包 JSON':'导出 Motion JSON';
 els.legacyOpen.hidden=!(getRig().id==='humanoid_biped_3q_right'&&activeTab==='rigMotions'&&motion&&window.EDITOR_DATA?.motions?.some(m=>m.id===motion.id))
}
function renderAll(){renderTabs();renderRigList();renderOverview();renderList();renderActions();renderTimeline();renderInspector();drawPreview();els.status.textContent='同步自资产服务器 · '+rigRecords.length+' 套骨架 · '+allCharacters().length+' 个已载入角色'}
function getCurrentList(){return activeTab==='characterMotions'?getCharacterMotions(getCharacter()):getRigMotions(getRig())}
function ensureEditableMotion(){
 let motion=getCurrentList().find(m=>m.id===selectedMotionId)||getCurrentList()[0];if(!motion)return null;if(meta(motion).state==='local_draft')return motion;
 const copy=clone(motion);delete copy._meta;copy.id=motion.id+'_local_'+Date.now();copy.name=motion.name+' · 本地副本';copy.target=activeTab==='characterMotions'?{type:'character',id:getCharacter()?.data.id||'local-character'}:{type:'rig',id:activeRigId};copy.rig={id:activeRigId,version:getRigVersion(getRig())};
 copy._meta={state:'local_draft',scope:activeTab==='characterMotions'?'character':'rig',source:'derived',rigId:activeRigId,characterId:activeTab==='characterMotions'?getCharacter()?.data.id||null:null};
 localDrafts.push(copy);selectedMotionId=copy.id;saveState();renderList();renderTimeline();renderActions();return copy
}
function createBlankMotion(scope,character){
 const rig=getRig(),id=rig.id+'_motion_draft_'+Date.now(),duration=1000,tracks=rig.bones.filter(b=>b.id!=='root').map(b=>({boneId:b.id,channel:'rotationDeg',interpolation:'easeInOut',keyframes:[{timeMs:0,value:0},{timeMs:duration,value:0}]}));
 const m={assetType:'motion_clip',schemaVersion:'1.0.0',id,name:scope==='character'?character.data.name+' · 新动作':'新建通用动作',target:scope==='character'?{type:'character',id:character.data.id}:{type:'rig',id:rig.id},rig:{id:rig.id,version:getRigVersion(rig)},durationMs:duration,loop:true,layer:'primary',blendMode:'override',tracks,events:[],_meta:{state:'local_draft',scope,source:'new',rigId:rig.id,characterId:character?.data.id||null}};
 localDrafts.push(m);saveState();return m
}
function createRigMotion(){const m=createBlankMotion('rig',null);activeTab='rigMotions';selectedMotionId=m.id;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';currentTime=0;playing=false;renderAll();toast('已创建通用动作本地草稿')}
function createCharacterMotion(){
 const character=getCharacter();if(!character)return toast('请先选择一个角色');const base=getRigMotions(getRig()).find(m=>m.id===selectedMotionId)||getRigMotions(getRig())[0];let m;
 if(base){m=clone(base);delete m._meta;m.id=character.data.id+'_'+base.id+'_char_'+Date.now();m.name=character.data.name+' · '+base.name+'（角色专属）';m.target={type:'character',id:character.data.id};m.character_id=character.serverAsset?.character_id||null;m.rig={id:activeRigId,version:getRigVersion(getRig())};m._meta={state:'local_draft',scope:'character',source:'derived',rigId:activeRigId,characterId:character.data.id};localDrafts.push(m);saveState()}else m=createBlankMotion('character',character);
 activeTab='characterMotions';selectedMotionId=m.id;currentTime=0;playing=false;renderAll();toast('已派生角色专属动作草稿')
}
function upsertTrack(motion,boneId,channel,time,value){
 let track=motion.tracks.find(t=>t.boneId===boneId&&t.channel===channel);if(!track){track={boneId,channel,interpolation:'easeInOut',keyframes:[]};motion.tracks.push(track)}
 const old=track.keyframes.find(k=>Math.abs(k.timeMs-time)<1);if(old)old.value=value;else track.keyframes.push({timeMs:Math.round(time),value});track.keyframes.sort((a,b)=>a.timeMs-b.timeMs)
}
function editMotionChannel(channel,value){if(!selectedBoneId||!Number.isFinite(value))return;const motion=ensureEditableMotion();if(!motion)return;upsertTrack(motion,selectedBoneId,channel,currentTime,value);saveState();renderAll()}
function editCharacterOverride(field,value){
 const character=getCharacter();if(!character||!selectedBoneId||!Number.isFinite(value))return;
 if(['lengthScale','partScaleX','partScaleY'].includes(field)&&(value<0.2||value>3))return toast('比例请控制在 0.2 到 3 之间');
 if(['offsetX','offsetY'].includes(field)&&Math.abs(value)>250)return toast('偏移请控制在 ±250 以内');
 if(field==='rotationDeg')value=Math.max(-180,Math.min(180,value));
 character.data.boneOverrides=character.data.boneOverrides||{};const current={...(character.data.boneOverrides[selectedBoneId]||{})};current[field]=value;
 if(['rotationDeg','offsetX','offsetY'].includes(field)&&Math.abs(value)<0.001)delete current[field];
 if(['lengthScale','partScaleX','partScaleY'].includes(field)&&Math.abs(value-1)<0.001)delete current[field];
 if(Object.keys(current).length)character.data.boneOverrides[selectedBoneId]=current;else delete character.data.boneOverrides[selectedBoneId];
 saveState();syncLegacyCharacter();renderAll()
}
function resetSelectedBone(){
 if(!selectedBoneId)return;
 if(activeTab==='characters'){const character=getCharacter();if(character?.data.boneOverrides)delete character.data.boneOverrides[selectedBoneId];saveState();syncLegacyCharacter();renderAll();toast('已重置该骨骼的角色微调')}
 else if(activeTab==='rigMotions'||activeTab==='characterMotions'){editMotionChannel('rotationDeg',0);editMotionChannel('offsetX',0);editMotionChannel('offsetY',0);toast('已将当前时间的通道归零')}
}
function applyBodyPreset(){
 const character=getCharacter();if(!character)return;
 const presets={
  hunched_goblin:{pelvis:{lengthScale:0.94,partScaleY:0.96},spine_lower:{rotationDeg:11,lengthScale:0.92,partScaleY:0.94},chest:{rotationDeg:9,lengthScale:0.92,partScaleY:0.96},neck:{rotationDeg:-8,lengthScale:0.9},head:{rotationDeg:-7,partScaleX:1.12,partScaleY:1.12},upper_arm_l:{lengthScale:1.08,partScaleY:1.06},upper_arm_r:{lengthScale:1.08,partScaleY:1.06},thigh_l:{lengthScale:0.92,partScaleY:0.95},thigh_r:{lengthScale:0.92,partScaleY:0.95}},
  lanky:{spine_lower:{lengthScale:1.12,partScaleY:1.08},chest:{lengthScale:1.1,partScaleY:1.08},upper_arm_l:{lengthScale:1.08,partScaleY:1.12},upper_arm_r:{lengthScale:1.08,partScaleY:1.12},thigh_l:{lengthScale:1.12,partScaleY:1.1},thigh_r:{lengthScale:1.12,partScaleY:1.1}},
  squat_brute:{pelvis:{lengthScale:0.88,partScaleX:1.12,partScaleY:0.94},spine_lower:{lengthScale:0.86,partScaleX:1.1,partScaleY:0.9},chest:{lengthScale:0.9,partScaleX:1.18,partScaleY:0.96},head:{partScaleX:1.08,partScaleY:1.08},upper_arm_l:{lengthScale:0.92,partScaleX:1.12,partScaleY:1.05},upper_arm_r:{lengthScale:0.92,partScaleX:1.12,partScaleY:1.05},thigh_l:{lengthScale:0.9,partScaleX:1.15,partScaleY:0.96},thigh_r:{lengthScale:0.9,partScaleX:1.15,partScaleY:0.96}}
 };
 const preset=presets[els.preset.value];if(!preset)return;character.data.boneOverrides=character.data.boneOverrides||{};
 for(const [bone,values] of Object.entries(preset))character.data.boneOverrides[bone]={...(character.data.boneOverrides[bone]||{}),...values};
 saveState();syncLegacyCharacter();renderAll();toast('已应用体型预设；仅修改角色本地配置')
}
function addCurrentKey(){const motion=ensureEditableMotion();if(!motion||!selectedBoneId)return;const value=trackValue(motion,selectedBoneId,'rotationDeg',currentTime);upsertTrack(motion,selectedBoneId,'rotationDeg',currentTime,value);saveState();renderAll();toast('已为 '+selectedBoneId+' 添加关键帧')}
function setTime(value){const motion=currentPoseMotion();currentTime=Math.max(0,Math.min(motion.durationMs||1000,Number(value)||0));renderTimeline();drawPreview();renderInspector()}
function tick(ts){raf=0;if(!playing)return;if(!lastTick)lastTick=ts;const delta=Math.min(80,ts-lastTick);lastTick=ts;const motion=currentPoseMotion(),duration=motion.durationMs||1000;currentTime+=delta;if(currentTime>=duration){if(motion.loop)currentTime=currentTime%duration;else{currentTime=duration;playing=false}}renderTimeline();drawPreview();renderInspector();if(playing)raf=requestAnimationFrame(tick);else{lastTick=0;els.play.textContent='▶ 播放'}}
function togglePlayback(){const motion=currentPoseMotion();if(!motion)return;if(!playing&&currentTime>=motion.durationMs)currentTime=0;playing=!playing;lastTick=0;if(playing)raf=requestAnimationFrame(tick);renderTimeline()}
function pointerPosition(e){const r=els.canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*els.canvas.width/r.width,y:(e.clientY-r.top)*els.canvas.height/r.height}}
function nearestBone(screen){const result=drawPreview();let best=null,bestD=Infinity;for(const bone of getRig().bones){const p=result.fit.worldToScreen(result.pose.p[bone.id]),d=Math.hypot(p.x-screen.x,p.y-screen.y);if(d<bestD){bestD=d;best=bone.id}}return bestD<25?best:null}
function screenToWorld(screen,fit){return{x:(screen.x-els.canvas.width/2)/fit.scale+fit.cx,y:(screen.y-els.canvas.height/2)/fit.scale+fit.cy}}
function dragBoneTo(target){
 const rig=getRig(),bone=rig.bones.find(b=>b.id===dragging.boneId),motion=currentPoseMotion(),character=getCharacter();if(!bone)return;
 const pose=resolvePose(rig,motion,currentTime,character);
 if(!bone.parentId){if(activeTab==='characters'){editCharacterOverride('offsetX',target.x);editCharacterOverride('offsetY',target.y)}else{editMotionChannel('offsetX',target.x);editMotionChannel('offsetY',target.y)}return}
 const parent=pose.p[bone.parentId],angle=-pose.r[bone.parentId]*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle),dx=target.x-parent.x,dy=target.y-parent.y,local={x:dx*c-dy*s,y:dx*s+dy*c};
 const base=baseOffset(bone,character),over=character?.data?.boneOverrides?.[bone.id]||{},scale=Number(over.lengthScale)||1;
 if(activeTab==='characters'){editCharacterOverride('offsetX',local.x-base.x*scale);editCharacterOverride('offsetY',local.y-base.y*scale)}
 else{editMotionChannel('offsetX',local.x-base.x*scale-(Number(over.offsetX)||0));editMotionChannel('offsetY',local.y-base.y*scale-(Number(over.offsetY)||0))}
}
function importCharacter(file){
 if(!file)return;const reader=new FileReader();reader.onload=()=>{
  try{const raw=JSON.parse(String(reader.result)),x=raw.structuredContent||raw,data=x.data||x.character?.data,files=x.files||x.character?.files,rig=getRig();
   if(!data?.rig||data.rig.id!==rig.id||major(data.rig.version)!==major(rig.version))throw Error('角色 Rig 与当前选择的骨架不匹配');
   if(data.coordinateSpace!=='bone_local'||!Array.isArray(data.parts)||!files)throw Error('角色包结构不完整');
   const ids=new Set(rig.bones.map(b=>b.id));for(const part of data.parts)if(!ids.has(part.boneId)||typeof files[part.asset]!=='string')throw Error('部件绑定或 SVG 文件缺失：'+part.id);
   const bundle={format:'rpg-character-bundle-v1',serverAsset:x.serverAsset||{id:data.id,version:1,state:'local_import',name:data.name,rig_id:rig.id,rig_version:rig.version},rig:x.rig||rig,data,files,weaponMotions:Array.isArray(x.weaponMotions)?x.weaponMotions:[]};
   if(allCharacters().some(b=>b.data.id===data.id))throw Error('角色 ID 已存在');importedBundles.push(bundle);cameraCache=null;selectedCharacterId=data.id;activeTab='characters';syncLegacyCharacter();renderAll();toast('角色包导入成功')
  }catch(err){toast('导入失败：'+err.message)}
 };reader.readAsText(file)
}
function stripMeta(m){const data=clone(m);delete data._meta;return data}
function downloadJSON(name,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportCurrent(){
 const rig=getRig(),character=getCharacter();
 if(activeTab==='rig'){const data=clone(rig);data.assetType='rig_template';data.schemaVersion=data.schemaVersion||'1.0.0';downloadJSON(rig.id+'_rig.json',data);return}
 if(activeTab==='characters'){if(!character)return toast('没有选中的角色');downloadJSON(character.data.id+'_character_bundle.json',{format:'rpg-character-bundle-v1',serverAsset:character.serverAsset,rig,data:character.data,files:character.files,weaponMotions:character.weaponMotions||[]});return}
 const motion=getSelectedMotion();if(!motion)return toast('没有选中的动作');downloadJSON(motion.id+'_motion.json',stripMeta(motion))
}
function updateFromInspector(){
 const v=input=>Number(input.value);
 if(activeTab==='characters'){editCharacterOverride('rotationDeg',v(els.rotation));editCharacterOverride('offsetX',v(els.offsetX));editCharacterOverride('offsetY',v(els.offsetY));editCharacterOverride('lengthScale',v(els.lengthScale));editCharacterOverride('partScaleX',v(els.partScaleX));editCharacterOverride('partScaleY',v(els.partScaleY))}
 else if(activeTab==='rigMotions'||activeTab==='characterMotions'){editMotionChannel('rotationDeg',v(els.rotation));editMotionChannel('offsetX',v(els.offsetX));editMotionChannel('offsetY',v(els.offsetY))}
}
els.tabs.forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.assetTab)));
els.weaponSelect?.addEventListener('change',()=>{selectedWeaponId=els.weaponSelect.value||null;const list=getCharacterMotions(getCharacter());if(activeTab==='characterMotions'){const idle=list.find(m=>m.weaponId===selectedWeaponId&&m.motionRole==='idle')||list.find(m=>m.weaponId===selectedWeaponId);selectedMotionId=idle?.id||null}currentTime=0;playing=false;renderAll()});
els.boneSelect.addEventListener('change',()=>{selectedBoneId=els.boneSelect.value;renderInspector();drawPreview()});
for(const input of [els.rotation,els.offsetX,els.offsetY,els.lengthScale,els.partScaleX,els.partScaleY])input.addEventListener('change',updateFromInspector);
els.resetBone.addEventListener('click',resetSelectedBone);els.applyPreset.addEventListener('click',applyBodyPreset);els.export.addEventListener('click',exportCurrent);
els.legacyOpen.addEventListener('click',()=>{const m=getSelectedMotion();if(m&&window.LegacyPoseEditor?.openMotion(m.id))toast('已在下方打开人形高级动作编辑器')});
els.showBones.addEventListener('change',()=>{showBones=els.showBones.checked;drawPreview()});els.showLabels.addEventListener('change',()=>{showLabels=els.showLabels.checked;drawPreview()});
els.time.addEventListener('input',()=>setTime(els.time.value));els.play.addEventListener('click',togglePlayback);els.addKey.addEventListener('click',addCurrentKey);
els.importFile.addEventListener('change',e=>{importCharacter(e.target.files?.[0]);e.target.value=''});
els.canvas.addEventListener('pointerdown',e=>{const screen=pointerPosition(e),bone=nearestBone(screen);if(!bone){selectedBoneId=null;renderInspector();return}selectedBoneId=bone;renderInspector();drawPreview();if(activeTab==='characters'||activeTab==='rigMotions'||activeTab==='characterMotions'){const result=drawPreview();dragging={boneId:bone,fit:result.fit};els.canvas.setPointerCapture(e.pointerId)}});
els.canvas.addEventListener('pointermove',e=>{if(!dragging)return;const target=screenToWorld(pointerPosition(e),dragging.fit);dragBoneTo(target)});
function stopDrag(){if(!dragging)return;dragging=null;renderAll()}
els.canvas.addEventListener('pointerup',stopDrag);els.canvas.addEventListener('pointercancel',stopDrag);
activeRigId=rigRecords.find(r=>r.data.id==='humanoid_biped_3q_right')?.data.id||rigRecords[0].data.id;
selectedCharacterId=getCharacters(activeRigId).find(c=>c.data.id==='hunched_goblin_bentback')?.data.id||getCharacters(activeRigId)[0]?.data.id||null;selectedWeaponId=getWeapons(getCharacter())[0]?.id||null;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';selectedMotionId=getRigMotions(getRig())[0]?.id||null;
if(selectedCharacterId)syncLegacyCharacter();renderAll();
window.AssetWorkspace={selectRig,selectCharacter,refresh:renderAll,getActiveCharacter:getCharacter,getWeapons,getActiveWeapon:()=>getWeapons(getCharacter()).find(w=>w.id===selectedWeaponId)||null,getCharacterMotions};
})();