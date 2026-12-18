(async function(){
'use strict';
await (window.EDITOR_EXTRA_CHARACTER_BUNDLES_READY||Promise.resolve());
const C=window.EDITOR_ASSET_CATALOG;
if(!C||!Array.isArray(C.rigs))throw new Error('缺少服务器资产目录');
const clone=o=>JSON.parse(JSON.stringify(o));
const major=v=>{const m=String(v??'').match(/\d+/);return m?Number(m[0]):1};
function migratePartOverrides(data){
 window.WeaponTemplates.migrateBow(data);
 data.partOverrides=data.partOverrides||{};const legacy=data.boneOverrides||{};
 for(const part of data.parts||[]){const old=legacy[part.boneId];if(!old)continue;const current={...(data.partOverrides[part.id]||{})};
  if(current.scaleX==null&&old.partScaleX!=null&&Number.isFinite(Number(old.partScaleX)))current.scaleX=Number(old.partScaleX);
  if(current.scaleY==null&&old.partScaleY!=null&&Number.isFinite(Number(old.partScaleY)))current.scaleY=Number(old.partScaleY);
  if(Object.keys(current).length)data.partOverrides[part.id]=current;
 }
 for(const old of Object.values(legacy)){delete old.partScaleX;delete old.partScaleY}
}
const rigRecords=C.rigs,rigMap=new Map(rigRecords.map(r=>[r.data.id,r]));
const approvedMotionRecords=C.motions||[],approvedMotionIds=new Set(approvedMotionRecords.map(m=>m.data.id));
const serverBundles=window.EDITOR_CHARACTER_BUNDLES||[],importedBundles=[];
for(const bundle of serverBundles){const extras=window.EDITOR_LOCAL_CHARACTER_MOTIONS?.[bundle.data?.id]||[],known=new Set((bundle.weaponMotions||[]).map(m=>m.id));bundle.weaponMotions=[...(bundle.weaponMotions||[]),...extras.filter(m=>!known.has(m.id))]}
let localDrafts=[];
const characterBindPoseBase={};
for(const bundle of serverBundles){const id=bundle.data?.id;if(!id)continue;characterBindPoseBase[id]=clone(bundle.data.bindPose||{});migratePartOverrides(bundle.data)}
const rigEdits={};
let hasUnsavedChanges=false;
let activeRigId='humanoid_biped_3q_right',activeTab='rig',characterSubtab='profile',selectedCharacterId=null,selectedWeaponId=null,selectedMotionId=null,selectedRigMotionId=null,selectedBoneId=null,currentTime=0,playing=false,raf=0,lastTick=0,dragging=null,showBones=true,showLabels=false,cameraCache=null;
const undoStack=[],redoStack=[];
const $=id=>document.getElementById(id);
const els={rigList:$('assetRigList'),rigTitle:$('assetRigTitle'),rigSubtitle:$('assetRigSubtitle'),rigMeta:$('assetRigMeta'),tabs:Array.from(document.querySelectorAll('[data-asset-tab]')),characterSubtabs:$('assetCharacterSubtabs'),characterSubtabButtons:Array.from(document.querySelectorAll('[data-character-subtab]')),characterMotionBar:$('assetCharacterMotionBar'),profileGestureRow:$('assetProfileGestureRow'),characterMotionList:$('assetCharacterMotionList'),deriveMotionSelect:$('assetDeriveMotionSelect'),createCharacterMotion:$('assetCreateCharacterMotion'),exportCharacterBundle:$('assetExportCharacterBundle'),motionTools:$('assetMotionTools'),motionDragMode:$('assetMotionDragMode'),groundLock:$('assetGroundLock'),prevKey:$('assetPrevKey'),nextKey:$('assetNextKey'),removeKey:$('assetRemoveKey'),undo:$('assetUndo'),redo:$('assetRedo'),resetMotion:$('assetResetMotion'),keyframes:$('assetKeyframes'),listHeading:$('assetListHeading'),items:$('assetItems'),actions:$('assetListActions'),previewName:$('assetPreviewName'),previewBadge:$('assetPreviewBadge'),canvas:$('assetCanvas'),showBones:$('assetShowBones'),showLabels:$('assetShowLabels'),weaponControl:$('assetWeaponControl'),weaponSelect:$('assetWeaponSelect'),timeline:$('assetTimeline'),play:$('assetPlay'),time:$('assetTime'),timeLabel:$('assetTimeLabel'),addKey:$('assetAddKey'),inspectorTitle:$('assetInspectorTitle'),boneSelect:$('assetBoneSelect'),boneInfo:$('assetBoneInfo'),hierarchyControls:$('assetHierarchyControls'),parentSelect:$('assetBoneParent'),applyParent:$('assetApplyParent'),rotation:$('assetBoneRotation'),offsetX:$('assetBoneOffsetX'),offsetY:$('assetBoneOffsetY'),lengthScale:$('assetBoneLengthScale'),partControls:$('assetPartControls'),partName:$('assetPartName'),partRotation:$('assetPartRotation'),partOffsetX:$('assetPartOffsetX'),partOffsetY:$('assetPartOffsetY'),partScaleX:$('assetPartScaleX'),partScaleY:$('assetPartScaleY'),partDragModeProfile:$('assetPartDragModeProfile'),partDragModeMotion:$('assetPartDragModeMotion'),resetPart:$('assetResetPart'),resetBone:$('assetResetBone'),preset:$('assetBodyPreset'),applyPreset:$('assetApplyPreset'),export:$('assetExport'),gripLockControl:$('assetGripLockControl'),gripLock:$('assetGripLock'),haftSlideControl:$('assetHaftSlideControl'),haftSlide:$('assetHaftSlide'),haftSlideValue:$('assetHaftSlideValue'),secondaryGripSlideControl:$('assetSecondaryGripSlideControl'),secondaryGripSlide:$('assetSecondaryGripSlide'),secondaryGripSlideValue:$('assetSecondaryGripSlideValue'),importFile:$('assetCharacterImport'),status:$('assetWorkspaceStatus')};
els.partDragModeProfile.addEventListener('change',()=>{els.partDragModeMotion.value=els.partDragModeProfile.value});
els.partDragModeMotion.addEventListener('change',()=>{els.partDragModeProfile.value=els.partDragModeMotion.value});
function toast(message){const el=$('toast');if(!el)return;el.textContent=message;el.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.display='none',3200)}
function allCharacters(){return [...serverBundles,...importedBundles]}
function markChanged(){cameraCache=null;hasUnsavedChanges=true}
function getRig(){return rigEdits[activeRigId]||rigMap.get(activeRigId)?.data||rigRecords[0].data}
function ensureRigEdit(){if(!rigEdits[activeRigId])rigEdits[activeRigId]=clone(rigMap.get(activeRigId).data);return rigEdits[activeRigId]}
function getCharacters(rigId){return allCharacters().filter(b=>b.data?.rig?.id===rigId&&major(b.data.rig.version)===major(rigMap.get(rigId)?.data.version))}
function getCharacter(){return getCharacters(activeRigId).find(b=>b.data.id===selectedCharacterId)||null}
function getWeapons(character){return Array.isArray(character?.data?.weapons)?character.data.weapons:[]}
function getRigVersion(rig){return major(rig.version)}
function jointLabel(id){
 const side=id?.endsWith('_l')?'左':id?.endsWith('_r')?'右':'',key=String(id||'').replace(/_[lr]$/,'');
 const names={root:'根节点',pelvis:'骨盆',spine_lower:'下躯干',chest:'胸部',neck:'颈部',head:'头部',shoulder:'肩关节',upper_arm:'上臂根关节',forearm:'肘关节 / 前臂起点',wrist:'腕关节',hand:'手掌根部',thigh:'髋关节',shin:'膝关节',foot:'踝关节',toe:'脚尖'};
 return side+(names[key]||key);
}
function descendantIds(rig,boneId){const result=new Set();function visit(id){for(const child of rig.bones.filter(b=>b.parentId===id)){if(result.has(child.id))continue;result.add(child.id);visit(child.id)}}visit(boneId);return result}
function reparentBone(boneId,newParentId){
 const rig=getRig(),bone=rig.bones.find(b=>b.id===boneId),parent=rig.bones.find(b=>b.id===newParentId),root=rig.bones.find(b=>b.parentId==null);
 if(!bone||!parent)return false;if(bone.id===root?.id){toast('根骨骼不能设置父级');return false}
 if(bone.id===newParentId||descendantIds(rig,boneId).has(newParentId)){toast('不能把骨骼挂到自己或自己的子骨骼下面');return false}
 if(bone.parentId===newParentId)return true;
 const rest={id:'__hierarchy_rest__',durationMs:0,loop:false,tracks:[]},characters=getCharacters(activeRigId),rigPose=resolvePose(rig,rest,0,null),characterPoses=characters.map(character=>({character,pose:resolvePose(rig,rest,0,character)}));
 function localOffset(pose){const child=pose.p[boneId],target=pose.p[newParentId],a=-(pose.r[newParentId]||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=child.x-target.x,dy=child.y-target.y;return{x:dx*c-dy*s,y:dx*s+dy*c}}
 const rigLocal=localOffset(rigPose),newLocalRotation=(rigPose.r[boneId]||0)-(rigPose.r[newParentId]||0),edited=ensureRigEdit(),moved=edited.bones.find(b=>b.id===boneId);
 moved.parentId=newParentId;moved.bindOffset={x:rigLocal.x,y:rigLocal.y};moved.defaultRotationDeg=newLocalRotation;
 for(const item of characterPoses){const character=item.character,pose=item.pose,local=localOffset(pose),override=character.data.boneOverrides?.[boneId]||{},scale=Number.isFinite(Number(override.lengthScale))&&Number(override.lengthScale)>0?Number(override.lengthScale):1,bind=character.data.bindPose?.[boneId]||{},offsetX=Number(override.offsetX)||0,offsetY=Number(override.offsetY)||0;character.data.bindPose=character.data.bindPose||{};character.data.bindPose[boneId]={...bind,restOffset:[(local.x-offsetX)/scale,(local.y-offsetY)/scale],rotationDeg:(pose.r[boneId]||0)-(pose.r[newParentId]||0)-moved.defaultRotationDeg-(Number(override.rotationDeg)||0)}}
 selectedBoneId=boneId;markChanged();renderAll();toast('已调整父子层级，并保持现有骨骼世界位置');return true
}
function resetRigHierarchy(){if(!rigEdits[activeRigId])return toast('当前骨架没有本地层级修改');delete rigEdits[activeRigId];for(const character of getCharacters(activeRigId)){const base=characterBindPoseBase[character.data.id];if(base)character.data.bindPose=clone(base)}markChanged();renderAll();toast('已恢复服务器原始骨架层级')}
function clearCharacterAdjustments(){const character=getCharacter();if(!character)return toast('请先选择角色');pushHistory();character.data.boneOverrides={};character.data.partOverrides={};markChanged();renderAll();toast('已清除该角色全部关节及 SVG 部件微调')}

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
function matchesWeapon(m,weaponId){
 const required=m.attackMethod==='unarmed'?'':m.weaponId||'';
 return required===(weaponId||'');
}
function matchesSelectedWeapon(m){return matchesWeapon(m,selectedWeaponId)}
function weaponLabel(){return getWeapons(getCharacter()).find(w=>w.id===selectedWeaponId)?.name||'空手'}
function preferredMotion(list){
 return list.slice().reverse().find(m=>isIdleClip(m)&&meta(m).state==='local_draft')||list.find(isIdleClip)||list[0];
}
function isIdleClip(m){return m.motionRole==='idle'||m.id==='human_combat_idle_v1'||m.name==='战斗待机'}
function meta(m){return m?m._meta||{state:'local_preview',scope:'rig'}:{}}
function stateLabel(m){const s=meta(m).state;return s==='approved'?'已批准':s==='local_draft'?'本地草稿':'本地预览'}
function isCharacterMotionMode(){return activeTab==='characters'&&characterSubtab==='motions'}
function isMotionMode(){return activeTab==='rigMotions'||isCharacterMotionMode()}
function getSelectedMotion(){
 const list=getCurrentList(),base=list.find(m=>m.id===selectedMotionId)||list[0]||null;
 return activeTab==='rigMotions'?layered(base,list):base;
}
function previewMotion(){
 if(activeTab==='rigMotions'){
  const selected=getSelectedMotion();
  return selected?equippedPreview(selected):null;
 }
 if(isCharacterMotionMode())return getSelectedMotion();if(activeTab==='characters'){const list=getCharacterMotions(getCharacter()).filter(matchesSelectedWeapon);return preferredMotion(list)||null}const list=getRigMotions(getRig());return list.find(m=>m.id===selectedMotionId)||list[0]||null}
function addRow(parent,title,detail,badge,active,onClick){
 const b=document.createElement('button');b.type='button';b.className='asset-row'+(active?' active':'');
 const main=document.createElement('span');main.className='asset-row-main';const name=document.createElement('strong');name.textContent=title;
 const sub=document.createElement('small');sub.textContent=detail||'';main.append(name,sub);
 const tag=document.createElement('em');tag.textContent=badge||'';b.append(main,tag);b.addEventListener('click',onClick);parent.appendChild(b)
}
function renderRigList(){
 els.rigList.replaceChildren();
 for(const record of rigRecords){const rig=rigEdits[record.data.id]||record.data,chars=getCharacters(rig.id),count=getRigMotions(rig).length;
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
function selectRig(id){
 if(!rigMap.has(id))return;activeRigId=id;const rig=getRig(),chars=getCharacters(id);
 selectedCharacterId=chars.find(c=>c.data.id==='hunched_goblin_bentback')?.data.id||chars[0]?.data.id||null;
 selectedWeaponId=getWeapons(getCharacter())[0]?.id||null;selectedBoneId=rig.bones.find(b=>b.id!=='root')?.id||'root';
 selectedRigMotionId=preferredMotion(getRigMotions(rig))?.id||null;selectedMotionId=selectedRigMotionId;activeTab='rig';characterSubtab='profile';currentTime=0;playing=false;undoStack.length=0;redoStack.length=0;renderAll()
}
function setTab(tab){
 if(!['rig','rigMotions','characters'].includes(tab))return;
 activeTab=tab;playing=false;currentTime=0;const rig=getRig(),chars=getCharacters(activeRigId);
 if(tab==='characters'&&!getCharacter())selectedCharacterId=chars[0]?.data.id||null;
 if(tab==='characters'){characterSubtab='profile';const ws=getWeapons(getCharacter());if(selectedWeaponId!==''&&!ws.some(w=>w.id===selectedWeaponId))selectedWeaponId=ws[0]?.id||null}
 if(tab==='rigMotions'){selectedMotionId=selectedRigMotionId||getRigMotions(rig)[0]?.id||null;selectedRigMotionId=selectedMotionId}
 if(tab==='characters')syncLegacyCharacter();renderAll()
}
function setCharacterSubtab(tab){
 if(!['profile','motions'].includes(tab)||!getCharacter())return;
 characterSubtab=tab;playing=false;currentTime=0;
 if(tab==='motions'){const list=getCharacterMotions(getCharacter()).filter(matchesSelectedWeapon),idle=preferredMotion(list);selectedMotionId=idle?.id||null;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root'}
 renderAll()
}
function syncLegacyCharacter(){}
function selectCharacter(id){
 if(!getCharacters(activeRigId).some(c=>c.data.id===id))return;
 selectedCharacterId=id;selectedWeaponId=getWeapons(getCharacter())[0]?.id||null;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';
 characterSubtab='profile';const list=getCharacterMotions(getCharacter()).filter(matchesSelectedWeapon);selectedMotionId=list.find(m=>m.motionRole==='idle')?.id||list[0]?.id||null;
 undoStack.length=0;redoStack.length=0;renderAll()
}
function selectMotion(id){
 const m=getCurrentList().find(x=>x.id===id);if(!m)return;
 selectedMotionId=id;if(!isCharacterMotionMode())selectedRigMotionId=id;
 currentTime=0;playing=false;renderAll()
}
function renderTabs(){for(const b of els.tabs)b.classList.toggle('active',b.dataset.assetTab===activeTab)}
function renderCharacterSubtabs(){
 els.characterSubtabs.hidden=activeTab!=='characters'||!getCharacter();
 for(const b of els.characterSubtabButtons)b.classList.toggle('active',b.dataset.characterSubtab===characterSubtab)
}
function renderCharacterMotionPicker(){
 const visible=isCharacterMotionMode(),character=getCharacter();els.characterMotionBar.hidden=!visible;els.motionTools.hidden=!visible;els.profileGestureRow.hidden=visible;
 if(!visible)return;
 const list=getCharacterMotions(character).filter(matchesSelectedWeapon);
 if(!list.some(m=>m.id===selectedMotionId))selectedMotionId=list.find(m=>m.motionRole==='idle')?.id||list[0]?.id||null;
 els.characterMotionList.replaceChildren();
 for(const motion of list){
  const b=document.createElement('button');b.type='button';b.className='asset-motion-card'+(motion.id===selectedMotionId?' active':'');
  const name=document.createElement('strong');name.textContent=motion.name;
  const metaLine=document.createElement('small');metaLine.textContent=motion.id+' · '+stateLabel(motion)+' · '+((motion.durationMs||0)/1000).toFixed(2)+' s';
  b.append(name,metaLine);b.addEventListener('click',()=>selectMotion(motion.id));els.characterMotionList.appendChild(b)
 }
 if(!list.length){const empty=document.createElement('span');empty.className='asset-empty-note';empty.textContent='当前武器暂无动作，可在下方复用通用动作。';els.characterMotionList.appendChild(empty)}
 const generic=getRigMotions(getRig()).slice().sort((a,b)=>Number(isIdleClip(b))-Number(isIdleClip(a)));els.deriveMotionSelect.replaceChildren();
 els.createCharacterMotion.textContent='适配到'+weaponLabel()+'并编辑';
 $('assetPreviewGeneric').disabled=!generic.length;
 for(const motion of generic){const option=document.createElement('option');option.value=motion.id;option.textContent=motion.name+' · '+stateLabel(motion);els.deriveMotionSelect.appendChild(option)}
 if(!generic.some(m=>m.id===selectedRigMotionId))selectedRigMotionId=generic[0]?.id||null;
 if(selectedRigMotionId)els.deriveMotionSelect.value=selectedRigMotionId;
 els.createCharacterMotion.disabled=!character||!generic.length;els.exportCharacterBundle.disabled=!character
}
function renderBoneTree(rig){
 const root=rig.bones.find(b=>b.parentId==null);if(!root){const empty=document.createElement('p');empty.className='asset-empty';empty.textContent='骨架缺少根节点';els.items.appendChild(empty);return}
 function appendNode(bone,depth){
  const row=document.createElement('button');row.type='button';row.className='asset-tree-node'+(selectedBoneId===bone.id?' active':'');row.style.paddingLeft=(9+depth*15)+'px';row.draggable=bone.id!==root.id;row.title=bone.id===root.id?'根骨骼':'拖动到其他节点上，将 '+bone.id+' 设为其子骨骼';
  const label=document.createElement('span');label.className='asset-tree-label';label.textContent=bone.id;const meta=document.createElement('small');meta.textContent=bone.id===root.id?'ROOT':bone.role;row.append(label,meta);
  row.addEventListener('click',()=>{selectedBoneId=bone.id;renderAll()});
  row.addEventListener('dragstart',e=>{if(bone.id===root.id){e.preventDefault();return}treeDraggingBoneId=bone.id;if(e.dataTransfer){e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',bone.id)}});
  row.addEventListener('dragend',()=>{treeDraggingBoneId=null;row.classList.remove('drop-target')});
  row.addEventListener('dragover',e=>{e.preventDefault();row.classList.add('drop-target');if(e.dataTransfer)e.dataTransfer.dropEffect='move'});
  row.addEventListener('dragleave',()=>row.classList.remove('drop-target'));
  row.addEventListener('drop',e=>{e.preventDefault();e.stopPropagation();row.classList.remove('drop-target');const source=e.dataTransfer?.getData('text/plain')||treeDraggingBoneId;if(source)reparentBone(source,bone.id);treeDraggingBoneId=null});
  els.items.appendChild(row);for(const child of rig.bones.filter(b=>b.parentId===bone.id))appendNode(child,depth+1)
 }
 appendNode(root,0)
}
let treeDraggingBoneId=null;
function renderList(){
 const rig=getRig();els.items.replaceChildren();els.actions.replaceChildren();
 if(activeTab==='rig'){
  els.listHeading.textContent='骨骼层级 · '+rig.bones.length+'（拖拽节点可改父级）';renderBoneTree(rig);
  const note=document.createElement('p');note.className='asset-empty-note';note.textContent='拖动节点到另一节点上可将其设为子骨骼；也可在右侧选择父骨骼。修改仅保存在本次会话。';els.actions.appendChild(note);
  const reset=document.createElement('button');reset.className='sm';reset.textContent='恢复官方层级';reset.disabled=!rigEdits[activeRigId];reset.onclick=resetRigHierarchy;els.actions.appendChild(reset)
 }else if(activeTab==='rigMotions'){
  const list=getRigMotions(rig);els.listHeading.textContent='通用动作 · '+list.length;
  for(const m of list)addRow(els.items,m.name,m.id,stateLabel(m),m.id===selectedMotionId,()=>selectMotion(m.id));
  const create=document.createElement('button');create.className='primary';create.textContent='＋ 创建通用动作草稿';create.onclick=createRigMotion;els.actions.appendChild(create)
 }else if(activeTab==='characters'){
  const list=getCharacters(activeRigId);els.listHeading.textContent='关联角色 · '+list.length;
  for(const b of list)addRow(els.items,b.data.name,b.data.id,'v'+(b.serverAsset?.version||1),b.data.id===selectedCharacterId,()=>selectCharacter(b.data.id));
  if(!list.length){const empty=document.createElement('p');empty.className='asset-empty';empty.textContent='该通用骨架下还没有角色。可以导入绑定此 Rig 的角色包。';els.items.appendChild(empty)}
  const reset=document.createElement('button');reset.className='sm';reset.textContent='清除全部角色微调';reset.disabled=!getCharacter()||(!Object.keys(getCharacter().data.boneOverrides||{}).length&&!Object.keys(getCharacter().data.partOverrides||{}).length);reset.onclick=clearCharacterAdjustments;els.actions.appendChild(reset);
  const exportBundle=document.createElement('button');exportBundle.className='sm';exportBundle.textContent='导出当前角色包';exportBundle.disabled=!getCharacter();exportBundle.onclick=exportCharacterBundle;els.actions.appendChild(exportBundle);
  const importButton=document.createElement('button');importButton.className='primary';importButton.textContent='＋ 导入角色包 JSON';importButton.onclick=()=>els.importFile.click();els.actions.appendChild(importButton)
 }
}
const humanDisplay={"pelvis":{"rotationDeg":0},"spine_lower":{"rotationDeg":0},"chest":{"rotationDeg":1},"head":{"rotationDeg":-2},"upper_arm_l":{"rotationDeg":25.76},"forearm_l":{"rotationDeg":-27},"wrist_l":{"rotationDeg":6},"upper_arm_r":{"rotationDeg":-16.74},"forearm_r":{"rotationDeg":-43},"wrist_r":{"rotationDeg":4},"thigh_l":{"rotationDeg":8},"thigh_r":{"rotationDeg":-9},"shoulder_r":{"rotationDeg":35},"shoulder_l":{"rotationDeg":-35}};
function displayFor(rig){return rig.displayPose??((rig.baseRig?.id??rig.id)==='humanoid_biped_3q_right'?humanDisplay:null)}
const poseBar=document.createElement('div');
poseBar.className='asset-motion-tools';
const poseChoice=document.createElement('select');
poseChoice.setAttribute('aria-label','静态预览姿态');
poseChoice.add(new Option('展示姿态','display'));
poseChoice.add(new Option('绑定姿态','bind'));
poseChoice.add(new Option('原待机预览','idle'));
poseChoice.onchange=()=>{playing=false;currentTime=0;cameraCache=null;renderAll()};
const capture=document.createElement('button');
capture.className='sm';capture.textContent='设为骨架展示姿态';
capture.title='仅保存当前帧的关节旋转和位移，不包含角色外观修正。请在骨架页导出 Rig JSON。';
capture.onclick=()=>{
 const m=getSelectedMotion();if(!m)return;
 if(m.tracks.some(t=>['scaleX','scaleY'].includes(t.channel)))return toast('展示姿态仅支持旋转与位移，请选择无缩放的动作');
 playing=false;
 const pose={};
 for(const b of getRig().bones){
  const row={};
  for(const k of ['rotationDeg','offsetX','offsetY']){
   const v=trackValue(m,b.id,k,currentTime);
   if(v)row[k]=+v.toFixed(4);
  }
  if(Object.keys(row).length)pose[b.id]=row;
 }
 pushHistory();ensureRigEdit().displayPose=pose;poseChoice.value='display';markChanged();renderAll();
 toast('已设为展示姿态 · 在骨架页导出 Rig JSON 后保留');
};
const hint=document.createElement('span');
function shapedBones(rig,skin){
 return rig.bones.map(b=>{
  const bind=skin?.bindPose?.[b.id],o=skin?.boneOverrides?.[b.id]||{};
  const [u,v]=bind?.restOffset??[b.bindOffset?.x,b.bindOffset?.y];
  const x=u*(o.lengthScale??1)+(o.offsetX??0),y=v*(o.lengthScale??1)+(o.offsetY??0);
  if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('缺少有效关节坐标 '+b.id);
  return {...b,bindOffset:{x,y},defaultRotationDeg:(b.defaultRotationDeg??0)+(bind?.rotationDeg??0)+(o.rotationDeg??0)};
 });
}
function extractVariant(rig,skin,id,name){
 if(!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,119}$/.test(id)||[rig.id,rig.baseRig?.id].includes(id))throw Error('请输入独立的变体 ID');
 const baseRig=rig.baseRig??{id:rig.id,version:skin.rig.version};
 const variant={...rig,id,name,version:'1.0.0',baseRig,bones:shapedBones(rig,skin)};
 const display=displayFor(rig);
 if(display)variant.displayPose=display;
 return variant;
}
function adaptClip(motion,source,target,skin,gain=1){
 const from=new Map(source.bones.map(b=>[b.id,b.bindOffset]));
 const to=shapedBones(target,skin);
 const length=(o)=>Math.hypot(o?.x||0,o?.y||0);
 const factors=new Map(to.map(b=>{
  const rest=length(from.get(b.id));
  return [b.id,rest?length(b.bindOffset)/rest:1];
 }));
 const clip=structuredClone(motion);
 for(const t of clip.tracks){
  // For a rotation, the outgoing segment determines the end point's arc.
  const children=to.filter(b=>b.parentId===t.boneId);
  const factor=children.length===1?factors.get(children[0].id):1;
  const weight=t.channel==='rotationDeg'?gain*Math.min(1.25,Math.max(.65,1/(factor||1))):
    ['translateX','translateY','offsetX','offsetY'].includes(t.channel)?factors.get(t.boneId)??1:1;
  for(const k of t.keyframes)k.value=+(k.value*weight).toFixed(5);
 }
 return clip;
}
const variantButton=document.createElement('button'),fitButton=document.createElement('button');
variantButton.className=fitButton.className='sm';
variantButton.textContent='提取骨架变体';
variantButton.title='将角色的骨长、偏移及基础旋转合并到独立 Rig JSON，不改动当前角色';
variantButton.onclick=()=>{
 const skin=getCharacter()?.data;if(!skin)return;
 const id=prompt('输入新变体 ID',skin.id+'_body');if(!id)return;
 try{downloadJSON(id+'_rig.json',extractVariant(getRig(),skin,id,skin.name+' · 体型'))}catch(e){toast(e.message)}
};
fitButton.textContent='适配为角色动作';
fitButton.title='按当前体型调整摆幅并创建可撤销的角色动作副本';
fitButton.onclick=()=>createCharacterMotion(getSelectedMotion());








poseBar.append(poseChoice,capture,variantButton,fitButton,hint);els.motionTools.before(poseBar);
const layers=window.MotionLayers;
let upperChoice='auto';
const layerBar=document.createElement('label'),upperPicker=document.createElement('select'),lowerTitle=document.createElement('span');
upperPicker.setAttribute('aria-label','通用动作上身');
layerBar.append(lowerTitle,upperPicker);
poseBar.append(layerBar);
upperPicker.onchange=()=>{
 upperChoice=upperPicker.value;playing=false;cameraCache=null;renderAll();
};
function selectedGear(){
 return getWeapons(getCharacter()).find(w=>w.id===selectedWeaponId);
}
function equippedPreview(clip){
 const gear=selectedGear();
 return layers.equip(layers.retargetUpper(clip,getCharacter()?.data,gear),gear);
}
function layered(base,clips,choice=upperChoice){
 if(!base)return null;
 return layers.compose(getRig(),base,layers.choose(base,clips,selectedGear(),choice));
}
function renderLayers(){
 layerBar.hidden=activeTab!=='rigMotions'||getRig().id!=='humanoid_biped_3q_right';
 if(layerBar.hidden){upperChoice='auto';return}
 const clips=getRigMotions(getRig()),base=clips.find(m=>m.id===selectedMotionId)||clips[0];
 if(!base){layerBar.hidden=true;return}
 if(!['auto','original'].includes(upperChoice)&&!clips.some(m=>m.id===upperChoice))upperChoice='auto';
 lowerTitle.textContent='下身 · '+base.name+'　上身 ';
 const auto=layers.choose(base,clips,selectedGear());
 upperPicker.replaceChildren(new Option('自动 · '+auto.name,'auto'),new Option('原动作','original'));
 for(const m of clips)upperPicker.add(new Option(m.name,m.id));
 upperPicker.value=upperChoice;
}
function currentPoseMotion(){
 if(!isMotionMode()&&poseChoice.value!=='idle'){
  const pose=poseChoice.value==='display'?displayFor(getRig()):null;
  const tracks=Object.entries(pose||{}).flatMap(([boneId,row])=>Object.entries(row).map(([channel,value])=>({boneId,channel,keyframes:[{timeMs:0,value}]})));
  return {id:'display_pose',durationMs:1000,tracks};
 }
return previewMotion()||{id:'rest_pose',durationMs:1000,loop:true,tracks:[]}}
function trackValue(motion,boneId,channel,time){
 const track=motion?.tracks?.find(t=>t.boneId===boneId&&(t.channel===channel||t.channel===({offsetX:'translateX',offsetY:'translateY'})[channel])),keys=track?.keyframes||[];if(!keys.length)return 0;
 const sorted=keys.slice().sort((a,b)=>a.timeMs-b.timeMs);if(time<=sorted[0].timeMs)return sorted[0].value;
 for(let i=0;i<sorted.length-1;i++){const a=sorted[i],b=sorted[i+1];if(time<=b.timeMs){const f=(time-a.timeMs)/Math.max(1,b.timeMs-a.timeMs),s=track.interpolation==="step"?(f===1?1:0):track.interpolation==="linear"?f:track.interpolation==="easeInOut"?(f<.5?2*f*f:1-(-2*f+2)**2/2):f*f*(3-2*f);return a.value+(b.value-a.value)*s}}
 return sorted[sorted.length-1].value
}
function baseOffset(bone,character){const bind=character?.data?.bindPose?.[bone.id];if(Array.isArray(bind?.restOffset))return{x:Number(bind.restOffset[0])||0,y:Number(bind.restOffset[1])||0};return bone.bindOffset||{x:0,y:0}}
function resolvePose(rig,motion,time,character,applyGroundLock=true,applyGripConstraints=true){
 const p={},r={},overrides=character?.data?.boneOverrides||{},bindPose=character?.data?.bindPose||{};
 function calc(id){if(p[id])return;const bone=rig.bones.find(b=>b.id===id);if(!bone)return;
  const bind=bindPose[id]||{},override=overrides[id]||{},base=baseOffset(bone,character),scale=Number.isFinite(Number(override.lengthScale))&&Number(override.lengthScale)>0?Number(override.lengthScale):1;
  const x=base.x*scale+(Number(override.offsetX)||0)+trackValue(motion,id,'offsetX',time),y=base.y*scale+(Number(override.offsetY)||0)+trackValue(motion,id,'offsetY',time);
  const local=(Number(bone.defaultRotationDeg)||0)+(Number(bind.rotationDeg)||0)+(Number(override.rotationDeg)||0)+trackValue(motion,id,'rotationDeg',time);
  if(!bone.parentId){p[id]={x,y};r[id]=local;return}calc(bone.parentId);const parent=p[bone.parentId],a=r[bone.parentId]*Math.PI/180,c=Math.cos(a),s=Math.sin(a);p[id]={x:parent.x+x*c-y*s,y:parent.y+x*s+y*c};r[id]=r[bone.parentId]+local;
 }
 for(const b of rig.bones)calc(b.id);
 const pose={p,r,groundOffsetY:0,timeMs:time};
 if(applyGripConstraints&&character&&window.EDITOR_WEAPON_GRIP){
  const grip=window.EDITOR_WEAPON_GRIP.applyPose(rig,pose,motion,time,character,selectedWeaponId,window.RPGCharacterRenderer,{baseOffset,trackValue,allowedAngle});
  if(grip)pose.gripConstraint=grip;
 }
 if(applyGroundLock&&els.groundLock?.checked&&!motion?.allowAirborne){
  const contacts=(rig.floor?.contactBones||['foot_l','toe_l','foot_r','toe_r']).filter(id=>p[id]);
  const lowest=contacts.length?Math.max(...contacts.map(id=>p[id].y)):Math.max(...Object.values(p).map(point=>point.y));
  if(Number.isFinite(lowest)){pose.groundOffsetY=(rig.floor?.y??0)-lowest;for(const point of Object.values(p))point.y+=pose.groundOffsetY}
 }
 if(pose.gripConstraint&&pose.groundOffsetY){pose.gripConstraint.target.y+=pose.groundOffsetY;if(pose.gripConstraint.actual)pose.gripConstraint.actual.y+=pose.groundOffsetY}
 return pose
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
 const clips=getRigMotions(rig);
 const motions=[...clips.map(m=>equippedPreview(layered(m,clips,activeTab==='rigMotions'?upperChoice:'auto'))),...getCharacterMotions(character).filter(m=>matchesWeapon(m,weaponId))];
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
    const local=partLocalBounds(part,character),override=character.data.boneOverrides?.[part.boneId]||{},partOverride=character.data.partOverrides?.[part.id]||{},weapon=part.weaponId?(character.data.weapons||[]).find(w=>w.id===part.weaponId):null,o=weapon?.offset||{};
    const sx=weapon?(Number.isFinite(Number(o.scaleX))?Number(o.scaleX):1):(Number.isFinite(Number(partOverride.scaleX))?Number(partOverride.scaleX):(Number.isFinite(Number(override.partScaleX))?Number(override.partScaleX):1));
    const sy=weapon?(Number.isFinite(Number(o.scaleY))?Number(o.scaleY):1):(Number.isFinite(Number(partOverride.scaleY))?Number(partOverride.scaleY):(Number.isFinite(Number(override.partScaleY))?Number(override.partScaleY):1));
    const baseAngle=(pose.r[part.boneId]||0)*Math.PI/180,c0=Math.cos(baseAngle),s0=Math.sin(baseAngle),offX=(Number(o.x)||0)+(Number(partOverride.offsetX)||0),offY=(Number(o.y)||0)+(Number(partOverride.offsetY)||0),px=pivot.x+offX*c0-offY*s0,py=pivot.y+offX*s0+offY*c0,angle=baseAngle+(Number(partOverride.rotationDeg)||0)*Math.PI/180+(Number(o.rotationDeg)||0)*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
    const frame=weapon?.grip&&window.RPGCharacterRenderer?.getWeaponGripFrame(pose,character,motion,weaponId,part);
    for(const x of [local.x,local.x+local.width])for(const y of [local.y,local.y+local.height]){
     if(frame){const q=frame.pointToWorld({x,y});include(q.x,q.y);continue}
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
 const canvas=els.canvas,ctx=canvas.getContext('2d'),rig=getRig(),character=(activeTab==='characters'||activeTab==='rigMotions')?getCharacter():null,weapons=getWeapons(character);
 if(els.weaponControl&&els.weaponSelect){
  els.weaponControl.hidden=!(character&&weapons.length);
  if(weapons.length){
   if(selectedWeaponId!==''&&!weapons.some(w=>w.id===selectedWeaponId))selectedWeaponId=weapons[0].id;
   els.weaponSelect.replaceChildren();
   const noWeapon=document.createElement('option');noWeapon.value='';noWeapon.textContent='空手';els.weaponSelect.appendChild(noWeapon);
   for(const w of weapons){const option=document.createElement('option');option.value=w.id;option.textContent=w.name;els.weaponSelect.appendChild(option)}
   els.weaponSelect.value=selectedWeaponId;
  }
 }
 const motion=currentPoseMotion(),pose=resolvePose(rig,motion,currentTime,character),fit=fitPose(rig,character,canvas,selectedWeaponId),wp=fit.worldToScreen;
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#f9fbfe';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#edf1f6';ctx.lineWidth=1;
 for(let x=0;x<canvas.width;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke()}
 for(let y=0;y<canvas.height;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke()}
 if(character&&window.RPGCharacterRenderer)window.RPGCharacterRenderer.draw(ctx,pose,canvas,character,motion,fit.scale,wp,null,selectedWeaponId);
 if(showBones||!character){ctx.save();ctx.lineCap='round';
  for(const bone of rig.bones){if(!bone.parentId)continue;const a=wp(pose.p[bone.parentId]),b=wp(pose.p[bone.id]);ctx.strokeStyle='#7890ad';ctx.lineWidth=bone.id===selectedBoneId?5:3;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  for(const bone of rig.bones){const p=wp(pose.p[bone.id]),active=bone.id===selectedBoneId;ctx.beginPath();ctx.arc(p.x,p.y,active?7:4,0,Math.PI*2);ctx.fillStyle=active?'#286bd2':'#f0c66f';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.stroke();if(showLabels){ctx.fillStyle='#56647a';ctx.font='11px system-ui';ctx.fillText(bone.id,p.x+8,p.y-7)}}
  ctx.restore()
 }
 if(pose.gripConstraint){
  const target=wp(pose.gripConstraint.target),actual=pose.gripConstraint.actual?wp(pose.gripConstraint.actual):target,error=pose.gripConstraint.error||0;
  ctx.save();ctx.strokeStyle=error>12?'#d97745':'#239b71';ctx.fillStyle=error>12?'#d97745':'#239b71';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(actual.x,actual.y);ctx.lineTo(target.x,target.y);ctx.stroke();
  ctx.beginPath();ctx.arc(target.x,target.y,7,0,Math.PI*2);ctx.stroke();
  ctx.font='11px system-ui';ctx.fillText('辅手约束 '+error.toFixed(1)+' px',target.x+10,target.y-9);ctx.restore()
 }
 const floor=wp({x:0,y:fit.groundY});ctx.strokeStyle='#c4d0df';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(24,floor.y);ctx.lineTo(canvas.width-24,floor.y);ctx.stroke();
 els.previewName.textContent=(character?character.data.name:rig.name)+' · '+(motion.name||'静止骨架');
 const weaponName=weapons.find(w=>w.id===selectedWeaponId)?.name;els.previewBadge.textContent=character?'角色皮肤预览 · '+(weaponName?weaponName+' · ':'')+(meta(motion).state==='approved'?'服务器动作':'本地动作/预览'):'骨架预览 · '+stateLabel(motion);
 return{pose,fit,character,motion}
}
function renderInspector(){
 const rig=getRig(),bone=rig.bones.find(b=>b.id===selectedBoneId)||rig.bones[0],motion=getSelectedMotion(),character=getCharacter(),part=character?.data?.parts?.find(p=>p.boneId===bone.id)||null;
 els.boneSelect.replaceChildren();for(const b of rig.bones){const o=document.createElement('option');o.value=b.id;o.textContent=jointLabel(b.id)+' · '+b.id;els.boneSelect.appendChild(o)}els.boneSelect.value=bone.id;
 const isCharacter=activeTab==='characters'&&!isCharacterMotionMode()&&!!character,isMotion=isMotionMode()&&!!motion,showCharacterParts=activeTab==='characters'&&!!character;
 const override=character?.data?.boneOverrides?.[bone.id]||{},partOverride=part?(character.data.partOverrides?.[part.id]||{}):{};
 els.inspectorTitle.textContent=isCharacter?'角色关节微调':activeTab==='rig'?'骨骼信息':isMotion?'动作关键帧':'骨骼信息';
 els.boneInfo.textContent='父节点：'+(bone.parentId?jointLabel(bone.parentId)+' / '+bone.parentId:'无')+'；当前：'+jointLabel(bone.id)+'；骨长：'+(bone.lengthPx||0)+' px';
 els.rotation.value=String(isCharacter?(Number(override.rotationDeg)||0):isMotion?trackValue(motion,bone.id,'rotationDeg',currentTime):bone.defaultRotationDeg||0);
 els.offsetX.value=String(isCharacter?(Number(override.offsetX)||0):isMotion?trackValue(motion,bone.id,'offsetX',currentTime):0);
 els.offsetY.value=String(isCharacter?(Number(override.offsetY)||0):isMotion?trackValue(motion,bone.id,'offsetY',currentTime):0);
 els.lengthScale.value=String(isCharacter?(Number(override.lengthScale)||1):1);
 els.rotation.disabled=!(isCharacter||isMotion);els.offsetX.disabled=!(isCharacter||isMotion);els.offsetY.disabled=!(isCharacter||isMotion);els.lengthScale.disabled=!isCharacter;
 els.partControls.hidden=!showCharacterParts||!part;els.partName.textContent=part?(jointLabel(bone.id)+' · '+part.id):'无对应 SVG';
 els.partRotation.value=String(Number(partOverride.rotationDeg)||0);els.partOffsetX.value=String(Number(partOverride.offsetX)||0);els.partOffsetY.value=String(Number(partOverride.offsetY)||0);els.partScaleX.value=String(Number(partOverride.scaleX??1));els.partScaleY.value=String(Number(partOverride.scaleY??1));
 for(const input of [els.partRotation,els.partOffsetX,els.partOffsetY,els.partScaleX,els.partScaleY])input.disabled=!showCharacterParts||!part;
 els.partDragModeProfile.disabled=!showCharacterParts||!part;els.partDragModeMotion.disabled=!showCharacterParts||!part;els.resetPart.disabled=!showCharacterParts||!part||!Object.keys(partOverride).length;
 els.resetBone.disabled=!(isCharacter||isMotion);els.preset.disabled=!isCharacter||rig.id!=='humanoid_biped_3q_right';els.applyPreset.disabled=els.preset.disabled;
 els.resetBone.textContent=isCharacter?'重置此关节微调':'清除当前关节在此时间的关键帧';
 const hierarchyMode=activeTab==='rig';els.hierarchyControls.hidden=!hierarchyMode;els.parentSelect.replaceChildren();const blocked=descendantIds(rig,bone.id);
 for(const candidate of rig.bones){if(candidate.id===bone.id||blocked.has(candidate.id))continue;const option=document.createElement('option');option.value=candidate.id;option.textContent=jointLabel(candidate.id)+' · '+candidate.id;els.parentSelect.appendChild(option)}
 if(bone.parentId)els.parentSelect.value=bone.parentId;
 els.parentSelect.disabled=!hierarchyMode||bone.id===(rig.bones.find(b=>b.parentId==null)?.id);els.applyParent.disabled=els.parentSelect.disabled;
}
function renderKeyframes(){
 const motion=getSelectedMotion();els.keyframes.replaceChildren();if(!motion)return;
 const times=new Set([0,Number(motion.durationMs)||0]);for(const track of motion.tracks||[])for(const key of track.keyframes||[])times.add(Number(key.timeMs));for(const key of motion.haftSlidePx||[])times.add(Number(key.timeMs));for(const key of motion.secondaryGripSlidePx||[])times.add(Number(key.timeMs));
 for(const ms of [...times].filter(Number.isFinite).sort((a,b)=>a-b)){
  const button=document.createElement('button');button.className='asset-keyframe'+(Math.round(currentTime)===Math.round(ms)?' current':'');button.textContent=ms+' ms';button.addEventListener('click',()=>{playing=false;setTime(ms)});els.keyframes.appendChild(button)
 }
}
function renderGripControls(){
 const character=getCharacter(),motion=isCharacterMotionMode()?getSelectedMotion():null,binding=window.EDITOR_WEAPON_GRIP?.resolveBinding(character,motion,selectedWeaponId);
 const visible=isCharacterMotionMode()&&!!binding,active=!!binding?.enabled&&!motion?.gripBaked;
 els.gripLockControl.hidden=!visible;els.haftSlideControl.hidden=!visible||!active;els.secondaryGripSlideControl.hidden=!visible||!active;
 if(!visible)return;
 const api=window.EDITOR_WEAPON_GRIP,primaryRange=api.slideRange(binding),primaryValue=api.slideAt(motion,currentTime),secondaryRange=api.secondarySlideRange(binding),secondaryValue=api.secondarySlideAt(motion,currentTime);
 els.gripLock.checked=active;els.gripLock.disabled=!!motion?.gripBaked;
 els.haftSlide.min=String(primaryRange[0]);els.haftSlide.max=String(primaryRange[1]);els.haftSlide.value=String(primaryValue);els.haftSlide.disabled=!active;
 els.haftSlideValue.textContent=Math.round(primaryValue)+' px';
 els.secondaryGripSlide.min=String(secondaryRange[0]);els.secondaryGripSlide.max=String(secondaryRange[1]);els.secondaryGripSlide.value=String(secondaryValue);els.secondaryGripSlide.disabled=!active;
 els.secondaryGripSlideValue.textContent=Math.round(secondaryValue)+' px';
}
function updateHistoryButtons(){els.undo.disabled=!undoStack.length;els.redo.disabled=!redoStack.length}
function renderTimeline(){
 const motion=getSelectedMotion(),visible=isMotionMode()&&!!motion;
 els.timeline.hidden=!visible;if(!visible)return;
 els.time.max=motion.durationMs||1000;els.time.value=Math.min(currentTime,motion.durationMs||1000);
 els.timeLabel.textContent=Math.round(currentTime)+' / '+motion.durationMs+' ms';els.play.textContent=playing?'Ⅱ 暂停':'▶ 播放';
 els.addKey.disabled=!selectedBoneId;els.prevKey.disabled=!motion;els.nextKey.disabled=!motion;els.removeKey.disabled=!motion;els.resetMotion.disabled=!motion;
 renderKeyframes();updateHistoryButtons()
}
function renderActions(){els.export.textContent=activeTab==='rig'?'导出 Rig JSON':isCharacterMotionMode()||activeTab==='rigMotions'?'导出 Motion JSON':'导出角色包 JSON'}
const armory=document.createElement('button'), panel=document.createElement('dialog');
armory.className='sm';
armory.textContent='武器模板';
els.weaponControl.after(armory);
document.body.append(panel);
panel.id='armory';
panel.innerHTML=`<style>
#armory{width:min(450px,88vw);background:#192437;color:#ebf2ff;border:1px solid #526780;border-radius:16px;padding:20px}
#armory::backdrop{background:#071121aa}
#armory label{display:grid;grid-template-columns:90px 1fr 50px;align-items:center;margin:12px 0}
#armory input{width:100%;accent-color:#46cbb7}
#armory output{text-align:right}
#armory img{min-width:0;flex:1;width:100%;height:165px;object-fit:contain;background:#10192a;border-radius:9px;margin-top:14px}
#armory p{font-size:13px;color:#bccddd}
#armory footer{display:flex;gap:10px;justify-content:flex-end}
</style><strong>武器模板　</strong><select aria-label="模板款式"></select><section style="display:flex"><img alt="主手装备"><img alt="副手装备" hidden></section>
<div></div><p></p><footer><button>恢复默认</button><button>取消</button><button class="primary">装备</button></footer>`;
const library=window.WeaponTemplates, picker=panel.querySelector('select');
for(const [key,[name]] of Object.entries(library.designs))picker.add(new Option(name,key));
const [resetGear,cancelGear,applyGear]=panel.querySelectorAll('button');
let draftGear;
function refreshGear(){
 const params={};
 for(const input of panel.querySelectorAll('input')){
  params[input.name]=input.type==='color'?input.value:input.valueAsNumber;
  input.nextElementSibling.value=input.type==='color'?'':input.value;
 }
 draftGear=library.build(picker.value,params);
 const [primary,secondary]=panel.querySelectorAll('img');
 const url=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 primary.src=url(draftGear.preview||draftGear.svg);
 secondary.hidden=!draftGear.offhand;
 if(draftGear.offhand)secondary.src=url(draftGear.offhand.svg);
}
function editGear(reset=false){
 const key=picker.value;
 const existing=getWeapons(getCharacter()).find(w=>w.id==='template_'+key);
 const params=reset?library.defaults(key):existing?.template||library.defaults(key);
 const controls=panel.querySelector('div');
 controls.replaceChildren();
 for(const [name,title,min,max] of library.fields(key)){
  const row=document.createElement('label'), input=document.createElement('input');
  input.type=min?'range':'color';input.name=name;
  if(min){input.min=min;input.max=max}
  input.value=params[name];row.append(title,input,document.createElement('output'));controls.append(row);
 }
 panel.querySelector('p').textContent=library.description(key)+'同款更新，导出角色包保存。';
 applyGear.textContent=existing?'更新并装备':'添加并装备';
 refreshGear();
}
armory.onclick=()=>{
 playing=false;
 const key=getWeapons(getCharacter()).find(w=>w.id===selectedWeaponId)?.template?.key;
 if(Object.hasOwn(library.designs,key))picker.value=key;
 editGear();panel.showModal();
};
panel.oninput=e=>{if(e.target.tagName==='INPUT')refreshGear()};
panel.onkeydown=e=>e.stopPropagation();
picker.onchange=()=>editGear();
resetGear.onclick=()=>editGear(true);
cancelGear.onclick=()=>panel.close();
applyGear.onclick=()=>{
 const bundle=getCharacter();
 pushHistory();
 try{selectedWeaponId=library.install(bundle,draftGear)}
 catch(error){undoStack.pop();updateHistoryButtons();return toast(error.message)}
 if(isCharacterMotionMode())selectedMotionId=preferredMotion(getCharacterMotions(bundle).filter(matchesSelectedWeapon))?.id||null;
 currentTime=0;panel.close();markChanged();renderAll();
};
function renderAll(){
 renderLayers();
 armory.hidden=!getCharacter()||!['characters','rigMotions'].includes(activeTab)||!['wrist_r','hand_r','hand_l'].every(id=>getRig().bones.some(b=>b.id===id));

 variantButton.hidden=activeTab!=='characters'||isMotionMode()||!getCharacter();
 fitButton.hidden=activeTab!=='rigMotions'||!getCharacter()||!getSelectedMotion();
 if(!fitButton.hidden)fitButton.textContent='适配到'+getCharacter().data.name+' · '+weaponLabel();
 const animating=isMotionMode();
 poseChoice.hidden=animating;capture.hidden=!animating;capture.disabled=!getSelectedMotion();
 hint.textContent=animating?'空格 播放 / 暂停 · ← → 跳关键帧':poseChoice.value==='display'&&!displayFor(getRig())?'未设置展示姿态，使用绑定姿态':'只影响预览 · Ctrl Z 撤销';
 renderTabs();renderRigList();renderOverview();renderList();renderCharacterSubtabs();renderCharacterMotionPicker();renderActions();renderTimeline();renderGripControls();renderInspector();drawPreview();
 els.status.textContent='同步自资产服务器 · '+rigRecords.length+' 套骨架 · '+allCharacters().length+' 个已载入角色'+(hasUnsavedChanges?' · 本次会话有未导出修改（刷新会丢失）':'');
 window.__rpgCharacterRepaint=drawPreview
}
function getCurrentList(){return isCharacterMotionMode()?getCharacterMotions(getCharacter()).filter(matchesSelectedWeapon):getRigMotions(getRig())}
function ensureEditableMotion(){
 let motion=getSelectedMotion();if(!motion)return null;
 const composite=activeTab==='rigMotions'&&motion.bodyLayers?.lowerId===motion.id;
 if(meta(motion).state==='local_draft'&&!composite)return motion;
 if(composite)upperChoice='original';
 const characterScope=isCharacterMotionMode(),copy=clone(motion);delete copy._meta;
 copy.id=motion.id+'_local_'+Date.now();copy.name=motion.name+' · 本地副本';
 copy.target=characterScope?{type:'character',id:getCharacter()?.data.id||'local-character'}:{type:'rig',id:activeRigId};
 copy.rig={id:activeRigId,version:getRigVersion(getRig())};
 copy._meta={state:'local_draft',scope:characterScope?'character':'rig',source:'derived',sourceMotionId:motion.id,rigId:activeRigId,characterId:characterScope?getCharacter()?.data.id||null:null};
 localDrafts.push(copy);selectedMotionId=copy.id;if(!characterScope){selectedRigMotionId=copy.id;renderLayers()}markChanged();renderCharacterMotionPicker();renderTimeline();renderActions();return copy
}
function createBlankMotion(scope,character){
 const rig=getRig(),id=rig.id+'_motion_draft_'+Date.now(),duration=1000,tracks=rig.bones.filter(b=>b.id!=='root').map(b=>({boneId:b.id,channel:'rotationDeg',interpolation:'easeInOut',keyframes:[{timeMs:0,value:0},{timeMs:duration,value:0}]}));
 const m={assetType:'motion_clip',schemaVersion:'1.0.0',id,name:scope==='character'?character.data.name+' · 新动作':'新建通用动作',target:scope==='character'?{type:'character',id:character.data.id}:{type:'rig',id:rig.id},rig:{id:rig.id,version:getRigVersion(rig)},durationMs:duration,loop:true,layer:'primary',blendMode:'override',tracks,events:[],_meta:{state:'local_draft',scope,source:'new',rigId:rig.id,characterId:character?.data.id||null}};
 localDrafts.push(m);markChanged();return m
}
function createRigMotion(){const m=createBlankMotion('rig',null);activeTab='rigMotions';selectedRigMotionId=m.id;selectedMotionId=m.id;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';currentTime=0;playing=false;renderAll();toast('已创建通用动作本地草稿')}
function createCharacterMotion(base){
 const character=getCharacter();if(!character)return toast('请先选择一个角色');
 if(!base)return toast('请选择通用动作');
 if(activeTab!=='rigMotions')base=layered(base,getRigMotions(getRig()),'auto');
 const motion=equippedPreview(adaptClip(stripMeta(base),getRig(),getRig(),character.data));
  delete motion.serverAsset;
  motion.id=character.data.id+'_'+base.id+'_char_'+Date.now();
  motion.name=character.data.name+' · '+weaponLabel()+' · '+base.name;
  if(isIdleClip(base))motion.motionRole='idle';
  motion.target={type:'character',id:character.data.id};motion.character_id=character.serverAsset?.character_id||null;motion.rig={id:activeRigId,version:getRigVersion(getRig())};
  motion._meta={state:'local_draft',scope:'character',source:'derived',sourceMotionId:base.id,rigId:activeRigId,characterId:character.data.id};pushHistory();localDrafts.push(motion);markChanged()
 activeTab='characters';characterSubtab='motions';selectedMotionId=motion.id;currentTime=0;playing=false;selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';renderAll();toast('已按角色体型生成独立草稿，通用动作保持原样')
}
function upsertTrack(motion,boneId,channel,time,value){
 let track=motion.tracks.find(t=>t.boneId===boneId&&t.channel===channel);if(!track){track={boneId,channel,interpolation:'easeInOut',keyframes:[]};motion.tracks.push(track)}
 const old=track.keyframes.find(k=>Math.abs(k.timeMs-time)<1);if(old)old.value=value;else track.keyframes.push({timeMs:Math.round(time),value});track.keyframes.sort((a,b)=>a.timeMs-b.timeMs)
}
function editMotionChannel(channel,value){if(!selectedBoneId||!Number.isFinite(value))return;pushHistory();const motion=ensureEditableMotion();if(!motion)return;upsertTrack(motion,selectedBoneId,channel,currentTime,value);markChanged();renderAll()}
function editCharacterOverride(field,value){
 const character=getCharacter();if(!character||!selectedBoneId||!Number.isFinite(value))return;pushHistory();
 if(field==='lengthScale'&&(value<0.2||value>3))return toast('关节距离比例请控制在 0.2 到 3 之间');
 if(['offsetX','offsetY'].includes(field)&&Math.abs(value)>250)return toast('偏移请控制在 ±250 以内');
 if(field==='rotationDeg')value=Math.max(-180,Math.min(180,value));
 character.data.boneOverrides=character.data.boneOverrides||{};const current={...(character.data.boneOverrides[selectedBoneId]||{})};current[field]=value;
 if(['rotationDeg','offsetX','offsetY'].includes(field)&&Math.abs(value)<0.001)delete current[field];
 if(['lengthScale','partScaleX','partScaleY'].includes(field)&&Math.abs(value-1)<0.001)delete current[field];
 if(Object.keys(current).length)character.data.boneOverrides[selectedBoneId]=current;else delete character.data.boneOverrides[selectedBoneId];
 markChanged();syncLegacyCharacter();renderAll()
}
function getSelectedCharacterPart(character=getCharacter()){return character?.data?.parts?.find(p=>p.boneId===selectedBoneId)||null}
function writePartOverride(character,partId,values){
 if(!character||!partId)return;character.data.partOverrides=character.data.partOverrides||{};
 const next={...values};for(const [field,base] of [['offsetX',0],['offsetY',0],['rotationDeg',0],['scaleX',1],['scaleY',1]])if(!Number.isFinite(Number(next[field]))||Math.abs(Number(next[field])-base)<0.001)delete next[field];
 if(Object.keys(next).length)character.data.partOverrides[partId]=next;else delete character.data.partOverrides[partId];
}
function editPartOverride(field,value){
 const character=getCharacter(),part=getSelectedCharacterPart();if(!character||!part||!Number.isFinite(value))return;pushHistory();
 if(['offsetX','offsetY'].includes(field)&&Math.abs(value)>250)return toast('SVG 偏移请控制在 ±250 以内');
 if(field==='rotationDeg')value=Math.max(-180,Math.min(180,value));
 if(['scaleX','scaleY'].includes(field)&&(value<0.2||value>3))return toast('SVG 比例请控制在 0.2 到 3 之间');
 const current={...(character.data.partOverrides?.[part.id]||{})};current[field]=value;writePartOverride(character,part.id,current);
 markChanged();syncLegacyCharacter();renderAll();
}
function resetSelectedPart(){
 const character=getCharacter(),part=getSelectedCharacterPart();if(!character||!part)return;pushHistory();
 if(character.data.partOverrides)delete character.data.partOverrides[part.id];
 markChanged();syncLegacyCharacter();renderAll();toast('已重置当前 SVG 部件变换');
}
function resetSelectedBone(){
 if(!selectedBoneId)return;
 if(activeTab==='characters'&&!isCharacterMotionMode()){const character=getCharacter(),part=getSelectedCharacterPart();pushHistory();if(character?.data.boneOverrides)delete character.data.boneOverrides[selectedBoneId];if(part&&character?.data.partOverrides)delete character.data.partOverrides[part.id];markChanged();renderAll();toast('已重置该关节及对应 SVG 部件微调')}
 else if(isMotionMode()){removeSelectedBoneKeys();toast('已清除当前关节在此时间的关键帧')}
}
function applyBodyPreset(){
 const character=getCharacter();if(!character)return;pushHistory();
 const presets={
  hunched_goblin:{pelvis:{lengthScale:0.94,partScaleY:0.96},spine_lower:{rotationDeg:11,lengthScale:0.92,partScaleY:0.94},chest:{rotationDeg:9,lengthScale:0.92,partScaleY:0.96},neck:{rotationDeg:-8,lengthScale:0.9},head:{rotationDeg:-7,partScaleX:1.12,partScaleY:1.12},upper_arm_l:{lengthScale:1.08,partScaleY:1.06},upper_arm_r:{lengthScale:1.08,partScaleY:1.06},thigh_l:{lengthScale:0.92,partScaleY:0.95},thigh_r:{lengthScale:0.92,partScaleY:0.95}},
  lanky:{spine_lower:{lengthScale:1.12,partScaleY:1.08},chest:{lengthScale:1.1,partScaleY:1.08},upper_arm_l:{lengthScale:1.08,partScaleY:1.12},upper_arm_r:{lengthScale:1.08,partScaleY:1.12},thigh_l:{lengthScale:1.12,partScaleY:1.1},thigh_r:{lengthScale:1.12,partScaleY:1.1}},
  squat_brute:{pelvis:{lengthScale:0.88,partScaleX:1.12,partScaleY:0.94},spine_lower:{lengthScale:0.86,partScaleX:1.1,partScaleY:0.9},chest:{lengthScale:0.9,partScaleX:1.18,partScaleY:0.96},head:{partScaleX:1.08,partScaleY:1.08},upper_arm_l:{lengthScale:0.92,partScaleX:1.12,partScaleY:1.05},upper_arm_r:{lengthScale:0.92,partScaleX:1.12,partScaleY:1.05},thigh_l:{lengthScale:0.9,partScaleX:1.15,partScaleY:0.96},thigh_r:{lengthScale:0.9,partScaleX:1.15,partScaleY:0.96}}
 };
 const preset=presets[els.preset.value];if(!preset)return;character.data.boneOverrides=character.data.boneOverrides||{};character.data.partOverrides=character.data.partOverrides||{};
 for(const [bone,values] of Object.entries(preset)){
  const jointValues={...values},scaleX=jointValues.partScaleX,scaleY=jointValues.partScaleY;delete jointValues.partScaleX;delete jointValues.partScaleY;
  character.data.boneOverrides[bone]={...(character.data.boneOverrides[bone]||{}),...jointValues};
  if(scaleX!==undefined||scaleY!==undefined)for(const part of character.data.parts.filter(p=>p.boneId===bone)){
   const current={...(character.data.partOverrides[part.id]||{})};if(scaleX!==undefined)current.scaleX=scaleX;if(scaleY!==undefined)current.scaleY=scaleY;writePartOverride(character,part.id,current)
  }
 }
 markChanged();syncLegacyCharacter();renderAll();toast('已应用体型预设；关节与 SVG 部件分别调整')
}
function addCurrentKey(){
 const motion=ensureEditableMotion();if(!motion||!selectedBoneId)return;pushHistory();
 for(const track of motion.tracks||[])upsertTrack(motion,track.boneId,track.channel,currentTime,trackValue(motion,track.boneId,track.channel,currentTime));
 if(!motion.tracks.some(t=>t.boneId===selectedBoneId&&t.channel==='rotationDeg'))upsertTrack(motion,selectedBoneId,'rotationDeg',currentTime,trackValue(motion,selectedBoneId,'rotationDeg',currentTime));
 const gripApi=window.EDITOR_WEAPON_GRIP;if(gripApi){if(Array.isArray(motion.haftSlidePx))motion.haftSlidePx=gripApi.upsertScalar(motion.haftSlidePx,currentTime,gripApi.slideAt(motion,currentTime));if(Array.isArray(motion.secondaryGripSlidePx))motion.secondaryGripSlidePx=gripApi.upsertScalar(motion.secondaryGripSlidePx,currentTime,gripApi.secondarySlideAt(motion,currentTime))}
 markChanged();renderAll();toast('已在 '+Math.round(currentTime)+' ms 创建姿态关键帧')
}
function removeCurrentKey(){
 const motion=ensureEditableMotion();if(!motion)return;pushHistory();const ms=Math.round(currentTime);
 for(const track of motion.tracks||[])track.keyframes=(track.keyframes||[]).filter(k=>Math.round(k.timeMs)!==ms);
 motion.tracks=motion.tracks.filter(t=>t.keyframes.length);for(const keyName of ['haftSlidePx','secondaryGripSlidePx'])if(Array.isArray(motion[keyName]))motion[keyName]=motion[keyName].filter(k=>Math.round(k.timeMs)!==ms);markChanged();renderAll();toast('已移除 '+ms+' ms 的本地姿态关键帧')
}
function removeSelectedBoneKeys(){
 const motion=ensureEditableMotion();if(!motion||!selectedBoneId)return;pushHistory();const ms=Math.round(currentTime);
 for(const track of motion.tracks||[])if(track.boneId===selectedBoneId)track.keyframes=(track.keyframes||[]).filter(k=>Math.round(k.timeMs)!==ms);
 motion.tracks=motion.tracks.filter(t=>t.keyframes.length);markChanged();renderAll()
}
function navigateKeyframe(direction){
 const motion=getSelectedMotion();if(!motion)return;const times=new Set([0,Number(motion.durationMs)||0]);for(const track of motion.tracks||[])for(const key of track.keyframes||[])times.add(Number(key.timeMs));for(const key of motion.haftSlidePx||[])times.add(Number(key.timeMs));for(const key of motion.secondaryGripSlidePx||[])times.add(Number(key.timeMs));
 const sorted=[...times].filter(Number.isFinite).sort((a,b)=>a-b),next=direction<0?[...sorted].reverse().find(t=>t<currentTime):sorted.find(t=>t>currentTime);
 playing=false;setTime(next??(direction<0?0:motion.durationMs||0))
}
function resetCurrentMotion(){
 const motion=getSelectedMotion();if(!motion)return;
 if(meta(motion).state==='local_draft'){
  pushHistory();localDrafts=localDrafts.filter(m=>m.id!==motion.id);
  selectedMotionId=null;currentTime=0;playing=false;markChanged();renderAll();toast('已移除当前本地动作副本')
 }else toast('当前动作尚未创建本地副本，无需重置')
}
function captureEditorState(){
 return{upperChoice,selectedWeaponId,localDrafts:clone(localDrafts),characters:allCharacters().map(b=>({id:b.data.id,weapons:b.data.weapons,parts:b.data.parts,files:b.files,boneOverrides:clone(b.data.boneOverrides||{}),partOverrides:clone(b.data.partOverrides||{}),bindPose:clone(b.data.bindPose||{})})),rigEdits:clone(rigEdits),selectedMotionId,selectedCharacterId,selectedRigMotionId,selectedBoneId,currentTime,characterSubtab}
}
function restoreEditorState(state){
 localDrafts=clone(state.localDrafts||[]);
 for(const item of state.characters||[]){const bundle=allCharacters().find(b=>b.data.id===item.id);if(bundle){bundle.data.weapons=item.weapons;bundle.data.parts=item.parts;bundle.files=item.files;bundle.data.boneOverrides=clone(item.boneOverrides||{});bundle.data.partOverrides=clone(item.partOverrides||{});bundle.data.bindPose=clone(item.bindPose||{})}}
 for(const key of Object.keys(rigEdits))delete rigEdits[key];Object.assign(rigEdits,clone(state.rigEdits||{}));
 upperChoice=state.upperChoice||'auto';selectedWeaponId=state.selectedWeaponId;selectedMotionId=state.selectedMotionId;selectedCharacterId=state.selectedCharacterId;selectedRigMotionId=state.selectedRigMotionId;selectedBoneId=state.selectedBoneId;currentTime=state.currentTime||0;characterSubtab=state.characterSubtab||'profile';
 markChanged();renderAll()
}
function pushHistory(){undoStack.push(captureEditorState());if(undoStack.length>80)undoStack.shift();redoStack.length=0;updateHistoryButtons()}
function undo(){if(!undoStack.length)return;redoStack.push(captureEditorState());restoreEditorState(undoStack.pop());toast('已撤销')}
function redo(){if(!redoStack.length)return;undoStack.push(captureEditorState());restoreEditorState(redoStack.pop());toast('已重做')}
function setTime(value){const motion=currentPoseMotion();currentTime=Math.max(0,Math.min(motion.durationMs||1000,Number(value)||0));renderTimeline();renderGripControls();drawPreview();renderInspector()}
function tick(ts){raf=0;if(!playing)return;if(!lastTick)lastTick=ts;const delta=Math.min(80,ts-lastTick);lastTick=ts;const motion=currentPoseMotion(),duration=motion.durationMs||1000;currentTime+=delta;if(currentTime>=duration){if(motion.loop)currentTime=currentTime%duration;else{currentTime=duration;playing=false}}renderTimeline();renderGripControls();drawPreview();renderInspector();if(playing)requestAnimationFrame(tick);else{lastTick=0;els.play.textContent='▶ 播放'}}
function togglePlayback(){const motion=currentPoseMotion();if(!motion)return;if(!playing&&currentTime>=motion.durationMs)currentTime=0;playing=!playing;lastTick=0;if(playing)requestAnimationFrame(tick);renderTimeline()}
function pointerPosition(e){const r=els.canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*els.canvas.width/r.width,y:(e.clientY-r.top)*els.canvas.height/r.height}}
function nearestBone(screen){const result=drawPreview();let best=null,bestD=Infinity;for(const bone of getRig().bones){if(!bone.parentId||bone.id==='root')continue;const p=result.fit.worldToScreen(result.pose.p[bone.id]),d=Math.hypot(p.x-screen.x,p.y-screen.y);if(d<bestD){bestD=d;best=bone.id}}return bestD<32?best:null}
function screenToWorld(screen,fit){return{x:(screen.x-els.canvas.width/2)/fit.scale+fit.cx,y:(screen.y-els.canvas.height/2)/fit.scale+fit.cy}}
function rotateVector(point,degrees){const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return{x:point.x*c-point.y*s,y:point.x*s+point.y*c}}
function normalizeAngle(degrees){return((degrees+180)%360+360)%360-180}
function allowedAngle(rig,boneId,angle){const bone=rig.bones.find(b=>b.id===boneId),limits=bone?.rotationLimitsDeg||[-180,180];return Math.max(limits[0],Math.min(limits[1],angle))}
function ikStop(boneId){
 if(/^(hand|wrist|forearm|upper_arm|shoulder)_[lr]$/.test(boneId))return'shoulder_'+boneId.slice(-1);
 if(/^(toe|foot|shin|thigh)_[lr]$/.test(boneId))return'thigh_'+boneId.slice(-1);
 if(['head','neck'].includes(boneId))return'neck';return'root'
}
function moveOffset(rig,motion,boneId,time,target,character){
 const bone=rig.bones.find(b=>b.id===boneId);if(!bone)return;
 const pose=resolvePose(rig,motion,time,character),at=pose.p[boneId],delta={x:target.x-at.x,y:target.y-at.y},parent=bone.parentId,local=rotateVector(delta,-(parent?pose.r[parent]||0:0));
 upsertTrack(motion,boneId,'offsetX',time,trackValue(motion,boneId,'offsetX',time)+local.x);
 upsertTrack(motion,boneId,'offsetY',time,trackValue(motion,boneId,'offsetY',time)+local.y)
}
function moveIK(rig,motion,boneId,time,target,character){
 if(['root','pelvis','chest','spine_lower'].includes(boneId))return moveOffset(rig,motion,boneId,time,target,character);
 const bone=rig.bones.find(b=>b.id===boneId);if(!bone)return;
 const stop=ikStop(boneId),chain=[];let ancestor=bone.parentId,count=0;
 while(ancestor&&count++<20){chain.push(ancestor);if(ancestor===stop)break;ancestor=rig.bones.find(b=>b.id===ancestor)?.parentId}
 if(!chain.length)return moveOffset(rig,motion,boneId,time,target,character);
 for(let iteration=0;iteration<9;iteration++){
  for(const joint of chain){
   const pose=resolvePose(rig,motion,time,character),center=pose.p[joint],end=pose.p[boneId];if(!center||!end)continue;
   if(Math.hypot(end.x-center.x,end.y-center.y)<1e-3)continue;
   const from=Math.atan2(end.y-center.y,end.x-center.x),to=Math.atan2(target.y-center.y,target.x-center.x),delta=normalizeAngle((to-from)*180/Math.PI)*.77,current=trackValue(motion,joint,'rotationDeg',time),next=allowedAngle(rig,joint,current+delta);
   if(Math.abs(next-current)>.005)upsertTrack(motion,joint,'rotationDeg',time,next)
  }
  const current=resolvePose(rig,motion,time,character).p[boneId];if(current&&Math.hypot(current.x-target.x,current.y-target.y)<1)break
 }
}
function dragBoneTo(target){
 const rig=getRig(),bone=rig.bones.find(b=>b.id===dragging.boneId),character=getCharacter();if(!bone)return;
 if(dragging.mode==='partMove'||dragging.mode==='partRotate'){
  const part=character?.data?.parts?.find(p=>p.id===dragging.partId);if(!part)return;const start=dragging.startPartOverride||{};
  if(dragging.mode==='partMove'){
   const delta={x:target.x-dragging.pointerStart.x,y:target.y-dragging.pointerStart.y},local=rotateVector(delta,-(dragging.boneRotation||0));
   writePartOverride(character,part.id,{...start,offsetX:(Number(start.offsetX)||0)+local.x,offsetY:(Number(start.offsetY)||0)+local.y})
  }else{
   const angle=Math.atan2(target.y-dragging.pivotWorld.y,target.x-dragging.pivotWorld.x),delta=normalizeAngle((angle-dragging.startPointerAngle)*180/Math.PI);
   writePartOverride(character,part.id,{...start,rotationDeg:(Number(start.rotationDeg)||0)+delta})
  }
  drawPreview();renderInspector();return
 }
 if(dragging.mode==='gripSlide'){
  const motion=localDrafts.find(m=>m.id===dragging.motionId)||getCurrentList().find(m=>m.id===dragging.motionId),api=window.EDITOR_WEAPON_GRIP;if(!motion||!api)return;
  const binding=api.resolveBinding(character,motion,selectedWeaponId),pose=resolvePose(rig,motion,currentTime,character,true,true),frame=window.RPGCharacterRenderer?.getWeaponGripFrame(pose,character,motion,binding?.weaponId),current=pose.p[bone.id];
  if(binding?.enabled&&frame&&current){api.setSecondarySlideFromWorldTarget(motion,currentTime,frame,current,target,binding);markChanged();drawPreview();renderGripControls();renderTimeline()}return
 }
 if(dragging.mode==='motionIK'||dragging.mode==='motionOffset'){
  const motion=localDrafts.find(m=>m.id===dragging.motionId)||getCurrentList().find(m=>m.id===dragging.motionId);if(!motion)return;
  if(dragging.mode==='motionIK')moveIK(rig,motion,bone.id,currentTime,target,character);else moveOffset(rig,motion,bone.id,currentTime,target,character);
  drawPreview();renderInspector();renderTimeline();return
 }
 if(dragging.mode==='character'){
  const pose=resolvePose(rig,currentPoseMotion(),currentTime,character),parent=bone.parentId?pose.p[bone.parentId]:{x:0,y:0},local=rotateVector({x:target.x-parent.x,y:target.y-parent.y},-(bone.parentId?pose.r[bone.parentId]||0:0)),base=baseOffset(bone,character),over=character?.data?.boneOverrides?.[bone.id]||{},scale=Number.isFinite(Number(over.lengthScale))&&Number(over.lengthScale)>0?Number(over.lengthScale):1;
  character.data.boneOverrides=character.data.boneOverrides||{};const current={...(character.data.boneOverrides[bone.id]||{})},x=local.x-base.x*scale-trackValue(currentPoseMotion(),bone.id,'offsetX',currentTime),y=local.y-base.y*scale-trackValue(currentPoseMotion(),bone.id,'offsetY',currentTime);
  if(Math.abs(x)<.001)delete current.offsetX;else current.offsetX=x;if(Math.abs(y)<.001)delete current.offsetY;else current.offsetY=y;
  if(Object.keys(current).length)character.data.boneOverrides[bone.id]=current;else delete character.data.boneOverrides[bone.id];
  drawPreview();renderInspector()
 }
}
async function loadRepoCharacterLibrary(){
 try{
  const response=await fetch('https://api.github.com/repos/sbyder/skeleton-pose-editor/contents/assets/characters?ref=main');
  if(!response.ok)throw new Error('GitHub 资产目录读取失败：HTTP '+response.status);
  const entries=await response.json();
  const files=entries.filter(x=>x.type==='file'&&x.name.endsWith('.json'));
  const bundles=await Promise.all(files.map(async entry=>{
   const res=await fetch(entry.download_url);if(!res.ok)throw new Error(entry.name+' 下载失败');
   return JSON.parse(await res.text());
  }));
  let added=0;
  for(const raw of bundles){
   const x=raw.structuredContent||raw,data=x.data||x.character?.data,files=x.files||x.character?.files;
   if(!data?.id||data.rig?.id==null||!Array.isArray(data.parts)||!files)continue;
   const rig=rigMap.get(data.rig.id)?.data;
   if(!rig||major(data.rig.version)!==major(rig.version))continue;
   if(data.parts.some(p=>!rig.bones.some(b=>b.id===p.boneId)||typeof files[p.asset]!=='string'))continue;
   if(allCharacters().some(b=>b.data.id===data.id))continue;
   const bundle={format:'rpg-character-bundle-v1',serverAsset:x.serverAsset||{id:data.id,version:1,state:'local_library',name:data.name,rig_id:rig.id,rig_version:rig.version},rig:x.rig||rig,data,files,weaponMotions:Array.isArray(x.weaponMotions)?x.weaponMotions:[]};
   migratePartOverrides(data);importedBundles.push(bundle);characterBindPoseBase[data.id]=clone(data.bindPose||{});added++;
  }
  if(added){cameraCache=null;renderAll();toast('从 GitHub 资产库载入 '+added+' 个角色')}
 }catch(error){console.warn('GitHub character library unavailable:',error);toast('GitHub 角色库暂不可用，可继续手动导入')}
}
function importCharacter(file){
 if(!file)return;const reader=new FileReader();reader.onload=()=>{
  try{const raw=JSON.parse(String(reader.result)),x=raw.structuredContent||raw,data=x.data||x.character?.data,files=x.files||x.character?.files,rig=getRig();
   if(!data?.rig||data.rig.id!==rig.id||major(data.rig.version)!==major(rig.version))throw Error('角色 Rig 与当前选择的骨架不匹配');
   if(data.coordinateSpace!=='bone_local'||!Array.isArray(data.parts)||!files)throw Error('角色包结构不完整');
   const ids=new Set(rig.bones.map(b=>b.id));for(const part of data.parts)if(!ids.has(part.boneId)||typeof files[part.asset]!=='string')throw Error('部件绑定或 SVG 文件缺失：'+part.id);
   const bundle={format:'rpg-character-bundle-v1',serverAsset:x.serverAsset||{id:data.id,version:1,state:'local_import',name:data.name,rig_id:rig.id,rig_version:rig.version},rig:x.rig||rig,data,files,weaponMotions:Array.isArray(x.weaponMotions)?x.weaponMotions:[]};
   if(allCharacters().some(b=>b.data.id===data.id))throw Error('角色 ID 已存在');migratePartOverrides(data);importedBundles.push(bundle);characterBindPoseBase[data.id]=clone(bundle.data.bindPose||{});cameraCache=null;selectedCharacterId=data.id;activeTab='characters';syncLegacyCharacter();renderAll();toast('角色包导入成功')
  }catch(err){toast('导入失败：'+err.message)}
 };reader.readAsText(file)
}
function stripMeta(m){const data=clone(m);delete data._meta;return data}
function downloadJSON(name,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportMotionWithGrip(motion,rig,character){
 const data=stripMeta(motion),api=window.EDITOR_WEAPON_GRIP,binding=api?.resolveBinding(character,motion,selectedWeaponId);
 if(!binding?.enabled||motion.gripBaked||!api)return data;
 const endId=binding.secondary.boneId||'hand_l',chain=[...new Set([...api.buildChain(rig,endId,binding.secondary.stopBoneId),...api.buildChain(rig,binding.grip.attachmentEdge?.[1]||'hand_r')])],duration=Math.max(0,Number(motion.durationMs)||0);
 if(!chain.length)return data;
 const timesSet=new Set([0,duration]);
 for(const track of motion.tracks||[])for(const key of track.keyframes||[])if(Number.isFinite(Number(key.timeMs)))timesSet.add(Math.max(0,Math.min(duration,Number(key.timeMs))));
 for(const key of motion.haftSlidePx||[])if(Number.isFinite(Number(key.timeMs)))timesSet.add(Math.max(0,Math.min(duration,Number(key.timeMs))));
 for(const key of motion.secondaryGripSlidePx||[])if(Number.isFinite(Number(key.timeMs)))timesSet.add(Math.max(0,Math.min(duration,Number(key.timeMs))));
 let times=[...timesSet].sort((a,b)=>a-b);
 const localTrackValue=(pose,id)=>{
  const bone=rig.bones.find(b=>b.id===id);if(!bone)return 0;
  const parent=bone.parentId?pose.r[bone.parentId]||0:0,bind=character?.data?.bindPose?.[id]||{},over=character?.data?.boneOverrides?.[id]||{};
  return (pose.r[id]||0)-parent-(Number(bone.defaultRotationDeg)||0)-(Number(bind.rotationDeg)||0)-(Number(over.rotationDeg)||0);
 };
 const sampleAt=time=>{const pose=resolvePose(rig,motion,time,character,false,true),values={};for(const id of chain)values[id]=localTrackValue(pose,id);return values};
 let samples=new Map(times.map(t=>[t,sampleAt(t)]));
 const buildCandidate=()=>{
  const candidate=clone(data);
  for(const id of chain){let track=candidate.tracks.find(t=>t.boneId===id&&t.channel==='rotationDeg');if(!track){track={boneId:id,channel:'rotationDeg',interpolation:'linear',keyframes:[]};candidate.tracks.push(track)}track.interpolation='linear';track.keyframes=times.map(t=>({timeMs:t,value:samples.get(t)[id]}))}
  return candidate
 };
 for(let pass=0;pass<6;pass++){
  const candidate=buildCandidate(),insert=[];
  for(let i=0;i<times.length-1;i++){const mid=(times[i]+times[i+1])/2;if(mid-times[i]<1||times[i+1]-mid<1)continue;const solved=resolvePose(rig,motion,mid,character,false,true),baked=resolvePose(rig,candidate,mid,character,false,false),a=solved.p[endId],b=baked.p[endId];if(a&&b){
   const frame=window.RPGCharacterRenderer.getWeaponGripFrame(baked,character,candidate,binding.weaponId);
   const grip=frame.pointToWorld(api.secondaryPointAt(binding,motion,mid));
   if(Math.hypot(a.x-b.x,a.y-b.y)>1||Math.hypot(grip.x-b.x,grip.y-b.y)>1.5)insert.push(mid);
  }}
  if(!insert.length)break;for(const t of insert){times.push(t);samples.set(t,sampleAt(t))}times.sort((a,b)=>a-b)
 }
 const result=buildCandidate();result.gripConstraint={...(motion.gripConstraint||{}),weaponId:binding.weaponId,enabled:false,baked:true};delete result.secondaryGripSlidePx;return result
}
function exportCharacterBundle(){
 const character=getCharacter();if(!character)return toast('没有选中的角色');const rig=getRig();
 downloadJSON(character.data.id+'_character_bundle.json',{format:'rpg-character-bundle-v1',serverAsset:character.serverAsset,rig,data:character.data,files:character.files,weaponMotions:getCharacterMotions(character).map(stripMeta)})
}
function exportCurrent(){
 const rig=getRig(),character=getCharacter();
 if(activeTab==='rig'){const data=clone(rig);if(displayFor(rig))data.displayPose=clone(displayFor(rig));data.assetType='rig_template';data.schemaVersion=data.schemaVersion||'1.0.0';downloadJSON(rig.id+'_rig.json',data);return}
 if(activeTab==='characters'&&!isCharacterMotionMode()){exportCharacterBundle();return}
 const motion=getSelectedMotion();if(!motion)return toast('没有选中的动作');
 const data=isCharacterMotionMode()?exportMotionWithGrip(motion,rig,character):stripMeta(motion);
 downloadJSON(motion.id+'_motion.json',data)
}
function setCharacterBoneValues(values){
 const character=getCharacter();if(!character||!selectedBoneId)return;
 character.data.boneOverrides=character.data.boneOverrides||{};const current={...(character.data.boneOverrides[selectedBoneId]||{})};
 for(const [field,value] of Object.entries(values)){if(!Number.isFinite(value))continue;if(['rotationDeg','offsetX','offsetY','lengthScale'].includes(field))current[field]=value}
 for(const field of ['rotationDeg','offsetX','offsetY'])if(Math.abs(Number(current[field])||0)<.001)delete current[field];
 if(Math.abs(Number(current.lengthScale??1)-1)<.001)delete current.lengthScale;
 if(Object.keys(current).length)character.data.boneOverrides[selectedBoneId]=current;else delete character.data.boneOverrides[selectedBoneId]
}
function updateFromInspector(){
 const v=input=>Number(input.value);
 if(activeTab==='characters'&&!isCharacterMotionMode()){
  pushHistory();setCharacterBoneValues({rotationDeg:v(els.rotation),offsetX:v(els.offsetX),offsetY:v(els.offsetY),lengthScale:v(els.lengthScale)});markChanged();renderAll()
 }else if(isMotionMode()){
  pushHistory();const motion=ensureEditableMotion();if(!motion)return;
  for(const [channel,value] of [['rotationDeg',v(els.rotation)],['offsetX',v(els.offsetX)],['offsetY',v(els.offsetY)]])if(Number.isFinite(value))upsertTrack(motion,selectedBoneId,channel,currentTime,value);
  markChanged();renderAll()
 }
}
els.tabs.forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.assetTab)));
els.characterSubtabButtons.forEach(b=>b.addEventListener('click',()=>setCharacterSubtab(b.dataset.characterSubtab)));
els.deriveMotionSelect.addEventListener('change',()=>{selectedRigMotionId=els.deriveMotionSelect.value||null});
function chosenGeneric(){return getRigMotions(getRig()).find(m=>m.id===els.deriveMotionSelect.value)}
$('assetPreviewGeneric').addEventListener('click',()=>{
 const base=chosenGeneric();if(!base)return;
 selectedRigMotionId=base.id;setTab('rigMotions');
});
els.createCharacterMotion.addEventListener('click',()=>createCharacterMotion(chosenGeneric()));
els.exportCharacterBundle.addEventListener('click',exportCharacterBundle);
els.weaponSelect?.addEventListener('change',()=>{selectedWeaponId=els.weaponSelect.value;if(isCharacterMotionMode()){const list=getCharacterMotions(getCharacter()).filter(matchesSelectedWeapon),idle=preferredMotion(list);selectedMotionId=idle?.id||null}currentTime=0;playing=false;renderAll()});
els.boneSelect.addEventListener('change',()=>{selectedBoneId=els.boneSelect.value;renderInspector();drawPreview()});
els.parentSelect.addEventListener('change',()=>{els.applyParent.disabled=els.parentSelect.disabled||!els.parentSelect.value});
els.applyParent.addEventListener('click',()=>{if(selectedBoneId&&els.parentSelect.value)reparentBone(selectedBoneId,els.parentSelect.value)});
for(const input of [els.rotation,els.offsetX,els.offsetY,els.lengthScale])input.addEventListener('change',updateFromInspector);
els.partRotation.addEventListener('change',()=>editPartOverride('rotationDeg',Number(els.partRotation.value)));
els.partOffsetX.addEventListener('change',()=>editPartOverride('offsetX',Number(els.partOffsetX.value)));
els.partOffsetY.addEventListener('change',()=>editPartOverride('offsetY',Number(els.partOffsetY.value)));
els.partScaleX.addEventListener('change',()=>editPartOverride('scaleX',Number(els.partScaleX.value)));
els.partScaleY.addEventListener('change',()=>editPartOverride('scaleY',Number(els.partScaleY.value)));
els.resetPart.addEventListener('click',resetSelectedPart);
els.resetBone.addEventListener('click',resetSelectedBone);els.applyPreset.addEventListener('click',applyBodyPreset);els.export.addEventListener('click',exportCurrent);
els.showBones.addEventListener('change',()=>{showBones=els.showBones.checked;drawPreview()});els.showLabels.addEventListener('change',()=>{showLabels=els.showLabels.checked;drawPreview()});
els.groundLock.addEventListener('change',()=>{cameraCache=null;renderAll()});
els.gripLock.addEventListener('change',()=>{
 if(!isCharacterMotionMode())return;pushHistory();const motion=ensureEditableMotion();if(!motion)return;
 motion.gripConstraint={...(motion.gripConstraint||{}),weaponId:motion.weaponId||selectedWeaponId,enabled:els.gripLock.checked};
 if(els.gripLock.checked)delete motion.gripBaked;markChanged();renderAll()
});
els.haftSlide.addEventListener('change',()=>{
 if(!isCharacterMotionMode())return;pushHistory();const motion=ensureEditableMotion();if(!motion)return;
 const binding=window.EDITOR_WEAPON_GRIP?.resolveBinding(getCharacter(),motion,selectedWeaponId);if(!binding?.enabled)return;
 window.EDITOR_WEAPON_GRIP.setSlide(motion,currentTime,Number(els.haftSlide.value),binding);markChanged();renderAll()
});
els.secondaryGripSlide.addEventListener('change',()=>{
 if(!isCharacterMotionMode())return;pushHistory();const motion=ensureEditableMotion();if(!motion)return;
 const binding=window.EDITOR_WEAPON_GRIP?.resolveBinding(getCharacter(),motion,selectedWeaponId);if(!binding?.enabled)return;
 window.EDITOR_WEAPON_GRIP.setSecondarySlide(motion,currentTime,Number(els.secondaryGripSlide.value),binding);markChanged();renderAll()
});
els.time.addEventListener('input',()=>{playing=false;setTime(els.time.value)});els.play.addEventListener('click',togglePlayback);els.addKey.addEventListener('click',addCurrentKey);
els.prevKey.addEventListener('click',()=>navigateKeyframe(-1));els.nextKey.addEventListener('click',()=>navigateKeyframe(1));els.removeKey.addEventListener('click',removeCurrentKey);
els.undo.addEventListener('click',undo);els.redo.addEventListener('click',redo);els.resetMotion.addEventListener('click',resetCurrentMotion);
els.importFile.addEventListener('change',e=>{importCharacter(e.target.files?.[0]);e.target.value=''});
let pendingDrag=null;
els.canvas.style.touchAction='none';
els.canvas.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 pendingDrag={pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY};
 els.canvas.setPointerCapture(e.pointerId);
 playing=false;renderTimeline();
 // Always resolve the joint under the pointer. Keeping the previously selected joint
 // made SVG move/rotate gestures silently operate on the old part.
 selectedBoneId=nearestBone(pointerPosition(e));renderInspector();drawPreview();
});
function beginDrag(e){
 const screen=pointerPosition(e),character=getCharacter(),gesture=(isCharacterMotionMode()?els.partDragModeMotion:els.partDragModeProfile).value;
 if(!isMotionMode()&&activeTab==='characters'&&character&&selectedBoneId&&gesture!=='none'){
  const part=character.data.parts?.find(p=>p.boneId===selectedBoneId);
  if(part){
   const result=drawPreview(),world=screenToWorld(screen,result.fit),pose=result.pose,override=character.data.partOverrides?.[part.id]||{},boneRotation=pose.r[selectedBoneId]||0,offsetWorld=rotateVector({x:Number(override.offsetX)||0,y:Number(override.offsetY)||0},boneRotation),pivot=pose.p[selectedBoneId],pivotWorld={x:pivot.x+offsetWorld.x,y:pivot.y+offsetWorld.y};
   pushHistory();playing=false;dragging={boneId:selectedBoneId,partId:part.id,mode:gesture==='move'?'partMove':'partRotate',fit:result.fit,pointerStart:world,boneRotation,startPartOverride:{...override},pivotWorld,startPointerAngle:Math.atan2(world.y-pivotWorld.y,world.x-pivotWorld.x)};
   els.canvas.setPointerCapture(e.pointerId);return
  }
 }
 const bone=nearestBone(screen);if(!bone){selectedBoneId=null;renderInspector();return}
 selectedBoneId=bone;playing=false;renderInspector();
 if(isMotionMode()){
  pushHistory();const motion=ensureEditableMotion();if(!motion)return;
  const binding=window.EDITOR_WEAPON_GRIP?.resolveBinding(character,motion,selectedWeaponId),gripSlide=binding?.enabled&&!motion.gripBaked&&bone===(binding.secondary.boneId||'hand_l');
  dragging={boneId:bone,fit:drawPreview().fit,mode:gripSlide?'gripSlide':els.motionDragMode.value==='offset'?'motionOffset':'motionIK',motionId:motion.id};els.canvas.setPointerCapture(e.pointerId)
 }else if(activeTab==='characters'){
  pushHistory();dragging={boneId:bone,fit:drawPreview().fit,mode:'character'};els.canvas.setPointerCapture(e.pointerId)
 }
}
els.canvas.addEventListener('pointermove',e=>{
 if(!e.isPrimary)return;
 if(pendingDrag&&pendingDrag.pointerId===e.pointerId){
  if(Math.hypot(e.clientX-pendingDrag.clientX,e.clientY-pendingDrag.clientY)<4)return;
  const start=pendingDrag;pendingDrag=null;beginDrag(start);
 }
 if(!dragging)return;const target=screenToWorld(pointerPosition(e),dragging.fit);dragBoneTo(target)});
function stopDrag(){pendingDrag=null;if(!dragging)return;dragging=null;markChanged();renderAll();toast('修改已保留在本次会话；角色部件调整请导出角色包，动作调整请导出 Motion JSON')}
els.canvas.addEventListener('lostpointercapture',stopDrag);els.canvas.addEventListener('pointerup',stopDrag);els.canvas.addEventListener('pointercancel',stopDrag);
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.target.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
 if(isMotionMode()&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)togglePlayback();return}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();playing=false;navigateKeyframe(e.key==='ArrowLeft'?-1:1);return}
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){e.preventDefault();(e.shiftKey?redo:undo)()}});
activeRigId=rigRecords.find(r=>r.data.id==='humanoid_biped_3q_right')?.data.id||rigRecords[0].data.id;
// Prefer the Cragbreaker attack preview on startup when its local bundle is available.
const cragbreaker=getCharacters(activeRigId).find(c=>c.data.id==='giant_goblin_cragbreaker')||null;
selectedCharacterId=cragbreaker?.data.id||getCharacters(activeRigId).find(c=>c.data.id==='hunched_goblin_bentback')?.data.id||getCharacters(activeRigId)[0]?.data.id||null;
selectedWeaponId=cragbreaker?(getWeapons(cragbreaker).find(w=>w.id==='giant_goblin_stone_maul')||getWeapons(cragbreaker)[0])?.id||null:getWeapons(getCharacter())[0]?.id||null;
selectedBoneId=getRig().bones.find(b=>b.id!=='root')?.id||'root';
selectedRigMotionId=preferredMotion(getRigMotions(getRig()))?.id||null;
if(cragbreaker){
 activeTab='characters';characterSubtab='motions';
 const motions=getCharacterMotions(cragbreaker);
 selectedMotionId=motions.find(m=>m.id==='cragbreaker_slam_v5')?.id||motions.find(m=>m.weaponId===selectedWeaponId&&m.motionRole==='idle')?.id||motions[0]?.id||null;
}else selectedMotionId=selectedRigMotionId;
renderAll();
loadRepoCharacterLibrary();
window.__rpgCharacterRepaint=drawPreview;
window.AssetWorkspace={selectRig,selectCharacter,setCharacterSubtab,selectMotion,refresh:renderAll,getActiveCharacter:getCharacter,getActiveRig:getRig,getWeapons,getActiveWeapon:()=>getWeapons(getCharacter()).find(w=>w.id===selectedWeaponId)||null,getCharacterMotions,getSelectedMotion,isCharacterMotionMode,undo,redo,reparentBone,resetRigHierarchy,clearCharacterAdjustments};
})();